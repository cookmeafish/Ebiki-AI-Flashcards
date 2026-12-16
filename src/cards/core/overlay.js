// What to study from this computer's Anki mirror while Anki is closed (plan
// docs/plans/2026-12-16-card-store-phase3-outbox.md, Task B). Pure. Anki's own rules, read from the stored cards:
// queue -1 suspended, -2/-3 buried, 0 new (due = position), 1 learning (due = epoch seconds), 2 review and 3
// day-learning (due = Anki's day number). A card with an answer waiting in the outbox is never offered again
// (decision 6): asking it twice would send two answers for one review.

const WAITING = new Set(['pending', 'sending', 'uncertain', 'conflict', 'refused'])
export const ROLLOVER_HOUR = 4 // Anki's default new-day hour

export function waitingCardIds(items) {
  const out = new Set()
  for (const it of items || []) if (it && WAITING.has(it.state)) out.add(it.cardId)
  return out
}

// Cards no session may offer: those waiting, AND those whose answer Anki has but this computer's copy may not show yet
// (a done item stays until the copy is read after it, decision 8). Found by the journey walk: Anki took three answers
// and closed before the copy was read again, and the next offline session asked two of them again, one read as a
// review "on another device".
export function heldCardIds(items) {
  const out = waitingCardIds(items)
  for (const it of items || []) if (it && (it.state === 'done' || it.state === 'dropped')) out.add(it.cardId)
  return out
}

const dayOf = (ms) => { const d = new Date(ms - ROLLOVER_HOUR * 3_600_000); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000 }

// Anki's day number now, from the one read with the mirror ({ dayNumber, at }); null when unknown or the clock went back.
export function dayNumberNow(read, now) {
  if (!read || !Number.isFinite(read.dayNumber) || !Number.isFinite(read.at)) return null
  const passed = dayOf(now) - dayOf(read.at)
  return passed < 0 ? null : read.dayNumber + passed
}

export function inDeck(card, deck) {
  const name = String(card?.deckName || '').toLowerCase()
  const d = String(deck || '').toLowerCase()
  return !!d && (name === d || name.startsWith(`${d}::`))
}

// { due, fresh, ids, known }: due = learning (oldest first) then reviews (most overdue first), fresh = new cards in
// Anki's order up to newLimit (0 when unknown: never more than Anki would introduce). Without a day number the due
// list read with the mirror (dueIds) stands in, and known is false.
export function dueFromMirror(cards, { deck, todayNum = null, dueIds = null, nowSec = 0, newLimit = 0, waiting = new Set() } = {}) {
  const inThisDeck = Object.values(cards || {}).filter((c) => c && inDeck(c, deck) && c.queue >= 0)
  const list = inThisDeck.filter((c) => !waiting.has(c.cardId))
  const known = Number.isFinite(todayNum)
  const dueSet = new Set(dueIds || [])
  const learning = list.filter((c) => c.queue === 1 && c.due <= nowSec).sort((a, b) => a.due - b.due)
  const reviews = list.filter((c) => (c.queue === 2 || c.queue === 3) && (known ? c.due <= todayNum : dueSet.has(c.cardId))).sort((a, b) => a.due - b.due)
  // New cards already answered offline (waiting for Anki) used up part of today's allowance: a second offline session
  // the same day never brings in a fresh batch on top.
  const spent = inThisDeck.filter((c) => c.queue === 0 && waiting.has(c.cardId)).length
  const limit = Math.max(0, Math.floor(Number(newLimit) || 0) - spent)
  const fresh = list.filter((c) => c.queue === 0).sort((a, b) => a.due - b.due || a.cardId - b.cardId).slice(0, limit)
  const due = [...learning, ...reviews].map((c) => c.cardId)
  const freshIds = fresh.map((c) => c.cardId)
  return { due, fresh: freshIds, ids: [...due, ...freshIds], known }
}
