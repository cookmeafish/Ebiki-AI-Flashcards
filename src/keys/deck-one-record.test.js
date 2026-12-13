// One teaching record per deck (2026-12-13): the modes save refuses a record that TAKES a deck another record already
// holds, and still saves edits of records that already shared a deck before (the migration sorts those out).
import { describe, it, expect, beforeEach, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-deck-one-'))
process.env.EBIKI_DATA_DIR = DIR
process.env.EBIKI_ENV_DIR = DIR
const { writeModeFolders } = await import('../../vite.config.js')
const MODES = path.join(DIR, 'modes')
afterAll(() => fs.rmSync(DIR, { recursive: true, force: true }))
beforeEach(() => { fs.rmSync(MODES, { recursive: true, force: true }); fs.mkdirSync(MODES, { recursive: true }) })
const cfg = (folder) => JSON.parse(fs.readFileSync(path.join(MODES, folder, 'config.json'), 'utf8'))
const has = (folder) => fs.existsSync(path.join(MODES, folder, 'config.json'))
const put = (folder, c) => { fs.mkdirSync(path.join(MODES, folder), { recursive: true }); fs.writeFileSync(path.join(MODES, folder, 'config.json'), JSON.stringify(c)) }

describe('one record per deck', () => {
  it('a new record on a deck another record holds is refused; the rest of the save goes on', () => {
    put('Birds', { id: 1, name: 'Birds', ankiDeck: 'Birds' })
    const out = writeModeFolders(MODES, [
      { id: 1, name: 'Birds', ankiDeck: 'Birds' },
      { id: 2, name: 'Birds again', ankiDeck: 'birds' },
      { id: 3, name: 'Fish', ankiDeck: 'Fish' },
    ], 1, [], [2, 3], [], {})
    expect(out.deckTaken).toEqual([{ id: 2, name: 'Birds again', deck: 'birds', heldBy: 1 }])
    expect(has('Birds again')).toBe(false)
    expect(cfg('Fish').ankiDeck).toBe('Fish')
    expect(cfg('Birds').id).toBe(1)
  })

  it('moving a record onto a held deck (by patch) is refused and its old deck kept', () => {
    put('Birds', { id: 1, name: 'Birds', ankiDeck: 'Birds' })
    put('Fish', { id: 3, name: 'Fish', ankiDeck: 'Fish' })
    const out = writeModeFolders(MODES, [{ id: 1, name: 'Birds', ankiDeck: 'Birds' }, { id: 3, name: 'Fish', ankiDeck: 'Birds' }], 1, [],
      [3], [], { 3: { set: [{ path: ['ankiDeck'], value: 'Birds' }], unset: [] } })
    expect(out.deckTaken.map((x) => x.id)).toEqual([3])
    expect(cfg('Fish').ankiDeck).toBe('Fish')
  })

  it('records that already share a deck still save their own edits', () => {
    put('A', { id: 1, name: 'A', ankiDeck: 'Shared', description: 'old' })
    put('B', { id: 2, name: 'B', ankiDeck: 'Shared', description: 'old' })
    const out = writeModeFolders(MODES, [{ id: 1, name: 'A', ankiDeck: 'Shared' }, { id: 2, name: 'B', ankiDeck: 'Shared', description: 'new' }], 1, [],
      [2], [], { 2: { set: [{ path: ['description'], value: 'new' }], unset: [] } })
    expect(out.deckTaken).toEqual([])
    expect(cfg('B').description).toBe('new')
  })

  it('a record found on disk with NO id gets its id saved (the load repair), even on a deck another record shares', () => {
    put('Comets', { id: 21, name: 'Comets', ankiDeck: 'Stars' })
    put('Noid', { name: 'Noid', ankiDeck: 'Stars' })
    const out = writeModeFolders(MODES, [{ id: 21, name: 'Comets', ankiDeck: 'Stars' }, { id: 22, name: 'Noid', ankiDeck: 'Stars' }], 21, [], [22], [], {})
    expect(out.deckTaken).toEqual([])
    expect(cfg('Noid').id).toBe(22)
    expect(cfg('Noid').ankiDeck).toBe('Stars')
  })

  it('a NEW record named like an id-less folder still may not take a held deck it did not have', () => {
    put('Comets', { id: 21, name: 'Comets', ankiDeck: 'Stars' })
    put('Noid', { name: 'Noid', ankiDeck: 'Planets' })
    const out = writeModeFolders(MODES, [{ id: 21, name: 'Comets', ankiDeck: 'Stars' }, { id: 22, name: 'Noid', ankiDeck: 'Stars' }], 21, [], [22], [], {})
    expect(out.deckTaken.map((x) => x.id)).toEqual([22])
  })

  it('a deck freed in the same save (its record deleted) can be taken', () => {
    put('Old', { id: 1, name: 'Old', ankiDeck: 'Birds' })
    const out = writeModeFolders(MODES, [{ id: 2, name: 'New', ankiDeck: 'Birds' }], 2, [1], [2], [], {})
    expect(out.deckTaken).toEqual([])
    expect(cfg('New').ankiDeck).toBe('Birds')
  })

  it('a record with no deck is never refused', () => {
    put('Birds', { id: 1, name: 'Birds', ankiDeck: 'Birds' })
    const out = writeModeFolders(MODES, [{ id: 1, name: 'Birds', ankiDeck: 'Birds' }, { id: 2, name: 'Loose', ankiDeck: '' }], 1, [], [2], [], {})
    expect(out.deckTaken).toEqual([])
    expect(has('Loose')).toBe(true)
  })
})
