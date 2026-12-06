// RAID DRAFTS (raidDrafts.js), the REAL list: a draft is never in the game's roster or progression, and the content
// list (RAID_ART) is exactly the game's bosses followed by the drafts. With no drafts, RAID_ART is RAID_ORDER (the app
// behaves exactly as before). The staged-fixture behaviour is raidDrafts.fixture.test.js.
import { describe, it, expect } from 'vitest'
import { RAID_DRAFTS, RAID_ART, RAID_ORDER, RAID_ROSTER, RAID_MOTIFS, RAID_RETIRED, RAID_ABILITY } from './raid'
import { maxHearts } from './raidProfiles'

describe('raid drafts (the real list)', () => {
  it('no draft is in RAID_ROSTER, RAID_ORDER, RAID_MOTIFS or RAID_RETIRED', () => {
    for (const m of RAID_DRAFTS) {
      expect(RAID_ROSTER, m).not.toContain(m)
      expect(RAID_ORDER, m).not.toContain(m)
      expect(RAID_MOTIFS, m).not.toContain(m)
      expect(RAID_RETIRED, m).not.toContain(m)
    }
    expect(new Set(RAID_DRAFTS).size).toBe(RAID_DRAFTS.length)
  })
  it('RAID_ART is the progression, then the drafts', () => {
    expect(RAID_ART).toEqual([...RAID_ORDER, ...RAID_DRAFTS])
    if (!RAID_DRAFTS.length) expect(RAID_ART).toEqual(RAID_ORDER)
  })
  it('every draft has an ability entry like any raid boss', () => {
    expect(Object.keys(RAID_ABILITY)).toEqual(RAID_ART)
  })
  it('the stored-hearts clamp (maxHearts) leaves a draft profile out', () => {
    const profiles = { a: { hearts: 5 }, d: { hearts: 99 } }
    expect(maxHearts(profiles, ['d'])).toBe(5)
    expect(maxHearts(profiles, [])).toBe(99)
    expect(maxHearts(profiles)).toBe(99)
  })
})
