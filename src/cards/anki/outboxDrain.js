// The outbox drain (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task D). Server side, run ONLY by the
// server holding this computer's writer lock. Sends queued answers to Anki through the same engine the page uses
// (record.js), so every at-most-once rule holds; the outbox file itself is the "in doubt" mark (written `sending`
// BEFORE each call). One run, in order:
//   1. lock held and no data-folder switch, else nothing;
//   2. settled answers leave (dropped at once, done once the mirror was read after them);
//   3. a mirror refresh reads the LIVE Anki and names its collection (G3): no live read, nothing is sent;
//   4. AnkiWeb pulled first (phone reviews must be in Anki before we compare), at most every PULL_EVERY_MS; an
//      unreachable AnkiWeb waits unless the learner pressed Send anyway, which skips ONLY this step;
//   5. answers left `sending` by a crash and `uncertain` ones are settled from Anki's review log, never resent blindly;
//   6. per card, oldest answer first: a review elsewhere newer than the card state the question was built from is a
//      CONFLICT (kept for the learner); else `sending` is written, then the engine answers it.
import { recordRatingsWith, correctRatingWith } from './record.js'
import { compileQuery } from './query.js'
import { transition, isConflict, nextToSend, settleFromRevlog, revlogIdFor, correctionHeld, mayRemove } from '../core/outbox.js'
import { readItems, writeItem, removeItem, droppedKeys, settledKeys } from '../core/adapters/outboxFs.js'

export const PULL_EVERY_MS = 10 * 60 * 1000
const LIVE = new Set(['unchanged', 'updated', 'switched', 'rebuilt']) // refresh outcomes that read the live Anki
const signedOut = (e) => /auth not configured/i.test(String(e?.message || e || ''))

// `lease` (reviewerLease.js): the send holds Anki's review window, so a page driving the reviewer through
// /api/anki (Study's direct path, a raid, Ebi Call) never interleaves with it.
export function createOutboxDrain({ storeDir, ask, fs, readUtf8, writeFileAtomic, holdsLock, switching, refresh, mirrorReadAt = () => 0, now = () => Date.now(), sleep, log = () => {}, lease = null }) {
  let lastPullAt = -Infinity
  let waitingAnkiWeb = false
  let liveKey = null
  let running = null
  let queued = null // a run asked for while one runs: later asks join it instead of piling up

  const load = () => {
    const r = readItems({ storeDir, fs, readUtf8, now })
    if (!r.ok) throw new Error(`outbox unreadable: ${r.error}`)
    return r
  }
  const save = (item) => writeItem({ storeDir, item, fs, writeFileAtomic })
  const step = (item, ev) => { const next = transition(item, ev, now()); save(next); return next }
  const reviewsOf = async (cardIds) => {
    if (!cardIds.length) return {}
    const r = (await ask('getReviewsOfCards', { cards: cardIds })) || {}
    const out = {}
    for (const id of cardIds) out[id] = Array.isArray(r[id]) ? r[id] : Array.isArray(r[String(id)]) ? r[String(id)] : []
    return out
  }
  // Review-log ids of OUR earlier sends of a card (a done or uncertain answer's send window), so they are never
  // mistaken for a review elsewhere.
  const oursFor = (cardId, all, rows) => {
    const sent = all.filter((i) => i.cardId === cardId && i.sentAt && (i.state === 'done' || i.state === 'uncertain'))
    const windows = sent.map((i) => [i.sentAt - 1000, (i.changedAt || i.sentAt) + 1000])
    // Plus the row a fallback or follow-up wrote under the item's key-derived id (dated at the answer, outside the window).
    const own = new Set(sent.map((i) => revlogIdFor(i.key, i.answeredAt)))
    return rows.map((r) => Number(r.id)).filter((id) => own.has(id) || windows.some(([a, b]) => id >= a && id <= b))
  }

  async function runOnce({ sendAnyway = false } = {}) {
    if (!holdsLock()) return { done: 'skipped', reason: 'not the writer' }
    if (switching()) return { done: 'skipped', reason: 'data folder switching' }
    let { items } = load()
    const dropped = droppedKeys({ storeDir, fs, now, prune: true }) // answers dropped and already removed

    // 2. settled answers leave
    const readAt = mirrorReadAt() || 0
    for (const it of items) if (mayRemove(it, items, readAt)) removeItem({ storeDir, item: it, fs, now })
    items = load().items
    if (!items.some((i) => i.state === 'pending' || i.state === 'sending' || i.state === 'uncertain')) return { done: 'idle' }

    // 3. the live collection
    let r
    try { r = await refresh() } catch (e) { r = { done: 'kept', reason: e?.message } }
    if (!r || !LIVE.has(r.done) || !r.key) return { done: 'waiting', reason: r?.reason || 'Anki not read' }
    liveKey = r.key
    if (!holdsLock() || switching()) return { done: 'skipped', reason: 'lost the writer lock' }

    // 4. AnkiWeb first
    if (now() - lastPullAt >= PULL_EVERY_MS) {
      try {
        await ask('sync', {})
        lastPullAt = now()
        waitingAnkiWeb = false
      } catch (e) {
        if (signedOut(e)) { lastPullAt = now(); waitingAnkiWeb = false } else if (!sendAnyway) {
          waitingAnkiWeb = true
          return { done: 'waiting', reason: 'AnkiWeb' }
        }
      }
    }

    // 5. answers in doubt (this collection only)
    const unsure = items.filter((i) => (i.state === 'sending' || i.state === 'uncertain') && i.collectionKey === liveKey)
    if (unsure.length) {
      const rows = await reviewsOf([...new Set(unsure.map((i) => i.cardId))])
      for (let it of unsure) {
        if (it.state === 'sending') it = step(it, { type: 'threw' }) // a crash between the mark and the outcome
        step(it, { type: 'settled', ...settleFromRevlog(it, rows[it.cardId]) })
      }
      items = load().items
    }

    // 6. send
    const todo = nextToSend(items, { collectionKey: liveKey })
    if (!todo.length) return { done: 'sent', sent: 0 }
    const rows = await reviewsOf([...new Set(todo.map((i) => i.cardId))])
    const ready = []
    for (const it of todo) {
      // A correction whose answer was dropped (also one queued after the drop) has nothing to correct: it goes too,
      // instead of waiting forever for an answer that will never be in Anki.
      const answer = it.kind === 'correctRating' && it.forKey ? items.find((i) => i.key === it.forKey) : null
      const orphan = !answer && it.kind === 'correctRating' && !!it.forKey
      if (orphan && !dropped) continue // the markers could not be read: unknown whether its answer was dropped, wait
      const answerDropped = answer ? answer.state === 'dropped' : orphan && dropped.has(it.forKey)
      if (answerDropped) { step(it, { type: 'dropWith' }); continue }
      if (correctionHeld(it, items)) continue // its answer is not in Anki yet: the correction waits with it
      // "Add mine too", and a correction of such an answer: the review elsewhere that made it a conflict was already
      // seen and accepted, so only a review NEWER than that one asks again (a follow-up kept from days ago must not
      // step over the phone's later review: it goes back to the learner as a conflict, its saved reading cleared).
      const accepted = it.recordAnyway ? it : answer?.recordAnyway ? answer : null
      const base = accepted ? Math.max(it.basedOnAt, Number(accepted.otherReview?.id) || 0) : it.basedOnAt
      const other = isConflict({ ...it, recordAnyway: false, basedOnAt: base }, rows[it.cardId], oursFor(it.cardId, items, rows[it.cardId]))
      if (other) { step(it, { type: 'conflict', review: other }); continue }
      if (it.kind === 'correctRating' && !it.preSchedule && !answer?.followUpPre) { step(it, { type: 'refused', reason: 'noPreSchedule' }); continue }
      if (it.waitDue) {
        // Kept by the learner for when Anki shows the card again: sent only once Anki lists it as due or new.
        let due = []
        try { due = await ask('findCards', { query: compileQuery({ cardId: it.cardId, state: 'dueOrNew', excludeSuspended: true, excludeBuried: true }) }) } catch { due = [] }
        if (!Array.isArray(due) || !due.length) continue
      }
      ready.push(it)
    }
    if (!ready.length) return { done: 'sent', sent: 0 }
    if (!lease) return { done: 'sent', sent: await sendReady(ready, items) }
    const held = await lease.drainRun(() => sendReady(ready, items))
    return held.ran ? { done: 'sent', sent: held.value } : { done: 'waiting', reason: 'Anki busy with a review on this computer' }
  }

  // A card that reads as missing is "deleted" only while Anki still has the collection this run read: a profile
  // switched meanwhile makes EVERY card read as missing, and "deleted" offers only Drop (review 2026-12-16).
  const sameCollection = async () => {
    try { const r = await refresh(); return !!r && LIVE.has(r.done) && r.key === liveKey } catch { return false }
  }

  async function sendReady(ready, all) {
    let sent = 0
    // Corrections one by one; answers grouped by deck in answer order (the reviewer runs per deck).
    const groups = []
    for (const it of ready) {
      const last = groups[groups.length - 1]
      const kind = it.kind === 'rating' && it.recordAnyway ? 'followUp' : it.kind
      if (kind === 'rating' && last && last.kind === 'rating' && last.deck === it.deck) last.items.push(it)
      else groups.push({ kind, deck: it.deck, items: [it] })
    }
    for (const g of groups) {
      if (!holdsLock() || switching()) break
      if (g.kind === 'correctRating' || g.kind === 'followUp') {
        let it = g.items[0]
        // "Add mine too" (a conflict the learner chose to record): Anki already has the other device's review, so the
        // reviewer would refuse the card as not due. It goes in as one follow-up review stepped from the card's
        // schedule after that review, like a correction, never through the reviewer. That schedule is read ONCE and
        // saved in the item BEFORE the first send (`followUpPre`): a resend after a lost reply steps from the same
        // reading, so it writes the same interval and the same review row instead of stepping twice.
        if (g.kind === 'followUp' && !it.followUpPre) {
          let info
          try { info = await ask('cardsInfo', { cards: [it.cardId] }) } catch (e) { log(`follow-up ${it.key}: card not read (${e?.message}), next run`); continue }
          const c = Array.isArray(info) ? info[0] : null
          if (!c || typeof c !== 'object' || !c.cardId) {
            if (await sameCollection()) step(it, { type: 'refused', reason: 'deleted' })
            continue
          }
          if (!Number.isFinite(c.interval)) continue // nothing to step from yet: it stays pending
          it = { ...it, followUpPre: { interval: c.interval, factor: Number.isFinite(c.factor) && c.factor > 0 ? c.factor : 2500 } }
          save(it)
        }
        // A correction of an answer added with "Add mine too" steps from that answer's reading, not from the session's
        // (which would undo the other device's review and our follow-up).
        const answer = it.kind === 'correctRating' && it.forKey ? all.find((i) => i.key === it.forKey) : null
        const pre = g.kind === 'followUp' ? it.followUpPre : answer?.followUpPre || it.preSchedule
        it = step(it, { type: 'send' })
        try {
          await correctRatingWith(ask, { cardId: it.cardId, ease: it.ease, preSchedule: pre }, { revlogId: () => revlogIdFor(it.key, it.answeredAt) })
          step(it, { type: 'recorded', ease: it.ease }); sent++
        } catch (e) {
          log(`correction ${it.key} in doubt: ${e?.message}`)
          step(it, { type: 'threw' })
        }
        continue
      }
      // Cards no longer in Anki (the note was deleted): refused as "deleted", never "not due" with a promise to wait.
      const gone = new Set()
      try {
        const info = await ask('cardsInfo', { cards: g.items.map((it) => it.cardId) })
        if (Array.isArray(info)) g.items.forEach((it, i) => { const c = info[i]; if (!c || typeof c !== 'object' || !c.cardId) gone.add(it.cardId) })
      } catch { /* unknown: the engine's own check decides */ }
      if (gone.size && !(await sameCollection())) { log('collection changed during the send: next run'); break }
      for (const it of g.items) if (gone.has(it.cardId)) step(it, { type: 'refused', reason: 'deleted' })
      g.items = g.items.filter((it) => !gone.has(it.cardId))
      if (!g.items.length) continue
      const byCard = new Map(g.items.map((it) => [it.cardId, step(it, { type: 'send' })]))
      const notDue = new Set()
      // A failed state write (a full disk) must never throw into the engine: its fallback would answer the card again.
      // The item stays `sending` on disk and the next run settles it from Anki's log.
      const settle = (cardId, ev) => {
        const it = byCard.get(cardId)
        if (!it) return false
        byCard.delete(cardId)
        try { step(it, ev); return true } catch (e) { log(`could not save ${it.key} (${ev.type}): ${e?.message}`); return false }
      }
      const out = await recordRatingsWith(ask, {
        deck: g.deck,
        ratings: g.items.map((it) => ({ cardId: it.cardId, ease: it.ease, rating: it.rating, front: `card ${it.cardId}` })),
        preSchedule: (cardId) => byCard.get(cardId)?.preSchedule || undefined,
        sleep,
        revlogId: (cs) => { const it = byCard.get(cs.cardId); return revlogIdFor(it?.key || String(cs.cardId), it?.answeredAt || now()) },
        hooks: {
          recorded: (cs) => {
            if (notDue.has(cs.cardId)) settle(cs.cardId, { type: 'refused', reason: gone.has(cs.cardId) ? 'deleted' : 'notDue' })
            else if (settle(cs.cardId, { type: 'recorded', ease: cs.ease })) sent++
          },
          notOurs: (cardId) => notDue.add(cardId),
          markUncertain: () => {}, // the item's own `sending` state is the mark
          clearUncertain: () => {},
          uncertainSince: () => undefined, // settled above from the log, before this run's sends
          forgetUncertain: () => {},
        },
      })
      for (const cs of out.failed || []) settle(cs.cardId, { type: 'threw' })
      // Anything neither recorded nor failed stays `sending`: the next run settles it from the log.
    }
    return sent // the count: runOnce wraps it (an object here printed "[object Object] sent" in the log)
  }

  return {
    // One run at a time. A run asked for while one runs waits for it and then runs; any more asks meanwhile join that
    // waiting run (every append and timer tick used to add a run, each a full mirror refresh). Send anyway always
    // gets its own run (it changes what the run does).
    run(opts) {
      if (queued && !opts?.sendAnyway) return queued
      const go = () => { if (queued === mine) queued = null; return runOnce(opts).catch((e) => { log(`drain failed: ${e?.message || e}`); return { done: 'failed', reason: e?.message } }) }
      const mine = (running || Promise.resolve()).then(go, go)
      if (running && !opts?.sendAnyway) queued = mine
      running = mine
      return mine
    },
    status() {
      // Read only: whatever server asks, nothing is moved or set aside here (only the holder's runs do that).
      const r = readItems({ storeDir, fs, readUtf8, now, setAside: false })
      if (!r.ok) return { ok: false, error: r.error }
      const counts = {}
      for (const i of r.items) counts[i.state] = (counts[i.state] || 0) + 1
      const waiting = r.items.filter((i) => i.state === 'pending' || i.state === 'sending' || i.state === 'uncertain')
      const other = liveKey ? waiting.filter((i) => i.collectionKey !== liveKey).length : 0
      return {
        ok: true, counts, damaged: r.damaged, waitingAnkiWeb,
        // Every answer key on disk: the page clears a "maybe queued" mark by ITS key (another session's item for the
        // same card kept a mark by card id for the whole session).
        // Also the keys already sent and removed, and dropped ones: absent from disk is not "never queued".
        keys: [...new Set([...r.items.map((i) => i.key), ...settledKeys({ storeDir, fs, readUtf8 }), ...(droppedKeys({ storeDir, fs, now }) || [])])],
        oldestAt: waiting.length ? Math.min(...waiting.map((i) => i.answeredAt)) : null,
        // Which cards wait (the learner asked "which ones?"): the newest 50, answers only (a correction rides with its).
        waitingList: waiting.filter((i) => i.kind === 'rating').sort((a, b) => b.answeredAt - a.answeredAt).slice(0, 50)
          .map(({ cardId, front, rating, answeredAt }) => ({ cardId, front: front || '', rating, answeredAt })),
        wrongCollection: other ? { live: liveKey, waiting: other } : null,
        attention: r.items.filter((i) => i.state === 'conflict' || i.state === 'refused')
          .map(({ key, kind, cardId, deck, front, ease, rating, answeredAt, state, reason, otherReview }) => ({ key, kind, cardId, deck, front, ease, rating, answeredAt, state, reason, otherReview })),
      }
    },
    // The learner's click on a conflict or a refused answer. Only the lock holder writes.
    resolve(key, action) {
      if (!holdsLock()) throw new Error('only the writer resolves outbox answers')
      const it = load().items.find((i) => i.key === key)
      if (!it) throw new Error(`no outbox answer ${key}`)
      if (action === 'drop') {
        const out = step(it, { type: 'drop' })
        // A correction of an answer that will never be in Anki has nothing to correct: it goes with it.
        for (const c of load().items) if (c.forKey === key && ['pending', 'conflict', 'refused'].includes(c.state)) step(c, { type: 'dropWith' })
        return out
      }
      if (action === 'recordAnyway') return step(it, { type: 'recordAnyway' })
      if (action === 'keepForLater') return step(it, { type: 'keepForLater' })
      throw new Error(`unknown action ${action}`)
    },
  }
}
