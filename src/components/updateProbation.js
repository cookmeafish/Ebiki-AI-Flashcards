// The page half of the update rollback (plan docs/plans/2026-12-16-update-rollback.md; the guard is
// scripts/update-guard.mjs, the server half src/server/updateHealth.js). Pure decisions plus one runner that takes
// every browser piece as an argument (tested without a browser; App wires it with the real ones).
//
// While a new version is on probation the page:
//   - says it loaded (`load`),
//   - loads EVERY on-demand chunk once (a broken lazy screen would otherwise crash only when opened, long after the
//     guard stopped watching). A failure first reloads the page, up to CHUNK_RELOADS times: on the first start after
//     a dependency change Vite's optimizer can answer a dynamic import with a 504 until it has re-bundled, and that
//     is not a broken release. Only a chunk that still fails after those reloads is posted as a crash.
//   - says `ok` after a minute visible with every chunk loaded.
// After a rollback the saved chat (and a study session with nothing owed to Anki) are cleared before App reads them
// (they may have been written by the newer version), and a one-time notice is returned for App to show.
import { unsyncedInSnapshot } from '../utils/studySession.js'

export const OK_AFTER_MS = 60000
export const SESSION_KEYS = ['ebiki-study-session', 'ebiki-chat-session']
const STUDY_KEY = 'ebiki-study-session'
const reloadKey = (sha) => `ebiki-chunk-reload-${String(sha || '').slice(0, 12)}`
const crashReloadKey = (sha) => `ebiki-crash-reload-${String(sha || '').slice(0, 12)}`

// Up to this many reloads before a failing chunk counts: Vite discovers dependencies while the sweep imports every
// screen, and each re-bundle can answer the previous imports with a 504 again (measured: one round per batch of
// newly found dependencies on a fresh copy). index.html's boot watchdog uses the same number (bootWatchdog.test.js).
export const CHUNK_RELOADS = 3

export function sweepDecision({ failed, reloads = 0, max = CHUNK_RELOADS }) {
  if (!failed.length) return 'ok'
  return reloads >= max ? 'crash' : 'reload'
}

// A render crash while on probation: the first one reloads WITHOUT the saved session (what most often re-crashes),
// never a second time for the same version.
export function crashReloadDecision({ probation, reloadedAlready }) {
  return probation && !reloadedAlready ? 'reloadClean' : 'stay'
}

// sessionStorage, else the tab's window.name (it survives a reload of the same tab), so a reload count is never lost
// to a browser that refuses storage. getPrimary is a function: merely reading window.sessionStorage can throw.
// Throws only when neither works.
const NAME_TAG = 'ebiki-store:'
export function pageStore(getPrimary, nameBox) {
  const primary = () => { const s = getPrimary(); if (!s) throw new Error('no storage'); return s }
  const readName = () => { const v = String(nameBox.get() || ''); try { return v.startsWith(NAME_TAG) ? JSON.parse(v.slice(NAME_TAG.length)) : {} } catch { return {} } }
  const writeName = (o) => nameBox.set(NAME_TAG + JSON.stringify(o))
  return {
    getItem(k) {
      try { return primary().getItem(k) } catch { /* fall back */ }
      const o = readName()
      return Object.prototype.hasOwnProperty.call(o, k) ? String(o[k]) : null
    },
    setItem(k, v) {
      try { primary().setItem(k, String(v)); return } catch { /* fall back */ }
      const o = readName(); o[k] = String(v); writeName(o)
    },
    removeItem(k) {
      try { primary().removeItem(k); return } catch { /* fall back */ }
      const o = readName(); delete o[k]; writeName(o)
    },
  }
}

// Clear what the newer version may have written, never answers Anki has not received yet: a study session with
// ratings still owed (or a review call that may have landed, `uncertainSync`) stays; the study screen then syncs it.
export function clearSavedSession(local) {
  for (const k of SESSION_KEYS) {
    try {
      if (k === STUDY_KEY) {
        const raw = local.getItem(k)
        if (raw) {
          let snap = null
          try { snap = JSON.parse(raw) } catch { /* unreadable: nothing in it can be synced */ }
          const uncertain = snap?.uncertainSync && typeof snap.uncertainSync === 'object' && Object.keys(snap.uncertainSync).length > 0
          if (snap && (unsyncedInSnapshot(snap) > 0 || uncertain)) continue
        }
      }
      local.removeItem(k)
    } catch { /* storage unavailable */ }
  }
}

// The browsers' words for "a module (a lazy screen's chunk) could not be fetched".
const CHUNK_ERROR = /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS|Loading chunk \S+ failed/i
export function isChunkError(error) {
  if (!error) return false
  return error.name === 'ChunkLoadError' || CHUNK_ERROR.test(String(error.message || error))
}

let lastHealth = null
let pendingNotice = null
let pageCrashed = false
export const probationState = () => lastHealth
// The one-time notice after a rollback ('rolledBack' | 'manual' | null), taken once by App.
export function takeRollbackNotice() { const n = pendingNotice; pendingNotice = null; return n }

// Reload once more for a failing chunk, or say it is time to post. The count is shared by the sweep and a lazy screen
// failing inside the app (one budget per version). 'reload' | 'crash' | 'crashOnce' (no storage: one event, weight 1).
function chunkStep(session, sha) {
  const key = reloadKey(sha)
  let reloads
  try { reloads = Number(session.getItem(key)) || 0 } catch { return 'crashOnce' }
  if (sweepDecision({ failed: ['x'], reloads }) === 'crash') return 'crash'
  try { session.setItem(key, String(reloads + 1)) } catch { return 'crashOnce' }
  return 'reload'
}

// deps: { getHealth, post, loaders, session, local, reload, whenVisibleFor, loadedAgoMs, ready }
export async function runProbation(deps) {
  let health = null
  const ready = () => { try { deps.ready?.() } catch { /* the page renders anyway */ } }
  try { health = await deps.getHealth() } catch { health = null }
  if (!health || typeof health !== 'object') { ready(); return { notice: null, probation: false } }
  lastHealth = health
  if (health.clearSession) clearSavedSession(deps.local)
  const notice = health.rolledBack ? 'rolledBack' : health.manual ? 'manual' : null
  pendingNotice = notice
  ready() // App may render now: the saved session it reads is the one that is safe for this version
  if (!health.probation) return { notice, probation: false }

  try { await deps.post({ kind: 'load' }) } catch { /* the guard reads what arrives */ }
  const failed = []
  for (const [name, load] of deps.loaders()) {
    try { await load() } catch { failed.push(name) }
  }
  if (failed.length) {
    const step = chunkStep(deps.session, health.startSha)
    if (step === 'reload') { deps.reload(); return { notice, probation: true } }
    try { await deps.post({ kind: 'crash', chunk: failed[0], loadedAgoMs: deps.loadedAgoMs(), ...(step === 'crashOnce' ? { once: true } : {}) }) } catch { /* */ }
    return { notice, probation: true }
  }
  // Never `ok` from a page that crashed meanwhile (the error screen is not a healthy app).
  deps.whenVisibleFor(OK_AFTER_MS, () => { if (!pageCrashed) Promise.resolve(deps.post({ kind: 'ok' })).catch(() => {}) })
  return { notice, probation: true }
}

// For ErrorBoundary: report a render crash and decide whether to reload. A lazy screen whose chunk failed to load goes
// through the chunk budget (quiet reloads, then one chunk crash); any other crash posts and reloads once without the
// saved session. Returns 'reload' | 'reloadClean' | 'stay'.
export function onRenderCrash({ error, post, session, local, reload, loadedAgoMs }) {
  pageCrashed = true
  const h = lastHealth
  if (!h || !h.probation) return 'stay'
  if (isChunkError(error)) {
    const step = chunkStep(session, h.startSha)
    if (step === 'reload') { reload(); return 'reload' }
    try { post({ kind: 'crash', chunk: 'render', loadedAgoMs: loadedAgoMs(), ...(step === 'crashOnce' ? { once: true } : {}) }) } catch { /* */ }
    return 'stay'
  }
  try { post({ kind: 'crash', loadedAgoMs: loadedAgoMs() }) } catch { /* */ }
  const key = crashReloadKey(h.startSha)
  let reloadedAlready = false
  try { reloadedAlready = session.getItem(key) === '1' } catch { reloadedAlready = true }
  const d = crashReloadDecision({ probation: true, reloadedAlready })
  if (d === 'reloadClean') {
    try { session.setItem(key, '1') } catch { return 'stay' }
    clearSavedSession(local)
    reload()
  }
  return d
}
