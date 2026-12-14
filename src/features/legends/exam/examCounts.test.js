// How many questions a mock exam takes from each domain and each objective (plan
// docs/plans/2026-11-16-exam-format-questions.md D7.2). Pure; inputs never mutated.
import { describe, it, expect } from 'vitest'
import { largestRemainder, objectiveShares } from './examCounts.js'

// The SY0-701 domain weights as published in CompTIA's exam objectives (checked against the official source, see the
// plan's D7.2 note), in domain order 1 to 5.
const WEIGHTS = [12, 22, 18, 28, 20]

describe('largestRemainder: integer counts in proportion to weights, summing exactly to the total', () => {
  it('the full exam: 90 questions over the published weights give 11, 20, 16, 25, 18', () => {
    expect(largestRemainder(WEIGHTS, 90)).toEqual([11, 20, 16, 25, 18])
    expect(largestRemainder(WEIGHTS, 85)).toEqual([10, 19, 15, 24, 17])
  })
  it('short sets of 20 and 30 sum exactly and stay near the weights', () => {
    for (const n of [20, 30, 45, 1]) {
      const c = largestRemainder(WEIGHTS, n)
      expect(c.reduce((a, b) => a + b, 0)).toBe(n)
      c.forEach((x, i) => expect(Math.abs(x - (WEIGHTS[i] * n) / 100)).toBeLessThan(1))
    }
  })
  it('TIE-BREAK, pinned: larger remainder first; equal remainders go to the larger weight; then the earlier index', () => {
    // equal remainders .5/.5, weights differ: the larger weight wins
    expect(largestRemainder([1, 3], 2)).toEqual([0, 2]) // exact shares .5 and 1.5: remainders equal, weight 3 wins
    // equal remainders and equal weights: the earlier index wins
    expect(largestRemainder([1, 1, 1], 2)).toEqual([1, 1, 0])
    expect(largestRemainder([1, 1, 1, 1], 1)).toEqual([1, 0, 0, 0])
  })
  it('remainders are compared exactly, not as rounded decimals (review 2026-12-14: float error broke the tie-break)', () => {
    // 22 and 4 over 87 (sum 54) both leave 24/54: a true tie, so the larger weight wins
    expect(largestRemainder([22, 4, 23, 5], 87)).toEqual([36, 6, 37, 8])
    // all three leave exactly 2/3: the two spare go to the two largest weights
    expect(largestRemainder([37, 19, 1], 38)).toEqual([25, 13, 0])
  })
  it('a fractional total is rounded down; huge weights never give NaN', () => {
    expect(largestRemainder([1, 1], 2.9)).toEqual([1, 1])
    const huge = largestRemainder([1e308, 1e308], 90)
    expect(huge).toEqual([45, 45])
  })
  it('zero, empty and bad input', () => {
    expect(largestRemainder(WEIGHTS, 0)).toEqual([0, 0, 0, 0, 0])
    expect(largestRemainder([], 10)).toEqual([])
    expect(largestRemainder([0, 0], 4)).toEqual([0, 0]) // no weight: nothing can be given out
    expect(largestRemainder([2, -1, 'x', 2], 4)).toEqual([2, 0, 0, 2]) // negatives and non-numbers weigh 0
  })
  it('never mutates its input', () => {
    const w = [...WEIGHTS]
    largestRemainder(w, 90)
    expect(w).toEqual(WEIGHTS)
  })
})

describe('objectiveShares: a domain\'s questions over its objectives by card count, one question per card', () => {
  it('every objective at least 1 when the count allows, the rest by card count, never above an objective\'s cards', () => {
    const s = objectiveShares([40, 10, 5, 1], 20)
    expect(s.reduce((a, b) => a + b, 0)).toBe(20)
    expect(s.every((x) => x >= 1)).toBe(true)
    expect(s[3]).toBe(1)
    expect(s[0]).toBeGreaterThan(s[1])
    expect(s[1]).toBeGreaterThanOrEqual(s[2])
  })
  it('a share is capped at the objective\'s cards; what it cannot take goes to the others', () => {
    expect(objectiveShares([2, 100], 10)).toEqual([1, 9]) // by card count, at least 1
    expect(objectiveShares([2, 100], 101)).toEqual([2, 99]) // the cap binds: 2 cards, 2 questions
    expect(objectiveShares([1, 1, 50], 6)).toEqual([1, 1, 4])
  })
  it('fewer questions than objectives: the objectives with the most cards get one each (ties: the earlier)', () => {
    expect(objectiveShares([3, 9, 9, 1], 2)).toEqual([0, 1, 1, 0])
    expect(objectiveShares([5, 5, 5], 1)).toEqual([1, 0, 0])
  })
  it('fewer cards than questions: every card is used once and the total is short (never a card twice)', () => {
    expect(objectiveShares([2, 3], 10)).toEqual([2, 3])
  })
  it('fractional card counts and a fractional n are rounded down: shares are whole questions, never more than n', () => {
    expect(objectiveShares([1.5, 3], 4)).toEqual([1, 3])
    expect(objectiveShares([5, 5, 5], 2.5)).toEqual([1, 1, 0])
    expect(objectiveShares([5], 0.5)).toEqual([0])
  })
  it('objectives with no cards get none', () => {
    expect(objectiveShares([0, 4, 0, 4], 4)).toEqual([0, 2, 0, 2])
    expect(objectiveShares([], 5)).toEqual([])
  })
  it('never mutates its input', () => {
    const c = [40, 10, 5, 1]
    objectiveShares(c, 20)
    expect(c).toEqual([40, 10, 5, 1])
  })
})
