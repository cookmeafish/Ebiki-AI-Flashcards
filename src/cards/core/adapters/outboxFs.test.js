// The outbox on disk (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task D): one file per answer, created
// exclusively (G1), damaged files set aside and counted, settled answers removed after a capped log line (decision 8),
// a renamed computer's outbox adopted (G5). Real files in a temp folder.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { appendItem, readItems, writeItem, removeItem, adoptOutboxes, outboxDir, LOG_CAP_BYTES } from './outboxFs.js'
import { newItem, transition } from '../outbox.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8').replace(/^﻿/, '')
const writeFileAtomic = (f, text) => { const tmp = `${f}.${process.pid}.tmp`; fs.writeFileSync(tmp, text); fs.renameSync(tmp, f) }
let root
let store
beforeEach(() => { root = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-outbox-')); store = path.join(root, 'machine-aaaa'); fs.mkdirSync(store) })
afterEach(() => { fs.rmSync(root, { recursive: true, force: true }) })

const item = (key, over = {}) => newItem({
  key, kind: 'rating', cardId: 1000 + Number(key.replace(/\D/g, '') || 0), deck: 'Invented', ease: 3, rating: 'good',
  answeredAt: 1_700_000_000_000, basedOnAt: 1_699_999_000_000, preSchedule: null,
  collectionKey: 'profA:1', deviceId: 'dev-a', ...over,
})

describe('appendItem', () => {
  it('writes one file per answer and refuses a key that is not file-safe', () => {
    expect(appendItem({ storeDir: store, item: item('k1'), fs })).toEqual({ ok: true, existed: false })
    expect(fs.readdirSync(outboxDir(store)).filter((f) => f.endsWith('.json'))).toEqual(['k1.json'])
    expect(() => appendItem({ storeDir: store, item: { ...item('k2'), key: '../evil' }, fs })).toThrow()
  })
  it('on a drive with no hard links, still exclusive: the first answer is kept', () => {
    const noLink = { ...fs, linkSync: () => { throw Object.assign(new Error('no links'), { code: 'EPERM' }) } }
    expect(appendItem({ storeDir: store, item: item('k1', { ease: 1 }), fs: noLink })).toEqual({ ok: true, existed: false })
    expect(appendItem({ storeDir: store, item: item('k1', { ease: 4 }), fs: noLink })).toEqual({ ok: true, existed: true })
    expect(readItems({ storeDir: store, fs, readUtf8 }).items.map((x) => x.ease)).toEqual([1])
    expect(fs.readdirSync(outboxDir(store)).filter((f) => f.endsWith('.tmp'))).toEqual([])
  })
  it('the same key twice keeps the first answer (a resend of the same append is harmless)', () => {
    appendItem({ storeDir: store, item: item('k1', { ease: 1 }), fs })
    expect(appendItem({ storeDir: store, item: item('k1', { ease: 4 }), fs })).toEqual({ ok: true, existed: true })
    expect(readItems({ storeDir: store, fs, readUtf8 }).items[0].ease).toBe(1)
  })
  it('G1: two writers appending at once never overwrite each other, lock or no lock', async () => {
    // Two "servers" each append 200 answers, interleaved in random order; each also rewrites the state of the
    // items it sees, as a holder that briefly believed it had the lock would. No answer may be lost or duplicated.
    const keysA = Array.from({ length: 200 }, (_, i) => `a${i}`)
    const keysB = Array.from({ length: 200 }, (_, i) => `b${i}`)
    const jobs = [...keysA, ...keysB].sort(() => Math.random() - 0.5)
    await Promise.all(jobs.map(async (k, i) => {
      await new Promise((r) => setTimeout(r, i % 7))
      appendItem({ storeDir: store, item: item(k), fs })
      if (i % 5 === 0) {
        const seen = readItems({ storeDir: store, fs, readUtf8 }).items
        const pick = seen[i % seen.length]
        if (pick && pick.state === 'pending') writeItem({ storeDir: store, item: transition(pick, { type: 'send' }, i), fs, writeFileAtomic })
      }
    }))
    const all = readItems({ storeDir: store, fs, readUtf8 })
    expect(all.damaged).toBe(0)
    expect(all.items.map((x) => x.key).sort()).toEqual([...keysA, ...keysB].sort())
  })
  it('G1 across two real processes: 2 x 200 appends at the same moment, every answer on disk exactly once', async () => {
    const mod = path.join(path.dirname(new URL(import.meta.url).pathname), 'outboxFs.js')
    const script = (tag) => `
      const { appendItem } = await import(${JSON.stringify(mod)})
      const fs = await import('fs')
      for (let i = 0; i < 200; i++) appendItem({ storeDir: ${JSON.stringify(store)}, fs: fs.default, item: {
        key: '${tag}' + i, kind: 'rating', cardId: i, deck: 'Invented', ease: 3, answeredAt: 1, basedOnAt: 0,
        collectionKey: 'profA:1', deviceId: 'dev-${tag}', preSchedule: null, state: 'pending' } })`
    const { spawn } = await import('child_process')
    const run = (tag) => new Promise((resolve, reject) => {
      const p = spawn(process.execPath, ['--input-type=module', '-e', script(tag)], { stdio: ['ignore', 'ignore', 'pipe'] })
      let err = ''
      p.stderr.on('data', (d) => { err += d })
      p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(err))))
    })
    await Promise.all([run('x'), run('y'), run('x')]) // 'x' twice: the same 200 keys raced by two processes
    const all = readItems({ storeDir: store, fs, readUtf8 })
    expect(all.damaged).toBe(0)
    expect(all.items).toHaveLength(400)
    expect(new Set(all.items.map((x) => x.key)).size).toBe(400)
  }, 20_000)
})

describe('a reader only counts a damaged file', () => {
  it('setAside: false leaves it in place', () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-ro-'))
    try {
      fs.mkdirSync(path.join(d, 'outbox'), { recursive: true })
      const f = path.join(d, 'outbox', 'bad.json')
      fs.writeFileSync(f, '{oops')
      const r = readItems({ storeDir: d, fs, readUtf8: (p) => fs.readFileSync(p, 'utf8'), now: () => Date.now() + 60_000, setAside: false })
      expect(r).toMatchObject({ ok: true, damaged: 1 })
      expect(fs.existsSync(f)).toBe(true)
    } finally { fs.rmSync(d, { recursive: true, force: true }) }
  })
})

describe('readItems', () => {
  it('sets a damaged file aside, counts it, and keeps every readable answer', () => {
    appendItem({ storeDir: store, item: item('k1'), fs })
    appendItem({ storeDir: store, item: item('k2'), fs })
    const bad = path.join(outboxDir(store), 'k3.json')
    fs.writeFileSync(bad, '{"key":"k3", "kind":')
    const old = (Date.now() - 60_000) / 1000
    fs.utimesSync(bad, old, old)
    const r = readItems({ storeDir: store, fs, readUtf8 })
    expect(r.items.map((x) => x.key).sort()).toEqual(['k1', 'k2'])
    expect(r.damaged).toBe(1)
    expect(fs.existsSync(bad)).toBe(false)
    expect(fs.readdirSync(path.join(outboxDir(store), 'damaged')).length).toBe(1)
    // The next reads (the status the page shows) still count it for a week, then stop.
    expect(readItems({ storeDir: store, fs, readUtf8, setAside: false }).damaged).toBe(1)
    expect(readItems({ storeDir: store, fs, readUtf8, now: () => Date.now() + 8 * 86_400_000 }).damaged).toBe(0)
  })
  it('the holder clears a temp file left by a crash mid-append once it is old; a fresh one and a reader leave it', () => {
    fs.mkdirSync(outboxDir(store), { recursive: true })
    const stale = path.join(outboxDir(store), 'k1.json.123.abc.tmp')
    const fresh = path.join(outboxDir(store), 'k2.json.124.def.tmp')
    fs.writeFileSync(stale, '{"key":"k1"')
    fs.writeFileSync(fresh, '{"key":"k2"')
    const old = (Date.now() - 60_000) / 1000
    fs.utimesSync(stale, old, old)
    readItems({ storeDir: store, fs, readUtf8, setAside: false })
    expect(fs.existsSync(stale)).toBe(true) // a reader (not the holder) never deletes
    const r = readItems({ storeDir: store, fs, readUtf8 })
    expect(r).toMatchObject({ ok: true, items: [], damaged: 0 })
    expect(fs.existsSync(stale)).toBe(false)
    expect(fs.existsSync(fresh)).toBe(true)
  })
  it('a file still being written (fresh and torn) is skipped this time, never set aside', () => {
    fs.mkdirSync(outboxDir(store), { recursive: true })
    const torn = path.join(outboxDir(store), 'k9.json')
    fs.writeFileSync(torn, '{"key":"k9"')
    const r = readItems({ storeDir: store, fs, readUtf8 })
    expect(r.items).toEqual([])
    expect(r.damaged).toBe(0)
    expect(r.busy).toBe(1)
    expect(fs.existsSync(torn)).toBe(true)
  })
  it('an unreadable folder is a failed read, never an empty outbox', () => {
    const r = readItems({ storeDir: store, fs: { ...fs, readdirSync: () => { throw Object.assign(new Error('EIO'), { code: 'EIO' }) } }, readUtf8 })
    expect(r.ok).toBe(false)
  })
  it('no folder yet is an empty outbox', () => {
    expect(readItems({ storeDir: store, fs, readUtf8 })).toMatchObject({ ok: true, items: [], damaged: 0 })
  })
})

describe('removeItem (decision 8)', () => {
  it('bounded: 500 sent and settled answers leave no item files and a log under its cap', () => {
    for (let i = 0; i < 500; i++) {
      const it0 = item(`s${i}`)
      appendItem({ storeDir: store, item: it0, fs })
      const done = transition(transition(it0, { type: 'send' }, 1), { type: 'recorded', ease: 3 }, 2)
      writeItem({ storeDir: store, item: done, fs, writeFileAtomic })
      removeItem({ storeDir: store, item: done, fs, now: () => 1_700_000_000_000 + i })
    }
    const left = fs.readdirSync(outboxDir(store)).filter((f) => f.endsWith('.json'))
    expect(left).toEqual([])
    const log = path.join(store, 'outbox-log.jsonl')
    const lines = fs.readFileSync(log, 'utf8').trim().split('\n')
    expect(lines).toHaveLength(500)
    expect(JSON.parse(lines[0])).toEqual({ key: 's0', cardId: 1000, outcome: 'done', ease: 3, at: 1_700_000_000_000 })
    expect(fs.statSync(log).size).toBeLessThan(LOG_CAP_BYTES)
  })
  it('the log rotates to .old past its cap, so it never grows without bound', () => {
    const log = path.join(store, 'outbox-log.jsonl')
    fs.writeFileSync(log, 'x'.repeat(LOG_CAP_BYTES + 10))
    const it0 = item('r1')
    appendItem({ storeDir: store, item: it0, fs })
    removeItem({ storeDir: store, item: { ...it0, state: 'dropped' }, fs, now: () => 5 })
    expect(fs.existsSync(`${log}.old`)).toBe(true)
    expect(fs.statSync(log).size).toBeLessThan(200)
  })
  it('refuses to remove an answer that is not settled', () => {
    const it0 = item('p1')
    appendItem({ storeDir: store, item: it0, fs })
    for (const state of ['pending', 'sending', 'uncertain', 'conflict', 'refused']) {
      expect(() => removeItem({ storeDir: store, item: { ...it0, state }, fs })).toThrow()
    }
    expect(fs.existsSync(path.join(outboxDir(store), 'p1.json'))).toBe(true)
  })
})

describe('adoptOutboxes (G5)', () => {
  const MINE = 'aaaa1111bbbb2222'
  const hostFolder = (name, byMachine) => {
    const dir = path.join(root, name)
    fs.mkdirSync(path.join(dir, 'outbox'), { recursive: true })
    fs.writeFileSync(path.join(dir, 'identity.json'), JSON.stringify({ byMachine }))
    return dir
  }
  it('moves answers from a host folder that names this machine, once, and removes them there', () => {
    const old = hostFolder('host-oldname', { [MINE]: { deviceId: 'dev-a' } })
    fs.writeFileSync(path.join(old, 'outbox', 'h1.json'), JSON.stringify(item('h1')))
    fs.writeFileSync(path.join(old, 'outbox', 'h2.json'), JSON.stringify(item('h2')))
    const r = adoptOutboxes({ storeRoot: root, storeDir: store, machineHash: MINE, fs, readUtf8 })
    expect(r.adopted).toBe(2)
    expect(readItems({ storeDir: store, fs, readUtf8 }).items.map((x) => x.key).sort()).toEqual(['h1', 'h2'])
    expect(fs.readdirSync(path.join(old, 'outbox')).filter((f) => f.endsWith('.json'))).toEqual([])
    expect(adoptOutboxes({ storeRoot: root, storeDir: store, machineHash: MINE, fs, readUtf8 }).adopted).toBe(0)
  })
  it('an answer already here under that key is kept, the copy there removed (no double)', () => {
    appendItem({ storeDir: store, item: item('h1', { ease: 2 }), fs })
    const old = hostFolder('host-oldname', { [MINE]: { deviceId: 'dev-a' } })
    fs.writeFileSync(path.join(old, 'outbox', 'h1.json'), JSON.stringify(item('h1', { ease: 4 })))
    adoptOutboxes({ storeRoot: root, storeDir: store, machineHash: MINE, fs, readUtf8 })
    expect(readItems({ storeDir: store, fs, readUtf8 }).items.map((x) => [x.key, x.ease])).toEqual([['h1', 2]])
    expect(fs.existsSync(path.join(old, 'outbox', 'h1.json'))).toBe(false)
  })
  it('never touches a host folder of another machine, one with no identity, or another machine folder', () => {
    const other = hostFolder('host-other', { ffff0000ffff0000: { deviceId: 'dev-b' } })
    fs.writeFileSync(path.join(other, 'outbox', 'o1.json'), JSON.stringify(item('o1')))
    fs.mkdirSync(path.join(root, 'host-noid', 'outbox'), { recursive: true })
    fs.writeFileSync(path.join(root, 'host-noid', 'outbox', 'n1.json'), JSON.stringify(item('n1')))
    const otherMachine = path.join(root, 'machine-bbbb')
    fs.mkdirSync(path.join(otherMachine, 'outbox'), { recursive: true })
    fs.writeFileSync(path.join(otherMachine, 'identity.json'), JSON.stringify({ byMachine: { [MINE]: {} } }))
    fs.writeFileSync(path.join(otherMachine, 'outbox', 'm1.json'), JSON.stringify(item('m1')))
    const r = adoptOutboxes({ storeRoot: root, storeDir: store, machineHash: MINE, fs, readUtf8 })
    expect(r.adopted).toBe(0)
    expect(fs.existsSync(path.join(other, 'outbox', 'o1.json'))).toBe(true)
    expect(fs.existsSync(path.join(root, 'host-noid', 'outbox', 'n1.json'))).toBe(true)
    expect(fs.existsSync(path.join(otherMachine, 'outbox', 'm1.json'))).toBe(true)
  })
  it('without this machine\'s hash, adopts nothing', () => {
    const old = hostFolder('host-oldname', { [MINE]: {} })
    fs.writeFileSync(path.join(old, 'outbox', 'h1.json'), JSON.stringify(item('h1')))
    expect(adoptOutboxes({ storeRoot: root, storeDir: store, machineHash: null, fs, readUtf8 }).adopted).toBe(0)
  })
})
