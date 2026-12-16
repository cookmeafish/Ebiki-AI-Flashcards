import { describe, it, expect } from 'vitest'
import { arenaBossPx, BOSS, ARENA_NARROW_BELOW, ARENA_SHORT_BELOW } from './BossArena'

// THE BOSS'S SIZE ABOVE THE QUESTIONS (BossArena arenaBossPx): a desktop window must never get the old 68 px thumbnail.
describe('arenaBossPx', () => {
  it('grows with the window and stays inside its bounds', () => {
    const desk1440 = arenaBossPx(900 / 1.35, 1440 / 1.35) // 1440x900 at the default app zoom
    const desk1080 = arenaBossPx(1080 / 1.35, 1920 / 1.35)
    expect(desk1440).toBeGreaterThanOrEqual(115)
    expect(desk1080).toBeGreaterThan(desk1440)
    expect(arenaBossPx(5000, 5000)).toBe(BOSS.arenaMax)
    expect(arenaBossPx(200, 1000)).toBe(BOSS.arenaCompact)
  })
  it('a phone gets a smaller share than a desktop of the same height', () => {
    expect(arenaBossPx(620, ARENA_NARROW_BELOW - 1)).toBeLessThan(arenaBossPx(620, 1000))
    expect(arenaBossPx(844, 390)).toBeGreaterThan(BOSS.arenaCompact) // a 390x844 phone at zoom 1
    expect(arenaBossPx(844, 390)).toBeLessThanOrEqual(90) // and still small enough for the whole arena to fit
  })
  it('a really short desktop window keeps the small boss (the question must still fit), a common laptop does not', () => {
    expect(arenaBossPx(500, 1000)).toBe(BOSS.arenaCompact)
    expect(arenaBossPx(ARENA_SHORT_BELOW - 1, 1000)).toBe(BOSS.arenaCompact)
    expect(arenaBossPx(768 / 1.35, 1366 / 1.35)).toBeGreaterThan(BOSS.arenaCompact) // 1366x768 at the default zoom
  })
  it('an unmeasured window keeps the default size', () => {
    expect(arenaBossPx(0)).toBe(BOSS.arena)
    expect(arenaBossPx(NaN)).toBe(BOSS.arena)
  })
})
