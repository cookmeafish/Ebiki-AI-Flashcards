// The Anki mirror's refresh plan (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task A). Pure: given the
// mirror and what one refresh read from Anki, it says what to change, or to KEEP the mirror as it is.
// Rules (owner A1: Anki is the one master; never write back what failed to read):
// - a failed read or a short batch (a row asked for and not returned) changes nothing;
// - a malformed row is left out (its stored copy, if any, stays) and named in `bad`, never half stored;
// - every read carries Anki's complete id lists, so rows Anki no longer has are dropped; but empty lists over a
//   mirror with rows are believed only with `confirmedEmpty` (an empty answer is more often a fault than a wipe);
// - which collection a read belongs to is decided by `resolveKey` before the plan (the plan never parks).
import { cardFromInfo, noteFromInfo, sameRow } from './model.js'

export const MIRROR_FORMAT = 2

export const emptyMirror = () => ({ format: MIRROR_FORMAT, key: null, profile: null, cards: {}, notes: {}, decks: {}, models: {}, readAt: null, fullAt: null })

const ids = (list) => new Set((list || []).map(String))
const keep = (reason) => ({ keep: true, reason })
const hasRows = (m) => !!m && (Object.keys(m.cards || {}).length > 0 || Object.keys(m.notes || {}).length > 0)
const sameMap = (a, b) => sameRow(a || {}, b || {})

// The smallest id without spreading the list into arguments (a big collection overflowed the call stack).
function minOf(list) {
  let min = Infinity
  for (const v of list || []) { const n = Number(v); if (Number.isFinite(n) && n < min) min = n }
  return min === Infinity ? null : min
}

// The collection key (settled 2026-12-16 from AnkiConnect's docs, which return no creation time): the profile name
// plus the smallest note id, which is the oldest note's creation time in ms.
export function collectionKey(profile, noteIds) {
  if (typeof profile !== 'string' || !profile) return null
  const min = minOf(noteIds)
  return `${profile}|${min === null ? 'empty' : min}`
}

// Which collection a read belongs to. The SAME profile whose notes still mostly match the mirror stays the same
// collection even when its oldest note was deleted (the key would otherwise change and force a full rebuild).
// -> { key } or { keep: reason } (empty id lists over the same profile's mirror with rows).
export const SAME_COLLECTION_SHARE = 0.5
export function resolveKey(mirror, read) {
  if (!read?.ok || typeof read.profile !== 'string' || !read.profile || !read.ids) return { keep: 'no collection key' }
  const noteIds = read.ids.notes || []
  if (mirror?.key && mirror.profile === read.profile) {
    if (!noteIds.length && !(read.ids.cards || []).length && hasRows(mirror) && !read.confirmedEmpty) return { keep: 'empty id lists over a mirror with cards' }
    const stored = Object.keys(mirror.notes || {})
    if (stored.length && noteIds.length) {
      const live = ids(noteIds)
      let shared = 0
      for (const id of stored) if (live.has(id)) shared++
      if (shared / Math.min(stored.length, noteIds.length) >= SAME_COLLECTION_SHARE) return { key: mirror.key }
    }
  }
  return { key: collectionKey(read.profile, noteIds) }
}

// read = { ok, error?, profile, full, confirmedEmpty?, asked: { cards: [id], notes: [id] }, cards: [info],
//          notes: [info], ids: { cards: [id], notes: [id] }, decks?: { name: id }, models?: { name: id } }
// -> { keep, reason } | { changes: { putCards, putNotes, dropCards, dropNotes }, meta, bad: { cards, notes }, same }
export function planMirrorRefresh(mirror, read, { now = 0, key } = {}) {
  if (!read || read.ok !== true) return keep(`read failed${read?.error ? `: ${read.error}` : ''}`)
  if (typeof key !== 'string' || !key) return keep('no collection key')
  if (!read.ids || !Array.isArray(read.ids.cards) || !Array.isArray(read.ids.notes)) return keep('read without id lists')
  const have = mirror || emptyMirror()
  if (!read.ids.cards.length && !read.ids.notes.length && hasRows(have) && !read.confirmedEmpty) return keep('empty id lists over a mirror with cards')
  const cardsRead = read.cards || []
  const notesRead = read.notes || []
  const gotCards = ids(cardsRead.map((c) => c?.cardId))
  const gotNotes = ids(notesRead.map((n) => n?.noteId))
  for (const id of ids(read.asked?.cards)) if (!gotCards.has(id)) return keep(`partial read: card ${id} not returned`)
  for (const id of ids(read.asked?.notes)) if (!gotNotes.has(id)) return keep(`partial read: note ${id} not returned`)
  const bad = { cards: [], notes: [] }
  const shape = (rows, fn, idKey, out) => rows.flatMap((r) => { try { return [fn(r)] } catch { out.push(r[idKey]); return [] } })
  const cards = shape(cardsRead, cardFromInfo, 'cardId', bad.cards)
  const notes = shape(notesRead, noteFromInfo, 'noteId', bad.notes)
  const putCards = cards.filter((c) => !have.cards[c.cardId] || !sameRow(have.cards[c.cardId], c))
  const putNotes = notes.filter((n) => !have.notes[n.noteId] || !sameRow(have.notes[n.noteId], n))
  const liveCards = ids(read.ids.cards)
  const liveNotes = ids(read.ids.notes)
  const dropCards = Object.keys(have.cards).filter((id) => !liveCards.has(id)).map(Number)
  const dropNotes = Object.keys(have.notes).filter((id) => !liveNotes.has(id)).map(Number)
  const decks = read.decks && typeof read.decks === 'object' ? read.decks : have.decks || {}
  const models = read.models && typeof read.models === 'object' ? read.models : have.models || {}
  const meta = { key, profile: read.profile ?? have.profile ?? null, decks, models, readAt: now, fullAt: read.full ? now : have.fullAt ?? null }
  const same = have.key === key && !putCards.length && !putNotes.length && !dropCards.length && !dropNotes.length && sameMap(have.decks, decks) && sameMap(have.models, models)
  return { changes: { putCards, putNotes, dropCards, dropNotes }, meta, bad, same }
}

// Applies a plan's changes; returns a NEW mirror (the input is never modified).
export function applyChanges(mirror, plan) {
  const base = mirror || emptyMirror()
  const cards = { ...base.cards }
  const notes = { ...base.notes }
  const { putCards = [], putNotes = [], dropCards = [], dropNotes = [] } = plan.changes || {}
  for (const c of putCards) cards[c.cardId] = c
  for (const n of putNotes) notes[n.noteId] = n
  for (const id of dropCards) delete cards[id]
  for (const id of dropNotes) delete notes[id]
  return { ...base, format: MIRROR_FORMAT, ...plan.meta, cards, notes }
}

// What an incremental read must re-read beyond rows whose own mod changed: cards of a RENAMED deck or note type (a
// rename changes neither the card's nor the note's mod) and notes of a renamed note type. Names map name -> id.
export function renamedRows(mirror, decks, models) {
  const renamed = (before, after) => {
    const nameOf = new Map(Object.entries(after || {}).map(([name, id]) => [String(id), name]))
    return new Set(Object.entries(before || {}).filter(([name, id]) => nameOf.has(String(id)) && nameOf.get(String(id)) !== name).map(([name]) => name))
  }
  const oldDecks = renamed(mirror?.decks, decks)
  const oldModels = renamed(mirror?.models, models)
  const cards = Object.values(mirror?.cards || {}).filter((c) => oldDecks.has(c.deckName) || oldModels.has(c.modelName)).map((c) => c.cardId)
  const notes = Object.values(mirror?.notes || {}).filter((n) => oldModels.has(n.modelName)).map((n) => n.noteId)
  return { cards, notes }
}
