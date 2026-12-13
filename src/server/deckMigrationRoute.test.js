// /api/deck-migration on a temp data folder: usage per record, the backup, the marker, offline refused.
import { describe, it, expect, beforeEach, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { Readable } from 'stream'
import { createDeckMigrationRoute, DECK_MIGRATION_MARKER, DECK_MIGRATION_JOURNAL, DECK_MIGRATION_LOCK, LOCK_STALE_MS } from './deckMigrationRoute.js'

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-deckmig-'))
const DATA = path.join(ROOT, 'data'), APP = path.join(ROOT, 'app')
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }))
let offline = false
let clock = 0
const make = (fsImpl = fs, extra = {}) => createDeckMigrationRoute({
  dataPath: (...s) => path.join(DATA, ...s), appRoot: APP, isOffline: () => offline,
  readUtf8: (f) => fs.readFileSync(f, 'utf8'), writeFileAtomic: (f, s) => fs.writeFileSync(f, s), fs: fsImpl, path, now: () => clock, ...extra,
})
const route = make()
const put = (rel, obj) => { const f = path.join(DATA, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof obj === 'string' ? obj : JSON.stringify(obj)) }
const callOn = (r, method, body) => new Promise((resolve) => {
  const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method
  const res = { statusCode: 200, setHeader() {}, end: (s) => resolve({ status: res.statusCode, body: JSON.parse(s) }) }
  r(req, res)
})
const call = (method, body) => callOn(route, method, body)
const inModes = (f) => fs.existsSync(path.join(DATA, 'modes', f))

beforeEach(() => {
  offline = false
  clock = Date.parse('2026-12-14T09:00:00Z')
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
    expect(r.body).toEqual({ done: false, usage: { 3: { chats: 2, knowledge: 1, map: false, parked: false, stores: 0 }, 7: { chats: 0, knowledge: 0, map: true, parked: false, stores: 0 } }, unsure: false, pending: false, backup: null, restored: false })
  })
  it('every feature file keyed by the record id counts as use (raid, practice, gym...), a level does not', async () => {
    put('features/legends/raid-3.json', { boss: 1 })
    put('features/mistake-gym/mistakes-3.json', { items: [] })
    put('features/legends/rewards-37.json', {}) // another id that merely starts the same
    const r = await call('GET')
    expect(r.body.usage[3].stores).toBe(2)
    expect(r.body.usage[7].stores).toBe(0)
  })
  it('a stray FILE in features/ (.DS_Store on a share) is skipped, never unsure', async () => {
    put('features/.DS_Store', 'x')
    put('features/Thumbs.db', 'x')
    expect((await call('GET')).body.unsure).toBe(false)
  })
  it('a record config that cannot be parsed makes the answer unsure (nothing may be removed)', async () => {
    fs.mkdirSync(path.join(DATA, 'modes', 'Torn'), { recursive: true })
    fs.writeFileSync(path.join(DATA, 'modes', 'Torn', 'config.json'), '{"id": 9, "na')
    expect((await call('GET')).body.unsure).toBe(true)
  })
  it('a parked course or adventure counts (Legends park files)', async () => {
    put('features/legends/park-3-adventure.json', { areas: [] })
    const r = await call('GET')
    expect(r.body.usage[3].parked).toBe(true)
    expect(r.body.usage[7].parked).toBe(false)
  })
  it('backup copies modes, chats and features into the DATA folder (every computer on a share finds it), the data untouched', async () => {
    const r = await call('POST', { action: 'backup' })
    expect(r.body.ok).toBe(true)
    expect(r.body.dir).toMatch(/^local-data-backup-deck-records-/)
    const dir = path.join(DATA, r.body.dir)
    expect(fs.existsSync(path.join(APP, r.body.dir))).toBe(false)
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
  it('a chat that cannot be read makes the answer unsure; a damaged map still counts as a map', async () => {
    put('chats/broken.json', '{"mode": "Glid')
    put('features/legends/map-7.json', 'not json')
    const r = (await call('GET')).body
    expect(r.unsure).toBe(true)
    expect(r.usage[7].map).toBe(true)
  })
  it('backup takes the lock and writes the journal; another computer is then busy until the lock is stale', async () => {
    const r = await call('POST', { action: 'backup' })
    expect(r.body).toMatchObject({ ok: true, reused: false })
    expect(inModes(DECK_MIGRATION_LOCK)).toBe(true)
    expect(JSON.parse(fs.readFileSync(path.join(DATA, 'modes', DECK_MIGRATION_JOURNAL), 'utf8')).backup).toBe(r.body.dir)
    fs.rmSync(path.join(DATA, 'modes', DECK_MIGRATION_JOURNAL)) // a different run, no journal
    clock += 60 * 1000
    expect((await call('POST', { action: 'backup' })).body.code).toBe('busy')
    clock += LOCK_STALE_MS
    expect((await call('POST', { action: 'backup' })).body.ok).toBe(true)
  })
  it('after a crash (journal left, lock released) the SAME backup is reused, never a backup of the half-moved state', async () => {
    const first = (await call('POST', { action: 'backup' })).body.dir
    fs.rmSync(path.join(DATA, 'modes', 'Gliders'), { recursive: true }) // half of a save, then the power went
    expect((await call('POST', { action: 'release' })).body.ok).toBe(true)
    expect((await call('GET')).body).toMatchObject({ pending: true, backup: first })
    clock += 5000
    const again = (await call('POST', { action: 'backup' })).body
    expect(again).toMatchObject({ ok: true, dir: first, reused: true })
    expect(fs.readdirSync(DATA).filter((n) => n.startsWith('local-data-backup-deck-records-'))).toEqual([first])
    expect(fs.existsSync(path.join(DATA, first, 'modes', 'Gliders', 'config.json'))).toBe(true)
  })
  it('a run started on ANOTHER computer whose backup is not reachable here: the journal keeps naming it; this run only takes an extra copy, never "the state before"', async () => {
    fs.writeFileSync(path.join(DATA, 'modes', DECK_MIGRATION_JOURNAL), JSON.stringify({ backup: 'local-data-backup-deck-records-2026-01-01T00-00-00-000Z' }))
    const r = (await call('POST', { action: 'backup' })).body
    expect(r).toMatchObject({ ok: true, dir: 'local-data-backup-deck-records-2026-01-01T00-00-00-000Z', reused: true })
    expect(r.extra).toMatch(/^local-data-backup-deck-partial-/)
    expect(JSON.parse(fs.readFileSync(path.join(DATA, 'modes', DECK_MIGRATION_JOURNAL), 'utf8')).backup).toBe('local-data-backup-deck-records-2026-01-01T00-00-00-000Z')
    // a second failed start reuses that extra copy: the share never grows one full copy per start
    expect((await call('POST', { action: 'release' })).body.ok).toBe(true)
    clock += 5000
    expect((await call('POST', { action: 'backup' })).body.extra).toBe(r.extra)
    expect(fs.readdirSync(DATA).filter((n) => n.startsWith('local-data-backup-deck-partial-'))).toEqual([r.extra])
    expect((await call('POST', { action: 'done', report: [] })).body.ok).toBe(true)
    expect(JSON.parse(fs.readFileSync(path.join(DATA, 'modes', DECK_MIGRATION_MARKER), 'utf8')).backup).toBe('local-data-backup-deck-records-2026-01-01T00-00-00-000Z')
  })
  it('a lock written by a computer whose clock runs BEHIND is still fresh (its file time says so)', async () => {
    fs.writeFileSync(path.join(DATA, 'modes', '.deck-records.lock'), JSON.stringify({ at: clock - 60 * 60 * 1000 }))
    const realNow = make(fs, { now: () => Date.now() })
    expect((await callOn(realNow, 'POST', { action: 'backup' })).body.code).toBe('busy')
  })
  it('a lock left by a crashed computer whose clock runs far AHEAD never blocks everyone else', async () => {
    const lock = path.join(DATA, 'modes', '.deck-records.lock')
    const ahead = Date.now() + 2 * 60 * 60 * 1000
    fs.writeFileSync(lock, JSON.stringify({ at: ahead }))
    fs.utimesSync(lock, ahead / 1000, ahead / 1000)
    const realNow = make(fs, { now: () => Date.now() })
    expect((await callOn(realNow, 'POST', { action: 'backup' })).body.ok).toBe(true)
  })
  it('a backup that fails or comes out short changes nothing: no journal, no lock, 503', async () => {
    const broken = make({ ...fs, cpSync: (a, b, o) => { fs.cpSync(a, b, o); if (a.endsWith('chats')) fs.rmSync(path.join(b, 'a.json')) } })
    const r = await callOn(broken, 'POST', { action: 'backup' })
    expect(r.status).toBe(503)
    expect(r.body.code).toBe('backupMismatch')
    expect(inModes(DECK_MIGRATION_JOURNAL)).toBe(false)
    expect(inModes(DECK_MIGRATION_LOCK)).toBe(false)
    const ro = make({ ...fs, cpSync: () => { const e = new Error('read-only'); e.code = 'EROFS'; throw e } })
    expect((await callOn(ro, 'POST', { action: 'backup' })).body.code).toBe('backupFailed')
    expect(fs.existsSync(path.join(DATA, 'modes', 'Gliders', 'config.json'))).toBe(true)
  })
  it('done names the backup, drops journal and lock; a backup after done is refused', async () => {
    const dir = (await call('POST', { action: 'backup' })).body.dir
    await call('POST', { action: 'done', report: [] })
    expect(JSON.parse(fs.readFileSync(path.join(DATA, 'modes', DECK_MIGRATION_MARKER), 'utf8')).backup).toBe(dir)
    expect(inModes(DECK_MIGRATION_JOURNAL) || inModes(DECK_MIGRATION_LOCK)).toBe(false)
    expect((await call('POST', { action: 'backup' })).body.code).toBe('done')
    expect((await call('GET')).body).toMatchObject({ done: true, pending: false, backup: dir, restored: false })
  })
  it('restore (the in-app Undo) puts modes/ back, parks the moved one, keeps the marker as restored', async () => {
    const before = fs.readFileSync(path.join(DATA, 'modes', 'Gliders', 'config.json'), 'utf8')
    await call('POST', { action: 'backup' })
    fs.rmSync(path.join(DATA, 'modes', 'Gliders'), { recursive: true })
    await call('POST', { action: 'done', report: [] })
    const r = await call('POST', { action: 'restore' })
    expect(r.body.ok).toBe(true)
    expect(fs.readFileSync(path.join(DATA, 'modes', 'Gliders', 'config.json'), 'utf8')).toBe(before)
    expect(fs.existsSync(path.join(DATA, r.body.parked, 'modes', DECK_MIGRATION_MARKER))).toBe(true)
    expect((await call('GET')).body).toMatchObject({ done: true, restored: true })
    expect((await call('POST', { action: 'backup' })).body.code).toBe('done')
  })
  it('restore before any move is refused', async () => {
    expect((await call('POST', { action: 'restore' })).body.code).toBe('notDone')
  })
  it('an unknown action is refused', async () => {
    expect((await call('POST', { action: 'wipe' })).status).toBe(400)
  })
})
