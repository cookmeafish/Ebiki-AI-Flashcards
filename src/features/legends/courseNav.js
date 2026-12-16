// THE COURSE OVERVIEW AND ITS ISLAND PAGES (docs/plans/2026-11-24-course-island-page.md), the pure half: which island
// page is shown, which region opens on it, what an island row says, where a result's Back goes. No React, no browser;
// CareerMap.jsx and LegendsScreen.jsx read these. Tests: courseNav.test.js.
import { isCareerMap, isFinalArea, currentIsland, currentRegion, currentSection, careerRegions, nextCareerStep } from './career'
import { islandNumber } from './careerProgress'

// The island and the "how regions work" line stay on the island page until this many of its steps are done: a learner
// who only ever pressed Continue first sees the island page after lesson 1, and must still meet its intro there.
export const INTRO_UNTIL = 2

const required = (area) => (area?.nodes || []).filter((n) => !n.optional)

// The island an id names on this course map, or null (a stale id after Start over, a switch to the adventure, a park,
// a rebuild or the final raid: the overview shows instead).
export function islandFor(map, id) {
  if (id == null || !isCareerMap(map)) return null
  return (map.areas || []).find((a) => a.id === id && !isFinalArea(a)) || null
}

// The island a step belongs to (nextCareerStep's answer or { area, node }); null for the final raid.
export const stepIsland = (step) => (step?.area && !isFinalArea(step.area) ? step.area.id ?? null : null)

// The region (layout 2) or objective (layout 1) in progress on an island.
export const islandCurrent = (area) => (area?.regions?.length ? currentRegion(area) : currentSection(area))

// The region (or objective) shown open. `memo` = the learner's own toggle on this island in this page life:
// { chosen: id | null (all closed), atCurrent: the island's current region when they toggled }. Progress beats memory:
// once the current region moves on (a region boss beaten), the new current region opens.
export function islandOpenRegion(area, memo) {
  const cur = islandCurrent(area)
  if (memo && typeof memo === 'object' && 'chosen' in memo && memo.atCurrent === cur) return memo.chosen ?? null
  return cur
}

// What an island row says (one source for the visible badge and the screen reader name):
// { done, total, state, region, bosses, bossesBeaten }. state: 'cleared' | 'start' (the island to begin, nothing done
// yet: "In progress" was untrue for a newcomer) | 'here' (in progress; `region` = { n, of } on a regions course) |
// 'new' (no badge: another island, started or not).
export function islandRowFacts(area, map) {
  const req = required(area)
  const done = req.filter((n) => n.status === 'done').length
  const total = req.length
  const bosses = (area?.nodes || []).filter((n) => n.kind === 'boss' && n.stage !== 'mid') // guardians and the island boss (minis are counted on the island page)
  const facts = { done, total, state: 'new', region: null, bosses: bosses.length, bossesBeaten: bosses.filter((n) => n.status === 'done').length }
  if (area?.status === 'done') return { ...facts, state: 'cleared' }
  if (currentIsland(map?.areas)?.id !== area?.id) return facts
  if (!done) return { ...facts, state: 'start' }
  const regions = area.regions?.length ? careerRegions(area) : []
  const cur = regions.length ? currentRegion(area) : null
  const i = regions.findIndex((r) => r.id === cur)
  return { ...facts, state: 'here', region: i >= 0 ? { n: regions[i].n || i + 1, of: regions.length } : null }
}

// Where a result screen's Back goes on a course: that island's page ("Back to Island N", N its place among the
// islands), or the overview for the final exam ("Back to the map"). → { island, labelKey, n }
export function resultBack(map, result) {
  const a = islandFor(map, result?.area?.id)
  return a ? { island: a.id, labelKey: 'lg_toIsland', n: islandNumber(map, a) } : { island: null, labelKey: 'lg_toMap', n: '' }
}

// The course's next step when it lies on this island (the island page's "Up next here"), else null.
export function nextOnIsland(map, areaId) {
  if (!isCareerMap(map)) return null
  const next = nextCareerStep(map.areas)
  return next && next.area?.id === areaId ? next : null
}

// Does the island page still introduce the island (its story open, the "how regions work" line)?
export const introShown = (area) => required(area).filter((n) => n.status === 'done').length < INTRO_UNTIL

// Where focus lands when the learner comes back to an island page from a step: the tile of the step just played when it
// is drawn (its region open), else the island's next step when drawn, else the page's heading. `drawn(id)` says whether
// a step's tile is on the page. → a node id, or null for the heading.
export function returnFocusStep(map, area, playedId, drawn) {
  if (playedId && drawn(playedId)) return playedId
  const next = nextOnIsland(map, area?.id)
  if (next?.node && drawn(next.node.id)) return next.node.id
  return null
}

// Esc closes the island page and the lesson (journey item 23): a plain Esc only, never one a dialog, an overlay or a
// nested handler took (`dialogOpen`, defaultPrevented), never mid IME composition, never while typing in a field.
const FIELD_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT'])
export function escClosesPage(e, { dialogOpen = false } = {}) {
  if (!e || (e.key !== 'Escape' && e.key !== 'Esc')) return false
  if (dialogOpen || e.defaultPrevented || e.isComposing) return false
  const tg = e.target
  if (tg && (FIELD_TAGS.has(String(tg.tagName || '').toUpperCase()) || tg.isContentEditable)) return false
  return true
}
