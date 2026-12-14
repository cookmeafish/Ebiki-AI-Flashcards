// C22 short-card floor (oversight, 2026-12-14): a card may ship with 4 or 5 questions ONLY when its recorded short
// reason says its decisions are asked by another objective's bank ("its decisions are asked by the 1.4 bank").
// Every other short card still needs 6, and a card with no recorded reason still needs 10. Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkSet, shortNeed, OVERLAP_SHORT_MIN } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const ctx = { ...courseIndex(potteryPackage()), headingsFor: () => POTTERY_HEADINGS }
const kinds = ['definition', 'definition', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'artifact', 'artifact']
const card = (n) => kinds.slice(0, n).map((kind, i) => ({ ...potteryLevel1(), cardSig: cardSig(POTTERY_CARDS.crazing), id: `i9-2-4be07a13.${i}`, slot: i, kind, level: i < 4 ? 1 : 2, stem: `Batch ${'abcdefghij'[i]} stem words${'x'.repeat(i)}.` }))
const countFails = (qs, opts) => checkSet(qs, ctx, opts).filter((f) => f.check === 'C22' && f.id === POTTERY_CARDS.crazing.id && /questions, \d+ needed/.test(f.msg))

const OVERLAP = 'Its decisions are asked by the 1.4 bank: one way back, fixed length and salting are all asked there.'
const PLAIN = 'The topic is narrow and every further decision would repeat one of these.'

describe('shortNeed: how many questions a short reason allows', () => {
  it('the overlap reason allows OVERLAP_SHORT_MIN (4)', () => {
    expect(OVERLAP_SHORT_MIN).toBe(4)
    expect(shortNeed(OVERLAP)).toBe(4)
    expect(shortNeed('Hashing: its decisions are asked by the 2.4 bank, so four remain.')).toBe(4)
  })
  it('any other reason allows 6', () => {
    expect(shortNeed(PLAIN)).toBe(6)
    expect(shortNeed('Its decisions are asked elsewhere in the course bank.')).toBe(6)
  })
  it('no usable reason: 10', () => {
    expect(shortNeed(undefined)).toBe(10)
    expect(shortNeed('')).toBe(10)
    expect(shortNeed('too short')).toBe(10)
    expect(shortNeed(true)).toBe(10)
  })
})

describe('C22 count with the short floor', () => {
  const withReason = (r) => ({ shortOk: () => r })
  it('an overlap reason: 4 and 5 pass, 3 fails', () => {
    expect(countFails(card(4), withReason(OVERLAP))).toEqual([])
    expect(countFails(card(5), withReason(OVERLAP))).toEqual([])
    expect(countFails(card(3), withReason(OVERLAP))).toHaveLength(1)
  })
  it('a plain reason: 4 and 5 fail, 6 passes', () => {
    expect(countFails(card(4), withReason(PLAIN))).toHaveLength(1)
    expect(countFails(card(5), withReason(PLAIN))).toHaveLength(1)
    expect(countFails(card(6), withReason(PLAIN))).toEqual([])
  })
  it('a card NOT named in short.json (no reason) under 6 still fails, and under 10 too', () => {
    expect(countFails(card(4), withReason(undefined))).toHaveLength(1)
    expect(countFails(card(5), { shortOk: () => false })).toHaveLength(1)
    expect(countFails(card(8), { shortOk: () => false })).toHaveLength(1)
  })
  it('shortOk returning true (the preview switch, no reason) keeps the old floor of 6', () => {
    expect(countFails(card(4), { shortOk: () => true })).toHaveLength(1)
    expect(countFails(card(6), { shortOk: () => true })).toEqual([])
    expect(countFails(card(4), { allowShort: true })).toHaveLength(1)
    expect(countFails(card(6), { allowShort: true })).toEqual([])
  })
  it('the failure message names the number needed', () => {
    expect(countFails(card(3), withReason(OVERLAP))[0].msg).toMatch(/3 questions, 4 needed/)
    expect(countFails(card(4), withReason(PLAIN))[0].msg).toMatch(/4 questions, 6 needed/)
  })
})

// The level 1 mix (oversight, 2026-12-14): a card at the overlap floor needs 1 definition and 1 scenario at level 1,
// under the overlap reason only; every other card keeps 2 and 2.
describe('C22 level 1 mix with the short floor', () => {
  const mk = (spec) => spec.map(([kind, level], i) => ({ ...potteryLevel1(), cardSig: cardSig(POTTERY_CARDS.crazing), id: `i9-2-4be07a13.${i}`, slot: i, kind, level, stem: `Batch ${'abcdefghij'[i]} stem words${'x'.repeat(i)}.` }))
  const mixFails = (qs, opts) => checkSet(qs, ctx, opts).filter((f) => f.check === 'C22' && f.id === POTTERY_CARDS.crazing.id && /needs at least/.test(f.msg))
  const oneAndOne = [['definition', 1], ['scenario', 1], ['scenario', 2], ['artifact', 2]]
  const oneAndOneSix = [['definition', 1], ['scenario', 1], ['scenario', 2], ['scenario', 2], ['artifact', 2], ['definition', 2]]
  it('an overlap card with 1 definition and 1 scenario at level 1 passes', () => {
    expect(mixFails(mk(oneAndOne), { shortOk: () => OVERLAP })).toEqual([])
  })
  it('an overlap card with no level 1 scenario fails, naming 1 and 1', () => {
    const r = mixFails(mk([['definition', 1], ['scenario', 2], ['scenario', 2], ['artifact', 2]]), { shortOk: () => OVERLAP })
    expect(r).toHaveLength(1)
    expect(r[0].msg).toMatch(/at least 1 definition and 1 scenario/)
  })
  it('a non-overlap card with 1 and 1 fails, plain reason or none', () => {
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => PLAIN })).toHaveLength(1)
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => PLAIN })[0].msg).toMatch(/at least 2 definition and 2 scenario/)
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => true })).toHaveLength(1)
    expect(mixFails(mk(oneAndOneSix), {})).toHaveLength(1)
  })
})
