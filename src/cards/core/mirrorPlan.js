// The Anki mirror's refresh plan (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task A). Pure: given the
// mirror and what one refresh read from Anki, it says what to change, or to KEEP the mirror as it is.
// Rules (owner A1: Anki is the one master; never write back what failed to read):
// - a failed read, a short batch (fewer rows than asked) or a malformed row changes nothing;
// - "Anki has no cards" is believed only with `confirmedEmpty`; an empty full id list over a mirror with cards keeps;
// - another collection key PARKS the old mirror (nothing merged or deleted);
// - rows are dropped only by a FULL read's id lists, never by an incremental one.
import { cardFromInfo, noteFromInfo, sameRow } from './model.js'

export const MIRROR_FORMAT = 1

export const emptyMirror = () => ({ format: MIRROR_FORMAT, key: null, profile: null, cards: {}, notes: {}, readAt: null, fullAt: null })

const ids = (list) => new Set((list || []).map(String))
const keep = (reason) => ({ keep: true, reason })

// read = { ok, error?, key, profile, full, confirmedEmpty?, asked: { cards: [id], notes: [id] }, cards: [info],
//          notes: [info], ids: { cards: [id], notes: [id] } | null (full reads only) }
export function planMirrorRefresh(mirror, read, { now = 0 } = {}) {
  if (!read || read.ok !== true) return keep(`read failed${read?.error ? `: ${read.error}` : ''}`)
  if (typeof read.key !== 'string' || !read.key) return keep('no collection key')
  if (mirror?.key && mirror.key !== read.key) return { park: true, from: mirror.key, to: read.key }
  const cardsRead = read.cards || []
  const notesRead = read.notes || []
  const askedCards = ids(read.asked?.cards)
  const askedNotes = ids(read.asked?.notes)
  const gotCards = ids(cardsRead.map((c) => c?.cardId))
  const gotNotes = ids(notesRead.map((n) => n?.noteId))
  for (const id of askedCards) if (!gotCards.has(id)) return keep(`partial read: card ${id} not returned`)
  for (const id of askedNotes) if (!gotNotes.has(id)) return keep(`partial read: note ${id} not returned`)
  let cards, notes
  try {
    cards = cardsRead.map(cardFromInfo)
    notes = notesRead.map(noteFromInfo)
  } catch (e) {
    return keep(`malformed row: ${e.message}`)
  }
  const have = mirror || emptyMirror()
  const putCards = cards.filter((c) => !have.cards[c.cardId] || !sameRow(have.cards[c.cardId], c))
  const putNotes = notes.filter((n) => !have.notes[n.noteId] || !sameRow(have.notes[n.noteId], n))
  let dropCards = []
  let dropNotes = []
  if (read.full) {
    if (!read.ids || !Array.isArray(read.ids.cards) || !Array.isArray(read.ids.notes)) return keep('full read without id lists')
    const hadAny = Object.keys(have.cards).length > 0 || Object.keys(have.notes).length > 0
    if (!read.ids.cards.length && !read.ids.notes.length && hadAny && !read.confirmedEmpty) return keep('empty id lists over a mirror with cards')
    const liveCards = ids(read.ids.cards)
    const liveNotes = ids(read.ids.notes)
    dropCards = Object.keys(have.cards).filter((id) => !liveCards.has(id)).map(Number)
    dropNotes = Object.keys(have.notes).filter((id) => !liveNotes.has(id)).map(Number)
  }
  const meta = { key: read.key, profile: read.profile ?? have.profile ?? null, readAt: now, fullAt: read.full ? now : have.fullAt ?? null }
  return { changes: { putCards, putNotes, dropCards, dropNotes }, meta }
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

// The collection key (settled 2026-12-16 from AnkiConnect's docs, which return no creation time): the profile name
// plus the smallest note id, which is the oldest note's creation time in ms.
export function collectionKey(profile, noteIds) {
  if (typeof profile !== 'string' || !profile) return null
  const nums = (noteIds || []).map(Number).filter(Number.isFinite)
  return `${profile}|${nums.length ? Math.min(...nums) : 'empty'}`
}
