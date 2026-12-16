// The standing rule (2026-12-13): every change to how data is stored ships a safe, tested conversion, listed in
// DATA_CONVERSIONS with its backup, undo, fixture check and plan. See dataConversions.js.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { DATA_CONVERSIONS } from './dataConversions.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const walk = (dir, out = []) => {
  for (const n of fs.readdirSync(path.join(ROOT, dir))) {
    const rel = path.join(dir, n)
    if (fs.statSync(path.join(ROOT, rel)).isDirectory()) walk(rel, out)
    else if (/\.(m?js|jsx)$/.test(n) && !/\.test\./.test(n)) out.push(rel.split(path.sep).join('/'))
  }
  return out
}
const SOURCES = [...walk('src'), ...walk('scripts'), 'vite.config.js']
const listed = new Set(DATA_CONVERSIONS.flatMap((c) => [...c.files, c.undo.command]))

describe('every one-time data conversion is listed and ships what the rule asks', () => {
  it('each conversion says what an older build does with its data (the update rollback reads it)', async () => {
    for (const c of DATA_CONVERSIONS) expect(['reads', 'refuses'], `${c.id}.olderBuild`).toContain(c.olderBuild)
    // The guard reads the file as TEXT (it runs from a copy, without importing app code): it must see the same.
    const { parseConversions } = await import('../../scripts/updateRollback.mjs')
    const parsed = parseConversions(fs.readFileSync(path.join(ROOT, 'src/server/dataConversions.js'), 'utf8'))
    expect(parsed.map((c) => [c.id, c.olderBuild, c.marker])).toEqual(DATA_CONVERSIONS.map((c) => [c.id, c.olderBuild, c.marker]))
  })
  it('each listed conversion names every part, and every part exists', () => {
    for (const c of DATA_CONVERSIONS) {
      for (const k of ['id', 'since', 'what', 'marker', 'fixtureCheck', 'plan']) expect(c[k], `${c.id}.${k}`).toBeTruthy()
      expect(c.tests.length, `${c.id} has tests`).toBeGreaterThan(0)
      for (const f of [...c.files, ...c.tests, c.undo.settings, c.undo.command, c.fixtureCheck, c.plan]) {
        expect(fs.existsSync(path.join(ROOT, f)), `${c.id}: ${f} exists`).toBe(true)
      }
      expect(fs.readFileSync(path.join(ROOT, c.fixtureCheck), 'utf8'), `${c.id}: the fixture check runs the real app`).toMatch(/EBIKI_DATA_DIR/)
    }
  })

  // The owner (2026-12-13): "make sure it works regardless of how many versions behind the user is". Every
  // conversion's fixture check jumps STRAIGHT to the newest from every stored shape a release ever wrote, in one
  // start (the older conversions chained in front of it): the earliest single-format ankiformat.json, its profiles
  // list, its modes list, the mode-folder releases, plus broken and read-only folders. A shape added later joins
  // FIXTURE_ERAS and every check. And the fixture check holds the conversion SILENT when it works.
  const FIXTURE_ERAS = {
    'single format (1.0 era, no modes)': /'ankiformat\.json': \{ ankiDeck:[^}]*fields:/,
    'profiles list': /'ankiformat\.json': \{ profiles:/,
    'modes list in ankiformat.json': /'ankiformat\.json': \{ modes:/,
    'mode folders, 1.50': /'era-1\.50'/,
    'mode folders, 1.73 (string ids, a map, a tombstone)': /'era-1\.73'/,
    'mode folders, 1.79 and later': /'era-1\.79'/,
    'broken folder (corrupt, BOM, no id, unreadable chat)': /'broken'/,
    'read-only folder': /readonly: true/,
  }
  // A conversion of a FEATURE's stored shape (fixtureKind) is proven on every shape that feature ever saved instead:
  // for a Legends map, every stage a course can be in when the new build first opens it, a course a build of the
  // first layout saved, a parked one, a damaged one, one from a newer build, and a read-only folder. The
  // data-folder eras above are the deck move's (its check runs them, and it runs first at every start).
  const FIXTURE_ERAS_BY_KIND = {
    'legends-map': {
      'a course nobody started': /'course-fresh'/,
      'a course stopped inside a Part, before the new split': /'course-mid-part'/,
      'a course past the split point': /'course-past-split'/,
      'a Part whose guardian is beaten': /'course-guardian-beaten'/,
      'an island cleared': /'course-island-cleared'/,
      'the final raid open': /'course-final-open'/,
      'a parked course': /'course-parked'/,
      'a course of the first layout (objectives, checkpoints)': /'course-layout-1'/,
      'a damaged map file': /'course-corrupt'/,
      'a map from a newer build': /'course-newer'/,
      'read-only folder': /readonly: true/,
    },
  }
  it('each fixture check covers a jump from EVERY older release shape, and checks the conversion is silent', () => {
    for (const c of DATA_CONVERSIONS) {
      const src = fs.readFileSync(path.join(ROOT, c.fixtureCheck), 'utf8')
      const eras = c.fixtureKind ? FIXTURE_ERAS_BY_KIND[c.fixtureKind] : FIXTURE_ERAS
      expect(eras, `${c.id}: unknown fixtureKind ${c.fixtureKind}`).toBeTruthy()
      for (const [era, re] of Object.entries(eras)) expect(src, `${c.id}: no fixture for ${era}`).toMatch(re)
      expect(src, `${c.id}: the fixture check does not hold the conversion silent on success`).toMatch(/SILENT when it works/)
    }
  })

  it('a migration file nobody listed fails (a new conversion must be registered with its backup, undo and check)', () => {
    const unlisted = SOURCES.filter((f) => /migrat/i.test(path.basename(f)) && !listed.has(f))
    expect(unlisted).toEqual([])
  })

  it('a *_MARKER constant in a file nobody listed fails', () => {
    const unlisted = SOURCES.filter((f) => f !== 'vite.config.js' && /export const [A-Z_]*MARKER\b/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')) && !listed.has(f))
    expect(unlisted).toEqual([])
  })
})
