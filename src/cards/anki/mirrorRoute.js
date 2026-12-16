// /api/anki-mirror (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task C). Machine-local and desktop only:
// not a data route (the mirror never lives on the share). The page reports what Anki answered for a few reads; this
// compares the mirror's answer and logs differences to logs/anki-mirror.log (ids only). No visible change anywhere.
//   POST /shadow { action, params, result }  -> 204 (the comparison runs after the answer)
//   GET  /status                              -> { key, readAt, fullAt, counts, lastDiffAt, last }
import path from 'path'
// Server side only (the page never imports it); it sits in the Anki backend because it compares Anki's answers.
import { readCurrentKey, loadMirror } from '../core/adapters/fsNode.js'
import { compareShadow, SHADOW_ACTIONS } from './shadow.js'

export const REFRESH_EVERY_MS = 5 * 60 * 1000 // while the app is in use (shadow reports arrive), at most this often
export const LOG_CAP_BYTES = 2 * 1024 * 1024 // the log is rotated to .old past this size

export function createAnkiMirrorRoute({ storeDir, logFile, fs, readUtf8, refresh, now = () => Date.now(), maxBody = 8 * 1024 * 1024 }) {
  let lastDiffAt = null
  let last = null
  let lastRefreshAt = 0
  const log = (line) => {
    try {
      fs.mkdirSync(path.dirname(logFile), { recursive: true })
      try { if (fs.statSync(logFile).size > LOG_CAP_BYTES) fs.renameSync(logFile, `${logFile}.old`) } catch { /* no log yet */ }
      fs.appendFileSync(logFile, `${new Date(now()).toISOString()} ${line}\n`)
    } catch { /* logging is best effort */ }
  }
  const current = () => {
    const cur = readCurrentKey({ storeDir, fs, readUtf8 })
    if (!cur.ok || !cur.key) return null
    const m = loadMirror({ storeDir, key: cur.key, fs, readUtf8 })
    return m.ok ? m.mirror : null
  }
  const maybeRefresh = async (force = false) => {
    if (!refresh) return
    if (!force && now() - lastRefreshAt < REFRESH_EVERY_MS) return
    lastRefreshAt = now()
    try { await refresh() } catch { /* a failed refresh keeps the mirror; the next report tries again */ }
  }
  const check = async (report) => {
    await maybeRefresh()
    let r = compareShadow(current(), report)
    // A miss may only mean Anki changed after the last refresh: refresh once and look again before calling it a diff.
    if (r.status === 'diff') { await maybeRefresh(true); r = compareShadow(current(), report) }
    last = { at: now(), action: report.action, status: r.status }
    if (r.status === 'ok') return r
    if (r.status === 'diff') lastDiffAt = now()
    const ids = [...r.diff, ...r.stale].slice(0, 50).join(',')
    log(`${r.status} ${report.action}${r.reason ? ` (${r.reason})` : ''}${ids ? ` ids=${ids}` : ''}`)
    return r
  }
  const handler = (req, res) => {
    const url = (req.url || '').split('?')[0]
    if (req.method === 'GET' && (url === '/status' || url === '/status/')) {
      const m = current()
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(m ? { key: m.key, readAt: m.readAt, fullAt: m.fullAt, counts: { cards: Object.keys(m.cards).length, notes: Object.keys(m.notes).length }, lastDiffAt, last } : { key: null, lastDiffAt, last }))
      return
    }
    if (req.method === 'POST' && (url === '/shadow' || url === '/shadow/')) {
      let body = ''
      let size = 0
      let over = false
      req.on('data', (c) => { size += c.length; if (size > maxBody) over = true; else body += c })
      req.on('end', () => {
        res.statusCode = over ? 413 : 204
        res.end()
        if (over) return
        let report
        try { report = JSON.parse(body) } catch { return }
        if (!report || !SHADOW_ACTIONS.includes(report.action)) return
        check(report).catch(() => {})
      })
      return
    }
    res.statusCode = 404
    res.end()
  }
  handler.check = check // tests
  return handler
}
