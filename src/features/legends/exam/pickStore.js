// Pick-store wrappers: a switching-aware store for exam pick files, and a
// once-per-key note helper. Pure ES module: no browser APIs, no React.

import { createPickStore, notePicks } from './examStore.js'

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
// modeId/domain, at most once per `onceKey` in `onceMap` (a Map). Missing or
// empty `picks` -> a promise of undefined with no read and no write. The
// stored promise resolves undefined when the save failed (updatePick resolved
// undefined) and never rejects. Two concurrent calls with the same onceKey
// cause exactly one write.
export function notePicksOnce(pickStore, onceMap, { modeId, domain, onceKey, picks }) {
  if (!picks || typeof picks !== 'object' || Object.keys(picks).length === 0) {
    return Promise.resolve(undefined)
  }
  if (onceMap.has(onceKey)) return onceMap.get(onceKey)
  const p = pickStore
    .updatePick(modeId, domain, (st) => notePicks(st, picks))
    .then((v) => (v === undefined ? undefined : v))
    .catch(() => undefined)
  onceMap.set(onceKey, p)
  return p
}