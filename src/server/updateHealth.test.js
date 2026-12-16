import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { EventEmitter } from 'events'
import { createUpdateHealthRoute, noteExit } from './updateHealth.js'

const OLD = 'a'.repeat(40)
const NEW = 'b'.repeat(40)
let dir
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-uhealth-')) })
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }) })

const record = (over = {}) => fs.writeFileSync(path.join(dir, '.update-previous'), JSON.stringify({ v: 1, state: 'probation', old: OLD, new: NEW, at: 'x', ...over }))
const health = () => { try { return JSON.parse(fs.readFileSync(path.join(dir, '.update-health.json'), 'utf8')) } catch { return null } }

function call(route, method, body) {
  return new Promise((resolve) => {
    const req = new EventEmitter()
    req.method = method
    req.url = '/'
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v }, end(b) { resolve({ status: this.statusCode, body: b ? JSON.parse(b) : null }) } }
    route(req, res)
    if (body !== undefined) req.emit('data', typeof body === 'string' ? body : JSON.stringify(body))
    req.emit('end')
  })
}

describe('/api/update-health', () => {
  it('ignores posts with no record (204, nothing written)', async () => {
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: NEW })
    expect((await call(route, 'POST', { kind: 'ok' })).status).toBe(204)
    expect(health()).toBe(null)
  })
  it('records ok, load and early crashes with the server start sha', async () => {
    record()
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: NEW })
    await call(route, 'POST', { kind: 'load' })
    await call(route, 'POST', { kind: 'crash', loadedAgoMs: 500 })
    await call(route, 'POST', { kind: 'ok' })
    expect(health().entries.map((e) => [e.kind, e.startSha])).toEqual([['load', NEW], ['crash', NEW], ['ok', NEW]])
  })
  it('a late plain crash is ignored, a chunk crash is kept', async () => {
    record()
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: NEW })
    await call(route, 'POST', { kind: 'crash', loadedAgoMs: 70000 })
    await call(route, 'POST', { kind: 'crash', loadedAgoMs: 900000, chunk: 'legends/LegendsScreen' })
    expect(health().entries).toHaveLength(1)
    expect(health().entries[0].chunk).toBe('legends/LegendsScreen')
  })
  it('keeps a page\'s "once" mark (a failure it could not retry: weighted once by the guard)', async () => {
    record()
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: NEW })
    await call(route, 'POST', { kind: 'crash', loadedAgoMs: 15000, chunk: 'boot', once: true })
    await call(route, 'POST', { kind: 'crash', loadedAgoMs: 15000, chunk: 'boot', once: 'yes' })
    expect(health().entries.map((e) => e.once)).toEqual([true, undefined])
  })
  it('GET says probation and the server start sha', async () => {
    record()
    const r = await call(createUpdateHealthRoute({ appRoot: dir, startSha: NEW }), 'GET')
    expect(r.body).toMatchObject({ probation: true, startSha: NEW, rolledBack: null, clearSession: false })
  })
  it('after a rollback GET asks to clear the session and show the line; seen deletes the record, the pin stays', async () => {
    record({ state: 'rolledBack', clearSession: true, rolledBackAt: '2026-12-16T10:00:00Z' })
    fs.writeFileSync(path.join(dir, '.update-skip'), JSON.stringify({ sha: NEW }))
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: OLD })
    const r = await call(route, 'GET')
    expect(r.body).toMatchObject({ probation: false, clearSession: true, rolledBack: { old: OLD, new: NEW } })
    await call(route, 'POST', { kind: 'seen' })
    expect(fs.existsSync(path.join(dir, '.update-previous'))).toBe(false)
    expect(fs.existsSync(path.join(dir, '.update-skip'))).toBe(true)
  })
  it('the manual state is reported for the one-time notice', async () => {
    record({ state: 'manual', reason: 'x' })
    const r = await call(createUpdateHealthRoute({ appRoot: dir, startSha: NEW }), 'GET')
    expect(r.body.manual).toBe(true)
  })
  it('tryAgain removes the pin', async () => {
    fs.writeFileSync(path.join(dir, '.update-skip'), JSON.stringify({ sha: NEW }))
    await call(createUpdateHealthRoute({ appRoot: dir, startSha: OLD }), 'POST', { kind: 'tryAgain' })
    expect(fs.existsSync(path.join(dir, '.update-skip'))).toBe(false)
  })
  it('refuses unknown kinds, junk bodies and other methods', async () => {
    record()
    const route = createUpdateHealthRoute({ appRoot: dir, startSha: NEW })
    expect((await call(route, 'POST', { kind: 'nope' })).status).toBe(400)
    expect((await call(route, 'POST', 'not json')).status).toBe(400)
    expect((await call(route, 'DELETE')).status).toBe(405)
    expect((await call(route, 'POST', 'x'.repeat(70000))).status).toBe(413)
  })
  it('noteExit records an intentional exit only while on probation', () => {
    noteExit(dir, NEW, 'the last page closed')
    expect(health()).toBe(null)
    record()
    noteExit(dir, NEW, 'the last page closed')
    expect(health().entries[0]).toMatchObject({ kind: 'exit', reason: 'the last page closed', startSha: NEW })
  })
})
