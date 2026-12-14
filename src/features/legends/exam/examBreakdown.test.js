import { describe, it, expect } from 'vitest'
import { objectiveBreakdown, TOO_FEW } from './examBreakdown.js'

// Invented package: two domains with objective sections; ids are strings.
const pkg = { areas: [
  { id: 'd1', number: '1.0', title: 'First', sections: [{ id: '1.1', title: 'One one', short: 'Short 1.1' }, { id: '1.2', title: 'One two' }] },
  { id: 'd2', number: '2.0', title: 'Second', sections: [{ id: '2.1', title: 'Two one' }, { id: '2.10', title: 'Two ten' }, { id: '2.2', title: 'Two two' }] },
] }

describe('objectiveBreakdown', () => {
  it('TOO_FEW is 3', () => { expect(TOO_FEW).toBe(3) })
  it('groups asked objectives under their domain, numeric order, with title and short name', () => {
    const byObj = { '2.10': { asked: 4, right: 1 }, '1.2': { asked: 3, right: 3 }, '2.2': { asked: 5, right: 4 }, '2.1': { asked: 1, right: 0 } }
    expect(objectiveBreakdown(byObj, pkg)).toEqual({
      1: [{ id: '1.2', title: 'One two', short: 'One two', asked: 3, right: 3, pct: 100, tooFew: false }],
      2: [
        { id: '2.1', title: 'Two one', short: 'Two one', asked: 1, right: 0, pct: null, tooFew: true },
        { id: '2.2', title: 'Two two', short: 'Two two', asked: 5, right: 4, pct: 80, tooFew: false },
        { id: '2.10', title: 'Two ten', short: 'Two ten', asked: 4, right: 1, pct: 25, tooFew: false },
      ],
    })
  })
  it('uses the short name when there is one, rounds the percentage, skips objectives never asked', () => {
    const out = objectiveBreakdown({ '1.1': { asked: 3, right: 2 }, '1.2': { asked: 0, right: 0 } }, pkg)
    expect(out).toEqual({ 1: [{ id: '1.1', title: 'One one', short: 'Short 1.1', asked: 3, right: 2, pct: 67, tooFew: false }] })
  })
  it('an objective the package does not name keeps its id as the title; junk entries are ignored', () => {
    const out = objectiveBreakdown({ '3.4': { asked: 6, right: 3 }, bad: null, '1.1': { asked: 'x', right: 1 } }, pkg)
    expect(out).toEqual({ 3: [{ id: '3.4', title: '3.4', short: '3.4', asked: 6, right: 3, pct: 50, tooFew: false }] })
  })
  it('empty or missing input → {}; inputs are not mutated', () => {
    expect(objectiveBreakdown(null, pkg)).toEqual({})
    expect(objectiveBreakdown({}, null)).toEqual({})
    const byObj = { '1.1': { asked: 3, right: 1 } }
    const before = JSON.stringify([byObj, pkg])
    objectiveBreakdown(byObj, pkg)
    expect(JSON.stringify([byObj, pkg])).toBe(before)
  })
})
