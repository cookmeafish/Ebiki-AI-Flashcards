// THE UPDATE ROLLBACK, pure half (tested in updateRollback.test.js; plan docs/plans/2026-12-16-update-rollback.md).
// An update that leaves Ebiki unable to start goes back to the version that worked. These functions DECIDE; the
// program that acts on them is scripts/update-guard.mjs (run from its known-good copy in .update-guard/). No fs, no git,
// no clock here: everything comes in as plain values, so every rule below is a table test.
//
// The rules, in one place:
//   - Rollback needs POSITIVE evidence from a server started at the NEW sha, seen in two starts in a row (or two page
//     loads). A missing success signal alone (no page, no window) is never a failure.
//   - A server failure needs a FATAL marker AND a non-zero exit in that start's part of logs/dev.log. The server logs
//     whole stacks while it keeps running ("unhandled rejection (kept running)"), so a stack alone proves nothing;
//     a kill (Task Manager, shutdown, SIGTERM) has no fatal marker or exits 0, and never counts.
//   - A pending dependency install, a busy port and an intentional exit are never the release's fault.

export const ROLLBACK = {
  earlyCrashMs: 60000,        // a page crash counts only this soon after its load (a chunk sweep failure always counts)
  okAfterMs: 60000,           // the page says ok after this long on screen, its chunk sweep clean
  // A launch attempt with no server at the new sha (the in-app path). A slow launch is NORMAL (the Anki update and the
  // dependency install take up to 15 min each, a splash question waits for the user, a second launcher waits on the
  // lock), so only these count: silent (no busy sign) past launcherQuietMs, gone (no launcher process) past
  // launcherGoneMs, or anything past launcherCapMs.
  launcherQuietMs: 1200000,
  launcherGoneMs: 120000,
  launcherCapMs: 3600000,
  statusFreshMs: 180000,      // .app-status / .app-splash touched this recently = the launcher is working
  minFreeBytes: 500e6,        // a reset + install on a nearly full disk can leave a half checkout: refused (manual)
  staleLockMs: 60000,         // .git/index.lock younger than this is never removed (a git may have just started)
  resetTimeoutMs: 600000,     // git reset on a slow disk or a big tree (a killed git leaves .git/index.lock)
  pollMs: 2000,
  failuresInARow: 2,
  cleanStarts: 3,             // this many clean starts also end probation (a user who always closes within a minute)
  installCapMs: 900000,
  resetRetriesMs: [2000, 5000, 15000],
  renameRetriesMs: [50, 200, 800],
  watchMaxMs: 2700000,        // the watcher gives up after this; the next launch carries on
  devLogTailLines: 20,
}

// Lines that only a server that DIED of an error writes. Ours comes from vite.config.js's uncaughtException handler;
// the other two are Vite's own (node_modules) and cover a config that could not even load.
export const FATAL_MARKERS = ['[ebiki-fatal]', 'failed to load config from', 'error when starting dev server']
const PORT_BUSY = /EADDRINUSE|\bis in use\b/i
export const PORT_BUSY_REASON = 'the port was in use'
const COUNTED = new Set(['exitBeforeListen', 'crashAfterListen', 'launcherFailed'])

// EBIKI_ROLLBACK_<NAME>=<number> overrides one threshold, only when EBIKI_ROLLBACK_TEST=1 (the end-to-end check).
export function readOverrides(env = {}) {
  if (env.EBIKI_ROLLBACK_TEST !== '1') return {}
  const out = {}
  for (const key of Object.keys(ROLLBACK)) {
    if (Array.isArray(ROLLBACK[key])) continue
    const name = 'EBIKI_ROLLBACK_' + key.replace(/([A-Z])/g, '_$1').toUpperCase()
    if (env[name] == null) continue
    const n = Number(env[name])
    if (Number.isFinite(n) && n >= 0) out[key] = n
  }
  return out
}
export const settings = (env = {}) => ({ ...ROLLBACK, ...readOverrides(env) })

const SHA = /^[0-9a-f]{7,64}$/
export function shapeRecord(raw) {
  if (!raw || typeof raw !== 'object' || !SHA.test(String(raw.old || ''))) return null
  return {
    v: 1,
    state: ['probation', 'rolledBack', 'manual'].includes(raw.state) ? raw.state : 'probation',
    old: raw.old,
    new: SHA.test(String(raw.new || '')) ? raw.new : '',
    at: typeof raw.at === 'string' ? raw.at : '',
    via: raw.via === 'app' ? 'app' : 'launcher',
    depsBefore: typeof raw.depsBefore === 'string' ? raw.depsBefore : '',
    markers: raw.markers && typeof raw.markers === 'object' ? raw.markers : {},
    starts: Array.isArray(raw.starts) ? raw.starts.filter((s) => s && typeof s === 'object') : [],
    shown: !!raw.shown,
    clearSession: !!raw.clearSession,
    reason: typeof raw.reason === 'string' ? raw.reason : '',
    afterStarts: Number.isFinite(raw.afterStarts) ? raw.afterStarts : 0,
  }
}

// Only a server that STARTED at the new sha speaks for it: an old server still running over a new HEAD (the in-app
// update, a launch while the app was already up) serves the old code.
export const countsAsEvidence = (entry, record) => !!entry && !!record?.new && entry.startSha === record.new

// logs/dev.log as the launcher's wrapper writes it: "[ebiki-start] <sha> <iso>", the server's output, then
// "[ebiki-exit] <code>" when npm returns. Only the LAST start counts.
export function lastStartPart(log) {
  const text = String(log || '')
  const i = text.lastIndexOf('[ebiki-start]')
  if (i < 0) return { sha: null, at: null, text: '', exitCode: null }
  const part = text.slice(i)
  const head = part.split(/\r?\n/, 1)[0].trim().split(/\s+/)
  const exit = part.match(/\[ebiki-exit\]\s+(-?\d+)/)
  return { sha: SHA.test(head[1] || '') ? head[1] : null, at: head[2] || null, text: part, exitCode: exit ? Number(exit[1]) : null }
}

// The computer, not the release: a full disk, no file handles left, a permission problem (antivirus, a locked
// folder). Any of these in the dying start's log makes it inconclusive.
const MACHINE = /\b(ENOSPC|EMFILE|ENFILE|EACCES|EPERM)\b|no space left on device|too many open files/i
const SHARE_ERR = /\b(ENOENT|EIO|ETIMEDOUT|EHOSTDOWN|ENOTCONN|ESTALE|EBUSY)\b/
// A dead data share: an I/O error naming a path inside the data folder (an ENOENT in the app's own code is the release).
function shareTrouble(text, dataDir) {
  if (!dataDir) return false
  const norm = (s) => String(s).replace(/\\/g, '/').toLowerCase()
  const dir = norm(dataDir).replace(/\/+$/, '')
  return text.split(/\r?\n/).some((l) => SHARE_ERR.test(l) && (norm(l).includes(dir + '/') || norm(l).includes(`'${dir}'`)))
}

// What one start at the new sha came to. `answering`: the port answers now. `listened`: it answered at some point.
export function classifyStart({ part, listened = false, answering = false, intentional = '', installPending = false, dataDir = '' }) {
  const text = part?.text || ''
  if (part?.exitCode == null) {
    if (answering || !listened) return { kind: 'running', reason: answering ? 'answering' : 'starting' }
    return { kind: 'inconclusive', reason: 'the server stopped without an exit line (killed)' }
  }
  if (intentional) return { kind: 'inconclusive', reason: `intentional exit: ${intentional}` }
  if (PORT_BUSY.test(text)) return { kind: 'inconclusive', reason: PORT_BUSY_REASON }
  if (part.exitCode === 0) return { kind: 'inconclusive', reason: 'exit 0 (stopped, not crashed)' }
  if (!FATAL_MARKERS.some((m) => text.includes(m))) return { kind: 'inconclusive', reason: `exit ${part.exitCode} with no fatal error (killed)` }
  if (MACHINE.test(text)) return { kind: 'inconclusive', reason: 'a problem with this computer (disk, files or permissions)' }
  if (shareTrouble(text, dataDir)) return { kind: 'inconclusive', reason: 'the data folder could not be reached' }
  if (installPending) return { kind: 'inconclusive', reason: 'install' }
  return { kind: listened ? 'crashAfterListen' : 'exitBeforeListen', reason: `fatal error, exit ${part.exitCode}` }
}

// record + .update-health.json entries + { head, branch } → what to do now.
export function probationVerdict(record, health, facts, cfg = ROLLBACK) {
  if (!record?.new) return { action: 'abandon', reason: 'the update never moved HEAD' }
  if (facts?.branch && facts.branch !== 'master') return { action: 'abandon', reason: `on branch ${facts.branch}` }
  if (facts?.head && facts.head !== record.new) return { action: 'abandon', reason: 'HEAD moved since the update' }
  const entries = (health?.entries || []).filter((e) => countsAsEvidence(e, record))
  if (entries.some((e) => e.kind === 'ok')) return { action: 'healthy', reason: 'the page ran its chunk sweep and stayed up' }
  const crashes = entries.filter((e) => e.kind === 'crash' && (e.chunk || (Number(e.loadedAgoMs) || 0) <= cfg.earlyCrashMs))
  // A chunk crash is already two failures: the page posts it only after the chunk failed, the page reloaded (up to
  // CHUNK_RELOADS times) and the chunk failed again (a one-off 504 from the optimizer loads on a reload and is never
  // posted). A page with no storage to count its reloads posts `once`: one event, one failure.
  const weight = crashes.reduce((n, c) => n + (c.chunk && !c.once ? cfg.failuresInARow : 1), 0)
  if (weight >= cfg.failuresInARow) return { action: 'rollback', reason: `the page crashed on ${crashes.length} loads${crashes.some((c) => c.chunk) ? ` (chunk ${crashes.find((c) => c.chunk).chunk})` : ''}` }
  // A start that lost the port to another starter (the app window's revive racing our retry) says nothing about the
  // release: it neither counts nor breaks the run.
  const starts = (record.starts || []).filter((s) => s.sha === record.new && s.kind !== 'running' && s.reason !== PORT_BUSY_REASON)
  if (starts.filter((s) => s.kind === 'clean').length >= cfg.cleanStarts) return { action: 'healthy', reason: `${cfg.cleanStarts} clean starts` }
  let run = 0
  for (let i = starts.length - 1; i >= 0 && COUNTED.has(starts[i].kind); i--) run += 1
  if (run >= cfg.failuresInARow) return { action: 'rollback', reason: `${run} failed starts in a row (${starts[starts.length - 1].kind})` }
  const last = starts[starts.length - 1]
  if (run === 1) return { action: 'retry', reason: `one failed start (${last.kind})` }
  if (last && last.kind === 'inconclusive' && last.reason === 'install') return { action: 'retry', reason: 'install' }
  return { action: 'wait', reason: 'no verdict yet' }
}

export function rollbackAllowed(f, record, cfg = ROLLBACK) {
  if (!f || f.cdup) return { ok: false, reason: 'not the top of its own checkout' }
  if (f.branch !== 'master') return { ok: false, reason: `on branch ${f.branch}` }
  if (!record?.new || f.head !== record.new) return { ok: false, reason: 'HEAD is not the update this record watches' }
  const dirty = (f.dirtyFiles || []).filter((p) => p !== 'package-lock.json')
  if (dirty.length) return { ok: false, reason: `tracked files changed: ${dirty.slice(0, 5).join(', ')}` }
  if (!f.oldExists) return { ok: false, reason: 'the old version is missing from git' }
  if (f.deletedListed === false) return { ok: false, reason: 'could not list the files the update deleted (they would be overwritten unsaved)' }
  if (Number.isFinite(f.freeBytes) && f.freeBytes < cfg.minFreeBytes) return { ok: false, reason: `the disk is nearly full (${Math.round(f.freeBytes / 1e6)} MB free)` }
  // Fail CLOSED on data: an unreadable list of conversions or an unreadable marker (a share that is down) means we
  // cannot tell whether the data was converted, so nothing is reset under it.
  // A data folder outside the app folder that is not there at all (a disconnected share or drive letter) answers
  // every marker with ENOENT, which would read as "never converted".
  if (f.dataFolderPresent === false) return { ok: false, reason: 'the shared data folder is not reachable (cannot tell whether its data was converted)' }
  if (!Array.isArray(f.conversions)) return { ok: false, reason: 'could not read the data conversion list' }
  if ((f.unreadableMarkers || []).length) return { ok: false, reason: `could not read the data folder (${f.unreadableMarkers.join(', ')})` }
  const byId = new Map((f.conversions || []).map((c) => [c.id, c]))
  const blocked = (f.changedMarkers || []).filter((id) => byId.get(id)?.olderBuild !== 'reads')
  if (blocked.length) return { ok: false, reason: `data converted during probation: ${blocked.join(', ')}` }
  return { ok: true, reason: 'allowed' }
}

export function offerUpdate(remoteSha, localSha, skip) {
  if (!remoteSha || remoteSha === localSha) return { offer: false, reason: 'already on the latest release' }
  if (skip?.sha && skip.sha === remoteSha) return { offer: false, reason: `${remoteSha.slice(0, 7)} was rolled back on this computer` }
  return { offer: true, reason: 'update available' }
}

// The in-app path: a launch was attempted (attemptAt) but no server at the new sha has started yet.
// busyNow: a sign the launcher is working right now (its npm install running, .app-status/.app-splash touched recently,
// a splash question open, its lock held). lastBusyAt: the last time such a sign was seen. alive: a launcher process
// of this app folder exists (true), none does (false), or it cannot be told (null).
export function launcherVerdict({ attemptAt, newServerAt, now, busyNow = false, lastBusyAt = null, alive = null }, cfg = ROLLBACK) {
  if (newServerAt != null) return 'ok'
  if (attemptAt == null) return 'wait'
  if (now - attemptAt >= cfg.launcherCapMs) return 'failed'
  if (busyNow) return 'wait'
  const quietFor = now - Math.max(attemptAt, lastBusyAt ?? attemptAt)
  return quietFor >= (alive === false ? cfg.launcherGoneMs : cfg.launcherQuietMs) ? 'failed' : 'wait'
}

// src/server/dataConversions.js read as TEXT (the new tree may not even import): each entry's id, marker, olderBuild.
export function parseConversions(src) {
  const out = []
  for (const block of String(src || '').split(/\n\s*\{/).slice(1)) {
    const id = block.match(/\bid:\s*'([^']+)'/)?.[1]
    const marker = block.match(/\bmarker:\s*'([^']+)'/)?.[1]
    if (!id || !marker) continue
    out.push({ id, marker, olderBuild: block.match(/\bolderBuild:\s*'([^']+)'/)?.[1] || null })
  }
  return out
}

// Markers whose state could not be read (anything but "there" or ENOENT), at arm time or now.
export const UNREADABLE = 'unreadable'
export function unreadableMarkers(...snapshots) {
  const out = []
  for (const s of snapshots) for (const [id, v] of Object.entries(s || {})) if (v === UNREADABLE && !out.includes(id)) out.push(id)
  return out
}

// Which conversion markers appeared or changed since the update was armed. before/now: id → mtime (null = absent).
export function changedMarkers(conversions, before, now, armedAtMs) {
  const out = []
  for (const c of conversions || []) {
    const m = now?.[c.id]
    if (m == null) continue
    if (Object.prototype.hasOwnProperty.call(before || {}, c.id)) { if (before[c.id] !== m) out.push(c.id) }
    else if (m >= armedAtMs) out.push(c.id)
  }
  return out
}
