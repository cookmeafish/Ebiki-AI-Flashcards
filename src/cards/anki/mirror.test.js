// The Anki mirror's refresher on a real temp folder with a fake AnkiConnect: a throw mid-batch or a short batch keeps
// the mirror byte for byte, another collection parks it, a server without the writer lock never writes.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { refreshMirror, createMirrorRefresher, BATCH } from './mirror.js'
import { mirrorRoot, readCurrentKey, loadMirror, keyDirName } from '../core/adapters/fsNode.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, t) => { fs.writeFileSync(`${f}.tmp`, t); fs.renameSync(`${f}.tmp`, f) }
const fld = (a) => ({ Front: { value: a, order: 0 }, Back: { value: 'an invented meaning', order: 1 } })
const cardRow = (cardId, note, over = {}) => ({ cardId, note, deckName: 'Geology', modelName: 'Basic', fields: fld(`rock ${note}`), type: 2, queue: 2, due: 300, interval: 9, factor: 2500, reps: 3, lapses: 0, left: 0, mod: 1700000000, ...over })
const noteRow = (noteId, cards) => ({ noteId, modelName: 'Basic', tags: ['rocks'], fields: fld(`rock ${noteId}`), mod: 1700000000, cards })

// A fake AnkiConnect over an invented collection.
function fakeAnki({ profile = 'Hiker', notes = { 1600000000001: [21, 22], 1600000000002: [23] }, recent = [21], cardOver = {}, noteOver = {}, failOn = null, shortOn = null } = {}) {
  const cardNote = {}
  for (const [n, cs] of Object.entries(notes)) for (const c of cs) cardNote[c] = Number(n)
  const calls = []
  const seen = []
  const ask = async (action, params) => {
    calls.push(action)
    seen.push([action, params])
    if (action === failOn) throw new Error('Anki stopped answering')
    if (action === 'getActiveProfile') return profile
    if (action === 'findCards') return params.query === 'deck:*' ? Object.keys(cardNote).map(Number) : recent
    if (action === 'findNotes') return Object.keys(notes).map(Number)
    if (action === 'cardsInfo') { const rows = params.cards.map((c) => cardRow(c, cardNote[c], cardOver[c])); return action === shortOn ? rows.slice(1) : rows }
    if (action === 'notesInfo') return params.notes.map((n) => ({ ...noteRow(n, notes[n]), ...noteOver[n] }))
    if (action === 'cardsModTime') return params.cards.map((c) => (cardNote[c] ? { cardId: c, mod: cardRow(c, cardNote[c], cardOver[c]).mod } : {}))
    if (action === 'notesModTime') return params.notes.map((n) => (notes[n] ? { noteId: n, mod: (noteOver[n] || {}).mod ?? 1700000000 } : {}))
    throw new Error(`unexpected ${action}`)
  }
  return { ask, calls, seen }
}

let storeDir
beforeEach(() => { storeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-mirror-')) })
afterEach(() => { fs.rmSync(storeDir, { recursive: true, force: true }) })
const run = (ask, over = {}) => refreshMirror({ ask, storeDir, fs, readUtf8, writeFileAtomic, now: () => 1000, holdsLock: true, ...over })
const snapshot = () => {
  const out = {}
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else out[path.relative(storeDir, p)] = fs.readFileSync(p, 'utf8') } }
  if (fs.existsSync(storeDir)) walk(storeDir)
  return out
}

describe('refreshMirror', () => {
  it('a first run reads the whole collection and writes the mirror', async () => {
    const r = await run(fakeAnki().ask)
    expect(r).toEqual({ done: 'updated', key: 'Hiker|1600000000001' })
    const cur = readCurrentKey({ storeDir, fs, readUtf8 })
    const m = loadMirror({ storeDir, key: cur.key, fs, readUtf8 }).mirror
    expect(Object.keys(m.cards).sort()).toEqual(['21', '22', '23'])
    expect(m.fullAt).toBe(1000)
  })
  it('a later run reads whole records only for what changed', async () => {
    await run(fakeAnki().ask)
    const { ask, seen } = fakeAnki({ cardOver: { 21: { interval: 40, mod: 1700000100 } } })
    expect((await run(ask)).done).toBe('updated')
    expect(seen.filter(([a]) => a === 'cardsInfo').map(([, p]) => p.cards)).toEqual([[21]])
    expect(seen.some(([a]) => a === 'notesInfo')).toBe(false)
    const m = loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror
    expect(m.cards[21].interval).toBe(40)
  })
  it('a card-only change nobody edited or rated (moved to another deck) is caught by its mod time', async () => {
    await run(fakeAnki().ask)
    const { ask, calls } = fakeAnki({ recent: [], cardOver: { 22: { deckName: 'Volcanoes', mod: 1700000500 } } })
    expect((await run(ask)).done).toBe('updated')
    expect(calls).toContain('cardsModTime')
    const m = loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror
    expect(m.cards[22].deckName).toBe('Volcanoes')
    expect(m.cards[21].deckName).toBe('Geology')
  })
  it('a note-only change (a tag) is caught by the note mod time', async () => {
    await run(fakeAnki().ask)
    const { ask } = fakeAnki({ recent: [], noteOver: { 1600000000002: { tags: ['lava'], mod: 1700000900 } } })
    expect((await run(ask)).done).toBe('updated')
    expect(loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror.notes[1600000000002].tags).toEqual(['lava'])
  })
  it('a note edit (card mod unchanged) re-reads that note\'s cards, which carry its fields', async () => {
    await run(fakeAnki().ask)
    const edited = { Front: { value: 'pumice', order: 0 }, Back: { value: 'a light rock', order: 1 } }
    const { ask } = fakeAnki({ recent: [], noteOver: { 1600000000001: { fields: edited, mod: 1700000900 } }, cardOver: { 21: { fields: edited }, 22: { fields: edited } } })
    expect((await run(ask)).done).toBe('updated')
    const m = loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror
    expect(m.cards[21].fields.Front.value).toBe('pumice')
    expect(m.cards[22].fields.Front.value).toBe('pumice')
    expect(m.cards[23].fields.Front.value).toBe('rock 1600000000002')
  })
  it('a card added since the last read is caught without a full read', async () => {
    await run(fakeAnki().ask)
    const { ask, seen } = fakeAnki({ recent: [], notes: { 1600000000001: [21, 22], 1600000000002: [23, 24] } })
    expect((await run(ask)).done).toBe('updated')
    expect(seen.filter(([a]) => a === 'cardsInfo').map(([, p]) => p.cards)).toEqual([[24]])
    expect(Object.keys(loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror.cards)).toContain('24')
  })
  it('a throw mid-read keeps the mirror byte for byte', async () => {
    await run(fakeAnki().ask)
    const before = snapshot()
    const r = await run(fakeAnki({ failOn: 'cardsInfo', cardOver: { 21: { interval: 99, mod: 1700000100 } } }).ask)
    expect(r.done).toBe('kept')
    expect(snapshot()).toEqual(before)
  })
  it('a short batch keeps the mirror byte for byte', async () => {
    await run(fakeAnki().ask)
    const before = snapshot()
    const r = await run(fakeAnki({ shortOn: 'cardsInfo' }).ask, { full: true })
    expect(r).toEqual({ done: 'kept', reason: expect.stringMatching(/partial read/) })
    expect(snapshot()).toEqual(before)
  })
  it('no active profile is a failed read', async () => {
    expect((await run(fakeAnki({ profile: null }).ask)).done).toBe('kept')
    expect(snapshot()).toEqual({})
  })
  it('another collection parks the old mirror and builds a new one', async () => {
    await run(fakeAnki().ask)
    const r = await run(fakeAnki({ profile: 'Climber', notes: { 1500000000000: [31] }, recent: [] }).ask)
    expect(r).toEqual({ done: 'parked', key: 'Climber|1500000000000' })
    const parked = fs.readdirSync(path.join(mirrorRoot(storeDir), '.parked'))
    expect(parked).toHaveLength(1)
    expect(parked[0].startsWith(keyDirName('Hiker|1600000000001'))).toBe(true)
    expect(readCurrentKey({ storeDir, fs, readUtf8 }).key).toBe('Climber|1500000000000')
  })
  it('a damaged mirror stays as it is while Anki cannot be read', async () => {
    await run(fakeAnki().ask)
    const dir = path.join(mirrorRoot(storeDir), keyDirName('Hiker|1600000000001'))
    fs.writeFileSync(path.join(dir, 'cards.json'), '{ broken')
    const before = snapshot()
    expect((await run(fakeAnki({ failOn: 'cardsInfo' }).ask)).done).toBe('kept')
    expect(snapshot()).toEqual(before)
  })
  it('a damaged mirror is set aside only after a whole new read succeeds', async () => {
    await run(fakeAnki().ask)
    const dir = path.join(mirrorRoot(storeDir), keyDirName('Hiker|1600000000001'))
    fs.writeFileSync(path.join(dir, 'cards.json'), '{ broken')
    const r = await run(fakeAnki().ask)
    expect(r.done).toBe('rebuilt')
    const parked = fs.readdirSync(path.join(mirrorRoot(storeDir), '.parked'))
    expect(parked.some((p) => p.includes('-corrupt-'))).toBe(true)
    const kept = parked.find((p) => p.includes('-corrupt-'))
    expect(fs.readFileSync(path.join(mirrorRoot(storeDir), '.parked', kept, 'cards.json'), 'utf8')).toBe('{ broken')
    expect(Object.keys(loadMirror({ storeDir, key: 'Hiker|1600000000001', fs, readUtf8 }).mirror.cards)).toHaveLength(3)
  })
  it('a server without the writer lock, or during a folder switch, writes nothing', async () => {
    const { ask, calls } = fakeAnki()
    expect((await run(ask, { holdsLock: false })).done).toBe('skipped')
    expect((await run(ask, { switching: true })).done).toBe('skipped')
    expect(calls).toEqual([])
    expect(snapshot()).toEqual({})
  })
  it('reads in batches of the set size', async () => {
    const many = {}
    for (let i = 0; i < BATCH + 3; i++) many[1600000000000 + i] = [5000 + i]
    const { ask, calls } = fakeAnki({ notes: many })
    expect((await run(ask)).done).toBe('updated')
    expect(calls.filter((c) => c === 'cardsInfo')).toHaveLength(2)
  })
})

describe('createMirrorRefresher', () => {
  it('a call while one runs joins it', async () => {
    const { ask, calls } = fakeAnki()
    const refresh = createMirrorRefresher({ ask, storeDir, fs, readUtf8, writeFileAtomic, now: () => 1, holdsLock: () => true, switching: () => false })
    const [a, b] = await Promise.all([refresh(), refresh()])
    expect(a).toBe(b)
    expect(calls.filter((c) => c === 'getActiveProfile')).toHaveLength(1)
  })
})
