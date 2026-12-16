// The ANKI card backend: talks to Anki through the AnkiConnect add-on, via the dev server's /api/anki
// proxy (vite.config.js). Implements the contract in ../contract.js; the app never imports this file
// directly (it goes through ../index.js), so everything Anki-specific (search syntax, the GUI reviewer,
// revlog tuples, setDueDate's "!" suffix, the AnkiConnect setup endpoints) stays in here.
import { sanitizeCardHtml } from '../html'
import { tr as ankiText } from '../i18n'
import { compileQuery } from './query.js'
import { recordRatingsWith, correctRatingWith } from './record.js'
import { queueStatus, queueSetOn, queueAppend, queueResolve, queueRun, queueDecks, queueDueCards } from './queueClient.js'
import { apiFetch, platform } from '../../platform'

// Logged payloads are capped. Every request AND response used to be stringified in full, which for
// a whole-deck notesInfo reply or a base64 audio upload meant serializing megabytes on each call just
// to print them, and the DevTools console keeps every one of those strings alive for the session.
const LOG_MAX = 400
function ankiLog(msg, data) {
  let entry = msg
  if (data !== undefined) {
    let s
    try { s = JSON.stringify(data) } catch { s = String(data) }
    if (s && s.length > LOG_MAX) s = `${s.slice(0, LOG_MAX)}… (${s.length} chars)`
    entry = `${msg} ${s}`
  }
  console.log(`[Anki] ${entry}`)
}

async function ankiRequest(action, params = {}) {
  ankiLog(`request: ${action}`, params)
  let res
  try {
    res = await apiFetch('/api/anki', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, version: 6, params }),
    })
  } catch { throw new Error(ankiText('anki_errNoServer', "Ebiki's background service did not answer, so Anki could not be reached.")) } // "Failed to fetch" was English
  // A reply cut off mid-stream (Anki closed while answering) is not JSON; say that instead of
  // surfacing the parser's "Unexpected end of JSON input" to the user.
  let data
  try { data = await res.json() } catch { throw new Error(ankiText('anki_errIncomplete', 'Anki sent an incomplete reply. Check that Anki is open, then try again.')) }
  ankiLog(`response: ${action}`, data)
  // The proxy's own messages carry a code: shown in the app language. AnkiConnect's errors pass through as written.
  const PROXY_ERR = { notRunning: 'anki_errNotRunning', timeout: 'anki_errTimeout', timeoutChange: 'anki_errTimeoutChange', closed: 'anki_errClosed', refused: 'anki_errRefused' }
  if (data && data.error) {
    const e = new Error(PROXY_ERR[data.code] ? ankiText(PROXY_ERR[data.code], data.error) : data.error)
    if (data.code) e.code = data.code // 'timeoutChange' = the change is still queued in Anki: a retry would repeat it
    throw e
  }
  // AnkiConnect (version 6) always sends a `result` key, null for actions that return nothing. A reply without one is
  // not AnkiConnect (a proxy or stand-in answering something else): callers reading `result.length` threw engine text.
  if (!data || typeof data !== 'object' || !('result' in data)) throw new Error(ankiText('anki_errEmpty', 'Anki sent an empty reply. Check that Anki is open, then try again.'))
  reportShadow(action, params, data.result)
  return data.result
}

// The card store's Phase 2 shadow check (docs/plans/2026-12-16-card-store-phase2-mirror.md): a few reads Anki just
// answered go to the server, which compares the local mirror's answer and logs differences. Fire and forget, at most
// one per action every 10 s, never awaited: nothing in the study path waits on it or sees it fail.
const SHADOW_REPORTED = new Set(['cardsInfo', 'notesInfo', 'findCards'])
const SHADOW_EVERY_MS = 10000
const SHADOW_MAX_ROWS = 200 // a whole-deck read is skipped: its stringify would cost the page more than it tells us
const shadowLastAt = {}
function reportShadow(action, params, result) {
  if (!SHADOW_REPORTED.has(action) || !Array.isArray(result) || result.length > SHADOW_MAX_ROWS) return
  const now = Date.now()
  if (now - (shadowLastAt[action] || 0) < SHADOW_EVERY_MS) return
  shadowLastAt[action] = now
  // Sent after the caller has its answer: the stringify never runs inside the study path's await.
  setTimeout(() => {
    try {
      apiFetch('/api/anki-mirror/shadow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, params, result }) }).catch(() => {})
    } catch { /* never reaches the caller */ }
  }, 0)
}

async function ankiPing() {
  try {
    const version = await ankiRequest('version')
    ankiLog(`connected, AnkiConnect version: ${version}`)
    return true
  } catch (err) {
    ankiLog(`ping failed: ${err.message}`)
    return false
  }
}

async function ankiGetDecks() {
  const decks = await ankiRequest('deckNames')
  ankiLog(`found ${decks.length} decks`, decks)
  return decks
}

async function ankiCreateDeck(deckName) {
  ankiLog(`creating deck "${deckName}"`)
  return ankiRequest('createDeck', { deck: deckName })
}

// Anki names its built-in note types in the language the COLLECTION was created in: a Spanish
// install has "Básico" with "Anverso"/"Reverso", so a hardcoded 'Basic'/'Front'/'Back' failed every
// add with "model was not found". 'Basic' stays the fast path (English collections, and any
// collection that has it); only on that error do we find the collection's own two-field basic
// type once, cache it, and fill its fields by ORDER (front first).
let basicModelCache = null
const isMissingModelError = (e) => /model was not found|model.*not.?found/i.test(String(e?.message || e))
async function resolveBasicModel() {
  if (basicModelCache) return basicModelCache
  const names = (await ankiRequest('modelNames', {})) || []
  const candidates = []
  for (const name of names) {
    if (/cloze|reverse|revers|inver|type in|escrib|typing/i.test(name)) continue
    const fields = await ankiRequest('modelFieldNames', { modelName: name }).catch(() => null)
    if (Array.isArray(fields) && fields.length === 2) candidates.push({ name, fields })
  }
  if (!candidates.length) throw new Error(ankiText('anki_errNoBasic', 'No two-field note type (like "Basic") exists in this Anki collection.'))
  basicModelCache = candidates.find((c) => /basic|b[aá]sico|basique|einfach|基本|基础|базов/i.test(c.name)) || candidates[0]
  return basicModelCache
}
// Try 'Basic' first; on a missing-model error, retry against the collection's own basic type.
// The "Basic" type's REAL field names, read once: a Basic whose fields were renamed ("Word"/"Meaning")
// silently dropped Front/Back, so every add failed with "cannot create note because it is empty" and
// every Quick Add card looked like a duplicate. Not cached on a failed read (Anki offline): retried.
let basicFieldsCache
async function basicFieldNames() {
  if (basicFieldsCache === undefined) {
    try {
      const f = await ankiRequest('modelFieldNames', { modelName: 'Basic' })
      basicFieldsCache = Array.isArray(f) && f.length >= 2 ? f.slice(0, 2) : null
    } catch (e) {
      if (isMissingModelError(e)) basicFieldsCache = null
      else return ['Front', 'Back']
    }
  }
  return basicFieldsCache || ['Front', 'Back']
}
async function withBasicModel(run) {
  try {
    return await run({ modelName: 'Basic', fieldNames: await basicFieldNames() })
  } catch (e) {
    if (!isMissingModelError(e)) throw e
    const m = await resolveBasicModel()
    return run({ modelName: m.name, fieldNames: m.fields })
  }
}


async function ankiAddNote(deckName, front, back, tags = [], allowDuplicate = false) {
  front = sanitizeCardHtml(front)
  back = sanitizeCardHtml(back)
  // One tag per entry: Anki splits a tag on whitespace, so "machine learning" became two tags (machine, learning).
  tags = [...new Set((Array.isArray(tags) ? tags : []).map((tg) => String(tg ?? '').trim().split(/\s+/).join('-')).filter(Boolean))]
  ankiLog(`adding note to deck "${deckName}"`, { front, back, tags })
  const noteId = await withBasicModel(({ modelName, fieldNames }) => ankiRequest('addNote', {
    note: {
      deckName,
      modelName,
      fields: { [fieldNames[0]]: front, [fieldNames[1]]: back },
      // Duplicates are judged within the TARGET deck (and its subdecks): without a scope Anki checks the
      // whole collection, so "Firewall" in one mode's deck blocked adding it to another mode's deck.
      options: { allowDuplicate, duplicateScope: 'deck', duplicateScopeOptions: { deckName, checkChildren: true } },
      tags,
    },
  }))
  ankiLog(`note added, id: ${noteId}`)
  return noteId
}

// Copy a note into another deck as a NEW note (same model, fields, tags). allowDuplicate is
// intentional — the whole point of a copy is that it exists in both decks.
async function ankiCopyNote(deckName, modelName, fields, tags = []) {
  ankiLog(`copying note into deck "${deckName}"`)
  return ankiRequest('addNote', {
    note: { deckName, modelName: modelName || 'Basic', fields, options: { allowDuplicate: true }, tags },
  })
}

// Replace a note's tags with newTags. Tags are space-separated in AnkiConnect.
// It used to remove EVERY old tag and then add the new set, so a failure between the two calls
// (Anki closed, a dialog, the proxy timeout) left the card with no tags at all. Now only the
// difference moves, and the adds go first: a failure part-way leaves extra tags, never none.
// Anki matches tags case-insensitively, so a case-only change is a remove + re-add, and removing
// "a" also removes its children ("a::b"), so any wanted child of a removed tag is added back after.
async function ankiSetNoteTags(noteId, oldTags = [], newTags = []) {
  ankiLog(`setting tags on note ${noteId}`, newTags)
  // One tag per entry, as in ankiAddNote: tags travel space-separated, so a proposed "machine learning"
  // arrived as two tags (and, being "new", was added again on every later save).
  const clean = (a) => [...new Set((a || []).map((t) => String(t).trim().split(/\s+/).join('-')).filter(Boolean))]
  const oldList = clean(oldTags)
  const newList = clean(newTags)
  const lower = (t) => t.toLowerCase()
  const newLower = new Set(newList.map(lower))
  const removed = oldList.filter((t) => !newLower.has(lower(t)) || !newList.includes(t))
  const removedLower = removed.map(lower)
  const hitByRemove = (t) => removedLower.some((r) => lower(t) === r || lower(t).startsWith(`${r}::`))
  const added = newList.filter((t) => !oldList.includes(t))
  const addFirst = added.filter((t) => !hitByRemove(t))
  if (addFirst.length) await ankiRequest('addTags', { notes: [noteId], tags: addFirst.join(' ') })
  // Anki matches removals as PATTERNS ("_" = any one character, "*" = any run), so removing "Lesson_1"
  // also stripped "Lesson-1". Escaped, each removal names only its own tag.
  if (removed.length) await ankiRequest('removeTags', { notes: [noteId], tags: removed.map((t) => t.replace(/[\\*_]/g, '\\$&')).join(' ') })
  const addAfter = newList.filter(hitByRemove)
  if (addAfter.length) await ankiRequest('addTags', { notes: [noteId], tags: addAfter.join(' ') })
}

// Reset cards to NEW — wipes scheduling (interval/ease/due) so they start over. The remedy for
// a card whose interval was inflated by bad syncs.
async function ankiForgetCards(cardIds) {
  ankiLog(`resetting ${cardIds.length} card(s) to new`)
  return ankiRequest('forgetCards', { cards: cardIds })
}

// Contract: suspendedCards / unsuspendCards (capability `suspend`). Anki's leech action can suspend a card.
async function ankiSuspendedCards(cardIds) {
  if (!cardIds?.length) return []
  const r = await ankiRequest('areSuspended', { cards: cardIds })
  return cardIds.map((_, i) => r?.[i] === true)
}
async function ankiUnsuspend(cardIds) {
  if (!cardIds?.length) return true
  ankiLog(`unsuspending ${cardIds.length} card(s)`)
  return ankiRequest('unsuspend', { cards: cardIds })
}

// Move cards to another deck — the scheduling state travels with them.
async function ankiChangeDeck(cardIds, deckName) {
  ankiLog(`moving ${cardIds.length} card(s) to deck "${deckName}"`)
  return ankiRequest('changeDeck', { cards: cardIds, deck: deckName })
}

// Duplicate pre-check. Returns true if the note can be added (no duplicate). On any error
// (e.g. Anki not running) returns true so we never block adding on a flaky check.
async function ankiCanAddNote(deckName, front, back) {
  try {
    const res = await withBasicModel(({ modelName, fieldNames }) => ankiRequest('canAddNotes', {
      // The SAME text ankiAddNote stores: checked raw, "vector<int>" compared as "vector" and never matched.
      notes: [{ deckName, modelName, fields: { [fieldNames[0]]: sanitizeCardHtml(front), [fieldNames[1]]: sanitizeCardHtml(back) }, tags: [],
        options: { duplicateScope: 'deck', duplicateScopeOptions: { deckName, checkChildren: true } } }], // like ankiAddNote
    }))
    return Array.isArray(res) ? res[0] !== false : true
  } catch {
    return true
  }
}

async function ankiFindCards(query) {
  ankiLog(`finding cards: ${query}`)
  const cards = await ankiRequest('findCards', { query })
  ankiLog(`found ${cards.length} cards`)
  return cards
}

async function ankiCardsInfo(cards) {
  ankiLog(`getting info for ${cards.length} cards`)
  return ankiRequest('cardsInfo', { cards })
}

async function ankiGetDeckStats(decks) {
  ankiLog(`getting deck stats for: ${decks.join(', ')}`)
  return ankiRequest('getDeckStats', { decks })
}

// Number of reviews done today (matches Anki's own "reviews today" figure).
async function ankiGetNumCardsReviewedToday() {
  return ankiRequest('getNumCardsReviewedToday')
}

// Reviews per day: [["YYYY-MM-DD", count], ...] (used for the chart + streak).
async function ankiGetNumCardsReviewedByDay() {
  return ankiRequest('getNumCardsReviewedByDay')
}

// Today's pass-rate straight from the review log (every review since local midnight, across all
// decks). Cumulative — a card failed then re-passed counts as one fail + one pass — so the number
// is STABLE and won't flip between refreshes the way a most-recent-ease query does.
async function ankiGetTodayReviewStats() {
  const decks = await ankiRequest('deckNames')
  const midnight = new Date(); midnight.setHours(0, 0, 0, 0)
  const startID = midnight.getTime() // revlog ids are unix-ms timestamps
  // The day these numbers are FOR: a slow read that crossed midnight stamped yesterday's total as today's.
  const day = `${midnight.getFullYear()}-${String(midnight.getMonth() + 1).padStart(2, '0')}-${String(midnight.getDate()).padStart(2, '0')}`
  let reviews = 0, passed = 0
  const all = []
  for (const deck of decks) {
    // A deck that could not be read makes the whole answer unknown (null keeps the last-known numbers): skipped,
    // a lower count and accuracy were shown and cached as complete.
    try { all.push(...((await ankiRequest('cardReviews', { deck, startID })) || [])) } catch { return null }
  }
  // A post-lock CORRECTION's row (see markCorrectionReview) is not a second answer: it replaces the
  // card's earlier outcome instead of adding one (it counted as an extra review, and a corrected
  // Again → Good as one fail plus one pass).
  const corrections = correctionReviewIds()
  const lastPass = new Map() // cardId -> outcome of its latest counted row
  all.sort((a, b) => Number(a[0]) - Number(b[0]))
  for (const r of all) {
    // Button 0 = a MANUAL row (setDueDate, forgetCards: Ebiki's own sync fallbacks, corrections and
    // "Reset progress"), not an answer. Counted, each was a phantom failed review in today's accuracy.
    if (!(Number(r[3]) >= 1)) continue
    const pass = Number(r[3]) >= 2 // r[3] = button pressed: 1 Again, 2 Hard, 3 Good, 4 Easy
    const cid = r[1]
    if (corrections.has(Number(r[0]))) {
      if (lastPass.has(cid) && lastPass.get(cid) !== pass) passed += pass ? 1 : -1
      if (lastPass.has(cid)) lastPass.set(cid, pass)
      continue
    }
    reviews++
    if (pass) passed++
    lastPass.set(cid, pass)
  }
  return { reviews, passed, day }
}

// Revlog ids (unix ms) of the rows Ebiki inserted as post-lock corrections, kept on this computer.
const CORRECTION_KEY = 'ebiki-correction-revlog'
function correctionReviewIds() {
  try { return new Set((JSON.parse(localStorage.getItem(CORRECTION_KEY) || '[]') || []).map(Number)) } catch { return new Set() }
}
function markCorrectionReview(id) {
  try {
    const keep = [...correctionReviewIds()].filter((x) => x > Date.now() - 3 * 86400000)
    localStorage.setItem(CORRECTION_KEY, JSON.stringify([...keep, Number(id)].slice(-200)))
  } catch { /* stats only */ }
}

async function ankiFindNotes(query) {
  ankiLog(`finding notes: ${query}`)
  return ankiRequest('findNotes', { query })
}

async function ankiNotesInfo(notes) {
  ankiLog(`getting info for ${notes.length} notes`)
  return ankiRequest('notesInfo', { notes })
}

// Fields are written AS GIVEN: callers send either HTML read back from Anki (the audio embed re-sends
// the whole back, and escaping there garbled tags like <rb> or <svg> children on a card nobody edited)
// or plain text they have already escaped. A caller writing raw AI text runs escapeStrayLt itself.
async function ankiUpdateNote(id, fields) {
  ankiLog(`updating note ${id}`, fields)
  return ankiRequest('updateNoteFields', { note: { id, fields } })
}

async function ankiDeleteNotes(notes) {
  ankiLog(`deleting ${notes.length} notes`, notes)
  return ankiRequest('deleteNotes', { notes })
}

// ─── Is Anki signed in to AnkiWeb? ──────────────────────────────────────────
// Signing in is OPTIONAL for Ebiki (everything works against the local
// collection), but a user who never signs in has no backup and no phone, and
// nothing anywhere told them so - Anki just silently keeps the cards on one
// computer. Worse, when Ebiki triggers a sync for a signed-out user, Anki throws
// and the failure surfaces as a generic error the user cannot act on.
//
// AnkiConnect's `sync` action checks `mw.pm.sync_auth()` FIRST and raises
// "sync: auth not configured" before touching anything, so this is the
// officially-supported way to ask, and it is FREE when the answer is "signed
// out". When the answer is "signed in" it performs a real sync, which is the
// thing the user wants anyway - and App.jsx only ever probes once per machine
// (see ankiWebAuth), so that costs exactly one sync, ever.
function isAnkiAuthError(err) {
  return /auth not configured/i.test(String((err && err.message) || err || ''))
}

// 'signed-in' | 'signed-out' | 'unknown' (Anki closed, add-on missing, or a real
// sync error - never guess in that case, the UI must stay quiet).
async function ankiSyncAuthState() {
  try {
    await ankiRequest('sync')
    return 'signed-in'
  } catch (err) {
    if (isAnkiAuthError(err)) return 'signed-out'
    // Signed in, but the first sync after signing in needs a full upload/download ("Sync status ... not one
    // of ..."): auth exists, which is all this asks.
    if (/sync status/i.test(String(err?.message || ''))) return 'signed-in'
    ankiLog(`sync auth probe inconclusive: ${err.message}`)
    return 'unknown'
  }
}

async function ankiSync() {
  ankiLog('triggering sync to AnkiWeb...')
  await ankiRequest('sync')
  ankiLog('sync complete')
}

// ─── Coalesced sync (use this for anything that is not a blocking pre-read) ──
// Anki shows a "Collection sync complete." toast on EVERY sync, and on Windows that toast is a
// FRAMELESS ALWAYS-ON-TOP window: it floats over whatever you are actually doing, Ebiki included,
// and it does not go away when you switch apps. That is an open upstream bug
// (ankitects/anki#4188), and Anki's maintainers answer requests to silence it with "Anki doesn't
// natively support background syncing - reduce the frequency of the add-on doing that".
//
// Here that add-on is US. Ebiki fired a sync from ~16 places (every card add, edit, tag change,
// deck move, merge), so one Quick Add batch or a run of Discover cards threw a burst of toasts
// across the screen. Fighting the window from outside would mean an always-on watchdog polling
// fast enough to catch a 3-second popup - the same shape as the Anki minimizer that already had to
// be taught to stop interfering. Removing the CAUSE is the honest fix.
//
// So a burst becomes ONE sync: every call restarts a quiet-period timer, and the sync runs once
// things settle. MAX_WAIT stops a steady drip of edits from starving it forever (a card every 15s
// would otherwise never reach a quiet period). Fire-and-forget: never awaited, never throws.
//
// Use ankiSync() directly ONLY where the result is needed before continuing - the pre-session
// AnkiWeb pull in App.jsx is the one such caller, and it must stay immediate and awaited.
const SYNC_QUIET_MS = 8000     // wait for things to go quiet
const SYNC_MAX_WAIT_MS = 90000 // ...but never postpone a pending sync longer than this
let syncTimer = null
let syncFirstRequestedAt = 0

function runCoalescedSync() {
  syncTimer = null
  syncFirstRequestedAt = 0
  ankiSync().catch((e) => ankiLog(`coalesced sync failed: ${e.message}`))
}

function ankiSyncSoon() {
  const now = Date.now()
  if (!syncFirstRequestedAt) syncFirstRequestedAt = now
  // Already waited as long as we are willing to: go now rather than restarting the timer again.
  if (now - syncFirstRequestedAt >= SYNC_MAX_WAIT_MS) {
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null }
    runCoalescedSync()
    return
  }
  if (syncTimer) clearTimeout(syncTimer)
  syncTimer = setTimeout(runCoalescedSync, SYNC_QUIET_MS)
}

// A sync still waiting for its quiet period when the window closes would never run: cards added in the
// last seconds stayed on this computer until the next sync from somewhere else. Hand it to the server as
// a beacon (survives the page going away; the /api/anki proxy reads any body as JSON).
platform.onPageHide(() => {
  if (!syncTimer) return
  clearTimeout(syncTimer); syncTimer = null; syncFirstRequestedAt = 0
  platform.beacon('/api/anki', JSON.stringify({ action: 'sync', version: 6, params: {} }))
})

// ─── Media files (used as a cloud-synced key/value store) ───────────────────
// Files prefixed with "_" are ignored by Anki's "Check Media" and never garbage
// collected, but still sync to AnkiWeb — the documented way to store config data.
async function ankiStoreMediaFile(filename, dataBase64) {
  ankiLog(`storing media file "${filename}"`)
  return ankiRequest('storeMediaFile', { filename, data: dataBase64 })
}

// Returns the base64-encoded file contents, or false if the file does not exist.
async function ankiRetrieveMediaFile(filename) {
  ankiLog(`retrieving media file "${filename}"`)
  return ankiRequest('retrieveMediaFile', { filename })
}

// ─── Queries ─────────────────────────────────────────────────────────────────
// A deck search term with the deck name ESCAPED. Inside Anki's search syntax `_` matches any one
// character and `*` any run, so `deck:"Unit_1"` also matched "Unit 1" and "Unit-1" - and a study
// session then pulled another deck's cards, which the reviewer never presents, so they fell to the
// setDueDate fallback and had reviews recorded that nobody made. Subdecks still match (Parent::*).
// The query compiler lives in query.js (shared with the server's outbox drain); re-exported here for callers.
export { deckTerm, compileQuery } from './query.js'

// ─── Recording ratings ───────────────────────────────────────────────────────
// Contract: recordRatings. The engine (and its strategy, step by step) lives in record.js, shared with the
// server's outbox drain; the page calls it through /api/anki.
const recordRatings = (args) => recordRatingsWith(ankiRequest, args)

// Contract: correctRating, through the same engine. The row's id is kept so today's stats count a correction,
// not a second answer.
const correctRating = (args) => correctRatingWith(ankiRequest, args, { onCorrection: markCorrectionReview })

// ─── Setup (Anki is a separate program) ──────────────────────────────────────
// Server routes in vite.config.js; see "Anki setup states" in CLAUDE.md.
const postJson = async (url) => (await apiFetch(url, { method: 'POST' })).json() // through the platform seam like every /api call
const setupStatus = async () => (await apiFetch('/api/ankiconnect')).json()
const installConnector = () => postJson('/api/ankiconnect')
const focusApp = () => postJson('/api/anki-focus')
const startApp = () => postJson('/api/anki-start')

// The Anki media names of the app's JSON blobs (discover/storage.js). FLAT names: a name with "/" (the old
// `_screenlens/...`) is unwritable in place (AnkiConnect reads the basename while its delete-before-store matches
// nothing, so every write became a hash-suffixed copy and every read returned the FIRST version). The "_" prefix
// keeps Anki's Check Media from listing them as unused. The legacy name is read once as a migration source.
const blobFileName = (kind, key) => `_ebiki_${kind}__${key}.json`
const legacyBlobFileName = (kind, key) => `_screenlens/${kind}__${key}.json`

export const ankiBackend = {
  id: 'anki',
  label: 'Anki',
  capabilities: { cloudSync: true, files: true, setup: true, suspend: true, answerQueue: true },
  queueStatus, queueSetOn, queueAppend, queueResolve, queueRun, queueDecks, queueDueCards,
  ping: ankiPing,
  getDecks: ankiGetDecks,
  createDeck: ankiCreateDeck,
  addNote: ankiAddNote,
  canAddNote: ankiCanAddNote,
  copyNote: ankiCopyNote,
  moveCards: ankiChangeDeck,
  resetCards: ankiForgetCards,
  suspendedCards: ankiSuspendedCards,
  unsuspendCards: ankiUnsuspend,
  setNoteTags: ankiSetNoteTags,
  findCards: (q) => ankiFindCards(compileQuery(q)),
  findNotes: (q) => ankiFindNotes(compileQuery(q)),
  cardsInfo: ankiCardsInfo,
  notesInfo: ankiNotesInfo,
  updateNoteFields: ankiUpdateNote,
  deleteNotes: ankiDeleteNotes,
  deckStats: ankiGetDeckStats,
  reviewsToday: ankiGetNumCardsReviewedToday,
  reviewsByDay: ankiGetNumCardsReviewedByDay,
  todayReviewStats: ankiGetTodayReviewStats,
  recordRatings,
  correctRating,
  sync: ankiSync,
  syncSoon: ankiSyncSoon,
  cloudAuthState: ankiSyncAuthState,
  storeFile: ankiStoreMediaFile,
  readFile: ankiRetrieveMediaFile,
  blobFileName,
  legacyBlobFileName,
  setupStatus,
  installConnector,
  focusApp,
  startApp,
}
