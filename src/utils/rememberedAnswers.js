// REMEMBERED ACCEPTED ANSWERS (question design step 7, owner 2026-12-15): a typed answer the grader or the appeal
// accepted although no accepted answer listed it (an equally fitting word, a spelling the card did not name) is kept
// per card, so the same answer later matches at once with no AI call. Per mode, one whole blob (kind `accepted`,
// src/discover/storage.js rules: read checked, merged while Anki holds a newer copy). Pure: no I/O here.
// Store: { v: 1, cards: { [cardKey]: [{ a: answer as typed, at: ms, by: 'grader'|'appeal' }] } }

export const REMEMBER_PER_CARD = 8   // newest kept
export const REMEMBER_CARDS = 2000   // cards with the newest answer kept
const BY = new Set(['grader', 'appeal'])

// Folded for comparison: NFC, lower case, spacing collapsed, quote/question/exclamation marks at the edges dropped.
// Accents are KEPT (té is not te).
export const answerKey = (s) => String(s ?? '').normalize('NFC').toLowerCase()
  .replace(/^[\s"'“”‘’«»¿¡.,;:!?。、]+|[\s"'“”‘’«»¿¡.,;:!?。、]+$/gu, '').replace(/\s+/g, ' ')

// The CARD, never its note: a reversed card shares the note but asks for the other side.
export const cardKeyFor = ({ cardId, noteId, front } = {}) => {
  if (cardId != null && String(cardId).trim()) return `c:${String(cardId).trim()}`
  if (noteId != null && String(noteId).trim()) return `n:${String(noteId).trim()}`
  const w = answerKey(front)
  return w ? `w:${w}` : ''
}

const capCards = (cards) => {
  const keys = Object.keys(cards)
  if (keys.length <= REMEMBER_CARDS) return cards
  const newest = (k) => Math.max(...cards[k].map((e) => e.at))
  const keep = new Set(keys.sort((x, y) => newest(y) - newest(x)).slice(0, REMEMBER_CARDS))
  return Object.fromEntries(Object.entries(cards).filter(([k]) => keep.has(k)))
}

// One card's list: valid entries, one per folded answer (newest `at` wins), newest first, capped.
const cleanList = (list) => {
  const best = new Map()
  for (const e of Array.isArray(list) ? list : []) {
    if (!e || typeof e !== 'object' || typeof e.a !== 'string' || !answerKey(e.a)) continue
    const entry = { a: e.a, at: Number.isFinite(Number(e.at)) ? Number(e.at) : 0, by: BY.has(e.by) ? e.by : 'grader' }
    const k = answerKey(e.a)
    const had = best.get(k)
    // Newest wins; a tie is settled the same whichever side came first (merge is order-independent).
    if (!had || entry.at > had.at || (entry.at === had.at && `${entry.by}\u0000${entry.a}` < `${had.by}\u0000${had.a}`)) best.set(k, entry)
  }
  return [...best.values()].sort((x, y) => y.at - x.at).slice(0, REMEMBER_PER_CARD)
}

export function shapeRemembered(raw) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) && raw.cards && typeof raw.cards === 'object' && !Array.isArray(raw.cards) ? raw.cards : {}
  const cards = {}
  for (const [k, list] of Object.entries(src)) {
    const l = cleanList(list)
    if (k && l.length) cards[k] = l
  }
  return { v: 1, cards: capCards(cards) }
}

export function remember(store, cardKey, answer, by = 'grader', now = Date.now()) {
  if (!cardKey || !answerKey(answer)) return store
  const s = shapeRemembered(store)
  const list = cleanList([{ a: String(answer), at: now, by }, ...(s.cards[cardKey] || [])])
  return { v: 1, cards: capCards({ ...s.cards, [cardKey]: list }) }
}

export const rememberedFor = (store, cardKey) => (shapeRemembered(store).cards[cardKey] || []).map((e) => e.a)

export const matchesRemembered = (store, cardKey, answer) => {
  const k = answerKey(answer)
  return !!k && !!cardKey && rememberedFor(store, cardKey).some((a) => answerKey(a) === k)
}

export function forgetRemembered(store, cardKey, answer) {
  const s = shapeRemembered(store)
  const k = answerKey(answer)
  const list = (s.cards[cardKey] || []).filter((e) => answerKey(e.a) !== k)
  const cards = { ...s.cards }
  if (list.length) cards[cardKey] = list
  else delete cards[cardKey]
  return { v: 1, cards }
}

// Both sides kept per card (a shared folder's two computers each remembered some); order-independent.
export function mergeRemembered(a, b) {
  const x = shapeRemembered(a), y = shapeRemembered(b)
  const cards = {}
  for (const k of new Set([...Object.keys(x.cards), ...Object.keys(y.cards)])) {
    const l = cleanList([...(x.cards[k] || []), ...(y.cards[k] || [])])
    if (l.length) cards[k] = l
  }
  return { v: 1, cards: capCards(cards) }
}
