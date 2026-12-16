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
// Each computer's OWN store folder, `.ebiki-store/host-<12 hex of the host name>/`: its writer lock, its identity
// (decided only by the lock holder), its Anki mirror and, from Phase 3, the outbox of answers not yet in Anki.
// Keyed by the COMPUTER NAME, never by the device id (plan docs/plans/2026-12-16-card-store-phase3-prereqs.md,
// "Redesign"): two servers on one computer always meet one lock whatever id each believes it has, and a new id
// strands nothing. Two computers sharing an app folder get two folders; two with the SAME name share one (one writes,
// the other reads). Case-folded (Windows names are case-insensitive); the name itself never becomes a path.
// Phase 2's `.ebiki-store/anki-mirror/` and `.ebiki-store/.writer` belong to older builds; nothing is moved.
export function hostStoreDir(localDir, host) {
  const key = crypto.createHash('sha256').update('ebiki-host\n' + String(host ?? '').toLowerCase()).digest('hex').slice(0, 12)
  return path.join(String(localDir).replace(/[\\/]+$/, ''), STORE_LOCAL_DIR, `host-${key}`)
}

// True when `a` and `b` are the same file reached by any path (device + inode); false when either cannot be read or
// the file system gives no inode (never guessed equal).
function sameFile(fs, a, b) {
  try {
    const x = fs.statSync(a), y = fs.statSync(b)
    return !!x.ino && x.ino === y.ino && x.dev === y.dev
  } catch { return false }
}

// A cheap look before a refused server tries again: the holder record while another holder's beat is fresh AND it names
// this folder (by path or as the same file). Ours, stale, missing, unreadable, or carried along by a copied app folder
// = false (then the real acquire judges, which takes a copy's carried lock over).
export function lockLooksHeld({ dir, token, now = () => Date.now(), fs, staleMs = LOCK_STALE_MS }) {
  try {
    const file = path.join(dir, LOCK_FILE)
    const h = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (!h || h.token === token || !Number.isFinite(h.beatAt) || Math.abs(now() - h.beatAt) >= staleMs) return false
    if (typeof h.dir !== 'string' || (path.resolve(h.dir) !== path.resolve(dir) && !sameFile(fs, path.join(h.dir, LOCK_FILE), file))) return false
    return h
  } catch { return false }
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

export function acquireWriterLock({ dir, deviceId, pid = process.pid, host, port, now = () => Date.now(), fs, isPidAlive = defaultIsPidAlive, staleMs = LOCK_STALE_MS, token: given, legacyFile = null }) {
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
  // The short mutex: true when taken. It holds `<tag>|<taker's clock>`: a busy one is left alone unless that time is
  // MUTEX_STALE_MS away from ours in either direction (never the file's mtime: on a share it is the file server's clock,
  // and a skewed one made a live mutex look stale). A mutex without a time (an older build, torn) falls back to mtime.
  let mine = ''
  const isStale = (text) => {
    const t = Number(String(text).split('|')[1])
    if (Number.isFinite(t) && t > 0) return Math.abs(now() - t) > MUTEX_STALE_MS
    return Date.now() - fs.statSync(mutex).mtimeMs > MUTEX_STALE_MS
  }
  const takeMutex = () => {
    const content = `${tag}|${now()}`
    try { createExclusive(fs, mutex, content, tag); mine = content; return true } catch (e) { if (e?.code !== 'EEXIST') return false }
    // Stale: judged by its content, then moved to a name only we use and checked again there, so a second taker that
    // judged the SAME old mutex never removes the fresh one the first taker made. A fresh one moved by mistake is put
    // back (a link, else an exclusive create where links fail); if the place was taken meanwhile it stays aside, never
    // deleted (its owner's drop finds nothing to remove, which is harmless).
    try {
      const seen = readRaw(mutex)
      if (seen === null || !isStale(seen)) return false
      const aside = `${mutex}.${tag}.stale.tmp`
      fs.renameSync(mutex, aside)
      const got = readRaw(aside)
      if (got !== seen) {
        let back = false
        try { fs.linkSync(aside, mutex); back = true } catch (e) {
          if (e?.code !== 'EEXIST' && got !== null) { try { createExclusive(fs, mutex, got, `${tag}-back`); back = true } catch { /* taken meanwhile */ } }
        }
        if (back) rmQuiet(aside)
        return false
      }
      rmQuiet(aside)
      createExclusive(fs, mutex, content, tag)
      mine = content
      return true
    } catch { /* busy */ }
    return false
  }
  const dropMutex = () => { if (mine && readRaw(mutex) === mine) rmQuiet(mutex); mine = '' }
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

  // An OLDER build on this computer locks `.ebiki-store/.writer` (`legacyFile`) and never looks here: while its lock is
  // fresh and its process alive, this server reads only (else both would write). Another computer's older lock in a
  // shared app folder is that computer's, not ours.
  if (legacyFile) {
    const old = parse(readRaw(legacyFile))
    if (old && old.host === host && old.token !== token && isPidAlive(old.pid) && Number.isFinite(old.beatAt) && Math.abs(now() - old.beatAt) < staleMs) return refused(old)
  }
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
      // Carried along by a copied app folder: it names another folder that is not THIS one by another path (a link, a
      // second drive letter: compared as files, never as path strings).
      else if (!sameFolder && !sameFile(fs, path.join(h.dir, LOCK_FILE), file)) takeOver = true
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
