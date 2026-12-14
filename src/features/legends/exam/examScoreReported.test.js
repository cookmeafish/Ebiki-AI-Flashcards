import { describe, it, expect } from 'vitest'
import { scoreRun } from './examScore.js'

// Invented questions: each has one right stored option; order maps display k → stored index.
const q = (id, obj, rightStored) => ({ id, obj, pick: 1, options: [0, 1, 2, 3].map((i) => ({ t: `${id}-${i}`, ok: i === rightStored })) })
const run = {
  items: [
    { q: q('a.1', '1.1', 0), order: [0, 1, 2, 3] }, // picks display 0 → stored 0: right
    { q: q('b.1', '1.2', 1), order: [0, 1, 2, 3] }, // picks display 0 → stored 0: wrong
    { q: q('c.1', '2.1', 2), order: [0, 1, 2, 3] }, // unanswered, flagged
    { q: q('d.1', '2.1', 3), order: [3, 2, 1, 0] }, // picks display 0 → stored 3: right
  ],
  answers: { 0: [0], 1: [0], 3: [0] },
  struck: {},
  flags: { 2: true },
}

describe('scoreRun with reported questions', () => {
  it('without options: unchanged, and reported is 0', () => {
    const s = scoreRun(run)
    expect(s).toMatchObject({ total: 4, right: 2, wrong: 1, unanswered: 1, flagged: 1, reported: 0 })
  })
  it('a reported question leaves every count, both breakdowns and the rows', () => {
    const s = scoreRun(run, { reported: ['b.1', 'c.1'] })
    expect(s).toMatchObject({ total: 2, right: 2, wrong: 0, unanswered: 0, flagged: 0, reported: 2 })
    expect(s.byDomain).toEqual({ 1: { asked: 1, right: 1 }, 2: { asked: 1, right: 1 } })
    expect(s.byObj).toEqual({ '1.1': { asked: 1, right: 1 }, '2.1': { asked: 1, right: 1 } })
    expect(s.rows.map((r) => r.qid)).toEqual(['a.1', 'd.1'])
    expect(s.rows.map((r) => r.index)).toEqual([0, 3])
  })
  it('accepts a Set; an id not in the run changes nothing; the run is not mutated', () => {
    const before = JSON.stringify(run)
    const s = scoreRun(run, { reported: new Set(['zz.9', 'a.1']) })
    expect(s).toMatchObject({ total: 3, right: 1, wrong: 1, unanswered: 1, flagged: 1, reported: 1 })
    expect(JSON.stringify(run)).toBe(before)
  })
})
