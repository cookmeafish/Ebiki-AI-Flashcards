// The page half of the answer queue (card store Phase 3, plan docs/plans/2026-12-16-card-store-phase3-outbox.md):
// the `answerQueue` capability of the Anki backend, over /api/anki-outbox. Every call answers plain data and never
// throws for a refusal: { ok: false, status, code } says why (noDeviceId, noCollection, noMirror, notWriter...).
import { apiFetch } from '../../platform/index.js'

const BASE = '/api/anki-outbox'
const ask = async (path, body) => {
  let res
  try {
    res = await apiFetch(`${BASE}${path}`, body === undefined ? undefined : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  } catch { return { ok: false, status: 0, code: 'unreachable' } }
  let json = null
  try { json = await res.json() } catch { json = null }
  if (!res.ok) return { ok: false, status: res.status, code: json?.code || null }
  return json && typeof json === 'object' ? { ok: json.ok !== false, ...json } : { ok: true }
}

export const queueStatus = () => ask('/status')
export const queueSetOn = (on) => ask('/setting', { on: !!on })
// collectionKey: the collection the session's cards came from (the server refuses them for another one).
export const queueAppend = (items, { collectionKey = null } = {}) => ask('/append', collectionKey ? { items, collectionKey } : { items })
export const queueResolve = (key, action) => ask('/resolve', key ? { key, action } : { action })
export const queueRun = () => ask('/run', {})
export const queueDecks = () => ask('/decks')
export const queueDueCards =({ deck, newLimit = 0 }) => ask(`/offline-cards?deck=${encodeURIComponent(deck)}&newLimit=${Math.max(0, Math.floor(Number(newLimit) || 0))}`)
