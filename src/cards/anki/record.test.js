// The answer engine, moved out of the page backend so the server's outbox drain runs the SAME code (plan
// docs/plans/2026-12-16-card-store-phase3-outbox.md, Task C). A scripted fake AnkiConnect stands in for Anki.
import { describe, it, expect } from 'vitest'
import { recordRatingsWith, correctRatingWith } from './record.js'
import { compileQuery } from './query.js'

// A fake AnkiConnect: `reviewer` = card ids the reviewer will present in order; `due` = ids still due or new;
// `fresh` = ids that are new cards; `log` = review log rows per card; `throwOn` = actions that throw.
function fakeAnki({ reviewer = [], due = [], fresh = [], log = {}, throwOn = {}, buttons = [1, 2, 3, 4] } = {}) {
  const calls = []
  let queue = [...reviewer]
  const ask = async (action, params = {}) => {
    calls.push([action, params])
    if (throwOn[action]) { throwOn[action]--; throw new Error(`${action} timed out`) }
    switch (action) {
      case 'getReviewsOfCards': return Object.fromEntries(params.cards.map((c) => [String(c), log[c] || []]))
      case 'guiDeckReview': return true
      case 'guiCurrentCard': return queue.length ? { cardId: queue[0], buttons } : null
      case 'guiShowAnswer': return true
      case 'guiAnswerCard': queue = queue.slice(1); return true
      case 'guiDeckBrowser': return true
      case 'findCards': {
        const id = Number(/cid:(\d+)/.exec(params.query)?.[1])
        if (/is:new/.test(params.query) && !/is:due/.test(params.query)) return fresh.includes(id) ? [id] : []
        return due.includes(id) ? [id] : []
      }
      case 'answerCards': throw new Error('not at top of queue')
      case 'setDueDate': return true
      case 'insertReviews': return true
      case 'cardsInfo': return params.cards.map((c) => ({ cardId: c, interval: 10, factor: 2500 }))
      default: throw new Error(`unexpected ${action}`)
    }
  }
  return { ask, calls }
}
function hooksLog() {
  const ev = []
  const unsure = new Map()
  return {
    ev, unsure,
    hooks: {
      recorded: (cs) => ev.push(['recorded', cs.cardId, cs.ease]),
      markUncertain: (id, at) => { unsure.set(id, at); ev.push(['markUncertain', id]) },
      clearUncertain: (id) => { unsure.delete(id); ev.push(['clearUncertain', id]) },
      uncertainSince: (id) => unsure.get(id),
      forgetUncertain: (id) => { unsure.delete(id) },
      notOurs: (id) => ev.push(['notOurs', id]),
    },
  }
}
const card = (cardId, ease) => ({ cardId, ease, rating: ['again', 'hard', 'good', 'easy'][ease - 1], front: `front ${cardId}` })
const noSleep = () => Promise.resolve()

describe('recordRatingsWith', () => {
  it('drives the reviewer: each presented card answered once, marked uncertain BEFORE the call', async () => {
    const { ask, calls } = fakeAnki({ reviewer: [11, 12] })
    const { ev, hooks } = hooksLog()
    const out = await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(11, 3), card(12, 1)], hooks, sleep: noSleep })
    expect(out.failed).toEqual([])
    expect(calls.filter(([a]) => a === 'guiAnswerCard').map(([, p]) => p.ease)).toEqual([3, 1])
    const flat = ev.map((e) => e.join(':'))
    expect(flat.indexOf('markUncertain:11')).toBeLessThan(flat.indexOf('recorded:11:3'))
    expect(flat.filter((e) => e.startsWith('recorded'))).toEqual(['recorded:11:3', 'recorded:12:1'])
    expect(calls.at(-1)[0]).toBe('guiDeckBrowser')
  })
  it('caps the ease to the buttons the card has, and reports what Anki recorded', async () => {
    const { ask } = fakeAnki({ reviewer: [21], buttons: [1, 2, 3] })
    const { ev, hooks } = hooksLog()
    await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(21, 4)], hooks, sleep: noSleep })
    expect(ev.map((e) => e.join(':'))).toContain('recorded:21:3')
  })
  it('an answer call that throws is in doubt: never resent in that run', async () => {
    const { ask, calls } = fakeAnki({ reviewer: [31], due: [31], throwOn: { guiAnswerCard: 1 } })
    const { ev, hooks } = hooksLog()
    const out = await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(31, 3)], hooks, sleep: noSleep })
    expect(out.failed.map((c) => c.cardId)).toEqual([31])
    expect(calls.filter(([a]) => a === 'guiAnswerCard' || a === 'answerCards' || a === 'insertReviews')).toHaveLength(1)
    expect(ev.some((e) => e[0] === 'recorded')).toBe(false)
  })
  it('a doubt from an earlier run is settled from the review log, never answered again', async () => {
    const { ask, calls } = fakeAnki({ reviewer: [41], log: { 41: [{ id: 5_000, ease: 2 }] } })
    const { ev, hooks, unsure } = hooksLog()
    unsure.set(41, 4_500)
    await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(41, 3)], hooks, sleep: noSleep })
    expect(ev.map((e) => e.join(':'))).toContain('recorded:41:2')
    expect(calls.some(([a]) => a === 'guiAnswerCard')).toBe(false)
  })
  it('a card Anki no longer has due is skipped as already recorded (not ours)', async () => {
    const { ask, calls } = fakeAnki({ reviewer: [], due: [] })
    const { ev, hooks } = hooksLog()
    await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(51, 3)], hooks, sleep: noSleep })
    expect(ev.map((e) => e.join(':'))).toEqual(['notOurs:51', 'recorded:51:3'])
    expect(calls.some(([a]) => a === 'insertReviews' || a === 'setDueDate')).toBe(false)
  })
  it('a new card the reviewer never shows gets the fallback review row with the id the caller derives', async () => {
    const { ask, calls } = fakeAnki({ reviewer: [], due: [61], fresh: [61] })
    const { hooks } = hooksLog()
    await recordRatingsWith(ask, { deck: 'Invented', ratings: [card(61, 3)], hooks, sleep: noSleep, revlogId: (cs) => 900_000 + cs.cardId })
    const ins = calls.find(([a]) => a === 'insertReviews')
    expect(ins[1].reviews[0][0]).toBe(900_061)
    expect(ins[1].reviews[0][1]).toBe(61)
    expect(calls.find(([a]) => a === 'setDueDate')[1].days).toBe('2!')
  })
})

describe('correctRatingWith', () => {
  it('one follow-up review from the pre-sync interval, with the caller derived id, reported back', async () => {
    const { ask, calls } = fakeAnki()
    const rows = []
    const ivl = await correctRatingWith(ask, { cardId: 71, ease: 3, preSchedule: { interval: 10, factor: 2500 } },
      { revlogId: () => 777_000, onCorrection: (id) => rows.push(id) })
    expect(ivl).toBeGreaterThan(10)
    expect(calls.find(([a]) => a === 'setDueDate')[1].days).toBe(`${ivl}!`)
    expect(calls.find(([a]) => a === 'insertReviews')[1].reviews[0][0]).toBe(777_000)
    expect(rows).toEqual([777_000])
  })
})

describe('query.js', () => {
  it('is the same query compiler the backend uses', () => {
    expect(compileQuery({ cardId: 5, state: 'new' })).toBe('cid:5 is:new')
  })
})
