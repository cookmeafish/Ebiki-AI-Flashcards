// Phase 3 outbox: the state of one queued answer and the rules for sending it (plan
// docs/plans/2026-12-16-card-store-phase3-outbox.md, Task A). Pure and platform-neutral (PURE_APP): no files, no
// network. Anki is the one master: an answer is never forced over a review Anki already has (isConflict), a send in
// doubt is settled only from Anki's review log (settleFromRevlog), and one card never has two answers on the way.

export const STATES = ['pending', 'sending', 'uncertain', 'done', 'conflict', 'refused', 'dropped']
export const KINDS = ['rating', 'correctRating']

const isNum = (v) => typeof v === 'number' && Number.isFinite(v)
const nonEmpty = (v) => typeof v === 'string' && v.length > 0

// A new queued answer. Anything malformed throws: a half-made item is never stored.
export function newItem(f) {
  if (!f || typeof f !== 'object') throw new Error('outbox item: not an object')
  if (!nonEmpty(f.key)) throw new Error('outbox item: no key')
  if (!KINDS.includes(f.kind)) throw new Error(`outbox item ${f.key}: unknown kind`)
  if (!Number.isInteger(f.cardId)) throw new Error(`outbox item ${f.key}: cardId must be a whole number`)
  if (!Number.isInteger(f.ease) || f.ease < 1 || f.ease > 4) throw new Error(`outbox item ${f.key}: ease must be 1 to 4`)
  if (!isNum(f.answeredAt) || !isNum(f.basedOnAt)) throw new Error(`outbox item ${f.key}: answeredAt and basedOnAt must be times`)
  if (!nonEmpty(f.collectionKey)) throw new Error(`outbox item ${f.key}: no collection key`)
  if (!nonEmpty(f.deviceId)) throw new Error(`outbox item ${f.key}: no device id`)
  return { ...f, preSchedule: f.preSchedule ?? null, state: 'pending' }
}

// event type -> { from state: to state }. Anything not listed is illegal and throws.
const MOVES = {
  send: { pending: 'sending' },
  recorded: { sending: 'done' },
  threw: { sending: 'uncertain' }, // the reply was lost: Anki may have recorded it, never resent blindly
  notRecorded: { sending: 'pending' }, // a clean refusal from the reviewer: nothing was recorded
  refused: { pending: 'refused', sending: 'refused' }, // Anki refused the change (a deleted note): kept with the reason
  conflict: { pending: 'conflict' },
  recordAnyway: { conflict: 'pending' },
  drop: { conflict: 'dropped', refused: 'dropped' }, // only on the learner's click
  dropWith: { pending: 'dropped', conflict: 'dropped', refused: 'dropped' }, // a correction whose answer was dropped
  keepForLater: { refused: 'pending' }, // only a notDue refusal: sent once Anki shows the card as due again
  settled: { uncertain: null }, // to done or pending, by what the review log shows
}

// The next state of an item. Returns a NEW object; the one given is never changed.
export function transition(item, ev, at) {
  const m = MOVES[ev?.type]
  if (!m || !(item.state in m)) throw new Error(`outbox item ${item?.key}: illegal ${ev?.type} from ${item?.state}`)
  if (ev.type === 'keepForLater' && item.reason !== 'notDue') throw new Error(`outbox item ${item.key}: only a notDue refusal waits for the card`)
  const out = { ...item, changedAt: at }
  if (ev.type === 'settled') {
    out.state = ev.recorded ? 'done' : 'pending'
    if (ev.recorded) out.sentEase = ev.ease
    return out
  }
  out.state = m[item.state]
  if (ev.type === 'send') out.sentAt = at
  if (ev.type === 'recorded') out.sentEase = ev.ease
  if (ev.type === 'refused') out.reason = ev.reason
  // A new conflict asks the learner again: an earlier "Add mine too" and its saved reading no longer stand.
  if (ev.type === 'conflict') { out.otherReview = ev.review; delete out.recordAnyway; delete out.followUpPre }
  if (ev.type === 'recordAnyway') out.recordAnyway = true
  if (ev.type === 'keepForLater') { out.waitDue = true; delete out.reason }
  return out
}

const rowsOf = (rows) => (rows || []).map((r) => ({ id: Number(r.id), ease: Number(r.ease) }))

// Plan decision 5: a conflict is a real answer (button 1 to 4) in Anki's review log for this card, newer than the card
// state the question was built from (basedOnAt), that is not ours (`ours`: revlog ids of our own sends; the item's
// key-derived id). Phone first or phone after: both are conflicts. Returns the newest such review, or false.
export function isConflict(item, reviews, ours) {
  if (item.recordAnyway) return false // the learner chose to add it: a follow-up review, never asked again
  const mine = new Set([...(ours || []).map(Number), revlogIdFor(item.key, item.answeredAt)])
  const hits = rowsOf(reviews)
    .filter((r) => r.ease >= 1 && r.id > item.basedOnAt && !mine.has(r.id))
    .sort((a, b) => b.id - a.id)
  return hits[0] || false
}

// What to send next for one collection: pending items, oldest answer first (ties by key, so two servers agree), one
// per card, and none for a card whose send is still in doubt.
export function nextToSend(items, { collectionKey }) {
  const busy = new Set(items.filter((i) => i.state === 'sending' || i.state === 'uncertain').map((i) => i.cardId))
  const seen = new Set()
  return items
    .filter((i) => i.state === 'pending' && i.collectionKey === collectionKey && !busy.has(i.cardId))
    .sort((a, b) => a.answeredAt - b.answeredAt || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
    .filter((i) => (seen.has(i.cardId) ? false : (seen.add(i.cardId), true)))
}

// A correction (`forKey` = the answer it corrects) goes only after that answer is in Anki: while the answer waits, is
// in doubt, is a conflict or was refused, the correction waits with it (review 2026-12-16: a correction of an answer
// Anki never got rewrote the phone's schedule). An answer no longer on disk was settled and removed: free to go.
export function correctionHeld(item, items) {
  if (item.kind !== 'correctRating' || !item.forKey) return false
  const answer = items.find((i) => i.key === item.forKey)
  return !!answer && answer.state !== 'done'
}

// A settled answer may leave its file only when nothing else for that card is still on its way: a later correction
// needs it to know its own review in Anki's log (else its own answer read as a review elsewhere).
// A done or dropped answer stays (and its card stays out of sessions, overlay.js heldCardIds) until this computer's
// copy was read well after it: Anki has a review for the card (ours, or the other device's for a dropped conflict)
// that an older copy does not show, and a session from that copy asked the card again (journey walk 2026-12-16).
// The margin covers a long read that began before the change and finished after it (readAt is when a read ENDS).
export const COPY_READ_MARGIN_MS = 10 * 60_000
export function mayRemove(item, items, mirrorReadAt) {
  if (item.state !== 'done' && item.state !== 'dropped') return false
  if (!(mirrorReadAt > (item.changedAt || 0) + COPY_READ_MARGIN_MS)) return false
  return !items.some((i) => i !== item && i.cardId === item.cardId && i.state !== 'done' && i.state !== 'dropped')
}

// An uncertain send: recorded when the log holds a real answer from the send time on (1 s grace for clock rounding),
// or the row our fallback paths write under the key-derived id (revlogIdFor: dated at the ANSWER, often hours before
// the send, so the time test alone never found it and a follow-up was resent: at-most-once review 2026-12-16).
export function settleFromRevlog(item, rows) {
  const own = revlogIdFor(item.key, item.answeredAt)
  const hit = rowsOf(rows).filter((r) => r.ease >= 1 && (r.id >= item.sentAt - 1000 || r.id === own)).sort((a, b) => b.id - a.id)[0]
  return hit ? { recorded: true, ease: hit.ease } : { recorded: false }
}

// The review log id a fallback path writes for this item: inside the second after the answer, the same for the same
// key (a resend finds it, isConflict knows it as ours), spread across keys. Never Date.now()+n.
export function revlogIdFor(key, answeredAt) {
  let h = 2166136261
  for (const c of String(key)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0 }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13
  return Math.floor(answeredAt) + (h % 1000)
}
