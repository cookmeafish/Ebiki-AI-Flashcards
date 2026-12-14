// C30 (WARN, oversight 2026-12-14): a decoy outside the ask's scope (clarity rubric T7). When the ask names one scope
// of a family of sibling scopes ("the people part" of capacity planning), a wrong option that names only a SIBLING
// scope (servers, power) is ruled out by the ask's own wording, so a reader drops it without knowing the card.
// A family is a list of groups, each group a list of words. A word "is in" a text when it equals one of the text's
// folded words after the usual singular rule (a 4+ letter word ending in one "s" loses it). For one family: the ask
// must hold words of exactly ONE group (none or two: no check); every WRONG option that holds a word of another group
// of that family and no word of the ask's group warns, naming the option and the ask's scope word. The key is never
// checked. Families come from ctx.scopeFamilies, else the exported SCOPE_FAMILIES. Only single-answer questions.
// Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkQuestion, SCOPE_FAMILIES } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryExample, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const FAMILIES = [[['glaze', 'coating'], ['kiln', 'firing'], ['clay', 'body']]]
const ctx = { ...courseIndex(potteryPackage()), headingsFor: () => POTTERY_HEADINGS, scopeFamilies: FAMILIES }
// potteryExample's answer is option index 2.
const ex = (ask, texts) => {
  const q = { ...potteryExample(), cardSig: cardSig(POTTERY_CARDS.crazing), ask }
  return { ...q, options: q.options.map((o, k) => ({ ...o, t: texts[k] ?? o.t, item: null })) }
}
const c30 = (q, c = ctx) => checkQuestion(q, c).filter((f) => f.check === 'C30')

describe('C30 a decoy from a sibling scope (warn)', () => {
  it('a glaze-scoped ask with a kiln decoy warns once, naming the option and the scope word', () => {
    const r = c30(ex('Which glaze change would stop the crazing?', ['A thicker glaze coat', 'A hotter kiln schedule', 'A glaze that shrinks less', 'A glossier glaze']))
    expect(r).toHaveLength(1)
    expect(r[0]).toMatchObject({ level: 'warn', id: potteryExample().id })
    expect(r[0].msg).toMatch(/A hotter kiln schedule/)
    expect(r[0].msg).toMatch(/glaze/)
  })
  it('a plural sibling word still counts (kilns)', () => {
    expect(c30(ex('Which glaze change would stop the crazing?', ['A thicker glaze coat', 'Two kilns in turn', 'A glaze that shrinks less', 'A glossier glaze']))).toHaveLength(1)
  })
  it('an in-scope decoy does NOT warn', () => {
    expect(c30(ex('Which glaze change would stop the crazing?', ['A thicker glaze coat', 'A matte glaze', 'A glaze that shrinks less', 'A glossier glaze']))).toEqual([])
  })
  it('a decoy naming both the ask\'s scope and a sibling does NOT warn', () => {
    expect(c30(ex('Which glaze change would stop the crazing?', ['A thicker glaze coat', 'A glaze fired in a cooler kiln', 'A glaze that shrinks less', 'A glossier glaze']))).toEqual([])
  })
  it('an ask with no scope word, or words of two groups, is not checked', () => {
    expect(c30(ex('Which change would stop the crazing?', ['A thicker glaze coat', 'A hotter kiln schedule', 'A glaze that shrinks less', 'A glossier glaze']))).toEqual([])
    expect(c30(ex('Which glaze or kiln change would stop the crazing?', ['A thicker glaze coat', 'A denser clay body', 'A glaze that shrinks less', 'A glossier glaze']))).toEqual([])
  })
  it('the key is never checked', () => {
    expect(c30(ex('Which glaze change would stop the crazing?', ['A thicker glaze coat', 'A matte glaze', 'A slower kiln cool', 'A glossier glaze']))).toEqual([])
  })
  it('without ctx.scopeFamilies the exported defaults are used, with people and technology in different groups', () => {
    const fam = SCOPE_FAMILIES.find((f) => f.some((g) => g.includes('people')) && f.some((g) => g.includes('technology')))
    expect(fam).toBeTruthy()
    expect(fam.findIndex((g) => g.includes('people'))).not.toBe(fam.findIndex((g) => g.includes('technology')))
    const { scopeFamilies, ...plain } = ctx
    const r = c30(ex('Which people measure fits the surge?', ['Cross-training two more staff', 'Ten more servers', 'A surge staffing roster', 'A named backup for the manager']), plain)
    expect(r).toHaveLength(1)
    expect(r[0].msg).toMatch(/Ten more servers/)
  })
})
