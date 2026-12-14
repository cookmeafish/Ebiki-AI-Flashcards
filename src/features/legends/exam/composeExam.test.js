// Composing a mock exam (plan docs/plans/2026-11-16-exam-format-questions.md D7.2): domain counts by the package's
// weights, objective shares by the cards that have bank questions, the choice by examPick, a shuffled order and
// balanced letters. An invented two-domain pottery course; not a course fact.
import { describe, it, expect } from 'vitest'
import { composeExam } from './composeExam.js'
import { kindOf } from './examPick.js'

const seeded = (s = 1) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
const word = (x) => [...String(x)].filter((d) => /\d/.test(d)).map((d) => 'abcdefghij'[d]).join('')
const KINDS = [['definition', 1], ['scenario', 1], ['artifact', 1], ['scenario', 2]]

// cardsPer: { '7.1': 20, ... }; every card gets 4 questions (one of each kind) unless `bankless` names its objective
function course({ weights = [60, 40], cardsPer = { '7.1': 30, '7.2': 10, '8.1': 25 }, bankless = [] } = {}) {
  const areas = [
    { id: 'pot-d7', number: '7.0', weight: weights[0], sections: [{ id: '7.1' }, { id: '7.2' }], items: [] },
    { id: 'pot-d8', number: '8.0', weight: weights[1], sections: [{ id: '8.1' }], items: [] },
  ]
  const questions = []
  for (const a of areas) {
    for (const s of a.sections) {
      a.items.push({ id: `brief-${s.id}`, kind: 'brief', section: s.id })
      for (let n = 0; n < (cardsPer[s.id] || 0); n++) {
        const item = `i${s.id}-${n}`
        a.items.push({ id: item, kind: 'term', section: s.id })
        if (bankless.includes(s.id)) continue
        KINDS.forEach(([kind, pick], k) => questions.push({
          id: `${item}.${k}`, item, obj: s.id, slot: k, kind, pick, neg: false,
          stem: `Kiln note ${word(s.id)} ${word(n)} form ${word(k)}.`, bullets: [], ask: 'Which fits?',
          options: [opt(`Key${word(s.id)}${word(n)}`, true), opt(`Near${word(n)}${word(k)}`, pick === 2), opt('Plain b'), opt('Plain c')],
        }))
      }
    }
  }
  return { pkg: { id: 'pottery-test', areas }, questions }
}

describe('composeExam', () => {
  it('domain counts by weight, objective shares by cards, one question per card, the real counts reported', () => {
    const { pkg, questions } = course()
    const r = composeExam({ pkg, questions, size: 50, rand: seeded(3) })
    expect(r.questions).toHaveLength(50)
    expect(r.short).toBe(0)
    expect(r.domains).toEqual([{ id: 'pot-d7', wanted: 30, got: 30 }, { id: 'pot-d8', wanted: 20, got: 20 }])
    expect(new Set(r.questions.map((q) => q.item)).size).toBe(50)
    // inside domain 7, objectives share by card count (objectiveShares: 1 each, then 28 by 30:10)
    expect(r.questions.filter((q) => q.obj === '7.1')).toHaveLength(22)
    expect(r.questions.filter((q) => q.obj === '7.2')).toHaveLength(8)
  })
  it('the kind mix holds over the whole exam', () => {
    const { pkg, questions } = course()
    const r = composeExam({ pkg, questions, size: 50, rand: seeded(5) })
    const got = { definition: 0, artifact: 0, selectN: 0, scenario: 0 }
    for (const q of r.questions) got[kindOf(q)] += 1
    expect(got).toEqual({ definition: 8, artifact: 5, selectN: 4, scenario: 33 })
  })
  it('the order is shuffled across domains, and every question gets a display order from balancedOrder', () => {
    const { pkg, questions } = course()
    const r = composeExam({ pkg, questions, size: 50, rand: seeded(7) })
    const firstTen = r.questions.slice(0, 10).map((q) => q.obj.split('.')[0])
    expect(new Set(firstTen).size).toBeGreaterThan(1)
    expect(r.orders).toHaveLength(50)
    r.orders.forEach((o, i) => expect([...o].sort()).toEqual(r.questions[i].options.map((_, k) => k)))
  })
  it('a domain without bank questions is short, named with what it wanted, and the rest still compose', () => {
    const { pkg, questions } = course({ bankless: ['8.1'] })
    const r = composeExam({ pkg, questions, size: 50, rand: seeded(9) })
    expect(r.domains).toEqual([{ id: 'pot-d7', wanted: 30, got: 30 }, { id: 'pot-d8', wanted: 20, got: 0 }])
    expect(r.short).toBe(20)
    expect(r.questions).toHaveLength(30)
  })
  it('an objective with cards but no questions keeps its share, shown as short (review 2026-12-14: it was given to its siblings)', () => {
    const { pkg, questions } = course({ bankless: ['7.2'] })
    const r = composeExam({ pkg, questions, size: 50, rand: seeded(6) })
    expect(r.domains[0]).toEqual({ id: 'pot-d7', wanted: 30, got: 22 })
    expect(r.questions.filter((q) => q.obj === '7.1')).toHaveLength(22)
    expect(r.short).toBe(8)
  })
  it('a section id listed by two areas belongs to the first; null and id-less sections are skipped (review 2026-12-14)', () => {
    const { pkg, questions } = course()
    pkg.areas[1].sections = [null, {}, { id: '8.1' }, { id: '7.2' }]
    const stray = { ...questions[0], id: 'noobj.0', item: 'i7.1-0', obj: undefined }
    const r = composeExam({ pkg, questions: [...questions, stray], size: 50, rand: seeded(8) })
    expect(r.domains[0].got).toBe(r.questions.filter((q) => q.obj.startsWith('7.')).length)
    expect(r.domains[1].got).toBe(r.questions.filter((q) => q.obj === '8.1').length)
    expect(r.questions.some((q) => q.id === 'noobj.0')).toBe(false)
  })
  it('briefs and cards without questions never count as cards; questions of an unknown objective are ignored', () => {
    const { pkg, questions } = course({ cardsPer: { '7.1': 4, '7.2': 4, '8.1': 4 } })
    const extra = { ...questions[0], id: 'stray.0', item: 'stray', obj: '9.9' }
    const r = composeExam({ pkg, questions: [...questions, extra], size: 12, rand: seeded(2) })
    expect(r.questions.some((q) => q.obj === '9.9')).toBe(false)
    expect(r.questions.every((q) => !q.item.startsWith('brief'))).toBe(true)
  })
  it('used questions from earlier attempts are avoided while others exist', () => {
    const { pkg, questions } = course()
    const used = new Set(questions.filter((q) => q.slot !== 1).map((q) => q.id))
    const r = composeExam({ pkg, questions, used, size: 40, rand: seeded(4) })
    expect(r.questions.every((q) => !used.has(q.id))).toBe(true)
  })
  it('the same rand gives the same exam; bad input gives an empty exam, never a crash; inputs never mutated', () => {
    const { pkg, questions } = course()
    const copy = structuredClone({ pkg, questions })
    const ids = (s) => composeExam({ pkg, questions, size: 40, rand: seeded(s) }).questions.map((q) => q.id)
    expect(ids(11)).toEqual(ids(11))
    expect({ pkg, questions }).toEqual(copy)
    expect(composeExam({})).toEqual({ questions: [], orders: [], domains: [], short: 0 })
    expect(composeExam({ pkg, questions: null, size: 10, rand: seeded(1) }).questions).toEqual([])
  })
})
