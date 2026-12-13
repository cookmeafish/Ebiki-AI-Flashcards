// /api/deck-migration on a temp data folder: usage per record, the backup, the marker, offline refused.
import { describe, it, expect, beforeEach, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { Readable } from 'stream'
import { createDeckMigrationRoute, DECK_MIGRATION_MARKER } from './deckMigrationRoute.js'

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-deckmig-'))
const DATA = path.join(ROOT, 'data'), APP = path.join(ROOT, 'app')
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }))
let offline = false
const route = createDeckMigrationRoute({
  dataPath: (...s) => path.join(DATA, ...s), appRoot: APP, isOffline: () => offline,
  readUtf8: (f) => fs.readFileSync(f, 'utf8'), writeFileAtomic: (f, s) => fs.writeFileSync(f, s), fs, path,
})
const put = (rel, obj) => { const f = path.join(DATA, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof obj === 'string' ? obj : JSON.stringify(obj)) }
const call = (method, body) => new Promise((resolve) => {
  const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method
  const res = { statusCode: 200, setHeader() {}, end: (s) => resolve({ status: res.statusCode, body: JSON.parse(s) }) }
  route(req, res)
})

beforeEach(() => {
  offline = false
  fs.rmSync(DATA, { recursive: true, force: true }); fs.rmSync(APP, { recursive: true, force: true }); fs.mkdirSync(APP, { recursive: true })
  put('modes/Kites/config.json', { id: 3, name: 'Kites', ankiDeck: 'Sky' })
  put('modes/Kites/knowledge/notes.md', '# n')
  put('modes/Gliders/config.json', { id: 7, name: 'Gliders', ankiDeck: 'Sky' })
  put('modes/_meta.json', { activeModeId: 3 })
  put('chats/a.json', { mode: 'Kites', messages: [] })
  put('chats/b.json', { mode: 'Kites', messages: [] })
  put('chats/c.json', { mode: 'Other', messages: [] })
  put('features/legends/map-7.json', { areas: [] })
  put('features/learner/level-3.json', { level: 20 })
})

describe('deck migration route', () => {
  it('GET counts chats by record name, knowledge files and a map; a level is not counted', async () => {
    const r = await call('GET')
    expect(r.status).toBe(200)
    expect(r.body).toEqual({ done: false, usage: { 3: { chats: 2, knowledge: 1, map: false, parked: false }, 7: { chats: 0, knowledge: 0, map: true, parked: false } } })
  })
  it('a parked course or adventure counts (Legends park files)', async () => {
    put('features/legends/park-3-adventure.json', { areas: [] })
    const r = await call('GET')
    expect(r.body.usage[3].parked).toBe(true)
    expect(r.body.usage[7].parked).toBe(false)
  })
  it('backup copies modes, chats and features into the APP folder, the data untouched', async () => {
    const r = await call('POST', { action: 'backup' })
    expect(r.body.ok).toBe(true)
    expect(r.body.dir).toMatch(/^local-data-backup-deck-records-/)
    const dir = path.join(APP, r.body.dir)
    expect(JSON.parse(fs.readFileSync(path.join(dir, 'modes/Gliders/config.json'), 'utf8')).id).toBe(7)
    expect(fs.existsSync(path.join(dir, 'chats/a.json'))).toBe(true)
    expect(fs.existsSync(path.join(dir, 'features/legends/map-7.json'))).toBe(true)
    expect(fs.existsSync(path.join(DATA, 'modes/Gliders/config.json'))).toBe(true)
  })
  it('done writes the marker; GET then says done', async () => {
    expect((await call('POST', { action: 'done', report: ['one line'] })).body.ok).toBe(true)
    expect(JSON.parse(fs.readFileSync(path.join(DATA, 'modes', DECK_MIGRATION_MARKER), 'utf8')).report).toEqual(['one line'])
    expect((await call('GET')).body.done).toBe(true)
  })
  it('refuses while running from the offline copy', async () => {
    offline = true
    const r = await call('GET')
    expect(r.status).toBe(409)
    expect(r.body.code).toBe('offline')
  })
  it('an unknown action is refused', async () => {
    expect((await call('POST', { action: 'wipe' })).status).toBe(400)
  })
})
