// RAID DRAFTS with a STAGED FIXTURE: a throwaway draft exists only in this test (vi.mock of raidDrafts.js), never in
// the shipped list. It proves the staging rule: a draft reaches the content list (RAID_ART: the asset view, art, the
// content tests) and its test fight, but never the roster, the progression, a stored raid state, the raid hero, the
// power unlocks or Help's roster.
import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

vi.mock('./raidDrafts', () => ({ RAID_DRAFTS: ['zzfixturedraft'] }))
// A staged family tree topped by the draft and made from a GAME boss (hydra): Help's roster must not name it.
vi.mock('./families', async (importOriginal) => {
  const real = await importOriginal()
  return { ...real, FAMILY_TREES: [...real.FAMILY_TREES, { id: 'zzFixtureTree', top: 'zzfixturedraft', links: { zzfixturedraft: ['hydra', 'crystal'] } }] }
})

const { RAID_DRAFTS, RAID_ART, RAID_ORDER, RAID_ROSTER, RAID_MOTIFS, RAID_ABILITY, isRaidMotif, isRaidArt, isRaidDraft,
  raidBossNumber, raidBossIndex, newRaidState, nextBossIndex, raidMotif, shapeRaid, testRaidState, raidAttemptOutcome,
  siegeProfile, raidToday } = await import('./raid')
const { raidProfile, MAX_HEARTS, RAID_PROFILES } = await import('./raidProfiles')
const { raidHeroState } = await import('./heroState')
const { POWERS, POWER_IDS } = await import('./powers')
const { raidCatalogText, bestiaryHelpText, familyOf, raidBossName } = await import('./bestiaryHelp')
const { artUrl } = await import('./art')
const { familyKind } = await import('./families')
const { makeT } = await import('../../i18n')

const D = 'zzfixturedraft'
const DATE = '2026-12-06'

describe('a staged draft (fixture)', () => {
  it('is a draft with content, never in the roster or the progression', () => {
    expect(RAID_DRAFTS).toEqual([D])
    expect(RAID_ART).toEqual([...RAID_ORDER, D])
    expect(RAID_ROSTER).not.toContain(D)
    expect(RAID_ORDER).not.toContain(D)
    expect(RAID_MOTIFS).not.toContain(D)
    expect(isRaidMotif(D)).toBe(false)
    expect(isRaidArt(D)).toBe(true)
    expect(isRaidDraft(D)).toBe(true)
    expect(raidBossNumber(D)).toBe(0)
    expect(raidBossIndex(D)).toBe(-1)
    expect(D in RAID_ABILITY).toBe(true)
  })
  it('content lookups know it: its art file, its family kind', () => {
    expect(artUrl('raids', D)).toBe(`/assets/legends/raids/${D}.svg`)
    expect(familyKind(D)).toBe('raids')
  })
  it('the rotation never brings it out: a new raid and every next boss are game bosses, all of them in turn', () => {
    let s = newRaidState()
    expect(raidMotif(s)).toBe(RAID_ORDER[0])
    const seen = []
    let i = s.boss
    for (let k = 0; k < RAID_ORDER.length; k++) { seen.push(RAID_ROSTER[i]); i = nextBossIndex(i) }
    expect(seen).toEqual(RAID_ORDER)
    for (let b = 0; b < RAID_ROSTER.length + 3; b++) expect(raidMotif({ boss: b })).not.toBe(D)
  })
  it('its test fight is a fresh siege of the draft itself, with its own profile', () => {
    const t = testRaidState(D, DATE, 12)
    const p = raidProfile(D)
    expect(t.siege).toMatchObject({ draft: D, hp: p.hp, hearts: p.hearts, damage: 0 })
    expect(t.day).toMatchObject({ hp: p.hp, damage: 0 })
    expect(siegeProfile(t.siege).motif).toBe(D)
  })
  it('its test fight writes NO stored raid state, win or loss, and pays nothing', () => {
    const stored = { boss: raidBossIndex('titan'), day: { date: DATE, hp: 40, damage: 9, attempts: 1, won: false }, trophies: [{ motif: 'chronos', date: '2026-12-01' }], siege: { boss: raidBossIndex('titan'), hp: 40, damage: 9, hearts: 3, date: DATE }, powers: [] }
    const before = JSON.stringify(stored)
    const hp = raidProfile(D).hp
    const win = raidAttemptOutcome(stored, { date: DATE, damage: hp, test: D, motif: D, due: 12 })
    expect(win).toMatchObject({ state: null, won: true, firstWin: false })
    const lost = raidAttemptOutcome(stored, { date: DATE, damage: 4, livesLost: raidProfile(D).hearts, test: D, motif: D, due: 12 })
    expect(lost).toMatchObject({ state: null, won: false, firstWin: false, fell: true, rallied: Math.floor(4 * raidProfile(D).rules.rallyShare) })
    const partial = raidAttemptOutcome(null, { date: DATE, damage: 1, livesLost: 0, test: D, due: 12 })
    expect(partial).toMatchObject({ state: null, won: false, fell: false, rallied: 0 })
    expect(JSON.stringify(stored)).toBe(before)
  })
  it("a draft's test-fight outcome agrees with applyRaidAttempt (its twin) on a game boss, scaled to each profile", () => {
    const outcome = (m, scale) => {
      const p = raidProfile(m)
      const { damage, livesLost } = scale(p)
      return { o: raidAttemptOutcome(null, { date: DATE, damage, livesLost, test: m, motif: m, due: 12 }), damage, p }
    }
    const cases = [
      (p) => ({ damage: p.hp, livesLost: 0 }), // a win
      (p) => ({ damage: p.hp + 5, livesLost: p.hearts }), // overkill wins even with every heart gone
      (p) => ({ damage: 4, livesLost: p.hearts }), // fell: the boss rallies
      (p) => ({ damage: 4, livesLost: p.hearts - 1 }), // wounded, still standing
      (p) => ({ damage: 0, livesLost: 0 }),
    ]
    for (const scale of cases) {
      const g = outcome('titan', scale)
      const d = outcome(D, scale)
      expect(d.o.won).toBe(g.o.won)
      expect(d.o.fell).toBe(g.o.fell)
      expect(d.o.rallied > 0).toBe(g.o.rallied > 0)
      if (g.o.fell) {
        expect(g.o.rallied).toBe(Math.floor(g.damage * g.p.rules.rallyShare))
        expect(d.o.rallied).toBe(Math.floor(d.damage * d.p.rules.rallyShare))
      }
    }
  })
  it('a stored state never carries a draft: shapeRaid drops a test siege\'s draft marker', () => {
    const t = testRaidState(D, DATE, 12)
    const shaped = shapeRaid({ ...t, powers: [] })
    expect(shaped.siege && shaped.siege.draft).toBeFalsy()
    expect(raidMotif(shaped)).not.toBe(D)
    expect(raidToday(t, DATE, 12).siege?.draft).toBeFalsy()
  })
  it('the raid hero, the power unlocks and the stored hearts clamp never count it', () => {
    const h = raidHeroState({ stored: null, date: DATE, due: 9 })
    expect(h.total).toBe(RAID_ORDER.length)
    expect(h.motif).not.toBe(D)
    expect(Math.max(...POWER_IDS.map((id) => POWERS[id].unlock))).toBeLessThanOrEqual(RAID_ORDER.length)
    expect(MAX_HEARTS).toBe(Math.max(...RAID_ROSTER.filter((m) => RAID_PROFILES[m]).map((m) => RAID_PROFILES[m].hearts)))
  })
  it("Help's roster never names it; the bestiary (asset view) shows it as a DRAFT", () => {
    const t = makeT('en')
    const catalog = raidCatalogText({ t })
    expect(catalog).not.toContain(D)
    expect(catalog.length).toBeGreaterThan(100) // the catalog was built
    const shown = bestiaryHelpText({ t, tab: 'raids', motif: D })
    expect(shown).toContain('DRAFT')
    expect(shown).toContain(`Raid bosses (${RAID_ORDER.length} + 1 draft(s))`)
    expect(bestiaryHelpText({ t, tab: 'raids', testFight: D })).toContain('TEST FIGHT against raid boss DRAFT')
  })
  it("a draft's family tree stays out of Help's roster, even for the game boss it is made from", () => {
    const t = makeT('en')
    const treeName = 'zzFixtureTree' // no lg_famTree_ text: Help names the tree by its id
    for (const compact of [false, true]) {
      const catalog = raidCatalogText({ t, max: compact ? 3600 : 5800 })
      expect(catalog).toContain(raidBossName(t, 'hydra')) // the game boss is still listed
      expect(catalog).not.toContain(D)
      expect(catalog).not.toContain('zzFixtureTree')
      expect(catalog).not.toContain(treeName)
      expect(catalog).not.toContain('lg_famTree_zzFixtureTree')
    }
    expect(familyOf('hydra').trees.map((tr) => tr.id)).not.toContain('zzFixtureTree')
    // The asset view (bestiary) may show it.
    expect(familyOf('hydra', { drafts: true }).trees.map((tr) => tr.id)).toContain('zzFixtureTree')
    expect(bestiaryHelpText({ t, tab: 'raids', motif: 'hydra' })).toContain(treeName)
    expect(bestiaryHelpText({ t, tab: 'raids', motif: D })).toContain(treeName)
  })
  // This guards the WIRING only (RaidRun.jsx's source still routes a draft's test fight around the stored raid); the
  // behaviour itself is proven above on raid.js (testRaidState, raidAttemptOutcome).
  it('RaidRun accepts a draft as a test fight (and its test fight reads and writes no stored raid)', () => {
    const src = readFileSync(fileURLToPath(new URL('./RaidRun.jsx', import.meta.url)), 'utf8')
    expect(src).toMatch(/const testMotif = test && isRaidArt\(test\.motif\)/)
    expect(src).toMatch(/const r = testMotif \? \{ ok: true, value: null \} : await readRaid\(modeId\)/)
    expect(src).toMatch(/if \(testMotif\) outcome = raidAttemptOutcome\(null, \{ \.\.\.opts, test: testMotif \}\)/)
    expect(src).toMatch(/const motif = testMotif \|\| \(raid \? raidMotif\(raid\)/)
  })
})
