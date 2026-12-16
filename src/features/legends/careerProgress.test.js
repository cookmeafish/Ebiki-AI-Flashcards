// The course's progress unit (./careerProgress.js): lessons, guardians, Exam ready, the hero, the parts of an island,
// on the REAL shipped course package and on an older layout-1 course.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { shapePackage, buildCareerMap, isFinalArea, addMidBosses, isMid, CAREER_LAYOUT, CAREER } from './career'
import { normalizeMap, PASS } from './map'
import { cheatCompleteNode, cheatCompleteArea } from './cheats'
import { islandProgress, examReady, courseHero, islandParts, finalFacts, journeyLineKey, islandAccent, lessonsOf, topicsLine, acronymFacts, courseCards, islandNumber, courseNotice, noticeSeenPatch, GUARDIAN_WEIGHT, ISLAND_BOSS_WEIGHT, MID_WEIGHT, MINUTES } from './careerProgress'

const PKG = shapePackage(JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701.json'), 'utf8')))
const fresh = () => normalizeMap(buildCareerMap(PKG, { modeId: 7, subject: { name: 'Course' } }, 1000))
const islands = (m) => m.areas.filter((a) => !isFinalArea(a))
// Finish the first `k` lessons of island `ai` in order (as a learner would).
const doLessons = (m, ai, k) => {
  let map = m
  for (let i = 0; i < k; i++) {
    const a = islands(map)[ai]
    const n = lessonsOf(a).find((x) => x.status === 'open')
    map = cheatCompleteNode(map, a.id, n.id, 1000)
  }
  return map
}

describe('islandProgress', () => {
  it('counts every island of the package: lessons, guardians, cards, topics, weight, hours', () => {
    const m = fresh()
    expect(islands(m)).toHaveLength(PKG.areas.length)
    for (const a of islands(m)) {
      const p = islandProgress(a, m)
      expect(p.lessons).toBeGreaterThan(10)
      expect(p.lessonsDone).toBe(0)
      expect(p.guardians).toBeGreaterThan(0)
      expect(p.boss?.stage).toBe('raid')
      expect(p.cards).toBeGreaterThan(50)
      expect(p.cards).toBe(a.items.filter((it) => it.kind !== 'brief' && it.kind !== 'acronym').length)
      expect(p.topics.length).toBe(a.sections.length)
      expect(p.weight).toBe(a.weight)
      expect(p.hours).toBeGreaterThanOrEqual(1)
    }
  })
  it('the island you are on is "here", a started one "started", others "new"', () => {
    let m = doLessons(fresh(), 1, 2) // island 2 started first: it is the current one
    m = doLessons(m, 0, 1)
    const states = islands(m).map((a) => islandProgress(a, m))
    expect(states[0].state).toBe('here') // the first island with progress
    expect(states[1].state).toBe('started')
    expect(states[2].state).toBe('new')
  })
  it('cards learned are the cards of finished lessons; a topic is done once all its lessons are', () => {
    const m = doLessons(fresh(), 0, 3)
    const a = islands(m)[0]
    const p = islandProgress(a, m)
    const taught = new Set(lessonsOf(a).filter((n) => n.status === 'done').flatMap((n) => n.itemIds))
    expect(p.cardsLearned).toBe(a.items.filter((it) => taught.has(it.id) && it.kind !== 'brief').length)
    expect(p.cardsLearned).toBeGreaterThan(0)
    expect(p.topics.every((x) => x.done === false || lessonsOf(a).filter((n) => n.section === x.id).every((n) => n.status === 'done'))).toBe(true)
  })
  it('a cleared island says cleared', () => {
    const m0 = fresh()
    const m = cheatCompleteArea(m0, islands(m0)[2].id, 1000)
    expect(islandProgress(islands(m)[2], m).state).toBe('cleared')
  })
})

describe('examReady', () => {
  it('starts at 0 and never claims 100 with something left', () => {
    expect(examReady(fresh()).pct).toBe(0)
    let m = fresh()
    for (const a of islands(m).slice(0, 4)) m = cheatCompleteArea(m, a.id, 1000)
    const r = examReady(m)
    expect(r.pct).toBeGreaterThan(50)
    expect(r.pct).toBeLessThan(100)
  })
  it('weighs an island by its share of the exam', () => {
    const m0 = fresh()
    const small = islands(m0).reduce((a, b) => (a.weight <= b.weight ? a : b))
    const big = islands(m0).reduce((a, b) => (a.weight >= b.weight ? a : b))
    expect(examReady(cheatCompleteArea(m0, big.id, 1)).pct).toBeGreaterThan(examReady(cheatCompleteArea(m0, small.id, 1)).pct)
  })
  it('totals lessons and guardians over the islands', () => {
    const m = doLessons(fresh(), 0, 5)
    const r = examReady(m)
    expect(r.lessonsDone).toBe(5)
    expect(r.lessons).toBe(islands(m).reduce((s, a) => s + lessonsOf(a).length, 0))
    expect(r.guardians).toBe(islands(m).reduce((s, a) => s + islandProgress(a).guardians, 0))
    expect(GUARDIAN_WEIGHT).toBeGreaterThan(1)
    expect(ISLAND_BOSS_WEIGHT).toBeGreaterThan(GUARDIAN_WEIGHT)
  })
})

describe('courseHero', () => {
  it('a brand-new course starts at lesson 1 with its cards and meanings', () => {
    const h = courseHero(fresh())
    expect(h.kind).toBe('lesson')
    expect(h.fresh).toBe(true)
    expect(h.lessonNo).toBe(1)
    expect(h.cards.length).toBeGreaterThan(0)
    expect(h.cards.every((c) => c.front && typeof c.meaning === 'string')).toBe(true)
    expect(h.minutes).toBeGreaterThanOrEqual(3)
    // The next boss of either kind: island 1's first Part is split, so its mini guardian, after the first leg.
    expect(h.guardian?.node.stage).toBe('mid')
    expect(h.guardian.mid).toBe(true)
    expect(h.guardian.lessonsAway).toBe(lessonsOf(islands(fresh())[0]).filter((n) => n.region === 'r1' && n.leg === 1).length)
  })
  it('mid course: the next lesson number on its island, not fresh', () => {
    const h = courseHero(doLessons(fresh(), 0, 4))
    expect(h.fresh).toBe(false)
    expect(h.lessonNo).toBe(5)
  })
  it('everything done: no hero; the final exam opens', () => {
    let m = fresh()
    for (const a of islands(m)) m = cheatCompleteArea(m, a.id, 1000)
    m = normalizeMap(m)
    const f = finalFacts(m)
    expect(f.locked).toBe(false)
    expect(f.beaten).toBe(f.of)
    expect(examReady(m).pct).toBe(99) // the final exam is still to do
    expect(examReady(m).finalLeft).toBe(true) // the home says the last step is the final
    expect(courseHero(m)?.kind ?? 'final').toBe('final')
  })
  it('the final exam says its size and lives from the course data, never invented', () => {
    const f = finalFacts(fresh())
    expect(f.questions).toBe(CAREER.finalQuestions)
    // Lives = misses allowed + 1, from the share of right answers a fight needs (PASS.boss).
    expect(f.lives).toBe(CAREER.finalQuestions - Math.ceil(CAREER.finalQuestions * PASS.boss) + 1)
    expect(examReady(fresh()).finalLeft).toBe(false)
  })
  it('the final exam names its pass mark (right answers needed) from PASS.boss', () => {
    const f = finalFacts(fresh())
    expect(f.pass).toBe(Math.ceil(CAREER.finalQuestions * PASS.boss))
    expect(f.pass + f.lives - 1).toBe(f.questions)
  })
  it('"Your journey" says what the final needs, that it is open, or that it is beaten', () => {
    const m = fresh()
    expect(journeyLineKey(m)).toBe('lgc_journeyLine')
    const fin = m.areas.find(isFinalArea)
    const open = { ...m, areas: m.areas.map((a) => (a === fin ? { ...a, nodes: [{ ...a.nodes[0], status: 'open' }] } : a)) }
    expect(journeyLineKey(open)).toBe('lgc_journeyLineOpen')
    const done = { ...m, areas: m.areas.map((a) => (a === fin ? { ...a, nodes: [{ ...a.nodes[0], status: 'done' }] } : a)) }
    expect(journeyLineKey(done)).toBe('lgc_journeyLineDone')
    expect(journeyLineKey({ areas: [] })).toBe('lgc_journeyLine')
  })
})

describe('islandParts', () => {
  it('layout 2: regions as parts, lessons numbered across the island, each ending in its guardian', () => {
    const m = fresh()
    expect(m.career.layout).toBe(CAREER_LAYOUT)
    const a = islands(m)[0]
    const parts = islandParts(a, 'r1')
    expect(parts.length).toBe(a.regions.length)
    expect(parts[0].state).toBe('current')
    const nos = parts.flatMap((p) => p.lessons.map((l) => l.no))
    expect(nos).toEqual(nos.map((_, i) => i + 1))
    expect(parts.every((p) => p.guardian?.stage === 'region')).toBe(true)
    expect(parts[0].objectives.length).toBeGreaterThan(0)
  })
  it('layout 1 (objectives + checkpoints) still draws: objectives as parts, checkpoints as guardians', () => {
    const area = {
      id: 'x', status: 'open', sections: [{ id: '1.1', short: 'One' }, { id: '1.2', short: 'Two' }], items: [{ id: 'a', kind: 'term' }, { id: 'b', kind: 'term' }],
      nodes: [
        { id: 'x-1.1-l1', kind: 'learn', section: '1.1', itemIds: ['a'], status: 'done' },
        { id: 'x-1.1-cp', kind: 'checkpoint', section: '1.1', itemIds: ['a'], status: 'open' },
        { id: 'x-1.2-l1', kind: 'learn', section: '1.2', itemIds: ['b'], status: 'open' },
        { id: 'x-1.2-cp', kind: 'checkpoint', section: '1.2', itemIds: ['b'], status: 'locked' },
        { id: 'x-boss', kind: 'boss', itemIds: ['a', 'b'], status: 'locked' },
      ],
    }
    const parts = islandParts(area, '1.1')
    expect(parts.map((p) => p.id)).toEqual(['1.1', '1.2'])
    expect(parts[0].guardian.kind).toBe('checkpoint')
    expect(parts[0].lessonsDone).toBe(1)
    const p = islandProgress(area)
    expect(p.lessons).toBe(2)
    expect(p.guardians).toBe(2)
    expect(p.boss.id).toBe('x-boss')
  })
})

describe('acronyms and cards', () => {
  it('counts acronyms per island and course, core first; none learned on a fresh course', () => {
    const m = fresh()
    const f = acronymFacts(islands(m))
    expect(f.all).toBeGreaterThan(100)
    expect(f.core).toBeGreaterThan(0)
    expect(f.core).toBeLessThan(f.all)
    expect(f.learned).toBe(0)
    expect(f.sets).toBeGreaterThan(5)
  })
  it('a finished acronym set counts its acronyms learned', () => {
    const m0 = fresh()
    const a = islands(m0)[0]
    const set = a.nodes.find((n) => n.track === 'acr' && n.kind === 'learn')
    const m = cheatCompleteNode(m0, a.id, set.id, 1)
    const f = acronymFacts([islands(m)[0]])
    expect(f.learned).toBe(set.itemIds.length)
    expect(f.setsDone).toBe(1)
  })
  it('course cards: total, learned, in your deck', () => {
    const m = doLessons(fresh(), 0, 2)
    const c = courseCards(m)
    expect(c.total).toBe(islands(m).reduce((s, a) => s + islandProgress(a).cards, 0))
    expect(c.learned).toBe(islandProgress(islands(m)[0]).cardsLearned)
    expect(c.inDeck).toBe(0)
  })
})

describe('look helpers', () => {
  it('one accent per island, none of them the brand red; the final exam is brand', () => {
    const m = fresh()
    const acc = islands(m).map((a) => islandAccent(m, a))
    expect(new Set(acc).size).toBe(acc.length)
    expect(acc).not.toContain('brand')
    expect(islandAccent(m, m.areas.find(isFinalArea))).toBe('brand')
  })
  it('islands are numbered 1, 2, 3 on screen, never "1.0"', () => {
    const m = fresh()
    expect(islands(m).map((a) => islandNumber(m, a))).toEqual(islands(m).map((_, i) => i + 1))
  })
  it('topicsLine keeps a few topics', () => {
    expect(topicsLine([{ short: 'A' }, { short: 'B' }, { short: 'C' }], 2)).toBe('A, B')
  })
})

describe('courseNotice: the first-run intro and the "new names" note, each shown once', () => {
  const started = () => { const m = fresh(); const a = m.areas[0]; return cheatCompleteNode(m, a.id, lessonsOf(a)[0].id) }
  it('a brand-new course shows the intro; once seen, nothing', () => {
    expect(courseNotice(fresh(), {})).toBe('intro')
    expect(courseNotice(fresh(), { courseIntroSeen: true })).toBe(null)
  })
  it('a course with saved progress shows the names note instead (never the intro)', () => {
    expect(courseNotice(started(), {})).toBe('names')
    expect(courseNotice(started(), { courseNamesSeen: true })).toBe(null)
  })
  it('one who saw the intro (new names from the start) never gets the names note', () => {
    expect(courseNotice(started(), { courseIntroSeen: true })).toBe(null)
  })
  it('not a course: nothing', () => {
    expect(courseNotice({ areas: [] }, {})).toBe(null)
    expect(courseNotice(null, {})).toBe(null)
  })
  it('dismissing either marks both seen', () => {
    expect(noticeSeenPatch()).toEqual({ courseIntroSeen: true, courseNamesSeen: true })
  })
})

// MINI GUARDIANS (Task 11): Exam ready, the hero and the island's Parts.
describe('mini guardians in the course progress', () => {
  // The course as a build before minis saved it (version 2): no minis, no legs, each guardian over its whole Part.
  const legacy = (m) => {
    const { mids: _m, ...career } = m.career
    return normalizeMap({ ...m, version: 2, career, areas: m.areas.map((a) => ({ ...a, nodes: a.nodes.filter((n) => !isMid(n)).map((n) => {
      const { leg: _l, mixIds: _x, mix: _y, ...rest } = n
      return n.stage === 'region' ? { ...rest, itemIds: [...new Set(a.nodes.filter((x) => x.region === n.region && x.kind === 'learn').flatMap((x) => x.itemIds))], count: CAREER.regionQuestions } : rest
    }) })) })
  }
  // Finish a whole Part (its lessons and guardian) on an old map, without its minis.
  const finishPart = (m, ai, rid) => {
    let map = m
    const a = islands(map)[ai]
    for (const n of a.nodes.filter((x) => x.region === rid && x.kind === 'learn')) map = cheatCompleteNode(map, a.id, n.id, 1000)
    return cheatCompleteNode(map, a.id, islands(map)[ai].nodes.find((x) => x.region === rid && x.stage === 'region').id, 1000)
  }
  it('Exam ready is never lower once done Parts gain their passed minis (the plan: work already done keeps its percent)', () => {
    const states = [legacy(fresh()), finishPart(legacy(fresh()), 0, 'r1'), finishPart(finishPart(legacy(fresh()), 0, 'r1'), 1, 'r4'), cheatCompleteArea(legacy(fresh()), islands(fresh())[2].id, 1000)]
    for (const old of states) {
      const now = normalizeMap(addMidBosses(old))
      expect(examReady(now).pct).toBeGreaterThanOrEqual(examReady(old).pct)
    }
  })
  it('an optional catch-up mini (lessons done past the split) never lowers Exam ready until it is beaten', () => {
    const leg1 = lessonsOf(islands(fresh())[0]).filter((n) => n.region === 'r1' && n.leg === 1).length
    const old = doLessons(legacy(fresh()), 0, leg1 + 2)
    const now = normalizeMap(addMidBosses(old))
    const mini = islands(now)[0].nodes.find((n) => isMid(n) && n.region === 'r1')
    expect(mini).toMatchObject({ optional: true })
    expect(examReady(now).pct).toBeGreaterThanOrEqual(examReady(old).pct)
  })
  it('a passed mini counts as beaten; MID_WEIGHT is below a guardian\'s', () => {
    expect(MID_WEIGHT).toBeLessThan(GUARDIAN_WEIGHT)
    const now = normalizeMap(addMidBosses(finishPart(legacy(fresh()), 0, 'r1')))
    const p = islandProgress(islands(now)[0], now)
    expect(p.minis).toBeGreaterThan(0)
    expect(p.minisBeaten).toBe(1)
    expect(p.boss.stage).toBe('raid')
  })
  it('the hero is kind "mid" once a leg is done, with its lessons and a "mini" next line before it', () => {
    const m = fresh()
    const a = islands(m)[0]
    const leg1 = lessonsOf(a).filter((n) => n.region === 'r1' && n.leg === 1).length
    const before = courseHero(doLessons(m, 0, leg1 - 1))
    expect(before.kind).toBe('lesson')
    expect(before.guardian).toMatchObject({ mid: true, lessonsAway: 1 })
    const h = courseHero(doLessons(m, 0, leg1))
    expect(h.kind).toBe('mid')
    expect(h.node.stage).toBe('mid')
    expect(h.midLessons).toBe(leg1)
    expect(h.minutes).toBe(MINUTES.mid)
  })
  it('islandParts lists each Part\'s minis after the last lesson of their leg, with its lesson range', () => {
    const m = fresh()
    const parts = islandParts(islands(m)[1])
    const split3 = parts.find((p) => p.minis.length === 2)
    expect(split3).toBeTruthy()
    for (const mini of split3.minis) {
      const leg = split3.lessons.filter((l) => l.node.leg === mini.node.leg)
      expect(mini.after).toBe(leg.at(-1).node.id)
      expect([mini.from, mini.to]).toEqual([leg[0].no, leg.at(-1).no])
    }
    expect(parts.find((p) => p.minis.length === 0)).toBeTruthy() // the unsplit 22-card Part
    // A mini is never counted as a lesson.
    expect(parts.flatMap((p) => p.lessons).some((l) => l.node.kind === 'boss')).toBe(false)
  })
})
