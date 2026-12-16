// The Anki mirror's refresh plan: a failed or partial read changes nothing, another collection parks, drops come only
// from a full read. Invented decks and notes only.
import { describe, it, expect } from 'vitest'
import { planMirrorRefresh, applyChanges, emptyMirror, collectionKey } from './mirrorPlan.js'
import { cardFromInfo, noteFromInfo } from './model.js'

const f = (front, back) => ({ Front: { value: front, order: 0 }, Back: { value: back, order: 1 } })
const cardInfo = (cardId, note, extra = {}) => ({
  cardId, note, deckName: 'Botany::Leaves', modelName: 'Basic', fields: f(`leaf ${note}`, 'a part of a plant'),
  type: 2, queue: 2, due: 400, interval: 12, factor: 2500, reps: 5, lapses: 0, left: 0, mod: 1700000000,
  question: '<div>dropped</div>', ord: 0, ...extra,
})
const noteInfo = (noteId, cards, extra = {}) => ({ noteId, modelName: 'Basic', tags: ['plants'], fields: f(`leaf ${noteId}`, 'a part of a plant'), mod: 1700000000, cards, ...extra })
const KEY = 'Gardener|1600000000000'
const read = (over = {}) => ({ ok: true, key: KEY, profile: 'Gardener', full: false, asked: { cards: [11, 12], notes: [1] }, cards: [cardInfo(11, 1), cardInfo(12, 1)], notes: [noteInfo(1, [11, 12])], ids: null, ...over })
const built = () => applyChanges(emptyMirror(), planMirrorRefresh(emptyMirror(), read({ full: true, ids: { cards: [11, 12], notes: [1] } }), { now: 5 }))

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
    expect(planMirrorRefresh(built(), { ok: false, error: 'Anki closed' })).toEqual({ keep: true, reason: 'read failed: Anki closed' })
  })
  it('a partial read: a card asked for and not returned', () => {
    const p = planMirrorRefresh(built(), read({ cards: [cardInfo(11, 1)] }))
    expect(p.keep).toBe(true)
    expect(p.reason).toMatch(/partial read: card 12/)
  })
  it('a malformed row', () => {
    const p = planMirrorRefresh(built(), read({ cards: [cardInfo(11, 1), cardInfo(12, 1, { due: null })] }))
    expect(p.keep).toBe(true)
    expect(p.reason).toMatch(/malformed row/)
  })
  it('an empty full id list over a mirror with cards, unless confirmed empty', () => {
    const empty = read({ full: true, asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [], notes: [] } })
    expect(planMirrorRefresh(built(), empty).keep).toBe(true)
    const p = planMirrorRefresh(built(), { ...empty, confirmedEmpty: true })
    expect(p.changes.dropCards.sort()).toEqual([11, 12])
  })
  it('a full read without id lists', () => {
    expect(planMirrorRefresh(built(), read({ full: true, ids: null })).keep).toBe(true)
  })
  it('no collection key', () => {
    expect(planMirrorRefresh(built(), read({ key: null })).keep).toBe(true)
  })
})

describe('planMirrorRefresh changes', () => {
  it('another collection key parks the old mirror', () => {
    expect(planMirrorRefresh(built(), read({ key: 'Gardener|1500000000000' }))).toEqual({ park: true, from: KEY, to: 'Gardener|1500000000000' })
  })
  it('adds and changes only what differs', () => {
    const m = built()
    const p = planMirrorRefresh(m, read({ asked: { cards: [11, 13], notes: [] }, cards: [cardInfo(11, 1, { interval: 30 }), cardInfo(13, 2)], notes: [] }), { now: 9 })
    expect(p.changes.putCards.map((c) => c.cardId).sort()).toEqual([11, 13])
    expect(p.changes.dropCards).toEqual([])
    const next = applyChanges(m, p)
    expect(next.cards[11].interval).toBe(30)
    expect(next.cards[12]).toEqual(m.cards[12])
    expect(next.readAt).toBe(9)
    expect(next.fullAt).toBe(5)
  })
  it('an incremental read never drops', () => {
    const p = planMirrorRefresh(built(), read({ asked: { cards: [11], notes: [] }, cards: [cardInfo(11, 1)], notes: [] }))
    expect(p.changes.dropCards).toEqual([])
    expect(p.changes.putCards).toEqual([])
  })
  it('a full read drops what Anki no longer lists', () => {
    const p = planMirrorRefresh(built(), read({ full: true, asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [11], notes: [1] } }))
    expect(p.changes.dropCards).toEqual([12])
    expect(p.changes.dropNotes).toEqual([])
  })
  it('planning again over the applied result changes nothing', () => {
    const m = built()
    const r = read({ full: true, ids: { cards: [11, 12], notes: [1] } })
    const again = planMirrorRefresh(m, r)
    expect(again.changes).toEqual({ putCards: [], putNotes: [], dropCards: [], dropNotes: [] })
  })
  it('applyChanges never modifies its input', () => {
    const m = built()
    const snap = JSON.stringify(m)
    applyChanges(m, planMirrorRefresh(m, read({ full: true, asked: { cards: [], notes: [] }, cards: [], notes: [], ids: { cards: [], notes: [] }, confirmedEmpty: true })))
    expect(JSON.stringify(m)).toBe(snap)
  })
})

describe('collectionKey', () => {
  it('profile plus the oldest note id; no profile is no key', () => {
    expect(collectionKey('Gardener', [1700000000002, 1600000000000])).toBe('Gardener|1600000000000')
    expect(collectionKey('Gardener', [])).toBe('Gardener|empty')
    expect(collectionKey(null, [1])).toBe(null)
  })
})
