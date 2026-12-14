// C16 lesson order across objectives (oversight, 2026-12-14, rubric T4): a level 1 wrong option may name a card taught
// in an earlier lesson of the same objective (as before) OR any card of an EARLIER objective, with its id. A card of
// the same objective's later lesson, or of a later objective, still fails. Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkQuestion } from './examChecks.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const base = courseIndex(potteryPackage())
const withSection = (id, section) => {
  const items = new Map(base.items)
  items.set(id, { ...items.get(id), section })
  return { ...base, items, headingsFor: () => POTTERY_HEADINGS }
}
const c16 = (ctx) => checkQuestion(potteryLevel1(), ctx).filter((f) => f.check === 'C16' && /Shivering/.test(f.msg))

describe('C16: a level 1 decoy from an earlier objective', () => {
  it('Shivering moved to an earlier objective (9.1) passes', () => {
    expect(c16(withSection(POTTERY_CARDS.shivering.id, '9.1'))).toEqual([])
  })
  it('Shivering moved to a later objective (9.3) fails, naming the rule', () => {
    const f = c16(withSection(POTTERY_CARDS.shivering.id, '9.3'))
    expect(f).toHaveLength(1)
    expect(f[0].msg).toMatch(/not taught by this or an earlier lesson of 9\.2, nor in an earlier objective/)
  })
  it('in the same objective the lesson order still decides (Shivering shares Crazing\'s lesson: passes)', () => {
    expect(c16({ ...base, headingsFor: () => POTTERY_HEADINGS })).toEqual([])
  })
})
