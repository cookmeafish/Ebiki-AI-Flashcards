// THE DEVICE REGISTRY (plan docs/plans/2026-12-16-own-card-store.md, Task 3).
// Every Ebiki server signs its id, app version and name in the DATA folder: `devices/<deviceId>.json` =
// { deviceId, label, appVersion, fingerprint, firstSeen, lastSeen, copiedFrom? }. Later phases read it to refuse a
// store switch while an old build still uses the folder. Phase 1 only writes and lists it; nothing else reads it.
// Each computer writes only ITS OWN file, so computers on one share never write the same file.
//   - `firstSeen` is kept from a successful read; an own file that cannot be READ is never overwritten (skipped and
//     reported); one that reads but is damaged is skipped while young and, once it stays damaged `corruptAfterMs`,
//     kept aside as `.corrupt-<stamp>` and written fresh;
//   - readers of GET /api/devices must check `X-Ebiki-Offline`: in offline mode the list comes from the local snapshot;
//   - a missing data folder is never created (a dead share reads as missing): only `devices/` inside an existing one;
//   - nothing here throws: the caller logs the reported reason.
// `heartbeatAllowed` is the gate the server applies before each write: online, not during or just after a folder
// switch, and only while this server holds the writer lock.
import path from 'path'

export const DEVICES_DIR = 'devices'
export const HEARTBEAT_MS = 6 * 60 * 60 * 1000
export const SWITCH_QUIET_MS = 3000
const ID_RE = /^[0-9a-z]{10}$/

export function heartbeatAllowed({ holdsLock, offline, switching, switchedAt, now, reachable }) {
  return !!holdsLock && !offline && !switching && reachable !== false && !(now - (switchedAt || 0) < SWITCH_QUIET_MS)
}

export const CORRUPT_AFTER_MS = 10 * 60 * 1000
export function writeHeartbeat({ dataDir, identity, appVersion, label, now = () => Date.now(), fs, writeFileAtomic, readUtf8, corruptAfterMs = CORRUPT_AFTER_MS }) {
  if (!identity || !ID_RE.test(identity.deviceId || '')) return { ok: false, reason: 'no-identity' }
  try { if (!fs.statSync(dataDir).isDirectory()) return { ok: false, reason: 'no-folder' } } catch { return { ok: false, reason: 'no-folder' } }
  const dir = path.join(dataDir, DEVICES_DIR)
  const file = path.join(dir, identity.deviceId + '.json')
  let firstSeen = null
  let text = null
  try { text = readUtf8(file) } catch (e) {
    if (e?.code !== 'ENOENT') return { ok: false, reason: 'unreadable', file, error: e?.message } // could not READ: keep
  }
  if (text !== null) {
    let prev = null
    try { prev = JSON.parse(text) } catch { /* damaged */ }
    if (!prev || typeof prev !== 'object' || prev.deviceId !== identity.deviceId) {
      // Read fine but damaged. Young = maybe still settling (a copy tool, a sync): skipped. STAYS damaged = kept aside
      // as .corrupt-<stamp> and written fresh, else this computer would never sign again.
      let age = 0
      try { age = now() - fs.statSync(file).mtimeMs } catch { age = 0 }
      if (age < corruptAfterMs) return { ok: false, reason: 'unreadable', file }
      try { fs.copyFileSync(file, `${file}.corrupt-${new Date(now()).toISOString().replace(/[:.]/g, '-')}`) } catch (e) { return { ok: false, reason: 'unreadable', file, error: e?.message } }
    } else firstSeen = typeof prev.firstSeen === 'string' ? prev.firstSeen : null
  }
  const at = new Date(now()).toISOString()
  const rec = {
    deviceId: identity.deviceId,
    label: String(label || ''),
    appVersion: String(appVersion || ''),
    fingerprint: identity.fingerprint || '',
    firstSeen: firstSeen || at,
    lastSeen: at,
    ...(identity.copiedFrom ? { copiedFrom: identity.copiedFrom } : {}),
  }
  try {
    try { fs.mkdirSync(dir) } catch (e) { if (e?.code !== 'EEXIST') throw e }
    writeFileAtomic(file, JSON.stringify(rec, null, 2) + '\n')
  } catch (e) { return { ok: false, reason: 'write-failed', file, error: e?.message } }
  return { ok: true, file, record: rec }
}

// devices/ describes the computers that use ONE folder, so a folder switch never copies or merges it into another
// (a return's copy-down listed every share computer in the app folder, and a later join brought deleted ones back).
// The app folder's own devices/ still moves into and out of its stash with the rest (that is the same folder).
export const FOLDER_OWN_ENTRIES = [DEVICES_DIR]
export const carriedEntries = (entries) => entries.filter((e) => !FOLDER_OWN_ENTRIES.includes(e))

// Which signatures still count as using this folder: seen within `maxAgeMs` (a renamed or retired computer leaves its
// old file behind forever, so presence alone proves nothing). A file that cannot be read or dated, or a date ahead of
// this clock, counts as active: a failed read is never taken as "that computer is gone".
export const ACTIVE_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000
export function activeDevices(list, now, { maxAgeMs = ACTIVE_MAX_AGE_MS } = {}) {
  return list.map((d) => {
    const t = Date.parse(d.lastSeen || '')
    return { ...d, active: !d.ok || !Number.isFinite(t) || now - t <= maxAgeMs }
  })
}

// Every device file in the folder, raw (no judging of clocks or versions): [{ deviceId, ok, appVersion, lastSeen,
// label }], an unreadable file as ok: false. No devices/ = []; any other listing failure throws (the route answers
// 500, never an empty list that would read as "no other computers").
export function listDevices({ dataDir, fs, readUtf8 }) {
  let names
  try { names = fs.readdirSync(path.join(dataDir, DEVICES_DIR)) } catch (e) { if (e?.code === 'ENOENT') return []; throw e }
  return names
    .filter((n) => n.endsWith('.json'))
    .sort()
    .map((n) => {
      const deviceId = n.slice(0, -5)
      try {
        const v = JSON.parse(readUtf8(path.join(dataDir, DEVICES_DIR, n)))
        if (!v || typeof v !== 'object') throw new Error('not an object')
        return { deviceId, ok: true, appVersion: typeof v.appVersion === 'string' ? v.appVersion : '', lastSeen: typeof v.lastSeen === 'string' ? v.lastSeen : '', label: typeof v.label === 'string' ? v.label : '' }
      } catch { return { deviceId, ok: false, appVersion: '', lastSeen: '', label: '' } }
    })
}
