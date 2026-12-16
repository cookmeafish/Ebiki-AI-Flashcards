// THIS COMPUTER'S STORE ID (plan docs/plans/2026-12-16-own-card-store.md, Task 1).
// Every Ebiki server names itself with a short id kept in `store-device.json` in this computer's APP folder (or
// EBIKI_LOCAL_DIR for test runs, like active-deck.json), never on the share. Later phases key each device's own log
// by it, so two computers must never share one: a copied app folder carries the file along, and the fingerprint
// (host name + the folder's real path) tells a copy from the original.
// The file holds ONE ENTRY PER HOST NAME ({ byHost: { <host>: { deviceId, fingerprint, hostname, dir, createdAt,
// copiedFrom?, movedFrom? } } }): an app folder SHARED by two computers (one folder on a network drive, started from
// both) keeps one stable id per computer. With a single record they saw each other's host name at every start, minted
// a new id each time, swapped forever and filled devices/ with throwaway ids.
//   - this host's entry with the same fingerprint: its id;
//   - no entry for this host: a new id; `copiedFrom` = the newest id this folder already held on another host (a
//     copy to another computer or VM, or a shared folder's other computer: informational only);
//   - this host's entry, another folder: a MOVE keeps the id when the old folder no longer holds it, a COPY (the old
//     folder still holds it) gets a new one. A restored old folder then also holds the moved id (plan, Watch for 2).
// The first write CREATES the file exclusively: two servers starting together both minted an id and the last write
// won, so they ran under two ids. The loser now re-reads and takes the winner's id.
// A caller that knows the computer's machine id (readMachineId) passes machineHash(raw) as `machineHash`: new entries
// save it, and this host's entry with the same fingerprint is kept only when the option is '' or the saved entry
// carries the same hash. A copied app folder (same host name, same path) on another computer then mints a new id
// with `copiedFrom` = the old one instead of reusing it. The raw machine id never leaves the computer: only its
// hash is saved, logged or put in an error.
// A file that cannot be READ (not missing) throws and is left alone (never write back what failed to read); a file
// that is not JSON, or is JSON that is not an object, is copied aside as `.corrupt-<stamp>` first. A JSON object this
// build cannot read (an unknown shape, host entries it does not recognise) is KEPT: saving merges into the parsed
// file, so unknown top-level keys and invalid entries survive. Later writes are atomic: a failed one leaves the old
// file. The single-record shape written by the first draft of this phase is read as that host's entry.
import crypto from 'crypto'
import path from 'path'
import { createExclusive } from './writerLock.js'

export const IDENTITY_FILE = 'store-device.json'
const ID_RE = /^[0-9a-z]{10}$/
const ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz' // base32 without i, l, o, u (never misread)

export const identityPath = (selfDir, env = process.env) => (env.EBIKI_LOCAL_DIR || selfDir).replace(/[\\/]+$/, '') + '/' + IDENTITY_FILE

export function newDeviceId() {
  const bytes = crypto.randomBytes(10)
  let s = ''
  for (const b of bytes) s += ALPHABET[b & 31]
  return s
}

function realDir(dir, fs) {
  try { return (fs?.realpathSync?.native || fs?.realpathSync)?.(dir) || path.resolve(dir) } catch { return path.resolve(dir) }
}

// sha256 of host name + the folder's real path (NFC: macOS lists decomposed names), first 16 hex characters.
export function machineFingerprint({ hostname, selfDir, fs }) {
  const p = realDir(selfDir, fs).normalize('NFC').replace(/[\\/]+$/, '')
  return crypto.createHash('sha256').update(String(hostname || '') + '\n' + p).digest('hex').slice(0, 16)
}

// The machine id hashed: '' for an empty raw id, else sha256('ebiki-machine\n' + raw), first 16 hex characters.
// Only the hash is ever saved or logged; the raw id stays on this computer.
export function machineHash(raw) {
  if (!raw) return ''
  return crypto.createHash('sha256').update('ebiki-machine\n' + String(raw)).digest('hex').slice(0, 16)
}

// This computer's machine id: linux /etc/machine-id (then /var/lib/dbus/machine-id), Windows the MachineGuid
// registry value, macOS the IOPlatformUUID. Never throws; '' on any failure or an unknown platform.
export function readMachineId({ platform, readFile, exec } = {}) {
  const out = (r) => (typeof r === 'string' ? r : String(r?.stdout ?? ''))
  try {
    if (platform === 'linux') {
      for (const p of ['/etc/machine-id', '/var/lib/dbus/machine-id']) {
        try { const t = String(readFile(p) ?? '').trim(); if (t) return t } catch { /* try the next file */ }
      }
      return ''
    }
    if (platform === 'win32') {
      const m = /MachineGuid\s+REG_SZ\s+(\S+)/.exec(out(exec('reg', ['query', 'HKLM\\SOFTWARE\\Microsoft\\Cryptography', '/v', 'MachineGuid'])))
      return m ? m[1] : ''
    }
    if (platform === 'darwin') {
      const m = /"IOPlatformUUID"\s*=\s*"([^"]+)"/.exec(out(exec('ioreg', ['-rd1', '-c', 'IOPlatformExpertDevice'])))
      return m ? m[1] : ''
    }
    return ''
  } catch { return '' }
}

const stamp = () => new Date().toISOString().replace(/[:.]/g, '-')
const validEntry = (e) => e && typeof e === 'object' && ID_RE.test(e.deviceId || '')

// The per-host map from a parsed file, or null when the file is not a JSON object (not JSON, an array, a number,
// null) and is set aside. A JSON object with no byHost that is not a single record gives {} : it is kept, and our
// own byHost is added to it on save.
function hostMap(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null
  if (v.byHost && typeof v.byHost === 'object') {
    const out = {}
    for (const [h, e] of Object.entries(v.byHost)) if (validEntry(e)) out[h] = e
    return out
  }
  if (validEntry(v)) return { [String(v.hostname || '')]: v } // first-draft single record
  return {} // a JSON object this build cannot read: keep it
}

// Whether a parsed top level is a JSON object worth merging our map into on save: any JSON object that is not the
// first draft's single record (its invalid host entries and unknown top-level keys must survive).
const keepBase = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && !(validEntry(v) && !(v.byHost && typeof v.byHost === 'object'))

// Returns { deviceId, fingerprint, minted, copiedFrom? }. `machineHash` (machineHash(readMachineId(...)), '' when
// unknown) is saved with every new entry; a saved entry with another hash is another computer's, not ours.
export function loadIdentity({ file, dir = path.dirname(file), hostname, fingerprint, fs, readUtf8, writeFileAtomic, randomId = newDeviceId, machineHash = '' }) {
  const host = String(hostname || '')
  const here = { fingerprint, hostname: host, dir: realDir(dir, fs) }
  const fresh = (copiedFrom) => {
    let deviceId = randomId()
    if (!ID_RE.test(deviceId || '') || deviceId === copiedFrom) deviceId = newDeviceId()
    return { deviceId, ...here, createdAt: new Date().toISOString(), ...(copiedFrom ? { copiedFrom } : {}), ...(machineHash ? { machineHash } : {}) }
  }
  // What the file is written as: `base` is the parsed file when this build must keep what it cannot read, so the
  // merged byHost keeps the entries hostMap dropped and every unknown top-level key.
  let base = null
  const text = (map) => JSON.stringify(
    base ? { ...base, byHost: { ...(base.byHost && typeof base.byHost === 'object' && !Array.isArray(base.byHost) ? base.byHost : {}), ...map } } : { byHost: map },
    null, 2) + '\n'
  const answer = (e, minted) => ({ deviceId: e.deviceId, fingerprint, minted, ...(e.copiedFrom ? { copiedFrom: e.copiedFrom } : {}) })
  const read = () => { try { return readUtf8(file) } catch (e) { if (e?.code === 'ENOENT') return null; throw e } }
  // Writes `map` and checks this host's entry really landed (another computer sharing the folder may have written
  // its own entry at the same moment); false = read again and decide again.
  const save = (map, e) => {
    writeFileAtomic(file, text(map))
    try { return hostMap(JSON.parse(read() ?? 'null'))?.[host]?.deviceId === e.deviceId } catch { return false }
  }

  for (let attempt = 0; attempt < 5; attempt++) {
    const raw = read()
    base = null
    if (raw === null) {
      const e = fresh()
      try { createExclusive(fs, file, text({ [host]: e })); return answer(e, true) } catch (err) { if (err?.code === 'EEXIST') continue; throw err }
    }
    let map = null
    try {
      const v = JSON.parse(raw)
      map = hostMap(v)
      if (map !== null && keepBase(v)) base = v
    } catch { /* not JSON */ }
    if (!map) {
      fs.copyFileSync(file, `${file}.corrupt-${stamp()}`)
      const e = fresh()
      writeFileAtomic(file, text({ [host]: e }))
      return answer(e, true)
    }
    const entry = map[host]
    if (!entry) {
      const others = Object.values(map).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      const e = fresh(others[0]?.deviceId)
      if (save({ ...map, [host]: e }, e)) return answer(e, true)
      continue
    }
    if (entry.fingerprint === fingerprint) {
      // Same host name and folder path. With a machine hash known, a saved entry saved by another machine (a copied
      // app folder on a second computer) is not ours: a new id, `copiedFrom` the old one, saved like the other new-id
      // paths (false = read again and decide again). Without one, the saved entry stays and the file is not rewritten.
      if (machineHash && entry.machineHash !== machineHash) {
        const e = fresh(entry.deviceId)
        if (save({ ...map, [host]: e }, e)) return answer(e, true)
        continue
      }
      return answer(entry, false)
    }
    // This computer, another folder: a copy when the old folder still holds this id, else a move.
    // An entry another machine saved is never ours to move (a copy whose old path does not exist on this machine).
    let oldStill = !!(machineHash && entry.machineHash && entry.machineHash !== machineHash)
    if (oldStill) { /* decided */ } else if (entry.dir) {
      try {
        const old = hostMap(JSON.parse(readUtf8(path.join(entry.dir, path.basename(file)))))
        oldStill = old?.[host]?.deviceId === entry.deviceId
      } catch (err) {
        // Unreadable (not missing): assume it is still in use. Missing counts as a MOVE only while the folder that held
        // it is still there: a whole unplugged drive or unmounted share may come back with the original on it.
        if (err?.code !== 'ENOENT') oldStill = true
        else { try { fs.statSync(path.dirname(entry.dir)) } catch { oldStill = true } }
      }
    } else oldStill = true
    if (oldStill) {
      const e = fresh(entry.deviceId)
      if (save({ ...map, [host]: e }, e)) return answer(e, true)
      continue
    }
    const moved = { ...entry, ...here, movedFrom: entry.dir, ...(machineHash ? { machineHash } : {}) }
    if (save({ ...map, [host]: moved }, moved)) return answer(moved, false)
  }
  throw new Error('store-device.json kept changing while it was read')
}
