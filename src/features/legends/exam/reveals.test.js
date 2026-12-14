// No question may show, before it is answered, the right answer of another question in the same set (plan
// docs/plans/2026-11-16-exam-format-questions.md D4.3 (a), used by fights and by the mock exam, D7.2).
// Invented pottery questions; not a course fact.
import { describe, it, expect } from 'vitest'
import { keyTexts, revealsAnother, dropRevealing } from './reveals.js'

const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
const Q = (id, over = {}) => ({ id, stem: 'A potter checks a fired bowl.', bullets: [], ask: 'Which fault is this?',
  options: [opt('Crazing', true), opt('Pinholing'), opt('Dunting'), opt('Bloating')], ...over })

describe('keyTexts', () => {
  it('the folded text of each right option with 4 or more letters', () => {
    expect(keyTexts(Q('a'))).toEqual(['crazing'])
    expect(keyTexts(Q('a', { options: [opt('Kiln Log', true), opt('Cone', true), opt('Wedging'), opt('Slip')] })))
      .toEqual(['kiln log', 'cone']) // select-N: every right option; "cone" has 4 letters
  })
  it('a key under 4 letters is no key (too common to judge); select-N has several', () => {
    const q = Q('a', { options: [opt('Raku', true), opt('Pit', true), opt('Slip'), opt('Wedging')] })
    expect(keyTexts(q)).toEqual(['raku'])
  })
})

describe('keys and shapes found in review (2026-12-14)', () => {
  it('a short ALL-CAPS single-word answer is a key (a stem naming it gives it away); a plain word like IT is not', () => {
    const kq = (t) => Q('k', { options: [opt(t, true), opt('Slip'), opt('Wedging'), opt('Grog')] })
    expect(keyTexts(kq('COE'))).toEqual(['coe'])
    expect(keyTexts(kq('A2-B'))).toEqual(['a2 b'])
    expect(keyTexts(kq('IT'))).toEqual([])
    expect(keyTexts(kq('Cone 6'))).toEqual(['cone 6']) // letters and digits count toward 4
    expect(revealsAnother(Q('a', { stem: 'The COE of the glaze was too high.' }), kq('COE'))).toBe(true)
  })
  it('an own option equal to the key after a leading article is still allowed', () => {
    const b = Q('b', { options: [opt('Kiln log', true), opt('Slip'), opt('Wedging'), opt('Grog')] })
    expect(revealsAnother(Q('a', { options: [opt('The kiln log', false), opt('Crazing', true), opt('Slip'), opt('Grog')] }), b)).toBe(false)
  })
  it('malformed fields never crash; a string bullets field is read as one bullet', () => {
    const b = Q('b')
    expect(() => revealsAnother(Q('a', { bullets: 5, artifact: { lines: 7 }, options: { x: 1 } }), b)).not.toThrow()
    expect(revealsAnother(Q('a', { bullets: 'it shows crazing' }), b)).toBe(true)
    expect(() => dropRevealing({})).not.toThrow()
    expect(dropRevealing({})).toEqual({ kept: [], dropped: [] })
  })
})

describe('revealsAnother(a, b): what a shows before an answer contains b\'s key as a whole phrase', () => {
  const b = Q('b')
  it('in the stem, a bullet, the ask, an artifact line, or inside a longer option text: reveals', () => {
    expect(revealsAnother(Q('a', { stem: 'The bowl shows CRAZING on its rim.' }), b)).toBe(true)
    expect(revealsAnother(Q('a', { bullets: ['Fine crazing, no flakes'] }), b)).toBe(true)
    expect(revealsAnother(Q('a', { ask: 'What causes crazing?' }), b)).toBe(true)
    expect(revealsAnother(Q('a', { artifact: { type: 'log', lines: ['batch 7: crazing seen'] } }), b)).toBe(true)
    expect(revealsAnother(Q('a', { options: [opt('Crazing from cooling too fast', true), opt('Dunting'), opt('Slip'), opt('Wedging')] }), b)).toBe(true)
  })
  it('as one of a\'s own options, exactly: allowed (the option list is not a hint)', () => {
    expect(revealsAnother(Q('a', { options: [opt('Shivering', true), opt('Crazing'), opt('Dunting'), opt('Slip')] }), b)).toBe(false)
  })
  it('whole phrase only, folded: a longer word containing the key is no reveal', () => {
    expect(revealsAnother(Q('a', { stem: 'Anti-crazings glaze test.' }), b)).toBe(false)
    expect(revealsAnother(Q('a', { stem: 'Crazing-free glaze.' }), b)).toBe(true) // folded "crazing free": whole word
  })
  it('a question never reveals itself, and explanations (why lines) are not on screen before the answer', () => {
    expect(revealsAnother(b, b)).toBe(false)
    expect(revealsAnother(Q('a', { options: [opt('Shivering', true, ), { t: 'Dunting', ok: false, why: 'Crazing is a network of fine cracks.' }, opt('Slip'), opt('Wedging')] }), b)).toBe(false)
  })
})

describe('dropRevealing(questions): keep order; a question clashing with one already kept (either way) is dropped', () => {
  it('the LATER question of a clashing pair is the one dropped', () => {
    const first = Q('first')
    const later = Q('later', { stem: 'Crazing shows on a mug.', options: [opt('Shivering', true), opt('Dunting'), opt('Slip'), opt('Wedging')] })
    const other = Q('other', { options: [opt('Bloating', true), opt('Dunting'), opt('Slip'), opt('Wedging')] })
    const r = dropRevealing([first, later, other])
    expect(r.kept.map((q) => q.id)).toEqual(['first', 'other'])
    expect(r.dropped.map((q) => q.id)).toEqual(['later'])
    // the other direction: a later question whose KEY an earlier one already showed is dropped too
    const shows = Q('shows', { stem: 'Bloating was ruled out.', options: [opt('Shivering', true), opt('Dunting'), opt('Slip'), opt('Wedging')] })
    expect(dropRevealing([shows, other]).dropped.map((q) => q.id)).toEqual(['other'])
  })
  it('a dropped question does not cause further drops; input is never mutated', () => {
    const qs = [Q('x'), Q('y', { stem: 'Crazing again.' , options: [opt('Bloating', true), opt('Dunting'), opt('Slip'), opt('Wedging')] }),
      Q('z', { stem: 'It bloated: bloating.', options: [opt('Shivering', true), opt('Dunting'), opt('Slip'), opt('Wedging')] })]
    const copy = structuredClone(qs)
    // y clashes with x and is dropped; z mentions y's key, but y is gone, so z stays
    expect(dropRevealing(qs).kept.map((q) => q.id)).toEqual(['x', 'z'])
    expect(qs).toEqual(copy)
  })
  it('bad entries are skipped safely', () => {
    expect(dropRevealing([null, Q('a'), { id: 'n' }]).kept.map((q) => q?.id)).toEqual(['a', 'n'])
  })
})
