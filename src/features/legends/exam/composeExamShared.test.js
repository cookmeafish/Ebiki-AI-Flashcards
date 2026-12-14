// Shared cards in the EXAM (plan docs/plans/2026-12-14-bank-shared-cards.md): composeExam({ shared }) gives a listed
// card its own questions plus the listed cards' questions, so a card with few own questions does not run dry over
// repeated exams. A shared question counts toward the domain of the slot it filled, is returned as the ORIGINAL object,
// and no question appears twice. An invented two-domain pottery course; not a course fact.
import { describe, it, expect } from 'vitest'
import { composeExam } from './composeExam.js'

const seeded = (s = 1) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
const word = (x) => [...String(x)].filter((d) => /\d/.test(d)).map((d) => 'abcdefghij'[d]).join('')
const KINDS = [['definition', 1], ['scenario', 1], ['artifact', 1], ['scenario', 1]]

// Domain 7 (section 7.1): 12 cards of 4 questions. Domain 8 (section 8.1): ONE card, LATE, with only 2 own questions.
const LATE = 'i8.1-0'
const EARLY = 'i7.1-0'
function course() {
  const areas = [
    { id: 'pot-d7', number: '7.0', weight: 70, sections: [{ id: '7.1' }], items: [] },
    { id: 'pot-d8', number: '8.0', weight: 30, sections: [{ id: '8.1' }], items: [] },
  ]
  const questions = []
  const add = (s, n, kinds) => {
    const item = `i${s}-${n}`
    kinds.forEach(([kind, pick], k) => questions.push({
      id: `${item}.${k}`, item, obj: s, slot: k, kind, pick, neg: false,
      stem: `Kiln note ${word(s)} ${word(n)} form ${word(k)}.`, bullets: [], ask: 'Which fits?',
      options: [opt(`Key${word(s)}${word(n)}`, true), opt(`Near${word(n)}${word(k)}`), opt('Plain b'), opt('Plain c')],
    }))
  }
  for (let n = 0; n < 12; n++) { areas[0].items.push({ id: `i7.1-${n}`, kind: 'term', section: '7.1' }); add('7.1', n, KINDS) }
  areas[1].items.push({ id: LATE, kind: 'term', section: '8.1' })
  add('8.1', 0, KINDS.slice(0, 2))
  return { pkg: { id: 'pottery-test', areas }, questions }
}
const shared = { [LATE]: [EARLY] }

describe('composeExam with shared cards', () => {
  it('without `shared` (or with {}) the result is exactly today\'s', () => {
    const { pkg, questions } = course()
    for (const seed of [1, 2, 3]) {
      expect(composeExam({ pkg, questions, size: 10, rand: seeded(seed), shared: {} })).toEqual(composeExam({ pkg, questions, size: 10, rand: seeded(seed) }))
    }
  })
  it('a card whose own questions are all used draws a fresh question from the card it shares', () => {
    const { pkg, questions } = course()
    const used = new Set([`${LATE}.0`, `${LATE}.1`])
    for (const seed of [1, 2, 3, 4, 5]) {
      const without = composeExam({ pkg, questions, size: 10, used, rand: seeded(seed) })
      expect(without.questions.some((q) => q.item === LATE)).toBe(true)
      const r = composeExam({ pkg, questions, size: 10, used, rand: seeded(seed), shared })
      expect(r.questions.some((q) => q.item === LATE)).toBe(false)
      expect(r.questions.filter((q) => q.item === EARLY).length).toBeGreaterThanOrEqual(1)
      expect(r.domains[1]).toEqual({ id: 'pot-d8', wanted: 3, got: 1 })
    }
  })
  it('the shared question counts for the slot it filled: the domain counts match the questions picked', () => {
    const { pkg, questions } = course()
    const r = composeExam({ pkg, questions, size: 10, used: new Set([`${LATE}.0`, `${LATE}.1`]), rand: seeded(7), shared })
    expect(r.domains.reduce((s, d) => s + d.got, 0)).toBe(r.questions.length)
  })
  it('every returned question is an original input object (no copies, no added fields) and no id appears twice', () => {
    const { pkg, questions } = course()
    const inputs = new Set(questions)
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const r = composeExam({ pkg, questions, size: 10, used: new Set([`${LATE}.0`, `${LATE}.1`]), rand: seeded(seed), shared })
      for (const q of r.questions) expect(inputs.has(q)).toBe(true)
      expect(new Set(r.questions.map((q) => q.id)).size).toBe(r.questions.length)
    }
  })
})
