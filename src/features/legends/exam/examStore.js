// Per mode and course domain, which bank question slots each card has been
// asked, oldest first. Pure ES module: no browser APIs, inputs are never
// mutated. File shape: { v: 1, cards: { <cardId>: '<order string of chars 0-9a-f>' } }.

import { notePicked } from './bank.js'
import { fnv } from '../hash.js'

// The storage key of a mode/domain pick file: `xq-pick-<mode>-d<domain>`.
// `mode` is modeId as lower-case alphanumerics and dashes (empty -> 'default').
// `domain` must be a positive integer (a number or a numeric string like '2');
// anything else (0, 'x', 2.5, over 9999, ...) -> null.
export function pickKey(modeId, domain) {
  let mode = String(modeId ?? 'default').toLowerCase().replace(/[^a-z0-9-]/g, '')
  if (mode === '') mode = 'default'
  const n = typeof domain === 'string' && /^\d+$/.test(domain) ? Number(domain) : domain
  if (!Number.isInteger(n) || n < 1 || n > 9999) return null // a key must stay short and valid
  const tail = `-d${n}`
  if (`xq-pick-${mode}${tail}`.length <= 64) return `xq-pick-${mode}${tail}`
  // Too long: shorten the mode part and append a short hash of the FULL
  // cleaned mode, so two different long modes never share a key. fnv is
  // base-36, so the hash is always [a-z0-9].
  const hash = fnv(mode)
  const budget = 64 - 'xq-pick-'.length - tail.length - 1 - hash.length
  const short = budget > 0 ? mode.slice(0, budget) : ''
  return `xq-pick-${short}-${hash}${tail}`
}

// A stored pick file -> a fresh, valid { v: 1, cards } state. A value with
// v > 1 (newer format) -> null. Non-object value or cards -> { v: 1, cards: {} }.
// `cards` keeps only own keys whose value is a string of 0-16 chars '0'-'9'/'a'-'f',
// and never a '__proto__' key.
export function shapePick(value) {
  if (!value || typeof value !== 'object') return { v: 1, cards: {} }
  if (value.v > 1) return null
  const cards = {}
  const src = value.cards
  if (src && typeof src === 'object') {
    for (const k of Object.keys(src)) {
      if (k === '__proto__') continue
      const v = src[k]
      if (typeof v === 'string' && /^[0-9a-f]{0,16}$/.test(v)) cards[k] = v
    }
  }
  return { v: 1, cards }
}

// `state` with each card of `picks` ({ cardId: [slot numbers] }) moved through
// `notePicked` (its old order, '' when unknown). An empty (or missing) picks
// object returns the SAME state object; otherwise a new { v: 1, cards } state.
// `state` is never mutated.
export function notePicks(state, picks) {
  if (!picks || typeof picks !== 'object') return state
  const ids = Object.keys(picks)
  if (ids.length === 0) return state
  const src = state && typeof state === 'object' && state.cards && typeof state.cards === 'object' ? state.cards : {}
  const cards = { ...src }
  for (const id of ids) {
    const oldOrder = typeof cards[id] === 'string' ? cards[id] : ''
    cards[id] = notePicked(oldOrder, picks[id])
  }
  return { v: 1, cards }
}

// `store`: { read(key) -> { ok, value }, write(key, value) -> boolean }, both async.
// Returns { updatePick, loadPick }.
export function createPickStore(store) {
  let chain = Promise.resolve()

  // updatePick(modeId, domain, fn): serialized on a promise chain (a failure
  // must not break it). Invalid key, failed read or newer-format value ->
  // undefined, no write. fn returns the next state; when it is === the shaped
  // value there is no write. Writes shapePick(next) and resolves it (write
  // false -> undefined). Never rejects; any error -> undefined.
  const updatePick = (modeId, domain, fn) => {
    const run = chain.then(async () => {
      try {
        const key = pickKey(modeId, domain)
        if (key === null) return undefined
        const res = await store.read(key)
        if (!res || !res.ok) return undefined
        const shaped = shapePick(res.value)
        if (shaped === null) return undefined // newer format: leave it alone
        const next = fn(shaped)
        if (next === shaped) return shaped // nothing changed
        // A buggy update must never wipe or delete the stored history: write only a plain non-null, non-Array object that shapes to a known format.
        if (!next || typeof next !== 'object' || Array.isArray(next)) return undefined
        const shapedNext = shapePick(next)
        if (shapedNext === null) return undefined // newer format: refuse, no write
        const ok = await store.write(key, shapedNext)
        return ok ? shapedNext : undefined
      } catch {
        return undefined
      }
    })
    chain = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  // loadPick(modeId, domain): the shaped state of the key, null when the key is
  // invalid, the read fails, or the value is a newer format. Never rejects.
  const loadPick = async (modeId, domain) => {
    try {
      const key = pickKey(modeId, domain)
      if (key === null) return null
      const res = await store.read(key)
      if (!res || !res.ok) return null
      return shapePick(res.value)
    } catch {
      return null
    }
  }

  return { updatePick, loadPick }
}