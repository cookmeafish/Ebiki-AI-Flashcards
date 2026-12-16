// /api/anki-mirror on a temp folder: a report is compared and logged (ids only), a miss refreshes once before it is
// called a diff, status answers without the mirror. Invented data.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { createAnkiMirrorRoute } from './mirrorRoute.js'
import { saveMirror } from '../core/adapters/fsNode.js'
import { cardFromInfo } from '../core/model.js'

const readUtf8 = (f) => fs.readFileSync(f, 'utf8')
const writeFileAtomic = (f, t) => fs.writeFileSync(f, t)
const fld = { Front: { value: 'quartz', order: 0 }, Back: { value: 'a hard mineral', order: 1 } }
const card = (cardId, over = {}) => ({ cardId, note: 3, deckName: 'Minerals', modelName: 'Basic', fields: fld, type: 2, queue: 2, due: 5, interval: 3, factor: 2500, reps: 1, lapses: 0, left: 0, mod: 100, ...over })
let dir, logFile
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-shadow-')); logFile = path.join(dir, 'logs', 'anki-mirror.log') })
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))
const put = (cards) => saveMirror({ storeDir: dir, mirror: { format: 1, key: 'Rock|1', profile: 'Rock', readAt: 1_000_000, fullAt: 1_000_000, cards: Object.fromEntries(cards.map((c) => [c.cardId, cardFromInfo(c)])), notes: {} }, fs, writeFileAtomic })
const logText = () => (fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8') : '')

describe('createAnkiMirrorRoute', () => {
  it('an equal answer logs nothing', async () => {
    put([card(1)])
    const route = createAnkiMirrorRoute({ storeDir: dir, logFile, fs, readUtf8 })
    expect((await route.check({ action: 'cardsInfo', result: [card(1)] })).status).toBe('ok')
    expect(logText()).toBe('')
  })
  it('a difference is logged with ids only, never field text', async () => {
    put([card(1)])
    const route = createAnkiMirrorRoute({ storeDir: dir, logFile, fs, readUtf8 })
    await route.check({ action: 'cardsInfo', result: [card(1, { interval: 30 })] })
    expect(logText()).toMatch(/diff cardsInfo ids=1/)
    expect(logText()).not.toMatch(/quartz/)
  })
  it('a miss refreshes once and is no diff when the refresh catches up', async () => {
    put([card(1)])
    let refreshed = 0
    const refresh = async () => { refreshed++; if (refreshed > 1) put([card(1, { interval: 30 })]) }
    const route = createAnkiMirrorRoute({ storeDir: dir, logFile, fs, readUtf8, refresh })
    expect((await route.check({ action: 'cardsInfo', result: [card(1, { interval: 30 })] })).status).toBe('ok')
    expect(refreshed).toBe(2)
    expect(logText()).toBe('')
  })
  it('status answers with no mirror at all', async () => {
    const route = createAnkiMirrorRoute({ storeDir: dir, logFile, fs, readUtf8 })
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v }, end(b) { this.body = b } }
    route({ method: 'GET', url: '/status' }, res)
    expect(JSON.parse(res.body)).toEqual({ key: null, lastDiffAt: null, last: null })
  })
})
