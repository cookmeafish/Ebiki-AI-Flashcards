// /api/anki-outbox (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task E). Machine-local and desktop only:
// not a data route (the outbox never lives on the share). Any server of this computer may APPEND (one file per answer,
// G1/G4); only the writer sends (the drain) and only the writer changes an answer's state (resolve).
//   POST /append  { items: [answer] }        -> { ok, appended, existed } | 409 { code: noDeviceId | noCollection } | 400
//   GET  /status                             -> { ok, enabled, writer, hasDeviceId, counts, waitingAnkiWeb, ... }
//   POST /resolve { key, action }            -> drop | recordAnyway | keepForLater (writer only) ; { action: sendAnyway }
//   GET  /setting  POST /setting { on }      -> the per-computer switch (decision 7), off by default
// The page never chooses the device id, the collection or the state: the server stamps them.
import path from 'path'
import { newItem } from '../core/outbox.js'
import { appendItem } from '../core/adapters/outboxFs.js'
import { dueFromMirror, dayNumberNow } from '../core/overlay.js'

const DAY_FILE = 'anki-day.json'
// After each live mirror refresh (the writer): Anki's day number, read from one review card due exactly today, and
// the due list, so a session started while Anki is closed asks what Anki would (overlay.js dueFromMirror).
export async function recordAnkiDay({ ask, storeDir, key, cards, now = Date.now(), fs, writeFileAtomic }) {
  const today = await ask('findCards', { query: 'prop:due=0 is:review' })
  const dueIds = await ask('findCards', { query: 'is:due' })
  const first = Array.isArray(today) ? today.find((id) => Number.isFinite(cards?.[id]?.due)) : undefined
  const rec = { key, dayNumber: first === undefined ? null : cards[first].due, at: now, dueIds: Array.isArray(dueIds) ? dueIds : [] }
  fs.mkdirSync(storeDir, { recursive: true })
  writeFileAtomic(path.join(storeDir, DAY_FILE), JSON.stringify(rec))
  return rec
}
export function readAnkiDay({ storeDir, key, readUtf8 }) {
  try { const r = JSON.parse(readUtf8(path.join(storeDir, DAY_FILE))); return r && r.key === key ? r : null } catch { return null }
}
const CARD_FIELDS = ['cardId', 'note', 'type', 'queue', 'due', 'interval', 'factor', 'reps', 'lapses', 'left', 'mod', 'deckName', 'modelName', 'fields']

const KEY_RE = /^[A-Za-z0-9_-]{1,100}$/
const PAGE_FIELDS = ['key', 'kind', 'cardId', 'deck', 'ease', 'rating', 'answeredAt', 'basedOnAt', 'preSchedule', 'forKey']
const ACTIONS = new Set(['drop', 'recordAnyway', 'keepForLater'])

// The per-computer switch (decision 7): off unless this computer's store says on.
export const outboxEnabled = ({ storeDir, readUtf8 }) => { try { return JSON.parse(readUtf8(path.join(storeDir, 'outbox-setting.json')))?.on === true } catch { return false } }

export function createOutboxRoute({ storeDir, fs, readUtf8, writeFileAtomic, drain, deviceId, collectionKey, isWriter, loadMirror = () => ({ ok: true, mirror: null }), waiting = () => new Set(), held = waiting, onEnabled = null, maxBody = 1024 * 1024 }) {
  // waiting: answers not in Anki yet (the badge and counter). held: those plus answers Anki has that this computer's
  // copy may not show yet; no session offers a held card (overlay.js heldCardIds).
  const settingFile = path.join(storeDir, 'outbox-setting.json')
  const enabled = () => outboxEnabled({ storeDir, readUtf8 })
  const send = (res, status, json) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(json)) }
  const readBody = (req) => new Promise((resolve) => {
    let body = ''
    let size = 0
    let over = false
    req.on('data', (c) => { size += c.length; if (size > maxBody) over = true; else body += c })
    req.on('end', () => {
      if (over) return resolve({ over: true })
      try { resolve({ json: JSON.parse(body) }) } catch { resolve({ bad: true }) }
    })
    req.on('error', () => resolve({ bad: true }))
  })
  const wake = (opts) => Promise.resolve().then(() => drain?.run(opts)).catch(() => {})

  return async function outboxRoute(req, res) {
    const url = (req.url || '').split('?')[0].replace(/\/$/, '')
    try {
      if (req.method === 'GET' && url === '/status') {
        const s = drain ? drain.status() : { ok: true, counts: {} }
        // copyReadAt: when this computer's copy of Anki was last read (an offline session's cards are "as of" then).
        // liveProfile: the Anki profile the copy was read from, named when answers wait for another one.
        let copyReadAt = null
        let liveProfile = null
        try {
          const m = loadMirror()
          copyReadAt = m?.ok && Number(m.mirror?.readAt) > 0 ? Number(m.mirror.readAt) : null
          liveProfile = m?.ok && typeof m.mirror?.profile === 'string' ? m.mirror.profile.slice(0, 80) : null
        } catch { copyReadAt = null }
        return send(res, 200, { ...s, enabled: enabled(), writer: !!isWriter(), hasDeviceId: !!deviceId(), waitingCards: [...waiting()], heldCards: [...held()], collectionKey: collectionKey() || null, copyReadAt, liveProfile, readAt: Date.now() })
      }
      if (req.method === 'GET' && url === '/setting') return send(res, 200, { on: enabled() })
      if (req.method === 'GET' && url === '/decks') {
        // The deck names in this computer's copy (the study start's deck check while Anki is closed).
        const m = loadMirror()
        if (!m.ok) return send(res, 503, { code: 'mirrorUnreadable' })
        if (!m.mirror) return send(res, 200, { ok: false, code: 'noMirror' })
        const names = m.mirror.decks && typeof m.mirror.decks === 'object' && Object.keys(m.mirror.decks).length
          ? Object.keys(m.mirror.decks) : [...new Set(Object.values(m.mirror.cards || {}).map((c) => c?.deckName).filter(Boolean))]
        return send(res, 200, { ok: true, decks: names.sort() })
      }
      if (req.method === 'GET' && url === '/offline-cards') {
        const q = new URLSearchParams((req.url || '').split('?')[1] || '')
        const deck = q.get('deck')
        if (!deck) return send(res, 400, { error: 'deck' })
        const m = loadMirror()
        if (!m.ok) return send(res, 503, { code: 'mirrorUnreadable' })
        if (!m.mirror) return send(res, 200, { ok: false, code: 'noMirror' })
        const day = readAnkiDay({ storeDir, key: m.mirror.key, readUtf8 })
        const now = Date.now()
        const r = dueFromMirror(m.mirror.cards, { deck, todayNum: dayNumberNow(day, now), dueIds: day?.dueIds, nowSec: Math.floor(now / 1000), newLimit: Number(q.get('newLimit')) || 0, waiting: held() })
        const cards = r.ids.slice(0, 500).map((id) => Object.fromEntries(CARD_FIELDS.filter((f) => f in m.mirror.cards[id]).map((f) => [f, m.mirror.cards[id][f]])))
        // ids are capped with their cards, so the page never picks a card it has no copy of.
        return send(res, 200, { ok: true, ids: r.ids.slice(0, 500), due: r.due.filter((id) => r.ids.indexOf(id) < 500), known: r.known, cards, readAt: m.mirror.readAt ?? null, collectionKey: m.mirror.key ?? null })
      }
      if (req.method !== 'POST') return send(res, 405, { error: 'method' })
      const body = await readBody(req)
      if (body.over) return send(res, 413, { error: 'too large' })
      if (body.bad || !body.json || typeof body.json !== 'object') return send(res, 400, { error: 'not JSON' })
      const b = body.json

      if (url === '/setting') {
        if (typeof b.on !== 'boolean') return send(res, 400, { error: 'on must be true or false' })
        fs.mkdirSync(storeDir, { recursive: true })
        writeFileAtomic(settingFile, JSON.stringify({ on: b.on }))
        // Switched on: a run now reads Anki's day with the copy, so a session started soon after with Anki closed
        // already knows what is due (the day is read only while the switch is on).
        if (b.on) Promise.resolve().then(() => onEnabled?.()).catch(() => {})
        return send(res, 200, { on: b.on })
      }

      if (url === '/append') {
        const id = deviceId()
        if (!id) return send(res, 409, { code: 'noDeviceId' }) // G2: nothing is recorded without a device id
        const key = collectionKey()
        if (!key) return send(res, 409, { code: 'noCollection' })
        // The collection the session's cards came from (review 2026-12-16): Anki switched to another profile meanwhile,
        // so these card ids belong elsewhere. Refused; the page keeps the answers on its own path.
        if (typeof b.collectionKey === 'string' && b.collectionKey && b.collectionKey !== key) return send(res, 409, { code: 'collectionChanged' })
        if (!Array.isArray(b.items) || !b.items.length || b.items.length > 500) return send(res, 400, { error: 'items' })
        let made
        try {
          made = b.items.map((a) => {
            if (!a || typeof a !== 'object' || !KEY_RE.test(String(a.key || ''))) throw new Error('bad key')
            const picked = Object.fromEntries(PAGE_FIELDS.filter((f) => f in a).map((f) => [f, a[f]]))
            if ('forKey' in picked && !KEY_RE.test(String(picked.forKey || ''))) throw new Error('bad forKey')
            // The card's front, short, only so the learner's list can name it ("You also reviewed <front> elsewhere").
            if (typeof a.front === 'string' && a.front.trim()) picked.front = a.front.trim().slice(0, 120)
            return newItem({ ...picked, deviceId: id, collectionKey: key })
          })
        } catch (e) { return send(res, 400, { error: e?.message || 'bad answer' }) }
        const appended = []
        const existed = []
        for (const it of made) (appendItem({ storeDir, item: it, fs }).existed ? existed : appended).push(it.key)
        if (appended.length) wake()
        // An answer already queued keeps what was queued (a resend after a reload, maybe with a changed rating): the
        // page is told the queued rating so it shows what Anki will get.
        const existedAs = {}
        for (const k of existed) {
          try { const q = JSON.parse(readUtf8(path.join(storeDir, 'outbox', `${k}.json`))); existedAs[k] = { ease: q.ease, rating: q.rating, state: q.state } } catch { /* settled and removed */ }
        }
        return send(res, 200, { ok: true, appended, existed, existedAs })
      }

      if (url === '/run') {
        // The page saw Anki come back: send now (journey item 5), never skipping the AnkiWeb wait.
        if (drain && isWriter()) wake()
        return send(res, 202, { ok: true })
      }
      if (url === '/resolve') {
        if (!drain) return send(res, 409, { code: 'notWriter' })
        if (b.action === 'sendAnyway') {
          if (!isWriter()) return send(res, 409, { code: 'notWriter' })
          const r = await drain.run({ sendAnyway: true })
          return send(res, 200, { ok: true, result: r })
        }
        if (!ACTIONS.has(b.action) || !KEY_RE.test(String(b.key || ''))) return send(res, 400, { error: 'action' })
        if (!isWriter()) return send(res, 409, { code: 'notWriter' })
        try { drain.resolve(b.key, b.action) } catch (e) { return send(res, 409, { code: 'illegal', error: e?.message }) }
        wake()
        return send(res, 200, { ok: true })
      }
      return send(res, 404, { error: 'not found' })
    } catch (e) {
      return send(res, 503, { error: e?.message || 'outbox unavailable' })
    }
  }
}
