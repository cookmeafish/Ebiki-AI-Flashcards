// Every Ebiki server signs its id and version in the data folder (plan docs/plans/2026-12-16-own-card-store.md,
// Task 3). Invented ids, hosts and versions.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { writeHeartbeat, listDevices, heartbeatAllowed, DEVICES_DIR } from './deviceRegistry.js'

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
