// The Anki mirror's refresher (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task B). Reads this
// computer's Anki through AnkiConnect (`ask(action, params)`), plans with the pure mirrorPlan.js and writes through
// the file adapter. Runs only on the writer-lock holder, never during a data-folder switch, never twice at once.
// Any thrown AnkiConnect call is a FAILED read: the mirror stays exactly as it was (owner A1: Anki is the truth, and
// a read we could not finish is never written as one).
// Server side only: the page never imports this file (it lives here because only the Anki backend may speak Anki).
import { planMirrorRefresh, applyChanges, collectionKey, emptyMirror } from '../core/mirrorPlan.js'
import { readCurrentKey, loadMirror, saveMirror, parkMirror } from '../core/adapters/fsNode.js'

export const BATCH = 500
export const FULL_EVERY_MS = 24 * 60 * 60 * 1000 // a whole read once a day catches deletions and anything missed
export const ALL_QUERY = 'deck:*'

async function inBatches(ask, action, key, ids) {
  const out = []
  for (let i = 0; i < ids.length; i += BATCH) {
    const rows = await ask(action, { [key]: ids.slice(i, i + BATCH) })
    if (!Array.isArray(rows)) throw new Error(`${action} did not return a list`)
    out.push(...rows)
  }
  return out
}

// Reads what one refresh needs. Never throws: a failure comes back as { ok: false, error }.
export async function readFromAnki({ ask, full, knownKey, known }) {
  try {
    const profile = await ask('getActiveProfile', {})
    if (typeof profile !== 'string' || !profile) return { ok: false, error: 'no active profile' }
    if (full) {
      const cardIds = await ask('findCards', { query: ALL_QUERY })
      const noteIds = await ask('findNotes', { query: ALL_QUERY })
      if (!Array.isArray(cardIds) || !Array.isArray(noteIds)) return { ok: false, error: 'id lists missing' }
      const cards = await inBatches(ask, 'cardsInfo', 'cards', cardIds)
      const notes = await inBatches(ask, 'notesInfo', 'notes', noteIds)
      return { ok: true, full: true, profile, key: collectionKey(profile, noteIds), asked: { cards: cardIds, notes: noteIds }, cards, notes, ids: { cards: cardIds, notes: noteIds } }
    }
    // Incremental: only valid for the collection the mirror already holds (same profile); else the caller goes full.
    if (!knownKey || !knownKey.startsWith(`${profile}|`)) return { ok: false, error: 'profile changed', needFull: true }
    // Every card's and note's modification time (small rows), then the whole record only for what is new or changed.
    // "edited:1 OR rated:1" was not enough: a card moved, reset, suspended or rescheduled changes only its own mod.
    // Deletions still wait for the daily full read (drops come only from a full read).
    const allCards = await ask('findCards', { query: ALL_QUERY })
    const allNotes = await ask('findNotes', { query: ALL_QUERY })
    if (!Array.isArray(allCards) || !Array.isArray(allNotes)) return { ok: false, error: 'id lists missing' }
    const changed = (rows, idKey, stored) => rows.filter((r) => typeof r?.[idKey] === 'number' && stored?.[r[idKey]]?.mod !== r.mod).map((r) => r[idKey])
    const noteMods = changed(await inBatches(ask, 'notesModTime', 'notes', allNotes), 'noteId', known?.notes)
    // A card record carries its note's fields, and a note edit changes only the NOTE's mod: re-read its cards too.
    const live = new Set(allCards)
    const ofEditedNotes = noteMods.flatMap((n) => known?.notes?.[n]?.cards || []).filter((c) => live.has(c))
    const cardIds = [...new Set([...changed(await inBatches(ask, 'cardsModTime', 'cards', allCards), 'cardId', known?.cards), ...ofEditedNotes])]
    const cards = await inBatches(ask, 'cardsInfo', 'cards', cardIds)
    const noteIds = [...new Set([...noteMods, ...cards.map((c) => c?.note).filter((n) => typeof n === 'number' && !known?.notes?.[n])])]
    const notes = await inBatches(ask, 'notesInfo', 'notes', noteIds)
    return { ok: true, full: false, profile, key: knownKey, asked: { cards: cardIds, notes: noteIds }, cards, notes, ids: null }
  } catch (e) {
    return { ok: false, error: String(e?.message || e) }
  }
}

// One refresh. Returns { done: 'updated' | 'kept' | 'parked' | 'skipped', reason?, key? }.
export async function refreshMirror({ ask, storeDir, fs, readUtf8, writeFileAtomic, now = () => Date.now(), full = false, holdsLock, switching = false }) {
  if (!holdsLock) return { done: 'skipped', reason: 'not the writer' }
  if (switching) return { done: 'skipped', reason: 'data folder switching' }
  const cur = readCurrentKey({ storeDir, fs, readUtf8 })
  if (!cur.ok) return { done: 'kept', reason: cur.error }
  let mirror = null
  if (cur.key) {
    const loaded = loadMirror({ storeDir, key: cur.key, fs, readUtf8 })
    if (!loaded.ok) {
      // A damaged mirror is set aside ONLY once a whole new read has succeeded; until then it stays as it is.
      const fresh = await readFromAnki({ ask, full: true })
      if (!fresh.ok) return { done: 'kept', reason: `${loaded.error}; ${fresh.error}` }
      const plan = planMirrorRefresh(emptyMirror(), fresh, { now: now() })
      if (plan.keep) return { done: 'kept', reason: `${loaded.error}; ${plan.reason}` }
      parkMirror({ storeDir, key: cur.key, why: 'corrupt', fs, now })
      saveMirror({ storeDir, mirror: applyChanges(emptyMirror(), plan), fs, writeFileAtomic })
      return { done: 'rebuilt', key: fresh.key, reason: loaded.error }
    }
    mirror = loaded.mirror
  }
  const due = !mirror || !(mirror.fullAt >= 0) || now() - mirror.fullAt >= FULL_EVERY_MS
  let read = await readFromAnki({ ask, full: full || due, knownKey: mirror?.key, known: mirror })
  if (!read.ok && read.needFull) read = await readFromAnki({ ask, full: true })
  if (!read.ok) return { done: 'kept', reason: read.error }
  let plan = planMirrorRefresh(mirror, read, { now: now() })
  if (plan.park) {
    parkMirror({ storeDir, key: mirror.key, why: 'other-collection', fs, now })
    if (!read.full) read = await readFromAnki({ ask, full: true })
    if (!read.ok) return { done: 'parked', reason: read.error }
    mirror = null
    plan = planMirrorRefresh(emptyMirror(), read, { now: now() })
    if (plan.keep) return { done: 'parked', reason: plan.reason }
    saveMirror({ storeDir, mirror: applyChanges(emptyMirror(), plan), fs, writeFileAtomic })
    return { done: 'parked', key: read.key }
  }
  if (plan.keep) return { done: 'kept', reason: plan.reason }
  saveMirror({ storeDir, mirror: applyChanges(mirror, plan), fs, writeFileAtomic })
  return { done: 'updated', key: read.key }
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

// Serializes refreshes: a call while one runs joins it instead of starting a second.
export function createMirrorRefresher(opts) {
  let running = null
  return (extra = {}) => {
    if (running) return running
    running = refreshMirror({ ...opts, ...extra, holdsLock: opts.holdsLock(), switching: opts.switching() }).finally(() => { running = null })
    return running
  }
}
