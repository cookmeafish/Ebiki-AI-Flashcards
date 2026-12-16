// The outbox drain (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task D): the one writer sends queued
// answers to Anki through the shared engine (record.js), each exactly once, never over a review Anki already has.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { createOutboxDrain, PULL_EVERY_MS } from './outboxDrain.js'
import { appendItem, readItems, writeItem } from '../core/adapters/outboxFs.js'
import { newItem, transition, revlogIdFor } from '../core/outbox.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, text) => { const tmp = `${f}.t`; fs.writeFileSync(tmp, text); fs.renameSync(tmp, f) }
const KEY = 'profA:1'
let dir
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-drain-')) })
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }) })

let clock = 1_700_000_500_000
const now = () => clock++
const item = (key, cardId, over = {}) => newItem({
  key, kind: 'rating', cardId, deck: 'Invented', ease: 3, rating: 'good', answeredAt: 1_700_000_100_000 + cardId,
  basedOnAt: 1_700_000_000_000, preSchedule: { interval: 5, factor: 2500 }, collectionKey: KEY, deviceId: 'dev-a', ...over,
})
const put = (...its) => its.forEach((it) => appendItem({ storeDir: dir, item: it, fs }))
const items = () => Object.fromEntries(readItems({ storeDir: dir, fs, readUtf8 }).items.map((x) => [x.key, x]))

// A fake Anki: the reviewer presents every card it is asked about that is still due; an answer writes a review row.
function fakeAnki({ due = [], log = {}, sync = 'ok', throwAnswer = 0, staleSearch = false, hidden = false, deleted = [], loseDueReply = 0, ivl = 4 } = {}) {
  const calls = []
  const state = { due: new Set(due), log, current: null, queue: [], ivl: {} }
  const ask = async (action, params = {}) => {
    calls.push([action, params])
    switch (action) {
      case 'sync':
        if (sync === 'ok') return null
        if (sync === 'signedOut') throw new Error('sync: auth not configured')
        throw new Error('network unreachable')
      case 'getReviewsOfCards': return Object.fromEntries(params.cards.map((c) => [String(c), state.log[c] || []]))
      case 'guiDeckReview': state.queue = hidden ? [] : [...state.due]; return true
      case 'guiCurrentCard': return state.queue.length ? { cardId: state.queue[0], buttons: [1, 2, 3, 4] } : null
      case 'guiShowAnswer': return true
      case 'guiAnswerCard': {
        const id = state.queue.shift()
        state.due.delete(id)
        ;(state.log[id] ||= []).push({ id: clock++, ease: params.ease })
        if (throwAnswer) { throwAnswer--; throw new Error('timed out') }
        return true
      }
      case 'guiDeckBrowser': return true
      // staleSearch: Anki's search still lists the card as due a moment after its answer (it lags behind the reviewer).
      case 'findCards': { const id = Number(/cid:(\d+)/.exec(params.query)?.[1]); return state.due.has(id) || staleSearch ? [id] : [] }
      // hidden: the reviewer never presents the card (a new card not at the top), but a direct answer works.
      case 'answerCards':
        if (!hidden) throw new Error('not at top of queue')
        for (const a of params.answers) { state.due.delete(a.cardId); (state.log[a.cardId] ||= []).push({ id: clock++, ease: a.ease }) }
        return [true]
      // deleted: notes removed in Anki; their cards answer {} like AnkiConnect.
      // The interval is the card's live one: a setDueDate "<n>!" moves it, so a second step from a fresh read steps twice.
      case 'cardsInfo': return params.cards.map((c) => (deleted.includes(c) ? {} : { cardId: c, interval: state.ivl[c] ?? ivl, factor: 2300 }))
      case 'setDueDate': {
        for (const c of params.cards) state.ivl[c] = parseInt(params.days, 10)
        // loseDueReply: Anki applied it, then the reply was lost.
        if (loseDueReply) { loseDueReply--; throw new Error('socket hang up') }
        return true
      }
      case 'insertReviews': for (const r of params.reviews) (state.log[r[1]] ||= []).push({ id: r[0], ease: r[3] }); return true
      default: throw new Error(`unexpected ${action}`)
    }
  }
  return { ask, calls, state }
}
const drainWith = (anki, over = {}) => createOutboxDrain({
  storeDir: dir, ask: anki.ask, fs, readUtf8, writeFileAtomic, now, sleep: () => Promise.resolve(),
  holdsLock: () => true, switching: () => false, refresh: async () => ({ done: 'unchanged', key: KEY }),
  mirrorReadAt: () => 0, log: () => {}, ...over,
})
const answers = (calls) => calls.filter(([a]) => a === 'guiAnswerCard' || a === 'insertReviews' || a === 'answerCards')

describe('sending', () => {
  it('sends each waiting answer once, in answer order, and a second run sends nothing', async () => {
    const anki = fakeAnki({ due: [3, 1, 2] })
    put(item('k2', 2), item('k1', 1), item('k3', 3))
    const d = drainWith(anki)
    const r = await d.run()
    expect(r.done).toBe('sent')
    const it = items()
    expect(['k1', 'k2', 'k3'].map((k) => it[k].state)).toEqual(['done', 'done', 'done'])
    expect(answers(anki.calls)).toHaveLength(3)
    await d.run()
    expect(answers(anki.calls)).toHaveLength(3)
  })
  it('nothing is sent unless this server holds the writer lock; a lock lost mid-run stops the rest', async () => {
    const anki = fakeAnki({ due: [1, 2] })
    put(item('k1', 1), item('k2', 2, { deck: 'Other' }))
    expect((await drainWith(anki, { holdsLock: () => false }).run()).done).toBe('skipped')
    expect(anki.calls).toEqual([])
    let checks = 0
    await drainWith(anki, { holdsLock: () => checks++ < 2 }).run()
    expect(answers(anki.calls).length).toBeLessThanOrEqual(1)
    expect(items().k2.state).toBe('pending')
  })
  it('a refresh that could not read Anki sends nothing', async () => {
    const anki = fakeAnki({ due: [1] })
    put(item('k1', 1))
    const r = await drainWith(anki, { refresh: async () => ({ done: 'kept', reason: 'Anki is not running' }) }).run()
    expect(r.done).toBe('waiting')
    expect(answers(anki.calls)).toEqual([])
    expect(items().k1.state).toBe('pending')
  })
})

describe('G3: the collection key', () => {
  it('an answer for another collection is never sent and never refused', async () => {
    const anki = fakeAnki({ due: [1] })
    put(item('k1', 1, { collectionKey: 'profB:9' }))
    const d = drainWith(anki)
    await d.run()
    expect(answers(anki.calls)).toEqual([])
    expect(items().k1.state).toBe('pending')
    expect(d.status().wrongCollection).toEqual({ live: KEY, waiting: 1 })
  })
})

describe('AnkiWeb first (decision 4) and Send anyway (decision 9)', () => {
  it('waits when AnkiWeb cannot be reached; a signed-out Anki does not wait', async () => {
    const off = fakeAnki({ due: [1], sync: 'network' })
    put(item('k1', 1))
    const d = drainWith(off)
    expect((await d.run()).done).toBe('waiting')
    expect(d.status().waitingAnkiWeb).toBe(true)
    expect(answers(off.calls)).toEqual([])
    const out = fakeAnki({ due: [1], sync: 'signedOut' })
    await drainWith(out).run()
    expect(items().k1.state).toBe('done')
  })
  it('Send anyway skips only the AnkiWeb wait: a newer phone review still makes a conflict, another collection still waits', async () => {
    const anki = fakeAnki({ due: [2], sync: 'network', log: { 1: [{ id: 1_700_000_050_000, ease: 3 }] } }) // the phone answered card 1
    put(item('k1', 1), item('k2', 2), item('k3', 3, { collectionKey: 'profB:9' }))
    const r = await drainWith(anki).run({ sendAnyway: true })
    expect(r.done).toBe('sent')
    const it = items()
    expect(it.k1.state).toBe('conflict')
    expect(it.k1.otherReview).toEqual({ id: 1_700_000_050_000, ease: 3 })
    expect(it.k2.state).toBe('done')
    expect(it.k3.state).toBe('pending')
    expect(answers(anki.calls).map(([, p]) => p.ease)).toEqual([3]) // only card 2
  })
  it('pulls AnkiWeb once per PULL_EVERY_MS, not before every answer', async () => {
    const anki = fakeAnki({ due: [1, 2] })
    const d = drainWith(anki)
    put(item('k1', 1))
    await d.run()
    put(item('k2', 2))
    await d.run()
    expect(anki.calls.filter(([a]) => a === 'sync')).toHaveLength(1)
    expect(PULL_EVERY_MS).toBeGreaterThan(60_000)
  })
})

describe('the phone scenario', () => {
  it('reviewed on both: conflict, nothing added; only offline: sent once; Keep or Add mine too on the learner\'s click', async () => {
    const log = { 1: [{ id: 1_700_000_060_000, ease: 4 }], 2: [{ id: 1_700_000_300_000, ease: 1 }] } // phone before, after
    const anki = fakeAnki({ due: [3, 4], log })
    put(item('k1', 1), item('k2', 2), item('k3', 3), item('k4', 4))
    const d = drainWith(anki)
    await d.run()
    let it = items()
    expect([it.k1.state, it.k2.state, it.k3.state, it.k4.state]).toEqual(['conflict', 'conflict', 'done', 'done'])
    expect(answers(anki.calls)).toHaveLength(2)
    d.resolve('k1', 'drop')
    d.resolve('k2', 'recordAnyway')
    await d.run() // the phone's review already moved the card on: Anki is not asking for it, and that is expected
    it = items()
    expect(it.k1.state).toBe('dropped') // kept until the copy is read after it, so the card is not asked again
    expect(it.k2.state).toBe('done') // "Add mine too": one follow-up review stepped from the card's schedule now
    expect(answers(anki.calls)).toHaveLength(3)
    expect(anki.calls.filter(([a]) => a === 'setDueDate').at(-1)[1]).toEqual({ cards: [2], days: expect.stringMatching(/!$/) })
  })
  it('a run reports how many answers it sent as a number, with or without the lease', async () => {
    const anki = fakeAnki({ due: [7] })
    put(item('k7', 7))
    expect(await drainWith(anki).run()).toMatchObject({ done: 'sent', sent: 1 })
    const anki2 = fakeAnki({ due: [8] })
    put(item('k8', 8))
    const lease = { drainRun: async (fn) => ({ ran: true, value: await fn() }) }
    expect(await drainWith(anki2, { lease }).run()).toMatchObject({ done: 'sent', sent: 1 })
  })
  it('an answer for a deleted card is refused as deleted, never promised to wait for the card', async () => {
    const anki = fakeAnki({ due: [], deleted: [5] })
    put(item('k5', 5))
    await drainWith(anki).run()
    expect(items().k5).toMatchObject({ state: 'refused', reason: 'deleted' })
    expect(answers(anki.calls)).toHaveLength(0)
  })
  it('a done or dropped answer keeps its card out of sessions until the copy is read well after it', async () => {
    const { heldCardIds, waitingCardIds } = await import('../core/overlay.js')
    const its = [{ cardId: 1, state: 'done' }, { cardId: 2, state: 'dropped' }, { cardId: 3, state: 'pending' }]
    expect([...heldCardIds(its)].sort()).toEqual([1, 2, 3])
    expect([...waitingCardIds(its)]).toEqual([3])
    const { mayRemove, COPY_READ_MARGIN_MS } = await import('../core/outbox.js')
    const done = { cardId: 1, state: 'done', changedAt: 1000 }
    expect(mayRemove(done, [done], 1000 + COPY_READ_MARGIN_MS)).toBe(false)
    expect(mayRemove(done, [done], 1001 + COPY_READ_MARGIN_MS)).toBe(true)
  })
  it('only the learner resolves: resolve refuses an answer that is not a conflict or refused, and without the lock', async () => {
    const anki = fakeAnki()
    put(item('k1', 1))
    expect(() => drainWith(anki).resolve('k1', 'drop')).toThrow()
    put(transition(item('k2', 2), { type: 'conflict', review: { id: 1, ease: 3 } }, 1))
    expect(() => drainWith(anki, { holdsLock: () => false }).resolve('k2', 'drop')).toThrow()
  })
})

describe('a send in doubt', () => {
  it('an answer call that threw is uncertain, never resent in that run; the next run settles it from the log', async () => {
    const anki = fakeAnki({ due: [1], throwAnswer: 1 }) // Anki recorded it, the reply was lost
    put(item('k1', 1))
    const d = drainWith(anki)
    await d.run()
    expect(items().k1.state).toBe('uncertain')
    expect(answers(anki.calls)).toHaveLength(1)
    await d.run()
    expect(items().k1.state).toBe('done')
    expect(answers(anki.calls)).toHaveLength(1)
  })
  it('a crash mid-send: an answer left "sending" is settled from the log, recorded or not, never sent twice', async () => {
    const recorded = transition(item('k1', 1), { type: 'send' }, 1_700_000_400_000)
    const notYet = transition(item('k2', 2), { type: 'send' }, 1_700_000_400_000)
    put(recorded, notYet)
    const anki = fakeAnki({ due: [2], log: { 1: [{ id: 1_700_000_400_100, ease: 3 }] } })
    const d = drainWith(anki)
    await d.run()
    const it = items()
    expect(it.k1.state).toBe('done') // the log showed it: never answered again
    expect(it.k2.state).toBe('done') // the log showed nothing: back to pending, then sent once
    expect(answers(anki.calls)).toHaveLength(1)
    expect(anki.state.log[1]).toHaveLength(1)
  })
  it('a card Anki no longer has due (and no review elsewhere) is refused as notDue, never silently done', async () => {
    const anki = fakeAnki({ due: [] })
    put(item('k1', 1))
    await drainWith(anki).run()
    expect(items().k1).toMatchObject({ state: 'refused', reason: 'notDue' })
  })
})

describe('keep for when Anki shows the card again (decision 10)', () => {
  it('waits while the card is not due (never refused again), goes in once it is', async () => {
    const anki = fakeAnki({ due: [] })
    put(item('k1', 1))
    const d = drainWith(anki)
    await d.run()
    expect(items().k1.state).toBe('refused')
    d.resolve('k1', 'keepForLater')
    await d.run()
    expect(items().k1).toMatchObject({ state: 'pending', waitDue: true })
    expect(answers(anki.calls)).toEqual([])
    expect(d.status().counts.pending).toBe(1)
    anki.state.due.add(1)
    await d.run()
    expect(items().k1.state).toBe('done')
    expect(answers(anki.calls)).toHaveLength(1)
  })
})

describe('corrections', () => {
  it('a correctRating item adds one follow-up review with the key-derived id', async () => {
    const anki = fakeAnki()
    const it0 = item('c1', 7, { kind: 'correctRating', ease: 2 })
    put(it0)
    await drainWith(anki).run()
    const ins = anki.calls.find(([a]) => a === 'insertReviews')
    expect(ins[1].reviews[0][0]).toBe(revlogIdFor('c1', it0.answeredAt))
    expect(items().c1.state).toBe('done')
  })
  it('a correction with no pre-answer schedule is refused, never guessed', async () => {
    const anki = fakeAnki()
    put(item('c2', 8, { kind: 'correctRating', preSchedule: null }))
    await drainWith(anki).run()
    expect(items().c2).toMatchObject({ state: 'refused', reason: 'noPreSchedule' })
    expect(answers(anki.calls)).toEqual([])
  })
})

describe('settled answers leave (decision 8)', () => {
  it('a done answer goes once the mirror was read after it; until then it stays for the overlay', async () => {
    const anki = fakeAnki({ due: [1] })
    put(item('k1', 1))
    let readAt = 0
    const d = drainWith(anki, { mirrorReadAt: () => readAt })
    await d.run()
    expect(items().k1.state).toBe('done')
    await d.run()
    expect(items().k1).toBeDefined()
    readAt = Date.now() + 10 ** 12
    await d.run()
    expect(items().k1).toBeUndefined()
  })
})

describe('corrections follow their answer (review 2026-12-16)', () => {
  const correction = (key, cardId, forKey, over = {}) => item(key, cardId, { kind: 'correctRating', ease: 4, rating: 'easy', forKey, answeredAt: 1_700_000_200_000 + cardId, ...over })
  it('a correction waits while its answer is a conflict, and is dropped with it', async () => {
    const anki = fakeAnki({ due: [1] })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(item('r1', 1), { type: 'conflict', review: { id: 9, ease: 3 } }, 1) })
    put(correction('c1', 1, 'r1'))
    const d = drainWith(anki)
    await d.run()
    expect(items().c1.state).toBe('pending')
    expect(answers(anki.calls)).toEqual([])
    d.resolve('r1', 'drop')
    expect([items().r1.state, items().c1.state]).toEqual(['dropped', 'dropped'])
    await d.run()
    expect(answers(anki.calls)).toEqual([])
  })
  it('once its answer is in Anki the correction goes, and its own answer in the log is never read as a review elsewhere', async () => {
    const anki = fakeAnki({ due: [1] })
    put(item('r1', 1), correction('c1', 1, 'r1'))
    const readAt = Date.now() + 10 ** 12 // the mirror is read after everything: a lone done answer could leave
    const d = drainWith(anki, { mirrorReadAt: () => readAt })
    await d.run()
    expect([items().r1.state, items().c1.state]).toEqual(['done', 'pending'])
    await d.run()
    expect(items().c1.state).toBe('done')
    expect(answers(anki.calls)).toHaveLength(2) // the answer, then the correction's one review
    await d.run()
    expect(items().r1).toBeUndefined() // nothing left for the card: now it may go
  })
})

describe('at-most-once on the Add mine too and correction paths (review of the fixes, 2026-12-16)', () => {
  const conflicted = (key, cardId, over = {}) => transition(transition(item(key, cardId, over), { type: 'conflict', review: { id: 1_700_000_300_000, ease: 1 } }, 1), { type: 'recordAnyway' }, 2)
  const correction = (key, cardId, forKey, over = {}) => item(key, cardId, { kind: 'correctRating', ease: 4, rating: 'easy', forKey, answeredAt: 1_700_000_200_000 + cardId, ...over })
  const steps = (anki) => anki.calls.filter(([a]) => a === 'setDueDate').map(([, p]) => p.days)

  it('a lost reply after Add mine too moved the card: the resend steps from the same reading, one review row', async () => {
    const anki = fakeAnki({ loseDueReply: 1, log: { 2: [{ id: 1_700_000_300_000, ease: 1 }] } })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: conflicted('k2', 2) })
    const d = drainWith(anki)
    await d.run()
    expect(items().k2.state).toBe('uncertain')
    await d.run() // settled: not recorded (no row), resent from the SAVED reading
    await d.run()
    expect(items().k2.state).toBe('done')
    const s = steps(anki)
    expect(s).toHaveLength(2)
    expect(s[1]).toBe(s[0]) // the same interval both times, never a second step from the moved card
    expect(anki.state.log[2].filter((r) => r.id === revlogIdFor('k2', items().k2.answeredAt))).toHaveLength(1)
  })
  it('a crash after Add mine too wrote its review row: settled as done from its own row, never sent again', async () => {
    const anki = fakeAnki()
    const it0 = { ...conflicted('k3', 3), followUpPre: { interval: 4, factor: 2300 } }
    const sending = transition(it0, { type: 'send' }, 1_700_000_900_000) // sent long after the answer
    anki.state.log[3] = [{ id: revlogIdFor('k3', sending.answeredAt), ease: 3 }]
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: sending })
    await drainWith(anki).run()
    expect(items().k3.state).toBe('done')
    expect(steps(anki)).toEqual([])
  })
  it('a correction of an Add mine too answer steps from that answer\'s reading, not the session\'s schedule', async () => {
    const anki = fakeAnki({ ivl: 30, log: { 4: [{ id: 1_700_000_300_000, ease: 1 }] } })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: conflicted('r4', 4, { preSchedule: { interval: 2, factor: 2500 } }) })
    put(correction('c4', 4, 'r4', { preSchedule: { interval: 2, factor: 2500 } }))
    const d = drainWith(anki)
    await d.run(); await d.run()
    expect([items().r4.state, items().c4.state]).toEqual(['done', 'done'])
    const ins = anki.calls.filter(([a]) => a === 'insertReviews').map(([, p]) => p.reviews[0])
    expect(ins).toHaveLength(2)
    expect(ins[1][5]).toBe(30) // the correction's "last interval" is the live reading (30), not the session's 2
  })
  it('a correction queued after its answer was dropped goes with it, never waits forever', async () => {
    const anki = fakeAnki({ due: [5] })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(transition(item('r5', 5), { type: 'conflict', review: { id: 9, ease: 3 } }, 1), { type: 'drop' }, 2) })
    put(correction('c5', 5, 'r5'))
    await drainWith(anki).run()
    expect(items().c5.state).toBe('dropped')
    expect(answers(anki.calls)).toEqual([])
  })
  it('every card reading as missing because the profile changed mid-send is never refused as deleted', async () => {
    const anki = fakeAnki({ due: [], deleted: [6] })
    put(item('k6', 6))
    let reads = 0
    await drainWith(anki, { refresh: async () => ({ done: 'unchanged', key: reads++ ? 'profB:1' : KEY }) }).run()
    expect(items().k6.state).toBe('pending')
    expect(answers(anki.calls)).toEqual([])
  })
  it('a kept follow-up never steps over a review made elsewhere after the one the learner accepted: back to the learner', async () => {
    const accepted = 1_700_000_300_000
    const later = 1_700_000_800_000 // the phone reviewed the card again while the follow-up waited
    const anki = fakeAnki({ log: { 8: [{ id: accepted, ease: 1 }, { id: later, ease: 3 }] } })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: { ...conflicted('k8', 8), followUpPre: { interval: 4, factor: 2300 } } })
    await drainWith(anki).run()
    const k8 = items().k8
    expect(k8).toMatchObject({ state: 'conflict', otherReview: { id: later } })
    expect(k8.recordAnyway).toBeUndefined()
    expect(k8.followUpPre).toBeUndefined() // a new "Add mine too" reads the card again
    expect(steps(anki)).toEqual([])
  })
  it('a correction queued after its dropped answer was removed goes too, never sent for an answer Anki never got', async () => {
    const anki = fakeAnki({ due: [9] })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(transition(item('r9', 9), { type: 'conflict', review: { id: 9, ease: 3 } }, 1), { type: 'drop' }, 2) })
    await drainWith(anki, { mirrorReadAt: () => Date.now() + 10 ** 12 }).run() // the copy was read long after: removed
    expect(items().r9).toBeUndefined()
    put(correction('c9', 9, 'r9'))
    await drainWith(anki).run()
    expect(items().c9.state).toBe('dropped')
    expect(answers(anki.calls)).toEqual([])
  })
  it('the status lists every answer key on disk (the page clears its marks by key, not by card)', () => {
    put(item('r-1-10', 10), item('r-2-10', 10))
    expect(drainWith(fakeAnki()).status().keys.sort()).toEqual(['r-1-10', 'r-2-10'])
  })
  it('the status also lists keys already sent and removed, and dropped ones: absent is never "never queued"', async () => {
    const anki = fakeAnki({ due: [11] })
    put(item('r-3-11', 11))
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(transition(item('r-3-12', 12), { type: 'conflict', review: { id: 9, ease: 3 } }, 1), { type: 'drop' }, 2) })
    const d = drainWith(anki, { mirrorReadAt: () => Date.now() + 10 ** 12 })
    await d.run(); await d.run() // sent, then removed with the dropped one once the copy was read
    expect(Object.keys(items())).toEqual([])
    expect(d.status().keys.sort()).toEqual(['r-3-11', 'r-3-12'])
  })
  it('a correction whose answer is gone waits while the dropped markers cannot be read', async () => {
    const anki = fakeAnki({ due: [13] })
    fs.mkdirSync(path.join(dir, 'outbox'), { recursive: true })
    fs.writeFileSync(path.join(dir, 'outbox', 'dropped'), 'not a folder') // readdir fails with ENOTDIR
    put(correction('c13', 13, 'r13'))
    await drainWith(anki).run()
    expect(items().c13.state).toBe('pending')
    expect(answers(anki.calls)).toEqual([])
  })
  it('Add mine too for a card deleted since: refused as deleted (an empty cardsInfo entry), never retried forever', async () => {
    const anki = fakeAnki({ deleted: [7] })
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: conflicted('k7', 7) })
    await drainWith(anki).run()
    expect(items().k7).toMatchObject({ state: 'refused', reason: 'deleted' })
    expect(steps(anki)).toEqual([])
  })
})

describe('never answered twice when a state write fails', () => {
  it('a full disk after Anki recorded the answer: the item stays "sending" and the next run settles it from the log', async () => {
    // The fallback path (the reviewer never showed the card, a direct answer worked): a save that threw there sent the
    // engine on to its next fallback, which answered the card a second time.
    const anki = fakeAnki({ due: [1], staleSearch: true, hidden: true })
    put(item('k1', 1))
    let fail = true
    const flaky = (f, text) => { if (fail && String(text).includes('"state":"done"')) throw Object.assign(new Error('no space'), { code: 'ENOSPC' }); writeFileAtomic(f, text) }
    await drainWith(anki, { writeFileAtomic: flaky }).run()
    expect(answers(anki.calls)).toHaveLength(1)
    expect(items().k1.state).toBe('sending')
    fail = false
    await drainWith(anki, { writeFileAtomic: flaky }).run()
    expect(items().k1.state).toBe('done')
    expect(answers(anki.calls)).toHaveLength(1)
  })
})

describe('runs and the reviewer', () => {
  it('asks made while a run is going join one waiting run instead of piling up', async () => {
    const anki = fakeAnki({ due: [1] })
    put(item('k1', 1))
    let refreshes = 0
    const d = drainWith(anki, { refresh: async () => { refreshes++; return { done: 'unchanged', key: KEY } } })
    const runs = [d.run(), d.run(), d.run(), d.run()]
    expect(runs[2]).toBe(runs[1])
    expect(runs[3]).toBe(runs[1])
    await Promise.all(runs)
    expect(refreshes).toBeLessThanOrEqual(2)
  })
  it('the send waits while the page drives the reviewer, and the page waits while the drain sends', async () => {
    const { createReviewerLease } = await import('./reviewerLease.js')
    let t = 0
    const lease = createReviewerLease({ now: () => t, sleep: async (ms) => { t += ms }, holdMs: 5000, waitMs: 60000 })
    await lease.pageTouch() // the page is mid-review
    const anki = fakeAnki({ due: [1] })
    put(item('k1', 1))
    const before = t
    await drainWith(anki, { lease }).run()
    expect(t - before).toBeGreaterThanOrEqual(5000) // waited out the page's window
    expect(items().k1.state).toBe('done')
    // A page that keeps driving the reviewer for longer than waitMs: the drain sends nothing this run.
    const busy = createReviewerLease({ now: () => t, sleep: async (ms) => { t += ms; busy.pageTouch() }, holdMs: 5000, waitMs: 20000 })
    await busy.pageTouch()
    put(item('k2', 2))
    anki.state.due.add(2)
    const r = await drainWith(anki, { lease: busy }).run()
    expect(r.done).toBe('waiting')
    expect(items().k2.state).toBe('pending')
  })
})

describe('status', () => {
  it('reads without moving anything: a damaged file is counted, never set aside, by a status read', () => {
    fs.mkdirSync(path.join(dir, 'outbox'), { recursive: true })
    const bad = path.join(dir, 'outbox', 'bad.json')
    fs.writeFileSync(bad, '{torn')
    fs.utimesSync(bad, new Date(0), new Date(0))
    const s = drainWith(fakeAnki()).status()
    expect(s.damaged).toBe(1)
    expect(fs.existsSync(bad)).toBe(true)
  })
  it('counts by state, with the oldest waiting answer', async () => {
    put(item('k1', 1), item('k2', 2))
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(item('k3', 3), { type: 'conflict', review: { id: 1, ease: 3 } }, 1) })
    const s = drainWith(fakeAnki()).status()
    expect(s.counts).toMatchObject({ pending: 2, conflict: 1 })
    expect(s.oldestAt).toBe(1_700_000_100_001)
  })
})
