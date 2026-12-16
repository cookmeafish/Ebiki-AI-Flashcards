// THE COURSE'S PROGRESS IN ONE UNIT (pure, tested; docs/plans/2026-12-16-legends-redesign.md). The course home, the
// island page and Help read these: lessons are the unit, guardians (a Part's boss) and the island boss weigh more, and
// "Exam ready" weighs each island by its share of the exam. Nothing here writes or renames stored data: the new words
// (Island, Part, Lesson, Guardian, Island boss, Final exam) are display only over the saved map.
import { isFinalArea, isAcronymTrack, careerRegions, careerSections, currentIsland, nextCareerStep, careerHasProgress, isMid, CAREER_TOPIC_ART, CAREER } from './career.js'
import { PASS } from './map.js'
import { itemSections } from '../kit/itemSections.js'
import { QUIZ_SIZE } from './prompt.js'

// How much a beaten guardian and a beaten island boss count in Exam ready, in lessons.
export const GUARDIAN_WEIGHT = 3
// A mini guardian (a split Part's check over one stretch). A mini added as already passed (its guardian was beaten
// first) counts as beaten, so a learner's percent never drops for work already done.
export const MID_WEIGHT = 2
export const ISLAND_BOSS_WEIGHT = 6
// Minutes, for "About N minutes" / "About N hours" (estimates, always said with "About").
export const MINUTES = { perCard: 1, quizBase: 3, mid: 6, guardian: 10, islandBoss: 15, final: 20 }

// ONE ACCENT PER ISLAND (the review: too much red). Token names (CareerMap resolves them to C.*); brand red is kept for
// "you are here". Per course in package order, else by the island's place.
export const ISLAND_ACCENTS = ['teal', 'purple', 'info', 'warning', 'pink']
export const CAREER_ACCENTS = { 'security-plus-sy0-701': ['teal', 'purple', 'info', 'warning', 'pink'] }
export function islandAccent(map, area) {
  const islands = (map?.areas || []).filter((a) => !isFinalArea(a))
  const i = Math.max(0, islands.findIndex((a) => a.id === area?.id))
  const list = CAREER_ACCENTS[map?.career?.id] || ISLAND_ACCENTS
  return isFinalArea(area) ? 'brand' : list[i % list.length]
}

// The island's number on screen: its place among the islands (1, 2, 3...), never the package's "1.0" domain number.
export function islandNumber(map, area) {
  const i = (map?.areas || []).filter((a) => !isFinalArea(a)).findIndex((a) => a.id === area?.id)
  return i >= 0 ? i + 1 : Math.max(1, Math.round(Number(area?.number) || 1))
}

const isLesson = (n) => !n.optional && !isAcronymTrack(n) && n.kind !== 'boss' && n.kind !== 'checkpoint' && n.kind !== 'weak'
const isGuardian = (n) => (n.kind === 'boss' && n.stage === 'region') || n.kind === 'checkpoint'
const isIslandBoss = (n) => n.kind === 'boss' && n.stage !== 'region' && !isMid(n)
const isCard = (it) => it && it.kind !== 'brief' && it.kind !== 'acronym'

export const lessonsOf = (area) => (area?.nodes || []).filter(isLesson)
export const lessonMinutes = (cards) => Math.max(3, Math.round(MINUTES.quizBase + (Number(cards) || 0) * MINUTES.perCard))

// What one island counts: lessons, guardians, its boss, cards (taught items: never briefings or acronyms), its topics
// (one per objective, done when every lesson of it is), its share of the exam and about how many hours it takes.
export function islandProgress(area, map = null) {
  const nodes = area?.nodes || []
  const lessons = nodes.filter(isLesson)
  const done = lessons.filter((n) => n.status === 'done')
  const guardians = nodes.filter(isGuardian)
  const boss = nodes.find(isIslandBoss) || null
  const minis = nodes.filter(isMid)
  const items = (area?.items || []).filter(isCard)
  const taught = new Set(done.flatMap((n) => n.itemIds || []))
  const learned = items.filter((it) => taught.has(it.id)).length
  const inDeck = items.filter((it) => it.cardNoteId).length
  const minutes = lessons.reduce((m, n) => m + lessonMinutes((n.itemIds || []).length), 0) + guardians.length * MINUTES.guardian + minis.filter((n) => n.status !== 'done').length * MINUTES.mid + (boss ? MINUTES.islandBoss : 0)
  const topics = (area?.sections || []).map((s) => {
    const own = lessons.filter((n) => n.section === s.id)
    return { id: s.id, short: s.short || s.title || s.id, done: own.length > 0 && own.every((n) => n.status === 'done') }
  })
  const cleared = area?.status === 'done'
  const current = map ? currentIsland(map.areas)?.id === area?.id : false
  const started = done.length > 0 || guardians.some((n) => n.status === 'done')
  const state = cleared ? 'cleared' : current ? 'here' : started ? 'started' : 'new'
  return {
    lessons: lessons.length, lessonsDone: done.length,
    guardians: guardians.length, guardiansBeaten: guardians.filter((n) => n.status === 'done').length,
    minis: minis.length, minisBeaten: minis.filter((n) => n.status === 'done').length,
    // The minis Exam ready weighs: only beaten ones. Counted unbeaten (a catch-up one past finished lessons, or a
    // required one in a Part not reached yet) they lowered the percent of work already finished. Nothing is lost:
    // a Part's guardian (and so its island boss) only opens after its required minis.
    minisCounted: minis.filter((n) => n.status === 'done').length,
    boss, bossBeaten: !!boss && boss.status === 'done',
    cards: items.length, cardsLearned: learned, cardsInDeck: inDeck,
    weight: Number(area?.weight) || 0, hours: Math.max(1, Math.round(minutes / 60)),
    topics, state,
  }
}

// EXAM READY: each island's share done (lessons, guardians x GUARDIAN_WEIGHT, its boss x ISLAND_BOSS_WEIGHT), weighed
// by its share of the exam (equal shares when a course has none). → { pct, lessons, lessonsDone, guardians,
// guardiansBeaten, bosses, bossesBeaten, islands }
export function examReady(map) {
  const islands = (map?.areas || []).filter((a) => !isFinalArea(a))
  const out = { pct: 0, lessons: 0, lessonsDone: 0, guardians: 0, guardiansBeaten: 0, bosses: 0, bossesBeaten: 0, islands: islands.length }
  let sumW = 0; let sum = 0
  const anyWeight = islands.some((a) => Number(a.weight) > 0)
  for (const a of islands) {
    const p = islandProgress(a)
    out.lessons += p.lessons; out.lessonsDone += p.lessonsDone
    out.guardians += p.guardians; out.guardiansBeaten += p.guardiansBeaten
    if (p.boss) { out.bosses++; if (p.bossBeaten) out.bossesBeaten++ }
    const total = p.lessons + p.guardians * GUARDIAN_WEIGHT + p.minisCounted * MID_WEIGHT + (p.boss ? ISLAND_BOSS_WEIGHT : 0)
    const got = p.lessonsDone + p.guardiansBeaten * GUARDIAN_WEIGHT + p.minisBeaten * MID_WEIGHT + (p.bossBeaten ? ISLAND_BOSS_WEIGHT : 0)
    const w = anyWeight ? Number(a.weight) || 0 : 1
    sumW += w; sum += w * (total ? got / total : 0)
  }
  out.pct = sumW ? Math.round((100 * sum) / sumW) : 0
  const fin = (map?.areas || []).find(isFinalArea)?.nodes?.[0]
  if (out.pct === 100 && (sum < sumW || (fin && fin.status !== 'done'))) out.pct = 99 // never "100%" with something left
  // Every island done and only the final left: the home says the last step is the final exam.
  out.finalLeft = !!fin && fin.status !== 'done' && islands.length > 0 && islands.every((a) => a.status === 'done')
  return out
}

// The item's one-line meaning (the hero's "In this lesson" list).
export const itemMeaning = (it) => {
  const secs = itemSections(it?.back)
  return (secs.find((s) => s.role === 'meaning') || secs.find((s) => s.role === 'other'))?.text?.split('\n')[0] || ''
}

// THE HERO of the course home: what comes next, in study words. → null (nothing left) or
// { kind: 'lesson'|'guardian'|'islandBoss'|'final', area, node, region, lessonNo, lessonsTotal, cards: [{ id, front,
//   meaning }], quiz, minutes, fresh (nothing done in the whole course), guardian: { node, lessonsAway } | null }
export function courseHero(map) {
  const next = nextCareerStep(map?.areas)
  if (!next) return null
  const { area, node, region } = next
  const lessons = lessonsOf(area)
  const fresh = (map.areas || []).every((a) => !(a.nodes || []).some((n) => n.status === 'done'))
  const kind = isFinalArea(area) ? 'final' : isMid(node) ? 'mid' : node.kind === 'boss' ? (node.stage === 'region' ? 'guardian' : 'islandBoss') : node.kind === 'checkpoint' ? 'guardian' : 'lesson'
  const byId = new Map((area.items || []).map((it) => [it.id, it]))
  const cards = (node.itemIds || []).map((id) => byId.get(id)).filter(isCard).map((it) => ({ id: it.id, front: it.front, meaning: itemMeaning(it) }))
  // The next boss on this island of either kind (a required mini of this lesson's leg, else the Part's guardian) and
  // how many lessons stand before it. `mid`: it is a mini.
  let guardian = null
  if (kind === 'lesson') {
    const key = region?.id || null
    const inPart = (n) => (key ? n.region === key : n.section === node.section)
    const leg = node.leg || 1
    const mini = key ? (area.nodes || []).find((n) => isMid(n) && n.region === key && n.leg === leg && !n.optional && n.status !== 'done') : null
    const g = mini || (area.nodes || []).find((n) => isGuardian(n) && n.status !== 'done' && inPart(n))
    if (g) guardian = { node: g, mid: !!mini, lessonsAway: lessons.filter((n) => n.status !== 'done' && inPart(n) && (!mini || (n.leg || 1) === leg)).length }
  }
  // A mini: how many lessons it covers (its leg's lessons).
  const midLessons = kind === 'mid' ? lessons.filter((n) => n.region === node.region && (n.leg || 1) === node.leg).length : 0
  return {
    kind, area, node, region: region || null, fresh,
    lessonNo: kind === 'lesson' ? lessons.indexOf(node) + 1 : 0, lessonsTotal: lessons.length,
    cards, quiz: QUIZ_SIZE.learn, minutes: kind === 'lesson' ? lessonMinutes(cards.length) : kind === 'mid' ? MINUTES.mid : kind === 'guardian' ? MINUTES.guardian : kind === 'final' ? MINUTES.final : MINUTES.islandBoss,
    guardian, midLessons,
  }
}

// The final exam's facts, from the course data: its questions and its lives (misses allowed + 1, as the fight counts
// them from PASS.boss). → { area, node, locked, beaten, of, done, questions, pass (right answers needed), lives } | null
export function finalFacts(map) {
  const area = (map?.areas || []).find(isFinalArea)
  const node = area?.nodes?.[0]
  if (!area || !node) return null
  const islands = map.areas.filter((a) => !isFinalArea(a))
  const questions = Number(node.count) || CAREER.finalQuestions
  const pass = Math.max(1, Math.ceil(questions * PASS.boss))
  const lives = questions - pass + 1
  return { area, node, locked: node.status === 'locked', done: node.status === 'done', beaten: islands.filter((a) => a.status === 'done').length, of: islands.length, questions, pass, lives }
}
// The line under "Your journey": what opens the final, that it is open, or that it is beaten (an i18n key).
export function journeyLineKey(map) {
  const f = finalFacts(map)
  if (!f || f.locked) return 'lgc_journeyLine'
  return f.done ? 'lgc_journeyLineDone' : 'lgc_journeyLineOpen'
}

// THE PARTS of an island (the island page): a region (layout 2) or an objective (layout 1), each its lessons in order
// (numbered across the island), then its guardian. → [{ id, n, objectives: [section], lessons: [{ node, no, cards }],
// lessonsDone, guardian: node|null, state: 'done'|'current'|'todo' }]
export function islandParts(area, current = null) {
  const lessons = lessonsOf(area)
  const no = new Map(lessons.map((n, i) => [n.id, i + 1]))
  const lesson = (n) => ({ node: n, no: no.get(n.id) || 0, cards: (n.itemIds || []).filter((id) => isCard((area.items || []).find((it) => it.id === id))).length })
  const groups = area?.regions?.length
    ? careerRegions(area).map((r) => ({ id: r.id, n: r.n, objectives: r.sections, nodes: r.nodes.filter(isLesson), guardian: r.boss, minis: r.minis || [] }))
    : careerSections(area).map((s, i) => ({ id: s.id, n: i + 1, objectives: [s], nodes: s.nodes.filter(isLesson), guardian: s.checkpoint, minis: [] }))
  return groups.map((g) => {
    const list = g.nodes.map(lesson)
    const lessonsDone = list.filter((x) => x.node.status === 'done').length
    const done = g.guardian ? g.guardian.status === 'done' : list.length > 0 && lessonsDone === list.length
    // Its mini guardians: each after the last lesson of its leg (`after` = that lesson's id), over lessons from..to.
    const minis = g.minis.map((m) => {
      const leg = list.filter((x) => (x.node.leg || 1) === m.leg)
      return { node: m, after: leg.at(-1)?.node.id || null, from: leg[0]?.no || 0, to: leg.at(-1)?.no || 0 }
    }).filter((m) => m.after)
    return { id: g.id, n: g.n, objectives: g.objectives, lessons: list, lessonsDone, guardian: g.guardian || null, minis, state: done ? 'done' : g.id === current ? 'current' : 'todo' }
  })
}

// THE ACRONYMS of an island or the whole course: learned = in a finished acronym set; core = the "must" tier.
// → { all, learned, core, coreLearned, sets, setsDone }
export function acronymFacts(areas) {
  const out = { all: 0, learned: 0, core: 0, coreLearned: 0, sets: 0, setsDone: 0 }
  for (const a of areas || []) {
    const track = (a.nodes || []).filter((n) => isAcronymTrack(n) && n.kind === 'learn')
    const done = new Set(track.filter((n) => n.status === 'done').flatMap((n) => n.itemIds || []))
    out.sets += track.length; out.setsDone += track.filter((n) => n.status === 'done').length
    for (const it of a.items || []) {
      if (it.kind !== 'acronym') continue
      out.all++
      if (done.has(it.id)) out.learned++
      if (it.tier === 'must') { out.core++; if (done.has(it.id)) out.coreLearned++ }
    }
  }
  return out
}

// THE COURSE'S CARDS: taught in a finished lesson, and in the learner's own deck. → { total, learned, inDeck }
export function courseCards(map) {
  const out = { total: 0, learned: 0, inDeck: 0 }
  for (const a of (map?.areas || []).filter((x) => !isFinalArea(x))) {
    const p = islandProgress(a)
    out.total += p.cards; out.learned += p.cardsLearned; out.inDeck += p.cardsInDeck
  }
  return out
}

// "All islands" and the home rows: a short line of what an island covers (its topics), at most `max` of them.
export const topicsLine = (topics, max = 4) => topics.slice(0, max).map((x) => x.short).join(', ')

// Does a course ship topic pictures (the home's island pictures)?
export const hasTopicArt = (map) => !!CAREER_TOPIC_ART[map?.career?.id]

// THE ONE-TIME NOTES on the course home (journey items 3 and 13), from Legends' feature settings `seen`
// ({ courseIntroSeen, courseNamesSeen }): a course with no progress yet gets the 3-step intro; one with saved progress
// (a learner who knew the old names: domains, regions, region bosses) gets "same progress, new names". Either one,
// dismissed, marks both (the intro already uses the new names). → 'intro' | 'names' | null
export function courseNotice(map, seen = {}) {
  if (!map?.career) return null
  if (seen?.courseIntroSeen || seen?.courseNamesSeen) return null
  return careerHasProgress(map) ? 'names' : 'intro'
}
export const noticeSeenPatch = () => ({ courseIntroSeen: true, courseNamesSeen: true })
