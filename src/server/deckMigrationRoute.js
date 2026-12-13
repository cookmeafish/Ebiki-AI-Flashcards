// /api/deck-migration: the server half of the ONE-TIME move to "each deck owns one teaching record" (2026-12-13).
// The plan itself is pure (src/utils/deckMigration.js) and runs on the page, which knows Anki's deck list; the save
// goes through the tested modes path (tombstones, one-mode patches). This route gives the page what lives on disk,
// makes ONE checked backup per move and keeps the move resumable (plan 2026-12-13-safe-deck-conversion.md):
//   GET                       → { done, usage, unsure, pending, backup }
//                                 done = the marker exists; unsure = a chat could not be read (then the page removes
//                                 nothing); pending = an earlier run started and did not finish (the page plans again
//                                 from disk: the plan is convergent); backup = the backup the move named
//   POST { action: 'backup' }  → { ok, dir, reused }  takes the lock (409 busy: another computer is moving), copies
//                                 modes/, chats/, features/ and discover/ into the DATA folder's
//                                 local-data-backup-deck-records-<stamp>/, checks the copy (files and bytes) and writes
//                                 the journal modes/.deck-records.pending.json. A journal already there = that backup is
//                                 REUSED (never a backup of a half-moved state)
//   POST { action: 'done', report } → { ok }  writes the marker modes/.deck-records.json (names the backup), drops
//                                 the journal and the lock
//   POST { action: 'release' } → { ok }  drops this run's lock after a failed save (the journal stays)
//   POST { action: 'restore' } → { ok, parked }  the in-app Undo: modes/ back from the named backup, the current one
//                                 parked, the marker kept (restored: true) so the move does not run again
// Refused while running from the offline copy (the plan must see the shared truth). Delete this file, its line in
// vite.config.js and the client runner one release after the migration shipped (keep src/server/deckRestore.js and
// the script for a while longer).
import { BACKUP_PREFIX, MARKER, JOURNAL, namedBackup, backupPath, journalBackupName, restoreDeckRecords } from './deckRestore.js'

// A safety copy taken when the move's own backup is not reachable from this computer: NOT the state before the move.
export const PARTIAL_PREFIX = 'local-data-backup-deck-partial-'

export const DECK_MIGRATION_MARKER = MARKER
export const DECK_MIGRATION_JOURNAL = JOURNAL
export const DECK_MIGRATION_LOCK = '.deck-records.lock'
export const LOCK_STALE_MS = 10 * 60 * 1000
const BACKUP_ENTRIES = ['modes', 'chats', 'features', 'discover']

export function createDeckMigrationRoute({ dataPath, appRoot, isOffline, readUtf8, writeFileAtomic, fs, path, now = () => Date.now(), restore = restoreDeckRecords }) {
  const send = (res, status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)) }
  const list = (dir) => { try { return fs.readdirSync(dir) } catch (e) { if (e.code === 'ENOENT') return []; throw e } }
  const readJson = (file) => { try { return JSON.parse(readUtf8(file)) } catch (e) { if (e.code === 'ENOENT' || e instanceof SyntaxError) return null; throw e } }
  // Left out of the backup (and of its check): temp files of a write in progress, and this move's own lock/journal/
  // marker (the backup is the state BEFORE the move; a copied lock made a restore bring the lock back).
  const OWN = new Set([DECK_MIGRATION_LOCK, JOURNAL, MARKER])
  const isTmp = (src) => /\.\d+\.tmp$/.test(src) || OWN.has(path.basename(src))

  // What each record holds that a removal would lose: chats tagged with its NAME, knowledge files, a Legends map, a
  // parked course or adventure. (Name-keyed stores are merged into the keeper by the page, not counted.)
  // A learner level alone is not use (seeded from evidence, cheap to earn again). A map file counts by EXISTING (a
  // damaged one is still somebody's map); a chat that cannot be parsed makes the whole answer `unsure`.
  const usage = () => {
    const modesDir = dataPath('modes')
    const chatsByName = new Map()
    let unsure = false
    for (const f of list(dataPath('chats'))) {
      if (!f.endsWith('.json')) continue
      const file = path.join(dataPath('chats'), f)
      const c = readJson(file)
      if (c === null) { if (fs.existsSync(file)) unsure = true; continue }
      const mode = typeof c.mode === 'string' ? c.mode : null
      if (mode) chatsByName.set(mode, (chatsByName.get(mode) || 0) + 1)
    }
    // Every feature file keyed by a record id (raid trophies and siege, Mistake Gym, practice log, rewards, Leech
    // Doctor...): `<kind>-<id>.json` or `<kind>-<id>-<part>.json` under features/<feature>/. A level alone is not use.
    const featureFiles = []
    for (const f of list(dataPath('features'))) {
      let names = []
      // A plain file there (.DS_Store, Thumbs.db, desktop.ini on a share) is not a feature folder: skipped. Only a
      // folder that cannot be listed makes the answer unsure.
      try { if (!fs.statSync(dataPath('features', f)).isDirectory()) continue } catch { continue }
      try { names = list(dataPath('features', f)) } catch { unsure = true }
      for (const n of names) if (n.endsWith('.json') && !n.startsWith('level-')) featureFiles.push(n)
    }
    const storesOf = (id) => {
      const k = String(id).replace(/[^A-Za-z0-9_]/g, '')
      if (!k) return 0
      const re = new RegExp(`(^|-)${k}(-[A-Za-z]+)?\\.json$`)
      return featureFiles.filter((n) => re.test(n) && !/^map-|^park-/.test(n)).length
    }
    const out = {}
    for (const d of list(modesDir)) {
      if (d.startsWith('.') || d === '_meta.json') continue
      const cfgFile = path.join(modesDir, d, 'config.json')
      const cfg = readJson(cfgFile)
      // A config that is there but cannot be parsed (being written by another computer, damaged): this record's use
      // is unknown, so nothing may be removed this run.
      if (!cfg && fs.existsSync(cfgFile)) { unsure = true; continue }
      if (!cfg || cfg.id === undefined || cfg.id === null) continue
      const knowledge = list(path.join(modesDir, d, 'knowledge')).filter((f) => !f.startsWith('.')).length
      const map = fs.existsSync(dataPath('features', 'legends', `map-${cfg.id}.json`))
      const parked = ['course', 'adventure'].some((k) => fs.existsSync(dataPath('features', 'legends', `park-${cfg.id}-${k}.json`)))
      out[String(cfg.id)] = { chats: chatsByName.get(cfg.name) || 0, knowledge, map, parked, stores: storesOf(cfg.id) }
    }
    return { usage: out, unsure }
  }

  // Files and bytes under a folder (temp files of a write in progress left out on both sides).
  const measure = (dir) => {
    let files = 0, bytes = 0
    const walk = (d) => {
      for (const n of list(d)) {
        const p = path.join(d, n)
        const st = fs.statSync(p)
        if (st.isDirectory()) walk(p)
        else if (!isTmp(p)) { files++; bytes += st.size }
      }
    }
    walk(dir)
    return { files, bytes }
  }

  const lockFile = () => dataPath('modes', DECK_MIGRATION_LOCK)
  // A lock another computer took less than LOCK_STALE_MS ago = busy. Created with 'wx' (fails if it exists).
  // Stale only when BOTH the time written inside (the taker's clock) and the file's own time say so: one computer's
  // clock running behind never makes a fresh lock look stale. A stale lock is taken by RENAMING it away (atomic: of two
  // computers taking it at once, one rename fails and that one backs off), never remove-then-create.
  const takeLock = () => {
    const file = lockFile()
    fs.mkdirSync(path.dirname(file), { recursive: true })
    if (fs.existsSync(file)) {
      let held = null
      try { held = JSON.parse(readUtf8(file)) } catch { held = null }
      let mtime = 0
      try { mtime = fs.statSync(file).mtimeMs } catch { /* gone meanwhile */ }
      const atAge = held && typeof held.at === 'number' ? now() - held.at : Infinity
      const fileAge = mtime ? now() - mtime : Infinity
      // A time far in the FUTURE (a computer whose clock runs ahead) proves nothing; a few seconds (rounding, share
      // time drift) still count as fresh.
      const fresh = (age) => age >= -5000 && age < LOCK_STALE_MS
      if (fresh(atAge) || fresh(fileAge)) return false
      try { fs.renameSync(file, `${file}.stale-${process.pid}-${now()}`) } catch { return false }
      try { for (const n of list(path.dirname(file))) if (n.startsWith(`${DECK_MIGRATION_LOCK}.stale-`)) fs.rmSync(path.join(path.dirname(file), n), { force: true }) } catch { /* tidy only */ }
    }
    try { fs.writeFileSync(file, JSON.stringify({ at: now() }), { flag: 'wx' }); return true } catch (e) { if (e.code === 'EEXIST') return false; throw e }
  }
  const dropLock = () => { try { fs.rmSync(lockFile(), { force: true }) } catch { /* gone */ } }

  const readBody = (req) => new Promise((resolve, reject) => {
    let b = ''
    req.on('data', (c) => { b += c; if (b.length > 256 * 1024) reject(new Error('too large')) })
    req.on('end', () => resolve(b)); req.on('error', reject)
  })

  return async (req, res) => {
    try {
      if (isOffline()) { send(res, 409, { error: 'offline', code: 'offline' }); return }
      const marker = dataPath('modes', MARKER)
      const journal = dataPath('modes', JOURNAL)
      const dataDir = dataPath()
      if (req.method === 'GET') {
        const done = fs.existsSync(marker)
        const m = done ? readJson(marker) : null
        send(res, 200, { done, ...usage(), pending: fs.existsSync(journal), backup: namedBackup(appRoot, dataDir), restored: !!m?.restored })
        return
      }
      if (req.method !== 'POST') { send(res, 405, { error: 'method' }); return }
      let body
      try { body = JSON.parse(await readBody(req) || '{}') } catch (e) { send(res, 400, { error: e.message }); return }
      if (body?.action === 'backup') {
        if (fs.existsSync(marker)) { send(res, 409, { error: 'done', code: 'done' }); return }
        if (!takeLock()) { send(res, 409, { error: 'busy', code: 'busy' }); return }
        // An earlier run started (journal): its backup is the state BEFORE the move, whichever computer took it. Reused
        // when found; when it is not reachable from here (an older build kept it in that computer's app folder), the
        // journal keeps naming it and this run only takes an extra safety copy under another name, never presented
        // as "before the move" (Undo uses the named one).
        const started = fs.existsSync(journal) ? journalBackupName(dataDir) : null
        if (started && backupPath(appRoot, dataDir, started)) { send(res, 200, { ok: true, dir: started, reused: true }); return }
        // One extra copy is enough: a move that keeps failing never adds another full copy to the share each start.
        const partial = started ? list(dataDir).filter((n) => n.startsWith(PARTIAL_PREFIX)).sort().pop() : null
        if (partial) { send(res, 200, { ok: true, dir: started, reused: true, extra: partial }); return }
        const stamp = new Date(now()).toISOString().replace(/[:.]/g, '-')
        const name = started ? `${PARTIAL_PREFIX}${stamp}` : `${BACKUP_PREFIX}${stamp}`
        const dir = path.join(dataDir, name)
        try {
          fs.mkdirSync(dir, { recursive: true }) // nothing to copy is still a backup taken
          for (const entry of BACKUP_ENTRIES) {
            const from = dataPath(entry)
            if (!fs.existsSync(from)) continue
            fs.cpSync(from, path.join(dir, entry), { recursive: true, filter: (src) => !isTmp(src) })
            const a = measure(from), b = measure(path.join(dir, entry))
            if (a.files !== b.files || a.bytes !== b.bytes) throw Object.assign(new Error(`backup of ${entry} incomplete (${b.files}/${a.files} files)`), { code: 'backupMismatch' })
          }
          if (!started) writeFileAtomic(journal, JSON.stringify({ at: new Date(now()).toISOString(), backup: name }, null, 2))
        } catch (e) {
          dropLock()
          send(res, 503, { error: e.message, code: e.code === 'backupMismatch' ? 'backupMismatch' : 'backupFailed' })
          return
        }
        send(res, 200, { ok: true, dir: started || name, reused: !!started, extra: started ? name : undefined })
        return
      }
      if (body?.action === 'done') {
        const report = Array.isArray(body.report) ? body.report.filter((l) => typeof l === 'string').slice(0, 200) : []
        writeFileAtomic(marker, JSON.stringify({ at: new Date(now()).toISOString(), backup: journalBackupName(dataDir), report }, null, 2))
        try { fs.rmSync(journal, { force: true }) } catch { /* the marker wins: a leftover journal is ignored once done */ }
        dropLock()
        send(res, 200, { ok: true })
        return
      }
      if (body?.action === 'release') { dropLock(); send(res, 200, { ok: true }); return }
      if (body?.action === 'restore') {
        if (!fs.existsSync(marker)) { send(res, 409, { error: 'not moved', code: 'notDone' }); return }
        const backup = namedBackup(appRoot, dataDir)
        if (!backup) { send(res, 409, { error: 'no backup', code: 'noBackup' }); return }
        const r = restore({ appRoot, dataDir, backup, noRerun: true })
        if (!r.ok) { send(res, 503, { error: r.error, code: 'restoreFailed' }); return }
        send(res, 200, { ok: true, parked: path.basename(r.parkDir) })
        return
      }
      send(res, 400, { error: 'unknown action' })
    } catch (e) { send(res, 503, { error: e.message }) }
  }
}
