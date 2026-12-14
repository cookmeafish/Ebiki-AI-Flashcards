// The running mock exam's state (plan docs/plans/2026-11-16-exam-format-questions.md D7.3, D7.5, D7.9): answers,
// clear, strike-out, flags and moves as a pure reducer, the summary Submit names, the record version and its upgrade
// from a v1 record, and the run's age. Invented questions; not course facts.
import { describe, it, expect } from 'vitest'
import { RUN_VERSION, STALE_DAYS, newRun, runReducer, isAnswered, runSummary, upgradeRun, runAgeDays, isStale } from './examRun.js'

const DAY = 86400000
const opt = (t, ok = false) => ({ t, ok, why: 'Because.' })
const q1 = (id) => ({ id, pick: 1, ask: 'Which glaze fits?', options: [opt('Matte', true), opt('Gloss'), opt('Satin'), opt('Crackle')] })
const q2 = (id) => ({ id, pick: 2, ask: 'Which two fit? (Select TWO)', options: [opt('Kiln', true), opt('Wheel', true), opt('Slip'), opt('Grog'), opt('Rib')] })
const items = () => [{ q: q1('a'), order: [2, 0, 1, 3] }, { q: q2('b'), order: [4, 3, 2, 1, 0] }, { q: q1('c'), order: [0, 1, 2, 3] }]
const start = () => newRun({ id: 'run-1', course: 'pottery-test', mapCreatedAt: 1700000000000, kind: 'full', opts: { time: 'standard' }, items: items(), startedAt: 1000, clock: { budgetMs: 60000, usedMs: 0 } })

describe('newRun', () => {
  it('builds a version-' + 2 + ' record: no answers, nothing struck or flagged, on question 0', () => {
    const r = start()
    expect(RUN_VERSION).toBe(2)
    expect(r).toMatchObject({ v: 2, id: 'run-1', course: 'pottery-test', mapCreatedAt: 1700000000000, kind: 'full', answers: {}, struck: {}, flags: {}, current: 0, startedAt: 1000, at: 1000 })
    expect(r.items).toHaveLength(3)
  })
})

describe('runReducer', () => {
  it('a one-answer question: a pick replaces the earlier one; picking never moves on', () => {
    let r = runReducer(start(), { type: 'pick', index: 0, option: 1 }, 2000)
    r = runReducer(r, { type: 'pick', index: 0, option: 3 }, 3000)
    expect(r.answers[0]).toEqual([3])
    expect(r.current).toBe(0)
    expect(r.at).toBe(3000)
  })
  it('select-N toggles, keeps the picks sorted, and refuses a pick past N (the state is unchanged)', () => {
    let r = runReducer(start(), { type: 'pick', index: 1, option: 3 }, 2000)
    r = runReducer(r, { type: 'pick', index: 1, option: 0 }, 2001)
    expect(r.answers[1]).toEqual([0, 3])
    const before = r
    expect(runReducer(r, { type: 'pick', index: 1, option: 4 }, 2002)).toBe(before)
    r = runReducer(r, { type: 'pick', index: 1, option: 3 }, 2003)
    expect(r.answers[1]).toEqual([0])
  })
  it('clear returns a question to unanswered', () => {
    let r = runReducer(start(), { type: 'pick', index: 2, option: 0 }, 2000)
    r = runReducer(r, { type: 'clear', index: 2 }, 2001)
    expect(r.answers[2]).toBeUndefined()
    expect(isAnswered(r, 2)).toBe(false)
  })
  it('strike toggles per option and a struck option can still be picked; flag toggles', () => {
    let r = runReducer(start(), { type: 'strike', index: 0, option: 2 }, 2000)
    r = runReducer(r, { type: 'strike', index: 0, option: 1 }, 2001)
    expect(r.struck[0]).toEqual([1, 2])
    r = runReducer(r, { type: 'pick', index: 0, option: 2 }, 2002)
    expect(r.answers[0]).toEqual([2])
    expect(r.struck[0]).toEqual([1, 2])
    r = runReducer(r, { type: 'strike', index: 0, option: 1 }, 2003)
    expect(r.struck[0]).toEqual([2])
    r = runReducer(r, { type: 'flag', index: 1 }, 2004)
    expect(r.flags[1]).toBe(true)
    r = runReducer(r, { type: 'flag', index: 1 }, 2005)
    expect(r.flags[1]).toBeUndefined()
  })
  it('go, next and prev move within the exam and never past either end', () => {
    let r = runReducer(start(), { type: 'go', index: 2 }, 2000)
    expect(r.current).toBe(2)
    expect(runReducer(r, { type: 'next' }, 2001).current).toBe(2)
    r = runReducer(r, { type: 'prev' }, 2002)
    expect(r.current).toBe(1)
    expect(runReducer(start(), { type: 'prev' }, 2003).current).toBe(0)
    expect(runReducer(start(), { type: 'go', index: 9 }, 2004).current).toBe(2)
    expect(runReducer(start(), { type: 'go', index: -3 }, 2005).current).toBe(0)
  })
  it('a bad action, index or option changes nothing (the same object comes back); the input is never mutated', () => {
    const r = start()
    const copy = structuredClone(r)
    for (const a of [{ type: 'pick', index: 7, option: 0 }, { type: 'pick', index: 0, option: 4 }, { type: 'pick', index: 0, option: -1 },
      { type: 'pick', index: 0, option: 1.5 }, { type: 'strike', index: 0, option: 9 }, { type: 'flag', index: 'x' }, { type: 'nope' }, null]) {
      expect(runReducer(r, a, 5000)).toBe(r)
    }
    runReducer(r, { type: 'pick', index: 0, option: 1 }, 5000)
    runReducer(r, { type: 'strike', index: 0, option: 1 }, 5000)
    expect(r).toEqual(copy)
  })
})

describe('isAnswered and runSummary (what Submit names)', () => {
  it('select-N counts as answered only with exactly N picks; the summary counts answered, unanswered and flagged', () => {
    let r = runReducer(start(), { type: 'pick', index: 1, option: 0 }, 2000)
    expect(isAnswered(r, 1)).toBe(false)
    r = runReducer(r, { type: 'pick', index: 1, option: 2 }, 2001)
    expect(isAnswered(r, 1)).toBe(true)
    r = runReducer(r, { type: 'pick', index: 0, option: 0 }, 2002)
    r = runReducer(r, { type: 'flag', index: 0 }, 2003)
    r = runReducer(r, { type: 'flag', index: 2 }, 2004)
    expect(runSummary(r)).toEqual({ total: 3, answered: 2, unanswered: 1, flagged: 2 })
  })
})

describe('upgradeRun', () => {
  it('a v1 record is upgraded: startedAt from its `at`, current 0, everything else kept', () => {
    const v1 = { v: 1, id: 'run-0', course: 'pottery-test', modeId: 42, mapCreatedAt: 1700000000000, kind: 'short', opts: {}, items: items(),
      answers: { 0: [1] }, struck: { 0: [2] }, flags: { 2: true }, at: 7000, clock: { budgetMs: 60000, usedMs: 900 } }
    const u = upgradeRun(v1)
    expect(u.ok).toBe(true)
    expect(u.run).toMatchObject({ v: 2, id: 'run-0', course: 'pottery-test', kind: 'short', answers: { 0: [1] }, struck: { 0: [2] }, flags: { 2: true }, current: 0, startedAt: 7000, at: 7000 })
    expect(u.run.clock).toEqual({ budgetMs: 60000, usedMs: 900 })
    expect(v1.v).toBe(1) // not mutated
  })
  it('a v2 record passes through; a newer version is kept untouched and named; damage is named', () => {
    const r = start()
    expect(upgradeRun(r)).toEqual({ ok: true, run: r })
    expect(upgradeRun({ ...r, v: 3 })).toEqual({ ok: false, reason: 'newer' })
    expect(upgradeRun(null)).toEqual({ ok: false, reason: 'damaged' })
    expect(upgradeRun({ v: 2, id: 'x' })).toEqual({ ok: false, reason: 'damaged' }) // no items
    expect(upgradeRun({ ...r, v: 'two' })).toEqual({ ok: false, reason: 'damaged' })
  })
})

describe('runAgeDays and isStale (D7.9 G-R3: offered as Discard or finish, never discarded on its own)', () => {
  it('whole days since the start; stale from STALE_DAYS on; a bad now is never stale', () => {
    const r = start()
    expect(STALE_DAYS).toBe(14)
    expect(runAgeDays(r, 1000 + 13 * DAY + DAY - 1)).toBe(13)
    expect(isStale(r, 1000 + 13 * DAY)).toBe(false)
    expect(isStale(r, 1000 + 14 * DAY)).toBe(true)
    expect(isStale(r, NaN)).toBe(false)
    expect(runAgeDays(r, 0)).toBe(0) // a clock behind the start is never a negative age
  })
})

describe('restoring a partial or damaged record (review of 1f0849f64c)', () => {
  const bare = () => ({ v: 2, items: items() })
  const dated = () => ({ ...bare(), at: 5 })
  it('upgradeRun fills missing answers, struck, flags and current, so the reducer and summary never throw', () => {
    const u = upgradeRun(dated())
    expect(u.ok).toBe(true)
    expect(u.run).toMatchObject({ answers: {}, struck: {}, flags: {}, current: 0, startedAt: 5 })
    expect(() => runReducer(u.run, { type: 'strike', index: 0, option: 1 }, 9)).not.toThrow()
    expect(runSummary(u.run)).toEqual({ total: 3, answered: 0, unanswered: 3, flagged: 0 })
    expect(runReducer(u.run, { type: 'next' }, 9).current).toBe(1)
    expect(upgradeRun({ ...dated(), current: 7 }).run.current).toBe(2)
    expect(upgradeRun({ ...dated(), answers: [1], flags: 'x', current: 'a' }).run).toMatchObject({ answers: {}, flags: {}, current: 0 })
    expect(upgradeRun({ v: 1, items: items(), at: 5 }).run).toMatchObject({ answers: {}, struck: {}, flags: {}, current: 0, startedAt: 5 })
  })
  it('a whole record passes through as the same object', () => {
    const r = start()
    expect(upgradeRun(r).run).toBe(r)
  })
  it('a run with no finite startedAt takes `at`; with neither it is damaged', () => {
    expect(upgradeRun({ ...bare(), at: 4000 }).run.startedAt).toBe(4000)
    expect(upgradeRun({ ...bare(), startedAt: 'x', at: 4000 }).run.startedAt).toBe(4000)
    expect(upgradeRun(bare())).toEqual({ ok: false, reason: 'damaged' })
  })
  it('flagged counts only true flags on real questions', () => {
    const r = { ...start(), flags: { 0: false, 1: true, 99: true, x: true } }
    expect(runSummary(r).flagged).toBe(1)
  })
})
