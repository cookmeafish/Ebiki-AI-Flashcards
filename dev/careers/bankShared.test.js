// Shared cards in the BUILD (plan docs/plans/2026-12-14-bank-shared-cards.md): bank/shared.json names, per card, the
// earlier objective's cards whose questions count toward it. The build passes it to C22, records it on the card's
// manifest entry (`shared`, in place of `short`), and the shipped check reads it back from the manifest.
// The invented beekeeping fixture, turned in memory into two objectives: the Escape board card moves to an earlier
// objective 7.0, and the Queen excluder card in 7.1 shares it.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { buildBank, questionHash, validateShipped } from './bankBuild.mjs'
import { outlineGrams, verbatimProblems } from './verbatim.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const FIX = path.join(HERE, 'fixtures', 'beekeeping-fixture')
const read = (f) => JSON.parse(fs.readFileSync(path.join(FIX, f), 'utf8'))
const EXCLUDER = 'i7-1-a1c3e5f7'
const ESCAPE = 'i7-1-b2d4f6a8'
const PASSES = ['p1', 'p2', 'p2b', 'p3', 'p4', 'oversight']
const stampAll = (qs) => Object.fromEntries(qs.map((q) => [q.id, Object.fromEntries(PASSES.map((p) => [p, questionHash(q)]))]))

function twoObjectives({ shared = { [EXCLUDER]: [ESCAPE] }, short = null } = {}) {
  const pkg = read('beekeeping-fixture.json')
  const area = pkg.areas[0]
  area.sections = [{ id: '7.0', title: 'Clear bees from a box', short: 'Clearing', brief: area.sections[0].brief }, ...area.sections]
  area.lessons = [{ section: '7.0', title: 'Clearing a box', itemIds: [ESCAPE] }, { ...area.lessons[0], itemIds: [EXCLUDER] }]
  area.items = area.items.map((it) => (it.id === ESCAPE ? { ...it, section: '7.0' } : it))
  const all = read('bank/7-1.json')
  // The earlier card's level 1 questions may not name the LATER card (lesson order): those options become a non-card.
  const early = all.filter((q) => q.item === ESCAPE).map((q) => ({
    ...q, obj: '7.0',
    options: q.options.map((o) => (q.level === 1 && o.item === EXCLUDER ? { ...o, item: null, t: o.t.replace(/queen excluder/i, (m) => (m[0] === 'Q' ? 'Hive stand' : 'hive stand')) } : o)),
  }))
  const later = all.filter((q) => q.item === EXCLUDER)
  const shortReasons = short || { [ESCAPE]: read('bank/short.json')[ESCAPE] }
  return {
    courseId: 'beekeeping-fixture', pkg,
    sources: { '7-0.json': early, '7-1.json': later },
    stamps: { '7-0.json': stampAll(early), '7-1.json': stampAll(later) },
    chapters: fs.readdirSync(path.join(FIX, 'knowledge')).map((name) => ({ name, text: fs.readFileSync(path.join(FIX, 'knowledge', name), 'utf8') })),
    findCopies: (texts) => verbatimProblems(texts, outlineGrams(fs.readFileSync(path.join(FIX, 'outline.md'), 'utf8'))),
    allowShort: true, shortReasons, shared,
  }
}
const c22 = (r) => r.problems.filter((p) => p.startsWith('C22'))

describe('the build with bank/shared.json', () => {
  it('a card sharing an earlier card builds clean, with no short reason of its own', () => {
    const r = buildBank(twoObjectives())
    expect(r.problems).toEqual([])
  })
  it('the manifest records `shared` on the card, and no `short`', () => {
    const r = buildBank(twoObjectives())
    const card = r.manifest.objectives['7.1'].cards[EXCLUDER]
    expect(card.shared).toEqual([ESCAPE])
    expect(card).not.toHaveProperty('short')
    expect(r.manifest.objectives['7.0'].cards[ESCAPE].short).toBeTruthy()
  })
  it('without shared.json the same card fails C22 (6 questions, no reason)', () => {
    expect(c22(buildBank(twoObjectives({ shared: {} }))).some((p) => p.includes(EXCLUDER))).toBe(true)
  })
  it('a card in both shared.json and short.json fails', () => {
    const f = twoObjectives({ short: { [ESCAPE]: read('bank/short.json')[ESCAPE], [EXCLUDER]: read('bank/short.json')[EXCLUDER] } })
    expect(c22(buildBank(f)).some((p) => p.includes('listed in both shared.json and short.json'))).toBe(true)
  })
  it('sharing a card of a LATER objective fails', () => {
    expect(c22(buildBank(twoObjectives({ shared: { [ESCAPE]: [EXCLUDER] } }))).some((p) => p.includes('which is not a card with questions in an earlier objective'))).toBe(true)
  })
})

describe('the shipped check reads `shared` from the manifest', () => {
  const f = twoObjectives()
  const r = buildBank(f)
  it('what the build ships passes', () => {
    expect(validateShipped({ manifest: r.manifest, files: r.files, pkg: f.pkg })).toEqual([])
  })
  it('a manifest hand-edited to drop `shared` fails', () => {
    const m = JSON.parse(JSON.stringify(r.manifest))
    delete m.objectives['7.1'].cards[EXCLUDER].shared
    expect(validateShipped({ manifest: m, files: r.files, pkg: f.pkg }).some((p) => p.includes(EXCLUDER))).toBe(true)
  })
  it('a manifest hand-edited to share a later card fails', () => {
    const m = JSON.parse(JSON.stringify(r.manifest))
    m.objectives['7.0'].cards[ESCAPE] = { ...m.objectives['7.0'].cards[ESCAPE], shared: [EXCLUDER] }
    expect(validateShipped({ manifest: m, files: r.files, pkg: f.pkg }).length).toBeGreaterThan(0)
  })
})
