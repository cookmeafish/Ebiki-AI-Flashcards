// Scoring a submitted mock exam run (plan D7.6, D7.8): picks are DISPLAY positions, mapped through each item's
// `order` to the stored options, then graded by code (gradeExamAnswer). Invented questions; not course facts.
import { describe, it, expect } from 'vitest'
import { scoreRun } from './examScore.js'

const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
const q = (id, obj, pick, oks) => ({ id, obj, pick, options: ['W', 'X', 'Y', 'Z'].map((t, i) => opt(t, oks.includes(i))) })
const run = (over = {}) => ({
  v: 2,
  items: [
    { q: q('a', '1.1', 1, [0]), order: [3, 2, 1, 0] }, // stored 0 shown at position 3
    { q: q('b', '1.2', 2, [1, 2]), order: [0, 1, 2, 3] },
    { q: q('c', '2.1', 1, [2]), order: [2, 0, 1, 3] }, // stored 2 shown at position 0
    { q: q('d', '2.1', 1, [3]), order: [0, 1, 2, 3] },
  ],
  answers: {}, struck: {}, flags: {}, current: 0, startedAt: 1, at: 1,
  ...over,
})

describe('scoreRun', () => {
  it('maps display picks through the order and grades by code', () => {
    const s = scoreRun(run({ answers: { 0: [3], 1: [1, 2], 2: [1], 3: [3] }, flags: { 2: true } }))
    expect(s.rows.map((r) => r.correct)).toEqual([true, true, false, true])
    expect(s).toMatchObject({ total: 4, right: 3, wrong: 1, unanswered: 0, flagged: 1 })
  })
  it('an unanswered question is wrong and counted apart; a select-N with too few picks is unanswered', () => {
    const s = scoreRun(run({ answers: { 0: [0], 1: [1] } }))
    expect(s.rows.map((r) => [r.answered, r.correct])).toEqual([[true, false], [false, false], [false, false], [false, false]])
    expect(s).toMatchObject({ total: 4, right: 0, wrong: 1, unanswered: 3 })
  })
  it('counts asked and right per domain (the objective before the dot) and per objective', () => {
    const s = scoreRun(run({ answers: { 0: [3], 2: [0], 3: [1] } }))
    expect(s.byDomain).toEqual({ 1: { asked: 2, right: 1 }, 2: { asked: 2, right: 1 } })
    expect(s.byObj).toEqual({ '1.1': { asked: 1, right: 1 }, '1.2': { asked: 1, right: 0 }, '2.1': { asked: 2, right: 1 } })
  })
  it('each row names its index, question id, objective, flag and the picks in stored order', () => {
    const s = scoreRun(run({ answers: { 2: [0] }, flags: { 2: true } }))
    expect(s.rows[2]).toEqual({ index: 2, qid: 'c', obj: '2.1', answered: true, correct: true, flagged: true, picks: [2] })
  })
  it('a damaged item or a pick past the options never throws and is not right', () => {
    const r = run({ answers: { 0: [9] } })
    r.items.push({ q: null, order: [] })
    const s = scoreRun(r)
    expect(s.total).toBe(5)
    expect(s.rows[0].correct).toBe(false)
    expect(s.rows[4]).toMatchObject({ index: 4, qid: null, obj: null, answered: false, correct: false })
    expect(s.byDomain).toEqual({ 1: { asked: 2, right: 0 }, 2: { asked: 2, right: 0 } })
  })
  it('never mutates the run', () => {
    const r = run({ answers: { 0: [3] } })
    const copy = structuredClone(r)
    scoreRun(r)
    expect(r).toEqual(copy)
  })
})
