// The Anki mirror's refresher on a real temp folder with a fake AnkiConnect: a throw mid-batch or a short batch keeps
// the mirror byte for byte, another collection gets its own folder, a server without the writer lock never writes,
// renames and card-only changes are caught without the daily full read. Invented data.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { refreshMirror, createMirrorRefresher, BATCH, FULL_EVERY_MS } from './mirror.js'
import { mirrorRoot, readCurrentKey, loadMirror, keyDirName, PARKED_KEEP } from '../core/adapters/fsNode.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, t) => { fs.writeFileSync(`${f}.tmp`, t); fs.renameSync(`${f}.tmp`, f) }
const fld = (a) => ({ Front: { value: a, order: 0 }, Back: { value: 'an invented meaning', order: 1 } })
const KEY = 'Hiker|1600000000001'

// A fake AnkiConnect over an invented, changeable collection.
function fakeAnki({ profile = 'Hiker', notes = { 1600000000001: [21, 22], 1600000000002: [23] }, cardOver = {}, noteOver = {}, decks = { Geology: 1 }, models = { Basic: 2 }, failOn = null, shortOn = null, empty = false } = {}) {
  const cardNote = {}
  for (const [n, cs] of Object.entries(notes)) for (const c of cs) cardNote[c] = Number(n)
  const card = (c) => ({ cardId: c, note: cardNote[c], deckName: 'Geology', modelName: 'Basic', fields: fld(`rock ${cardNote[c]}`), type: 2, queue: 2, due: 300, interval: 9, factor: 2500, reps: 3, lapses: 0, left: 0, mod: 1700000000, question: '<div>big rendered html</div>', css: '.card {}', ...cardOver[c] })
  const note = (n) => ({ noteId: n, modelName: 'Basic', tags: ['rocks'], fields: fld(`rock ${n}`), mod: 1700000000, cards: notes[n], ...noteOver[n] })
  const calls = []
  const seen = []
  const ask = async (action, params) => {
    calls.push(action)
    seen.push([action, params])
    if (action === failOn) throw new Error('Anki stopped answering')
    if (action === 'getActiveProfile') return profile
    if (action === 'deckNamesAndIds') return decks
    if (action === 'modelNamesAndIds') return models
    if (action === 'findCards') return empty ? [] : Object.keys(cardNote).map(Number)
    if (action === 'findNotes') return empty ? [] : Object.keys(notes).map(Number)
    if (action === 'cardsInfo') { const rows = params.cards.map(card); return action === shortOn ? rows.slice(1) : rows }
    if (action === 'notesInfo') return params.notes.map(note)
    if (action === 'cardsModTime') return params.cards.map((c) => (cardNote[c] ? { cardId: c, mod: card(c).mod } : {}))
    if (action === 'notesModTime') return params.notes.map((n) => (notes[n] ? { noteId: n, mod: note(n).mod } : {}))
    throw new Error(`unexpected ${action}`)
  }
  return { ask, calls, seen }
}

let storeDir
let clock
beforeEach(() => { storeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-mirror-')); clock = 1000 })
afterEach(() => { fs.rmSync(storeDir, { recursive: true, force: true }) })
const run = (ask, over = {}) => refreshMirror({ ask, storeDir, fs, readUtf8, writeFileAtomic, now: () => clock, holdsLock: true, ...over })
const mirror = (key = KEY) => loadMirror({ storeDir, key, fs, readUtf8 }).mirror
const snapshot = () => {
  const out = {}
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else out[path.relative(storeDir, p)] = fs.readFileSync(p, 'utf8') } }
  if (fs.existsSync(storeDir)) walk(storeDir)
  return out
}
const infoCalls = (seen, action) => seen.filter(([a]) => a === action).map(([, p]) => p.cards || p.notes)

describe('refreshMirror: what it reads', () => {
  it('a first run reads the whole collection and writes the mirror, without rendered HTML', async () => {
    expect(await run(fakeAnki().ask)).toEqual({ done: 'updated', key: KEY })
    expect(readCurrentKey({ storeDir, fs, readUtf8 }).key).toBe(KEY)
    expect(Object.keys(mirror().cards).sort()).toEqual(['21', '22', '23'])
    expect(mirror().fullAt).toBe(1000)
    expect(JSON.stringify(snapshot())).not.toMatch(/rendered html/)
  })
  it('a later run reads whole records only for what changed', async () => {
    await run(fakeAnki().ask)
    const { ask, seen } = fakeAnki({ cardOver: { 21: { interval: 40, mod: 1700000100 } } })
    expect((await run(ask)).done).toBe('updated')
    expect(infoCalls(seen, 'cardsInfo')).toEqual([[21]])
    expect(infoCalls(seen, 'notesInfo')).toEqual([])
    expect(mirror().cards[21].interval).toBe(40)
  })
  it('a card-only change nobody edited or rated (moved to another deck) is caught by its mod time', async () => {
    await run(fakeAnki().ask)
    expect((await run(fakeAnki({ cardOver: { 22: { deckName: 'Volcanoes', mod: 1700000500 } } }).ask)).done).toBe('updated')
    expect(mirror().cards[22].deckName).toBe('Volcanoes')
    expect(mirror().cards[21].deckName).toBe('Geology')
  })
  it('a note edit (card mod unchanged) re-reads that note\'s cards, which carry its fields', async () => {
    await run(fakeAnki().ask)
    const edited = fld('pumice')
    await run(fakeAnki({ noteOver: { 1600000000001: { fields: edited, mod: 1700000900 } }, cardOver: { 21: { fields: edited }, 22: { fields: edited } } }).ask)
    expect(mirror().cards[21].fields.Front.value).toBe('pumice')
    expect(mirror().cards[22].fields.Front.value).toBe('pumice')
    expect(mirror().cards[23].fields.Front.value).toBe('rock 1600000000002')
  })
  it('a renamed deck (no mod changes) re-reads its cards', async () => {
    await run(fakeAnki().ask)
    const { ask, seen } = fakeAnki({ decks: { Rocks: 1 }, cardOver: { 21: { deckName: 'Rocks' }, 22: { deckName: 'Rocks' }, 23: { deckName: 'Rocks' } } })
    expect((await run(ask)).done).toBe('updated')
    expect(infoCalls(seen, 'cardsInfo').flat().sort()).toEqual([21, 22, 23])
    expect(mirror().cards[23].deckName).toBe('Rocks')
  })
  it('a card added since the last read, and a template added to a known note, without a full read', async () => {
    await run(fakeAnki().ask)
    const { ask, seen } = fakeAnki({ notes: { 1600000000001: [21, 22], 1600000000002: [23, 24] } })
    expect((await run(ask)).done).toBe('updated')
    expect(infoCalls(seen, 'cardsInfo')).toEqual([[24]])
    expect(mirror().notes[1600000000002].cards).toEqual([23, 24])
  })
  it('a deleted note and its cards are dropped at the next run', async () => {
    await run(fakeAnki().ask)
    await run(fakeAnki({ notes: { 1600000000001: [21, 22] } }).ask)
    expect(Object.keys(mirror().cards).sort()).toEqual(['21', '22'])
    expect(Object.keys(mirror().notes)).toEqual(['1600000000001'])
  })
  it('once a day every row is read again', async () => {
    await run(fakeAnki().ask)
    clock += FULL_EVERY_MS
    const f = fakeAnki()
    await run(f.ask)
    expect(infoCalls(f.seen, 'cardsInfo').flat().sort()).toEqual([21, 22, 23])
    expect(mirror().fullAt).toBe(clock)
  })
  it('reads in batches of the set size', async () => {
    const many = {}
    for (let i = 0; i < BATCH + 3; i++) many[1600000000000 + i] = [5000 + i]
    const { ask, calls } = fakeAnki({ notes: many })
    expect((await run(ask)).done).toBe('updated')
    expect(calls.filter((c) => c === 'cardsInfo')).toHaveLength(2)
  })
})

describe('refreshMirror: never writes what it failed to read', () => {
  it('a throw mid-read keeps the mirror byte for byte', async () => {
    await run(fakeAnki().ask)
    const before = snapshot()
    expect((await run(fakeAnki({ failOn: 'cardsInfo', cardOver: { 21: { interval: 99, mod: 1700000100 } } }).ask)).done).toBe('kept')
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
  it('the same profile answering empty lists keeps the mirror (no empty collection takes over)', async () => {
    await run(fakeAnki().ask)
    const before = snapshot()
    expect((await run(fakeAnki({ empty: true }).ask)).done).toBe('kept')
    expect(snapshot()).toEqual(before)
  })
  it('a row in an unexpected shape is left out and named; the rest is stored', async () => {
    await run(fakeAnki().ask)
    const r = await run(fakeAnki({ cardOver: { 21: { interval: 50, mod: 1700000100 }, 22: { due: 'soon', mod: 1700000100 } } }).ask)
    expect(r).toMatchObject({ done: 'updated', bad: { cards: [22], notes: [] } })
    expect(mirror().cards[21].interval).toBe(50)
    expect(mirror().cards[22].due).toBe(300)
  })
  it('a server without the writer lock, or during a folder switch, writes nothing', async () => {
    const { ask, calls } = fakeAnki()
    expect((await run(ask, { holdsLock: false })).done).toBe('skipped')
    expect((await run(ask, { switching: true })).done).toBe('skipped')
    expect(calls).toEqual([])
    expect(snapshot()).toEqual({})
  })
  it('the writer lock lost during the read: nothing written', async () => {
    let held = true
    const f = fakeAnki()
    const ask = async (a, p) => { if (a === 'cardsInfo') held = false; return f.ask(a, p) }
    expect((await run(ask, { holdsLock: () => held })).done).toBe('skipped')
    expect(snapshot()).toEqual({})
  })
})

describe('refreshMirror: files', () => {
  it('a run that changed nothing rewrites only meta.json', async () => {
    await run(fakeAnki().ask)
    const dir = path.join(mirrorRoot(storeDir), keyDirName(KEY))
    const cardsBefore = fs.readFileSync(path.join(dir, 'cards.json'), 'utf8')
    fs.utimesSync(path.join(dir, 'cards.json'), 1, 1)
    clock = 2000
    expect((await run(fakeAnki().ask)).done).toBe('unchanged')
    expect(fs.statSync(path.join(dir, 'cards.json')).mtimeMs).toBe(1000)
    expect(fs.readFileSync(path.join(dir, 'cards.json'), 'utf8')).toBe(cardsBefore)
    expect(mirror().readAt).toBe(2000)
  })
  it('files of two generations (a crash between writes) load as damaged, then are rebuilt', async () => {
    await run(fakeAnki().ask)
    const dir = path.join(mirrorRoot(storeDir), keyDirName(KEY))
    const cards = JSON.parse(fs.readFileSync(path.join(dir, 'cards.json'), 'utf8'))
    fs.writeFileSync(path.join(dir, 'cards.json'), JSON.stringify({ ...cards, gen: 'another' }))
    expect(loadMirror({ storeDir, key: KEY, fs, readUtf8 }).ok).toBe(false)
    expect((await run(fakeAnki().ask)).done).toBe('rebuilt')
    expect(Object.keys(mirror().cards)).toHaveLength(3)
  })
  it('a damaged mirror stays as it is while Anki cannot be read', async () => {
    await run(fakeAnki().ask)
    fs.writeFileSync(path.join(mirrorRoot(storeDir), keyDirName(KEY), 'cards.json'), '{ broken')
    const before = snapshot()
    expect((await run(fakeAnki({ failOn: 'cardsInfo' }).ask)).done).toBe('kept')
    expect(snapshot()).toEqual(before)
  })
  it('a damaged mirror is set aside only after a whole new read succeeds; its error quotes no card text', async () => {
    await run(fakeAnki().ask)
    fs.writeFileSync(path.join(mirrorRoot(storeDir), keyDirName(KEY), 'cards.json'), '{ "rock secret')
    const r = await run(fakeAnki().ask)
    expect(r.done).toBe('rebuilt')
    expect(r.reason).not.toMatch(/secret/)
    const parked = fs.readdirSync(path.join(mirrorRoot(storeDir), '.parked'))
    expect(parked.some((p) => p.includes('-corrupt-'))).toBe(true)
    expect(Object.keys(mirror().cards)).toHaveLength(3)
  })
  it('a mirror file held open for a moment (a passing read error) never shrinks or parks the mirror', async () => {
    await run(fakeAnki().ask)
    let fails = 1
    const flaky = (f) => { if (fails && f.endsWith('cards.json')) { fails--; const e = new Error('busy'); e.code = 'EBUSY'; throw e } return readUtf8(f) }
    const r = await run(fakeAnki({ cardOver: { 21: { interval: 70, mod: 1700000100 } } }).ask, { readUtf8: flaky })
    expect(r.done).not.toBe('kept')
    expect(Object.keys(mirror().cards).sort()).toEqual(['21', '22', '23'])
    expect(mirror().cards[21].interval).toBe(70)
    expect(fs.existsSync(path.join(mirrorRoot(storeDir), '.parked'))).toBe(false)
  })
  it('a damaged current.json is replaced after a good read', async () => {
    await run(fakeAnki().ask)
    fs.writeFileSync(path.join(mirrorRoot(storeDir), 'current.json'), 'nonsense')
    expect((await run(fakeAnki().ask)).done).not.toBe('kept')
    expect(readCurrentKey({ storeDir, fs, readUtf8 }).key).toBe(KEY)
  })
  it(`at most ${PARKED_KEEP} damaged copies are kept`, async () => {
    for (let i = 0; i < 4; i++) {
      await run(fakeAnki().ask)
      fs.writeFileSync(path.join(mirrorRoot(storeDir), keyDirName(KEY), 'cards.json'), '{ broken')
      clock += 10
      await run(fakeAnki().ask)
    }
    expect(fs.readdirSync(path.join(mirrorRoot(storeDir), '.parked')).length).toBeLessThanOrEqual(PARKED_KEEP)
  })
})

describe('refreshMirror: collections', () => {
  it('another profile gets its own folder; switching back reuses the first one', async () => {
    await run(fakeAnki().ask)
    const r = await run(fakeAnki({ profile: 'Climber', notes: { 1500000000000: [31] } }).ask)
    expect(r).toEqual({ done: 'switched', key: 'Climber|1500000000000' })
    expect(readCurrentKey({ storeDir, fs, readUtf8 }).key).toBe('Climber|1500000000000')
    expect(Object.keys(mirror().cards)).toHaveLength(3) // the Hiker mirror is still there
    expect((await run(fakeAnki().ask)).done).toBe('switched')
    expect(readCurrentKey({ storeDir, fs, readUtf8 }).key).toBe(KEY)
    expect(fs.existsSync(path.join(mirrorRoot(storeDir), '.parked'))).toBe(false)
  })
  it('deleting the oldest note keeps the collection key (no rebuild)', async () => {
    await run(fakeAnki({ notes: { 1600000000001: [21], 1600000000002: [22], 1600000000003: [23] } }).ask)
    const r = await run(fakeAnki({ notes: { 1600000000002: [22], 1600000000003: [23] } }).ask)
    expect(r).toEqual({ done: 'updated', key: KEY })
    expect(Object.keys(mirror().notes).sort()).toEqual(['1600000000002', '1600000000003'])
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
