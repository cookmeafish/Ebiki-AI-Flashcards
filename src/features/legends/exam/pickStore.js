// Pick-store wrappers: a switching-aware store for exam pick files, and a
// once-per-key note helper. Pure ES module: no browser APIs, no React.

import { createPickStore, notePicks, pickKey } from './examStore.js'

// createPickStore over `store`, but writes are skipped (resolving false) while
// `isDataSwitching()` is true, so no pick is saved mid data switch. Reads pass
// through unchanged. (createPickStore itself already re-reads before every
// write, never writes after a failed read, and leaves a newer format alone.)
export function makePickStore({ store, isDataSwitching = () => false }) {
  const wrapped = {
    read: (key) => store.read(key),
    write: (key, value) => {
      if (isDataSwitching()) return Promise.resolve(false)
      return store.write(key, value)
    },
  }
  return createPickStore(wrapped)
}

// Note `picks` ({ cardId: [slot numbers] }) into the pick file of
// modeId/domain, at most once per quiz (`onceKey`) AND file in `onceMap` (a
// Map): one quiz over several domains saves each domain's file. Missing or
// empty `picks`, an empty onceKey or an invalid domain -> a promise of
// undefined with no read and no write. Resolves undefined when the save failed
// and never rejects; a failed save is forgotten so the next call tries again.
// Two concurrent calls with the same onceKey and file cause exactly one write.
export function notePicksOnce(pickStore, onceMap, { modeId, domain, onceKey, picks }) {
  if (!picks || typeof picks !== 'object' || Object.keys(picks).length === 0) {
    return Promise.resolve(undefined)
  }
  const file = pickKey(modeId, domain)
  if (onceKey == null || onceKey === '' || !file) return Promise.resolve(undefined)
  const key = `${onceKey}|${file}`
  if (onceMap.has(key)) return onceMap.get(key)
  const p = pickStore
    .updatePick(modeId, domain, (st) => notePicks(st, picks))
    .catch(() => undefined)
    .then((v) => { if (v === undefined && onceMap.get(key) === p) onceMap.delete(key); return v })
  onceMap.set(key, p)
  return p
}