// C26 and C27 (oversight, 2026-12-14): the mechanical part of the clarity rubric (dev/careers/briefs/bank-clarity-rubric.md
// T4 and T5), checked by code before any reviewer. Both WARN: the build shows them, the writer clears or explains each.
// C26: an option with item null that is a course card's name plus a scene qualifier ("Kiln log of the last firing").
// C27: a stem or ask word whose NEAR form (approves / approving, usual / unusual) appears in the key alone.
// Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkQuestion, QUALIFIER_WORDS } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryExample, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const ctx = { ...courseIndex(potteryPackage()), headingsFor: () => POTTERY_HEADINGS }
const ex = (patch = {}) => ({ ...potteryExample(), cardSig: cardSig(POTTERY_CARDS.crazing), ...patch })
const l1 = (patch = {}) => ({ ...potteryLevel1(), cardSig: cardSig(POTTERY_CARDS.crazing), ...patch })
const withOpt = (q, i, patch) => ({ ...q, options: q.options.map((o, k) => (k === i ? { ...o, ...patch } : o)) })
const of = (q, check) => checkQuestion(q, ctx).filter((f) => f.check === check)

describe('C26 a card named with a qualifier but item null (warn)', () => {
  it('the qualifier words are a plain list', () => {
    for (const w of ['on', 'of', 'for', 'at', 'in', 'with', 'after', 'across']) expect(QUALIFIER_WORDS.has(w)).toBe(true)
    expect(QUALIFIER_WORDS.has('shows')).toBe(false)
  })
  it('"Kiln log of the last firing" with item null warns and names the card', () => {
    const r = of(withOpt(ex(), 3, { t: 'Kiln log of the last firing', item: null }), 'C26')
    expect(r).toHaveLength(1)
    expect(r[0]).toMatchObject({ level: 'warn', id: 'i9-2-4be07a13.7' })
    expect(r[0].msg).toMatch(/i9-2-5a6b7c8d/)
    expect(r[0].msg).toMatch(/Kiln log of the last firing/)
  })
  it('a leading article and a plural still count', () => {
    expect(of(withOpt(ex(), 3, { t: 'The kiln logs for the spring firings', item: null }), 'C26')).toHaveLength(1)
    expect(of(withOpt(ex(), 3, { t: 'A kiln log at the studio', item: null }), 'C26')).toHaveLength(1)
  })
  it('one-word card names never count (they are ordinary words too, as for C16)', () => {
    expect(of(withOpt(ex(), 3, { t: 'Crawling on the base', item: null }), 'C26')).toEqual([])
  })
  it('no warning: the item is set, the name is not followed by a qualifier, or it names no card', () => {
    expect(of(withOpt(ex(), 3, { t: 'Kiln log of the last firing', item: POTTERY_CARDS.kiln.id }), 'C26')).toEqual([])
    expect(of(withOpt(ex(), 3, { t: 'The kiln log shows a fast cool', item: null }), 'C26')).toEqual([])
    expect(of(withOpt(ex(), 3, { t: 'Pinholing on the rim', item: null }), 'C26')).toEqual([])
    expect(of(ex(), 'C26')).toEqual([])
    expect(of(l1(), 'C26')).toEqual([])
  })
  it('the bare card name with item null is C16, never also C26', () => {
    const q = withOpt(ex(), 3, { t: 'Kiln log', item: null })
    expect(of(q, 'C16').length).toBeGreaterThan(0)
    expect(of(q, 'C26')).toEqual([])
  })
})

describe('C27 a near form of a stem word in the key alone (warn)', () => {
  const stem = 'A potter approves each batch before it is sold. Several mugs show a network of fine cracks across the shiny coating, while the fired clay under it is sound and nothing has flaked away.'
  it('"approves" in the stem, "approving" in the key alone: warns', () => {
    const q = withOpt(ex({ stem }), 2, { t: 'Crazing missed while approving' })
    const r = of(q, 'C27')
    expect(r).toHaveLength(1)
    expect(r[0]).toMatchObject({ level: 'warn', id: 'i9-2-4be07a13.7' })
    expect(r[0].msg).toMatch(/approv/)
  })
  it('a negating prefix is a near form too: "usual" in the stem, "unusual" in the key alone', () => {
    const q = withOpt(ex({ stem: `${stem} The kiln ran its usual schedule.` }), 2, { t: 'Crazing from an unusual cool' })
    expect(of(q, 'C27').map((f) => f.msg).join(' ')).toMatch(/usual/)
  })
  it('no warning when a wrong option carries the same near form', () => {
    let q = withOpt(ex({ stem }), 2, { t: 'Crazing missed while approving' })
    q = withOpt(q, 1, { t: 'Crawling missed while approving' })
    expect(of(q, 'C27')).toEqual([])
  })
  it('no warning for the words of the tested card\'s own name, or for an exact word C10 already reports', () => {
    expect(of(withOpt(ex({ stem: `${stem} The studio calls it crazing.` }), 2, { t: 'Crazing' }), 'C27')).toEqual([])
    const exact = withOpt(ex({ stem }), 2, { t: 'Crazing the potter approves' })
    expect(of(exact, 'C27')).toEqual([])
  })
  it('a near form must keep 4+ letters ("notes" is never "not")', () => {
    const q = withOpt(ex({ stem: `${stem} The potter notes every crack.` }), 2, { t: 'Crazing, not shivering' })
    expect(of(q, 'C27')).toEqual([])
  })
  it('the two base questions stay clean', () => {
    expect(of(ex(), 'C27')).toEqual([])
    expect(of(l1(), 'C27')).toEqual([])
  })
})
