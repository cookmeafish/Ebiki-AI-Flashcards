// syncCardText / staleItemIds (plan D3.6): a saved course map keeps the card
// text it started with; a newer course package may have corrected text.
// Pure functions: inputs are never mutated.

import { cardSig } from './examQuestion.js'

const findArea = (areas, areaId) =>
  (Array.isArray(areas) ? areas : []).find((a) => a && a.id === areaId) || null

// The ONE area of `map` whose id is areaId gets its item front/back replaced
// by the package's, but only for items that are in the package area, whose
// cardSig differs, and that are not the learner's own card (cardNoteId).
// Returns { map, changed }: the SAME input map when nothing changes, a new
// map object with shallow copies along the changed path only otherwise.
export const syncCardText = (map, pkg, areaId) => {
  if (!map || !Array.isArray(map.areas)) return { map, changed: [] }
  const mapArea = findArea(map.areas, areaId)
  if (!mapArea || !Array.isArray(mapArea.items)) return { map, changed: [] }
  const pkgArea = findArea(pkg && pkg.areas, areaId)
  if (!pkgArea || !Array.isArray(pkgArea.items)) return { map, changed: [] }

  const pkgItems = new Map()
  for (const item of pkgArea.items) {
    if (item) pkgItems.set(item.id, item)
  }

  const changed = []
  const newItems = mapArea.items.map((item) => {
    if (!item) return item
    const pkgItem = pkgItems.get(item.id)
    if (!pkgItem) return item
    if (item.cardNoteId != null) return item // a card the learner added to their own deck is never changed
    if (typeof pkgItem.front !== 'string' || pkgItem.front === '') return item // package text must be non-empty
    if (typeof pkgItem.back !== 'string' || pkgItem.back === '') return item
    if (cardSig(item) === cardSig(pkgItem)) return item
    changed.push(item.id)
    return { ...item, front: pkgItem.front, back: pkgItem.back }
  })

  if (changed.length === 0) return { map, changed: [] }

  const newArea = { ...mapArea, items: newItems }
  const newAreas = map.areas.map((a) => (a === mapArea ? newArea : a))
  return { map: { ...map, areas: newAreas }, changed }
}

// Ids, in map item order, of the area's items that have an entry in `cards`
// (object keyed by item id, each { sig }) whose sig differs from cardSig(item).
// Items without an entry are skipped. Unknown area, null map or null cards -> [].
export const staleItemIds = (map, areaId, cards) => {
  if (!map || !cards) return []
  const mapArea = findArea(map.areas, areaId)
  if (!mapArea || !Array.isArray(mapArea.items)) return []
  const out = []
  for (const item of mapArea.items) {
    if (!item) continue
    if (!Object.prototype.hasOwnProperty.call(cards, item.id)) continue
    const entry = cards[item.id]
    if (!entry || typeof entry.sig !== 'string') continue
    if (entry.sig !== cardSig(item)) out.push(item.id)
  }
  return out
}