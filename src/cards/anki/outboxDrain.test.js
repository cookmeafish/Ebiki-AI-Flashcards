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
function fakeAnki({ due = [], log = {}, sync = 'ok', throwAnswer = 0 } = {}) {
  const calls = []
  const state = { due: new Set(due), log, current: null, queue: [] }
  const ask = async (action, params = {}) => {
    calls.push([action, params])
    switch (action) {
      case 'sync':
        if (sync === 'ok') return null
        if (sync === 'signedOut') throw new Error('sync: auth not configured')
        throw new Error('network unreachable')
      case 'getReviewsOfCards': return Object.fromEntries(params.cards.map((c) => [String(c), state.log[c] || []]))
      case 'guiDeckReview': state.queue = [...state.due]; return true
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
      case 'findCards': { const id = Number(/cid:(\d+)/.exec(params.query)?.[1]); return state.due.has(id) ? [id] : [] }
      case 'answerCards': throw new Error('not at top of queue')
      case 'setDueDate': return true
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
    anki.state.due.add(2)
    await d.run()
    it = items()
    expect(it.k1).toBeUndefined() // dropped answers are removed
    expect(it.k2.state).toBe('done')
    expect(answers(anki.calls)).toHaveLength(3)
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

describe('status', () => {
  it('counts by state, with the oldest waiting answer', async () => {
    put(item('k1', 1), item('k2', 2))
    writeItem({ storeDir: dir, fs, writeFileAtomic, item: transition(item('k3', 3), { type: 'conflict', review: { id: 1, ease: 3 } }, 1) })
    const s = drainWith(fakeAnki()).status()
    expect(s.counts).toMatchObject({ pending: 2, conflict: 1 })
    expect(s.oldestAt).toBe(1_700_000_100_001)
  })
})
