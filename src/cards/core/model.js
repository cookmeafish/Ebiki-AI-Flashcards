// Card and note shapes for Ebiki's card store (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task A).
// Pure and platform-neutral (listed in PURE_APP): no window, document, storage, network or files. A row Anki returns
// keeps ONLY the fields the app reads; anything malformed is an error, never a half-stored row.

export const CARD_NUMBERS = ['cardId', 'note', 'type', 'queue', 'due', 'interval', 'factor', 'reps', 'lapses', 'left', 'mod']
export const CARD_TEXTS = ['deckName', 'modelName']
export const NOTE_NUMBERS = ['noteId', 'mod']

const isNum = (v) => typeof v === 'number' && Number.isFinite(v)
const fieldsOf = (f, what) => {
  if (!f || typeof f !== 'object' || Array.isArray(f)) throw new Error(`${what}: fields must be an object`)
  const out = {}
  for (const [name, v] of Object.entries(f)) {
    if (!v || typeof v !== 'object' || typeof v.value !== 'string') throw new Error(`${what}: field ${name} has no text value`)
    out[name] = { value: v.value, order: isNum(v.order) ? v.order : 0 }
  }
  return out
}

// One cardsInfo row → the stored card. Throws on a missing id or a field of the wrong kind.
export function cardFromInfo(info) {
  if (!info || typeof info !== 'object') throw new Error('card: not an object')
  if (!isNum(info.cardId)) throw new Error('card: no cardId')
  const what = `card ${info.cardId}`
  const card = {}
  for (const k of CARD_NUMBERS) {
    if (!isNum(info[k])) throw new Error(`${what}: ${k} must be a number`)
    card[k] = info[k]
  }
  for (const k of CARD_TEXTS) {
    if (typeof info[k] !== 'string') throw new Error(`${what}: ${k} must be text`)
    card[k] = info[k]
  }
  card.fields = fieldsOf(info.fields, what)
  return card
}

// One notesInfo row → the stored note.
export function noteFromInfo(info) {
  if (!info || typeof info !== 'object') throw new Error('note: not an object')
  if (!isNum(info.noteId)) throw new Error('note: no noteId')
  const what = `note ${info.noteId}`
  if (!isNum(info.mod)) throw new Error(`${what}: mod must be a number`)
  if (typeof info.modelName !== 'string') throw new Error(`${what}: modelName must be text`)
  if (!Array.isArray(info.tags) || !info.tags.every((t) => typeof t === 'string')) throw new Error(`${what}: tags must be a list of text`)
  if (!Array.isArray(info.cards) || !info.cards.every(isNum)) throw new Error(`${what}: cards must be a list of ids`)
  return { noteId: info.noteId, modelName: info.modelName, tags: [...info.tags], fields: fieldsOf(info.fields, what), mod: info.mod, cards: [...info.cards] }
}

// Two stored rows are the same when every kept field is equal (key order ignored).
export function sameRow(a, b) {
  return JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b))
}
function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys)
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]))
  return v
}
