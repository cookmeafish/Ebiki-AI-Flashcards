// The Anki mirror's refresher (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task B). Reads this
// computer's Anki through AnkiConnect (`ask(action, params)`), plans with the pure mirrorPlan.js and writes through
// the file adapter. Runs only on the writer-lock holder (checked again right before writing), never during a
// data-folder switch, never twice at once. Any thrown AnkiConnect call is a FAILED read: the mirror stays exactly as
// it was (owner A1: Anki is the truth, and a read we could not finish is never written as one).
// Server side only: the page never imports this file (it lives here because only the Anki backend may speak Anki).
import { planMirrorRefresh, applyChanges, emptyMirror, resolveKey, renamedRows } from '../core/mirrorPlan.js'
import { CARD_NUMBERS, CARD_TEXTS } from '../core/model.js'
import { readCurrentKey, loadMirror, saveMirror, saveMeta, parkMirror, pruneMirrors } from '../core/adapters/fsNode.js'

export const BATCH = 500
export const FULL_EVERY_MS = 24 * 60 * 60 * 1000 // every row re-read once a day, in case a change kept its mod time
export const ALL_QUERY = 'deck:*'
const CARD_KEEP = [...CARD_NUMBERS, ...CARD_TEXTS, 'fields']

// One action over a list of ids in batches of BATCH, with a pause between batches so the user's own AnkiConnect calls
// are not stuck behind a long run. `trim` drops what the mirror never keeps (rendered HTML, css) as each batch lands.
async function inBatches(ask, action, key, list, { pause = 0, trim } = {}) {
  const out = []
  for (let i = 0; i < list.length; i += BATCH) {
    if (i && pause) await new Promise((r) => setTimeout(r, pause))
    const rows = await ask(action, { [key]: list.slice(i, i + BATCH) })
    if (!Array.isArray(rows)) throw new Error(`${action} did not return a list`)
    for (const r of rows) out.push(trim ? trim(r) : r)
  }
  return out
}
const trimCard = (r) => {
  if (!r || typeof r !== 'object') return r
  const o = {}
  for (const k of CARD_KEEP) if (k in r) o[k] = r[k]
  return o
}

// Reads what one refresh needs. Never throws: a failure comes back as { ok: false, error }.
// Every read lists every card and note id with its modification time (small rows) plus the deck and note type names,
// then reads whole records for what is new or changed: a moved, reset, suspended or rescheduled card changes its own
// mod; an edited note changes only the NOTE's mod, so its cards (which carry its fields) are read too; a renamed deck or
// note type changes no mod, so its rows are read by name. `full` reads every row (once a day).
export async function readFromAnki({ ask, full, known, pause = 0 }) {
  try {
    const profile = await ask('getActiveProfile', {})
    if (typeof profile !== 'string' || !profile) return { ok: false, error: 'no active profile' }
    const decks = await ask('deckNamesAndIds', {})
    const models = await ask('modelNamesAndIds', {})
    if (!decks || typeof decks !== 'object' || !models || typeof models !== 'object') return { ok: false, error: 'deck or note type names missing' }
    const allCards = await ask('findCards', { query: ALL_QUERY })
    const allNotes = await ask('findNotes', { query: ALL_QUERY })
    if (!Array.isArray(allCards) || !Array.isArray(allNotes)) return { ok: false, error: 'id lists missing' }
    const base = known && known.profile === profile ? known : null
    let cardIds = allCards
    let noteIds = allNotes
    if (!full && base) {
      const changed = (rows, idKey, stored) => rows.filter((r) => typeof r?.[idKey] === 'number' && stored?.[r[idKey]]?.mod !== r.mod).map((r) => r[idKey])
      const noteMods = changed(await inBatches(ask, 'notesModTime', 'notes', allNotes, { pause }), 'noteId', base.notes)
      const cardMods = changed(await inBatches(ask, 'cardsModTime', 'cards', allCards, { pause }), 'cardId', base.cards)
      const live = new Set(allCards)
      const liveNotes = new Set(allNotes)
      const renamed = renamedRows(base, decks, models)
      const ofEditedNotes = noteMods.flatMap((n) => base.notes?.[n]?.cards || [])
      cardIds = [...new Set([...cardMods, ...ofEditedNotes, ...renamed.cards])].filter((c) => live.has(c))
      // A new card on a known note (a template added) leaves the note's mod alone but changes its card list.
      const newCardNotes = cardMods.filter((c) => !base.cards?.[c])
      noteIds = [...new Set([...noteMods, ...renamed.notes])].filter((n) => liveNotes.has(n))
      const cards = await inBatches(ask, 'cardsInfo', 'cards', cardIds, { pause, trim: trimCard })
      const isNew = new Set(newCardNotes)
      const notesOfNew = cards.filter((c) => isNew.has(c?.cardId)).map((c) => c?.note).filter((n) => typeof n === 'number' && liveNotes.has(n))
      noteIds = [...new Set([...noteIds, ...notesOfNew])]
      const notes = await inBatches(ask, 'notesInfo', 'notes', noteIds, { pause })
      return { ok: true, full: false, profile, decks, models, asked: { cards: cardIds, notes: noteIds }, cards, notes, ids: { cards: allCards, notes: allNotes } }
    }
    const cards = await inBatches(ask, 'cardsInfo', 'cards', cardIds, { pause, trim: trimCard })
    const notes = await inBatches(ask, 'notesInfo', 'notes', noteIds, { pause })
    return { ok: true, full: true, profile, decks, models, asked: { cards: cardIds, notes: noteIds }, cards, notes, ids: { cards: allCards, notes: allNotes } }
  } catch (e) {
    return { ok: false, error: String(e?.message || e) }
  }
}

const isFn = (f) => typeof f === 'function'
const holds = (h) => (isFn(h) ? !!h() : !!h)

// One refresh. Returns { done: 'updated' | 'unchanged' | 'kept' | 'switched' | 'rebuilt' | 'skipped', reason?, key?, bad? }.
// `holdsLock` and `switching` may be values or functions; functions are asked again right before the write.
export async function refreshMirror({ ask, storeDir, fs, readUtf8, writeFileAtomic, now = () => Date.now(), full = false, holdsLock, switching = false, pause = 0 }) {
  if (!holds(holdsLock)) return { done: 'skipped', reason: 'not the writer' }
  if (holds(switching)) return { done: 'skipped', reason: 'data folder switching' }
  const cur = readCurrentKey({ storeDir, fs, readUtf8 })
  let damaged = cur.ok ? null : { key: null, error: cur.error } // a damaged pointer is rewritten after a good read
  let mirror = null
  if (cur.ok && cur.key) {
    const loaded = loadMirror({ storeDir, key: cur.key, fs, readUtf8 })
    if (loaded.ok) mirror = loaded.mirror
    else damaged = { key: cur.key, error: loaded.error } // set aside ONLY once a whole new read has succeeded
  }
  const due = full || !mirror || !(mirror.fullAt >= 0) || now() - mirror.fullAt >= FULL_EVERY_MS
  let read = await readFromAnki({ ask, full: due, known: mirror, pause })
  if (!read.ok) return { done: 'kept', reason: damaged ? `${damaged.error}; ${read.error}` : read.error }
  const resolved = resolveKey(mirror, read)
  if (resolved.keep) return { done: 'kept', reason: resolved.keep }
  let base = mirror
  let switched = false
  if (resolved.key !== mirror?.key) {
    // Another collection (a profile switch, or one replaced): its own folder, never mixed into this one.
    // Also the current key whose first load failed: loaded once more, since a file held open for a moment (antivirus,
    // the other server's route) is not damage. Only a second failure counts as damaged.
    switched = !!mirror
    const there = loadMirror({ storeDir, key: resolved.key, fs, readUtf8 })
    if (there.ok) {
      base = there.mirror
      if (damaged?.key === resolved.key) damaged = null
    } else { base = null; damaged = { key: resolved.key, error: there.error } }
    if (!read.full) {
      read = await readFromAnki({ ask, full: true, known: base, pause })
      if (!read.ok) return { done: 'kept', reason: read.error }
    }
  }
  const plan = planMirrorRefresh(base, read, { now: now(), key: resolved.key })
  if (plan.keep) return { done: 'kept', reason: plan.reason }
  // The lock or a folder switch may have moved during the read: ask again before touching a file.
  if (!holds(holdsLock)) return { done: 'skipped', reason: 'lost the writer lock during the read' }
  if (holds(switching)) return { done: 'skipped', reason: 'data folder switching' }
  if (damaged?.key) parkMirror({ storeDir, key: damaged.key, why: 'corrupt', fs, now })
  const next = applyChanges(base, plan) // the same base the plan was made against (else only changed rows survive)
  if (plan.same && !damaged && !switched) saveMeta({ storeDir, mirror: next, fs, writeFileAtomic })
  else saveMirror({ storeDir, mirror: next, fs, writeFileAtomic })
  if (switched || damaged) pruneMirrors({ storeDir, keepKey: resolved.key, fs })
  const bad = plan.bad.cards.length || plan.bad.notes.length ? plan.bad : undefined
  const done = damaged ? 'rebuilt' : switched ? 'switched' : plan.same ? 'unchanged' : 'updated'
  return { done, key: resolved.key, ...(damaged ? { reason: damaged.error } : {}), ...(bad ? { bad } : {}) }
}

// The server's `ask`: one AnkiConnect (version 6) call over plain HTTP to this computer's Anki, with a time limit.
// `request` is Node's http.request (passed in). Throws on any error, which makes the whole read a failed one.
export function createAnkiAsk({ request, hostname = '127.0.0.1', port = 8765, limitMs = 120000 }) {
  return (action, params = {}) => new Promise((resolve, reject) => {
    const body = JSON.stringify({ action, version: 6, params })
    const req = request({ hostname, port, path: '/', method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, (res) => {
      let text = ''
      res.setEncoding('utf8')
      res.on('data', (c) => { text += c })
      res.on('end', () => {
        let data
        try { data = JSON.parse(text) } catch { reject(new Error(`${action}: reply is not JSON`)); return }
        if (!data || typeof data !== 'object' || !('result' in data)) { reject(new Error(`${action}: reply has no result`)); return }
        if (data.error) { reject(new Error(`${action}: ${data.error}`)); return }
        resolve(data.result)
      })
      res.on('error', reject)
    })
    req.setTimeout(limitMs, () => req.destroy(new Error(`${action}: timed out`)))
    req.on('error', reject)
    req.end(body)
  })
}

// Serializes refreshes: a call while one runs joins it instead of starting a second. `holdsLock` and `switching` are
// functions, asked at the start AND again right before the write.
export function createMirrorRefresher(opts) {
  let running = null
  return (extra = {}) => {
    if (running) return running
    running = refreshMirror({ ...opts, ...extra }).finally(() => { running = null })
    return running
  }
}
