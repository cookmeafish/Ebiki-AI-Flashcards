// /api/anki-outbox (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task E). Machine-local, desktop only.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { Readable } from 'stream'
import { createOutboxRoute, recordAnkiDay, readAnkiDay } from './outboxRoute.js'
import { readItems } from '../core/adapters/outboxFs.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, text) => { const tmp = `${f}.t`; fs.writeFileSync(tmp, text); fs.renameSync(tmp, f) }
let dir
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-route-')) })
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }) })

function call(handler, method, url, body) {
  return new Promise((resolve) => {
    const req = Readable.from(body === undefined ? [] : [Buffer.from(typeof body === 'string' ? body : JSON.stringify(body))])
    req.method = method
    req.url = url
    const res = {
      statusCode: 200, headers: {},
      setHeader(k, v) { this.headers[k] = v },
      end(text) { let json = null; try { json = text ? JSON.parse(text) : null } catch { json = text } resolve({ status: this.statusCode, json }) },
    }
    handler(req, res)
  })
}
const answer = (key, over = {}) => ({ key, kind: 'rating', cardId: 5, deck: 'Invented', ease: 3, rating: 'good', answeredAt: 2_000, basedOnAt: 1_000, preSchedule: { interval: 3, factor: 2500 }, ...over })
function route(over = {}) {
  const runs = []
  const drain = {
    run: async (opts) => { runs.push(opts || {}); return { done: 'sent', sent: 0 } },
    status: () => ({ ok: true, counts: {}, damaged: 0, waitingAnkiWeb: false, oldestAt: null, wrongCollection: null, attention: [] }),
    resolve: (key) => { if (key === 'pending1') throw new Error('illegal drop from pending'); return { key, state: 'dropped' } },
  }
  const handler = createOutboxRoute({
    storeDir: dir, fs, readUtf8, writeFileAtomic, drain,
    deviceId: () => 'dev-a', collectionKey: () => 'profA:1', isWriter: () => true, ...over,
  })
  return { handler, runs }
}

describe('POST /append', () => {
  it('stamps this computer\'s device id and the current collection, writes each answer once, wakes the drain', async () => {
    const { handler, runs } = route()
    const r = await call(handler, 'POST', '/append', { items: [answer('a1'), answer('a2', { cardId: 6 })] })
    expect(r.status).toBe(200)
    expect(r.json).toEqual({ ok: true, appended: ['a1', 'a2'], existed: [], existedAs: {} })
    const its = readItems({ storeDir: dir, fs, readUtf8 }).items
    expect(its.map((i) => [i.key, i.deviceId, i.collectionKey, i.state])).toEqual([['a1', 'dev-a', 'profA:1', 'pending'], ['a2', 'dev-a', 'profA:1', 'pending']])
    await new Promise((res) => setTimeout(res, 0))
    expect(runs.length).toBe(1)
    // A resend after a reload with the rating changed meanwhile: the queued rating stands and the page is told it.
    const again = await call(handler, 'POST', '/append', { items: [answer('a1', { ease: 4, rating: 'easy' })] })
    expect(again.json).toEqual({ ok: true, appended: [], existed: ['a1'], existedAs: { a1: { ease: 3, rating: 'good', state: 'pending' } } })
  })
  it('a full disk mid-batch: 503, no torn file left, and sending the batch again keeps each answer once', async () => {
    let writes = 0
    const full = { ...fs, writeFileSync(f, text, opts) { if (String(f).endsWith('.tmp') && ++writes === 2) { fs.writeFileSync(f, String(text).slice(0, 5)); const e = new Error('no space'); e.code = 'ENOSPC'; throw e } return fs.writeFileSync(f, text, opts) } }
    const { handler } = route({ fs: full })
    const r = await call(handler, 'POST', '/append', { items: [answer('a1'), answer('a2', { cardId: 6 })] })
    expect(r.status).toBe(503)
    const files = fs.readdirSync(path.join(dir, 'outbox'))
    expect(files.filter((f) => f.endsWith('.tmp'))).toEqual([])
    const again = await call(handler, 'POST', '/append', { items: [answer('a1'), answer('a2', { cardId: 6 })] })
    expect(again.json).toMatchObject({ ok: true, appended: ['a2'], existed: ['a1'] })
    const its = readItems({ storeDir: dir, fs, readUtf8 })
    expect([its.items.map((i) => i.key).sort(), its.damaged]).toEqual([['a1', 'a2'], 0])
  })
  it('answers for a collection other than the current one are refused (Anki switched profile mid-session)', async () => {
    const { handler } = route()
    const r = await call(handler, 'POST', '/append', { collectionKey: 'profB:2', items: [answer('a1')] })
    expect([r.status, r.json.code]).toEqual([409, 'collectionChanged'])
    expect(readItems({ storeDir: dir, fs, readUtf8 }).items).toEqual([])
    const same = await call(handler, 'POST', '/append', { collectionKey: 'profA:1', items: [answer('a1')] })
    expect(same.status).toBe(200)
  })
  it('G2: with no device id it refuses and writes nothing', async () => {
    const { handler } = route({ deviceId: () => null })
    const r = await call(handler, 'POST', '/append', { items: [answer('a1')] })
    expect(r.status).toBe(409)
    expect(r.json.code).toBe('noDeviceId')
    expect(readItems({ storeDir: dir, fs, readUtf8 }).items).toEqual([])
  })
  it('with no collection read yet it refuses (the page keeps the answer and asks again)', async () => {
    const { handler } = route({ collectionKey: () => null })
    const r = await call(handler, 'POST', '/append', { items: [answer('a1')] })
    expect(r.status).toBe(409)
    expect(r.json.code).toBe('noCollection')
  })
  it('a reader server (not the writer) still appends: the writer of this computer sends it (G4)', async () => {
    const { handler } = route({ isWriter: () => false })
    expect((await call(handler, 'POST', '/append', { items: [answer('a1')] })).status).toBe(200)
  })
  it('one malformed answer refuses the whole batch (400), nothing written', async () => {
    const { handler } = route()
    const r = await call(handler, 'POST', '/append', { items: [answer('a1'), answer('a2', { ease: 9 })] })
    expect(r.status).toBe(400)
    expect(readItems({ storeDir: dir, fs, readUtf8 }).items).toEqual([])
    expect((await call(handler, 'POST', '/append', '{not json')).status).toBe(400)
    expect((await call(handler, 'POST', '/append', { items: [answer('../x')] })).status).toBe(400)
  })
  it('the page never chooses the device, the collection or the state', async () => {
    const { handler } = route()
    await call(handler, 'POST', '/append', { items: [answer('a1', { deviceId: 'evil', collectionKey: 'other', state: 'done', front: `  ${'x'.repeat(200)}`, extra: 1 })] })
    const [it] = readItems({ storeDir: dir, fs, readUtf8 }).items
    expect([it.deviceId, it.collectionKey, it.state]).toEqual(['dev-a', 'profA:1', 'pending'])
    expect(it.front).toBe('x'.repeat(120))
    expect('extra' in it).toBe(false)
  })
})

describe('GET /status', () => {
  it('answers the drain status with the switch, the writer and whether this computer has an id', async () => {
    const { handler } = route({ deviceId: () => null, isWriter: () => false })
    const r = await call(handler, 'GET', '/status')
    expect(r.json).toMatchObject({ ok: true, enabled: false, writer: false, hasDeviceId: false, counts: {} })
  })
})

describe('POST /resolve', () => {
  it('passes the learner\'s choice to the drain; Send anyway runs the drain with only the AnkiWeb wait skipped', async () => {
    const { handler, runs } = route()
    expect((await call(handler, 'POST', '/resolve', { key: 'a1', action: 'drop' })).json).toMatchObject({ ok: true })
    const s = await call(handler, 'POST', '/resolve', { action: 'sendAnyway' })
    expect(s.status).toBe(200)
    expect(runs.at(-1)).toEqual({ sendAnyway: true })
  })
  it('POST /run wakes the drain with no options (the AnkiWeb wait still applies)', async () => {
    const { handler, runs } = route()
    expect((await call(handler, 'POST', '/run', {})).status).toBe(202)
    await new Promise((res) => setTimeout(res, 0))
    expect(runs).toEqual([{}])
  })
  it('an illegal choice or a reader server is 409', async () => {
    expect((await call(route().handler, 'POST', '/resolve', { key: 'pending1', action: 'drop' })).status).toBe(409)
    expect((await call(route({ isWriter: () => false }).handler, 'POST', '/resolve', { key: 'a1', action: 'drop' })).status).toBe(409)
    expect((await call(route().handler, 'POST', '/resolve', { key: 'a1', action: 'explode' })).status).toBe(400)
  })
})

describe('recordAnkiDay', () => {
  it('stores Anki\'s day number (from a card due today) and the due list, keyed by the collection', async () => {
    const asked = []
    const ask = async (action, params) => { asked.push(params.query); return params.query === 'prop:due=0 is:review' ? [7] : [7, 8] }
    const r = await recordAnkiDay({ ask, storeDir: dir, key: 'profA:1', cards: { 7: { cardId: 7, due: 812 } }, now: 5, fs, writeFileAtomic })
    expect(r).toEqual({ key: 'profA:1', dayNumber: 812, at: 5, dueIds: [7, 8] })
    expect(readAnkiDay({ storeDir: dir, key: 'profA:1', readUtf8 })).toEqual(r)
    expect(readAnkiDay({ storeDir: dir, key: 'other:2', readUtf8 })).toBe(null) // another collection's day is never used
  })
  it('no card due exactly today: the day number stays unknown, the due list still counts', async () => {
    const ask = async (action, params) => (params.query === 'prop:due=0 is:review' ? [] : [8])
    expect(await recordAnkiDay({ ask, storeDir: dir, key: 'k', cards: {}, now: 5, fs, writeFileAtomic })).toMatchObject({ dayNumber: null, dueIds: [8] })
  })
})

describe('GET /offline-cards', () => {
  const mirror = {
    key: 'profA:1',
    cards: {
      1: { cardId: 1, note: 10, type: 2, queue: 2, due: 99, interval: 4, factor: 2500, deckName: 'Invented', fields: { Front: { value: 'uno', order: 0 } } },
      2: { cardId: 2, note: 20, type: 2, queue: 2, due: 99, interval: 4, factor: 2500, deckName: 'Invented', fields: {} },
      3: { cardId: 3, note: 30, type: 0, queue: 0, due: 1, interval: 0, factor: 0, deckName: 'Invented', fields: {} },
    },
  }
  it('answers the deck\'s due cards from the mirror, minus cards with an answer waiting, with the new-card limit the page saw', async () => {
    fs.writeFileSync(path.join(dir, 'anki-day.json'), JSON.stringify({ key: 'profA:1', dayNumber: 100, at: Date.now(), dueIds: [] }))
    const { handler } = route({ loadMirror: () => ({ ok: true, mirror }), waiting: () => new Set([2]) })
    const r = await call(handler, 'GET', '/offline-cards?deck=Invented&newLimit=1')
    expect(r.json.ok).toBe(true)
    expect(r.json.ids).toEqual([1, 3])
    expect(r.json.due).toEqual([1])
    expect(r.json.cards.map((c) => c.cardId)).toEqual([1, 3])
    expect(r.json.cards[0]).toMatchObject({ cardId: 1, note: 10, interval: 4, factor: 2500, deckName: 'Invented' })
    expect(r.json.readAt).toBe(null) // when the mirror was last read, for the start screen's line
  })
  it('GET /decks names the copy\'s decks', async () => {
    const r = await call(route({ loadMirror: () => ({ ok: true, mirror: { ...mirror, decks: { Invented: 1, Default: 2 } } }) }).handler, 'GET', '/decks')
    expect(r.json).toEqual({ ok: true, decks: ['Default', 'Invented'] })
    expect((await call(route({ loadMirror: () => ({ ok: true, mirror }) }).handler, 'GET', '/decks')).json.decks).toEqual(['Invented'])
  })
  it('no mirror, or a failed read, is said plainly (never "nothing due")', async () => {
    expect((await call(route({ loadMirror: () => ({ ok: true, mirror: null }) }).handler, 'GET', '/offline-cards?deck=Invented')).json).toEqual({ ok: false, code: 'noMirror' })
    expect((await call(route({ loadMirror: () => ({ ok: false, error: 'x' }) }).handler, 'GET', '/offline-cards?deck=Invented')).status).toBe(503)
    expect((await call(route({ loadMirror: () => ({ ok: true, mirror }) }).handler, 'GET', '/offline-cards')).status).toBe(400)
  })
})

describe('the switch (decision 7)', () => {
  it('is off by default and kept per computer', async () => {
    const { handler } = route()
    expect((await call(handler, 'GET', '/setting')).json).toEqual({ on: false })
    expect((await call(handler, 'POST', '/setting', { on: true })).json).toEqual({ on: true })
    expect((await call(handler, 'GET', '/setting')).json).toEqual({ on: true })
    expect((await call(handler, 'GET', '/status')).json.enabled).toBe(true)
    expect((await call(handler, 'POST', '/setting', { on: 'yes' })).status).toBe(400)
  })
})
