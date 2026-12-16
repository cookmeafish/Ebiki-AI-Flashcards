// This computer's store id (plans docs/plans/2026-12-16-own-card-store.md Task 1 and
// docs/plans/2026-12-16-card-store-phase3-prereqs.md "Redesign"). Invented hosts, folders and machine ids.
// The id lives in the computer's OWN store folder (.ebiki-store/host-<key>/identity.json), keyed by the machine hash,
// and only the writer-lock holder of that folder writes it (`write: true`); a refused server only reads.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { identityPath, loadIdentity, newDeviceId, readMachineId, machineHash, IDENTITY_FILE, HOST_IDENTITY_FILE } from './deviceIdentity.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')
const writeFileAtomic = (f, s) => { fs.writeFileSync(f + '.t.tmp', s); fs.renameSync(f + '.t.tmp', f) }
const RAW_A = '0f1e2d3c4b5a69788796a5b4c3d2e1f0'
const RAW_B = '1234abcd1234abcd1234abcd1234abcd'
const MA = machineHash(RAW_A)
const MB = machineHash(RAW_B)
let ids, app
const randomId = () => ids.shift()
const store = (dir = app) => path.join(dir, '.ebiki-store', 'host-0123456789ab')
const idFile = (dir = app) => path.join(store(dir), HOST_IDENTITY_FILE)
const load = (over = {}) => {
  const dir = over.dir || app
  fs.mkdirSync(store(dir), { recursive: true })
  return loadIdentity({ file: idFile(dir), dir, hostname: 'lab-box', machineHash: MA, legacyFile: path.join(dir, IDENTITY_FILE), fs, readUtf8, writeFileAtomic, randomId, write: true, pause: () => {}, ...over })
}
const saved = (dir = app) => JSON.parse(readUtf8(idFile(dir)))

beforeEach(() => {
  ids = ['aaaaaaaaaa', 'bbbbbbbbbb', 'cccccccccc', 'dddddddddd', 'eeeeeeeeee']
  app = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-'))
})

describe('helpers', () => {
  it('identityPath (the older builds\' store-device.json) honors EBIKI_LOCAL_DIR', () => {
    expect(identityPath('/opt/ebiki/', {})).toBe('/opt/ebiki/' + IDENTITY_FILE)
    expect(identityPath('/opt/ebiki', { EBIKI_LOCAL_DIR: '/tmp/run-7/' })).toBe('/tmp/run-7/' + IDENTITY_FILE)
  })
  it('a new id is 10 base32 characters', () => {
    for (let i = 0; i < 50; i++) expect(newDeviceId()).toMatch(/^[0-9a-z]{10}$/)
  })
  it('machineHash is a KEYED hash: 16 hex, stable, per machine, never the raw id nor its plain sha256', async () => {
    const { createHash } = await import('crypto')
    expect(MA).toMatch(/^[0-9a-f]{16}$/)
    expect(machineHash(RAW_A)).toBe(MA)
    expect(MB).not.toBe(MA)
    expect(RAW_A.includes(MA)).toBe(false)
    expect(createHash('sha256').update(RAW_A).digest('hex').startsWith(MA)).toBe(false)
    expect(createHash('sha256').update('ebiki-machine\n' + RAW_A).digest('hex').startsWith(MA)).toBe(false)
    expect(machineHash('')).toBe('')
  })
})

describe('readMachineId', () => {
  const enoent = () => { throw Object.assign(new Error('x'), { code: 'ENOENT' }) }
  const noExec = () => { throw new Error('no exec here') }
  it('linux reads /etc/machine-id, then /var/lib/dbus/machine-id; "uninitialized" is no id', () => {
    expect(readMachineId({ platform: 'linux', readFile: (f) => (f === '/etc/machine-id' ? RAW_A + '\n' : enoent()), exec: noExec })).toBe(RAW_A)
    expect(readMachineId({ platform: 'linux', readFile: (f) => (f === '/var/lib/dbus/machine-id' ? RAW_B : enoent()), exec: noExec })).toBe(RAW_B)
    expect(readMachineId({ platform: 'linux', readFile: () => 'uninitialized\n', exec: noExec })).toBe('')
  })
  it('windows runs System32 reg.exe by its full path, 64-bit view, and reads MachineGuid', () => {
    const out = '\r\nHKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography\r\n    MachineGuid    REG_SZ    5f3c0a12-77aa-4b1e-9c2d-0e1f2a3b4c5d\r\n\r\n'
    let called
    const exec = (cmd, args) => { called = [cmd, ...args]; return out }
    expect(readMachineId({ platform: 'win32', env: { SystemRoot: 'D:\\Win' }, readFile: enoent, exec })).toBe('5f3c0a12-77aa-4b1e-9c2d-0e1f2a3b4c5d')
    expect(called[0]).toBe('D:\\Win\\System32\\reg.exe')
    expect(called).toContain('/reg:64')
    expect(called.join(' ')).toMatch(/Cryptography.*MachineGuid/)
  })
  it('macOS runs /usr/sbin/ioreg and reads IOPlatformUUID', () => {
    const out = '+-o Board  <class IOPlatformExpertDevice>\n  {\n    "IOPlatformUUID" = "A1B2C3D4-0000-1111-2222-333344445555"\n  }\n'
    let cmd
    expect(readMachineId({ platform: 'darwin', readFile: enoent, exec: (c) => { cmd = c; return out } })).toBe('A1B2C3D4-0000-1111-2222-333344445555')
    expect(cmd).toBe('/usr/sbin/ioreg')
  })
  it('anything unreadable, empty or unknown is "" and never throws', () => {
    const bad = () => { throw new Error('boom ' + RAW_A) }
    expect(readMachineId({ platform: 'linux', readFile: bad, exec: bad })).toBe('')
    expect(readMachineId({ platform: 'linux', readFile: () => '  \n', exec: bad })).toBe('')
    expect(readMachineId({ platform: 'win32', readFile: bad, exec: () => 'nothing' })).toBe('')
    expect(readMachineId({ platform: 'darwin', readFile: bad, exec: bad })).toBe('')
    expect(readMachineId({ platform: 'sunos', readFile: bad, exec: bad })).toBe('')
  })
})

describe('the writer decides the id', () => {
  it('a missing file mints and saves an id under this machine\'s hash, never the raw id', () => {
    expect(load()).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: true })
    expect(saved().byMachine[MA].deviceId).toBe('aaaaaaaaaa')
    expect(readUtf8(idFile())).not.toContain(RAW_A)
  })
  it('the same machine keeps its id', () => {
    load()
    expect(load()).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('the older builds\' store-device.json entry for this host is named as copiedFrom, and never written', () => {
    const legacy = path.join(app, IDENTITY_FILE)
    const before = JSON.stringify({ byHost: { 'lab-box': { deviceId: 'zzzzzzzzzz', fingerprint: 'f', hostname: 'lab-box' } } })
    fs.writeFileSync(legacy, before)
    expect(load()).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: true, copiedFrom: 'zzzzzzzzzz' })
    expect(fs.readFileSync(legacy, 'utf8')).toBe(before)
  })
  it('two same-name machines sharing this folder alternate many times: exactly two ids, never a churn', () => {
    const got = new Set()
    for (let i = 0; i < 6; i++) got.add(load({ machineHash: i % 2 ? MB : MA }).deviceId)
    expect([...got].sort()).toEqual(['aaaaaaaaaa', 'bbbbbbbbbb'])
  })
  it('a machine id that cannot be read this time: the one saved entry is used, nothing rewritten', () => {
    load()
    const before = readUtf8(idFile())
    expect(load({ machineHash: '' })).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(readUtf8(idFile())).toBe(before)
  })
  it('a machine id that cannot be read with TWO machines saved: no id this session (never a guess), nothing written', () => {
    load({ machineHash: MA }); load({ machineHash: MB })
    const before = readUtf8(idFile())
    expect(load({ machineHash: '' })).toBeNull()
    expect(readUtf8(idFile())).toBe(before)
  })
  it('an entry saved while the machine id was unreadable is adopted once the id reads (same id)', () => {
    load({ machineHash: '' })
    expect(saved().byMachine.none.deviceId).toBe('aaaaaaaaaa')
    expect(load()).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(saved().byMachine[MA].deviceId).toBe('aaaaaaaaaa')
    expect(saved().byMachine.none).toBeUndefined()
  })
  it('an own entry this build cannot read: no id this session, the file untouched', () => {
    fs.mkdirSync(store(), { recursive: true })
    const text = JSON.stringify({ byMachine: { [MA]: { deviceId: 'NEWER-FORMAT-ID', v: 2 } } })
    fs.writeFileSync(idFile(), text)
    expect(load()).toBeNull()
    expect(readUtf8(idFile())).toBe(text)
  })
  it('other machines\' unreadable entries and unknown top-level keys survive a save', () => {
    fs.mkdirSync(store(), { recursive: true })
    const other = { deviceId: 'NEWER-FORMAT-ID', v: 2 }
    fs.writeFileSync(idFile(), JSON.stringify({ byMachine: { [MB]: other }, version: 9 }))
    load()
    expect(saved()).toMatchObject({ version: 9 })
    expect(saved().byMachine[MB]).toEqual(other)
    expect(saved().byMachine[MA].deviceId).toBe('aaaaaaaaaa')
  })
  it('a JSON object of an unknown shape is kept and added to; JSON that is not an object is set aside', () => {
    fs.mkdirSync(store(), { recursive: true })
    fs.writeFileSync(idFile(), JSON.stringify({ devices: [{ id: 'future' }] }))
    load()
    expect(saved().devices).toEqual([{ id: 'future' }])
    fs.writeFileSync(idFile(), '[1,2]')
    expect(load()).toMatchObject({ minted: true })
    expect(fs.readdirSync(store()).some((n) => n.includes('.corrupt-'))).toBe(true)
  })
  it('a torn read is read again before it counts as damaged', () => {
    load()
    const good = readUtf8(idFile())
    let n = 0
    const flaky = (f) => (f === idFile() && n++ === 0 ? good.slice(0, 7) : readUtf8(f))
    expect(load({ readUtf8: flaky })).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(fs.readdirSync(store()).some((n2) => n2.includes('.corrupt-'))).toBe(false)
  })
  it('a file that stays non-JSON is set aside and a new id minted', () => {
    fs.mkdirSync(store(), { recursive: true })
    fs.writeFileSync(idFile(), '{ not json')
    expect(load()).toMatchObject({ minted: true })
    expect(fs.readdirSync(store()).some((n) => n.includes('.corrupt-'))).toBe(true)
  })
  it('a file that cannot be read (not missing) throws and is left alone', () => {
    load()
    const bad = (f) => { if (f === idFile()) throw Object.assign(new Error('busy'), { code: 'EBUSY' }); return readUtf8(f) }
    expect(() => load({ readUtf8: bad })).toThrow()
    expect(saved().byMachine[MA].deviceId).toBe('aaaaaaaaaa')
  })
})

describe('copies and moves of the app folder', () => {
  it('a folder copied on the same computer (the original still there) mints a new id', () => {
    load()
    const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-copy-'))
    fs.cpSync(app, copy, { recursive: true })
    expect(load({ dir: copy })).toMatchObject({ deviceId: 'bbbbbbbbbb', minted: true, copiedFrom: 'aaaaaaaaaa' })
    expect(load()).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('a folder MOVED on the same computer (the old path gone, its parent there) keeps its id', () => {
    load()
    const to = app + '-moved'
    fs.renameSync(app, to)
    expect(load({ dir: to })).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(load({ dir: to })).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('the SAME folder reached by two paths (a link, a second drive letter) keeps its id at every switch', () => {
    load()
    const alt = app + '-alt'
    fs.symlinkSync(app, alt, 'dir')
    const seen = new Set()
    for (let i = 0; i < 4; i++) seen.add(load({ dir: i % 2 ? alt : app, realDir: (d) => path.resolve(d) }).deviceId)
    expect([...seen]).toEqual(['aaaaaaaaaa'])
  })
  it('a copy whose original sits on a drive that is not there now (parent gone too) mints a new id', () => {
    fs.mkdirSync(store(), { recursive: true })
    fs.writeFileSync(idFile(), JSON.stringify({ byMachine: { [MA]: { deviceId: 'yyyyyyyyyy', dir: '/no-such-drive-q/ebiki', hostname: 'lab-box' } } }))
    expect(load()).toMatchObject({ minted: true, copiedFrom: 'yyyyyyyyyy' })
  })
})

describe('a refused server only reads', () => {
  it('returns the saved entry and never writes; with no entry it has no id', () => {
    expect(load({ write: false })).toBeNull()
    expect(fs.existsSync(idFile())).toBe(false)
    load()
    expect(load({ write: false })).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })
  it('never mints for a copy or another machine (that is the writer\'s call)', () => {
    load()
    const before = readUtf8(idFile())
    expect(load({ write: false, machineHash: MB })).toBeNull()
    expect(readUtf8(idFile())).toBe(before)
  })
})
