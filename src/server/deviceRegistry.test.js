// Every Ebiki server signs its id and version in the data folder (plan docs/plans/2026-12-16-own-card-store.md,
// Task 3). Invented ids, hosts and versions.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { writeHeartbeat, listDevices, heartbeatAllowed, DEVICES_DIR, activeDevices, ACTIVE_MAX_AGE_MS, carriedEntries, FOLDER_OWN_ENTRIES } from './deviceRegistry.js'

describe('devices/ stays with its folder (L1: join and return copies brought back stale signatures)', () => {
  it('the entries copied or merged on a folder switch leave devices/ out and keep the rest in order', () => {
    expect(carriedEntries(['config.json', 'modes', DEVICES_DIR, 'chats'])).toEqual(['config.json', 'modes', 'chats'])
    expect(FOLDER_OWN_ENTRIES).toEqual([DEVICES_DIR])
  })
})

describe('which devices still use the folder (L5: a renamed computer leaves a ghost signature)', () => {
  const now = Date.parse('2027-03-01T12:00:00Z')
  const day = 24 * 3600 * 1000
  const row = (deviceId, lastSeen, ok = true) => ({ deviceId, ok, appVersion: '1.0.0', lastSeen, label: '' })
  it('a signature seen within the window is active, an older one is not', () => {
    const out = activeDevices([row('a1', new Date(now - day).toISOString()), row('b2', new Date(now - ACTIVE_MAX_AGE_MS - day).toISOString())], now)
    expect(out.map((d) => [d.deviceId, d.active])).toEqual([['a1', true], ['b2', false]])
  })
  it('the window is 14 days by default and can be set', () => {
    expect(ACTIVE_MAX_AGE_MS).toBe(14 * day)
    expect(activeDevices([row('a1', new Date(now - 3 * day).toISOString())], now, { maxAgeMs: 2 * day })[0].active).toBe(false)
  })
  it('what cannot be read or dated counts as active (never a failed read taken as "gone")', () => {
    const out = activeDevices([row('c3', '', false), row('d4', 'not a date'), row('e5', new Date(now + 2 * day).toISOString())], now)
    expect(out.every((d) => d.active)).toBe(true)
  })
  it('keeps every field and never mutates its input', () => {
    const list = [row('a1', new Date(now).toISOString())]
    const out = activeDevices(list, now)
    expect(out[0]).toMatchObject({ deviceId: 'a1', appVersion: '1.0.0', active: true })
    expect(list[0].active).toBeUndefined()
  })
})

const readUtf8 = (f) => fs.readFileSync(f, 'utf8').replace(/^﻿/, '')
const writeFileAtomic = (f, s) => { fs.writeFileSync(f + '.t.tmp', s); fs.renameSync(f + '.t.tmp', f) }
let dataDir
const identity = { deviceId: 'p4r8t2w6yz', fingerprint: '0123456789abcdef' }
const beat = (over = {}) => writeHeartbeat({ dataDir, identity, appVersion: '9.4.1', label: 'desk-one', now: () => 1_800_000_000_000, fs, writeFileAtomic, readUtf8, ...over })
const own = () => path.join(dataDir, DEVICES_DIR, identity.deviceId + '.json')

beforeEach(() => { dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'devreg-')) })

describe('device registry', () => {
  it('the first write sets firstSeen = lastSeen', () => {
    expect(beat().ok).toBe(true)
    const d = JSON.parse(readUtf8(own()))
    expect(d).toMatchObject({ deviceId: 'p4r8t2w6yz', label: 'desk-one', appVersion: '9.4.1', fingerprint: '0123456789abcdef' })
    expect(d.firstSeen).toBe(d.lastSeen)
  })

  it('a second write keeps firstSeen and moves lastSeen and the version', () => {
    beat()
    const first = JSON.parse(readUtf8(own())).firstSeen
    expect(beat({ now: () => 1_800_000_900_000, appVersion: '9.5.0' }).ok).toBe(true)
    const d = JSON.parse(readUtf8(own()))
    expect(d.firstSeen).toBe(first)
    expect(d.lastSeen).not.toBe(first)
    expect(d.appVersion).toBe('9.5.0')
  })

  it('copiedFrom is recorded when the identity has one', () => {
    beat({ identity: { ...identity, copiedFrom: 'm2n4b6v8c0' } })
    expect(JSON.parse(readUtf8(own())).copiedFrom).toBe('m2n4b6v8c0')
  })

  it('an unreadable own file is not overwritten (skipped and reported)', () => {
    fs.mkdirSync(path.join(dataDir, DEVICES_DIR))
    fs.writeFileSync(own(), '{"deviceId": "p4r8')
    fs.utimesSync(own(), 1_800_000_000 - 10, 1_800_000_000 - 10) // written 10 s ago: may still be settling
    const r = beat()
    expect(r).toMatchObject({ ok: false, reason: 'unreadable' })
    expect(fs.readFileSync(own(), 'utf8')).toBe('{"deviceId": "p4r8')
  })

  it('an own file that STAYS damaged is moved aside as .corrupt-<stamp> and written fresh', () => {
    fs.mkdirSync(path.join(dataDir, DEVICES_DIR))
    fs.writeFileSync(own(), '{"deviceId": "p4r8')
    fs.utimesSync(own(), 1_800_000_000 - 3600, 1_800_000_000 - 3600) // an hour old
    expect(beat().ok).toBe(true)
    expect(JSON.parse(readUtf8(own())).deviceId).toBe('p4r8t2w6yz')
    const aside = fs.readdirSync(path.join(dataDir, DEVICES_DIR)).filter((n) => n.startsWith('p4r8t2w6yz.json.corrupt-'))
    expect(aside).toHaveLength(1)
    expect(fs.readFileSync(path.join(dataDir, DEVICES_DIR, aside[0]), 'utf8')).toBe('{"deviceId": "p4r8')
    // and it is not listed as a device
    expect(listDevices({ dataDir, fs, readUtf8 }).map((d) => d.deviceId)).toEqual(['p4r8t2w6yz'])
  })

  it('a missing data folder is never created', () => {
    const gone = path.join(dataDir, 'share-that-vanished')
    const r = beat({ dataDir: gone })
    expect(r).toMatchObject({ ok: false, reason: 'no-folder' })
    expect(fs.existsSync(gone)).toBe(false)
  })

  it('a failed write is reported, never thrown', () => {
    const r = beat({ writeFileAtomic: () => { throw new Error('read-only') } })
    expect(r).toMatchObject({ ok: false, reason: 'write-failed' })
  })

  it('listDevices returns every device, an unreadable file as ok: false', () => {
    beat()
    fs.writeFileSync(path.join(dataDir, DEVICES_DIR, 'q1w2e3r4t5.json'), '﻿' + JSON.stringify({ deviceId: 'q1w2e3r4t5', appVersion: '9.0.0', lastSeen: '2030-01-01T00:00:00.000Z', label: 'laptop-nine' }))
    fs.writeFileSync(path.join(dataDir, DEVICES_DIR, 'z9z9z9z9z9.json'), 'not json')
    fs.writeFileSync(path.join(dataDir, DEVICES_DIR, 'p4r8t2w6yz.json.123.tmp'), 'half')
    const list = listDevices({ dataDir, fs, readUtf8 })
    expect(list.map((d) => d.deviceId)).toEqual(['p4r8t2w6yz', 'q1w2e3r4t5', 'z9z9z9z9z9'])
    expect(list[0]).toMatchObject({ ok: true, appVersion: '9.4.1', label: 'desk-one' })
    expect(list[1]).toMatchObject({ ok: true, appVersion: '9.0.0', lastSeen: '2030-01-01T00:00:00.000Z' }) // raw, not judged
    expect(list[2]).toMatchObject({ ok: false })
  })

  it('a folder with no devices/ returns []', () => {
    expect(listDevices({ dataDir, fs, readUtf8 })).toEqual([])
  })

  it('the heartbeat runs only online, outside a folder switch, while holding the lock', () => {
    const base = { holdsLock: true, offline: false, switching: false, switchedAt: 0, now: 10_000, reachable: true }
    expect(heartbeatAllowed(base)).toBe(true)
    expect(heartbeatAllowed({ ...base, holdsLock: false })).toBe(false)
    expect(heartbeatAllowed({ ...base, offline: true })).toBe(false)
    expect(heartbeatAllowed({ ...base, reachable: false })).toBe(false)
    expect(heartbeatAllowed({ ...base, switching: true })).toBe(false)
    expect(heartbeatAllowed({ ...base, switchedAt: 8_000 })).toBe(false)
    expect(heartbeatAllowed({ ...base, switchedAt: 6_000 })).toBe(true)
  })
})
