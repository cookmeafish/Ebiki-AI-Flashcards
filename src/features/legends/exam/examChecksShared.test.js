// C22 for a card that SHARES an earlier objective's card (bank/shared.json; plan docs/plans/2026-12-14-bank-shared-
// cards.md): its own slots carry only decisions the earlier bank does not ask, and the earlier card's questions count
// toward it. Own questions >= SHARED_OWN_MIN (1, oversight 2026-12-14), own + shared >= 10, the level 1 mix counted over both; a target must
// be a card with questions in an EARLIER objective; a card may not be in both shared.json and short.json.
// Pottery fixtures only: Shivering is moved to an invented earlier objective 9.1 to act as the shared card.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkSet, objBefore, SHARED_OWN_MIN } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const base = courseIndex(potteryPackage())
const items = new Map(base.items)
items.set(POTTERY_CARDS.shivering.id, { ...items.get(POTTERY_CARDS.shivering.id), section: '9.1' })
const ctx = { ...base, items, headingsFor: () => POTTERY_HEADINGS }

const OWN = POTTERY_CARDS.crazing.id // in 9.2
const EARLY = POTTERY_CARDS.shivering.id // moved to 9.1
const SAME = POTTERY_CARDS.crawling.id // also 9.2
const letters = 'abcdefghijklmnopqrstuvwxyz'
const kinds = ['definition', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario']
// n questions on card `item` in objective `obj`; `defs`/`scens` = how many level 1 definitions / scenarios first.
function cardQs(item, obj, n, { defs = 1, scens = 1, tag = 'q' } = {}) {
  const plan = [...Array(defs).fill(['definition', 1]), ...Array(scens).fill(['scenario', 1])]
  return Array.from({ length: n }, (_, i) => {
    const [kind, level] = plan[i] || [kinds[i] || 'scenario', 2]
    return {
      ...potteryLevel1(), item, obj, cardSig: cardSig(items.get(item)), id: `${item}.${i}`, slot: i, kind, level,
      stem: `${tag} ${letters[i]} kiln batch ${letters[i].repeat(i + 1)} notes for ${item}.`,
      ask: `${tag} ${letters[i]}: which of the following fits ${letters[i].repeat(i + 2)}?`,
    }
  })
}
const c22 = (qs, opts) => checkSet(qs, ctx, opts).filter((f) => f.check === 'C22' && f.id === OWN).map((f) => f.msg)
const shared = { [OWN]: [EARLY] }

describe('objBefore', () => {
  it('compares objective ids by number', () => {
    expect(objBefore('1.4', '3.3')).toBe(true)
    expect(objBefore('3.3', '1.4')).toBe(false)
    expect(objBefore('3.3', '3.3')).toBe(false)
    expect(objBefore('2.9', '2.10')).toBe(true)
    expect(objBefore('x', '3.3')).toBe(false)
  })
  it('SHARED_OWN_MIN is 1', () => expect(SHARED_OWN_MIN).toBe(1))
})

describe('C22 for a shared card', () => {
  it('2 own + 8 shared with the mix met passes', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { defs: 1, scens: 1, tag: 'early' })]
    expect(c22(qs, { shared })).toEqual([])
  })
  it('1 own + 9 shared passes (the own floor is 1)', () => {
    const qs = [...cardQs(OWN, '9.2', 1, { defs: 1, scens: 0 }), ...cardQs(EARLY, '9.1', 9, { defs: 1, scens: 2, tag: 'early' })]
    expect(c22(qs, { shared })).toEqual([])
  })
  it('0 own + 10 shared still fails: the card has no questions of its own', () => {
    const qs = [...cardQs(EARLY, '9.1', 10, { defs: 2, scens: 2, tag: 'early' }), ...cardQs(SAME, '9.2', 10, { defs: 2, scens: 2, tag: 'same' })]
    expect(checkSet(qs, ctx, { shared }).some((f) => f.check === 'C22' && f.id === OWN)).toBe(true)
  })
  it('2 own + 3 shared fails on the total', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 3, { tag: 'early' })]
    const m = c22(qs, { shared })
    expect(m).toHaveLength(1)
    expect(m[0]).toMatch(/2 own \+ 3 shared questions, 10 needed/)
  })
  it('the level 1 mix counts the shared questions (1+1 own, 1+1 shared passes; 1+1 own, 0+0 shared fails)', () => {
    expect(c22([...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { tag: 'early' })], { shared })).toEqual([])
    const m = c22([...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { defs: 0, scens: 0, tag: 'early' })], { shared })
    expect(m).toHaveLength(1)
    expect(m[0]).toMatch(/needs at least 2 definition and 2 scenario questions at level 1 counting shared \(has 1 and 1\)/)
  })
  it('a target in the same objective fails, and its questions do not count', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(SAME, '9.2', 8, { tag: 'same' })]
    const m = c22(qs, { shared: { [OWN]: [SAME] } })
    expect(m.some((x) => /shares i9-2-17f3a6b0, which is not a card with questions in an earlier objective/.test(x))).toBe(true)
    expect(m.some((x) => /2 own \+ 0 shared questions, 10 needed/.test(x))).toBe(true)
  })
  it('a target in a later objective fails', () => {
    const later = new Map(items)
    later.set(EARLY, { ...later.get(EARLY), section: '9.3' })
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.3', 8, { tag: 'later' })]
    const m = checkSet(qs, { ...ctx, items: later }, { shared }).filter((f) => f.check === 'C22' && f.id === OWN).map((f) => f.msg)
    expect(m.some((x) => /shares i9-2-90c1d2e4, which is not/.test(x))).toBe(true)
  })
  it('an unknown target, or the card itself, fails', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { tag: 'early' })]
    expect(c22(qs, { shared: { [OWN]: ['i9-1-ffffffff'] } }).some((x) => /shares i9-1-ffffffff, which is not/.test(x))).toBe(true)
    expect(c22(qs, { shared: { [OWN]: [OWN] } }).some((x) => /shares i9-2-4be07a13, which is not/.test(x))).toBe(true)
  })
  it('a card in both shared.json and short.json fails', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { tag: 'early' })]
    const m = c22(qs, { shared, shortOk: (cid) => (cid === OWN ? 'Its decisions are asked by the 9.1 bank: all of them.' : false) })
    expect(m).toEqual([`card ${OWN}: listed in both shared.json and short.json`])
  })
  it('a card NOT listed in shared.json with 2 questions still fails as before', () => {
    const qs = [...cardQs(OWN, '9.2', 2), ...cardQs(EARLY, '9.1', 8, { tag: 'early' })]
    expect(c22(qs, {}).some((x) => /2 questions, 10 needed/.test(x))).toBe(true)
    expect(c22(qs, { shared: { [SAME]: [EARLY] } }).some((x) => /2 questions, 10 needed/.test(x))).toBe(true)
  })
  it('a shared card still may not pass 10 own questions', () => {
    const qs = [...cardQs(OWN, '9.2', 11), ...cardQs(EARLY, '9.1', 2, { tag: 'early' })]
    expect(c22(qs, { shared }).some((x) => /11 questions, at most 10/.test(x))).toBe(true)
  })
})
