// THE LESSON SCREEN'S READ STATE (pure, tested; docs/plans/2026-12-16-legends-redesign.md Task 5). A lesson's cards
// open one at a time and each ticks "Read" once opened; "Start the quiz" waits until every card is read. A lesson
// already done is never gated (a replay), nor one without cards. The read marks live for the page life only (an
// in-memory Map keyed by mode, island and lesson): nothing is written to the saved map.
import { islandParts, islandNumber } from './careerProgress.js'

// → { read, total, allRead, hint (an i18n key), bar (segments of 4 filled by reading: at most 2) }
export function lessonRead(ids, readSet, { done = false } = {}) {
  const list = [...new Set((ids || []).filter(Boolean))]
  const total = list.length
  const read = done ? total : list.filter((id) => readSet?.has?.(id)).length
  const allRead = total === 0 || read >= total
  const hint = allRead ? 'lgc_readHintDone' : total - read === 1 ? 'lgc_readHintLast' : 'lgc_readHintMany'
  const bar = total ? Math.min(2, Math.ceil((read / total) * 2)) : 2
  return { read, total, allRead, hint, bar }
}

// The footer's line under "N of M read": with no AI key an all-read lesson says the quiz needs one (never "Ready for the
// quiz" beside a Start that can't be pressed).
export const footHint = (r, hasKey) => (r?.allRead && !hasKey ? 'lgc_readHintNoKey' : r?.hint || 'lgc_readHintDone')

// A card's "Category" line is often an outline path ("1.2 Topic > Subtopic > Leaf"): shown as plain words, without the
// outline numbers, its last two steps only (the first repeats the lesson's place).
export function plainCategory(text) {
  const parts = String(text || '').split(/\s+(?:>|›|»|\/|→)\s+/).map((x) => x.replace(/^\d+(?:\.\d+)*\.?\s+/, '').trim()).filter(Boolean)
  return parts.slice(-2).join(' › ')
}

const READ = new Map()
export const lessonKey = (modeId, areaId, nodeId) => `${modeId}:${areaId}:${nodeId}`
export function markRead(key, id) {
  if (!key || !id) return
  const s = READ.get(key) || new Set()
  s.add(id)
  READ.set(key, s)
}
export const readSetFor = (key) => new Set(READ.get(key) || [])
export function forgetRead(key) { if (key) READ.delete(key); else READ.clear() }

// Key points start with a capital (finding 13), unless the first word is code or mixes cases on purpose (iPhone, eFuse).
export function capFirst(text) {
  const s = String(text || '')
  const m = s.match(/^\S+/)
  if (!m) return s
  const word = m[0]
  if (!/^\p{Ll}/u.test(word) || /\p{Lu}/u.test(word.slice(1))) return s
  return word[0].toLocaleUpperCase() + s.slice(1)
}

// LESSON NAMES (the judge, 2026-12-16): "Topic (3/4)" told the learner nothing about a lesson, and a phone cut three of
// them to the same text. A counted lesson is named by its own cards: "Topic: lighting, sensors, infrared sensor".
// `list` (the cards alone, capitalised) is what a narrow row shows first. A lesson without a counter keeps its title.
const BRACKET = /\s*\(([^()]*)\)\s*$/
const bare = (front) => String(front || '').replace(BRACKET, '').trim()
const fold = (s) => String(s || '').toLocaleLowerCase().replace(/\s+/g, ' ').trim()
// "Tide table" → "tide table"; a name with a capital inside ("Polar Star", "TCP knot") stays as written.
const lowerFirst = (s) => (/^\p{Lu}/u.test(s) && !/\p{Lu}/u.test(s.slice(1)) ? s[0].toLocaleLowerCase() + s.slice(1) : s)
export const LESSON_NAME_CARDS = 3
export function lessonName(title, fronts = []) {
  const s = String(title || '').trim()
  const m = /^(.*\S)\s*\(\d+\s*\/\s*\d+\)$/.exec(s)
  if (!m) return { name: s, topic: s, list: '' }
  const topic = m[1]
  const lead = `${fold(topic)}:`
  const names = (fronts || []).map((f) => { const b = bare(f); return fold(b).startsWith(lead) ? b.slice(lead.length).trim() : b }).filter(Boolean)
  // The overview card opens a topic's first lesson and names the topic itself ("Ship signals" in "Signals"): it says
  // nothing new here. When most cards carry the topic word ("Slip knots" in "Knots"), it goes only if it IS the topic.
  const has = names.filter((n) => fold(n).includes(fold(topic)))
  const first = names[0] || ''
  const overview = has.length * 2 > names.length ? fold(first) === fold(topic) : has.includes(first)
  const use = overview && names.length > 1 ? names.slice(1) : names
  if (!use.length) return { name: s, topic: s, list: '' }
  const shown = use.slice(0, LESSON_NAME_CARDS).map(lowerFirst)
  // More cards than shown: ",\u00a0…" (a no-break space keeps the ellipsis on the last card's line).
  const list = shown.join(', ') + (use.length > LESSON_NAME_CARDS ? ',\u00a0…' : '')
  return { name: `${topic}: ${list}`, topic, list: capFirst(list) }
}
// Which lesson rows start a run of one topic: the topic is named there only, and every row leads with its cards (a long
// shared prefix repeated on each row wrapped them to three lines). A row with no card list shows its whole name instead.
export function topicStarts(names) {
  let prev = null
  return (names || []).map((n) => {
    if (!n?.list) { prev = null; return false }
    const start = fold(n.topic) !== prev
    prev = fold(n.topic)
    return start
  })
}
// The name of a lesson node, from its area's cards (never a briefing or an acronym).
export function nodeLessonName(area, node) {
  if (!node) return lessonName('', [])
  const byId = new Map((area?.items || []).map((it) => [it.id, it]))
  const fronts = (node.itemIds || []).map((id) => byId.get(id)).filter((it) => it && it.kind !== 'brief' && it.kind !== 'acronym').map((it) => it.front)
  return lessonName(node.title, fronts)
}
// A card's heading inside its lesson: a trailing bracket that two or more of the lesson's cards share, or that only
// repeats the topic ("Lighting (physical security)" in a Physical security lesson), says nothing there and goes.
// Display only: the card keeps its front for Anki and the quizzes.
export function cardTitle(front, lessonFronts = [], topic = '') {
  let s = String(front || '').trim()
  if (topic && fold(s).startsWith(`${fold(topic)}:`) && s.length > topic.length + 2) s = s.slice(topic.length + 1).trim()
  const m = BRACKET.exec(s)
  if (!m) return s
  const tag = fold(m[1])
  const shared = (lessonFronts || []).filter((f) => fold(BRACKET.exec(String(f || ''))?.[1]) === tag).length >= 2
  return shared || (topic && tag === fold(topic)) ? s.slice(0, m.index).trim() : s
}
// Key points as tags when every one is a short phrase ("Deterrent", "Works in the dark": a bare word in a bulleted list
// read as a broken bullet), as a list when any is a sentence (a full stop, or longer than a phrase).
export const POINT_CHIP = { words: 7, chars: 48 }
export function pointsLayout(points) {
  const list = (points || []).map((p) => String(p || '').trim()).filter(Boolean)
  if (!list.length) return 'list'
  return list.every((p) => p.length <= POINT_CHIP.chars && p.split(/\s+/).length <= POINT_CHIP.words && !/[.!?。！？]$/.test(p)) ? 'chips' : 'list'
}

// "Island 2 · Part 1 · Lesson 3": where a course lesson sits (lesson numbers run across the island, as on the
// island page). Not a course, or not a lesson: null.
export function lessonPlace(map, area, nodeId) {
  if (!map?.career || !area) return null
  for (const p of islandParts(area)) {
    const l = p.lessons.find((x) => x.node.id === nodeId)
    if (l) return { island: islandNumber(map, area), part: p.n, lesson: l.no }
  }
  return null
}
