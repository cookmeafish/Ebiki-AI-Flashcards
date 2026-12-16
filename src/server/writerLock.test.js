// One writer per device log (plan docs/plans/2026-12-16-own-card-store.md, Task 2). Invented hosts, pids and ports.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { spawn } from 'child_process'
import { pathToFileURL, fileURLToPath } from 'url'
import { acquireWriterLock, LOCK_FILE, lockTick, hostStoreDir, storeDirFor, sameFolder, lockLooksHeld, STORE_LOCAL_DIR } from './writerLock.js'

describe('a store folder per MACHINE (review B2 N-M2: a Mac host name changes with the network)', () => {
  it('is .ebiki-store/machine-<hash> when the machine id reads, whatever the host name', () => {
    const a = storeDirFor('/opt/ebiki', { machineHash: '0123456789abcdef', host: 'desk-one' })
    expect(a).toBe(path.join('/opt/ebiki', STORE_LOCAL_DIR, 'machine-0123456789abcdef'))
    expect(storeDirFor('/opt/ebiki', { machineHash: '0123456789abcdef', host: 'desk-one.local' })).toBe(a)
    expect(storeDirFor('/opt/ebiki', { machineHash: 'fedcba9876543210', host: 'desk-one' })).not.toBe(a)
  })
  it('falls back to the host folder when the machine id is unreadable or not a hash (never a path from it)', () => {
    for (const bad of ['', null, undefined, '../../etc', 'ABCDEF0123456789', 'short']) expect(storeDirFor('/opt/ebiki', { machineHash: bad, host: 'desk-one' })).toBe(hostStoreDir('/opt/ebiki', 'desk-one'))
  })
})

describe('the host fallback folder (reviews 2026-12-16: a folder per device id gave two writers on one computer)', () => {
  it('is .ebiki-store/host-<12 hex> inside the local folder; the host name itself never becomes a path', () => {
    const d = hostStoreDir('/opt/ebiki/', 'desk-one')
    expect(path.dirname(d)).toBe(path.join('/opt/ebiki', STORE_LOCAL_DIR))
    expect(path.basename(d)).toMatch(/^host-[0-9a-f]{12}$/)
    expect(hostStoreDir('/opt/ebiki', 'desk-one')).toBe(d)
    expect(hostStoreDir('/opt/ebiki', 'desk-two')).not.toBe(d)
    expect(hostStoreDir('/opt/ebiki', '../../etc')).toMatch(/host-[0-9a-f]{12}$/)
  })
  it('host names differing only in case share one folder (Windows names are case-insensitive)', () => {
    expect(hostStoreDir('/opt/ebiki', 'DESK-ONE')).toBe(hostStoreDir('/opt/ebiki', 'desk-one'))
  })
  it('two computers in one app folder each hold their own lock; a second server on one computer is refused, whatever id it holds', () => {
    const local = fs.mkdtempSync(path.join(os.tmpdir(), 'wlock-shared-'))
    alive.add(4100); alive.add(4200); alive.add(4300)
    const a = acquireWriterLock({ dir: hostStoreDir(local, 'desk-one'), deviceId: 'aaaaaaaaaa', pid: 4100, host: 'desk-one', port: 3000, now, fs, isPidAlive })
    const b = acquireWriterLock({ dir: hostStoreDir(local, 'desk-two'), deviceId: 'bbbbbbbbbb', pid: 4200, host: 'desk-two', port: 3000, now, fs, isPidAlive })
    expect([a.ok, b.ok]).toEqual([true, true])
    const a2 = acquireWriterLock({ dir: hostStoreDir(local, 'desk-one'), deviceId: 'cccccccccc', pid: 4300, host: 'desk-one', port: 3001, now, fs, isPidAlive })
    expect(a2.ok).toBe(false)
  })
})

describe('the lock rules the reviews asked for', () => {
  it('a live holder that names THIS folder by another path (a link, a second drive letter) is never taken over as a copy', () => {
    alive.add(4100)
    fs.mkdirSync(dir, { recursive: true })
    const alt = dir + '-alt'
    fs.symlinkSync(dir, alt, 'dir')
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ deviceId: 'old0000000', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 't0', dir: alt }))
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(false)
  })
  it('a fresh mutex is judged by the time its taker wrote in it, never by the file server\'s mtime (clock skew)', () => {
    alive.add(4100)
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock - 60_000, token: 'dead', dir }))
    alive.delete(4100)
    const held = `9999-live|${clock}`
    fs.writeFileSync(f + '.mutex', held)
    const old = new Date(Date.now() - 600_000)
    fs.utimesSync(f + '.mutex', old, old) // the share's clock is far behind: the mtime looks ancient
    lock({ pid: 4200, port: 3001 })
    expect(fs.readFileSync(f + '.mutex', 'utf8')).toBe(held)
  })
  it('where hard links fail, a fresh mutex moved aside by mistake is put back, never deleted', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    const m = f + '.mutex'
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock - 60_000, token: 'dead', dir }))
    fs.writeFileSync(m, `dead-tag|${clock - 60_000}`)
    let race = true
    const racy = {
      ...fs,
      linkSync: () => { throw Object.assign(new Error('no links here'), { code: 'EPERM' }) },
      // the other taker clears the stale mutex and makes its own just before our move-aside
      renameSync: (a, b) => { if (race && a === m) { race = false; fs.rmSync(m); fs.writeFileSync(m, `other-taker|${clock}`) } return fs.renameSync(a, b) },
    }
    lock({ pid: 4200, port: 3001, fs: racy })
    const left = fs.existsSync(m) ? fs.readFileSync(m, 'utf8') : ''
    const aside = fs.readdirSync(dir).filter((n) => n.includes('.stale.'))
    expect(left === `other-taker|${clock}` || aside.length > 0).toBe(true)
  })
  // storeRoot = the folder holding every store folder (and an older build's own `.writer`); `dir` is one of them.
  const root = () => path.dirname(dir)
  const sibling = (name, rec) => {
    const d = name ? path.join(root(), name) : root()
    fs.mkdirSync(d, { recursive: true })
    fs.writeFileSync(path.join(d, LOCK_FILE), JSON.stringify({ deviceId: 'old0000000', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 'other', dir: d, ...rec }))
  }
  it('a fresh lock of an OLDER build (storeRoot/.writer) on this computer counts as a refusal; a stale one does not', () => {
    alive.add(4100)
    sibling('', {})
    expect(lock({ pid: 4200, port: 3001, storeRoot: root() }).ok).toBe(false)
    clock += 60_000
    expect(lock({ pid: 4200, port: 3001, storeRoot: root() }).ok).toBe(true)
  })
  it('another computer\'s lock beside ours (another host name) is not ours to respect', () => {
    alive.add(4100)
    sibling('host-aaaaaaaaaaaa', { host: 'desk-nine' })
    expect(lock({ pid: 4200, port: 3001, storeRoot: root() }).ok).toBe(true)
  })
  it('a fresh live lock in a SIBLING store folder of this same machine (a server that read the machine id differently) refuses', () => {
    alive.add(4100)
    sibling('host-bbbbbbbbbbbb', { machineHash: '' })
    expect(lock({ pid: 4200, port: 3001, storeRoot: root(), machineHash: 'aaaaaaaaaaaaaaaa' }).ok).toBe(false)
  })
  it('a sibling lock of ANOTHER machine with the same host name (both hashes known, different) is not ours', () => {
    alive.add(4100)
    sibling('machine-bbbbbbbbbbbbbbbb', { machineHash: 'bbbbbbbbbbbbbbbb' })
    expect(lock({ pid: 4200, port: 3001, storeRoot: root(), machineHash: 'aaaaaaaaaaaaaaaa' }).ok).toBe(true)
  })
})

describe('same host name, another machine (reviews A2 M1, B2 N-H1: the pid and copy rules belong to ONE machine)', () => {
  it('a fresh lock of another machine with our host name is never taken on a "dead" pid', () => {
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ deviceId: 'otherxxxxx', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 't0', dir, machineHash: 'bbbbbbbbbbbbbbbb' }))
    expect(lock({ pid: 4200, port: 3001, machineHash: 'aaaaaaaaaaaaaaaa' }).ok).toBe(false)
    clock += 60_000
    expect(lock({ pid: 4200, port: 3001, machineHash: 'aaaaaaaaaaaaaaaa' }).ok).toBe(true)
  })
  it('a fresh lock of another machine naming another mount path is never taken as a copy', () => {
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ deviceId: 'otherxxxxx', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 't0', dir: '/mnt/elsewhere/.ebiki-store/x', machineHash: 'bbbbbbbbbbbbbbbb' }))
    expect(lock({ pid: 4200, port: 3001, machineHash: 'aaaaaaaaaaaaaaaa' }).ok).toBe(false)
  })
  it('the record carries our machine hash', () => {
    lock({ machineHash: 'aaaaaaaaaaaaaaaa' })
    expect(onDisk().machineHash).toBe('aaaaaaaaaaaaaaaa')
  })
})

describe('the same folder by two mounts (review A2 H1: no inode match across mounts)', () => {
  it('a probe file seen through the holder\'s path proves the same folder: never taken as a copy', () => {
    alive.add(4100)
    fs.mkdirSync(dir, { recursive: true })
    const alt = dir + '-mount2'
    fs.symlinkSync(dir, alt, 'dir')
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 't0', dir: alt }))
    const noInode = { ...fs, statSync: (p, ...r) => { const s = fs.statSync(p, ...r); return Object.assign(Object.create(Object.getPrototypeOf(s)), s, { ino: 0 }) } }
    expect(lock({ pid: 4200, port: 3001, fs: noInode }).ok).toBe(false)
    expect(fs.readdirSync(dir).filter((n) => n.includes('probe'))).toEqual([])
  })
  it('lockLooksHeld sees the holder\'s own lock through its other mount path without a probe or a pause (review A3 round 4)', () => {
    fs.mkdirSync(dir, { recursive: true })
    const alt = dir + '-mount2'
    fs.symlinkSync(dir, alt, 'dir')
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ pid: 4100, port: 3000, host: 'desk-one', beatAt: clock, token: 'theirs', dir: alt }))
    const noInode = { ...fs, statSync: (p, ...r) => { const s = fs.statSync(p, ...r); return Object.assign(Object.create(Object.getPrototypeOf(s)), s, { ino: 0 }) } }
    expect(lockLooksHeld({ dir, token: 'mine', now, fs: noInode })).toMatchObject({ pid: 4100 })
  })
  it('sameFolder looks once more after a pause when the probe is not seen at first (a network share\'s cache, review B3 L5)', () => {
    fs.mkdirSync(dir, { recursive: true })
    fs.symlinkSync(dir, dir + '-lagged', 'dir')
    let misses = 1
    const lagged = { ...fs, statSync: (p, ...r) => { const s = fs.statSync(p, ...r); return Object.assign(Object.create(Object.getPrototypeOf(s)), s, { ino: 0 }) }, existsSync: (p) => (String(p).endsWith('.probe') && misses-- > 0 ? false : fs.existsSync(p)) }
    expect(sameFolder(lagged, dir, dir + '-lagged', { wait: () => {} })).toBe(true)
  })
  it('sameFolder: equal paths, a link, a probe; another folder or a missing one is not the same', () => {
    fs.mkdirSync(dir, { recursive: true })
    const other = dir + '-copy'
    fs.mkdirSync(other)
    fs.symlinkSync(dir, dir + '-link', 'dir')
    expect(sameFolder(fs, dir, dir)).toBe(true)
    expect(sameFolder(fs, dir, dir + '-link')).toBe(true)
    expect(sameFolder(fs, dir, other)).toBe(false)
    expect(sameFolder(fs, dir, '/no-such-place-q/x')).toBe(false)
  })
  it('lockLooksHeld: a fresh lock of another token is held; ours, a stale one, a missing or torn one are not', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    const ask = (token) => lockLooksHeld({ dir, token, now, fs })
    expect(ask('mine')).toBe(false)
    fs.writeFileSync(f, JSON.stringify({ pid: 4100, host: 'desk-one', beatAt: clock, token: 'theirs', dir }))
    expect(ask('mine')).toBeTruthy()
    expect(ask('theirs')).toBe(false)
    clock += 60_000
    expect(ask('mine')).toBe(false)
    fs.writeFileSync(f, '{ torn')
    expect(ask('mine')).toBe(false)
  })
  it('lockLooksHeld answers the holder (for the log), and a lock naming ANOTHER folder (carried by a copy) is left to acquire', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    fs.writeFileSync(f, JSON.stringify({ pid: 4100, port: 3000, host: 'desk-one', beatAt: clock, token: 'theirs', dir }))
    expect(lockLooksHeld({ dir, token: 'mine', now, fs })).toMatchObject({ pid: 4100, port: 3000 })
    fs.writeFileSync(f, JSON.stringify({ pid: 4100, port: 3000, host: 'desk-one', beatAt: clock, token: 'theirs', dir: '/somewhere/else/.ebiki-store/host-0123456789ab' }))
    expect(lockLooksHeld({ dir, token: 'mine', now, fs })).toBe(false)
  })
})

describe('the 10 s lock timer (L2: a refused server waited up to 6 hours for its next try)', () => {
  const run = (lock, wins) => {
    const calls = []
    const r = lockTick({ lock, holdLock: () => { calls.push('hold'); return wins }, onWon: () => calls.push('won'), onLost: () => calls.push('lost') })
    return { r, calls }
  }
  it('a held lock beats; a failed beat is reported lost', () => {
    expect(run({ ok: true, beat: () => true }, false)).toEqual({ r: 'held', calls: [] })
    expect(run({ ok: true, beat: () => false }, false)).toEqual({ r: 'lost', calls: ['lost'] })
  })
  it('a refused or missing lock is tried again at once, and a win signs right away', () => {
    expect(run({ ok: false }, false)).toEqual({ r: 'refused', calls: ['hold'] })
    expect(run(null, true)).toEqual({ r: 'won', calls: ['hold', 'won'] })
  })
})

let dir
let clock
const now = () => clock
const alive = new Set()
const isPidAlive = (pid) => alive.has(pid)
const lock = (over = {}) => acquireWriterLock({ dir, deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, now, fs, isPidAlive, ...over })
const onDisk = () => JSON.parse(fs.readFileSync(path.join(dir, LOCK_FILE), 'utf8'))

beforeEach(() => {
  dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wlock-')), '.ebiki-store')
  clock = 1_800_000_000_000
  alive.clear()
})

describe('writer lock', () => {
  it('a free lock is taken (the folder is made if missing)', () => {
    const a = lock()
    expect(a.ok).toBe(true)
    expect(onDisk()).toMatchObject({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock })
  })

  it('a live holder on the same host refuses, naming its port', () => {
    alive.add(4100)
    expect(lock().ok).toBe(true)
    clock += 5000
    const b = lock({ pid: 4200, port: 3001 })
    expect(b.ok).toBe(false)
    expect(b.holder).toMatchObject({ pid: 4100, host: 'desk-one', port: 3000 })
  })

  it('a dead pid on the same host is taken over', () => {
    expect(lock().ok).toBe(true) // pid 4100 is not alive
    clock += 1000
    const b = lock({ pid: 4200, port: 3001 })
    expect(b.ok).toBe(true)
    expect(onDisk()).toMatchObject({ pid: 4200, port: 3001 })
  })

  it("another host's beat under 30 s refuses; over 30 s is taken over", () => {
    expect(lock({ host: 'laptop-nine' }).ok).toBe(true)
    clock += 29_000
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(false)
    clock += 2_000
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(true)
    expect(onDisk()).toMatchObject({ host: 'desk-one', pid: 4200 })
  })

  it('beat() refreshes beatAt while the lock is ours, and keeps the holder fresh against others', () => {
    alive.add(4100)
    const a = lock()
    clock += 25_000
    expect(a.beat()).toBe(true)
    expect(onDisk().beatAt).toBe(clock)
    clock += 25_000
    expect(lock({ host: 'laptop-nine', pid: 9, port: 3000 }).ok).toBe(false) // 25 s since the beat
  })

  it('release() removes only our own lock', () => {
    const a = lock()
    expect(a.release()).toBe(true)
    expect(fs.existsSync(path.join(dir, LOCK_FILE))).toBe(false)
    // taken over by another holder: our release and beat leave theirs alone
    const c = lock()
    clock += 1000
    const d = lock({ pid: 4200, port: 3001 }) // 4100 is dead
    expect(d.ok).toBe(true)
    expect(c.beat()).toBe(false)
    expect(c.release()).toBe(false)
    expect(onDisk()).toMatchObject({ pid: 4200, port: 3001 })
  })

  it('a lock carried along by a copied app folder (another folder, another id) is taken over', () => {
    alive.add(4100)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, LOCK_FILE), JSON.stringify({ deviceId: 'old0000000', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 't0', dir: '/somewhere/else/.ebiki-store' }))
    clock += 1000
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(true)
    expect(onDisk()).toMatchObject({ deviceId: 'k3m9q2x7ab', pid: 4200 })
  })

  it('another id in THIS folder with a live holder on this host is refused (a first-start race)', () => {
    alive.add(4100)
    expect(lock({ deviceId: 'old0000000' }).ok).toBe(true)
    clock += 1000
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(false)
  })

  it('a beatAt far in the future (clock moved back) counts as stale', () => {
    alive.add(4100)
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    for (const host of ['laptop-nine', 'desk-one']) {
      fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host, port: 3000, beatAt: clock + 60_000, token: 'future', dir }))
      const r = lock({ pid: 4200, port: 3001 })
      expect(r.ok, host).toBe(true)
      r.release()
    }
    // a little ahead (under 30 s) is still fresh
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'laptop-nine', port: 3000, beatAt: clock + 5_000, token: 'ahead', dir }))
    expect(lock({ pid: 4200, port: 3001 }).ok).toBe(false)
  })

  it('one failed beat (EPERM on the rename) keeps our lock', () => {
    alive.add(4100)
    let failNext = false
    const flaky = { ...fs, renameSync: (a, b) => { if (failNext) { failNext = false; const e = new Error('EPERM'); e.code = 'EPERM'; throw e } return fs.renameSync(a, b) } }
    const a = lock({ fs: flaky })
    failNext = true
    clock += 10_000
    expect(a.beat()).toBe(true)
    expect(a.isOurs()).toBe(true)
    clock += 10_000
    expect(a.beat()).toBe(true)
    expect(onDisk().beatAt).toBe(clock)
  })

  it('acquire takes back a record carrying our own pid and token', () => {
    alive.add(4100)
    const a = lock()
    clock += 5_000
    const again = lock({ token: a.token })
    expect(again.ok).toBe(true)
    expect(onDisk().token).toBe(a.token)
    expect(lock({ token: 'not-ours' }).ok).toBe(false)
  })

  it('a beat never writes while a takeover is in progress, and a finished takeover wins', () => {
    alive.add(4100); alive.add(4200)
    const f = path.join(dir, LOCK_FILE)
    const a = lock()
    const before = fs.readFileSync(f, 'utf8')
    // another server holds the takeover mutex right now
    fs.writeFileSync(f + '.mutex', 'other-tag')
    clock += 10_000
    expect(a.beat()).toBe(true) // still ours, this beat is skipped
    expect(fs.readFileSync(f, 'utf8')).toBe(before)
    // the takeover finishes: their record, mutex gone
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4200, host: 'desk-one', port: 3001, beatAt: clock, token: 'theirs', dir }))
    fs.rmSync(f + '.mutex')
    expect(a.beat()).toBe(false)
    expect(onDisk()).toMatchObject({ pid: 4200, token: 'theirs' })
    expect(a.isOurs()).toBe(false)
  })

  it('a takeover that finds the stale lock replaced meanwhile puts the new one back', () => {
    alive.add(4300)
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock, token: 'dead', dir }))
    let race = true
    // the other taker finishes just before we act on what we read (our rename of it, or our takeover mutex)
    const hit = (a, b) => { if (race && (a === f || b === f + '.mutex')) { race = false; fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4300, host: 'desk-one', port: 3002, beatAt: clock, token: 'fresh', dir })) } }
    const racy = { ...fs, renameSync: (a, b) => { hit(a, b); return fs.renameSync(a, b) }, linkSync: (a, b) => { hit(a, b); return fs.linkSync(a, b) } }
    const r = lock({ pid: 4200, port: 3001, fs: racy })
    expect(r.ok).toBe(false)
    expect(onDisk()).toMatchObject({ pid: 4300, token: 'fresh' })
  })

  it('two takers of one stale mutex: the late one never removes the fresh mutex the first one made (L3)', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    const m = f + '.mutex'
    // a dead holder's lock and its stale takeover mutex (a server died inside the few-millisecond section)
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock - 60_000, token: 'dead', dir }))
    fs.writeFileSync(m, 'dead-tag')
    const old = new Date(Date.now() - 60_000)
    fs.utimesSync(m, old, old)
    let race = true
    // right after we judge the mutex stale, the other taker clears it and makes its own fresh one
    const racy = { ...fs, statSync: (p, ...r) => { const st = fs.statSync(p, ...r); if (race && p === m) { race = false; fs.rmSync(m); fs.writeFileSync(m, 'other-taker-tag') } return st } }
    lock({ pid: 4200, port: 3001, fs: racy })
    expect(fs.readFileSync(m, 'utf8')).toBe('other-taker-tag')
  })

  it('a lock file that could not be read before the takeover is never deleted unchecked', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    const body = JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4100, host: 'desk-one', port: 3000, beatAt: clock - 60_000, token: 'old', dir })
    fs.writeFileSync(f, body)
    alive.add(4300)
    let n = 0
    let race = true
    const hit = (a, b) => { if (race && (a === f || b === f + '.mutex')) { race = false; fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 4300, host: 'desk-one', port: 3002, beatAt: clock, token: 'fresh', dir })) } }
    const blind = {
      ...fs,
      readFileSync: (p, ...rest) => { if (p === f && n++ === 0) { const e = new Error('EBUSY'); e.code = 'EBUSY'; throw e } return fs.readFileSync(p, ...rest) },
      // and a fresh holder replaces it just before our rename
      renameSync: (a, b) => { hit(a, b); return fs.renameSync(a, b) },
      linkSync: (a, b) => { hit(a, b); return fs.linkSync(a, b) },
    }
    lock({ pid: 4200, port: 3001, fs: blind })
    expect(onDisk()).toMatchObject({ pid: 4300, token: 'fresh' })
    expect(fs.readdirSync(dir).filter((x) => x.includes('.stale-'))).toEqual([])
  })

  it('a torn lock file younger than 30 s refuses; older is taken over', () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    fs.writeFileSync(f, '{"pid": 41')
    const t = fs.statSync(f).mtimeMs
    clock = t + 1000
    expect(lock().ok).toBe(false)
    clock = t + 31_000
    expect(lock().ok).toBe(true)
  })
})

describe('writer lock, real processes', () => {
  it('8 processes racing on one stale lock: exactly one winner, its token on disk', async () => {
    fs.mkdirSync(dir, { recursive: true })
    const f = path.join(dir, LOCK_FILE)
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'k3m9q2x7ab', pid: 999999, host: 'race-host', port: 3000, beatAt: Date.now() - 120_000, token: 'stale', dir }))
    const mod = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), 'writerLock.js')).href
    const go = Date.now() + 1500
    const src = `import fs from 'fs'; import { acquireWriterLock } from ${JSON.stringify(mod)};
      while (Date.now() < ${go}) {}
      const r = acquireWriterLock({ dir: ${JSON.stringify(dir)}, deviceId: 'k3m9q2x7ab', host: 'race-host', port: 0, fs })
      process.stdout.write(JSON.stringify({ ok: r.ok, token: r.token || null }))
      setTimeout(() => {}, 2500)`
    const runs = Array.from({ length: 8 }, () => new Promise((resolve) => {
      const c = spawn(process.execPath, ['--input-type=module', '-e', src])
      let out = ''
      c.stdout.on('data', (d) => { out += d })
      c.on('exit', () => resolve(JSON.parse(out || '{"ok":false}')))
    }))
    const results = await Promise.all(runs)
    const winners = results.filter((r) => r.ok)
    expect(winners).toHaveLength(1)
    expect(JSON.parse(fs.readFileSync(f, 'utf8')).token).toBe(winners[0].token)
    expect(fs.readdirSync(dir).filter((x) => x !== LOCK_FILE)).toEqual([])
  }, 20000)
})
