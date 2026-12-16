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
// A file that cannot be READ (not missing) throws and is left alone (never write back what failed to read); a file
// that is not JSON is copied aside as `.corrupt-<stamp>` first. Later writes are atomic: a failed one leaves the old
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

const stamp = () => new Date().toISOString().replace(/[:.]/g, '-')
const validEntry = (e) => e && typeof e === 'object' && ID_RE.test(e.deviceId || '')

// The per-host map from a parsed file, or null when the shape is unusable.
function hostMap(v) {
  if (!v || typeof v !== 'object') return null
  if (v.byHost && typeof v.byHost === 'object') {
    const out = {}
    for (const [h, e] of Object.entries(v.byHost)) if (validEntry(e)) out[h] = e
    return out
  }
  if (validEntry(v)) return { [String(v.hostname || '')]: v } // first-draft single record
  return null
}

// Returns { deviceId, fingerprint, minted, copiedFrom? }.
export function loadIdentity({ file, dir = path.dirname(file), hostname, fingerprint, fs, readUtf8, writeFileAtomic, randomId = newDeviceId }) {
  const host = String(hostname || '')
  const here = { fingerprint, hostname: host, dir: realDir(dir, fs) }
  const fresh = (copiedFrom) => {
    let deviceId = randomId()
    if (!ID_RE.test(deviceId || '') || deviceId === copiedFrom) deviceId = newDeviceId()
    return { deviceId, ...here, createdAt: new Date().toISOString(), ...(copiedFrom ? { copiedFrom } : {}) }
  }
  const text = (map) => JSON.stringify({ byHost: map }, null, 2) + '\n'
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
    if (raw === null) {
      const e = fresh()
      try { createExclusive(fs, file, text({ [host]: e })); return answer(e, true) } catch (err) { if (err?.code === 'EEXIST') continue; throw err }
    }
    let map = null
    try { map = hostMap(JSON.parse(raw)) } catch { /* not JSON */ }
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
    if (entry.fingerprint === fingerprint) return answer(entry, false)
    // This computer, another folder: a copy when the old folder still holds this id, else a move.
    let oldStill = false
    if (entry.dir) {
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
    const moved = { ...entry, ...here, movedFrom: entry.dir }
    if (save({ ...map, [host]: moved }, moved)) return answer(moved, false)
  }
  throw new Error('store-device.json kept changing while it was read')
}
