// WHICH BANK SLOTS A COURSE LESSON'S QUIZ GETS (pure; docs/plans/2026-11-16-exam-format-questions.md D4.1): one new
// card asked once from a level 1 `d` slot, then up to 4 REVIEW cards from earlier DONE lessons of the SAME objective
// (shakiest first), each once from a level 1 `s` slot. The format gate comes from the map alone: while fewer than 3
// lessons of the course are done, no pick-N and no negative stem. Only bank.js is imported; inputs are never
// mutated; no browser APIs.

import { eligibleSlots, pickSlot, pickSpare } from './bank.js'

// The objective a card id names: 'i9-2-4be07a13' -> '9.2'. Anything else (no /^i(\d+)-(\d+)-/ match): null.
export function objectiveOf(itemId) {
  const m = typeof itemId === 'string' && itemId.match(/^i(\d+)-(\d+)-/)
  return m ? `${m[1]}.${m[2]}` : null
}

// How many lessons the learner has finished: nodes with kind 'learn' and status 'done' across all of map.areas.
// Acronym-track sets (kind 'learn' with a `track` field) are NOT lessons. A null (or area-less) map counts 0.
export function completedLessons(map) {
  const areas = Array.isArray(map?.areas) ? map.areas : []
  let n = 0
  for (const area of areas) {
    const nodes = Array.isArray(area?.nodes) ? area.nodes : []
    for (const node of nodes)
      if (node && node.kind === 'learn' && node.status === 'done' && node.track == null) n += 1
  }
  return n
}

const isCard = (it) => it.kind !== 'brief' && it.kind !== 'acronym'

// Plan the bank quiz of ONE lesson node. area, node and every option are never mutated.
// Success: { bank: true, obj, items: [{ item, role, slot, spare, want }] }: new cards first, then review cards.
// Failure: { bank: false, reason, obj, items: [] } with reason 'notLesson' | 'empty' | 'notShipped' | 'stale' |
// 'noSlot'. A review card that is stale, has no manifest entry or no eligible slot is SKIPPED (the lesson stays
// bank); a NEW card in that state fails the whole lesson.
export function planLessonQuiz(area, node, opts = {}) {
  const { manifest, pick, reports = {}, stale = [], completed = 0, rand = Math.random } = opts || {}
  if (!node || node.kind !== 'learn') return { bank: false, reason: 'notLesson', obj: null, items: [] }

  // The objective: the node's own section when it has one, else the objective of its first item id.
  const itemIds = Array.isArray(node.itemIds) ? node.itemIds : []
  const obj = node.section != null ? node.section : objectiveOf(itemIds[0])

  // NEW cards: the area items named in node.itemIds, in that order, quizzable kinds only, de-duplicated (a card
  // id named twice is asked once).
  const byId = new Map((Array.isArray(area?.items) ? area.items : []).filter((it) => it).map((it) => [it.id, it]))
  const newCards = [...new Set(itemIds)].map((id) => byId.get(id)).filter((it) => it && isCard(it))
  if (newCards.length === 0) return { bank: false, reason: 'empty', obj, items: [] }

  if (!manifest?.objectives?.[obj]) return { bank: false, reason: 'notShipped', obj, items: [] }

  // The format gate (from the map alone): the first two lessons ask one definition question without a negative
  // stem; from the third done lesson on, select-3 with negative stems allowed. Level is always 1.
  const gate = completed < 3 ? { pick: 1, neg: false } : { pick: 3, neg: true }
  const wantFor = (kinds) => ({ kinds, level: 1, pick: gate.pick, neg: gate.neg })

  const cards = manifest.objectives[obj].cards || {}
  const staleSet = new Set(Array.isArray(stale) ? stale : [])
  const orderOf = (id) => pick?.cards?.[id] || ''

  // One planned entry, or null when the card cannot be planned (stale, no manifest entry, no eligible slot).
  const planCard = (it, role, want) => {
    if (staleSet.has(it.id)) return null
    const slots = cards[it.id]?.slots
    if (typeof slots !== 'string') return null
    const eligible = eligibleSlots(slots, want, { reported: reports?.[it.id] || [] })
    if (eligible.length === 0) return null
    const slot = pickSlot(eligible, orderOf(it.id), rand)
    if (slot === null || slot === undefined) return null
    return { item: it, role, slot, spare: pickSpare(eligible, orderOf(it.id), slot, rand), want }
  }

  // NEW cards first: any of them stale or slot-less fails the WHOLE lesson.
  const items = []
  for (const it of newCards) {
    const entry = planCard(it, 'new', wantFor(['definition']))
    if (entry === null) return { bank: false, reason: staleSet.has(it.id) ? 'stale' : 'noSlot', obj, items: [] }
    items.push(entry)
  }

  // REVIEW cards: items of the nodes BEFORE this one that are done 'learn' nodes of the SAME objective (a node's
  // objective = its section, else objectiveOf its first item id; two missing sections are never equal), not among
  // the new cards, no duplicates; shakiest first (seen ? right/seen : 0.5, ascending; ties: fewer seen first, like weakItems);
  // the first 4 that are USABLE (a stale/slot-less review card is skipped, the lesson stays bank).
  const newIds = new Set(newCards.map((it) => it.id))
  const nodes = Array.isArray(area?.nodes) ? area.nodes : []
  // Position of the node in area.nodes: by reference when the caller passes one of this area's own nodes, else by
  // node id (callers may hand in a node built from a different copy of the map).
  let at = nodes.indexOf(node)
  if (at < 0 && node && node.id != null) at = nodes.findIndex((n) => n && n.id === node.id)
  const prevNodes = at >= 0 ? nodes.slice(0, at) : []
  const wantReview = wantFor(['scenario'])
  const candidates = []
  const taken = new Set()
  for (const n of prevNodes) {
    if (!n || n.kind !== 'learn' || n.status !== 'done') continue
    const nObj = n.section != null ? n.section : objectiveOf((Array.isArray(n.itemIds) ? n.itemIds : [])[0])
    if (nObj == null || nObj !== obj) continue
    for (const id of (Array.isArray(n.itemIds) ? n.itemIds : [])) {
      const it = byId.get(id)
      if (!it || !isCard(it) || newIds.has(id) || taken.has(id)) continue
      taken.add(id)
      candidates.push(it)
    }
  }
  const shaky = (it) => (it.seen ? (it.right || 0) / it.seen : 0.5)
  candidates.sort((a, b) => shaky(a) - shaky(b) || (a.seen || 0) - (b.seen || 0))
  let used = 0
  for (const it of candidates) {
    if (used >= 4) break
    const entry = planCard(it, 'review', wantReview)
    if (entry === null) continue
    items.push(entry)
    used += 1
  }

  return { bank: true, obj, items }
}