// The shadow check (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task C): what the MIRROR would have
// answered for one read the app just made from Anki, compared with Anki's real answer. Pure; lives in the Anki backend
// because it reads Anki search syntax. Results carry ids only, never field text.
import { cardFromInfo, noteFromInfo, sameRow } from '../core/model.js'

export const SHADOW_ACTIONS = ['cardsInfo', 'notesInfo', 'findCards']

// Only a plain deck search is answered from the mirror in Phase 2; due, new, rated and the rest need the collection's
// day, which comes with Phase 3.
const DECK_ONLY = /^deck:"((?:[^"\\]|\\.)*)"$/
const unescape = (s) => s.replace(/\\(.)/g, '$1')

// Anki's `mod` is in seconds, the mirror's readAt in ms: a row changed after the last refresh is STALE, not a miss.
const changedSince = (row, readAt) => typeof row?.mod === 'number' && row.mod * 1000 >= (readAt || 0)

function compareRows(rows, stored, toRow, idKey, readAt) {
  const diff = []
  const stale = []
  for (const raw of rows) {
    const id = raw?.[idKey]
    if (typeof id !== 'number') continue
    let row
    try { row = toRow(raw) } catch { diff.push(id); continue }
    const have = stored[id]
    if (have && sameRow(have, row)) continue
    ;(changedSince(raw, readAt) ? stale : diff).push(id)
  }
  return { diff, stale }
}

// -> { status: 'ok' | 'diff' | 'stale' | 'skipped', diff: [id], stale: [id], reason? }
export function compareShadow(mirror, { action, params, result }) {
  if (!mirror) return { status: 'skipped', reason: 'no mirror yet', diff: [], stale: [] }
  if (!SHADOW_ACTIONS.includes(action)) return { status: 'skipped', reason: `not compared: ${action}`, diff: [], stale: [] }
  if (!Array.isArray(result)) return { status: 'skipped', reason: 'no list in the answer', diff: [], stale: [] }
  let out
  if (action === 'cardsInfo') out = compareRows(result, mirror.cards, cardFromInfo, 'cardId', mirror.readAt)
  else if (action === 'notesInfo') out = compareRows(result, mirror.notes, noteFromInfo, 'noteId', mirror.readAt)
  else {
    const m = DECK_ONLY.exec(String(params?.query || '').trim())
    if (!m) return { status: 'skipped', reason: 'query needs the collection day', diff: [], stale: [] }
    // Anki's deck search ignores case and also matches a card by its HOME deck while it sits in a filtered deck (where
    // cardsInfo names the filtered deck). So a card Anki lists that the mirror holds under another deck is not a diff:
    // it is `unsure` (logged as stale). Only a card the mirror lacks entirely, or one it places in the deck that Anki
    // does not list, is a diff.
    const deck = unescape(m[1]).toLowerCase()
    const inDeck = (name) => { const n = String(name).toLowerCase(); return n === deck || n.startsWith(`${deck}::`) }
    const mine = new Set(Object.values(mirror.cards).filter((c) => inDeck(c.deckName)).map((c) => c.cardId))
    const theirs = new Set(result.filter((x) => typeof x === 'number'))
    const missing = [...theirs].filter((id) => !mine.has(id))
    const diff = [...missing.filter((id) => !mirror.cards[id]), ...[...mine].filter((id) => !theirs.has(id))]
    out = { diff, stale: missing.filter((id) => mirror.cards[id]) }
  }
  return { status: out.diff.length ? 'diff' : out.stale.length ? 'stale' : 'ok', ...out }
}
