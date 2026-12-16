import { describe, it, expect } from 'vitest'
import {
  ROLLBACK, FATAL_MARKERS, readOverrides, settings, shapeRecord, countsAsEvidence, lastStartPart, classifyStart,
  probationVerdict, rollbackAllowed, offerUpdate, launcherVerdict, parseConversions, changedMarkers, unreadableMarkers,
} from './updateRollback.mjs'

const OLD = 'a'.repeat(40)
const NEW = 'b'.repeat(40)
const rec = (over = {}) => shapeRecord({ v: 1, state: 'probation', old: OLD, new: NEW, at: '2026-12-16T10:00:00Z', via: 'launcher', starts: [], ...over })
const facts = { head: NEW, branch: 'master' }
const start = (kind, sha = NEW) => ({ sha, kind, at: '2026-12-16T10:01:00Z' })
const health = (entries = []) => ({ entries })

describe('constants and overrides', () => {
  it('has the agreed thresholds', () => {
    expect(ROLLBACK.earlyCrashMs).toBe(60000)
    expect(ROLLBACK.okAfterMs).toBe(60000)
    // A launch with no server at the new version: quiet past 20 min (longer than the 15-min Anki update or install),
    // gone past 2 min, or anything past an hour.
    expect(ROLLBACK.launcherQuietMs).toBe(1200000)
    expect(ROLLBACK.launcherGoneMs).toBe(120000)
    expect(ROLLBACK.launcherCapMs).toBe(3600000)
    expect(ROLLBACK.launcherQuietMs).toBeGreaterThan(ROLLBACK.installCapMs)
    expect(ROLLBACK.failuresInARow).toBe(2)
    expect(ROLLBACK.cleanStarts).toBe(3)
    expect(ROLLBACK.installCapMs).toBe(900000)
    expect(ROLLBACK.watchMaxMs).toBe(2700000)
    expect(ROLLBACK.resetRetriesMs).toEqual([2000, 5000, 15000])
    expect(FATAL_MARKERS).toContain('[ebiki-fatal]')
  })
  it('ignores env overrides unless EBIKI_ROLLBACK_TEST=1', () => {
    expect(readOverrides({ EBIKI_ROLLBACK_OK_AFTER_MS: '5' })).toEqual({})
    expect(readOverrides({ EBIKI_ROLLBACK_TEST: '1', EBIKI_ROLLBACK_OK_AFTER_MS: '5', EBIKI_ROLLBACK_LAUNCHER_QUIET_MS: 'x' })).toEqual({ okAfterMs: 5 })
    expect(settings({ EBIKI_ROLLBACK_TEST: '1', EBIKI_ROLLBACK_WATCH_MAX_MS: '9' }).watchMaxMs).toBe(9)
  })
})

describe('shapeRecord', () => {
  it('rejects junk and keeps a valid record', () => {
    expect(shapeRecord(null)).toBe(null)
    expect(shapeRecord({ v: 1, state: 'probation' })).toBe(null) // no old sha
    const r = rec()
    expect(r.old).toBe(OLD)
    expect(r.starts).toEqual([])
  })
})

describe('evidence comes only from a server started at the new sha', () => {
  it('countsAsEvidence', () => {
    expect(countsAsEvidence({ startSha: NEW }, rec())).toBe(true)
    expect(countsAsEvidence({ startSha: OLD }, rec())).toBe(false)
    expect(countsAsEvidence({}, rec())).toBe(false)
  })
  it('an old server crash entry never counts', () => {
    const v = probationVerdict(rec(), health([{ kind: 'crash', chunk: 'x', startSha: OLD }, { kind: 'crash', chunk: 'x', startSha: OLD }]), facts)
    expect(v.action).toBe('wait')
  })
})

describe('lastStartPart', () => {
  it('reads only the last start', () => {
    const log = `[ebiki-start] ${OLD} 2026-12-16T09:00:00Z\n[ebiki-fatal] boom\n[ebiki-exit] 1\n[ebiki-start] ${NEW} 2026-12-16T10:00:00Z\nVITE ready\n`
    const p = lastStartPart(log)
    expect(p.sha).toBe(NEW)
    expect(p.exitCode).toBe(null)
    expect(p.text).not.toContain('boom')
  })
  it('reads the exit code', () => {
    expect(lastStartPart(`[ebiki-start] ${NEW} x\n[ebiki-exit] 1\n`).exitCode).toBe(1)
    expect(lastStartPart('nothing here').sha).toBe(null)
  })
})

describe('classifyStart: a fatal marker AND a non-zero exit, never just a stack', () => {
  const part = (body, exit) => lastStartPart(`[ebiki-start] ${NEW} x\n${body}\n${exit == null ? '' : `[ebiki-exit] ${exit}\n`}`)
  it('running while there is no exit line and the port answers', () => {
    expect(classifyStart({ part: part('ready', null), listened: true, answering: true }).kind).toBe('running')
  })
  it('exit 0 (SIGTERM, SIGINT) is inconclusive', () => {
    expect(classifyStart({ part: part('[ebiki-fatal] x', 0), listened: true }).kind).toBe('inconclusive')
  })
  it('a kept-running rejection then a non-zero exit with no fatal marker is inconclusive (a killed node)', () => {
    const p = part('[Server] unhandled rejection (kept running): Error: nope\n    at foo (bar.js:1:1)', 137)
    expect(classifyStart({ part: p, listened: true }).kind).toBe('inconclusive')
  })
  it('[ebiki-fatal] + exit 1 after listening = crashAfterListen', () => {
    expect(classifyStart({ part: part('[ebiki-fatal] Error: x', 1), listened: true }).kind).toBe('crashAfterListen')
  })
  it('Vite config load failure + exit 1 = exitBeforeListen', () => {
    expect(classifyStart({ part: part('failed to load config from /x/vite.config.js\nError: boom', 1), listened: false }).kind).toBe('exitBeforeListen')
  })
  it('a fatal marker with no exit line (wrapper killed) is inconclusive once the port is gone', () => {
    expect(classifyStart({ part: part('[ebiki-fatal] x', null), listened: true, answering: false }).kind).toBe('inconclusive')
  })
  it('EADDRINUSE is inconclusive', () => {
    expect(classifyStart({ part: part('[ebiki-fatal] Error: listen EADDRINUSE: address already in use', 1), listened: false }).kind).toBe('inconclusive')
    expect(classifyStart({ part: part('error when starting dev server:\nError: Port 3000 is in use', 1), listened: false }).kind).toBe('inconclusive')
  })
  it('an intentional exit is inconclusive', () => {
    expect(classifyStart({ part: part('[ebiki-fatal] x', 1), listened: true, intentional: 'auto exit' }).kind).toBe('inconclusive')
  })
  it('machine trouble is never the release: a full disk, no file handles, no permission, the data share gone', () => {
    for (const e of ['ENOSPC: no space left on device', 'EMFILE: too many open files', 'ENFILE: file table overflow', 'EACCES: permission denied, open', 'EPERM: operation not permitted']) {
      const c = classifyStart({ part: part(`[ebiki-fatal] Error: ${e}`, 1), listened: true })
      expect(c.kind).toBe('inconclusive')
      expect(c.reason).toMatch(/this computer/)
    }
    const share = (msg) => classifyStart({ part: part(`[ebiki-fatal] Error: ${msg}`, 1), listened: true, dataDir: '/mnt/share/ebiki' })
    expect(share("ENOENT: no such file or directory, open '/mnt/share/ebiki/config.json'").kind).toBe('inconclusive')
    expect(share("EIO: i/o error, read '/mnt/share/ebiki/x'").kind).toBe('inconclusive')
    expect(share("ETIMEDOUT: connection timed out, stat '/mnt/share/ebiki'").kind).toBe('inconclusive')
    // ENOENT inside the app's own code is a broken release
    expect(share("ENOENT: no such file or directory, open '/app/src/x.json'").kind).toBe('crashAfterListen')
  })
  it('a pending dependency install makes a failure inconclusive (install)', () => {
    const c = classifyStart({ part: part('failed to load config from x', 1), listened: false, installPending: true })
    expect(c).toEqual({ kind: 'inconclusive', reason: 'install' })
  })
})

describe('probationVerdict', () => {
  it('one counted server failure = retry, two in a row = rollback', () => {
    expect(probationVerdict(rec({ starts: [start('exitBeforeListen')] }), health(), facts).action).toBe('retry')
    expect(probationVerdict(rec({ starts: [start('exitBeforeListen'), start('crashAfterListen')] }), health(), facts).action).toBe('rollback')
  })
  it('an inconclusive start between two failures resets the count', () => {
    const v = probationVerdict(rec({ starts: [start('exitBeforeListen'), start('inconclusive'), start('exitBeforeListen')] }), health(), facts)
    expect(v.action).toBe('retry')
  })
  it('two inconclusive starts (two reboots) never roll back', () => {
    expect(probationVerdict(rec({ starts: [start('inconclusive'), start('inconclusive')] }), health(), facts).action).toBe('wait')
  })
  it('an install failure asks for a retry, never a rollback', () => {
    const v = probationVerdict(rec({ starts: [start('inconclusive')].map((s) => ({ ...s, reason: 'install' })) }), health(), facts)
    expect(v.action).toBe('retry')
  })
  it('starts at another sha are ignored', () => {
    expect(probationVerdict(rec({ starts: [start('exitBeforeListen', OLD), start('exitBeforeListen', OLD)] }), health(), facts).action).toBe('wait')
  })
  it('a launcher failure counts ONCE: one = retry, two in a row = rollback', () => {
    expect(probationVerdict(rec({ starts: [start('launcherFailed')] }), health(), facts).action).toBe('retry')
    expect(probationVerdict(rec({ starts: [start('launcherFailed'), start('launcherFailed')] }), health(), facts).action).toBe('rollback')
  })
  it('a busy port (our own retry racing another starter) neither counts nor resets the run', () => {
    const busy = { ...start('inconclusive'), reason: 'the port was in use' }
    expect(probationVerdict(rec({ starts: [start('exitBeforeListen'), busy, start('exitBeforeListen')] }), health(), facts).action).toBe('rollback')
    expect(probationVerdict(rec({ starts: [busy, busy] }), health(), facts).action).toBe('wait')
  })
  it('a chunk crash the page could not retry (no storage) counts once', () => {
    const once = { kind: 'crash', loadedAgoMs: 9e5, chunk: 'boot', once: true, startSha: NEW }
    expect(probationVerdict(rec(), health([once]), facts).action).toBe('wait')
    expect(probationVerdict(rec(), health([once, once]), facts).action).toBe('rollback')
  })
  it('two early page crashes = rollback; a late plain crash does not count; a chunk crash always counts', () => {
    const early = { kind: 'crash', loadedAgoMs: 1000, startSha: NEW }
    expect(probationVerdict(rec(), health([early, early]), facts).action).toBe('rollback')
    expect(probationVerdict(rec(), health([early, { kind: 'crash', loadedAgoMs: 61000, startSha: NEW }]), facts).action).toBe('wait')
    expect(probationVerdict(rec(), health([early, { kind: 'crash', loadedAgoMs: 900000, chunk: 'legends', startSha: NEW }]), facts).action).toBe('rollback')
  })
  it('one chunk crash is enough: the page posts it only after the chunk failed, reloaded and failed again', () => {
    expect(probationVerdict(rec(), health([{ kind: 'crash', loadedAgoMs: 900000, chunk: 'legends', startSha: NEW }]), facts).action).toBe('rollback')
  })
  it('ok = healthy, even after one crash', () => {
    expect(probationVerdict(rec(), health([{ kind: 'crash', loadedAgoMs: 10, startSha: NEW }, { kind: 'ok', startSha: NEW }]), facts).action).toBe('healthy')
  })
  it('3 clean starts = healthy', () => {
    expect(probationVerdict(rec({ starts: [start('clean'), start('clean'), start('clean')] }), health(), facts).action).toBe('healthy')
    expect(probationVerdict(rec({ starts: [start('clean'), start('clean')] }), health(), facts).action).toBe('wait')
  })
  it('no events at all = wait (a browser that never opened)', () => {
    expect(probationVerdict(rec(), health(), facts).action).toBe('wait')
  })
  it('HEAD moved or another branch = abandon; a record with no new sha = abandon', () => {
    expect(probationVerdict(rec(), health(), { head: 'c'.repeat(40), branch: 'master' }).action).toBe('abandon')
    expect(probationVerdict(rec(), health(), { head: NEW, branch: 'dev' }).action).toBe('abandon')
    expect(probationVerdict(rec({ new: '' }), health(), facts).action).toBe('abandon')
  })
})

describe('rollbackAllowed', () => {
  const ok = { cdup: '', branch: 'master', head: NEW, dirtyFiles: [], oldExists: true, changedMarkers: [], conversions: [] }
  it('allows the plain case and a lone package-lock.json change', () => {
    expect(rollbackAllowed(ok, rec()).ok).toBe(true)
    expect(rollbackAllowed({ ...ok, dirtyFiles: ['package-lock.json'] }, rec()).ok).toBe(true)
  })
  it('refuses each failing fact with its reason', () => {
    expect(rollbackAllowed({ ...ok, cdup: '../' }, rec()).reason).toMatch(/own checkout/)
    expect(rollbackAllowed({ ...ok, branch: 'x' }, rec()).reason).toMatch(/branch/)
    expect(rollbackAllowed({ ...ok, head: OLD }, rec()).reason).toMatch(/HEAD/)
    expect(rollbackAllowed({ ...ok, dirtyFiles: ['src/App.jsx', 'package-lock.json'] }, rec()).reason).toMatch(/tracked/)
    expect(rollbackAllowed({ ...ok, oldExists: false }, rec()).reason).toMatch(/old version/)
  })
  it('refuses over converted data unless the older build reads it', () => {
    const conversions = [{ id: 'deck-records', olderBuild: 'refuses' }, { id: 'tags', olderBuild: 'reads' }]
    expect(rollbackAllowed({ ...ok, conversions, changedMarkers: ['deck-records'] }, rec()).reason).toMatch(/deck-records/)
    expect(rollbackAllowed({ ...ok, conversions, changedMarkers: ['tags'] }, rec()).ok).toBe(true)
    expect(rollbackAllowed({ ...ok, conversions: [], changedMarkers: ['unknown'] }, rec()).ok).toBe(false)
  })
  it('fails CLOSED: an unreadable data folder or conversion list refuses, even for a conversion older builds read', () => {
    const conversions = [{ id: 'tags', olderBuild: 'reads' }]
    expect(rollbackAllowed({ ...ok, conversions, unreadableMarkers: ['tags'] }, rec()).reason).toMatch(/could not read/)
    expect(rollbackAllowed({ ...ok, conversions: null }, rec()).reason).toMatch(/conversion list/)
  })
  it('refuses on a nearly full disk and when the deleted files could not be listed', () => {
    expect(rollbackAllowed({ ...ok, freeBytes: 100e6 }, rec(), { minFreeBytes: 500e6 }).reason).toMatch(/disk/)
    expect(rollbackAllowed({ ...ok, freeBytes: 900e6 }, rec(), { minFreeBytes: 500e6 }).ok).toBe(true)
    expect(rollbackAllowed({ ...ok, deletedListed: false }, rec()).reason).toMatch(/deleted/)
  })
  it('a shared data folder that is not there (a disconnected share or drive letter) refuses', () => {
    expect(rollbackAllowed({ ...ok, dataFolderPresent: false }, rec()).reason).toMatch(/data folder is not reachable/)
    expect(rollbackAllowed({ ...ok, dataFolderPresent: true }, rec()).ok).toBe(true)
  })
})

describe('offerUpdate', () => {
  it('refuses only the pinned sha', () => {
    expect(offerUpdate(NEW, OLD, { sha: NEW }).offer).toBe(false)
    expect(offerUpdate('c'.repeat(40), OLD, { sha: NEW }).offer).toBe(true)
    expect(offerUpdate(OLD, OLD, null).offer).toBe(false)
    expect(offerUpdate('', OLD, null).offer).toBe(false)
  })
})

describe('launcherVerdict', () => {
  const cfg = { launcherQuietMs: 1200000, launcherGoneMs: 120000, launcherCapMs: 3600000 }
  const v = (o) => launcherVerdict({ newServerAt: null, lastBusyAt: null, busyNow: false, alive: null, ...o }, cfg)
  const MIN = 60000
  it('no attempt = wait; a new server = ok', () => {
    expect(v({ attemptAt: null, now: 9e9 })).toBe('wait')
    expect(v({ attemptAt: 0, newServerAt: 5, now: 9e9 })).toBe('ok')
  })
  it('a slow but busy launcher is never failed: 16 min of install, Anki update or a splash question', () => {
    expect(v({ attemptAt: 0, now: 16 * MIN, busyNow: true, alive: true, lastBusyAt: 16 * MIN })).toBe('wait')
    // 6 min silent after 16 busy ones: quiet counts from the last busy moment, not the attempt
    expect(v({ attemptAt: 0, now: 22 * MIN, lastBusyAt: 16 * MIN, alive: true })).toBe('wait')
  })
  it('5 minutes of silence is not a failure any more (it was the old rule)', () => {
    expect(v({ attemptAt: 0, now: 6 * MIN })).toBe('wait')
  })
  it('silent past the quiet limit = failed', () => {
    expect(v({ attemptAt: 0, now: 21 * MIN, alive: true })).toBe('failed')
  })
  it('a launcher that is gone fails after the short grace', () => {
    expect(v({ attemptAt: 0, now: 1 * MIN, alive: false })).toBe('wait')
    expect(v({ attemptAt: 0, now: 3 * MIN, alive: false })).toBe('failed')
    expect(v({ attemptAt: 0, now: 3 * MIN, alive: false, lastBusyAt: 2 * MIN })).toBe('wait')
  })
  it('busy forever still ends at the cap', () => {
    expect(v({ attemptAt: 0, now: 61 * MIN, busyNow: true, alive: true, lastBusyAt: 61 * MIN })).toBe('failed')
  })
})

describe('conversions', () => {
  it('parses the DATA_CONVERSIONS text without importing it', () => {
    const src = `export const DATA_CONVERSIONS = [\n  {\n    id: 'deck-records',\n    olderBuild: 'refuses',\n    marker: 'modes/.deck-records.json',\n  },\n  {\n    id: 'b',\n    marker: 'x/.b.json',\n  },\n]`
    expect(parseConversions(src)).toEqual([{ id: 'deck-records', marker: 'modes/.deck-records.json', olderBuild: 'refuses' }, { id: 'b', marker: 'x/.b.json', olderBuild: null }])
  })
  it('changedMarkers: new since arm, or a different mtime', () => {
    const conv = [{ id: 'a', marker: 'a' }, { id: 'b', marker: 'b' }, { id: 'c', marker: 'c' }, { id: 'd', marker: 'd' }]
    const before = { a: 100, b: null }
    const now = { a: 100, b: 200, c: 5000, d: null }
    expect(changedMarkers(conv, before, now, 1000)).toEqual(['b', 'c'])
  })
  it('unreadableMarkers: any marker the folder could not tell about (not ENOENT), at arm or now', () => {
    expect(unreadableMarkers({ a: 1, b: null, c: 'unreadable' })).toEqual(['c'])
    expect(unreadableMarkers({ a: 'unreadable' }, { b: 'unreadable' })).toEqual(['a', 'b'])
  })
})
