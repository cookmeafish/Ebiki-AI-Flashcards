// The Anki mirror's refresh plan: a failed or partial read changes nothing, a malformed row is left out (never half
// stored), rows Anki no longer lists are dropped, the collection key survives the oldest note's deletion. Invented
// decks and notes only.
import { describe, it, expect } from 'vitest'
import { planMirrorRefresh, applyChanges, emptyMirror, collectionKey, resolveKey, renamedRows } from './mirrorPlan.js'
import { cardFromInfo, noteFromInfo } from './model.js'

const f = (front, back) => ({ Front: { value: front, order: 0 }, Back: { value: back, order: 1 } })
const cardInfo = (cardId, note, extra = {}) => ({
  cardId, note, deckName: 'Botany::Leaves', modelName: 'Basic', fields: f(`leaf ${note}`, 'a part of a plant'),
  type: 2, queue: 2, due: 400, interval: 12, factor: 2500, reps: 5, lapses: 0, left: 0, mod: 1700000000,
  question: '<div>dropped</div>', ord: 0, ...extra,
})
const noteInfo = (noteId, cards, extra = {}) => ({ noteId, modelName: 'Basic', tags: ['plants'], fields: f(`leaf ${noteId}`, 'a part of a plant'), mod: 1700000000, cards, ...extra })
const KEY = 'Gardener|1'
const read = (over = {}) => ({ ok: true, profile: 'Gardener', full: false, asked: { cards: [11, 12], notes: [1] }, cards: [cardInfo(11, 1), cardInfo(12, 1)], notes: [noteInfo(1, [11, 12])], ids: { cards: [11, 12], notes: [1] }, ...over })
const plan = (m, r, opts = {}) => planMirrorRefresh(m, r, { key: KEY, ...opts })
const built = () => applyChanges(emptyMirror(), plan(emptyMirror(), read({ full: true }), { now: 5 }))

describe('model rows', () => {
  it('keep only the fields the app reads', () => {
    const c = cardFromInfo(cardInfo(11, 1))
    expect(c.question).toBeUndefined()
    expect(c.ord).toBeUndefined()
    expect(c.interval).toBe(12)
    expect(c.fields.Front.value).toBe('leaf 1')
  })
  it('refuse a row with no id or a number given as text', () => {
    expect(() => cardFromInfo({ ...cardInfo(11, 1), cardId: undefined })).toThrow(/no cardId/)
    expect(() => cardFromInfo(cardInfo(11, 1, { interval: '12' }))).toThrow(/interval/)
    expect(() => noteFromInfo(noteInfo(1, [11], { tags: 'plants' }))).toThrow(/tags/)
  })
})

describe('planMirrorRefresh keeps the mirror on a bad read', () => {
  it('a failed read', () => {
    expect(plan(built(), { ok: false, error: 'Anki closed' })).toEqual({ keep: true, reason: 'read failed: Anki closed' })
  })
  it('a partial read: a card asked for and not returned', () => {
    const p = plan(built(), read({ cards: [cardInfo(11, 1)] }))
    expect(p.keep).toBe(true)
    expect(p.reason).toMatch(/partial read: card 12/)
  })
  it('empty id lists over a mirror with cards, unless confirmed empty', () => {
    const empty = read({ asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [], notes: [] } })
    expect(plan(built(), empty).keep).toBe(true)
    expect(plan(built(), { ...empty, confirmedEmpty: true }).changes.dropCards.sort()).toEqual([11, 12])
  })
  it('a read without id lists, or no key', () => {
    expect(plan(built(), read({ ids: null })).keep).toBe(true)
    expect(planMirrorRefresh(built(), read(), { key: null }).keep).toBe(true)
  })
})

describe('planMirrorRefresh changes', () => {
  it('a malformed row is left out, its stored copy kept, and named', () => {
    const p = plan(built(), read({ cards: [cardInfo(11, 1, { interval: 30 }), cardInfo(12, 1, { due: null })] }))
    expect(p.keep).toBeUndefined()
    expect(p.bad.cards).toEqual([12])
    const next = applyChanges(built(), p)
    expect(next.cards[11].interval).toBe(30)
    expect(next.cards[12].due).toBe(400)
  })
  it('adds and changes only what differs', () => {
    const m = built()
    const p = plan(m, read({ asked: { cards: [11, 13], notes: [] }, cards: [cardInfo(11, 1, { interval: 30 }), cardInfo(13, 2)], notes: [], ids: { cards: [11, 12, 13], notes: [1, 2] } }), { now: 9 })
    expect(p.changes.putCards.map((c) => c.cardId).sort()).toEqual([11, 13])
    expect(p.changes.dropCards).toEqual([])
    const next = applyChanges(m, p)
    expect(next.cards[11].interval).toBe(30)
    expect(next.cards[12]).toEqual(m.cards[12])
    expect(next.readAt).toBe(9)
    expect(next.fullAt).toBe(5)
  })
  it('drops what Anki no longer lists, on any read with id lists', () => {
    const p = plan(built(), read({ asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [11], notes: [1] } }))
    expect(p.changes.dropCards).toEqual([12])
    expect(p.changes.dropNotes).toEqual([])
  })
  it('planning again over the applied result changes nothing and says so', () => {
    const again = plan(built(), read({ decks: {}, models: {} }))
    expect(again.changes).toEqual({ putCards: [], putNotes: [], dropCards: [], dropNotes: [] })
    expect(again.same).toBe(true)
  })
  it('a renamed deck is a change even with every row the same', () => {
    const m = applyChanges(built(), plan(built(), read({ decks: { Botany: 7 } })))
    expect(plan(m, read({ decks: { Plants: 7 } })).same).toBe(false)
  })
  it('applyChanges never modifies its input', () => {
    const m = built()
    const snap = JSON.stringify(m)
    applyChanges(m, plan(m, read({ asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [], notes: [] }, confirmedEmpty: true })))
    expect(JSON.stringify(m)).toBe(snap)
  })
})

describe('collectionKey and resolveKey', () => {
  it('profile plus the oldest note id; no profile is no key', () => {
    expect(collectionKey('Gardener', [1700000000002, 1600000000000])).toBe('Gardener|1600000000000')
    expect(collectionKey('Gardener', [])).toBe('Gardener|empty')
    expect(collectionKey(null, [1])).toBe(null)
  })
  it('a collection of 200,000 notes has a key (no argument spread)', () => {
    const many = Array.from({ length: 200000 }, (_, i) => 1600000000000 + i)
    expect(collectionKey('Gardener', many)).toBe('Gardener|1600000000000')
  })
  it('the oldest note deleted: the same profile with most notes shared keeps its key', () => {
    const m = { ...built(), key: 'Gardener|1', notes: { 1: {}, 2: {}, 3: {} } }
    expect(resolveKey(m, read({ ids: { cards: [11], notes: [2, 3, 4] } }))).toEqual({ key: 'Gardener|1' })
  })
  it('another profile, or a collection sharing few notes, gets its own key', () => {
    const m = { ...built(), key: 'Gardener|1', notes: { 1: {}, 2: {}, 3: {} } }
    expect(resolveKey(m, read({ profile: 'Climber', ids: { cards: [5], notes: [9] } }))).toEqual({ key: 'Climber|9' })
    expect(resolveKey(m, read({ ids: { cards: [5], notes: [7, 8, 9] } }))).toEqual({ key: 'Gardener|7' })
  })
  it('the same profile answering empty lists over a mirror with rows keeps (never a new empty collection)', () => {
    expect(resolveKey(built(), read({ ids: { cards: [], notes: [] } }))).toEqual({ keep: 'empty id lists over a mirror with cards' })
  })
})

describe('renamedRows', () => {
  it('cards of a renamed deck, cards and notes of a renamed note type', () => {
    const m = { ...built(), decks: { 'Botany::Leaves': 7 }, models: { Basic: 3 } }
    expect(renamedRows(m, { 'Botany::Foliage': 7 }, { Basic: 3 })).toEqual({ cards: [11, 12], notes: [] })
    expect(renamedRows(m, { 'Botany::Leaves': 7 }, { Simple: 3 })).toEqual({ cards: [11, 12], notes: [1] })
    expect(renamedRows(m, { 'Botany::Leaves': 7 }, { Basic: 3 })).toEqual({ cards: [], notes: [] })
  })
})
