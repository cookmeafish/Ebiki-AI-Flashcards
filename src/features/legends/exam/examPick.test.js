// Choosing a mock exam's choice questions (plan docs/plans/2026-11-16-exam-format-questions.md D7.2): one question per
// card, the objective counts from examCounts, unused questions first, the kind mix, at most 4 negative stems, no two
// stems alike (stemKey), none giving another away (reveals.js). Invented questions; not course facts.
import { describe, it, expect } from 'vitest'
import { kindTargets, kindOf, pickExam, NEG_MAX } from './examPick.js'
import { revealsAnother } from './reveals.js'
import { stemKey } from './examChecks.js'

// A seeded random so every run is the same.
const seeded = (s = 1) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
// Each card gets one question of every kind; stems and keys are unique per card so nothing clashes by accident.
const KINDS = [['definition', 1], ['scenario', 1], ['artifact', 1], ['scenario', 2]]
// stemKey turns digits into '#', so stems differ by letters: 12 -> "bc", "9.1" -> "jb"
const word = (x) => [...String(x)].filter((d) => /\d/.test(d)).map((d) => 'abcdefghij'[d]).join('')
const card = (obj, n, over = {}) => ({
  item: `${obj}-c${n}`,
  questions: KINDS.map(([kind, pick], s) => ({
    id: `${obj}-c${n}.${s}`, item: `${obj}-c${n}`, obj, slot: s, kind, pick, neg: false,
    stem: `Glaze case ${word(obj)} ${word(n)} variant ${word(s)}.`, bullets: [], ask: 'Which fits?',
    options: [opt(`Answer${obj.replace(/\W/g, '')}k${n}`, true), opt(`Wrongone${n}x${s}`, pick === 2), opt('Other b'), opt('Other c')],
    ...(over[s] || {}),
  })),
})
const objective = (id, cards, count) => ({ objective: id, count, cards: Array.from({ length: cards }, (_, i) => card(id, i)) })

describe('kindTargets and kindOf', () => {
  it('about 15% definition, 10% artifact, 8% select-N (rounded), the rest scenario; summing to n', () => {
    expect(kindTargets(85)).toEqual({ definition: 13, artifact: 9, selectN: 7, scenario: 56 })
    expect(kindTargets(20)).toEqual({ definition: 3, artifact: 2, selectN: 2, scenario: 13 })
    expect(kindTargets(0)).toEqual({ definition: 0, artifact: 0, selectN: 0, scenario: 0 })
    expect(NEG_MAX).toBe(4)
  })
  it('a question picking 2 or more is select-N, whatever its kind; else its kind; unknown is scenario', () => {
    expect(kindOf({ kind: 'artifact', pick: 2 })).toBe('selectN')
    expect(kindOf({ kind: 'definition', pick: 1 })).toBe('definition')
    expect(kindOf({ kind: 'odd' })).toBe('scenario')
  })
})

describe('pickExam', () => {
  const slots = () => [objective('9.1', 30, 20), objective('9.2', 40, 25), objective('9.3', 50, 40)] // 85 in all
  it('the counts per objective, one question per card, every question from its own objective', () => {
    const r = pickExam({ slots: slots(), used: new Set(), rand: seeded(3) })
    expect(r.questions).toHaveLength(85)
    expect(r.short).toBe(0)
    expect(new Set(r.questions.map((q) => q.item)).size).toBe(85)
    expect(r.questions.filter((q) => q.obj === '9.1')).toHaveLength(20)
    expect(r.questions.filter((q) => q.obj === '9.3')).toHaveLength(40)
  })
  it('the kind mix is met exactly when every card offers every kind', () => {
    const r = pickExam({ slots: slots(), used: new Set(), rand: seeded(5) })
    const got = { definition: 0, artifact: 0, selectN: 0, scenario: 0 }
    for (const q of r.questions) got[kindOf(q)] += 1
    expect(got).toEqual(kindTargets(85))
  })
  it('questions used in an earlier attempt are avoided while an unused one exists, and used when nothing else is left', () => {
    const s = slots()
    const used = new Set(s.flatMap((o) => o.cards.flatMap((c) => c.questions.slice(0, 3).map((q) => q.id))))
    const r = pickExam({ slots: s, used, rand: seeded(7) })
    expect(r.questions.every((q) => !used.has(q.id))).toBe(true) // slot 3 of each card is unused
    const all = new Set(s.flatMap((o) => o.cards.flatMap((c) => c.questions.map((q) => q.id))))
    expect(pickExam({ slots: s, used: all, rand: seeded(7) }).questions).toHaveLength(85)
  })
  it('at most NEG_MAX negative stems while a positive one can be chosen', () => {
    const negAll = { 0: { neg: true }, 1: { neg: true }, 2: { neg: true } }
    const s = [{ objective: '9.9', count: 20, cards: Array.from({ length: 20 }, (_, i) => card('9.9', i, negAll)) }]
    const r = pickExam({ slots: s, used: new Set(), rand: seeded(2) })
    expect(r.questions.filter((q) => q.neg).length).toBeLessThanOrEqual(NEG_MAX)
    expect(r.questions).toHaveLength(20)
  })
  it('no two questions share a stemKey, and none reveals another', () => {
    // every card's slot 0 has the same stem: only one of those may be chosen
    const same = { 0: { stem: 'A kiln log shows a slow cool.', ask: 'Which fits?' } }
    const s = [{ objective: '9.8', count: 10, cards: Array.from({ length: 10 }, (_, i) => card('9.8', i, same)) }]
    const r = pickExam({ slots: s, used: new Set(), rand: seeded(4) })
    const keys = r.questions.map(stemKey)
    expect(new Set(keys).size).toBe(keys.length)
    // a card whose every question names another card's answer cannot sit beside that card
    const leak = { 0: { stem: 'It shows Answer97k1.' }, 1: { stem: 'It shows Answer97k1 too.' }, 2: { stem: 'Answer97k1 again.' }, 3: { stem: 'Answer97k1 here.' } }
    const s2 = [{ objective: '9.7', count: 3, cards: [card('9.7', 0, leak), card('9.7', 1), card('9.7', 2), card('9.7', 3)] }]
    const r2 = pickExam({ slots: s2, used: new Set(), rand: seeded(9) })
    expect(r2.questions).toHaveLength(3)
    for (const a of r2.questions) for (const b of r2.questions) expect(revealsAnother(a, b)).toBe(false)
  })
  it('the kind mix is spread over the objectives, not decided by their order (review 2026-12-14: the first ones got only scenarios)', () => {
    const r = pickExam({ slots: [objective('9.1', 50, 40), objective('9.2', 50, 40)], used: new Set(), rand: seeded(13) })
    for (const obj of ['9.1', '9.2']) {
      const qs = r.questions.filter((q) => q.obj === obj)
      expect(qs.filter((q) => kindOf(q) === 'definition').length).toBeGreaterThanOrEqual(2)
      expect(qs.filter((q) => kindOf(q) === 'scenario').length).toBeGreaterThanOrEqual(15)
    }
  })
  it('bad counts, a missing rand and non-object questions never break it (review 2026-12-14)', () => {
    const one = (count) => pickExam({ slots: [objective('9.5', 6, count)], used: new Set(), rand: seeded(1) })
    expect(one(2.5)).toMatchObject({ short: 0 })
    expect(one(2.5).questions).toHaveLength(2)
    expect(one(-2)).toEqual({ questions: [], short: 0 })
    expect(one('2').questions).toHaveLength(2)
    const two = pickExam({ slots: [objective('9.5', 6, '3'), objective('9.4', 6, '3')], used: new Set(), rand: seeded(1) })
    expect(two.questions).toHaveLength(6)
    expect(() => pickExam({ slots: [objective('9.5', 6, 2)], used: new Set() })).not.toThrow()
    const odd = [{ objective: '9.3', count: 2, cards: [{ item: 'x', questions: ['x', 5] }, card('9.3', 1), card('9.3', 2)] }]
    expect(pickExam({ slots: odd, used: new Set(), rand: seeded(1) }).questions.every((q) => typeof q === 'object')).toBe(true)
  })
  it('too few usable cards: as many as possible, and `short` says how many are missing', () => {
    const r = pickExam({ slots: [objective('9.6', 3, 5)], used: new Set(), rand: seeded(1) })
    expect(r.questions).toHaveLength(3)
    expect(r.short).toBe(2)
  })
  it('the same rand gives the same exam; inputs are never mutated', () => {
    const s = slots()
    const copy = structuredClone(s)
    const a = pickExam({ slots: s, used: new Set(), rand: seeded(11) }).questions.map((q) => q.id)
    const b = pickExam({ slots: s, used: new Set(), rand: seeded(11) }).questions.map((q) => q.id)
    expect(a).toEqual(b)
    expect(s).toEqual(copy)
  })
})
