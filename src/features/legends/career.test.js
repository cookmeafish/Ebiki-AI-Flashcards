// CAREER MODE (./career.js): package shape, the built map, the career ladder (islands open, objectives climb on their
// own, checkpoint after lessons, boss after every checkpoint), item sampling, and older builds never rewriting it.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { shapePackage, buildCareerMap, careerQuizItems, careerMatches, careerSampleMax, CAREERS, CAREER, CAREER_MAP_VERSION, isCareerMap, nextCareerStep, courseCtx, courseModes,
  cutRegions, careerRegions, currentRegion, regionBossesLeft, careerFight, raidLook, careerHasProgress, addAcronymTrack, ACRONYM_TIERS, ACRONYM_ORDER, acronymProgress, mustKnowCovered, pickCourseDeck, courseDeckNames, CAREER_LAYOUT, CAREER_RAID_MOTIFS, CAREER_FINAL_MOTIF, FINAL_AREA_ID } from './career'
import { splitStretches, midCount, guardianCount, addMidBosses, removeMidBosses, isMid, clearsIsland, CAREER_MID_BOSSES, CAREER_REGION_BOSSES, normalizeCareerNodes } from './career'
import { cheatCompleteNode, cheatCompleteArea, cheatResetNode } from './cheats'
import { normalizeMap, shapeMap, applyNodeResult, needsMoreAreas, needsDetail, passRatio, PASS, MAP_VERSION, MOTIFS } from './map'

const item = (id, section) => ({ id, kind: 'term', front: `Front ${id}`, back: `Back ${id}`, section })
const PKG = {
  id: 'test-course', title: 'Test course', version: '1',
  areas: [
    { id: 'd1', number: '1.0', title: 'Domain one', weight: 40, theme: 't', motif: 'castle', palette: 'original', bossName: 'Gatekeeper', story: ['s'], canDo: ['c'],
      sections: [{ id: '1.1', title: 'Objective one', short: 'One' }, { id: '1.2', title: 'Objective two', short: 'Two' }],
      items: [item('a', '1.1'), item('b', '1.1'), item('c', '1.1'), item('d', '1.2'), item('e', '1.2')],
      lessons: [{ section: '1.1', title: 'L1', itemIds: ['a', 'b'] }, { section: '1.1', title: 'L2', itemIds: ['c'] }, { section: '1.2', title: 'L3', itemIds: ['d', 'e'] }] },
    { id: 'd2', number: '2.0', title: 'Domain two', weight: 60, theme: 't', motif: 'lab', palette: 'original', bossName: 'Swarm',
      sections: [{ id: '2.1', title: 'Objective three', short: 'Three' }],
      items: [item('f', '2.1'), item('g', '2.1')],
      lessons: [{ section: '2.1', title: 'L4', itemIds: ['f', 'g'] }] },
  ],
}
const map0 = () => normalizeMap(buildCareerMap(shapePackage(PKG), { modeId: 11, subject: { name: 'Security+' } }, 1000))
const nodeOf = (map, areaId, id) => map.areas.find((a) => a.id === areaId).nodes.find((n) => n.id === `${areaId}-${id}`)
const win = (map, areaId, id) => applyNodeResult(map, areaId, `${areaId}-${id}`, { total: 10, correct: 10 }).map

describe('career package', () => {
  it('keeps a good package and refuses a broken one', () => {
    expect(shapePackage(PKG).areas).toHaveLength(2)
    expect(shapePackage({ ...PKG, areas: [{ ...PKG.areas[0], lessons: [] }] })).toBeNull()
    expect(shapePackage({ id: 'x', areas: [] })).toBeNull()
    expect(shapePackage(null)).toBeNull()
  })
  it('a lesson pointing at an unknown item drops that id', () => {
    const p = shapePackage({ ...PKG, areas: [{ ...PKG.areas[0], lessons: [{ section: '1.1', title: 'L', itemIds: ['a', 'zzz'] }] }, PKG.areas[1]] })
    expect(p.areas[0].lessons[0].itemIds).toEqual(['a'])
  })
  it('the Security+ course matches its mode by name or description', () => {
    const sec = CAREERS.find((c) => c.id === 'security-plus-sy0-701')
    expect(careerMatches(sec, { name: 'Security+' })).toBe(true)
    expect(careerMatches(sec, { name: 'Cyber', description: 'CompTIA SY0-701 prep' })).toBe(true)
    expect(careerMatches(sec, { name: 'Spanish' })).toBe(false)
  })
  it('a course never fits a language mode, even one that names it', () => {
    const sec = CAREERS.find((c) => c.id === 'security-plus-sy0-701')
    expect(careerMatches(sec, { name: 'Portuguese (Brazil)', type: 'language', isLanguage: true, description: 'Security+ terms in Portuguese' })).toBe(false)
    const modes = [
      { id: 41, name: 'Portuguese (Brazil)', type: 'language', ankiDeck: 'Português' },
      { id: 42, name: 'Cert prep', type: 'general', description: 'my sy0-701 notes', ankiDeck: 'Cert prep' },
      { id: 43, name: 'Security+', type: 'general', ankiDeck: 'Security+' },
    ]
    expect(courseModes(sec, modes).map((m) => m.id)).toEqual([43, 42]) // the mode on the course's own deck first
  })
  it('a course runs as a general subject in the app language, whatever mode holds it', () => {
    const map = { career: { id: 'security-plus-sy0-701', title: 'CompTIA Security+ SY0-701' } }
    const ctx = {
      lang: 'en',
      subject: { modeId: 41, name: 'Portuguese (Brazil)', type: 'language', isLanguage: true, learnLang: 'Portuguese', learnLangIso: 'pt', userLang: 'English', rules: 'dialect: Brazil', accents: true, grammarSlips: () => 'slips', grammarSlipList: () => [{ text: 'x' }] },
      study: { rules: () => ({ studyLanguage: 'Portuguese', quizLanguage: 'Portuguese', dialect: 'Brazil', wordHints: true, accentDrill: true, questionLadder: true }), setRules: () => true },
    }
    const c = courseCtx(ctx, map)
    expect(c.subject).toMatchObject({ modeId: 41, isLanguage: false, type: 'general', learnLang: 'English', learnLangIso: 'en', rules: '', accents: false, name: 'CompTIA Security+ SY0-701' })
    expect(c.subject.grammarSlips()).toBe('')
    expect(c.subject.grammarSlipList()).toEqual([])
    expect(c.study.rules()).toMatchObject({ studyLanguage: '', quizLanguage: '', dialect: '', wordHints: false, accentDrill: false, questionLadder: true })
    expect(c.study.setRules({ studyLanguage: 'Portuguese' })).toBe(false) // a course never writes the mode's language settings
    expect(courseCtx(ctx, { areas: [] })).toBe(ctx) // an adventure map keeps the mode as it is
  })
})

describe('the built map', () => {
  it('is a fully built career map: per island its regions (lessons, then the region boss), weak spots, the raid; then the final raid', () => {
    const m = map0()
    expect(isCareerMap(m)).toBe(true)
    expect(m.version).toBe(2) // no Part long enough for a mini: version 2 (3 only with minis)
    expect(m.career.layout).toBe(CAREER_LAYOUT)
    expect(m.areas.every((a) => a.detailed)).toBe(true)
    expect(m.areas.map((a) => a.id)).toEqual(['d1', 'd2', FINAL_AREA_ID])
    expect(m.areas[0].nodes.map((n) => `${n.kind}${n.stage ? `:${n.stage}` : ''}`)).toEqual(['learn', 'learn', 'learn', 'boss:region', 'weak', 'boss:raid'])
    expect(m.areas[0].bossName).toBe('Gatekeeper')
    expect(nodeOf(m, 'd1', 'r1-boss').itemIds).toEqual(['a', 'b', 'c', 'd', 'e'])
    expect(nodeOf(m, 'd1', 'boss')).toMatchObject({ stage: 'raid', motif: CAREER_RAID_MOTIFS[0], count: CAREER.raidQuestions })
    expect(nodeOf(m, 'd2', 'boss').motif).toBe(CAREER_RAID_MOTIFS[1])
    const final = m.areas.at(-1)
    expect(final).toMatchObject({ final: true, status: 'locked', items: [] })
    expect(final.nodes).toHaveLength(1)
    expect(final.nodes[0]).toMatchObject({ kind: 'boss', stage: 'final', motif: CAREER_FINAL_MOTIF, status: 'locked' })
  })
  it('is ready to show AS BUILT: every region\'s first lesson open without normalizing (the store caches what is written)', () => {
    const raw = buildCareerMap(shapePackage(PKG), { modeId: 11, subject: { name: 'Security+' } })
    const n = (aid, id) => raw.areas.find((a) => a.id === aid).nodes.find((x) => x.id === `${aid}-${id}`).status
    expect([n('d1', '1.1-l1'), n('d2', '2.1-l1')]).toEqual(['open', 'open'])
    expect([n('d1', '1.1-l2'), n('d1', 'r1-boss'), n('d1', 'boss')]).toEqual(['locked', 'locked', 'locked'])
  })
  it('a saved course reads back whole (regions, stages, the final raid area with no items)', () => {
    const raw = buildCareerMap(shapePackage(PKG), { modeId: 11, subject: { name: 'Security+' } })
    const back = shapeMap(JSON.parse(JSON.stringify(raw)))
    expect(back.areas.map((a) => a.id)).toEqual(['d1', 'd2', FINAL_AREA_ID])
    expect(back.areas.at(-1)).toMatchObject({ final: true, status: 'locked' })
    expect(back.areas.at(-1).nodes[0]).toMatchObject({ stage: 'final', motif: CAREER_FINAL_MOTIF, count: CAREER.finalQuestions })
    expect(back.areas[0].regions).toEqual([{ id: 'r1', n: 1, sections: ['1.1', '1.2'] }])
    expect(back.areas[0].nodes.find((n) => n.stage === 'region')).toMatchObject({ region: 'r1', count: CAREER.regionQuestions }) // an unsplit Part keeps its guardian as it was
    expect(back.career.layout).toBe(CAREER_LAYOUT)
  })
  it('never needs AI detail or extra areas', () => {
    const m = map0()
    expect(needsDetail(m)).toEqual([])
    expect(needsMoreAreas(m)).toBe(false)
  })
})

describe('regions are fair (balanced by NEW THINGS, never by lesson count)', () => {
  const L = (section, n, i) => ({ section, title: `${section}-${i}`, itemIds: Array.from({ length: n }, (_, k) => `${section}-${i}-${k}`) })
  it('a lesson-heavy stretch of 1-item lessons and a few 4-item lessons end up with about the same number of items', () => {
    const sections = [{ id: 's1' }, { id: 's2' }, { id: 's3' }]
    const lessons = [...Array.from({ length: 30 }, (_, i) => L('s1', 1, i)), ...Array.from({ length: 8 }, (_, i) => L('s2', 4, i)), ...Array.from({ length: 10 }, (_, i) => L('s3', 3, i))]
    const regions = cutRegions(sections, lessons, { target: 30 })
    const sizes = regions.map((r) => r.reduce((n, l) => n + l.itemIds.length, 0))
    expect(sizes.reduce((a, b) => a + b, 0)).toBe(92)
    expect(regions).toHaveLength(3)
    for (const n of sizes) { expect(n).toBeGreaterThanOrEqual(24); expect(n).toBeLessThanOrEqual(38) }
    expect(regions.flat()).toEqual(lessons) // every lesson once, in order
  })
  it('cuts where an objective ends when that is about as fair', () => {
    const sections = [{ id: 's1' }, { id: 's2' }]
    const lessons = [...Array.from({ length: 10 }, (_, i) => L('s1', 3, i)), ...Array.from({ length: 9 }, (_, i) => L('s2', 3, i))]
    const regions = cutRegions(sections, lessons, { target: 30 })
    expect(regions.map((r) => [...new Set(r.map((l) => l.section))])).toEqual([['s1'], ['s2']])
  })
  it('the shipped Security+ course: every region holds 20 to 40 new things', () => {
    const pkg = shapePackage(JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701.json'), 'utf8')))
    let count = 0
    for (const a of pkg.areas) {
      const regions = cutRegions(a.sections, a.lessons)
      count += regions.length
      expect(regions.flat()).toHaveLength(a.lessons.length)
      for (const r of regions) {
        const items = r.reduce((n, l) => n + l.itemIds.length, 0)
        expect(items).toBeGreaterThanOrEqual(20)
        expect(items).toBeLessThanOrEqual(40)
      }
    }
    expect(count).toBeGreaterThanOrEqual(20) // many bosses per course, not five
  })
})

describe('the career ladder', () => {
  // A course with two regions in island d1 (target 2 new things per region).
  const BIG = { ...PKG, areas: [{ ...PKG.areas[0] }, PKG.areas[1]] }
  const twoRegions = () => {
    const pkg = shapePackage(BIG)
    const m = buildCareerMap(pkg, { modeId: 11, subject: { name: 'Security+' } }, 1000)
    // rebuild d1's regions by hand: r1 = objective 1.1, r2 = objective 1.2
    const a = m.areas[0]
    a.regions = [{ id: 'r1', n: 1, sections: ['1.1'] }, { id: 'r2', n: 2, sections: ['1.2'] }]
    a.nodes = [
      { ...nodeOf(m, 'd1', '1.1-l1'), region: 'r1' }, { ...nodeOf(m, 'd1', '1.1-l2'), region: 'r1' },
      { ...nodeOf(m, 'd1', 'r1-boss'), region: 'r1', itemIds: ['a', 'b', 'c'] },
      { ...nodeOf(m, 'd1', '1.2-l1'), region: 'r2', status: 'locked' },
      { ...nodeOf(m, 'd1', 'r1-boss'), id: 'd1-r2-boss', region: 'r2', itemIds: ['d', 'e'] },
      nodeOf(m, 'd1', 'weak'), nodeOf(m, 'd1', 'boss'),
    ]
    return normalizeMap(m)
  }
  it('every island is open; every region starts on its first lesson; region bosses, weak spots and the raid wait; the final raid is locked', () => {
    const m = twoRegions()
    expect(m.areas.map((a) => a.status)).toEqual(['open', 'open', 'locked'])
    expect(nodeOf(m, 'd1', '1.1-l1').status).toBe('open')
    expect(nodeOf(m, 'd1', '1.2-l1').status).toBe('open') // a later region is reachable at once
    expect(nodeOf(m, 'd1', '1.1-l2').status).toBe('locked')
    expect(nodeOf(m, 'd1', 'r1-boss').status).toBe('locked')
    expect(nodeOf(m, 'd1', 'boss').status).toBe('locked')
    expect(nodeOf(m, 'd1', 'weak').status).toBe('locked')
  })
  it('a region boss opens after its region\'s last lesson and never clears the island; the raid opens after EVERY region boss and clears it', () => {
    let m = twoRegions()
    m = win(win(m, 'd1', '1.1-l1'), 'd1', '1.1-l2')
    expect(nodeOf(m, 'd1', 'r1-boss').status).toBe('open')
    expect(nodeOf(m, 'd1', 'r2-boss').status).toBe('locked')
    const r1 = applyNodeResult(m, 'd1', 'd1-r1-boss', { total: 15, correct: 14, outcome: 'won' })
    expect(r1.passed).toBe(true)
    expect(r1.areaDone).toBe(false)
    m = r1.map
    expect(nodeOf(m, 'd1', 'boss').status).toBe('locked') // region 2 is not cleared yet
    m = win(m, 'd1', '1.2-l1')
    m = applyNodeResult(m, 'd1', 'd1-r2-boss', { total: 15, correct: 15, outcome: 'won' }).map
    expect(nodeOf(m, 'd1', 'boss').status).toBe('open')
    expect(nodeOf(m, 'd1', 'weak').status).toBe('open')
    const r = applyNodeResult(m, 'd1', 'd1-boss', { total: 25, correct: 23, outcome: 'won' })
    expect(r.areaDone).toBe(true)
    expect(r.map.areas[0].status).toBe('done')
    expect(r.map.areas.at(-1).status).toBe('locked') // island 2 is still open
  })
  it('the final raid opens once every island is cleared, and draws on every island', () => {
    let m = map0()
    for (const id of ['d1', 'd2']) {
      for (const n of m.areas.find((a) => a.id === id).nodes.filter((x) => x.kind === 'learn')) m = win(m, id, n.id.slice(id.length + 1))
      m = applyNodeResult(m, id, `${id}-r1-boss`, { total: 15, correct: 15, outcome: 'won' }).map
      m = applyNodeResult(m, id, `${id}-boss`, { total: 25, correct: 25, outcome: 'won' }).map
    }
    const final = m.areas.at(-1)
    expect(final.status).toBe('open')
    expect(final.nodes[0].status).toBe('open')
    const f = careerFight(final, final.nodes[0], m.areas, { finalName: 'The Final Exam' })
    expect(f.area.bossName).toBe('The Final Exam')
    expect(f.area.motif).toBe(CAREER_FINAL_MOTIF)
    expect(f.node.itemIds.sort()).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g'])
    expect(raidLook(f.node)).toBe(true)
    const done = applyNodeResult(m, FINAL_AREA_ID, `${FINAL_AREA_ID}-raid`, { total: 30, correct: 28, outcome: 'won' })
    expect(done.areaDone).toBe(true)
    expect(nextCareerStep(done.map.areas)).toBe(null)
  })
  it('the final raid tallies every answer on the island that owns the item', () => {
    let m = map0()
    for (const id of ['d1', 'd2']) m = cheatCompleteArea(m, id)
    const r = applyNodeResult(m, FINAL_AREA_ID, `${FINAL_AREA_ID}-raid`, { total: 3, correct: 2, outcome: 'won', items: [{ itemId: 'a', correct: true, grade: 'good' }, { itemId: 'f', correct: false }, { itemId: 'g', correct: true, grade: 'good' }] })
    const it = (aid, id) => r.map.areas.find((x) => x.id === aid).items.find((x) => x.id === id)
    expect([it('d1', 'a').seen, it('d1', 'a').right]).toEqual([1, 1])
    expect([it('d2', 'f').seen, it('d2', 'f').right]).toEqual([1, 0])
    expect(it('d1', 'b').seen).toBe(0)
  })
  it('clearing an island names the next island, never a final raid that is still locked', () => {
    let m = map0()
    for (const id of ['d2-2.1-l1', 'd2-r1-boss']) m = cheatCompleteNode(m, 'd2', id) // island 2's raid open
    expect(nodeOf(m, 'd2', 'boss').status).toBe('open')
    const d2 = applyNodeResult(cheatCompleteArea(m, 'd1'), 'd2', 'd2-boss', { total: 25, correct: 25, outcome: 'won' })
    expect(d2.nextAreaId).toBe(FINAL_AREA_ID) // every island cleared: the final raid just opened
    const lastFirst = applyNodeResult(m, 'd2', 'd2-boss', { total: 25, correct: 25, outcome: 'won' })
    expect(lastFirst.nextAreaId).toBe(null) // island 1 still open: the final raid stays locked, nothing to name
  })
  it('a lost fight\'s rematch belongs to THAT boss: losing a region boss never reshapes another boss, and a win clears only its own', () => {
    let m = win(win(map0(), 'd1', '1.1-l1'), 'd1', '1.1-l2')
    m = win(m, 'd1', '1.2-l1')
    const lost = applyNodeResult(m, 'd1', 'd1-r1-boss', { total: 15, correct: 3, outcome: 'lost', items: [{ itemId: 'a', correct: false }] }).map
    expect(lost.areas[0].nemesis).toMatchObject({ itemIds: ['a'], nodeId: 'd1-r1-boss' })
    // another fight on the island (here the raid, opened by a won region boss) leaves it alone when won
    const won = applyNodeResult(lost, 'd1', 'd1-r1-boss', { total: 15, correct: 15, outcome: 'won' }).map
    expect(won.areas[0].nemesis).toBe(null)
    const other = applyNodeResult({ ...lost, areas: lost.areas.map((a, i) => (i ? a : { ...a, nemesis: { itemIds: ['b'], at: 1, nodeId: 'd1-boss' } })) }, 'd1', 'd1-r1-boss', { total: 15, correct: 15, outcome: 'won' }).map
    expect(other.areas[0].nemesis).toMatchObject({ nodeId: 'd1-boss' })
  })
  it('cheats: completing or resetting a region boss never finishes or reopens the island', () => {
    const m = map0()
    expect(cheatCompleteNode(m, 'd1', 'd1-r1-boss').areas[0].status).toBe('open')
    expect(cheatCompleteNode(m, 'd1', 'd1-boss').areas[0].status).toBe('done')
    const done = cheatCompleteArea(m, 'd1')
    expect(cheatResetNode(done, 'd1', 'd1-r1-boss').areas[0].status).toBe('done')
  })
  it('an older course counts as played (never rebuilt) once anything was done with it', () => {
    const m = map0()
    expect(careerHasProgress(m)).toBe(false)
    expect(careerHasProgress({ ...m, days: { '2026-11-15': 1 } })).toBe(true)
    expect(careerHasProgress({ ...m, areas: m.areas.map((a, i) => (i ? a : { ...a, items: a.items.map((it, k) => (k ? it : { ...it, cardNoteId: 5 })) })) })).toBe(true)
    expect(careerHasProgress(win(m, 'd1', '1.1-l1'))).toBe(true)
  })
  it('a region boss is named after its region; a raid wears its raid art', () => {
    const m = map0()
    const a = m.areas[0]
    const own = careerFight(a, nodeOf(m, 'd1', 'r1-boss'), m.areas, { regionName: 'Region 1 Guardian' }).area
    expect(own).toMatchObject({ bossName: 'The Control Sensei', motif: 'dojo' }) // its own boss, never the island's
    const noName = { ...nodeOf(m, 'd1', 'r1-boss'), bossName: undefined }
    expect(careerFight(a, noName, m.areas, { regionName: 'Region 1 Guardian' }).area.bossName).toBe('Region 1 Guardian')
    expect(raidLook(nodeOf(m, 'd1', 'r1-boss'))).toBe(false)
    const raid = careerFight(a, nodeOf(m, 'd1', 'boss'), m.areas)
    expect(raid.area.motif).toBe(CAREER_RAID_MOTIFS[0])
    expect(raid.area.bossName).toBe('Gatekeeper')
    expect(raidLook(raid.node)).toBe(true)
  })
  it('sample sizes grow with the fight: region, raid, final', () => {
    expect(careerSampleMax('boss', 'region')).toBe(CAREER.regionItems)
    expect(careerSampleMax('boss', 'raid')).toBe(CAREER.raidItems)
    expect(careerSampleMax('boss', 'final')).toBe(CAREER.finalItems)
    expect(CAREER.regionItems < CAREER.raidItems && CAREER.raidItems < CAREER.finalItems).toBe(true)
  })
  it('the island page knows each region\'s progress and which one to show open', () => {
    let m = win(twoRegions(), 'd1', '1.1-l1')
    const regs = careerRegions(m.areas[0])
    expect(regs.map((r) => [r.id, r.lessons, r.lessonsDone, r.done])).toEqual([['r1', 2, 1, false], ['r2', 1, 0, false]])
    expect(regionBossesLeft(m.areas[0])).toBe(2)
    expect(currentRegion(m.areas[0])).toBe('r1')
    m = applyNodeResult(win(m, 'd1', '1.1-l2'), 'd1', 'd1-r1-boss', { total: 15, correct: 15, outcome: 'won' }).map
    expect(currentRegion(m.areas[0])).toBe('r2')
    expect(nextCareerStep(m.areas).node.id).toBe('d1-1.2-l1')
  })
  it('an older course (objective checkpoints, one boss) still climbs as before', () => {
    const old = { version: CAREER_MAP_VERSION, modeId: 1, career: { id: 'x', title: 'X' }, areas: [{ id: 'o', title: 'O', status: 'open', sections: [{ id: '1.1' }], items: [item('a', '1.1')], nodes: [
      { id: 'o-1.1-l1', kind: 'learn', section: '1.1', itemIds: ['a'], status: 'done' },
      { id: 'o-1.1-check', kind: 'checkpoint', section: '1.1', itemIds: ['a'], status: 'locked' },
      { id: 'o-weak', kind: 'weak', itemIds: [], optional: true, status: 'locked' },
      { id: 'o-boss', kind: 'boss', itemIds: ['a'], status: 'locked' },
    ] }] }
    let m = normalizeMap(old)
    expect(nodeOf(m, 'o', '1.1-check').status).toBe('open')
    expect(nodeOf(m, 'o', 'boss').status).toBe('locked')
    m = win(m, 'o', '1.1-check')
    expect(nodeOf(m, 'o', 'boss').status).toBe('open')
    expect(applyNodeResult(m, 'o', 'o-boss', { total: 20, correct: 19, outcome: 'won' }).areaDone).toBe(true)
  })
})

describe('career quiz items', () => {
  const big = (n, sections) => {
    const items = Array.from({ length: n }, (_, i) => ({ ...item(`i${i}`, sections[i % sections.length]), seen: 0, right: 0 }))
    return { area: { items }, all: items.map((x) => x.id) }
  }
  it('a checkpoint takes at most CAREER.checkpointItems, shakiest first, and the SAME sample while the tallies stay the same', () => {
    const { area, all } = big(40, ['1.1'])
    area.items[39].seen = 5; area.items[39].right = 0 // answered wrong every time: shakier than "never asked"? never asked first
    const n = { kind: 'checkpoint', itemIds: all }
    const a = careerQuizItems(area, n, { max: CAREER.checkpointItems })
    expect(a).toHaveLength(CAREER.checkpointItems)
    expect(careerQuizItems(area, n, { max: CAREER.checkpointItems }).map((x) => x.id)).toEqual(a.map((x) => x.id))
  })
  it('a boss spreads its sample over every objective', () => {
    const { area, all } = big(260, ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9'])
    const got = careerQuizItems(area, { kind: 'boss', itemIds: all }, { max: CAREER.bossItems })
    expect(got).toHaveLength(CAREER.bossItems)
    expect(new Set(got.map((x) => x.section)).size).toBe(9)
  })
  it('a boss over many small objectives and one big one still asks every objective (the big one gives way)', () => {
    const items = [
      ...Array.from({ length: 200 }, (_, i) => ({ ...item(`b${i}`, 'big'), seen: 0, right: 0 })),
      ...Array.from({ length: 40 }, (_, i) => ({ ...item(`s${i}`, `small${i}`), seen: 0, right: 0 })),
    ]
    const got = careerQuizItems({ items }, { kind: 'boss', itemIds: items.map((x) => x.id) }, { max: CAREER.bossItems })
    expect(got).toHaveLength(CAREER.bossItems)
    // 41 objectives, 30 places: every place goes to a different objective (none takes two while another has none).
    expect(new Set(got.map((x) => x.section)).size).toBe(CAREER.bossItems)
  })
  it('Legendary samples like the boss (never the whole island)', () => {
    const { area, all } = big(260, ['4.1', '4.2', '4.3'])
    expect(careerSampleMax('legendary')).toBe(CAREER.bossItems)
    expect(careerQuizItems(area, { kind: 'legendary', itemIds: all }, { max: careerSampleMax('legendary') })).toHaveLength(CAREER.bossItems)
    expect(careerSampleMax('learn')).toBe(0)
  })
  it('a small pool is asked whole', () => {
    const { area, all } = big(5, ['1.1'])
    expect(careerQuizItems(area, { kind: 'boss', itemIds: all }, { max: 30 })).toHaveLength(5)
  })
})

describe('stored career maps', () => {
  it('this build reads a career map and keeps its version; a plain map stays version 1', () => {
    const m = map0()
    expect(shapeMap(JSON.parse(JSON.stringify(m))).version).toBe(m.version)
    expect(shapeMap(JSON.parse(JSON.stringify(midMap()))).version).toBe(CAREER_MAP_VERSION)
    expect(shapeMap({ version: 1, areas: [] }).version).toBe(MAP_VERSION)
  })
  it('a build before career mode (MAP_VERSION 1) treats it as newer and leaves it alone', () => {
    expect(CAREER_MAP_VERSION).toBeGreaterThan(MAP_VERSION)
  })
})

// THE SHIPPED SECURITY+ COURSE (public/careers/security-plus-sy0-701.json, built by dev/careers/build-career.mjs from
// twice-reviewed cards): every domain and objective of SY0-701, one card per outline line, each in exactly one lesson,
// a checkpoint per objective and a boss over the whole island.
describe('the shipped Security+ course', () => {
  const raw = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701.json'), 'utf8'))
  const pkg = shapePackage(raw)
  const OBJECTIVES = { '1.0': ['1.1', '1.2', '1.3', '1.4'], '2.0': ['2.1', '2.2', '2.3', '2.4', '2.5'], '3.0': ['3.1', '3.2', '3.3', '3.4'],
    '4.0': ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9'], '5.0': ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6'] }
  const WEIGHT = { '1.0': 12, '2.0': 22, '3.0': 18, '4.0': 28, '5.0': 20 }
  // A fact check (2026-11-16) found three cards stating a narrower or stronger claim than their sources: an upper
  // estimate given as a count, a defense-in-depth layer listed as an equal fix, and one vendor stage given as the whole
  // definition. The fixed wording must stay fixed.
  it('keeps the fact-checked wording of the three corrected 2.3 cards', () => {
    const text = JSON.stringify(raw)
    expect(text).not.toContain('fewer than 18,000 customers installed them')
    expect(text).toContain('may have had an affected version installed')
    expect(text).not.toContain('fix: output encoding, input validation, Content Security Policy')
    expect(text).toContain('a Content Security Policy is an extra layer, not the main fix')
    expect(text).not.toContain('EOL = no longer sold')
    expect(text).not.toContain('Hardware the manufacturer no longer sells.')
    expect(text).toContain('sales stop first (end of sale)')
  })
  // Pass 4 of the 1.4 question bank found absolutes primary sources contradict (lightweight nodes keep no ledger copy;
  // reversible tokens exist; cloud key services keep old key versions; some files and fields stay encrypted in
  // transit). The corrected wording must stay corrected, in the cards and the study guide.
  it('keeps the fact-checked wording of the corrected 1.4 cards and chapter', () => {
    const text = JSON.stringify(raw)
    expect(text).not.toContain('copied to every participant')
    expect(text).not.toContain('Not encryption, the token cannot be decrypted')
    expect(text).toContain('a vault token cannot be decrypted, only looked up')
    const guide = fs.readFileSync(path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701/knowledge/d1.md'), 'utf8')
    expect(guide).not.toContain('none protects data moving over a network')
    expect(guide).not.toContain('old versions kept only as long as needed')
    expect(guide).not.toContain('Every participant node holds a copy of the whole ledger')
    expect(guide).not.toContain("The block is copied to every node's ledger")
    // The same sweep over 1.1 to 1.3 (RADIUS hides more than the password; shallow clones; only commits are kept;
    // a signature proves the key holder, given a certificate and a secret key; preventive controls are not perfect).
    expect(guide).not.toContain('hides only the password;')
    expect(guide).not.toContain('every copy holds the full history, so any copy can restore the server')
    expect(guide).not.toContain('Version control records every change')
    expect(guide).not.toContain('if the attempt is physically or technically impossible')
    expect(text).not.toContain('can verify that only that signer could have created the signature')
    expect(text).not.toContain('Tracking every change to code, configurations or documents')
  })
  // The 2.1 sweep (threat actors): nation-states and organized crime are typically, not always, the most capable;
  // perimeter controls alone do not stop insiders; prevention may not keep an APT out; most criminal access is
  // opportunistic. The corrected wording must stay corrected.
  it('keeps the fact-checked wording of the corrected 2.1 cards and chapter', () => {
    const text = JSON.stringify(raw)
    expect(text).not.toContain('It has the most resources and sophistication and often runs')
    expect(text).not.toContain('high resources and sophistication;')
    expect(text).not.toContain('so perimeter controls do not stop them')
    expect(text).toContain('so perimeter controls alone do not stop them')
    const dir = path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701/knowledge')
    const guide = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
    expect(guide).not.toContain('It sits at the top of every attribute scale')
    expect(guide).not.toContain('well funded and highly skilled.')
    expect(guide).not.toContain('so firewalls do not stop them')
    expect(guide).not.toContain('prevention alone will fail at some point')
    expect(guide).not.toContain('Money-driven attackers choose victims')
    expect(guide).toContain('so prevention alone may not keep it out')
    expect(guide).not.toContain('from a nation-state; the money motive does')
    // The 2.2 sweep: unsupported systems can still get a rare emergency fix, DMARC does not stop lookalike domains,
    // multifactor also helps against BEC takeover, built-in accounts are not "published" passwords, one MSP breach
    // is not always every client.
    expect(text).not.toContain('tell apart from nation-state by the money motive')
    expect(text).not.toContain('They are well funded, organized like businesses')
    expect(text).not.toContain('a well funded criminal gang after money is organized crime')
    expect(guide).not.toContain('most often by current or former insiders')
    expect(text).not.toContain('so new vulnerabilities stay open forever')
    expect(text).not.toContain('SMS has no built-in sender authentication')
    expect(text).not.toContain('access to every client it manages')
    expect(text).not.toContain('Leaving them unchanged lets anyone log in.')
    expect(guide).not.toContain('shrinks the surface for good')
    expect(guide).not.toContain('not a software flaw; patching does not fix them')
    expect(guide).not.toContain('recovery depends on reporting within hours')
    expect(guide).not.toContain('the word smishing is reserved for SMS text messages')
    expect(guide).not.toContain('restarting an authentication server logs out every application')
    expect(guide).not.toContain('even though its own systems were never touched')
    expect(guide).not.toContain('shrinks the attack surface for good')
    expect(guide).not.toContain('An air gap protects only until')
    expect(guide).not.toContain('(device control and port controls do)')
    expect(guide).not.toContain('stays open permanently')
    expect(guide).not.toContain('those records stop spoofing but not account takeover')
    expect(guide).not.toContain('so only process controls')
    expect(guide).not.toContain('gives access to every client it manages')
    expect(guide).toContain('but not lookalike domains, faked display names or account takeover')
  })
  it('shapes whole: five domains with their exam weights and every objective', () => {
    expect(pkg).not.toBeNull()
    expect(pkg.areas.map((a) => a.number)).toEqual(Object.keys(OBJECTIVES))
    for (const a of pkg.areas) {
      expect(a.weight).toBe(WEIGHT[a.number])
      expect(a.sections.map((s) => s.id)).toEqual(OBJECTIVES[a.number])
      expect(a.bossName).toBeTruthy()
    }
  })
  it('holds 855 cards (830, one per outline line, plus 25 extras), every card but a briefing in exactly one lesson of its own objective, no lesson over the limit', () => {
    expect(pkg.areas.reduce((n, a) => n + a.items.length, 0)).toBe(855)
    // The extras sit in each objective's "Extras" lesson(s), the objective's last lessons (before its checkpoint).
    const extraLessons = pkg.areas.flatMap((a) => a.lessons.filter((l) => /^Extras( \(\d+\/\d+\))?$/.test(l.title)))
    expect(extraLessons.reduce((n, l) => n + l.itemIds.length, 0)).toBe(25)
    for (const a of pkg.areas) for (const l of a.lessons.filter((x) => x.title.startsWith('Extras'))) {
      const own = a.lessons.filter((x) => x.section === l.section)
      expect(own.slice(own.indexOf(l)).every((x) => x.title.startsWith('Extras'))).toBe(true)
    }
    for (const a of pkg.areas) {
      const seen = new Map()
      for (const l of a.lessons) {
        expect(l.itemIds.length).toBeLessThanOrEqual(CAREER.lessonMax)
        for (const id of l.itemIds) { seen.set(id, (seen.get(id) || 0) + 1); expect(a.items.find((it) => it.id === id).section).toBe(l.section) }
      }
      for (const it of a.items) expect(seen.get(it.id) || 0).toBe(it.kind === 'brief' ? 0 : 1)
      expect(new Set(a.items.map((it) => it.front.toLowerCase())).size).toBe(a.items.length)
      for (const it of a.items) { expect(it.back).toMatch(/^Definition: /); expect(it.back).not.toMatch(/[—–]/) }
    }
  })
  it('builds a map: every island is cut into fair regions, each ending in its boss over the region\'s cards, then weak spots and the raid over all of them; then the final raid', () => {
    const m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
    const islands = m.areas.filter((a) => !a.final)
    expect(islands).toHaveLength(5)
    for (const a of islands) {
      expect(a.regions.length).toBeGreaterThanOrEqual(3)
      for (const r of a.regions) {
        const own = a.nodes.filter((n) => n.region === r.id)
        expect(own.at(-1)).toMatchObject({ kind: 'boss', stage: 'region' })
        // The guardian asks its last stretch, plus a mix of the earlier ones: together every card of the Part.
        expect([...own.at(-1).itemIds, ...(own.at(-1).mixIds || [])].sort()).toEqual([...new Set(own.filter((n) => n.kind === 'learn').flatMap((n) => n.itemIds))].sort())
        expect(own[0].status).toBe('open')
      }
      expect(a.nodes.slice(-2).map((n) => n.kind)).toEqual(['weak', 'boss'])
      expect(a.nodes.at(-1).stage).toBe('raid')
      expect(a.nodes.at(-1).itemIds).toHaveLength(a.items.filter((it) => it.kind !== 'brief' && it.kind !== 'acronym').length) // the raid asks the lessons' cards; acronyms have their own track
      expect(a.nodes.filter((n) => n.kind === 'checkpoint')).toHaveLength(0)
    }
    expect(m.areas.at(-1)).toMatchObject({ final: true, status: 'locked' })
  })
  it('EVERY BOSS IS ITS OWN: no region boss shares a drawing or a name with another boss in the course, nor an island\'s own drawing; every drawing exists', () => {
    const m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
    const islands = m.areas.filter((a) => !a.final)
    const regionBosses = islands.flatMap((a) => a.nodes.filter((n) => n.stage === 'region'))
    expect(regionBosses.length).toBeGreaterThanOrEqual(20)
    const motifs = regionBosses.map((n) => n.motif)
    expect(new Set(motifs).size).toBe(motifs.length)
    for (const mo of motifs) expect(MOTIFS).toContain(mo)
    for (const a of islands) for (const n of a.nodes.filter((x) => x.stage === 'region')) expect(n.motif).not.toBe(a.motif)
    expect(motifs.some((mo) => islands.some((a) => a.motif === mo))).toBe(false)
    const names = regionBosses.map((n) => n.bossName)
    expect(names.every(Boolean)).toBe(true)
    expect(new Set([...names, ...islands.map((a) => a.bossName)]).size).toBe(names.length + islands.length)
    // the fight wears it
    const a = islands[0]; const n = a.nodes.find((x) => x.stage === 'region')
    expect(careerFight(a, n, m.areas).area).toMatchObject({ motif: n.motif, bossName: n.bossName })
  })
  it('an older save without region boss drawings gets them filled in on load', () => {
    const raw = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    for (const a of raw.areas) for (const n of a.nodes) if (n.stage === 'region') { delete n.motif; delete n.bossName }
    const m = normalizeMap(raw)
    const firsts = m.areas.filter((a) => !a.final).map((a) => a.nodes.find((n) => n.stage === 'region').motif)
    expect(firsts).toEqual(['dojo', 'pirate', 'city', 'arena', 'celestial'])
  })
  it('ACRONYMS: every acronym on the exam list sits in exactly ONE island, as lessons of 8 and a drill; optional, open, never in a boss', () => {
    const m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
    const islands = m.areas.filter((a) => !a.final)
    const acr = islands.flatMap((a) => a.items.filter((it) => it.kind === 'acronym'))
    expect(acr.length).toBe(pkg.areas.reduce((n, a) => n + a.acronyms.length, 0))
    expect(acr.length).toBeGreaterThanOrEqual(300)
    expect(new Set(acr.map((it) => it.front)).size).toBe(acr.length) // one island each
    // Ids unique across the whole course (the final raid pools every island): "SoC" and "SOC" once shared one.
    expect(new Set(acr.map((it) => it.id)).size).toBe(acr.length)
    const sizes = islands.map((a) => a.items.filter((it) => it.kind === 'acronym').length)
    expect(Math.max(...sizes)).toBeLessThanOrEqual(Math.ceil((acr.length / islands.length) * 1.3) + 2) // a fair spread
    for (const a of islands) {
      const track = a.nodes.filter((n) => n.track === 'acr')
      const lessons = track.filter((n) => n.kind === 'learn'); const drill = track.find((n) => n.kind === 'practice')
      expect(lessons.every((n) => n.itemIds.length <= CAREER.acronymLesson && n.optional && n.status === 'open')).toBe(true)
      expect(new Set(lessons.flatMap((n) => n.itemIds)).size).toBe(a.items.filter((it) => it.kind === 'acronym').length)
      expect(drill).toMatchObject({ optional: true, status: 'open', count: CAREER.acronymDrill })
      const ids = new Set(a.items.filter((it) => it.kind === 'acronym').map((it) => it.id))
      for (const b of a.nodes.filter((n) => n.kind === 'boss')) expect(b.itemIds.some((id) => ids.has(id))).toBe(false)
      for (const it of a.items.filter((x) => x.kind === 'acronym')) expect(it.back.startsWith(`Definition: ${it.front} stands for `)).toBe(true)
    }
    expect(nextCareerStep(m.areas).node.track).toBeUndefined() // Continue leads the main path; the track is reached from its card
  })
  it('a course saved before the acronym track gets it added, nothing else changed', () => {
    const full = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    const old = { ...full, career: { ...full.career, acronyms: undefined }, areas: full.areas.map((a) => ({ ...a, items: a.items.filter((it) => it.kind !== 'acronym'), nodes: a.nodes.filter((n) => n.track !== 'acr') })) }
    old.areas[0].nodes[0] = { ...old.areas[0].nodes[0], status: 'done', stars: 3 }
    const m = addAcronymTrack(old, pkg)
    expect(m.career.acronyms).toBe(true)
    expect(m.areas[0].nodes[0]).toMatchObject({ status: 'done', stars: 3 })
    expect(m.areas[0].items.filter((it) => it.kind === 'acronym')).toHaveLength(pkg.areas[0].acronyms.length)
    expect(addAcronymTrack(m, pkg).areas).toBe(m.areas) // a second run changes nothing
  })
  it('ACRONYM TIERS: sets never mix tiers, Core first, a core drill and a drill over all', () => {
    const m = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    expect(m.career.acronymOrder).toBe(ACRONYM_ORDER)
    for (const a of m.areas.filter((x) => !x.final)) {
      const items = new Map(a.items.filter((it) => it.kind === 'acronym').map((it) => [it.id, it]))
      const sets = a.nodes.filter((n) => n.track === 'acr' && n.kind === 'learn')
      for (const n of sets) for (const id of n.itemIds) expect(items.get(id).tier).toBe(n.tier)
      const order = sets.map((n) => ACRONYM_TIERS.indexOf(n.tier))
      expect(order).toEqual([...order].sort((x, y) => x - y))
      expect(sets.every((n) => n.itemIds.length <= CAREER.acronymLesson)).toBe(true)
      const core = [...items.values()].filter((it) => it.tier === 'must')
      const drill = a.nodes.find((n) => n.id.endsWith('acr-drill'))
      if (core.length && core.length < items.size) {
        expect(drill.tier).toBe('must')
        expect(new Set(drill.itemIds)).toEqual(new Set(core.map((it) => it.id)))
        expect(a.nodes.find((n) => n.id.endsWith('acr-drill-all')).itemIds).toHaveLength(items.size)
      }
    }
  })
  it('ACRONYM TIERS: a track saved before them is re-sorted only without progress; ids and stats never change', () => {
    const tiered = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    const flatPkg = { ...pkg, areas: pkg.areas.map((a) => ({ ...a, acronyms: a.acronyms.map(({ tier, uses, ...x }) => x) })) }
    const old = { ...buildCareerMap(flatPkg, { modeId: 1, subject: { name: 'Security+' } }) }
    expect(old.career.acronymOrder).toBeUndefined()
    // Island 2 has acronym progress: one set done and an acronym seen.
    const a2 = old.areas[1]
    const set = a2.nodes.find((n) => n.track === 'acr' && n.kind === 'learn')
    old.areas[1] = { ...a2, nodes: a2.nodes.map((n) => (n === set ? { ...n, status: 'done', stars: 3 } : n)), items: a2.items.map((it) => (it.id === set.itemIds[0] ? { ...it, seen: 2, right: 2 } : it)) }
    expect(acronymProgress(old.areas[1])).toBe(true)
    expect(acronymProgress(old.areas[0])).toBe(false)
    const m = addAcronymTrack(old, pkg)
    expect(m.career.acronymOrder).toBe(ACRONYM_ORDER)
    expect(m.areas[1]).toBe(old.areas[1]) // kept exactly
    const ids = (a) => a.items.filter((it) => it.kind === 'acronym').map((it) => it.id).sort()
    expect(ids(m.areas[0])).toEqual(ids(old.areas[0]))
    expect(m.areas[0].nodes.filter((n) => n.track === 'acr').map((n) => n.id)).toEqual(tiered.areas[0].nodes.filter((n) => n.track === 'acr').map((n) => n.id))
    expect(addAcronymTrack(m, pkg)).toBe(m)
  })
  it('ACRONYM TIERS: progress that is only a card in the deck or a tried set also keeps the track', () => {
    const a = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }).areas[0]
    const acr = a.items.find((it) => it.kind === 'acronym')
    expect(acronymProgress({ ...a, items: a.items.map((it) => (it === acr ? { ...it, cardNoteId: 5 } : it)) })).toBe(true)
    expect(acronymProgress({ ...a, nodes: a.nodes.map((n) => (n.track === 'acr' && n.kind === 'learn' ? { ...n, attempts: 1 } : n)) })).toBe(true)
  })
  it('a NEWER package adds acronyms to a track with progress as new sets; old sets and stats untouched', () => {
    const tiered = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    const fewer = { ...pkg, areas: pkg.areas.map((a, i) => (i ? a : { ...a, acronyms: a.acronyms.slice(0, -5) })) }
    let m = buildCareerMap(fewer, { modeId: 1, subject: { name: 'Security+' } })
    const set = m.areas[0].nodes.find((n) => n.track === 'acr' && n.kind === 'learn')
    m = { ...m, areas: m.areas.map((a, i) => (i ? a : { ...a, nodes: a.nodes.map((n) => (n === set ? { ...n, status: 'done', stars: 2 } : n)) })) }
    const up = addAcronymTrack(m, pkg)
    const before = m.areas[0].nodes.filter((n) => n.track === 'acr' && n.kind === 'learn')
    const after = up.areas[0].nodes.filter((n) => n.track === 'acr' && n.kind === 'learn')
    expect(after.slice(0, before.length)).toEqual(before)
    expect(after.length).toBeGreaterThan(before.length)
    expect(new Set(up.areas[0].nodes.map((n) => n.id)).size).toBe(up.areas[0].nodes.length)
    expect(up.areas[0].items.filter((it) => it.kind === 'acronym')).toHaveLength(tiered.areas[0].items.filter((it) => it.kind === 'acronym').length)
    const all = up.areas[0].nodes.find((n) => n.id.endsWith('acr-drill-all'))
    expect(all.itemIds).toHaveLength(up.areas[0].items.filter((it) => it.kind === 'acronym').length)
    expect(addAcronymTrack(up, pkg)).toBe(up)
  })
  it('an acronym the public list spells differently teaches the standard name and accepts the listed one', () => {
    const m = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } })
    const des = m.areas.flatMap((a) => a.items).find((it) => it.kind === 'acronym' && it.front === 'DES')
    expect(des.back).toContain('Data Encryption Standard')
    expect(des.back).toMatch(/official acronym list writes it "Digital Encryption Standard"/)
  })
  it('THE DECK A COURSE STARTS WITH: a new empty deck, never one holding cards', () => {
    expect(pickCourseDeck('Course X', { decks: [] })).toEqual({ deck: 'Course X', create: true })
    expect(pickCourseDeck('Course X', { decks: ['Course X'], sizes: { 'Course X': 0 } })).toEqual({ deck: 'Course X', create: false })
    expect(pickCourseDeck('Course X', { decks: ['Course X'], sizes: { 'Course X': 40 } })).toEqual({ deck: 'Course X (my cards)', create: true })
    expect(pickCourseDeck('Course X', { decks: ['Course X', 'Course X (my cards)'], sizes: { 'Course X': 40, 'Course X (my cards)': null } })).toEqual({ deck: 'Course X (my cards 2)', create: true })
    expect(pickCourseDeck('Course X', { decks: courseDeckNames('Course X'), sizes: Object.fromEntries(courseDeckNames('Course X').map((d) => [d, 3])) })).toBeNull()
    expect(pickCourseDeck('', {})).toBeNull()
  })
  it('MUST KNOW COVERED needs every core set and the core drill', () => {
    const a = buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }).areas[0]
    const doneCore = (drillToo) => ({ ...a, nodes: a.nodes.map((n) => (n.track === 'acr' && n.tier === 'must' && (n.kind === 'learn' || drillToo) ? { ...n, status: 'done' } : n)) })
    expect(mustKnowCovered(a)).toBe(false)
    expect(mustKnowCovered(doneCore(false))).toBe(false)
    expect(mustKnowCovered(doneCore(true))).toBe(true)
  })
  it('BRIEFINGS: every domain and objective has its overview as a briefing, never in a lesson, a checkpoint, a boss or a quiz sample', () => {
    const m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
    for (const a of m.areas.filter((x) => !x.final)) {
      const briefs = new Set(a.items.filter((it) => it.kind === 'brief').map((it) => it.id))
      expect(briefs.has(a.brief)).toBe(true)
      for (const s of a.sections) expect(briefs.has(s.brief)).toBe(true)
      for (const n of a.nodes) for (const id of n.itemIds || []) expect(briefs.has(id)).toBe(false)
      for (const boss of a.nodes.filter((n) => n.kind === 'boss')) for (const it of careerQuizItems(a, boss, { max: 999 })) expect(it.kind).not.toBe('brief')
    }
  })
  it('CONTINUE leads to the first lesson of a new course, then the next open step', () => {
    let m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
    const first = nextCareerStep(m.areas)
    expect(first.area.number).toBe('1.0')
    expect(first.node.id).toBe(`${first.area.id}-1.1-l1`)
    m = applyNodeResult(m, first.area.id, first.node.id, { total: 10, correct: 10 }).map
    expect(nextCareerStep(m.areas).node.id).toBe(`${first.area.id}-1.1-l2`)
  })
})

describe('saves from before career mode', () => {
  // A version-1 AI map as an older build wrote it: it loads, stays version 1 (older builds keep reading it) and
  // unlocks exactly as before (areas in order, steps one by one, the boss last).
  const OLD = { version: 1, modeId: 3, subject: { name: 'Spanish' }, createdAt: 1, updatedAt: 1, start: { path: 'new' }, helpers: { scroll: 0, shield: 0 }, days: {},
    areas: [
      { id: 'cafe', title: 'Cafe', theme: '', motif: 'city', palette: 'original', status: 'open', detailed: true, frozen: false,
        items: [{ id: 'cafe-a', kind: 'term', front: 'el cafe', back: 'coffee', seen: 0, right: 0 }, { id: 'cafe-b', kind: 'term', front: 'la leche', back: 'milk', seen: 0, right: 0 }],
        nodes: [
          { id: 'cafe-l1', kind: 'learn', title: 'L1', itemIds: ['cafe-a'], status: 'done', stars: 2, bestScore: 0.9, attempts: 1, optional: false },
          { id: 'cafe-l2', kind: 'learn', title: 'L2', itemIds: ['cafe-b'], status: 'locked', stars: 0, bestScore: 0, attempts: 0, optional: false },
          { id: 'cafe-boss', kind: 'boss', title: '', itemIds: ['cafe-a', 'cafe-b'], status: 'locked', stars: 0, bestScore: 0, attempts: 0, optional: false },
        ] },
      { id: 'market', title: 'Market', theme: '', motif: 'desert', palette: 'original', status: 'locked', detailed: false, frozen: false, items: [], nodes: [] },
    ] }
  it('loads unchanged in shape and progress', () => {
    const m = shapeMap(JSON.parse(JSON.stringify(OLD)))
    expect(m.version).toBe(1)
    expect(isCareerMap(m)).toBe(false)
    expect(m.areas.map((a) => a.status)).toEqual(['open', 'locked'])
    const n = Object.fromEntries(m.areas[0].nodes.map((x) => [x.id, x.status]))
    expect(n['cafe-l1']).toBe('done')
    expect(n['cafe-l2']).toBe('open')
    expect(n['cafe-boss']).toBe('locked')
    expect(passRatio('learn')).toBe(PASS.node)
  })
})

describe('Learn it sees the neighbouring cards of the same objective', () => {
  it('same section, never itself, a briefing or an acronym; none without a section', async () => {
    const { learnNeighbours } = await import('./career')
    const area = { items: [
      { id: 'a', section: '2.1', kind: 'term', front: 'Deterrent control', back: 'Discourages an attempt.' },
      { id: 'b', section: '2.1', kind: 'term', front: 'Corrective control', back: 'Restores after an incident.' },
      { id: 'c', section: '2.1', kind: 'brief', front: '2.1 overview', back: '...' },
      { id: 'd', section: '2.2', kind: 'term', front: 'Other', back: '...' },
      { id: 'e', section: '2.1', kind: 'acronym', front: 'IDS', back: '...' },
    ] }
    expect(learnNeighbours(area, area.items[0]).map((x) => x.front)).toEqual(['Corrective control'])
    expect(learnNeighbours(area, { id: 'z', front: 'No section' })).toEqual([])
  })
  it('the Learn it prompt carries the checked card rule and the neighbours', async () => {
    const { buildLearnChatPrompt } = await import('../kit/learnIt')
    const p = buildLearnChatPrompt({ name: 'Security' }, { front: 'Deterrent control', back: 'Definition: Discourages an attempt.', related: [{ front: 'Corrective control', back: 'Definition: Restores after an incident.' }] }, [{ role: 'user', content: 'why?' }])
    expect(p.user).toMatch(/CHECKED/)
    expect(p.user).toMatch(/Neighbouring cards[\s\S]*Corrective control: Definition: Restores/)
  })
})

describe('domain pictures are chosen at render time', () => {
  it('a known course gets its topic per domain; anything else keeps the adventure banner', async () => {
    const { careerTopicArt } = await import('./career')
    const map = { career: { id: 'security-plus-sy0-701' } }
    expect(careerTopicArt(map, { number: '1.0' })).toBe('/assets/legends/career/concepts.svg')
    expect(careerTopicArt(map, { number: 5 })).toBe('/assets/legends/career/governance.svg')
    expect(careerTopicArt(map, { number: 9 })).toBe('')
    expect(careerTopicArt(map, { number: 1, final: true })).toBe('')
    expect(careerTopicArt({ career: { id: 'some-other-course' } }, { number: 1 })).toBe('')
    expect(careerTopicArt({}, { number: 1 })).toBe('')
  })
})

describe('refreshCourseText: an island\'s blurb follows the shipped package', () => {
  it('takes a changed theme from the package, keeps the map otherwise', async () => {
    const { refreshCourseText } = await import('./career')
    const map = { career: { id: 'c' }, areas: [{ id: 'a1', theme: 'old words', nodes: [1] }, { id: 'a2', theme: 'same' }, { id: 'final', final: true, theme: '' }] }
    const pkg = { areas: [{ id: 'a1', theme: 'new words' }, { id: 'a2', theme: 'same' }] }
    const out = refreshCourseText(map, pkg)
    expect(out).not.toBe(map)
    expect(out.areas[0]).toEqual({ id: 'a1', theme: 'new words', nodes: [1] })
    expect(out.areas[1]).toBe(map.areas[1])
    expect(out.areas[2]).toBe(map.areas[2])
  })
  it('returns the same map when nothing changed or there is no package', async () => {
    const { refreshCourseText } = await import('./career')
    const map = { career: { id: 'c' }, areas: [{ id: 'a1', theme: 'x' }] }
    expect(refreshCourseText(map, { areas: [{ id: 'a1', theme: 'x' }] })).toBe(map)
    expect(refreshCourseText(map, { areas: [{ id: 'a1', theme: '' }] })).toBe(map)
    expect(refreshCourseText(map, null)).toBe(map)
  })
  it('updates a story the map already carries', async () => {
    const { refreshCourseText } = await import('./career')
    const map = { career: { id: 'c' }, areas: [{ id: 'a1', theme: 'x', story: ['old'] }, { id: 'a2', theme: 'y' }] }
    const out = refreshCourseText(map, { areas: [{ id: 'a1', theme: 'x', story: ['new'] }, { id: 'a2', theme: 'y', story: ['s'] }] })
    expect(out.areas[0].story).toEqual(['new'])
    expect(out.areas[1]).toBe(map.areas[1])
  })
})

// ── MINI GUARDIANS (docs/plans/2026-12-16-legends-redesign.md, Task 11) ──────────────────────────────────────────
// A Part of more than CAREER.splitFrom new cards is cut at lesson edges into stretches of at most CAREER.stretchMax,
// each but the last ending in a mini guardian. Saved courses get them by a pure, convergent re-layout.
describe('mini guardians on the shipped course', () => {
  const pkg = shapePackage(JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../public/careers/security-plus-sy0-701.json'), 'utf8')))
  const m = normalizeMap(buildCareerMap(pkg, { modeId: 1, subject: { name: 'Security+' } }))
  const islands = m.areas.filter((a) => !a.final)
  const byIsland = islands.map((a) => {
    const byId = new Map(a.items.map((it) => [it.id, it]))
    const cards = (n) => n.itemIds.filter((id) => !['brief', 'acronym'].includes(byId.get(id)?.kind)).length
    return a.regions.map((r) => {
      const own = a.nodes.filter((n) => n.region === r.id)
      const lessons = own.filter((n) => n.kind === 'learn')
      const legs = [...new Set(lessons.map((n) => n.leg || 1))]
      return { a, r, own, lessons, minis: own.filter(isMid), guardian: own.find((n) => n.stage === 'region'), stretches: legs.map((l) => lessons.filter((n) => (n.leg || 1) === l).reduce((s, n) => s + cards(n), 0)) }
    })
  })
  const parts = byIsland.flat()
  it('cuts every Part as measured: stretches of at most 18 cards, Parts of 22 unsplit, exactly 26 minis', () => {
    expect(parts.map((p) => p.stretches.join('+'))).toEqual(['14+16', '13+14', '16+14', '14+15', '22', '16+17', '15+14', '10+13+14', '13+11+11',
      '18+17', '18+16', '14+16', '17+15', '11+15', '14+15', '15+15', '16+16', '18+17', '18+16', '16+18', '18+16', '18+18', '13+16', '14+17', '12+13', '22', '22'])
    for (const p of parts) {
      const total = p.stretches.reduce((s, x) => s + x, 0)
      if (total <= CAREER.splitFrom) expect(p.stretches).toHaveLength(1)
      else for (const s of p.stretches) expect(s).toBeLessThanOrEqual(CAREER.stretchMax)
      expect(p.minis).toHaveLength(p.stretches.length - 1)
    }
    expect(parts.reduce((n, p) => n + p.minis.length, 0)).toBe(26)
  })
  it('cuts at lesson edges: a mini sits right after the last lesson of its leg, the next leg starts after it, the guardian ends the Part', () => {
    for (const p of parts) {
      for (const mini of p.minis) {
        const at = p.own.indexOf(mini)
        expect(p.own[at - 1]).toMatchObject({ kind: 'learn', leg: mini.leg })
        expect(p.own[at + 1]).toMatchObject({ kind: 'learn', leg: mini.leg + 1 })
        expect(mini.id).toBe(`${p.a.id}-${p.r.id}-m${mini.leg}`)
      }
      expect(p.own.at(-1)).toBe(p.guardian)
      // Every lesson keeps its id and order: the course's lesson ids are untouched.
      expect(p.lessons.map((n) => n.id)).toEqual(p.lessons.map((n) => n.id).sort((x, y) => p.own.indexOf(p.own.find((z) => z.id === x)) - p.own.indexOf(p.own.find((z) => z.id === y))))
    }
  })
  it('counts: a mini asks 8 to 12, a guardian 12 to 20 and never fewer than any mini of its Part; the mix comes only from earlier legs', () => {
    for (const p of parts) {
      const g = p.guardian
      expect(g.count).toBeGreaterThanOrEqual(CAREER.guardianMin); expect(g.count).toBeLessThanOrEqual(CAREER.guardianMax)
      for (const mini of p.minis) {
        expect(mini.count).toBeGreaterThanOrEqual(CAREER.midMin); expect(mini.count).toBeLessThanOrEqual(CAREER.midMax)
        expect(mini.count).toBe(midCount(mini.itemIds.length))
        expect(g.count).toBeGreaterThanOrEqual(mini.count)
        const legIds = new Set(p.lessons.filter((n) => n.leg === mini.leg).flatMap((n) => n.itemIds))
        expect(mini.itemIds.every((id) => legIds.has(id))).toBe(true)
      }
      const lastLeg = Math.max(...p.lessons.map((n) => n.leg || 1))
      const lastIds = new Set(p.lessons.filter((n) => (n.leg || 1) === lastLeg).flatMap((n) => n.itemIds))
      expect(g.itemIds.every((id) => lastIds.has(id))).toBe(true)
      expect((g.mixIds || []).every((id) => !lastIds.has(id) && p.lessons.some((n) => (n.leg || 1) < lastLeg && n.itemIds.includes(id)))).toBe(true)
      expect(g.count).toBe(guardianCount(p.stretches.at(-1), p.stretches.slice(0, -1).reduce((s, x) => s + x, 0)))
    }
    // The plan's worked examples.
    expect([midCount(10), midCount(14), midCount(18)]).toEqual([8, 10, 12])
    expect([guardianCount(16, 14), guardianCount(18, 18), guardianCount(14, 23), guardianCount(22)]).toEqual([14, 17, 15, 15])
  })
  it('art: no mini shares a drawing with anything on its island, the 8 unused drawings go first, none appears over twice, every name is its own', () => {
    const minis = islands.flatMap((a) => a.nodes.filter(isMid))
    for (const a of islands) {
      const own = a.nodes.filter(isMid).map((n) => n.motif)
      const others = [a.motif, ...a.nodes.filter((n) => n.stage === 'region').map((n) => n.motif)]
      expect(new Set(own).size).toBe(own.length)
      for (const mo of own) expect(others).not.toContain(mo)
    }
    const usedBefore = new Set([...islands.map((a) => a.motif), ...islands.flatMap((a) => a.nodes.filter((n) => n.stage === 'region').map((n) => n.motif))])
    const unused = MOTIFS.filter((mo) => !usedBefore.has(mo))
    expect(unused).toHaveLength(8)
    expect([...minis.slice(0, 8).map((n) => n.motif)].sort()).toEqual([...unused].sort())
    const all = [...islands.map((a) => a.motif), ...islands.flatMap((a) => a.nodes.filter((n) => n.stage === 'region' || isMid(n)).map((n) => n.motif))]
    const times = all.reduce((o, mo) => ({ ...o, [mo]: (o[mo] || 0) + 1 }), {})
    expect(Object.entries(times).filter(([, k]) => k > 2)).toEqual([])
    for (const mo of minis.map((n) => n.motif)) expect(MOTIFS).toContain(mo)
    const names = minis.map((n) => n.bossName)
    expect(names.every((x) => typeof x === 'string' && x.length > 4)).toBe(true)
    expect(new Set(names).size).toBe(names.length)
    const guardianNames = new Set(CAREER_REGION_BOSSES.flat().map((b) => b.name))
    for (const x of names) { expect(guardianNames.has(x)).toBe(false); expect(x).not.toMatch(/[—–]/) }
    // The table has exactly one entry per mini (no stale or missing names).
    expect(CAREER_MID_BOSSES.map((isl) => isl.map((part) => part.length))).toEqual(byIsland.map((isl) => isl.map((p) => p.minis.length)))
  })
})

// A small course with ONE split Part: 6 lessons of 4 cards (24 > 22) = two legs of 3 lessons, one mini between.
const midItems = Array.from({ length: 24 }, (_, i) => item(`m${i}`, '1.1'))
const MID_PKG = {
  id: 'mid-course', title: 'Mid course', version: '1',
  areas: [
    { id: 'm1', number: '1.0', title: 'Island one', weight: 50, theme: 't', motif: 'castle', palette: 'original', bossName: 'Keeper',
      sections: [{ id: '1.1', title: 'Objective', short: 'Obj' }], items: midItems,
      lessons: Array.from({ length: 6 }, (_, l) => ({ section: '1.1', title: `L${l + 1}`, itemIds: midItems.slice(l * 4, l * 4 + 4).map((it) => it.id) })) },
    { id: 'm2', number: '2.0', title: 'Island two', weight: 50, theme: 't', motif: 'lab', palette: 'original', bossName: 'Other',
      sections: [{ id: '2.1', title: 'Objective two', short: 'Two' }], items: [item('z1', '2.1'), item('z2', '2.1')],
      lessons: [{ section: '2.1', title: 'Z', itemIds: ['z1', 'z2'] }] },
  ],
}
const midMap = () => normalizeMap(buildCareerMap(shapePackage(MID_PKG), { modeId: 5, subject: { name: 'Course' } }, 1000))
// The same course as a build before minis wrote it (version 2): no minis, no legs, the guardian over the whole Part.
const legacy = (m) => {
  const { mids: _m, ...career } = m.career
  return normalizeMap({ ...m, version: 2, career, areas: m.areas.map((a) => ({ ...a, nodes: a.nodes.filter((n) => !isMid(n)).map((n) => {
    const { leg: _l, mixIds: _x, mix: _y, ...rest } = n
    return n.stage === 'region' ? { ...rest, itemIds: [...new Set(a.nodes.filter((x) => x.region === n.region && x.kind === 'learn').flatMap((x) => x.itemIds))], count: CAREER.regionQuestions } : rest
  }) })) })
}
const LESSONS = ['1.1-l1', '1.1-l2', '1.1-l3', '1.1-l4', '1.1-l5', '1.1-l6'].map((x) => `m1-${x}`)
// A saved v2 map in a given state: these lessons done (any subset), the guardian beaten, the island cleared.
const stateOf = (doneSet, guardian, island) => {
  const base = legacy(midMap())
  const done = (n) => ({ ...n, status: 'done', stars: 2, bestScore: 0.9, attempts: 1 })
  return normalizeMap({ ...base, areas: base.areas.map((a) => (a.id !== 'm1' ? a : {
    ...a, status: island ? 'done' : a.status,
    nodes: a.nodes.map((n) => (doneSet.has(n.id) || (guardian && n.stage === 'region') || (island && n.stage === 'raid') ? done(n) : n)),
  })) })
}
const subsets = () => {
  const out = []
  for (let mask = 0; mask < 64; mask++) for (const g of [false, true]) for (const isl of [false, true]) {
    if (isl && !g) continue // an island is cleared only after its guardian
    out.push({ done: new Set(LESSONS.filter((_, i) => mask & (1 << i))), g, isl, mask })
  }
  return out
}
const m1 = (m) => m.areas.find((a) => a.id === 'm1')
const midOf = (m) => m1(m).nodes.find(isMid)

describe('addMidBosses / removeMidBosses (saved courses get their minis safely)', () => {
  it('a new course is built with its mini (version 3, marker set, two legs)', () => {
    const m = midMap()
    expect(m.version).toBe(3)
    expect(m.career.mids).toBe(1)
    expect(m1(m).nodes.map((n) => n.leg || 0).slice(0, 7)).toEqual([1, 1, 1, 1, 2, 2, 2])
    expect(midOf(m)).toMatchObject({ id: 'm1-r1-m1', kind: 'boss', stage: 'mid', leg: 1, count: midCount(12), status: 'locked' })
    expect(m.areas.find((a) => a.id === 'm2').nodes.some(isMid)).toBe(false)
  })
  it('keeps every done lesson, star, score, beaten guardian and island status exactly, over EVERY subset of progress', () => {
    for (const s of subsets()) {
      const before = stateOf(s.done, s.g, s.isl)
      const after = addMidBosses(before)
      const was = new Map(m1(before).nodes.map((n) => [n.id, n]))
      for (const n of m1(after).nodes) {
        if (isMid(n)) continue
        const old = was.get(n.id)
        expect(old, n.id).toBeTruthy()
        if (old.status === 'done' && old.stage === 'region') expect(n).toBe(old) // a beaten guardian: the same object
        if (old.status === 'done') { expect(n.status).toBe('done'); expect([n.stars, n.bestScore, n.attempts]).toEqual([old.stars, old.bestScore, old.attempts]) }
      }
      expect(m1(after).nodes.filter((n) => !isMid(n)).map((n) => n.id)).toEqual(m1(before).nodes.map((n) => n.id))
      expect(m1(after).status).toBe(m1(before).status)
      expect(after.areas.find((a) => a.id === 'm2')).toBe(before.areas.find((a) => a.id === 'm2'))
      // Laid out again, still nothing done is undone.
      const shown = normalizeMap(after)
      for (const n of m1(before).nodes.filter((x) => x.status === 'done')) expect(m1(shown).nodes.find((x) => x.id === n.id).status).toBe('done')
    }
  })
  it('is idempotent and convergent: a second run changes nothing, and a run over a half-written result finishes the same', () => {
    for (const s of subsets()) {
      const once = addMidBosses(stateOf(s.done, s.g, s.isl))
      expect(addMidBosses(once)).toBe(once)
      const shown = normalizeMap(once)
      expect(addMidBosses(shown)).toBe(shown)
      const { mids: _m, ...career } = once.career
      expect(addMidBosses({ ...once, career })).toEqual(once) // the marker lost: the same minis, never a second one
    }
  })
  it('decides each mini from the progress: passed with the guardian, catch-up when a later lesson is done, else required', () => {
    for (const s of subsets()) {
      const mini = midOf(addMidBosses(stateOf(s.done, s.g, s.isl)))
      const laterDone = [3, 4, 5].some((i) => s.mask & (1 << i))
      if (s.g || s.isl) expect(mini).toMatchObject({ status: 'done', passed: 'guardian', stars: 0, attempts: 0 })
      else if (laterDone) expect(mini).toMatchObject({ optional: true, status: 'open' })
      else expect(mini.optional).toBe(false)
    }
  })
  it('an unbeaten guardian gets its new count, last stretch and mix; removeMidBosses gives back the map as it was (plus midsOff)', () => {
    for (const s of subsets()) {
      const before = stateOf(s.done, s.g, s.isl)
      const after = addMidBosses(before)
      const g = m1(after).nodes.find((n) => n.stage === 'region')
      if (!s.g) expect(g).toMatchObject({ count: guardianCount(12, 12), mix: 2, itemIds: midItems.slice(12).map((it) => it.id), mixIds: midItems.slice(0, 12).map((it) => it.id) })
      const back = removeMidBosses(after, before)
      const { midsOff, ...career } = back.career
      expect(midsOff).toBe(true)
      expect({ ...back, career }).toEqual(before)
      expect(addMidBosses(back)).toBe(back) // undone stays undone
    }
  })
  it('undo keeps every lesson and guardian done since the minis came', () => {
    const before = stateOf(new Set(), false, false)
    let m = normalizeMap(addMidBosses(before))
    for (const id of [...LESSONS.slice(0, 3), 'm1-r1-m1', ...LESSONS.slice(3), 'm1-r1-boss']) m = cheatCompleteNode(m, 'm1', id, 2000)
    const back = normalizeMap(removeMidBosses(m, before))
    expect(m1(back).nodes.some(isMid)).toBe(false)
    for (const id of [...LESSONS, 'm1-r1-boss']) expect(m1(back).nodes.find((n) => n.id === id).status).toBe('done')
    expect(m1(back).nodes.every((n) => n.leg == null)).toBe(true)
    expect(back.version).toBe(2)
  })
})

describe('the climb with a mini guardian', () => {
  const st = (m, id) => m1(m).nodes.find((n) => n.id === id).status
  it('leg 2 waits for the mini; the mini opens after its leg; the guardian waits for the required mini', () => {
    let m = midMap()
    expect([st(m, LESSONS[0]), st(m, LESSONS[3]), st(m, 'm1-r1-m1'), st(m, 'm1-r1-boss')]).toEqual(['open', 'locked', 'locked', 'locked'])
    for (const id of LESSONS.slice(0, 3)) m = cheatCompleteNode(m, 'm1', id, 1000)
    expect([st(m, 'm1-r1-m1'), st(m, LESSONS[3])]).toEqual(['open', 'locked'])
    // A cheat finishing leg 2 without the mini still leaves the guardian locked.
    let skip = m
    for (const id of LESSONS.slice(3)) skip = cheatCompleteNode(skip, 'm1', id, 1000)
    expect(st(skip, 'm1-r1-boss')).toBe('locked')
    const win = applyNodeResult(m, 'm1', 'm1-r1-m1', { total: 10, correct: 10 })
    expect(win.passed).toBe(true)
    expect(win.areaDone).toBe(false) // a mini never clears its island
    expect(m1(win.map).status).not.toBe('done')
    expect(st(win.map, LESSONS[3])).toBe('open')
    m = win.map
    for (const id of LESSONS.slice(3)) m = cheatCompleteNode(m, 'm1', id, 1000)
    expect(st(m, 'm1-r1-boss')).toBe('open')
  })
  it('a catch-up mini is open, never blocks the guardian, and the raid ignores it', () => {
    const m = normalizeMap(addMidBosses(stateOf(new Set(LESSONS), false, false)))
    expect(midOf(m)).toMatchObject({ optional: true, status: 'open' })
    expect(st(m, 'm1-r1-boss')).toBe('open')
  })
  it('a mini is never an island boss: clearsIsland and raidLook say no, the cheat finish keeps the island open', () => {
    const mini = midOf(midMap())
    expect(clearsIsland(mini)).toBe(false)
    expect(raidLook(mini)).toBe(false)
    const m = cheatCompleteNode(midMap(), 'm1', mini.id, 1000)
    expect(m1(m).status).not.toBe('done')
    expect(normalizeCareerNodes(m1(midMap()).nodes, 'open').find((n) => n.stage === 'raid').status).toBe('locked')
  })
  it('the next step is the mini once its leg is done', () => {
    let m = midMap()
    for (const id of LESSONS.slice(0, 3)) m = cheatCompleteNode(m, 'm1', id, 1000)
    expect(nextCareerStep(m.areas).node.id).toBe('m1-r1-m1')
  })
  it('a guardian of a split Part samples its last stretch plus `mix` items from the earlier legs, shakiest first', () => {
    const m = midMap()
    const g = m1(m).nodes.find((n) => n.stage === 'region')
    const items = careerQuizItems(m1(m), g, { max: CAREER.regionItems, rand: () => 0.5 })
    expect(items).toHaveLength(12 + g.mix)
    expect(items.filter((it) => g.mixIds.includes(it.id))).toHaveLength(g.mix)
  })
})

describe('a course with no Part long enough for a mini stays version 2 (older builds still read it)', () => {
  const SHORT_PKG = { ...MID_PKG, id: 'short-course', areas: [MID_PKG.areas[1]] }
  it('buildCareerMap and addMidBosses leave it at version 2, without the mids flag', () => {
    const m = normalizeMap(buildCareerMap(shapePackage(SHORT_PKG), { modeId: 6, subject: { name: 'Course' } }, 1000))
    expect(m.version).toBe(2)
    expect(m.career.mids).toBeUndefined()
    expect(m.areas.flatMap((a) => a.nodes).some(isMid)).toBe(false)
    expect(addMidBosses(m)).toBe(m)
  })
})

describe('a mini course is version 3: a build that reads only version 2 leaves it alone', () => {
  it('CAREER_MAP_VERSION is 3 and a v2 reader returns null for a course with minis', async () => {
    expect(CAREER_MAP_VERSION).toBe(3)
    const { vi } = await import('vitest')
    vi.resetModules()
    vi.doMock('./career', async (orig) => ({ ...(await orig()), CAREER_MAP_VERSION: 2 }))
    const old = await import('./map')
    expect(old.MAP_VERSION_READ).toBe(2)
    expect(old.shapeMap(JSON.parse(JSON.stringify(midMap())))).toBe(null)
    expect(old.shapeMap(JSON.parse(JSON.stringify(legacy(midMap()))))).not.toBe(null)
    vi.doUnmock('./career')
    vi.resetModules()
  })
})
