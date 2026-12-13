// /api/deck-migration: the server half of the ONE-TIME move to "each deck owns one teaching record" (2026-12-13).
// The plan itself is pure (src/utils/deckMigration.js) and runs on the page, which knows Anki's deck list; the save
// goes through the tested modes path (tombstones, one-mode patches). This route gives the page what lives on disk,
// makes ONE checked backup per move and keeps the move resumable (plan 2026-12-13-safe-deck-conversion.md):
//   GET                       → { done, usage, unsure, pending, backup }
//                                 done = the marker exists; unsure = a chat could not be read (then the page removes
//                                 nothing); pending = an earlier run started and did not finish (the page plans again
//                                 from disk: the plan is convergent); backup = the backup the move named
//   POST { action: 'backup' }  → { ok, dir, reused }  takes the lock (409 busy: another computer is moving), copies
//                                 modes/, chats/, features/ and discover/ into the APP folder's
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
import { BACKUP_PREFIX, MARKER, JOURNAL, namedBackup, restoreDeckRecords } from './deckRestore.js'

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
    const out = {}
    for (const d of list(modesDir)) {
      if (d.startsWith('.') || d === '_meta.json') continue
      const cfg = readJson(path.join(modesDir, d, 'config.json'))
      if (!cfg || cfg.id === undefined || cfg.id === null) continue
      const knowledge = list(path.join(modesDir, d, 'knowledge')).filter((f) => !f.startsWith('.')).length
      const map = fs.existsSync(dataPath('features', 'legends', `map-${cfg.id}.json`))
      const parked = ['course', 'adventure'].some((k) => fs.existsSync(dataPath('features', 'legends', `park-${cfg.id}-${k}.json`)))
      out[String(cfg.id)] = { chats: chatsByName.get(cfg.name) || 0, knowledge, map, parked }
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
  const takeLock = () => {
    const file = lockFile()
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const held = readJson(file)
    if (held && typeof held.at === 'number' && now() - held.at < LOCK_STALE_MS) return false
    if (held || fs.existsSync(file)) fs.rmSync(file, { force: true }) // stale or damaged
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
        const reuse = namedBackup(appRoot, dataDir)
        if (reuse && fs.existsSync(journal)) { send(res, 200, { ok: true, dir: reuse, reused: true }); return }
        const name = `${BACKUP_PREFIX}${new Date(now()).toISOString().replace(/[:.]/g, '-')}`
        const dir = path.join(appRoot, name)
        try {
          fs.mkdirSync(dir, { recursive: true }) // nothing to copy is still a backup taken
          for (const entry of BACKUP_ENTRIES) {
            const from = dataPath(entry)
            if (!fs.existsSync(from)) continue
            fs.cpSync(from, path.join(dir, entry), { recursive: true, filter: (src) => !isTmp(src) })
            const a = measure(from), b = measure(path.join(dir, entry))
            if (a.files !== b.files || a.bytes !== b.bytes) throw Object.assign(new Error(`backup of ${entry} incomplete (${b.files}/${a.files} files)`), { code: 'backupMismatch' })
          }
          writeFileAtomic(journal, JSON.stringify({ at: new Date(now()).toISOString(), backup: name }, null, 2))
        } catch (e) {
          dropLock()
          send(res, 503, { error: e.message, code: e.code === 'backupMismatch' ? 'backupMismatch' : 'backupFailed' })
          return
        }
        send(res, 200, { ok: true, dir: name, reused: false })
        return
      }
      if (body?.action === 'done') {
        const report = Array.isArray(body.report) ? body.report.filter((l) => typeof l === 'string').slice(0, 200) : []
        writeFileAtomic(marker, JSON.stringify({ at: new Date(now()).toISOString(), backup: namedBackup(appRoot, dataDir), report }, null, 2))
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
