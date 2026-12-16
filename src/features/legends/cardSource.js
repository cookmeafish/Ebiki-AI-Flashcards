// WHERE A CUSTOM DECK'S ADVENTURE GETS ITS CARDS (pure, tested; docs/plans/2026-12-16-legends-redesign.md, Task 10).
// Two sources, chosen per deck when its adventure starts and changeable in its settings:
//   'generate': Ebi plans new topics and writes the lessons (the behaviour every map had before), with optional
//               Discover-style settings (`start.gen`: kinds of items, level, new items per lesson);
//   'deck':     the map is built from the deck's OWN notes with no AI call (works without a key), and grows as cards
//               are added. Each item is a note (front, back, `cardNoteId`), so "Add to deck" never offers it again.
// The setting lives ON THE MAP (`map.source`), and a mode's map IS its deck's map: an absent field reads as today's
// behaviour, so no stored data changes. Switching parks the map on screen in its own slot (store.js, one per kind:
// course, adventure, deck) and brings the other back, so no progress is ever thrown away.
import { isUsageTag } from '../../tags/usage'
import { parseAreaDetail, normalizeMap, freshMotif, slug, ITEMS, PER_LESSON, AREAS, PALETTES, MAP_VERSION } from './map'

export const CARD_SOURCES = ['generate', 'deck']
export const DECK_TAG_MIN = 6                 // a tag with this many notes (among those placed now) makes its own area
export const DECK_MIN_NOTES = ITEMS.min * 2   // fewer notes than this: "add at least N" (never a map of one tiny area)
export const DECK_AHEAD = AREAS.plan          // areas built ahead of the learner (a big deck is not built all at once)
export const DECK_REFILL_AT = 2               // fewer areas than this ahead: place more of the deck's notes
const FRONT_MAX = 160
const TITLE_MAX = 60
const SKIPPED_MAX = 2000
// Tags that sort nothing by topic: Ebiki's own and its usage families (every language card carries freq-*), Anki's flags.
const APP_TAGS = new Set(['ebiki', 'legends', 'leech', 'marked', 'duplicate'])
const topicTag = (tag) => { const k = String(tag || '').trim().toLowerCase(); return !!k && !APP_TAGS.has(k) && !k.startsWith('lg-') && !isUsageTag(k) }

export const cardSourceOf = (map) => (map?.source === 'deck' ? 'deck' : 'generate')
// The park slot a map belongs in (store.js): a course, a generated adventure, or a deck-built one.
export const mapKindOf = (map) => (map?.career?.id ? 'course' : map?.source === 'deck' ? 'deck' : 'adventure')

// Enough notes for "Only my deck"? null (the store could not say) is never enough.
export function deckSourceReady(count) {
  if (count == null || !Number.isFinite(Number(count))) return { ok: false, count: null, need: DECK_MIN_NOTES, unknown: true }
  const n = Math.max(0, Math.floor(Number(count)))
  return { ok: n >= DECK_MIN_NOTES, count: n, need: Math.max(0, DECK_MIN_NOTES - n) }
}

// HTML field text as plain text (the app's noteText already strips it; this is the pure fallback).
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
export function plainText(s) {
  return String(s ?? '')
    .replace(/\[sound:[^\]]*\]/g, '')
    .replace(/<(?:br|hr)[^>]*>|<\/(?:div|p|li|tr)>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m }
      return ENTITIES[e.toLowerCase()] ?? m
    })
    .replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim()
}
const frontKey = (s) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, FRONT_MAX).toLowerCase()

// [{ noteId, front, back, tags }] → the usable ones in the order they were added (Anki's ids are creation times), each
// front once; `skipped` = ids left out (empty side, a repeat of a front already on the map or earlier in the list).
export function deckNotes(raw, { takenFronts = [] } = {}) {
  const seen = new Set(takenFronts.map(frontKey))
  const out = []; const skipped = []
  const list = [...(raw || [])].filter((n) => n && n.noteId != null).sort((a, b) => Number(a.noteId) - Number(b.noteId))
  for (const n of list) {
    const front = plainText(n.front).replace(/\s+/g, ' ').slice(0, FRONT_MAX)
    const back = plainText(n.back)
    const k = frontKey(front)
    if (!front || !back || seen.has(k)) { skipped.push(n.noteId); continue }
    seen.add(k)
    out.push({ noteId: n.noteId, front, back, tags: Array.isArray(n.tags) ? n.tags.map(String) : [] })
  }
  return { notes: out, skipped }
}

// "Trees::Conifers" → "Conifers"; "a_tag" → "A tag".
export function tagTitle(tag) {
  const last = String(tag || '').split('::').pop().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  return (last.charAt(0).toUpperCase() + last.slice(1)).slice(0, TITLE_MAX)
}
// n split into parts of at most `max`, as even as they come (32 → 16 + 16, never 24 + 8).
const evenParts = (n, max) => { const k = Math.ceil(n / max); const base = Math.floor(n / k); return Array.from({ length: k }, (_, i) => base + (i < n % k ? 1 : 0)) }

// Group notes into areas: a topic tag carried by DECK_TAG_MIN+ of them makes an area (a note with two such tags goes to
// the tag met first), the rest go in chunks of ITEMS.max ("Cards 1 to 24", numbered on from `chunked` already placed); a
// leftover under ITEMS.min waits for more cards. Groups in the order their first card was added; at most `limit`.
// `names`: { range(from, to), part(title, n) } in the user's language. → { groups: [{ title, notes }], waiting }
function groupNotes(notes, { names, chunked = 0, limit = Infinity }) {
  const firstAt = new Map(); const count = new Map(); const label = new Map()
  for (const n of notes) for (const tag of n.tags) {
    if (!topicTag(tag)) continue
    const k = tag.trim().toLowerCase()
    if (!firstAt.has(k)) { firstAt.set(k, Number(n.noteId)); label.set(k, tag.trim()) }
    count.set(k, (count.get(k) || 0) + 1)
  }
  const tags = [...count.keys()].filter((k) => count.get(k) >= DECK_TAG_MIN).sort((a, b) => firstAt.get(a) - firstAt.get(b))
  const used = new Set(); const groups = []
  for (const k of tags) {
    const mine = notes.filter((n) => !used.has(n.noteId) && n.tags.some((x) => x.trim().toLowerCase() === k))
    if (mine.length < DECK_TAG_MIN) continue // most of them went to an earlier tag
    const title = tagTitle(label.get(k))
    if (!title) continue
    const sizes = evenParts(mine.length, ITEMS.max)
    let at = 0
    sizes.forEach((size, i) => { groups.push({ title: sizes.length > 1 ? names.part(title, i + 1) : title, notes: mine.slice(at, at + size) }); at += size })
    for (const n of mine) used.add(n.noteId)
  }
  const rest = notes.filter((n) => !used.has(n.noteId))
  let waiting = 0; let num = chunked
  for (let i = 0; i < rest.length; i += ITEMS.max) {
    const part = rest.slice(i, i + ITEMS.max)
    if (part.length < ITEMS.min) { waiting = part.length; break }
    groups.push({ title: names.range(num + 1, num + part.length), notes: part, chunk: true })
    num += part.length
  }
  groups.sort((a, b) => Number(a.notes[0].noteId) - Number(b.notes[0].noteId))
  const kept = groups.slice(0, limit)
  // A chunk left for later is numbered again when it is placed: the titles of the kept chunks are renumbered in order.
  let n2 = chunked
  for (const g of kept) if (g.chunk) { g.title = names.range(n2 + 1, n2 + g.notes.length); n2 += g.notes.length }
  return { groups: kept, waiting, chunked: n2 }
}

// One area per group: its items are the notes (kind 'term', `cardNoteId` set), its ladder the plain one map.js builds
// for any list of items (lessons of PER_LESSON.max, Weak spots, the boss). Detailed at once: nothing is generated.
function areaFrom(group, { usedIds, motifs, index }) {
  const id = slug(group.title, usedIds, 'cards')
  const detail = parseAreaDetail({ items: group.notes.map((n) => ({ kind: 'term', front: n.front, back: n.back })) }, (s) => s, { areaId: id })
  if (!detail) return null
  const byFront = new Map(group.notes.map((n) => [frontKey(n.front), n.noteId]))
  const items = detail.items.map((it) => ({ ...it, cardNoteId: byFront.get(frontKey(it.front)) ?? null }))
  return {
    id, title: group.title, theme: '', motif: freshMotif('', motifs), palette: PALETTES[index % PALETTES.length],
    status: 'locked', detailed: true, frozen: false, items, nodes: detail.nodes, bossName: '', fromDeck: true,
  }
}

// The deck's notes not on the map yet, as new areas: the map as it was when nothing is new (the same object, so no
// write), else the map with the areas appended. Areas already there are never touched (their progress stays).
// `limit`: areas to add at most (default: up to DECK_AHEAD ahead of the learner).
export function appendDeckAreas(map, rawNotes, { names, limit, now = Date.now() } = {}) {
  const areas = map?.areas || []
  const placed = new Set(areas.flatMap((a) => (a.items || []).map((it) => it.cardNoteId)).filter((x) => x != null).map(String))
  const skippedBefore = new Set((map?.deckSource?.skipped || []).map(String))
  const fresh = (rawNotes || []).filter((n) => n && !placed.has(String(n.noteId)) && !skippedBefore.has(String(n.noteId)))
  const { notes, skipped } = deckNotes(fresh, { takenFronts: areas.flatMap((a) => (a.items || []).map((it) => it.front)) })
  const room = limit ?? Math.max(0, DECK_AHEAD - aheadOf(map))
  const { groups, chunked } = groupNotes(notes, { names, chunked: map?.deckSource?.chunked || 0, limit: room })
  if (!groups.length && !skipped.length) return map
  const usedIds = new Set(areas.map((a) => a.id))
  const motifs = new Set(areas.map((a) => a.motif))
  const add = groups.map((g, i) => areaFrom(g, { usedIds, motifs, index: areas.length + i })).filter(Boolean)
  const deckSource = { ...(map?.deckSource || {}), chunked, skipped: [...skippedBefore, ...skipped.map(String)].slice(-SKIPPED_MAX).map((x) => (/^\d+$/.test(x) ? Number(x) : x)) }
  return normalizeMap({ ...map, areas: [...areas, ...add], deckSource, updatedAt: now })
}

// Areas from a list of notes (the first build, and tests): { areas, waiting }.
export function deckAreas(rawNotes, { names, limit = Infinity } = {}) {
  const { notes } = deckNotes(rawNotes)
  const { groups, waiting } = groupNotes(notes, { names, limit })
  const usedIds = new Set(); const motifs = new Set()
  return { areas: groups.map((g, i) => areaFrom(g, { usedIds, motifs, index: i })).filter(Boolean), waiting }
}

// A new map built from the deck (version 1: a plain map every build reads), first area open.
export function buildDeckMap({ modeId, subject, start, notes, deck, names }, now = Date.now()) {
  const empty = {
    version: MAP_VERSION, modeId, subject: { name: String(subject?.name || ''), description: String(subject?.description || '') },
    createdAt: now, updatedAt: now, start: start || null, source: 'deck', deckSource: { deck: String(deck || ''), chunked: 0, skipped: [] }, areas: [],
  }
  return appendDeckAreas(empty, notes, { names, limit: DECK_AHEAD, now })
}

// Areas from the open one to the end (all done: 0).
function aheadOf(map) {
  const areas = map?.areas || []
  const i = areas.findIndex((a) => a.status !== 'done')
  return i < 0 ? 0 : areas.length - i
}
// Time to place more of the deck's notes (new cards, or the next part of a big deck)?
export const deckNeedsMore = (map) => cardSourceOf(map) === 'deck' && aheadOf(map) < DECK_REFILL_AT + 1

// ── "Generate new cards": the Discover-style settings ────────────────────────────────────────────────────────
// Stored on the map's start (`start.gen`); the defaults are today's behaviour, and change no prompt at all.
export const GEN_DEFAULTS = { kinds: 'mixed', level: 'auto', perLesson: 'auto' }
export const GEN_OPTIONS = { kinds: ['mixed', 'terms', 'rules', 'skills'], level: ['auto', 'easier', 'harder'], perLesson: ['auto', 2, 3] }
export function shapeGen(gen) {
  const g = gen && typeof gen === 'object' ? gen : {}
  const per = /^\d+$/.test(String(g.perLesson ?? '')) ? Number(g.perLesson) : g.perLesson
  return {
    kinds: GEN_OPTIONS.kinds.includes(g.kinds) ? g.kinds : GEN_DEFAULTS.kinds,
    level: GEN_OPTIONS.level.includes(g.level) ? g.level : GEN_DEFAULTS.level,
    perLesson: GEN_OPTIONS.perLesson.includes(per) ? per : GEN_DEFAULTS.perLesson,
  }
}
export const genIsDefault = (gen) => { const g = shapeGen(gen); return Object.keys(GEN_DEFAULTS).every((k) => g[k] === GEN_DEFAULTS[k]) }
export const perLessonRange = (gen) => { const p = shapeGen(gen).perLesson; return p === 'auto' ? PER_LESSON : { min: p, max: p } }

const LEVEL_LINE = {
  easier: 'Make it a little easier than the learner\'s level: gentle steps and more review.',
  harder: 'Make it a step harder than the learner\'s level: a stretch, never unfair.',
}
// Extra lines for the map plan (none for the defaults).
export function genPlanLines(gen, subject) {
  const g = shapeGen(gen); const lang = !!subject?.isLanguage
  const kinds = {
    terms: lang ? 'Lean the areas toward vocabulary: words and phrases for real situations.' : 'Lean the areas toward key terms and what they mean.',
    rules: lang ? 'Give rules more room: more areas on grammar and orthography.' : 'Give principles and rules more room.',
    skills: lang ? 'Lean the areas toward doing things: real-life tasks and conversations.' : 'Lean the areas toward doing: procedures and real cases.',
  }[g.kinds]
  return [kinds, LEVEL_LINE[g.level]].filter(Boolean)
}
// Extra lines for one area's lessons (none for the defaults; new items per lesson goes into the prompt's own numbers).
export function genAreaLines(gen, subject) {
  const g = shapeGen(gen); const lang = !!subject?.isLanguage
  const kinds = {
    terms: `Most items are "term" items (${lang ? 'words and phrases' : 'terms and what they mean'}); still at least one "rule" item.`,
    rules: `About half of the items are "rule" items (${lang ? 'grammar and orthography' : 'principles and rules of thumb'}).`,
    skills: `About half of the items are "skill" items (something to DO: ${lang ? 'a real-life task in the language' : 'a procedure or a real case'}).`,
  }[g.kinds]
  return [kinds, LEVEL_LINE[g.level]].filter(Boolean)
}
