import { describe, it, expect } from 'vitest'
import { parseSmokeArgs, classifyEvent, screenResult, smokeVerdict, formatResults, fakeAnki, FAKE_DECK } from './smokePlan.mjs'

describe('smoke arguments', () => {
  it('takes a port, never 3000 (the owner\'s own app)', () => {
    expect(parseSmokeArgs(['--port', '3105'])).toMatchObject({ port: 3105, errors: [] })
    expect(parseSmokeArgs(['--port', '3000']).errors[0]).toMatch(/owner/)
    expect(parseSmokeArgs(['--port', 'x']).errors).toHaveLength(1)
    expect(parseSmokeArgs([]).port).toBe(null) // a free port is picked
    expect(parseSmokeArgs(['--tree', 'C:\\copy', '--keep', '--shots', 'out'])).toMatchObject({ tree: 'C:\\copy', keep: true, shots: 'out', errors: [] })
    expect(parseSmokeArgs(['--tree']).errors.length).toBeGreaterThan(0)
    expect(parseSmokeArgs(['--nope']).errors).toHaveLength(1)
  })
})

describe('what fails a screen', () => {
  it('every console error, warnings do not', () => {
    expect(classifyEvent({ kind: 'console', type: 'error', text: 'boom' })).toBe('console error: boom')
    expect(classifyEvent({ kind: 'console', type: 'warning', text: 'meh' })).toBe(null)
    expect(classifyEvent({ kind: 'console', type: 'log', text: 'hi' })).toBe(null)
  })
  it('page errors, and failed module imports named as such', () => {
    expect(classifyEvent({ kind: 'pageerror', text: 'x is undefined' })).toBe('page error: x is undefined')
    expect(classifyEvent({ kind: 'pageerror', text: 'Failed to fetch dynamically imported module: /_app/X.js' })).toMatch(/^module import failed/)
    expect(classifyEvent({ kind: 'pageerror', text: "The requested module './a.js' does not provide an export named 'default'" })).toMatch(/^module import failed/)
    expect(classifyEvent({ kind: 'console', type: 'error', text: 'TypeError: Failed to fetch dynamically imported module' })).toMatch(/^module import failed/)
  })
  it('failed requests (a missing chunk is a module import), except the favicon probe and aborted navigations', () => {
    expect(classifyEvent({ kind: 'response', status: 404, url: 'http://localhost:1/_app/Legends-abc.js' })).toMatch(/^module import failed: 404/)
    expect(classifyEvent({ kind: 'response', status: 503, url: 'http://localhost:1/api/config' })).toMatch(/^request failed: 503/)
    expect(classifyEvent({ kind: 'response', status: 200, url: 'http://localhost:1/' })).toBe(null)
    expect(classifyEvent({ kind: 'response', status: 404, url: 'http://localhost:1/favicon.ico' })).toBe(null)
    expect(classifyEvent({ kind: 'requestfailed', url: 'http://localhost:1/_app/a.js', text: 'net::ERR_CONNECTION_RESET' })).toMatch(/^module import failed/)
    expect(classifyEvent({ kind: 'requestfailed', url: 'http://localhost:1/api/x', text: 'net::ERR_ABORTED' })).toBe(null)
  })
  it('the crash screen and an empty page', () => {
    expect(classifyEvent({ kind: 'crash', text: 'Something went wrong' })).toMatch(/^crash screen shown/)
    expect(classifyEvent({ kind: 'blank', text: '0 characters' })).toMatch(/^nothing rendered/)
    expect(classifyEvent(null)).toBe(null)
  })
})

describe('the verdict', () => {
  it('PASS only when every screen passed, and at least one ran', () => {
    const ok = screenResult('Study', [])
    const bad = screenResult('Legends', ['console error: a', 'console error: a', null])
    expect(bad).toEqual({ name: 'Legends', ok: false, failures: ['console error: a'] })
    expect(smokeVerdict([ok])).toEqual({ ok: true, failed: [] })
    expect(smokeVerdict([ok, bad])).toEqual({ ok: false, failed: ['Legends'] })
    expect(smokeVerdict([]).ok).toBe(false)
    const text = formatResults([ok, bad])
    expect(text).toMatch(/^PASS {2}Study$/m)
    expect(text).toMatch(/^FAIL {2}Legends$/m)
    expect(text).toMatch(/SMOKE FAIL \(Legends\)$/)
  })
})

describe('the Anki stand-in', () => {
  it('answers like an empty AnkiConnect collection', () => {
    expect(fakeAnki('version')).toBe(6)
    expect(fakeAnki('deckNames')).toEqual([FAKE_DECK])
    expect(fakeAnki('findCards', { query: 'deck:x' })).toEqual([])
    expect(fakeAnki('multi', { actions: [{ action: 'version' }, { action: 'deckNames' }] })).toEqual([{ result: 6, error: null }, { result: [FAKE_DECK], error: null }])
    expect(fakeAnki('somethingNew')).toBe(null)
  })
})
