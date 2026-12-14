// The mock exam's clock (plan docs/plans/2026-11-16-exam-format-questions.md D7.4). Pure: the caller passes `now`
// (performance.now() of THIS page life). Time runs only while the caller says the question view is live; the wall
// clock is never read. Inputs are never mutated.
import { describe, it, expect } from 'vitest'
import { createExamClock, startClock, pauseClock, tickClock, timeLeft, isTimeUp, dueWarnings, restoreClock,
  WARN_MINUTES } from './examClock.js'

const MIN = 60_000
const fresh = (min = 90) => createExamClock(min * MIN)

describe('examClock', () => {
  it('a new clock is stopped, has used nothing and has the whole budget left', () => {
    const c = fresh()
    expect(c).toMatchObject({ budgetMs: 90 * MIN, usedMs: 0, runningSince: null, pauses: 0, awayMs: 0 })
    expect(timeLeft(c, 1_000_000)).toBe(90 * MIN)
    expect(isTimeUp(c, 1_000_000)).toBe(false)
  })

  it('time is added only while running: start, tick, pause; time while paused counts as away, not used', () => {
    let c = startClock(fresh(), 1000)
    c = tickClock(c, 6000)
    expect(c.usedMs).toBe(5000)
    expect(timeLeft(c, 8000)).toBe(90 * MIN - 7000) // running: the live part counts without a tick
    c = pauseClock(c, 9000)
    expect(c.usedMs).toBe(8000)
    expect(c.runningSince).toBe(null)
    expect(c.pauses).toBe(1)
    expect(timeLeft(c, 500_000)).toBe(90 * MIN - 8000) // nothing runs while paused
    c = startClock(c, 69_000)
    expect(c.awayMs).toBe(60_000)
    c = tickClock(c, 70_000)
    expect(c.usedMs).toBe(9000)
  })

  it('start and pause are idempotent; a pause of a stopped clock is not counted', () => {
    const a = startClock(fresh(), 1000)
    expect(startClock(a, 5000)).toEqual(a)
    const p = pauseClock(a, 2000)
    expect(pauseClock(p, 3000)).toEqual(p)
    expect(pauseClock(fresh(), 3000).pauses).toBe(0)
  })

  it('a clock that goes backwards adds nothing (never negative), and used time never passes the budget', () => {
    let c = startClock(fresh(1), 10_000)
    c = tickClock(c, 4000)
    expect(c.usedMs).toBe(0)
    c = tickClock(c, 4000 + 5 * MIN)
    expect(c.usedMs).toBe(MIN)
    expect(timeLeft(c, 4000 + 6 * MIN)).toBe(0)
    expect(isTimeUp(c, 4000 + 6 * MIN)).toBe(true)
  })

  it('warnings at half time and at 30, 10, 5 and 1 minute left, each once, only those under the budget', () => {
    expect(WARN_MINUTES).toEqual([30, 10, 5, 1])
    let c = startClock(fresh(90), 0)
    let r = dueWarnings(c, 44 * MIN)
    expect(r.warnings).toEqual([])
    r = dueWarnings(c, 45 * MIN)
    expect(r.warnings).toEqual(['half'])
    c = r.clock
    expect(dueWarnings(c, 46 * MIN).warnings).toEqual([]) // once
    r = dueWarnings(c, 60 * MIN)
    expect(r.warnings).toEqual(['30'])
    c = r.clock
    // several crossed between two looks: only the most urgent is said, all are marked
    r = dueWarnings(c, 89.5 * MIN)
    expect(r.warnings).toEqual(['1'])
    expect(dueWarnings(r.clock, 89.6 * MIN).warnings).toEqual([])
    // a 20 minute short set: half at 10 left, then 10 is the same moment (said once, as half), then 5 and 1
    let s = startClock(fresh(20), 0)
    r = dueWarnings(s, 10 * MIN)
    expect(r.warnings).toEqual(['half'])
    expect(dueWarnings(r.clock, 12 * MIN).warnings).toEqual([])
    expect(dueWarnings(r.clock, 15 * MIN).warnings).toEqual(['5'])
    // no 30 minute warning on a clock with 30 minutes or less in all
    s = startClock(fresh(30), 0)
    expect(dueWarnings(s, 1).warnings).toEqual([])
  })

  it('a restored clock (another page life) is stopped, keeps used, pauses and warnings; nothing from the old timeline', () => {
    let c = startClock(fresh(), 1000)
    c = tickClock(c, 11_000)
    c = dueWarnings({ ...c, usedMs: 45 * MIN }, 11_000).clock
    const saved = JSON.parse(JSON.stringify(c))
    const r = restoreClock(saved)
    expect(r.runningSince).toBe(null)
    expect(r.usedMs).toBe(45 * MIN)
    expect(dueWarnings(startClock(r, 5), 6).warnings).toEqual([])
    // a damaged save never gives more time than the budget nor a negative used time
    expect(restoreClock({ budgetMs: 10 * MIN, usedMs: -5 }).usedMs).toBe(0)
    expect(restoreClock({ budgetMs: 10 * MIN, usedMs: 20 * MIN }).usedMs).toBe(10 * MIN)
    expect(restoreClock({ budgetMs: 10 * MIN, usedMs: 'x', pauses: 'y' })).toMatchObject({ usedMs: 0, pauses: 0, awayMs: 0 })
  })

  it('a bad `now` (NaN, Infinity) changes nothing: never endless time, never all time gone (review 2026-12-14)', () => {
    const c = tickClock(startClock(fresh(), 1000), 5000)
    for (const bad of [NaN, Infinity, -Infinity, undefined, 'x']) {
      expect(tickClock(c, bad)).toEqual(c)
      expect(pauseClock(c, bad)).toEqual(c)
      expect(timeLeft(c, bad)).toBe(90 * MIN - 4000)
      expect(startClock(fresh(), bad).runningSince).toBe(null)
    }
    expect(isTimeUp(tickClock(startClock(fresh(1), 0), 2 * MIN), 2 * MIN)).toBe(true)
  })

  it('a bad budget is 0 (time is up at once), and a clock with no warned list never crashes', () => {
    expect(createExamClock(NaN).budgetMs).toBe(0)
    expect(createExamClock(-5).budgetMs).toBe(0)
    expect(isTimeUp(createExamClock(NaN), 0)).toBe(true)
    const old = { ...startClock(fresh(), 0) }
    delete old.warned
    expect(dueWarnings(old, 45 * MIN).warnings).toEqual(['half'])
  })

  it('UNTIMED (budget null): never up, no warnings, used time still counted, and it survives a save and restore', () => {
    let c = startClock(createExamClock(null), 0)
    c = tickClock(c, 500 * MIN)
    expect(c.usedMs).toBe(500 * MIN)
    expect(timeLeft(c, 600 * MIN)).toBe(Infinity)
    expect(isTimeUp(c, 600 * MIN)).toBe(false)
    expect(dueWarnings(c, 600 * MIN).warnings).toEqual([])
    const r = restoreClock(JSON.parse(JSON.stringify(c)))
    expect(r.budgetMs).toBe(null)
    expect(r.usedMs).toBe(500 * MIN)
    expect(isTimeUp(r, 0)).toBe(false)
  })

  it('a stop that is not the learner (loading, an error) stops the clock without counting a pause or time away', () => {
    let c = startClock(fresh(), 0)
    c = pauseClock(c, 10_000, { away: false })
    expect(c).toMatchObject({ usedMs: 10_000, runningSince: null, pauses: 0, pausedSince: null })
    c = startClock(c, 70_000)
    expect(c.awayMs).toBe(0)
    c = pauseClock(c, 80_000)
    expect(c.pauses).toBe(1)
  })

  it('never mutates its input', () => {
    const c = startClock(fresh(), 1000)
    const copy = structuredClone(c)
    tickClock(c, 9000); pauseClock(c, 9000); dueWarnings(c, 50 * MIN); timeLeft(c, 9000); restoreClock(c)
    expect(c).toEqual(copy)
  })
})
