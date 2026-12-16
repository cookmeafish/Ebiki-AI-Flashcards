import { describe, it, expect } from 'vitest'
import { waitingCardIds, dayNumberNow, dueFromMirror, inDeck } from './overlay.js'

const card = (cardId, over = {}) => ({ cardId, note: cardId * 10, type: 2, queue: 2, due: 100, interval: 5, factor: 2500, reps: 3, lapses: 0, left: 0, mod: 1, deckName: 'Invented', modelName: 'Basic', fields: {}, ...over })
const DAY = 86_400_000

describe('waitingCardIds (decision 6)', () => {
  it('cards with an answer not yet in Anki, or in doubt, are waiting; settled ones are not', () => {
    const items = ['pending', 'sending', 'uncertain', 'conflict', 'refused', 'done', 'dropped'].map((state, i) => ({ cardId: i + 1, state }))
    expect([...waitingCardIds(items)].sort()).toEqual([1, 2, 3, 4, 5])
  })
})

describe('dayNumberNow', () => {
  it('moves Anki\'s day number on by the local days passed since it was read (rollover hour respected)', () => {
    const at = new Date(2030, 0, 10, 12).getTime()
    expect(dayNumberNow({ dayNumber: 500, at }, at + 5 * 3_600_000)).toBe(500)
    expect(dayNumberNow({ dayNumber: 500, at }, new Date(2030, 0, 11, 3, 30).getTime())).toBe(500) // before 4 am: still the 10th
    expect(dayNumberNow({ dayNumber: 500, at }, new Date(2030, 0, 11, 4, 30).getTime())).toBe(501)
    expect(dayNumberNow({ dayNumber: 500, at }, at + 3 * DAY)).toBe(503)
    expect(dayNumberNow(null, at)).toBe(null)
    expect(dayNumberNow({ dayNumber: 500, at }, at - DAY)).toBe(null) // a clock that went back: not trusted
  })
})

describe('inDeck', () => {
  it('a deck holds its subdecks, never a deck that only starts with the same letters', () => {
    expect(inDeck({ deckName: 'Invented' }, 'Invented')).toBe(true)
    expect(inDeck({ deckName: 'Invented::Part 2' }, 'Invented')).toBe(true)
    expect(inDeck({ deckName: 'Invented 2' }, 'Invented')).toBe(false)
    expect(inDeck({ deckName: 'invented' }, 'Invented')).toBe(true)
  })
})

describe('dueFromMirror', () => {
  const cards = {
    1: card(1, { due: 99 }), // review, overdue
    2: card(2, { due: 101 }), // review, tomorrow
    3: card(3, { type: 0, queue: 0, due: 7 }), // new
    4: card(4, { type: 0, queue: 0, due: 3 }), // new, earlier position
    5: card(5, { queue: -1, due: 50 }), // suspended
    6: card(6, { queue: -2, due: 50 }), // buried
    7: card(7, { type: 1, queue: 1, due: 1_000 }), // learning, due at 1000 s
    8: card(8, { type: 1, queue: 1, due: 9_999_999 }), // learning, later
    9: card(9, { type: 3, queue: 3, due: 100 }), // day-learning, today
    10: card(10, { deckName: 'Other', due: 1 }),
  }
  it('learning then reviews due by the day number, then new cards in position order up to the limit; never suspended, buried, other decks or waiting cards', () => {
    const r = dueFromMirror(cards, { deck: 'Invented', todayNum: 100, nowSec: 2_000, newLimit: 1, waiting: new Set([9]) })
    expect(r.due).toEqual([7, 1])
    expect(r.fresh).toEqual([4])
    expect(r.ids).toEqual([7, 1, 4])
  })
  it('no day number: the due list read with the mirror stands in for reviews', () => {
    const r = dueFromMirror(cards, { deck: 'Invented', todayNum: null, dueIds: [2, 5, 10], nowSec: 0, newLimit: 0 })
    expect(r.due).toEqual([2])
    expect(r.fresh).toEqual([])
    expect(r.known).toBe(false)
  })
  it('new cards answered offline and still waiting count against the limit: a second session never adds a fresh batch', () => {
    expect(dueFromMirror(cards, { deck: 'Invented', todayNum: 100, nowSec: 0, newLimit: 2 }).fresh).toEqual([4, 3])
    expect(dueFromMirror(cards, { deck: 'Invented', todayNum: 100, nowSec: 0, newLimit: 2, waiting: new Set([4]) }).fresh).toEqual([3])
    expect(dueFromMirror(cards, { deck: 'Invented', todayNum: 100, nowSec: 0, newLimit: 2, waiting: new Set([4, 3]) }).fresh).toEqual([])
  })
  it('an unknown new-card limit offers no new cards (never more than Anki would)', () => {
    expect(dueFromMirror(cards, { deck: 'Invented', todayNum: 100, nowSec: 0 }).fresh).toEqual([])
  })
})
