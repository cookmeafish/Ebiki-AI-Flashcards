import { describe, it, expect } from 'vitest'
import { reviewEntry, reviewIndexes, reviewCounts, REVIEW_FILTERS } from './examReviewRows.js'

// Invented questions: q0 single answer (stored right index 2), q1 select-2 (stored right 0 and 3), q2 single (right 1).
const q0 = { id: 'a.1', obj: '1.2', kind: 'scenario', stem: 'A clinic logs badge use.', bullets: ['One'], ask: 'Which control is this?', artifact: null, neg: false, word: '', pick: 1,
  explain: 'Logging finds events.', detail: 'logs badge use', runner: null, edge: null,
  options: [{ t: 'Preventive', ok: false, why: 'w0' }, { t: 'Corrective', ok: false, why: 'w1' }, { t: 'Detective', ok: true, why: 'w2' }, { t: 'Deterrent', ok: false, why: 'w3' }] }
const q1 = { id: 'b.4', obj: '2.3', kind: 'definition', stem: 'Pick two.', bullets: [], ask: 'Which TWO?', artifact: { type: 'log', lines: ['x'], mark: [0] }, neg: false, word: '', pick: 2,
  explain: 'E1', detail: null, runner: 'Close one', edge: 'Edge', options: [{ t: 'A0', ok: true }, { t: 'A1', ok: false }, { t: 'A2', ok: false }, { t: 'A3', ok: true }] }
const q2 = { id: 'c.7', obj: '2.1', kind: 'scenario', stem: 'S', bullets: [], ask: 'Ask', artifact: null, neg: true, word: 'NOT', pick: 1, explain: 'E2',
  options: [{ t: 'B0', ok: false }, { t: 'B1', ok: true }, { t: 'B2', ok: false }] }
// Display orders: order[k] = stored index shown at letter k.
const run = {
  v: 2, items: [{ q: q0, order: [3, 2, 0, 1] }, { q: q1, order: [1, 3, 0, 2] }, { q: q2, order: [2, 1, 0] }],
  answers: { 0: [1], 1: [1, 3] }, // q0 picks letter B = stored 2 (right); q1 picks B (stored 3, right) and D (stored 2, wrong)
  struck: { 0: [0], 1: [] }, flags: { 1: true, 2: true, 9: true }, current: 0,
}

describe('reviewEntry', () => {
  it('shows options in DISPLAY order with letters, and marks picked, right and struck', () => {
    const e = reviewEntry(run, 0)
    expect(e.options.map((o) => o.letter)).toEqual(['A', 'B', 'C', 'D'])
    expect(e.options.map((o) => o.t)).toEqual(['Deterrent', 'Detective', 'Preventive', 'Corrective'])
    expect(e.options.map((o) => o.ok)).toEqual([false, true, false, false])
    expect(e.options.map((o) => o.picked)).toEqual([false, true, false, false])
    expect(e.options.map((o) => o.struck)).toEqual([true, false, false, false])
    expect(e.options[1].why).toBe('w2')
    expect(e.options[1].stored).toBe(2)
    expect(e.rightLetters).toEqual(['B'])
    expect(e.pickedLetters).toEqual(['B'])
    expect(e).toMatchObject({ index: 0, qid: 'a.1', obj: '1.2', domain: '1', answered: true, correct: true, flagged: false, status: 'right' })
    expect(e).toMatchObject({ stem: 'A clinic logs badge use.', bullets: ['One'], ask: 'Which control is this?', explain: 'Logging finds events.', detail: 'logs badge use', pick: 1, neg: false })
  })
  it('select-N: wrong when a pick is wrong; letters sorted; runner and edge passed on', () => {
    const e = reviewEntry(run, 1)
    expect(e.rightLetters).toEqual(['B', 'C'])
    expect(e.pickedLetters).toEqual(['B', 'D'])
    expect(e).toMatchObject({ answered: true, correct: false, flagged: true, status: 'wrong', domain: '2', runner: 'Close one', edge: 'Edge', pick: 2 })
    expect(e.artifact).toEqual({ type: 'log', lines: ['x'], mark: [0] })
  })
  it('unanswered question: status unanswered, nothing picked, flags only when true', () => {
    const e = reviewEntry(run, 2)
    expect(e).toMatchObject({ answered: false, correct: false, flagged: true, status: 'unanswered', neg: true, word: 'NOT' })
    expect(e.pickedLetters).toEqual([])
    expect(e.rightLetters).toEqual(['B'])
  })
  it('a half-answered select-N counts as unanswered, and missing fields become empty values', () => {
    const r = { ...run, answers: { 1: [0] } }
    const e = reviewEntry(r, 1)
    expect(e.status).toBe('unanswered')
    expect(e.pickedLetters).toEqual(['A'])
    const bare = reviewEntry({ items: [{ q: { options: [{ t: 'x', ok: true }] }, order: [0] }], answers: {}, struck: {}, flags: {} }, 0)
    expect(bare).toMatchObject({ qid: null, obj: null, domain: null, bullets: [], artifact: null, explain: '', detail: null, runner: null, edge: null, pick: 1, flagged: false })
  })
  it('out of range index → null, and the run is never mutated', () => {
    const before = JSON.stringify(run)
    expect(reviewEntry(run, 5)).toBeNull()
    expect(reviewEntry(run, -1)).toBeNull()
    reviewEntry(run, 0); reviewEntry(run, 1)
    expect(JSON.stringify(run)).toBe(before)
  })
})

describe('reviewIndexes and reviewCounts', () => {
  it('REVIEW_FILTERS lists the filters', () => {
    expect(REVIEW_FILTERS).toEqual(['all', 'missed', 'unanswered', 'flagged'])
  })
  it('filters by status and by domain, in question order', () => {
    expect(reviewIndexes(run)).toEqual([0, 1, 2])
    expect(reviewIndexes(run, { show: 'missed' })).toEqual([1])
    expect(reviewIndexes(run, { show: 'unanswered' })).toEqual([2])
    expect(reviewIndexes(run, { show: 'flagged' })).toEqual([1, 2])
    expect(reviewIndexes(run, { domain: '2' })).toEqual([1, 2])
    expect(reviewIndexes(run, { show: 'flagged', domain: '1' })).toEqual([])
    expect(reviewIndexes(run, { show: 'nonsense' })).toEqual([0, 1, 2])
  })
  it('counts every filter and every domain', () => {
    expect(reviewCounts(run)).toEqual({ all: 3, missed: 1, unanswered: 1, flagged: 2, byDomain: { 1: 1, 2: 2 } })
  })
})
