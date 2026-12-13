// /api/deck-migration: the server half of the ONE-TIME move to "each deck owns one teaching record" (2026-12-13).
// The plan itself is pure (src/utils/deckMigration.js) and runs on the page, which knows Anki's deck list. This route
// only gives it what lives on disk and makes the backup:
//   GET                      → { done, usage: { <id>: { chats, knowledge, map, parked } } }   (done = the marker exists)
//   POST { action: 'backup' } → { ok, dir }   modes/, chats/ and features/ copied into the APP folder's
//                                             local-data-backup-deck-records-<stamp>/ (never the shared folder)
//   POST { action: 'done', report: [..] } → { ok }   writes the marker modes/.deck-records.json (a dot file: the modes
//                                             listing and sweep skip it, every computer on the share sees it)
// Refused while running from the offline copy (the plan must see the shared truth). Delete this file, its line in
// vite.config.js and the client runner one release after the migration shipped.
export const DECK_MIGRATION_MARKER = '.deck-records.json'

export function createDeckMigrationRoute({ dataPath, appRoot, isOffline, readUtf8, writeFileAtomic, fs, path }) {
  const send = (res, status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)) }
  const list = (dir) => { try { return fs.readdirSync(dir) } catch (e) { if (e.code === 'ENOENT') return []; throw e } }
  const readJson = (file) => { try { return JSON.parse(readUtf8(file)) } catch (e) { if (e.code === 'ENOENT' || e instanceof SyntaxError) return null; throw e } }

  // What each record holds that a removal would lose: chats tagged with its NAME, knowledge files, a Legends map, a
  // parked course or adventure. (Name-keyed stores are merged into the keeper by the page, not counted.)
  // A learner level alone is not use (seeded from evidence, cheap to earn again).
  const usage = () => {
    const modesDir = dataPath('modes')
    const chatsByName = new Map()
    for (const f of list(dataPath('chats'))) {
      if (!f.endsWith('.json')) continue
      const c = readJson(path.join(dataPath('chats'), f))
      const mode = c && typeof c.mode === 'string' ? c.mode : null
      if (mode) chatsByName.set(mode, (chatsByName.get(mode) || 0) + 1)
    }
    const out = {}
    for (const d of list(modesDir)) {
      if (d.startsWith('.') || d === '_meta.json') continue
      const cfg = readJson(path.join(modesDir, d, 'config.json'))
      if (!cfg || cfg.id === undefined || cfg.id === null) continue
      const knowledge = list(path.join(modesDir, d, 'knowledge')).filter((f) => !f.startsWith('.')).length
      const map = readJson(dataPath('features', 'legends', `map-${cfg.id}.json`))
      const parked = ['course', 'adventure'].some((k) => fs.existsSync(dataPath('features', 'legends', `park-${cfg.id}-${k}.json`)))
      out[String(cfg.id)] = { chats: chatsByName.get(cfg.name) || 0, knowledge, map: !!map, parked }
    }
    return out
  }

  const readBody = (req) => new Promise((resolve, reject) => {
    let b = ''
    req.on('data', (c) => { b += c; if (b.length > 256 * 1024) reject(new Error('too large')) })
    req.on('end', () => resolve(b)); req.on('error', reject)
  })

  return async (req, res) => {
    try {
      if (isOffline()) { send(res, 409, { error: 'offline', code: 'offline' }); return }
      const marker = dataPath('modes', DECK_MIGRATION_MARKER)
      if (req.method === 'GET') { send(res, 200, { done: fs.existsSync(marker), usage: usage() }); return }
      if (req.method !== 'POST') { send(res, 405, { error: 'method' }); return }
      let body
      try { body = JSON.parse(await readBody(req) || '{}') } catch (e) { send(res, 400, { error: e.message }); return }
      if (body?.action === 'backup') {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-')
        const dir = path.join(appRoot, `local-data-backup-deck-records-${stamp}`)
        for (const entry of ['modes', 'chats', 'features']) {
          const from = dataPath(entry)
          if (fs.existsSync(from)) fs.cpSync(from, path.join(dir, entry), { recursive: true, filter: (src) => !/\.\d+\.tmp$/.test(src) })
        }
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }) // nothing to copy is still a backup taken
        send(res, 200, { ok: true, dir: path.basename(dir) })
        return
      }
      if (body?.action === 'done') {
        const report = Array.isArray(body.report) ? body.report.filter((l) => typeof l === 'string').slice(0, 200) : []
        writeFileAtomic(marker, JSON.stringify({ at: new Date().toISOString(), report }, null, 2))
        send(res, 200, { ok: true })
        return
      }
      send(res, 400, { error: 'unknown action' })
    } catch (e) { send(res, 503, { error: e.message }) }
  }
}
