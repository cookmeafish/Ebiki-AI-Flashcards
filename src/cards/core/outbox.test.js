// Phase 3 outbox state machine (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task A).
import { describe, it, expect } from 'vitest'
import { newItem, transition, isConflict, nextToSend, settleFromRevlog, revlogIdFor, STATES } from './outbox.js'

const base = (over = {}) => newItem({
  key: 'k-1', kind: 'rating', cardId: 101, deck: 'Invented::Deck', ease: 3, rating: 'good',
  answeredAt: 1_700_000_100_000, basedOnAt: 1_700_000_000_000, preSchedule: { interval: 4, factor: 2500 },
  collectionKey: 'profA:1600000000000', deviceId: 'dev-a', ...over,
})
const step = (it, ...events) => events.reduce((cur, ev, i) => transition(cur, ev, 1_700_000_200_000 + i), it)

describe('newItem', () => {
  it('starts pending with the fields it was given', () => {
    const it0 = base()
    expect(it0.state).toBe('pending')
    expect(it0.cardId).toBe(101)
    expect(it0.ease).toBe(3)
    expect(it0.preSchedule).toEqual({ interval: 4, factor: 2500 })
  })
  it('refuses a missing or malformed field', () => {
    for (const bad of [{ key: '' }, { kind: 'delete' }, { cardId: '101' }, { ease: 0 }, { ease: 5 }, { ease: 2.5 },
      { answeredAt: NaN }, { basedOnAt: undefined }, { collectionKey: '' }, { deviceId: '' }]) {
      expect(() => base(bad)).toThrow()
    }
  })
  it('accepts a correctRating item and a null preSchedule', () => {
    expect(base({ kind: 'correctRating' }).kind).toBe('correctRating')
    expect(base({ preSchedule: null }).preSchedule).toBeNull()
  })
  it('lists every state', () => {
    expect(STATES).toEqual(['pending', 'sending', 'uncertain', 'done', 'conflict', 'refused', 'dropped'])
  })
})

describe('transition', () => {
  it('pending, send, recorded = done, with the ease Anki recorded and the send time', () => {
    const it1 = step(base(), { type: 'send' }, { type: 'recorded', ease: 2 })
    expect(it1.state).toBe('done')
    expect(it1.sentEase).toBe(2)
    expect(it1.sentAt).toBe(1_700_000_200_000)
  })
  it('never changes the item it was given', () => {
    const it0 = base()
    transition(it0, { type: 'send' }, 5)
    expect(it0.state).toBe('pending')
  })
  it('a send that threw is uncertain; the revlog settles it either way', () => {
    const unsure = step(base(), { type: 'send' }, { type: 'threw' })
    expect(unsure.state).toBe('uncertain')
    expect(step(unsure, { type: 'settled', recorded: true, ease: 3 }).state).toBe('done')
    expect(step(unsure, { type: 'settled', recorded: false }).state).toBe('pending')
  })
  it('a clean refusal from the reviewer returns it to pending', () => {
    expect(step(base(), { type: 'send' }, { type: 'notRecorded' }).state).toBe('pending')
  })
  it('refused keeps the reason; only drop removes it', () => {
    const r = step(base(), { type: 'send' }, { type: 'refused', reason: 'note deleted' })
    expect(r.state).toBe('refused')
    expect(r.reason).toBe('note deleted')
    expect(step(r, { type: 'drop' }).state).toBe('dropped')
  })
  it('conflict keeps the other review; Record it anyway returns it to pending marked recordAnyway', () => {
    const c = step(base(), { type: 'conflict', review: { id: 1_700_000_150_000, ease: 3 } })
    expect(c.state).toBe('conflict')
    expect(c.otherReview).toEqual({ id: 1_700_000_150_000, ease: 3 })
    const again = step(c, { type: 'recordAnyway' })
    expect(again.state).toBe('pending')
    expect(again.recordAnyway).toBe(true)
    expect(step(c, { type: 'drop' }).state).toBe('dropped')
  })
  it('a notDue refusal can be kept for later: back to pending, waiting for the card to be due', () => {
    const r = step(base(), { type: 'send' }, { type: 'refused', reason: 'notDue' })
    const kept = step(r, { type: 'keepForLater' })
    expect(kept.state).toBe('pending')
    expect(kept.waitDue).toBe(true)
    const other = step(base(), { type: 'refused', reason: 'note deleted' })
    expect(() => transition(other, { type: 'keepForLater' }, 1)).toThrow()
  })
  it('refuses every illegal move', () => {
    const p = base()
    const illegal = [
      [p, { type: 'recorded', ease: 3 }], [p, { type: 'threw' }], [p, { type: 'settled', recorded: true, ease: 3 }],
      [p, { type: 'drop' }], [p, { type: 'recordAnyway' }],
      [step(p, { type: 'send' }), { type: 'send' }],
      [step(p, { type: 'send' }, { type: 'recorded', ease: 3 }), { type: 'send' }],
      [step(p, { type: 'send' }, { type: 'recorded', ease: 3 }), { type: 'drop' }],
      [step(p, { type: 'send' }, { type: 'threw' }), { type: 'send' }],
      [step(p, { type: 'send' }, { type: 'threw' }), { type: 'drop' }],
      [p, { type: 'nonsense' }],
    ]
    for (const [item, ev] of illegal) expect(() => transition(item, ev, 1)).toThrow()
  })
})

describe('isConflict', () => {
  const it0 = base() // basedOnAt 1_700_000_000_000
  it('a real answer elsewhere after the state the question was built from is a conflict', () => {
    expect(isConflict(it0, [{ id: 1_700_000_050_000, ease: 3 }], [])).toEqual({ id: 1_700_000_050_000, ease: 3 })
  })
  it('both directions: the phone before or after Ebiki answered', () => {
    expect(isConflict(it0, [{ id: 1_700_000_090_000, ease: 1 }], [])).toBeTruthy() // phone first
    expect(isConflict(it0, [{ id: 1_700_000_300_000, ease: 4 }], [])).toBeTruthy() // phone after
  })
  it('older reviews, manual rows (ease 0) and our own rows are not', () => {
    expect(isConflict(it0, [{ id: 1_699_999_999_000, ease: 3 }], [])).toBe(false)
    expect(isConflict(it0, [{ id: 1_700_000_050_000, ease: 0 }], [])).toBe(false)
    expect(isConflict(it0, [{ id: 1_700_000_050_000, ease: 3 }], [1_700_000_050_000])).toBe(false)
    expect(isConflict(it0, [{ id: revlogIdFor(it0.key, it0.answeredAt), ease: 3 }], [])).toBe(false)
  })
  it('the newest other review is the one returned; ids may come as strings', () => {
    expect(isConflict(it0, [{ id: '1700000050000', ease: '2' }, { id: 1_700_000_060_000, ease: 3 }], []))
      .toEqual({ id: 1_700_000_060_000, ease: 3 })
  })
  it('an item marked recordAnyway is never a conflict again', () => {
    const anyway = { ...it0, recordAnyway: true }
    expect(isConflict(anyway, [{ id: 1_700_000_050_000, ease: 3 }], [])).toBe(false)
  })
})

describe('nextToSend', () => {
  const K = 'profA:1600000000000'
  it('oldest answer first, only pending, only this collection', () => {
    const a = base({ key: 'a', cardId: 1, answeredAt: 30 })
    const b = base({ key: 'b', cardId: 2, answeredAt: 10 })
    const c = base({ key: 'c', cardId: 3, answeredAt: 20, collectionKey: 'other:1' })
    const d = step(base({ key: 'd', cardId: 4, answeredAt: 5 }), { type: 'conflict', review: { id: 1, ease: 3 } })
    expect(nextToSend([a, b, c, d], { collectionKey: K }).map((x) => x.key)).toEqual(['b', 'a'])
  })
  it('one item per card, and none for a card with a send in doubt', () => {
    const a1 = base({ key: 'a1', cardId: 1, answeredAt: 10 })
    const a2 = base({ key: 'a2', cardId: 1, answeredAt: 20 })
    const unsure = step(base({ key: 'u', cardId: 2, answeredAt: 5 }), { type: 'send' }, { type: 'threw' })
    const b = base({ key: 'b', cardId: 2, answeredAt: 30 })
    expect(nextToSend([a2, a1, unsure, b], { collectionKey: K }).map((x) => x.key)).toEqual(['a1'])
  })
  it('ties on time break by key, so two servers agree on the order', () => {
    const x = base({ key: 'x', cardId: 1, answeredAt: 10 })
    const y = base({ key: 'y', cardId: 2, answeredAt: 10 })
    expect(nextToSend([y, x], { collectionKey: K }).map((i) => i.key)).toEqual(['x', 'y'])
  })
})

describe('settleFromRevlog', () => {
  const unsure = step(base(), { type: 'send' }, { type: 'threw' }) // sentAt 1_700_000_200_000
  it('a real answer from the send time (1 s grace) on means recorded, with the newest ease', () => {
    expect(settleFromRevlog(unsure, [{ id: 1_700_000_199_500, ease: 2 }, { id: 1_700_000_200_400, ease: 3 }]))
      .toEqual({ recorded: true, ease: 3 })
  })
  it('nothing newer, or only a manual row, means not recorded', () => {
    expect(settleFromRevlog(unsure, [{ id: 1_700_000_100_000, ease: 3 }])).toEqual({ recorded: false })
    expect(settleFromRevlog(unsure, [{ id: 1_700_000_200_100, ease: 0 }])).toEqual({ recorded: false })
    expect(settleFromRevlog(unsure, [])).toEqual({ recorded: false })
  })
})

describe('revlogIdFor', () => {
  it('is a whole number within the second after the answer, the same for the same key', () => {
    const id = revlogIdFor('key-abc', 1_700_000_100_000)
    expect(Number.isInteger(id)).toBe(true)
    expect(id).toBeGreaterThanOrEqual(1_700_000_100_000)
    expect(id).toBeLessThan(1_700_000_101_000)
    expect(revlogIdFor('key-abc', 1_700_000_100_000)).toBe(id)
  })
  it('spreads different keys of one moment', () => {
    const ids = new Set(Array.from({ length: 50 }, (_, i) => revlogIdFor(`key-${i}`, 1_700_000_100_000)))
    expect(ids.size).toBeGreaterThanOrEqual(40)
  })
})
