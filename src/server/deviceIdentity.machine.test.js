// Phase 3 prerequisites P1 + P2 (docs/plans/2026-12-16-card-store-phase3-prereqs.md). Invented hosts, folders and ids.
// P1: a machine id joins the identity, HASHED (never stored or shown raw), so two cloned computers with the same host
//     name and app path get two ids. P2: saving keeps what this build cannot read.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { machineFingerprint, loadIdentity, readMachineId, machineHash, IDENTITY_FILE } from './deviceIdentity.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8').replace(/^﻿/, '')
const writeFileAtomic = (f, s) => { fs.writeFileSync(f + '.t.tmp', s); fs.renameSync(f + '.t.tmp', f) }
let ids, dir
const randomId = () => ids.shift()
const file = () => path.join(dir, IDENTITY_FILE)
const at = (host, mh) => ({ file: file(), dir, hostname: host, fingerprint: machineFingerprint({ hostname: host, selfDir: dir }), machineHash: mh, fs, readUtf8, writeFileAtomic, randomId })
const saved = () => JSON.parse(readUtf8(file()))

const RAW_A = '0f1e2d3c4b5a69788796a5b4c3d2e1f0'
const RAW_B = '1234abcd1234abcd1234abcd1234abcd'

beforeEach(() => {
  ids = ['aaaaaaaaaa', 'bbbbbbbbbb', 'cccccccccc', 'dddddddddd']
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-m-'))
})

describe('readMachineId', () => {
  const noExec = () => { throw new Error('no exec here') }
  it('linux reads /etc/machine-id, then /var/lib/dbus/machine-id', () => {
    const files = { '/etc/machine-id': RAW_A + '\n' }
    expect(readMachineId({ platform: 'linux', readFile: (f) => { if (f in files) return files[f]; const e = new Error('x'); e.code = 'ENOENT'; throw e }, exec: noExec })).toBe(RAW_A)
    const only = { '/var/lib/dbus/machine-id': RAW_B }
    expect(readMachineId({ platform: 'linux', readFile: (f) => { if (f in only) return only[f]; throw Object.assign(new Error('x'), { code: 'ENOENT' }) }, exec: noExec })).toBe(RAW_B)
  })
  it('windows reads MachineGuid from reg query output', () => {
    const out = '\r\nHKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography\r\n    MachineGuid    REG_SZ    5f3c0a12-77aa-4b1e-9c2d-0e1f2a3b4c5d\r\n\r\n'
    let called
    const exec = (cmd, args) => { called = [cmd, ...args]; return out }
    expect(readMachineId({ platform: 'win32', readFile: () => { throw new Error('x') }, exec })).toBe('5f3c0a12-77aa-4b1e-9c2d-0e1f2a3b4c5d')
    expect(called[0]).toBe('reg')
    expect(called.join(' ')).toMatch(/Cryptography/)
    expect(called.join(' ')).toMatch(/MachineGuid/)
  })
  it('macOS reads IOPlatformUUID from ioreg output', () => {
    const out = '+-o J314sAP  <class IOPlatformExpertDevice>\n  {\n    "IOPlatformSerialNumber" = "XXXX"\n    "IOPlatformUUID" = "A1B2C3D4-0000-1111-2222-333344445555"\n  }\n'
    expect(readMachineId({ platform: 'darwin', readFile: () => { throw new Error('x') }, exec: () => out })).toBe('A1B2C3D4-0000-1111-2222-333344445555')
  })
  it('anything unreadable, empty or unknown is "" and never throws', () => {
    const bad = () => { throw new Error('boom ' + RAW_A) }
    expect(readMachineId({ platform: 'linux', readFile: bad, exec: bad })).toBe('')
    expect(readMachineId({ platform: 'linux', readFile: () => '   \n', exec: bad })).toBe('')
    expect(readMachineId({ platform: 'win32', readFile: bad, exec: () => 'nothing useful' })).toBe('')
    expect(readMachineId({ platform: 'darwin', readFile: bad, exec: bad })).toBe('')
    expect(readMachineId({ platform: 'sunos', readFile: bad, exec: bad })).toBe('')
  })
})

describe('machineHash', () => {
  it('is 16 hex characters, stable, different per machine, and never the raw id', () => {
    const h = machineHash(RAW_A)
    expect(h).toMatch(/^[0-9a-f]{16}$/)
    expect(machineHash(RAW_A)).toBe(h)
    expect(machineHash(RAW_B)).not.toBe(h)
    expect(RAW_A.includes(h)).toBe(false)
    expect(machineHash('')).toBe('')
  })
})

describe('machine id in the identity (P1)', () => {
  it('two clones, same host and path, different machines: two ids', () => {
    const a = loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(a).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: true })
    const b = loadIdentity(at('lab-box', machineHash(RAW_B))) // the copied file read on the clone
    expect(b.deviceId).not.toBe('aaaaaaaaaa')
    expect(b).toMatchObject({ minted: true, copiedFrom: 'aaaaaaaaaa' })
  })
  it('the same machine keeps its id', () => {
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(loadIdentity(at('lab-box', machineHash(RAW_A)))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('the saved file holds the hash, never the raw machine id', () => {
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    const text = readUtf8(file())
    expect(text).not.toContain(RAW_A)
    expect(saved().byHost['lab-box'].machineHash).toBe(machineHash(RAW_A))
  })
  it('an entry saved before machine ids existed gets a new id once (an earlier clone shared it), then stays', () => {
    loadIdentity(at('lab-box', '')) // older build: no machine hash
    expect(saved().byHost['lab-box'].machineHash).toBeUndefined()
    const r = loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(r).toMatchObject({ minted: true, copiedFrom: 'aaaaaaaaaa' })
    expect(loadIdentity(at('lab-box', machineHash(RAW_A)))).toMatchObject({ deviceId: r.deviceId, minted: false })
  })
  it('a moved app folder keeps its id and records the machine hash, so the next start keeps it too', () => {
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    const to = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-moved-'))
    fs.renameSync(file(), path.join(to, IDENTITY_FILE))
    fs.rmSync(dir, { recursive: true })
    dir = to
    expect(loadIdentity(at('lab-box', machineHash(RAW_A)))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(loadIdentity(at('lab-box', machineHash(RAW_A)))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('a folder copied to another machine under another path is never read as a move (the old path is missing there)', () => {
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    const to = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-clone-'))
    fs.renameSync(file(), path.join(to, IDENTITY_FILE))
    fs.rmSync(dir, { recursive: true }) // on the second machine the first machine's folder does not exist
    dir = to
    expect(loadIdentity(at('lab-box', machineHash(RAW_B)))).toMatchObject({ minted: true, copiedFrom: 'aaaaaaaaaa' })
  })
  it('a machine id that cannot be read this time keeps the saved id (no churn)', () => {
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(loadIdentity(at('lab-box', ''))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(saved().byHost['lab-box'].machineHash).toBe(machineHash(RAW_A)) // not erased
  })
})

describe('saving keeps what this build cannot read (P2)', () => {
  it('another host\'s entry of a newer shape survives our save byte for byte', () => {
    const other = { deviceId: 'NEW-FORMAT-ID-7', fingerprint: { v: 3, parts: ['x'] }, hostname: 'other-box' }
    fs.writeFileSync(file(), JSON.stringify({ byHost: { 'other-box': other } }))
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(saved().byHost['other-box']).toEqual(other)
    expect(saved().byHost['lab-box'].deviceId).toBe('aaaaaaaaaa')
  })
  it('unknown top-level keys survive', () => {
    fs.writeFileSync(file(), JSON.stringify({ byHost: {}, version: 9, note: { keep: true } }))
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(saved()).toMatchObject({ version: 9, note: { keep: true } })
    expect(saved().byHost['lab-box'].deviceId).toBe('aaaaaaaaaa')
  })
  it('a JSON object of an unknown shape is kept and added to, never renamed corrupt', () => {
    fs.writeFileSync(file(), JSON.stringify({ devices: [{ id: 'future' }] }))
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(saved().devices).toEqual([{ id: 'future' }])
    expect(saved().byHost['lab-box'].deviceId).toBe('aaaaaaaaaa')
    expect(fs.readdirSync(dir).some((n) => n.includes('.corrupt-'))).toBe(false)
  })
  it('a file that is not JSON at all is still set aside as corrupt', () => {
    fs.writeFileSync(file(), '{ not json')
    loadIdentity(at('lab-box', machineHash(RAW_A)))
    expect(fs.readdirSync(dir).some((n) => n.includes('.corrupt-'))).toBe(true)
  })
})
