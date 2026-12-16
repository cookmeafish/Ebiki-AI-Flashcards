// This computer's store id (plan docs/plans/2026-12-16-own-card-store.md, Task 1). Invented hosts and folders.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { identityPath, machineFingerprint, loadIdentity, newDeviceId, IDENTITY_FILE } from './deviceIdentity.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8').replace(/^﻿/, '')
const writeFileAtomic = (f, s) => { fs.writeFileSync(f + '.t.tmp', s); fs.renameSync(f + '.t.tmp', f) }
let ids
const randomId = () => ids.shift()
let dirA, dirB
const at = (dir, host) => ({ file: path.join(dir, IDENTITY_FILE), dir, hostname: host, fingerprint: machineFingerprint({ hostname: host, selfDir: dir }), fs, readUtf8, writeFileAtomic, randomId })

beforeEach(() => {
  ids = ['aaaaaaaaaa', 'bbbbbbbbbb', 'cccccccccc', 'dddddddddd']
  dirA = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-a-'))
  dirB = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-b-'))
})

describe('device identity', () => {
  it('identityPath honors EBIKI_LOCAL_DIR like the selected-deck file', () => {
    expect(identityPath('/opt/ebiki/', {})).toBe('/opt/ebiki/' + IDENTITY_FILE)
    expect(identityPath('/opt/ebiki', { EBIKI_LOCAL_DIR: '/tmp/run-7/' })).toBe('/tmp/run-7/' + IDENTITY_FILE)
  })

  it('a fingerprint is 16 hex characters and changes with the host or the folder', () => {
    const f = machineFingerprint({ hostname: 'desk-one', selfDir: dirA })
    expect(f).toMatch(/^[0-9a-f]{16}$/)
    expect(machineFingerprint({ hostname: 'desk-one', selfDir: dirA })).toBe(f)
    expect(machineFingerprint({ hostname: 'desk-two', selfDir: dirA })).not.toBe(f)
    expect(machineFingerprint({ hostname: 'desk-one', selfDir: dirB })).not.toBe(f)
  })

  it('a new id is 10 base32 characters', () => {
    for (let i = 0; i < 50; i++) expect(newDeviceId()).toMatch(/^[0-9a-z]{10}$/)
  })

  it('a missing file mints and saves an id', () => {
    const r = loadIdentity(at(dirA, 'desk-one'))
    expect(r).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: true })
    expect(r.copiedFrom).toBeUndefined()
    expect(JSON.parse(readUtf8(path.join(dirA, IDENTITY_FILE))).byHost['desk-one'].deviceId).toBe('aaaaaaaaaa')
  })

  it('a first-draft single-record file is read as that host\'s entry', () => {
    const f = path.join(dirA, IDENTITY_FILE)
    const a = at(dirA, 'desk-one')
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'zzzzzzzzzz', fingerprint: a.fingerprint, hostname: 'desk-one', dir: fs.realpathSync(dirA) }))
    expect(loadIdentity(a)).toMatchObject({ deviceId: 'zzzzzzzzzz', minted: false })
  })

  it('a matching fingerprint returns the saved id, minted: false', () => {
    loadIdentity(at(dirA, 'desk-one'))
    const r = loadIdentity(at(dirA, 'desk-one'))
    expect(r).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })

  it('a different hostname mints a new id with copiedFrom set to the old one', () => {
    loadIdentity(at(dirA, 'desk-one'))
    const r = loadIdentity(at(dirA, 'laptop-nine'))
    expect(r).toMatchObject({ deviceId: 'bbbbbbbbbb', minted: true, copiedFrom: 'aaaaaaaaaa' })
    expect(JSON.parse(readUtf8(path.join(dirA, IDENTITY_FILE))).byHost['laptop-nine'].copiedFrom).toBe('aaaaaaaaaa')
  })

  it('one app folder SHARED by two computers: each keeps its own id, no swapping', () => {
    const a1 = loadIdentity(at(dirA, 'desk-one'))
    const b1 = loadIdentity(at(dirA, 'laptop-nine'))
    const a2 = loadIdentity(at(dirA, 'desk-one'))
    const b2 = loadIdentity(at(dirA, 'laptop-nine'))
    expect(a2).toMatchObject({ deviceId: a1.deviceId, minted: false })
    expect(b2).toMatchObject({ deviceId: b1.deviceId, minted: false })
    expect(a1.deviceId).not.toBe(b1.deviceId)
    expect(ids).toEqual(['cccccccccc', 'dddddddddd']) // only two ids ever minted
  })

  it('two servers starting together: the second never overwrites the id the first just created', () => {
    loadIdentity(at(dirA, 'desk-one')) // the other server won the race: aaaaaaaaaa is on disk
    const f = path.join(dirA, IDENTITY_FILE)
    let first = true
    const staleView = (p) => { if (p === f && first) { first = false; const e = new Error('ENOENT'); e.code = 'ENOENT'; throw e } return readUtf8(p) }
    const r = loadIdentity({ ...at(dirA, 'desk-one'), readUtf8: staleView })
    expect(r).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    expect(JSON.parse(readUtf8(f)).byHost['desk-one'].deviceId).toBe('aaaaaaaaaa')
  })

  it('a folder copied on the same computer (the original still there) mints a new id', () => {
    loadIdentity(at(dirA, 'desk-one'))
    fs.copyFileSync(path.join(dirA, IDENTITY_FILE), path.join(dirB, IDENTITY_FILE))
    const r = loadIdentity(at(dirB, 'desk-one'))
    expect(r).toMatchObject({ deviceId: 'bbbbbbbbbb', minted: true, copiedFrom: 'aaaaaaaaaa' })
    // the original keeps its own id
    expect(loadIdentity(at(dirA, 'desk-one'))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })

  it('a copy whose original sits on a drive that is not there now (its parent folder gone too) mints a new id', () => {
    const drive = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-id-drive-'))
    const onDrive = path.join(drive, 'Ebiki')
    fs.mkdirSync(onDrive)
    loadIdentity(at(onDrive, 'desk-one'))
    fs.copyFileSync(path.join(onDrive, IDENTITY_FILE), path.join(dirB, IDENTITY_FILE))
    fs.rmSync(drive, { recursive: true, force: true }) // the whole drive unplugged: the original folder may come back
    expect(loadIdentity(at(dirB, 'desk-one'))).toMatchObject({ deviceId: 'bbbbbbbbbb', minted: true, copiedFrom: 'aaaaaaaaaa' })
  })

  it('a folder MOVED on the same computer (the old path is gone) keeps its id', () => {
    loadIdentity(at(dirA, 'desk-one'))
    fs.copyFileSync(path.join(dirA, IDENTITY_FILE), path.join(dirB, IDENTITY_FILE))
    fs.rmSync(dirA, { recursive: true, force: true })
    const r = loadIdentity(at(dirB, 'desk-one'))
    expect(r).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
    // and it is now at home in the new folder
    expect(loadIdentity(at(dirB, 'desk-one'))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })

  it('a BOM-prefixed file reads fine', () => {
    loadIdentity(at(dirA, 'desk-one'))
    const f = path.join(dirA, IDENTITY_FILE)
    fs.writeFileSync(f, '﻿' + fs.readFileSync(f, 'utf8'))
    expect(loadIdentity(at(dirA, 'desk-one'))).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: false })
  })

  it('a non-JSON file is kept as store-device.json.corrupt-<stamp> and a new id is minted', () => {
    const f = path.join(dirA, IDENTITY_FILE)
    fs.writeFileSync(f, '{"deviceId": "aaaa')
    const r = loadIdentity(at(dirA, 'desk-one'))
    expect(r).toMatchObject({ deviceId: 'aaaaaaaaaa', minted: true })
    const aside = fs.readdirSync(dirA).filter((n) => n.startsWith(IDENTITY_FILE + '.corrupt-'))
    expect(aside).toHaveLength(1)
    expect(fs.readFileSync(path.join(dirA, aside[0]), 'utf8')).toBe('{"deviceId": "aaaa')
  })

  it('a file that cannot be read (not missing) throws and is left alone', () => {
    const f = path.join(dirA, IDENTITY_FILE)
    fs.writeFileSync(f, JSON.stringify({ deviceId: 'zzzzzzzzzz' }))
    const boom = (p) => { if (p === f) { const e = new Error('EACCES'); e.code = 'EACCES'; throw e } return readUtf8(p) }
    expect(() => loadIdentity({ ...at(dirA, 'desk-one'), readUtf8: boom })).toThrow()
    expect(JSON.parse(fs.readFileSync(f, 'utf8')).deviceId).toBe('zzzzzzzzzz')
  })

  it('a failed write throws and leaves the old file', () => {
    loadIdentity(at(dirA, 'desk-one'))
    const f = path.join(dirA, IDENTITY_FILE)
    const before = fs.readFileSync(f, 'utf8')
    const failing = () => { throw new Error('read-only folder') }
    expect(() => loadIdentity({ ...at(dirA, 'laptop-nine'), writeFileAtomic: failing })).toThrow(/read-only/)
    expect(fs.readFileSync(f, 'utf8')).toBe(before)
  })
})
