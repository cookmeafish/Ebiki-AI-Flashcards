// C28 (WARN): two questions of ONE card with the same answer (any key, select-N keys included) and an overlapping
// deciding detail may ask one decision twice (rubric T8); a reader judges each flagged pair. Same answer = one key's
// words hold the other's, or they share half their words. Overlapping detail = either is empty, or they share a word
// of 4+ letters. The exact copy (same key AND same detail) stays C13's fail, never also C28.
// Pottery fixtures only, shaped like three real repeats: a single key asked twice with one fact; a select-two whose
// key is a single-answer key; and a same-key pair whose details differ, which must NOT warn.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkSet, sameKeyText, detailsOverlap } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const base = courseIndex(potteryPackage())
const ctx = { ...base, headingsFor: () => POTTERY_HEADINGS }
const CARD = POTTERY_CARDS.crazing.id
const opt = (t, ok = false) => ({ ...potteryLevel1().options[0], t, ok, item: ok ? CARD : null })
function q(i, keys, detail, { pick = keys.length } = {}) {
  const wrong = ['A rough foot ring', 'A warped rim', 'A pinhole in the base', 'A dull patch on the side']
  return {
    ...potteryLevel1(), item: CARD, obj: '9.2', cardSig: cardSig(base.items.get(CARD)), id: `${CARD}.${i}`, slot: i,
    kind: 'scenario', level: 2, pick, detail,
    stem: `Batch ${'abcdefghij'[i]} from studio ${i} shows ${['mugs', 'bowls', 'tiles', 'vases', 'jugs', 'plates'][i]} after firing.`,
    ask: `Which of the following explains batch ${'abcdefghij'[i]}?`,
    options: [...keys.map((k) => opt(k, true)), ...wrong.slice(0, (pick > 1 ? 5 : 4) - keys.length).map((w) => opt(w))],
  }
}
const c28 = (qs) => checkSet(qs, ctx, { allowShort: true }).filter((f) => f.check === 'C28')

describe('C28 helpers', () => {
  it('sameKeyText: contained or half shared', () => {
    expect(sameKeyText('The coating shrank more than the clay', 'Coating shrank more than clay')).toBe(true)
    expect(sameKeyText('Coating shrank more', 'The coating shrank more than the clay did')).toBe(true)
    expect(sameKeyText('The coating shrank more than the clay', 'Dust on the base before glazing')).toBe(false)
    expect(sameKeyText('', 'Anything')).toBe(false)
  })
  it('detailsOverlap: an empty detail overlaps; otherwise a shared 4+ letter word', () => {
    expect(detailsOverlap('', 'fine cracks across the glaze')).toBe(true)
    expect(detailsOverlap('fine cracks across the glaze', 'cracks appear a week later')).toBe(true)
    expect(detailsOverlap('fine cracks across the glaze', 'the kiln cooled in an hour')).toBe(false)
  })
})

describe('C28 same answer on one card', () => {
  it('a single key asked twice with an overlapping detail warns on the later question', () => {
    const f = c28([q(2, ['The coating shrank more than the clay']), q(6, ['Coating shrank more than clay'], 'fine cracks only, nothing flaked')])
    expect(f).toHaveLength(1)
    expect(f[0].level).toBe('warn')
    expect(f[0].id).toBe(`${CARD}.6`)
    expect(f[0].msg).toMatch(new RegExp(`same answer as ${CARD}\\.2`))
  })
  it('a select-two whose key is another question\'s single key warns', () => {
    const one = q(1, ['The coating shrank more than the clay'], 'cracks across the surface of the mug')
    const two = q(9, ['The coating shrank more than the clay', 'The kiln log shows a fast cool'], 'cracks across the bowl surface')
    const f = c28([one, two])
    expect(f).toHaveLength(1)
    expect(f[0].id).toBe(`${CARD}.9`)
  })
  it('the same key with details that share nothing does NOT warn', () => {
    expect(c28([q(2, ['The coating shrank more than the clay'], 'fine cracks across the glaze'), q(5, ['The coating shrank more than the clay'], 'the kiln cooled in an hour')])).toEqual([])
  })
  it('different keys do not warn', () => {
    expect(c28([q(2, ['The coating shrank more than the clay'], ''), q(5, ['Dust on the base before glazing'], '')])).toEqual([])
  })
  it('a key that is the card\'s own name warns only when both details share a word', () => {
    expect(c28([q(1, ['Crazing'], ''), q(4, ['Crazing'], 'fine cracks across the glaze')])).toEqual([])
    expect(c28([q(1, ['Crazing'], 'fine cracks on a mug'), q(4, ['Crazing'], 'fine cracks across the glaze')])).toHaveLength(1)
  })
  it('an exact copy (same key and same detail) is left to C13', () => {
    const f = checkSet([q(2, ['The coating shrank more than the clay'], 'fine cracks'), q(5, ['The coating shrank more than the clay'], 'fine cracks')], ctx, { allowShort: true })
    expect(f.some((x) => x.check === 'C13' && /same answer and deciding detail/.test(x.msg))).toBe(true)
    expect(f.filter((x) => x.check === 'C28')).toEqual([])
  })
})
