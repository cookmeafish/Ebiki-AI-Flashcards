// C29 (WARN, oversight 2026-12-14): the odd-one-out opening (clarity rubric T5). Every wrong option of a single-answer
// question opens the same way and the answer does not, so a reader can pick it without knowing the card. A writer
// clears it before any reviewer sees the question, as with C26/C27.
// optionOpening(t): the option's folded words with a leading a/an/the dropped and each word singular (a 4+ letter
// word ending in one "s" loses it); the opening is the FIRST word, or the first TWO when the first is a pronoun or a
// small linking word (it, its, they, their, this, these, that, those, to, by, only, each, every, no), so "It needs
// power" and "It costs less" differ. C29 runs only when pick is 1 and there are at least 3 wrong options; it warns
// when every wrong option has one non-empty opening and the answer's opening differs. All options sharing one opening
// never warns. Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkQuestion, optionOpening } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryExample, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const ctx = { ...courseIndex(potteryPackage()), headingsFor: () => POTTERY_HEADINGS }
const ex = (texts, patch = {}) => {
  const q = { ...potteryExample(), cardSig: cardSig(POTTERY_CARDS.crazing), ...patch }
  return { ...q, options: q.options.map((o, k) => ({ ...o, t: texts[k] ?? o.t, item: null })) }
}
// potteryExample's answer is option index 2.
const c29 = (q) => checkQuestion(q, ctx).filter((f) => f.check === 'C29')

describe('optionOpening', () => {
  it('first word, leading article dropped, singular', () => {
    expect(optionOpening('The kiln log of the firing')).toBe('kiln')
    expect(optionOpening('Kilns that cool fast')).toBe('kiln')
    expect(optionOpening('A kiln')).toBe('kiln')
  })
  it('two words after a pronoun or small linking word', () => {
    expect(optionOpening('It needs a power feed')).toBe(optionOpening('it needs staff on site'))
    expect(optionOpening('It needs a power feed')).not.toBe(optionOpening('It costs less to keep'))
    expect(optionOpening('To cool the kiln slowly')).not.toBe(optionOpening('To fire the kiln twice'))
  })
  it('an empty text has an empty opening', () => {
    expect(optionOpening('')).toBe('')
  })
})

describe('C29 the answer alone has another opening (warn)', () => {
  it('three wrong options open "It needs", the answer "It costs": warns once on the question', () => {
    const r = c29(ex(['It needs a second kiln', 'It needs a slower cool', 'It costs one extra firing', 'It needs a thicker glaze']))
    expect(r).toHaveLength(1)
    expect(r[0]).toMatchObject({ level: 'warn', id: potteryExample().id })
    expect(r[0].msg).toMatch(/It costs one extra firing/)
  })
  it('a shared first word with an article and a plural still counts', () => {
    expect(c29(ex(['The kiln ran too hot', 'Kilns cooled unevenly', 'Glaze shrank more than the clay', 'A kiln shelf was damp']))).toHaveLength(1)
  })
  it('the same opening on all four options does NOT warn', () => {
    expect(c29(ex(['It needs a second kiln', 'It needs a slower cool', 'It needs a glaze that fits the clay', 'It needs a thicker glaze']))).toEqual([])
  })
  it('wrong options with mixed openings do NOT warn', () => {
    expect(c29(ex(['The kiln ran too hot', 'Dust on the base', 'Glaze shrank more than the clay', 'A kiln shelf was damp']))).toEqual([])
  })
  it('the answer sharing the wrong options\' opening does NOT warn', () => {
    expect(c29(ex(['Glaze too thin', 'Glaze too wet', 'Glaze shrank more than the clay', 'Glaze fired too fast']))).toEqual([])
  })
  it('a select-two question is not checked', () => {
    const q = ex(['It needs a second kiln', 'It needs a slower cool', 'It costs one extra firing', 'It needs a thicker glaze'], { pick: 2 })
    const two = { ...q, options: [...q.options.map((o, k) => ({ ...o, ok: k === 2 || k === 3 })), { ...q.options[0], t: 'It costs a new shelf', ok: false }] }
    expect(c29(two)).toEqual([])
  })
})
