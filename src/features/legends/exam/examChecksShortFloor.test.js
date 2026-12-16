// C22 short-card floor (oversight, 2026-12-14): a card may ship with 4 or 5 questions ONLY when its recorded short
// reason says its decisions are asked by another objective's bank ("its decisions are asked by the 1.4 bank").
// Every other short card still needs 6, and a card with no recorded reason still needs 10. Pottery fixtures only.
import { describe, it, expect } from 'vitest'
import { courseIndex, checkSet, shortNeed, OVERLAP_SHORT_MIN, OVERVIEW_HOLD_RE, OVERVIEW_HOLD_MIN } from './examChecks.js'
import { cardSig } from './examQuestion.js'
import { potteryPackage, potteryLevel1, POTTERY_CARDS, POTTERY_HEADINGS } from './testFixtures.js'

const ctx = { ...courseIndex(potteryPackage()), headingsFor: () => POTTERY_HEADINGS }
const kinds = ['definition', 'definition', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'scenario', 'artifact', 'artifact']
const card = (n) => kinds.slice(0, n).map((kind, i) => ({ ...potteryLevel1(), cardSig: cardSig(POTTERY_CARDS.crazing), id: `i9-2-4be07a13.${i}`, slot: i, kind, level: i < 4 ? 1 : 2, stem: `Batch ${'abcdefghij'[i]} stem words${'x'.repeat(i)}.` }))
const countFails = (qs, opts) => checkSet(qs, ctx, opts).filter((f) => f.check === 'C22' && f.id === POTTERY_CARDS.crazing.id && /questions, \d+ needed/.test(f.msg))

// The overlap reason names the questions that ask the card's decisions by full id (oversight 2026-12-16); the fixture
// names a question of the card itself so the id is in the set under test.
const OVERLAP = 'Its decisions are asked by i9-2-4be07a13.0: one way back, fixed length and salting are all asked there.'
const PLAIN = 'The topic is narrow and every further decision would repeat one of these.'

describe('shortNeed: how many questions a short reason allows', () => {
  it('the overlap reason naming a question id allows OVERLAP_SHORT_MIN (4)', () => {
    expect(OVERLAP_SHORT_MIN).toBe(4)
    expect(shortNeed(OVERLAP)).toBe(4)
    expect(shortNeed('Hashing: its decisions are asked by i2-4-0a1b2c3d.5 and i1-4-0a1b2c3d.2, so four remain.')).toBe(4)
  })
  it('naming only a bank, with no question id, allows 6 (it cannot be checked)', () => {
    expect(shortNeed('Its decisions are asked by the 1.4 bank: one way back, fixed length and salting.')).toBe(6)
  })
  it('with the bank ids given, a named id missing from them allows 6', () => {
    const known = new Set(['i2-4-0a1b2c3d.5'])
    expect(shortNeed('Its decisions are asked by i2-4-0a1b2c3d.5 here.', known)).toBe(4)
    expect(shortNeed('Its decisions are asked by i2-4-0a1b2c3d.5 and i2-4-0a1b2c3d.9 here.', known)).toBe(6)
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
  it('a reason naming a question id that is not in the bank fails C22 and falls back to 6', () => {
    const gone = 'Its decisions are asked by i9-2-4be07a13.0 and i9-1-deadbeef.3: both ask the rest.'
    const fails = checkSet(card(4), ctx, withReason(gone)).filter((f) => f.check === 'C22' && f.id === POTTERY_CARDS.crazing.id)
    expect(fails.some((f) => /names i9-1-deadbeef\.3, not in the bank/.test(f.msg))).toBe(true)
    expect(fails.some((f) => /4 questions, 6 needed/.test(f.msg))).toBe(true)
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
  // The overview exception (oversight 2026-12-16): 3 questions and no level 1 mix, only when every named question sits
  // on a card UNDER this one in the outline. Crazing plays the overview; shivering its child; crawling an unrelated card.
  describe('an overview whose decisions its child cards ask', () => {
    const C = POTTERY_CARDS
    const three = mk([['scenario', 2], ['definition', 2], ['scenario', 2]])
    const other = (card, i) => ({ ...potteryLevel1(), item: card.id, cardSig: cardSig(card), id: `${card.id}.${i}`, slot: i, kind: 'definition', level: 1, stem: `Other ${card.front} stem ${'y'.repeat(i + 1)}.`, ask: `Which of the following fits ${card.front} ${'z'.repeat(i + 2)}?` })
    const set = [...three, other(C.shivering, 0), other(C.crawling, 0)]
    const cardPaths = { [C.crazing.id]: ['Faults'], [C.shivering.id]: ['Faults', 'After firing'], [C.crawling.id]: ['Records'] }
    const fails = (r, paths = cardPaths, qs = set) => checkSet(qs, ctx, { shortOk: (cid) => (cid === C.crazing.id ? r : false), cardPaths: paths }).filter((f) => f.check === 'C22' && f.id === C.crazing.id).map((f) => f.msg)
    const OV = (ids) => `An overview whose decisions its child cards ask: its decisions are asked by ${ids}.`
    it('3 questions, none at level 1, pass when every named id is on a child card', () => {
      expect(fails(OV(`${C.shivering.id}.0`))).toEqual([])
    })
    it('a named id from an unrelated card fails C22 and the exception does not apply', () => {
      const m = fails(OV(`${C.shivering.id}.0 and ${C.crawling.id}.0`))
      expect(m.some((x) => new RegExp(`names ${C.crawling.id}\\.0, not a card under it`).test(x))).toBe(true)
      expect(m.some((x) => /3 questions, 4 needed/.test(x))).toBe(true)
    })
    it('without the outline paths the exception never applies', () => {
      expect(fails(OV(`${C.shivering.id}.0`), null).some((x) => /3 questions, 4 needed/.test(x))).toBe(true)
    })
    it('2 questions still fail at the overview floor of 3', () => {
      const two = [...mk([['scenario', 2], ['definition', 2]]), other(C.shivering, 0)]
      expect(fails(OV(`${C.shivering.id}.0`), cardPaths, two).some((x) => /2 questions, 3 needed/.test(x))).toBe(true)
    })
    // Oversight 2026-12-16: an overview may ship at 2 only when its reason also names an oversight hold with its logs.
    const HOLD = ' One question was dropped after an oversight hold (logs r3, r8).'
    it('2 questions pass when the reason names an oversight hold with its logs', () => {
      const two = [...mk([['scenario', 2], ['definition', 2]]), other(C.shivering, 0)]
      expect(OVERVIEW_HOLD_RE.test(HOLD)).toBe(true)
      expect(fails(OV(`${C.shivering.id}.0`) + HOLD, cardPaths, two)).toEqual([])
      expect(fails(OV(`${C.shivering.id}.0`) + ' One question was dropped after an oversight hold.', cardPaths, two).some((x) => /2 questions, 3 needed/.test(x))).toBe(true)
    })
    it('1 question always fails, hold or not', () => {
      const one = [...mk([['scenario', 2]]), other(C.shivering, 0)]
      expect(fails(OV(`${C.shivering.id}.0`) + HOLD, cardPaths, one).some((x) => /1 questions?, 2 needed/.test(x))).toBe(true)
    })
    it('the hold never lowers a plain overlap card', () => {
      expect(OVERVIEW_HOLD_MIN).toBe(2)
    })
  })
  it('a non-overlap card with 1 and 1 fails, plain reason or none', () => {
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => PLAIN })).toHaveLength(1)
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => PLAIN })[0].msg).toMatch(/at least 2 definition and 2 scenario/)
    expect(mixFails(mk(oneAndOneSix), { shortOk: () => true })).toHaveLength(1)
    expect(mixFails(mk(oneAndOneSix), {})).toHaveLength(1)
  })
})
