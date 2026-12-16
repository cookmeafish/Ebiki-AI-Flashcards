// C22 level 1 mix exception for ONE named limit (oversight, 2026-12-14): a short card whose bank/short.json reason
// says "a second level 1 scenario repeats ..." needs only 1 level 1 scenario. Its level 1 definitions stay at 2 and
// its floor stays at 6; without the phrase the same card fails as before. Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkSet, ONE_L1_SCENARIO_RE } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const base = courseIndex(potteryPackage())
const ctx = { ...base, headingsFor: () => POTTERY_HEADINGS }
const CARD = POTTERY_CARDS.crazing.id
const letters = 'abcdefghij'
// n questions: `defs` level 1 definitions, then `scens` level 1 scenarios, the rest level 2 scenarios.
function cardQs(n, { defs = 2, scens = 1 } = {}) {
  const plan = [...Array(defs).fill(['definition', 1]), ...Array(scens).fill(['scenario', 1])]
  return Array.from({ length: n }, (_, i) => {
    const [kind, level] = plan[i] || ['scenario', 2]
    return {
      ...potteryLevel1(), item: CARD, obj: '9.2', cardSig: cardSig(base.items.get(CARD)), id: `${CARD}.${i}`, slot: i, kind, level,
      stem: `Studio ${letters[i]} batch ${letters[i].repeat(i + 1)} notes.`, ask: `Which of the following fits ${letters[i].repeat(i + 2)}?`,
    }
  })
}
const REASON = 'A second level 1 scenario repeats the decision of question 2, so one level 1 scenario remains.'
const OTHER = 'Its other decisions are asked by question 2 and question 6, so seven questions remain.'
const c22 = (qs, reason) => checkSet(qs, ctx, { shortOk: (cid) => (cid === CARD ? reason : false) }).filter((f) => f.check === 'C22' && f.id === CARD).map((f) => f.msg)

describe('C22 one level 1 scenario, only with its reason', () => {
  it('the phrase is recognized in any case', () => {
    expect(ONE_L1_SCENARIO_RE.test(REASON)).toBe(true)
    expect(ONE_L1_SCENARIO_RE.test(REASON.toLowerCase())).toBe(true)
    expect(ONE_L1_SCENARIO_RE.test(OTHER)).toBe(false)
  })
  it('the resists-a-fair-frame reason counts only with its failed frames and logs named', () => {
    const RESISTS = 'The glaze-fit decision resists a fair level-1 frame; 3 frames failed (logs r2-r4).'
    expect(ONE_L1_SCENARIO_RE.test(RESISTS)).toBe(true)
    expect(c22(cardQs(7), RESISTS)).toEqual([])
    expect(ONE_L1_SCENARIO_RE.test('The glaze-fit decision resists a fair level-1 frame.')).toBe(false)
  })
  it('7 questions with 2 level 1 definitions and 1 level 1 scenario pass with the reason', () => {
    expect(c22(cardQs(7), REASON)).toEqual([])
  })
  it('the same card with another reason fails the mix', () => {
    const m = c22(cardQs(7), OTHER)
    expect(m).toHaveLength(1)
    expect(m[0]).toMatch(/needs at least 2 definition and 2 scenario questions at level 1 \(has 2 and 1\)/)
  })
  it('the phrase never lowers the definitions', () => {
    const m = c22(cardQs(7, { defs: 1, scens: 1 }), REASON)
    expect(m).toHaveLength(1)
    expect(m[0]).toMatch(/needs at least 2 definition and 1 scenario questions at level 1 \(has 1 and 1\)/)
  })
  it('the phrase never lowers the floor of 6', () => {
    const m = c22(cardQs(5), REASON)
    expect(m).toHaveLength(1)
    expect(m[0]).toMatch(/5 questions, 6 needed/)
  })
  it('0 level 1 scenarios still fail with the phrase', () => {
    expect(c22(cardQs(7, { defs: 2, scens: 0 }), REASON).some((x) => /has 2 and 0/.test(x))).toBe(true)
  })
})
