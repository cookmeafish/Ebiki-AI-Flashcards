// /api/update-health: what the page tells the update rollback (scripts/update-guard.mjs; plan
// docs/plans/2026-12-16-update-rollback.md). Desktop only, machine-local, never a data route.
//   GET  → { probation, startSha, clearSession, rolledBack, manual }
//   POST { kind: 'load' | 'ok' | 'crash' (loadedAgoMs, chunk) | 'seen' | 'tryAgain' }
// It writes .update-health.json (the guard reads it), only while the guard's record (.update-previous) says the new
// version is on probation, and every entry carries the sha THIS server started at: evidence from an old server still
// running over a new HEAD never counts (the guard checks it). 'seen' (the old version's page has shown the rollback
// line) deletes the record; the pin (.update-skip) stays. 'tryAgain' removes the pin.
import fs from 'fs'
import path from 'path'

export const EARLY_CRASH_MS = 60000 // = ROLLBACK.earlyCrashMs in scripts/updateRollback.mjs
const MAX_BODY = 64 * 1024
const MAX_ENTRIES = 50
const KINDS = new Set(['load', 'ok', 'crash', 'seen', 'tryAgain'])

const readJson = (file) => { try { return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, '')) } catch { return null } }
function writeJson(file, value) {
  const tmp = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + '\n')
  fs.renameSync(tmp, file)
}
const files = (appRoot) => ({ record: path.join(appRoot, '.update-previous'), health: path.join(appRoot, '.update-health.json'), skip: path.join(appRoot, '.update-skip') })

function append(appRoot, entry) {
  const f = files(appRoot)
  const h = readJson(f.health)
  const entries = Array.isArray(h?.entries) ? h.entries : []
  entries.push(entry)
  writeJson(f.health, { entries: entries.slice(-MAX_ENTRIES) })
}
const onProbation = (r) => r && r.state === 'probation' && !!r.new

// The server is stopping on purpose (the last page left, a restart): not a crash.
export function noteExit(appRoot, startSha, reason) {
  try { if (onProbation(readJson(files(appRoot).record))) append(appRoot, { kind: 'exit', reason: String(reason || '').slice(0, 200), startSha, at: new Date().toISOString() }) } catch { /* never block a shutdown */ }
}

// startSha: the sha this server started at, or a function returning it (the server reads it asynchronously at boot).
export function createUpdateHealthRoute({ appRoot, startSha: shaOrFn = '', earlyCrashMs = EARLY_CRASH_MS }) {
  const f = files(appRoot)
  const shaNow = () => String((typeof shaOrFn === 'function' ? shaOrFn() : shaOrFn) || '')
  const send = (res, status, body) => {
    res.statusCode = status
    if (body === undefined) { res.end(); return }
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(body))
  }
  return (req, res) => {
    if (req.method === 'GET') {
      const r = readJson(f.record)
      send(res, 200, {
        probation: !!onProbation(r),
        startSha: shaNow(),
        clearSession: !!(r && r.state === 'rolledBack' && r.clearSession),
        rolledBack: r && r.state === 'rolledBack' ? { old: r.old, new: r.new, at: r.rolledBackAt || r.at || '' } : null,
        manual: !!(r && r.state === 'manual'),
      })
      return
    }
    if (req.method !== 'POST') { send(res, 405, { error: 'method' }); return }
    let raw = ''
    let tooBig = false
    req.on('data', (c) => { if (tooBig) return; raw += c; if (raw.length > MAX_BODY) tooBig = true })
    req.on('end', () => {
      if (tooBig) { send(res, 413, { error: 'too large', limit: MAX_BODY }); return }
      let body
      try { body = JSON.parse(raw || '{}') } catch { send(res, 400, { error: 'json' }); return }
      const kind = body && typeof body === 'object' ? body.kind : null
      if (!KINDS.has(kind)) { send(res, 400, { error: 'kind' }); return }
      try {
        if (kind === 'tryAgain') { fs.rmSync(f.skip, { force: true }); send(res, 204); return }
        const r = readJson(f.record)
        if (kind === 'seen') {
          if (r && (r.state === 'rolledBack' || r.state === 'manual')) { fs.rmSync(f.record, { force: true }); fs.rmSync(f.health, { force: true }) }
          send(res, 204); return
        }
        if (!onProbation(r)) { send(res, 204); return }
        const loadedAgoMs = Number(body.loadedAgoMs) || 0
        const chunk = typeof body.chunk === 'string' ? body.chunk.slice(0, 200) : ''
        if (kind === 'crash' && !chunk && loadedAgoMs > earlyCrashMs) { send(res, 204); return }
        // `once`: a failure the page could not retry (no storage to count reloads in); the guard weighs it once.
        const once = kind === 'crash' && body.once === true ? { once: true } : {}
        append(appRoot, { kind, startSha: shaNow(), at: new Date().toISOString(), ...(kind === 'crash' ? { loadedAgoMs, ...(chunk ? { chunk } : {}), ...once } : {}) })
        send(res, 204)
      } catch (e) {
        send(res, 500, { error: String(e?.message || e).slice(0, 200) })
      }
    })
  }
}
