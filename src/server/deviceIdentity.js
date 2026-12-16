// THIS COMPUTER'S STORE ID (plans docs/plans/2026-12-16-own-card-store.md Task 1, and
// docs/plans/2026-12-16-card-store-phase3-prereqs.md "Redesign after the two reviews").
// Every Ebiki server names itself with a short id. Later phases key each device's own log by it, so two computers must
// never share one, and a computer's id must not change for nothing (whatever was kept under the old one is stranded).
//
// WHERE: `identity.json` inside the computer's OWN store folder, `.ebiki-store/host-<key>/` (writerLock.js
// hostStoreDir), next to its writer lock. ONLY THE LOCK HOLDER WRITES IT (`write: true`); a refused server reads it
// (`write: false`) and never mints. So no two processes ever write the file at once: a shared `store-device.json`
// written by every server on every computer lost updates (review A H1). Older builds' `store-device.json` is read
// once, only as the source of `copiedFrom`, and never written.
//
// SHAPE: { byMachine: { <machine hash>: { deviceId, dir, hostname, createdAt, copiedFrom?, movedFrom?,
// upgradedFrom? } }, ...unknown keys kept }. Keyed by the machine hash, so two cloned machines with one host name keep
// one stable entry EACH (one entry per host name made them swap ids at every start: reviews A M1, B H1). The machine
// id is kept only as an HMAC with a fixed app key (like systemd's app-specific machine id): never raw, never a plain
// hash that could be matched; never changed later (that would re-key every entry).
//   - the machine id unreadable: NO id this session, nothing read or written (a guess handed one machine another's id);
//   - this machine's entry, this folder: its id;
//   - this machine's entry naming another folder: the SAME folder by another path (compared as files, then by a probe
//     file: reviews A M2, A2 H1) keeps the id; a MOVE (the old folder's file is gone, its parent still there) keeps it
//     and re-saves the new folder; a COPY (the old file still there, or its drive missing) mints a new id, `copiedFrom`;
//   - no entry for this machine: an upgrade keeps the older builds' id (below); else a new id;
//   - an own entry this build cannot read (a newer build's shape): no id this session, nothing written (review A M4).
// A file that cannot be READ (not missing) throws and is left alone. A torn or non-JSON read is read again after a
// pause (another server mid-write on Windows: review B H2); still not JSON, or JSON that is not an object, is copied
// aside as `.corrupt-<stamp>` and a new id is minted. A JSON object of an unknown shape is kept and added to.
import crypto from 'crypto'
import path from 'path'
import { sameFolder } from './writerLock.js'

export const IDENTITY_FILE = 'store-device.json' // older builds (Phase 1), read only
export const HOST_IDENTITY_FILE = 'identity.json'
const ID_RE = /^[0-9a-z]{10}$/
const ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz' // base32 without i, l, o, u (never misread)
const MACHINE_KEY = 'ebiki-device-machine-v1' // fixed app key of the HMAC: never change it (it would re-key every entry)

export const identityPath = (selfDir, env = process.env) => (env.EBIKI_LOCAL_DIR || selfDir).replace(/[\\/]+$/, '') + '/' + IDENTITY_FILE

export function newDeviceId() {
  const bytes = crypto.randomBytes(10)
  let s = ''
  for (const b of bytes) s += ALPHABET[b & 31]
  return s
}

// The machine id as stored: HMAC-SHA256 with the fixed app key, first 16 hex characters; '' when unknown.
export function machineHash(raw) {
  if (!raw) return ''
  return crypto.createHmac('sha256', MACHINE_KEY).update(String(raw)).digest('hex').slice(0, 16)
}

// This computer's machine id: Linux /etc/machine-id (then /var/lib/dbus/machine-id), Windows the 64-bit MachineGuid
// through System32's reg.exe by full path (never found through PATH or the current folder), macOS the IOPlatformUUID
// through /usr/sbin/ioreg. Never throws; '' on any failure, an empty value or an unknown platform.
export function readMachineId({ platform, readFile, exec, env = {} } = {}) {
  const out = (r) => (typeof r === 'string' ? r : String(r?.stdout ?? ''))
  try {
    if (platform === 'linux') {
      for (const p of ['/etc/machine-id', '/var/lib/dbus/machine-id']) {
        try { const t = String(readFile(p) ?? '').trim(); if (t && t !== 'uninitialized') return t } catch { /* the next file */ }
      }
      return ''
    }
    if (platform === 'win32') {
      const reg = `${String(env.SystemRoot || 'C:\\Windows').replace(/[\\/]+$/, '')}\\System32\\reg.exe`
      const m = /MachineGuid\s+REG_SZ\s+(\S+)/.exec(out(exec(reg, ['query', 'HKLM\\SOFTWARE\\Microsoft\\Cryptography', '/v', 'MachineGuid', '/reg:64'])))
      return m ? m[1] : ''
    }
    if (platform === 'darwin') {
      const m = /"IOPlatformUUID"\s*=\s*"([^"]+)"/.exec(out(exec('/usr/sbin/ioreg', ['-rd1', '-c', 'IOPlatformExpertDevice'])))
      return m ? m[1] : ''
    }
  } catch { /* '' below */ }
  return ''
}

const defaultRealDir = (fs) => (dir) => {
  try { return (fs?.realpathSync?.native || fs?.realpathSync)?.(dir) || path.resolve(dir) } catch { return path.resolve(dir) }
}
const stamp = () => new Date().toISOString().replace(/[:.]/g, '-')
const validEntry = (e) => !!e && typeof e === 'object' && ID_RE.test(e.deviceId || '')
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
const waitMs = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms) } catch { /* no wait */ } }

// Returns { deviceId, minted, copiedFrom? }, or null when this server has no id this session (a reader with no entry,
// an own entry this build cannot read, an unreadable machine id with several machines saved).
export function loadIdentity({ file, dir, hostname, machineHash: mh = '', legacyFile = null, fs, readUtf8, writeFileAtomic, randomId = newDeviceId, write = false, realDir, pause = () => waitMs(300) }) {
  const real = realDir || defaultRealDir(fs)
  const host = String(hostname || '')
  const here = real(dir)
  // The machine id unreadable: no id this session, nothing read or written (reviews A2 M2, B2 N-M1: every fallback
  // guess could hand one machine another's id, and later its answers).
  if (!mh) return null
  const key = mh
  const answer = (e, minted) => ({ deviceId: e.deviceId, minted, ...(e.copiedFrom ? { copiedFrom: e.copiedFrom } : {}) })
  const legacyEntry = () => {
    if (!legacyFile) return null
    try { const v = JSON.parse(readUtf8(legacyFile)); const e = v?.byHost?.[host] ?? (v?.hostname === host ? v : null); return validEntry(e) ? e : null } catch { return null }
  }
  // The machine keys of other store folders beside ours (other machines sharing this app folder) holding `id`.
  const siblingHolders = (id) => {
    const own = path.dirname(path.resolve(file))
    const root = path.dirname(own)
    let names = []
    try { names = fs.readdirSync(root) } catch { return [] }
    return names.flatMap((n) => {
      const d = path.join(root, n)
      if (d === own) return []
      try { return Object.entries(JSON.parse(readUtf8(path.join(d, path.basename(file))))?.byMachine || {}).filter(([, e]) => e?.deviceId === id).map(([k2]) => k2) } catch { return [] }
    })
  }
  const heldBySibling = (id) => siblingHolders(id).length > 0
  const fresh = (copiedFrom) => {
    let deviceId = randomId()
    if (!ID_RE.test(deviceId || '') || deviceId === copiedFrom) deviceId = newDeviceId()
    return { deviceId, dir: here, hostname: host, createdAt: new Date().toISOString(), ...(copiedFrom ? { copiedFrom } : {}) }
  }

  // Read: missing = null; unreadable throws; torn or not JSON is read again once after a pause.
  const readRaw = () => { try { return readUtf8(file) } catch (e) { if (e?.code === 'ENOENT') return null; throw e } }
  let raw = readRaw()
  let parsed
  const tryParse = (t) => { try { return { ok: true, v: JSON.parse(t) } } catch { return { ok: false } } }
  if (raw !== null) {
    let p = tryParse(raw)
    if (!p.ok || !isObject(p.v)) { pause(); raw = readRaw(); p = raw === null ? { ok: true, v: null } : tryParse(raw) }
    parsed = p
  }

  let base = {}
  let map = {}
  if (raw === null) { /* no file yet */ } else if (!parsed.ok || !isObject(parsed.v)) {
    if (!write) return null
    fs.copyFileSync(file, `${file}.corrupt-${stamp()}`)
  } else {
    base = parsed.v
    map = isObject(base.byMachine) ? base.byMachine : {}
  }
  const save = (entries, drop = []) => {
    const next = { ...map, ...entries }
    for (const k of drop) delete next[k]
    writeFileAtomic(file, JSON.stringify({ ...base, byMachine: next }, null, 2) + '\n')
  }

  const k = key
  let entry = map[k]
  if (entry !== undefined && !validEntry(entry)) return null // a newer build's own entry: no id, nothing written
  if (entry === undefined) {
    if (!write) return null
    // An UPGRADE from the older builds' store-device.json: its entry for this host AND this folder keeps its id (a new
    // id on every upgrade left the old signature looking like a second computer: review A2 L2), unless another
    // machine's store folder here already holds that id (a same-name machine sharing this app folder upgraded first).
    // Any other older entry (another folder: a copy that carried the file along) is only named as copiedFrom.
    const old = legacyEntry()
    if (old && old.dir && (old.dir === here || sameFolder(fs, here, old.dir)) && !heldBySibling(old.deviceId)) {
      const e = { deviceId: old.deviceId, dir: here, hostname: host, createdAt: old.createdAt || new Date().toISOString(), upgradedFrom: IDENTITY_FILE }
      save({ [key]: e })
      return answer(e, false)
    }
    const e = fresh(old?.deviceId)
    save({ [key]: e })
    return answer(e, true)
  }

  // An id kept from the upgrade is checked again at every decision: two same-name machines that both adopted it at
  // the same instant (the sibling check above is not atomic across machines: reviews A3 M1, B3 L4) are told apart by
  // a fixed tie-break, the larger machine hash taking a new id, so both reach the same answer without talking.
  if (write && entry.upgradedFrom && siblingHolders(entry.deviceId).some((other) => other < key)) {
    const e = fresh(entry.deviceId)
    save({ [k]: e })
    return answer(e, true)
  }

  // Our entry: same folder, or a move, or a copy.
  if (!entry.dir || entry.dir === here) return answer(entry, false)
  const storeHere = path.dirname(path.resolve(file))
  const storeThere = path.join(entry.dir, path.relative(path.resolve(dir), storeHere))
  const oldFile = path.join(storeThere, path.basename(file))
  // This folder by another path (a link, a drive letter, a second mount: compared as files, then by a probe; review
  // A2 H1 minted a new id on every tick for two mounts of one share).
  if (sameFolder(fs, storeHere, storeThere)) return answer(entry, false)
  if (!write) return null
  let copy = false
  try {
    const old = JSON.parse(readUtf8(oldFile))
    copy = old?.byMachine?.[k]?.deviceId === entry.deviceId
  } catch (err) {
    // Unreadable (not missing): assume it is still in use. Missing counts as a MOVE only while the folder that held it
    // is still there: an unplugged drive or unmounted share may come back with the original on it.
    if (err?.code !== 'ENOENT') copy = true
    else { try { fs.statSync(path.dirname(entry.dir)) } catch { copy = true } }
  }
  if (copy) {
    const e = fresh(entry.deviceId)
    save({ [k]: e })
    return answer(e, true)
  }
  const moved = { ...entry, dir: here, hostname: host, movedFrom: entry.dir }
  save({ [k]: moved })
  return answer(moved, false)
}
