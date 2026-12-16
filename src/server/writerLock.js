// ONE WRITER PER DEVICE LOG (plan docs/plans/2026-12-16-own-card-store.md, Task 2).
// Two Ebiki servers on one computer are normal (the owner's app on 3000, an agent's on 3001) and both read the same
// app folder, so both hold the same device id. Only one may write as that device: the lock file `<dir>/.writer`
// ({ deviceId, pid, host, port, beatAt, token, dir }) names the holder; the other server runs and reads normally.
//   - free: created exclusively (a complete temp file LINKED into place, or `wx` where links fail), so two servers
//     starting together cannot both win and nobody reads a half-written lock;
//   - "fresh" = a beat less than `staleMs` away from now in EITHER direction (a clock moved back leaves a beat in the
//     future: beyond `staleMs` it is stale, else a lock could be held for hours);
//   - same host: a dead pid is taken over, and so is a live pid that is not fresh (a reused pid or a hung holder); a
//     live, fresh holder refuses, whatever device id it names (two ids in ONE folder = a first-start race);
//   - a lock naming another device id AND another folder came along with a copied app folder: taken over;
//   - another host (a shared app folder): fresh refuses, stale is taken over;
//   - a torn lock file counts as held until it is `staleMs` old; one that cannot be read at all is looked at again,
//     never moved on a guess;
//   - a record carrying our own pid, host and token (passed back as `token`) is ours to take back.
// EVERY change to an existing lock file (a takeover's removal, a beat's rewrite, a release) happens under a short
// mutex, `<dir>/.writer.mutex`, created exclusively: moving the file aside instead let a third server slip into the
// empty place and gave two winners (measured: 2 of 5 runs of 8 racing processes). A takeover re-reads under the mutex
// and removes the lock only if it is still exactly what it judged, then competes for the free place by exclusive
// create: of any number of takers exactly one wins. A beat writes only while the file is still ours and checks again
// after; with the mutex busy it skips (still ours). A failed beat (Windows EPERM on a rename) keeps the lock while the
// file is still ours. `beat()` answers "still ours"; `release()` removes only our own lock. A mutex older than
// MUTEX_STALE_MS (a server that died inside the few-millisecond section) is cleared.
import crypto from 'crypto'
import path from 'path'

export const LOCK_FILE = '.writer'
// The lock's folder in this computer's app folder (or EBIKI_LOCAL_DIR), gitignored. Later phases keep the local store here.
export const STORE_LOCAL_DIR = '.ebiki-store'
// Each computer's OWN store folder, `.ebiki-store/<deviceId>/` (its writer lock, its Anki mirror and, from Phase 3,
// the outbox of answers not yet in Anki). An app folder shared by two computers had one lock for both, so the second
// could never write, and one outbox there would mix two computers' answers. Two servers on ONE computer share the
// device id, so they still share one lock. Only a real device id (10 base32 characters) ever becomes a path.
// Phase 2's `.ebiki-store/anki-mirror/` is a rebuildable copy of Anki, left to older builds; nothing is moved.
export function deviceStoreDir(localDir, deviceId) {
  if (!/^[0-9a-z]{10}$/.test(String(deviceId ?? ''))) throw new Error('not a device id')
  return path.join(String(localDir).replace(/[\\/]+$/, ''), STORE_LOCAL_DIR, deviceId)
}
export const LOCK_STALE_MS = 30000
export const LOCK_BEAT_MS = 10000
export const MUTEX_STALE_MS = 5000
const pause = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms) } catch { /* no wait available */ } }

export function defaultIsPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try { process.kill(pid, 0); return true } catch (e) { return e?.code === 'EPERM' }
}

// Creates `file` with `text` only if it does not exist (throws EEXIST otherwise), never visible half-written.
export function createExclusive(fs, file, text, tag = `${process.pid}-${crypto.randomBytes(4).toString('hex')}`) {
  const tmp = `${file}.${tag}.new.tmp`
  fs.writeFileSync(tmp, text)
  try {
    try { fs.linkSync(tmp, file) } catch (e) {
      if (e?.code === 'EEXIST') throw e
      // No hard links on this file system: an exclusive create (a reader may briefly see it empty: torn = held).
      const fd = fs.openSync(file, 'wx')
      try { fs.writeSync(fd, text) } finally { fs.closeSync(fd) }
    }
  } finally { try { fs.rmSync(tmp, { force: true }) } catch { /* harmless */ } }
}

// One tick of the server's 10 s lock timer: a held lock beats (a failed beat = lost); a refused or missing one is
// tried again at once, so a server refused while another held the lock becomes the writer within one tick of that
// holder stopping (it waited for the 6-hour heartbeat before), and a won lock signs right away (`onWon`).
export function lockTick({ lock, holdLock, onWon, onLost }) {
  if (lock?.ok) {
    if (lock.beat()) return 'held'
    onLost()
    return 'lost'
  }
  if (!holdLock()) return 'refused'
  onWon()
  return 'won'
}

export function acquireWriterLock({ dir, deviceId, pid = process.pid, host, port, now = () => Date.now(), fs, isPidAlive = defaultIsPidAlive, staleMs = LOCK_STALE_MS, token: given }) {
  const file = path.join(dir, LOCK_FILE)
  const here = path.resolve(dir)
  const token = given || crypto.randomBytes(8).toString('hex')
  const tag = `${pid}-${token}`
  const record = () => JSON.stringify({ deviceId, pid, host, port, beatAt: now(), token, dir: here })
  const parse = (text) => { try { const v = JSON.parse(String(text).replace(/^﻿/, '')); return v && typeof v === 'object' ? v : null } catch { return null } }
  const readRaw = (f) => { try { return fs.readFileSync(f, 'utf8') } catch { return null } }
  const ours = () => parse(readRaw(file))?.token === token
  const rmQuiet = (f) => { try { fs.rmSync(f, { force: true }) } catch { /* harmless */ } }
  const mutex = file + '.mutex'
  // The short mutex: true when taken. A busy one is left alone unless it is MUTEX_STALE_MS old (wall clock vs mtime).
  const takeMutex = () => {
    try { createExclusive(fs, mutex, tag, tag); return true } catch (e) { if (e?.code !== 'EEXIST') return false }
    // Stale: judged by its content, then moved to a name only we use and checked again there, so a second taker that
    // judged the SAME old mutex can never remove the fresh one the first taker made (it is put back untouched).
    try {
      const seen = readRaw(mutex)
      if (seen === null || Date.now() - fs.statSync(mutex).mtimeMs <= MUTEX_STALE_MS) return false
      const aside = `${mutex}.${tag}.stale.tmp`
      fs.renameSync(mutex, aside)
      if (readRaw(aside) !== seen) {
        try { fs.linkSync(aside, mutex) } catch { /* a third taker already holds it */ }
        rmQuiet(aside)
        return false
      }
      rmQuiet(aside)
      createExclusive(fs, mutex, tag, tag)
      return true
    } catch { /* busy */ }
    return false
  }
  const dropMutex = () => { if (readRaw(mutex) === tag) rmQuiet(mutex) }
  const withMutex = (fn, busy) => {
    for (let i = 0; i < 50; i++) {
      if (takeMutex()) { try { return fn() } finally { dropMutex() } }
      if (busy !== undefined) return busy
      pause(2)
    }
    return undefined
  }
  fs.mkdirSync(dir, { recursive: true })

  const handle = {
    ok: true,
    file,
    token,
    isOurs: ours,
    beat() {
      const r = withMutex(() => {
        if (!ours()) return false
        const tmp = `${file}.${tag}.beat.tmp`
        try { fs.writeFileSync(tmp, record()); fs.renameSync(tmp, file) } catch { rmQuiet(tmp) } // EPERM: kept while ours
        return ours() // checked again after the write
      }, 'busy')
      return r === 'busy' ? ours() : !!r
    },
    release() {
      return !!withMutex(() => {
        if (!ours()) return false
        try { fs.unlinkSync(file); return true } catch { return false }
      })
    },
  }
  const refused = (h) => ({ ok: false, holder: { pid: h?.pid ?? null, host: h?.host ?? null, port: h?.port ?? null, beatAt: h?.beatAt ?? null } })

  let last = null
  for (let attempt = 0; attempt < 12; attempt++) {
    try { createExclusive(fs, file, record(), tag); return handle } catch (e) { if (e?.code !== 'EEXIST') throw e }
    const raw = readRaw(file)
    if (raw === null) continue // gone meanwhile (try again) or unreadable (look again; never moved unseen)
    const h = parse(raw)
    last = h
    let takeOver
    if (!h) {
      let age = 0
      try { age = now() - fs.statSync(file).mtimeMs } catch { continue }
      takeOver = age >= staleMs
    } else {
      const fresh = Number.isFinite(h.beatAt) && Math.abs(now() - h.beatAt) < staleMs
      const sameFolder = !h.dir || h.dir === here
      if (h.pid === pid && h.host === host && h.token === token) takeOver = true // our own record: take it back
      else if (h.deviceId !== deviceId && !sameFolder) takeOver = true // carried along by a copied app folder
      else if (h.host === host) takeOver = !(isPidAlive(h.pid) && fresh)
      else takeOver = !fresh
    }
    if (!takeOver) return refused(h)
    // Removed only under the mutex and only if it is still exactly what we judged (another taker may have replaced
    // it since our read); then the free place goes to whoever creates it first, judged again on the next round.
    withMutex(() => { if (readRaw(file) === raw) { try { fs.unlinkSync(file) } catch { /* gone already */ } } })
  }
  return refused(last || parse(readRaw(file)))
}
