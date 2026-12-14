// The selected deck is PER COMPUTER on a shared data folder (owner, 2026-12-14). Invented folders and ids.
import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { readActiveDeck, resolveActiveDeck, writeActiveDeck, folderId, activeDeckPath, ACTIVE_DECK_FILE } from './activeDeck.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, s) => { fs.writeFileSync(f + '.tmp', s); fs.renameSync(f + '.tmp', f) }
let pcA, pcB
const SHARE = '/mnt/team-share/ebiki-data'
const io = (file, platform = 'linux') => ({ file, fs, readUtf8, writeFileAtomic, platform })

beforeEach(() => {
  pcA = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'deck-a-')), ACTIVE_DECK_FILE)
  pcB = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'deck-b-')), ACTIVE_DECK_FILE)
})

describe('the selected deck is per computer', () => {
  it("one computer's pick never moves another's", () => {
    expect(writeActiveDeck({ ...io(pcA), dataDir: SHARE, id: 4101 })).toBe(true)
    expect(writeActiveDeck({ ...io(pcB), dataDir: SHARE, id: 4202 })).toBe(true)
    // the shared seed says something else again: each computer still reads its own
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 4303 })).toBe(4101)
    expect(readActiveDeck({ ...io(pcB), dataDir: SHARE, metaId: 4303 })).toBe(4202)
  })
  it('a computer with no pick of its own for this folder starts on the shared seed', () => {
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 4303 })).toBe(4303)
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: undefined })).toBe(undefined)
  })
  it('each data folder keeps its own pick on one computer', () => {
    writeActiveDeck({ ...io(pcA), dataDir: SHARE, id: 4101 })
    writeActiveDeck({ ...io(pcA), dataDir: '/home/someone/ebiki', id: 'r-77' })
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 1 })).toBe(4101)
    expect(readActiveDeck({ ...io(pcA), dataDir: '/home/someone/ebiki', metaId: 1 })).toBe('r-77')
    expect(readActiveDeck({ ...io(pcA), dataDir: '/srv/other', metaId: 9 })).toBe(9)
  })
  it('folder names match case-insensitively on Windows and macOS, with trailing separators ignored', () => {
    writeActiveDeck({ ...io(pcA, 'win32'), dataDir: 'Z:\\Ebiki\\', id: 5 })
    expect(readActiveDeck({ ...io(pcA, 'win32'), dataDir: 'z:\\ebiki', metaId: 1 })).toBe(5)
    expect(folderId('/Data/X/', 'linux')).toBe('/Data/X')
    expect(folderId('/Data/X/', 'darwin')).toBe('/data/x')
  })
  it('a broken or odd local file falls back to the seed; a bad id is never written', () => {
    fs.writeFileSync(pcA, '{not json')
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 4303 })).toBe(4303)
    fs.writeFileSync(pcA, JSON.stringify({ byFolder: { [SHARE]: '' } }))
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 4303 })).toBe(4303)
    expect(writeActiveDeck({ ...io(pcB), dataDir: SHARE, id: undefined })).toBe(false)
    expect(fs.existsSync(pcB)).toBe(false)
    // a broken file is replaced by a good one on the next pick
    expect(writeActiveDeck({ ...io(pcA), dataDir: SHARE, id: 12 })).toBe(true)
    expect(readActiveDeck({ ...io(pcA), dataDir: SHARE, metaId: 4303 })).toBe(12)
  })
  it('the file sits in the code folder unless EBIKI_LOCAL_DIR points elsewhere (test runs)', () => {
    expect(activeDeckPath('/opt/ebiki/', {})).toBe('/opt/ebiki/' + ACTIVE_DECK_FILE)
    expect(activeDeckPath('/opt/ebiki', { EBIKI_LOCAL_DIR: '/tmp/run-1' })).toBe('/tmp/run-1/' + ACTIVE_DECK_FILE)
  })
  it('resolveActiveDeck: own pick while its record exists; else the seed (adopted); else the first record (adopted)', () => {
    const r = (ids, metaId) => resolveActiveDeck({ ...io(pcA), dataDir: SHARE, metaId, ids })
    // a computer that never picked adopts the seed ONCE, so a later pick elsewhere no longer moves it
    expect(r([7, 8, 9], 8)).toEqual({ id: 8, adopt: true })
    writeActiveDeck({ ...io(pcA), dataDir: SHARE, id: 8 })
    expect(r([7, 8, 9], 9)).toEqual({ id: 8, adopt: false })
    // its record deleted or merged elsewhere: the still-valid seed, adopted
    expect(r([7, 9], 9)).toEqual({ id: 9, adopt: true })
    // seed gone too: the first record; nothing at all: nothing to adopt
    expect(r([7], 42)).toEqual({ id: 7, adopt: true })
    expect(r([], 42)).toEqual({ id: undefined, adopt: false })
    // ids compare as text (a string id from an older build)
    expect(r(['8', 9], 9)).toEqual({ id: 8, adopt: false })
  })
  it('a failed write never throws', () => {
    const errs = []
    const bad = { ...io(pcA), writeFileAtomic: () => { throw new Error('disk full') } }
    expect(writeActiveDeck({ ...bad, dataDir: SHARE, id: 3, log: (e) => errs.push(e.message) })).toBe(false)
    expect(errs).toEqual(['disk full'])
  })
})
