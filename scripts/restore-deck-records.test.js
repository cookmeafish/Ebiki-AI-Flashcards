// The full cycle on an invented data folder: the move's backup (the real route), the move itself (the real planner,
// applied as the server would: removed record folders gone, a new deck written, the marker), the restore, and the
// next start (the route says "not moved yet" and the planner plans the same move again).
import { describe, it, expect, beforeEach, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { Readable } from 'stream'
import { createDeckMigrationRoute, DECK_MIGRATION_MARKER } from '../src/server/deckMigrationRoute.js'
import { planDeckMigration } from '../src/utils/deckMigration.js'
import { restoreDeckRecords, resolveDataDir, listBackups, MARKER } from './restore-deck-records.mjs'

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-deckrestore-'))
const APP = path.join(ROOT, 'app'), DATA = path.join(ROOT, 'data')
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }))
const route = createDeckMigrationRoute({
  dataPath: (...s) => path.join(DATA, ...s), appRoot: APP, isOffline: () => false,
  readUtf8: (f) => fs.readFileSync(f, 'utf8'), writeFileAtomic: (f, s) => fs.writeFileSync(f, s), fs, path,
})
const call = (method, body) => new Promise((resolve) => {
  const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method
  const res = { statusCode: 200, setHeader() {}, end: (s) => resolve({ status: res.statusCode, body: JSON.parse(s) }) }
  route(req, res)
})
const put = (rel, obj) => { const f = path.join(DATA, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof obj === 'string' ? obj : JSON.stringify(obj)) }
const tree = (dir) => {
  const out = {}
  const walk = (d, rel) => { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p, path.join(rel, n)); else out[path.join(rel, n)] = fs.readFileSync(p, 'utf8') } }
  if (fs.existsSync(dir)) walk(dir, '')
  return out
}
const readModes = () => fs.readdirSync(path.join(DATA, 'modes')).filter((n) => !n.startsWith('.') && !n.startsWith('_'))
  .map((n) => JSON.parse(fs.readFileSync(path.join(DATA, 'modes', n, 'config.json'), 'utf8')))

// Invented: three records share the deck "Sky"; "Kites" has chats, "Gliders" has a map, "Balloons" has nothing.
beforeEach(() => {
  fs.rmSync(APP, { recursive: true, force: true }); fs.rmSync(DATA, { recursive: true, force: true }); fs.mkdirSync(APP, { recursive: true })
  put('modes/Kites/config.json', { id: 3, name: 'Kites', type: 'general', ankiDeck: 'Sky' })
  put('modes/Gliders/config.json', { id: 7, name: 'Gliders', type: 'general', ankiDeck: 'Sky' })
  put('modes/Balloons/config.json', { id: 9, name: 'Balloons', type: 'general', ankiDeck: 'Sky' })
  put('modes/_meta.json', { activeModeId: 3 })
  put('chats/c1.json', { mode: 'Kites', messages: [{ role: 'user', content: 'hi' }] })
  put('features/legends/map-7.json', { v: 1 })
})

async function migrate() {
  const got = (await call('GET')).body
  expect(got.done).toBe(false)
  const records = readModes()
  const plan = planDeckMigration(records, { meta: {}, usage: got.usage, ankiDecks: ['Sky'] })
  expect(plan.remove.length + plan.links.length + plan.unlink.length).toBeGreaterThan(0)
  expect((await call('POST', { action: 'backup' })).body.ok).toBe(true)
  for (const id of plan.remove) { const m = records.find((r) => String(r.id) === String(id)); fs.rmSync(path.join(DATA, 'modes', m.name), { recursive: true }) }
  for (const n of plan.links) { const m = records.find((r) => String(r.id) === String(n.recordId)); put(`modes/${m.name}/config.json`, { ...m, ankiDeck: n.deck }) }
  for (const id of plan.unlink) { const m = records.find((r) => String(r.id) === String(id)); put(`modes/${m.name}/config.json`, { ...m, ankiDeck: '' }) }
  expect((await call('POST', { action: 'done', report: plan.report })).body.ok).toBe(true)
  return plan
}

describe('restore-deck-records: migrate, restore, re-open', () => {
  it('puts modes/ back byte for byte, parks what was there, and the next start plans the same move again', async () => {
    const before = tree(path.join(DATA, 'modes'))
    const plan = await migrate()
    expect(tree(path.join(DATA, 'modes'))).not.toEqual(before)
    put('chats/c2.json', { mode: 'Kites', messages: [] }) // a chat written after the move stays
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA, now: new Date('2026-12-14T10:00:00Z') })
    expect(r.ok).toBe(true)
    expect(r.restored).toEqual(['modes'])
    expect(tree(path.join(DATA, 'modes'))).toEqual(before)
    expect(fs.existsSync(path.join(DATA, 'chats', 'c2.json'))).toBe(true)
    // nothing deleted: the moved records and the marker sit in the parked folder
    expect(fs.existsSync(path.join(r.parkDir, 'modes', DECK_MIGRATION_MARKER))).toBe(true)
    // re-open: not moved yet, and the same plan comes out
    const again = (await call('GET')).body
    expect(again.done).toBe(false)
    const plan2 = planDeckMigration(readModes(), { meta: {}, usage: again.usage, ankiDecks: ['Sky'] })
    expect(plan2.remove).toEqual(plan.remove)
    expect(plan2.links).toEqual(plan.links)
    expect(plan2.unlink).toEqual(plan.unlink)
  })

  it('--no-rerun keeps the marker, so the new version does not move the decks again', async () => {
    await migrate()
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA, noRerun: true })
    expect(r.ok).toBe(true)
    expect((await call('GET')).body.done).toBe(true)
    expect(readModes().map((m) => m.name).sort()).toEqual(['Balloons', 'Gliders', 'Kites'])
  })

  it('--all also puts chats/ and features/ back (a later chat moves to the parked folder, never lost)', async () => {
    await migrate()
    put('chats/c2.json', { mode: 'Kites', messages: [] })
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA, all: true })
    expect(r.restored).toEqual(['modes', 'chats', 'features'])
    expect(fs.existsSync(path.join(DATA, 'chats', 'c2.json'))).toBe(false)
    expect(fs.existsSync(path.join(r.parkDir, 'chats', 'c2.json'))).toBe(true)
  })

  it('--dry-run changes nothing; no backup is an error; several backups are never guessed between', async () => {
    await migrate()
    const now = tree(DATA)
    expect(restoreDeckRecords({ appRoot: APP, dataDir: DATA, dryRun: true }).ok).toBe(true)
    expect(tree(DATA)).toEqual(now)
    const older = 'local-data-backup-deck-records-2000-01-01T00-00-00-000Z'
    fs.mkdirSync(path.join(APP, older, 'modes'), { recursive: true })
    // the move's marker names its backup: that one is used, whatever else lies around
    const named = listBackups(APP, DATA).find((n) => n !== older)
    expect(restoreDeckRecords({ appRoot: APP, dataDir: DATA, dryRun: true }).backup).toBe(path.join(DATA, named))
    // no marker naming one (an older move, a hand-copied folder): several = refuse
    fs.rmSync(path.join(DATA, 'modes', MARKER))
    const unnamed = tree(DATA)
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA })
    expect(r.ok).toBe(false)
    expect(r.backups[0]).toBe(older)
    expect(tree(DATA)).toEqual(unnamed)
    expect(restoreDeckRecords({ appRoot: APP, dataDir: DATA, backup: named }).ok).toBe(true)
    const empty = fs.mkdtempSync(path.join(ROOT, 'none-'))
    const emptyData = fs.mkdtempSync(path.join(ROOT, 'nodata-'))
    expect(restoreDeckRecords({ appRoot: empty, dataDir: emptyData }).ok).toBe(false)
  })

  it('a folder that cannot be moved aside (held open) cancels the restore and puts back what moved', async () => {
    await migrate()
    const now = tree(DATA)
    const rename = (a, b) => { if (path.basename(a) === 'chats') { const e = new Error('busy'); e.code = 'EBUSY'; throw e } fs.renameSync(a, b) }
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA, all: true, rename })
    expect(r.ok).toBe(false)
    expect(r.error).toMatch(/EBUSY/)
    expect(tree(DATA)).toEqual(now)
  })

  it('a restore that fails while putting the copy in place changes nothing (parked folders come back, no half folder)', async () => {
    await migrate()
    const now = tree(DATA)
    const rename = (a, b) => { if (path.basename(a).startsWith('chats.restoring-')) { const e = new Error('full'); e.code = 'ENOSPC'; throw e } fs.renameSync(a, b) }
    const r = restoreDeckRecords({ appRoot: APP, dataDir: DATA, all: true, rename })
    expect(r.ok).toBe(false)
    expect(r.error).toMatch(/ENOSPC/)
    expect(tree(DATA)).toEqual(now)
  })

  it('finds the data folder the way the server does', () => {
    expect(resolveDataDir(APP, {})).toBe(APP)
    fs.writeFileSync(path.join(APP, 'datadir.json'), '﻿' + JSON.stringify({ dataDir: DATA }))
    expect(resolveDataDir(APP, {})).toBe(path.resolve(DATA))
    expect(resolveDataDir(APP, { EBIKI_DATA_DIR: ROOT })).toBe(path.resolve(ROOT))
    expect(MARKER).toBe(DECK_MIGRATION_MARKER)
  })
})
