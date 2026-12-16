import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { execFileSync, spawnSync, spawn } from 'child_process'
import {
  arm, armedNew, atStart, doRollback, appPaths, readJson, writeJson, noteLastStart, status,
  commandLineInApp, WIN_INAPP_PS, winAppEnv, winKillScript, markerTimes, installBusy, watcherAlive, watch,
  gitAlive, launcherAlive, startServer, WIN_DEV_CMD, SH_DEV_CMD,
} from './update-guard.mjs'
import { shapeRecord, settings } from './updateRollback.mjs'

// A temp git repository standing in for the app folder: commit OLD, then NEW (the "update").
let root, app, data, OLD, NEW
const sh = (args) => execFileSync('git', ['-C', app, ...args], { encoding: 'utf8' }).trim()
const write = (rel, text) => { fs.mkdirSync(path.dirname(path.join(app, rel)), { recursive: true }); fs.writeFileSync(path.join(app, rel), text) }
const CONV = (olderBuild) => `export const DATA_CONVERSIONS = [\n  {\n    id: 'deck-records',\n    olderBuild: '${olderBuild}',\n    marker: 'modes/.deck-records.json',\n  },\n]\n`
const noKill = () => {}
const noInstall = () => 0
const fast = { ...settings({}), resetRetriesMs: [1, 1, 1], renameRetriesMs: [1] }
const logText = () => { try { return fs.readFileSync(path.join(app, 'logs', 'update.log'), 'utf8') } catch { return '' } }

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-guard-'))
  app = path.join(root, 'app')
  data = path.join(root, 'data')
  fs.mkdirSync(app); fs.mkdirSync(path.join(data, 'modes'), { recursive: true })
  process.env.EBIKI_DATA_DIR = data
  execFileSync('git', ['init', '-q', '-b', 'master', app])
  sh(['config', 'user.email', 't@example.invalid']); sh(['config', 'user.name', 'T'])
  write('.gitignore', 'logs/\n.update-*\n.update-guard/\n.npm-install-pending\n')
  write('keep.txt', 'old\n'); write('gone.txt', 'tracked in old\n'); write('package-lock.json', '{"v":1}\n')
  write('src/server/dataConversions.js', CONV('refuses'))
  sh(['add', '-A']); sh(['commit', '-qm', 'old']); OLD = sh(['rev-parse', 'HEAD'])
  fs.rmSync(path.join(app, 'gone.txt')); write('keep.txt', 'new\n'); write('package-lock.json', '{"v":2}\n')
  sh(['add', '-A']); sh(['commit', '-qm', 'new']); NEW = sh(['rev-parse', 'HEAD'])
  sh(['reset', '-q', '--hard', OLD])
})
afterEach(() => { delete process.env.EBIKI_DATA_DIR; fs.rmSync(root, { recursive: true, force: true }) })

const update = async () => { await arm({ app, old: OLD, via: 'launcher' }); sh(['reset', '-q', '--hard', NEW]); armedNew({ app, sha: NEW }) }
const twoCrashes = () => writeJson(appPaths(app).health, { entries: [1, 2].map((i) => ({ kind: 'crash', loadedAgoMs: 100 * i, startSha: NEW, at: new Date().toISOString() })) })

describe('arm and armedNew', () => {
  it('arm writes the record and the known-good copy BEFORE HEAD moves', async () => {
    await arm({ app, old: OLD, via: 'app' })
    const r = readJson(appPaths(app).record)
    expect(r).toMatchObject({ state: 'probation', old: OLD, new: '', via: 'app' })
    expect(r.markers).toEqual({ 'deck-records': null })
    for (const f of ['update-guard.mjs', 'updateRollback.mjs', 'deps-fingerprint.mjs']) expect(fs.existsSync(path.join(app, '.update-guard', f))).toBe(true)
    expect(sh(['rev-parse', 'HEAD'])).toBe(OLD)
  })
  it('armedNew with the same sha drops the record (the update did not move)', async () => {
    await arm({ app, old: OLD })
    armedNew({ app, sha: OLD })
    expect(fs.existsSync(appPaths(app).record)).toBe(false)
  })
})

describe('atStart', () => {
  it('a record whose HEAD moved elsewhere is abandoned', async () => {
    await update()
    write('other.txt', 'x'); sh(['add', '-A']); sh(['commit', '-qm', 'other'])
    expect(await atStart({ app, hooks: { killOurs: noKill, install: noInstall } })).toBe('ok')
    expect(fs.existsSync(appPaths(app).record)).toBe(false)
    expect(logText()).toMatch(/abandoned: HEAD moved/)
  })
  it('a record with no new sha is dropped', async () => {
    await arm({ app, old: OLD })
    expect(await atStart({ app })).toBe('ok')
    expect(fs.existsSync(appPaths(app).record)).toBe(false)
  })
  it('two early page crashes at the new sha: rolls back and asks the launcher to relaunch', async () => {
    await update(); twoCrashes()
    expect(await atStart({ app, hooks: { killOurs: noKill, install: noInstall } })).toBe('relaunch')
    expect(sh(['rev-parse', 'HEAD'])).toBe(OLD)
    expect(status(app)).toEqual({ state: 'rolledBack', skip: NEW })
  })
  it('after a rollback the splash line shows once; a second launch with no "seen" shows the manual line', async () => {
    await update(); twoCrashes()
    await atStart({ app, hooks: { killOurs: noKill, install: noInstall } })
    expect(await atStart({ app, splash: true })).toBe('show:ln_rolledBack')
    expect(await atStart({ app, splash: true })).toBe('show:ln_rollbackManual')
    expect(await atStart({ app, splash: true })).toBe('ok')
    expect(readJson(appPaths(app).skip).sha).toBe(NEW) // the pin stays
  })
})

describe('doRollback', () => {
  it('runs every step in order and never touches the data folder', async () => {
    await update()
    write('package-lock.json', '{"v":2,"rewritten":true}\n') // npm install rewrote the tracked lockfile
    write('gone.txt', 'the user put a file here\n')            // untracked now; the old release tracks this path
    fs.writeFileSync(path.join(data, 'modes', 'mine.json'), '{"keep":true}')
    const before = fs.statSync(path.join(data, 'modes', 'mine.json')).mtimeMs
    const record = shapeRecord(readJson(appPaths(app).record))
    record.reason = 'test'
    const r = await doRollback({ app, record, cfg: fast, hooks: { killOurs: noKill, install: noInstall } })
    expect(r.ok).toBe(true)
    expect(sh(['rev-parse', 'HEAD'])).toBe(OLD)
    expect(fs.readFileSync(path.join(app, 'keep.txt'), 'utf8')).toBe('old\n')
    const displaced = fs.readdirSync(path.join(app, '.update-guard', 'displaced'))
    expect(fs.readFileSync(path.join(app, '.update-guard', 'displaced', displaced[0], 'gone.txt'), 'utf8')).toBe('the user put a file here\n')
    expect(readJson(appPaths(app).skip).sha).toBe(NEW)
    expect(readJson(appPaths(app).record)).toMatchObject({ state: 'rolledBack', clearSession: true })
    expect(fs.statSync(path.join(data, 'modes', 'mine.json')).mtimeMs).toBe(before)
    const lines = logText()
    const order = ['rollback allowed', 'restored package-lock.json', 'displaced file kept: gone.txt', 'reset to', 'pinned', 'dependencies:']
    let at = -1
    for (const o of order) { const i = lines.indexOf(o); expect(i, o).toBeGreaterThan(at); at = i }
  })
  it('refuses when a refusing conversion wrote its marker during probation, and says so', async () => {
    await update()
    fs.writeFileSync(path.join(data, 'modes', '.deck-records.json'), '{}')
    const record = shapeRecord(readJson(appPaths(app).record))
    const r = await doRollback({ app, record, cfg: fast, hooks: { killOurs: noKill, install: noInstall } })
    expect(r.ok).toBe(false)
    expect(r.reason).toMatch(/deck-records/)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
    expect(readJson(appPaths(app).record).state).toBe('manual')
    expect(await atStart({ app })).toBe('show:ln_rollbackManual')
  })
  it('refuses with a tracked file edited', async () => {
    await update()
    write('keep.txt', 'edited by hand\n')
    const r = await doRollback({ app, record: shapeRecord(readJson(appPaths(app).record)), cfg: fast, hooks: { killOurs: noKill, install: noInstall } })
    expect(r.ok).toBe(false)
    expect(r.reason).toMatch(/tracked files changed: keep.txt/)
  })
  it('a reset that a lock blocks is retried, and logged incomplete when it never lands', async () => {
    await update()
    let calls = 0
    const reset = (sha) => { calls++; if (calls >= 2) execFileSync('git', ['-C', app, 'reset', '-q', '--hard', sha]) }
    const r = await doRollback({ app, record: shapeRecord(readJson(appPaths(app).record)), cfg: fast, hooks: { killOurs: noKill, install: noInstall, reset } })
    expect(r.ok).toBe(true)
    expect(calls).toBe(2)
    expect(logText()).toMatch(/reset not complete \(a file may be locked\); retrying/)

    await update()
    const never = () => {}
    const r2 = await doRollback({ app, record: shapeRecord(readJson(appPaths(app).record)), cfg: fast, hooks: { killOurs: noKill, install: noInstall, reset: never } })
    expect(r2.ok).toBe(false)
    expect(logText()).toMatch(/rollback incomplete/)
  })
})

describe('noteLastStart', () => {
  it('records the last start from logs/dev.log, a kill is inconclusive', async () => {
    await update()
    write('logs/dev.log', `[ebiki-start] ${NEW} 2026-12-16T10:00:00Z\n[Server] unhandled rejection (kept running): Error: x\n[ebiki-exit] 143\n`)
    const record = shapeRecord(readJson(appPaths(app).record))
    const { start } = noteLastStart(app, record, { listened: true })
    expect(start.kind).toBe('inconclusive')
  })
})

// ── review fixes (2026-12-16) ─────────────────────────────────────────────
const record = () => shapeRecord(readJson(appPaths(app).record))
const hooksOk = (extra = {}) => ({ killOurs: noKill, install: noInstall, gitAlive: () => false, freeBytes: () => 50e9, installBusy: () => false, ...extra })
const hasPwsh = spawnSync('pwsh', ['-NoProfile', '-Command', 'exit 0']).status === 0

describe('which processes are ours', () => {
  it('posix: the folder itself or inside it, never a sibling that shares its name as a prefix', () => {
    expect(commandLineInApp('node /x/Ebiki/node_modules/vite/bin/vite.js', '/x/Ebiki')).toBe(true)
    expect(commandLineInApp('bash /x/Ebiki/scripts/launch.sh', '/x/Ebiki')).toBe(true)
    expect(commandLineInApp('node /x/Ebiki-dev/node_modules/vite/bin/vite.js', '/x/Ebiki')).toBe(false)
    expect(commandLineInApp('', '/x/Ebiki')).toBe(false)
  })
  it.skipIf(!hasPwsh)('Windows: the app path reaches PowerShell through the environment, with $ and backslashes intact', () => {
    const appPath = 'C:\\Users\\A$b\\Ebiki'
    const cases = [
      ['"C:\\Program Files\\nodejs\\node.exe" C:\\Users\\A$b\\Ebiki\\node_modules\\vite\\bin\\vite.js', true],
      ['"C:\\Program Files\\nodejs\\node.exe" c:/users/a$b/ebiki/node_modules/vite/bin/vite.js', true],
      ['"C:\\Program Files\\nodejs\\node.exe" C:\\Users\\A$b\\Ebiki-dev\\node_modules\\vite\\bin\\vite.js', false],
      ['powershell -File "C:\\Users\\A$b\\Ebiki"', true],
    ]
    for (const [cmd, want] of cases) {
      const r = spawnSync('pwsh', ['-NoProfile', '-NonInteractive', '-Command', `${WIN_INAPP_PS}; if (InApp $env:T_CMD) { 'yes' } else { 'no' }`], { encoding: 'utf8', env: { ...process.env, ...winAppEnv(appPath), T_CMD: cmd } })
      expect(r.stdout.trim(), cmd).toBe(want ? 'yes' : 'no')
    }
    // the kill script itself never carries the path
    expect(winKillScript(3101)).not.toContain('Ebiki')
  })
})

describe('the data conversion check fails closed', () => {
  it('a marker the data folder cannot answer for is unreadable, and the rollback is refused (manual)', async () => {
    await update()
    fs.rmSync(path.join(data, 'modes'), { recursive: true })
    fs.writeFileSync(path.join(data, 'modes'), 'a file where the folder was: stat fails with ENOTDIR')
    expect(markerTimes(app, [{ id: 'deck-records', marker: 'modes/.deck-records.json' }])).toEqual({ 'deck-records': 'unreadable' })
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk() })
    expect(r.ok).toBe(false)
    expect(r.reason).toMatch(/could not read the data folder/)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
    expect(readJson(appPaths(app).record).state).toBe('manual')
  })
  it('a shared data folder that is gone (ENOENT reads as "never converted") refuses; one without modes/ is fine', async () => {
    await update()
    fs.rmSync(data, { recursive: true }) // the share is disconnected: the folder itself is missing
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk() })
    expect(r.reason).toMatch(/data folder is not reachable/)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
    expect(readJson(appPaths(app).record).state).toBe('manual')
    // the folder is there (only modes/ missing, a fresh share): the folder itself answers, so it is allowed
    fs.mkdirSync(data)
    sh(['reset', '-q', '--hard', OLD])
    await update()
    const r2 = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk() })
    expect(r2.ok).toBe(true)
  })
  it('data in the app folder itself needs no such check', async () => {
    process.env.EBIKI_DATA_DIR = app
    await update()
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk() })
    expect(r.ok).toBe(true)
  })
  it('an unreadable conversion list refuses', async () => {
    await update()
    // a read that fails (a locked file, a permission problem): nothing tells us what the data holds
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ readConversions: () => { throw Object.assign(new Error('locked'), { code: 'EBUSY' }) } }) })
    expect(r.reason).toMatch(/conversion list/)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
  })
})

describe('doRollback safety', () => {
  it('waits (postponed, nothing touched) while the launcher\'s npm install runs', async () => {
    await update()
    let killed = 0
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ installBusy: () => true, killOurs: () => { killed++ } }) })
    expect(r).toMatchObject({ ok: false, postponed: true })
    expect(killed).toBe(0)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
    expect(readJson(appPaths(app).record).state).toBe('probation')
  })
  it('installBusy: a live install pid, or a fresh plain marker; never our own failed install or a dead pid', () => {
    const p = appPaths(app).pending
    const cfg = { ...fast }
    expect(installBusy(app, cfg)).toBe(false)
    fs.writeFileSync(p, JSON.stringify({ at: new Date().toISOString(), pid: process.ppid }))
    expect(installBusy(app, cfg)).toBe(true)
    fs.writeFileSync(p, JSON.stringify({ at: new Date().toISOString(), pid: 999999999 }))
    expect(installBusy(app, cfg)).toBe(false)
    fs.writeFileSync(p, new Date().toISOString())
    expect(installBusy(app, cfg)).toBe(true)
    const old = new Date(Date.now() - 2 * fast.installCapMs)
    fs.utimesSync(p, old, old)
    expect(installBusy(app, cfg)).toBe(false)
    fs.writeFileSync(p, JSON.stringify({ at: new Date().toISOString(), by: 'guard' }))
    expect(installBusy(app, cfg)).toBe(false)
  })
  it('a nearly full disk refuses before anything is stopped', async () => {
    await update()
    let killed = 0
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ freeBytes: () => 10e6, killOurs: () => { killed++ } }) })
    expect(r.reason).toMatch(/disk is nearly full/)
    expect(killed).toBe(0)
  })
  it('the deleted files cannot be listed: refused, never reset without saving them', async () => {
    await update()
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ listDeleted: () => { throw new Error('git failed') } }) })
    expect(r.reason).toMatch(/deleted/)
    expect(sh(['rev-parse', 'HEAD'])).toBe(NEW)
  })
  it('a killed git reset leaves index.lock: removed only when no git of ours is alive', async () => {
    await update()
    const lock = path.join(app, '.git', 'index.lock')
    let n = 0
    const aged = () => { const t = new Date(Date.now() - 5 * 60000); fs.utimesSync(lock, t, t) }
    const reset = (sha) => { n++; if (n === 1) { fs.writeFileSync(lock, ''); aged(); const e = new Error('killed'); e.signal = 'SIGTERM'; throw e } execFileSync('git', ['-C', app, 'reset', '-q', '--hard', sha]) }
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ reset }) })
    expect(r.ok).toBe(true)
    expect(logText()).toMatch(/removed a stale \.git\/index\.lock/)

    await update()
    let m = 0
    fs.rmSync(lock, { force: true })
    const reset2 = () => { m++; fs.writeFileSync(lock, ''); const e = new Error('killed'); e.signal = 'SIGTERM'; throw e }
    const r2 = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ reset: reset2, gitAlive: () => true }) })
    expect(r2.ok).toBe(false)
    expect(fs.existsSync(lock)).toBe(true) // a live git still owns it
    fs.rmSync(lock, { force: true })
  })
  it('a FRESH index.lock is never removed, even with no git seen (an editor\'s git may have just started)', async () => {
    await update()
    const lock = path.join(app, '.git', 'index.lock')
    const reset = () => { fs.writeFileSync(lock, ''); const e = new Error('killed'); e.signal = 'SIGTERM'; throw e }
    const r = await doRollback({ app, record: record(), cfg: fast, hooks: hooksOk({ reset }) })
    expect(r.ok).toBe(false)
    expect(fs.existsSync(lock)).toBe(true)
    expect(logText()).not.toMatch(/removed a stale/)
    fs.rmSync(lock, { force: true })
  })
  it('the reset gets its own long timeout', async () => {
    await update()
    let seen = null
    await doRollback({ app, record: record(), cfg: { ...fast, resetTimeoutMs: 123456 }, hooks: hooksOk({ git: (args, opts) => { if (args[0] === 'reset') seen = opts?.timeout; return execFileSync('git', ['-C', app, ...args], { encoding: 'utf8' }) } }) })
    expect(seen).toBe(123456)
  })
})

// Real processes, started inside the app folder with nothing on their command line naming it (Linux: /proc cwd).
describe.runIf(process.platform === 'linux')('live processes found by their working folder', () => {
  const kids = []
  afterEach(() => { for (const k of kids.splice(0)) { try { process.kill(k.pid, 'SIGKILL') } catch { /* gone */ } } })
  const startIn = (cwd, cmd, args) => { const k = spawn(cmd, args, { cwd, stdio: 'ignore' }); kids.push(k); return k }
  const settle = () => new Promise((r) => setTimeout(r, 300))
  it('gitAlive: an editor\'s `git status` running inside the folder (no path on its command line) counts', async () => {
    expect(gitAlive(app)).toBe(false)
    startIn(app, 'bash', ['-c', 'exec -a git sleep 30']) // shows in ps as "git 30"
    await settle()
    expect(gitAlive(app)).toBe(true)
    expect(gitAlive(path.join(root, 'other'))).toBe(false)
  })
  it('launcherAlive: a launch.sh started with a relative path is found through its working folder', async () => {
    write('scripts/launch.sh', 'sleep 30\n')
    expect(launcherAlive(app)).toBe(false)
    startIn(app, 'bash', ['scripts/launch.sh'])
    startIn(path.join(app, 'scripts'), 'bash', ['launch.sh'])
    await settle()
    expect(launcherAlive(app)).toBe(true)
    // another app's launcher, same relative command line: not ours
    const other = path.join(root, 'other'); fs.mkdirSync(path.join(other, 'scripts'), { recursive: true })
    fs.writeFileSync(path.join(other, 'scripts', 'launch.sh'), 'sleep 30\n')
    for (const k of kids.splice(0)) process.kill(k.pid, 'SIGKILL')
    startIn(other, 'bash', ['scripts/launch.sh'])
    await settle()
    expect(launcherAlive(app)).toBe(false)
  })
})

describe('startServer: the guard\'s retry starts the server exactly like the launchers', () => {
  const REPO = path.join(path.dirname(new URL(import.meta.url).pathname), '..')
  const capture = (win) => {
    const calls = []
    const fake = (file, args, opts) => { calls.push({ file, args, opts }); return { on() {}, unref() {} } }
    startServer(app, 3101, { spawn: fake, win })
    return calls[0]
  }
  it('Windows: started through Start-Process exactly as launch.ps1 does (a hidden console of its own, never Node\'s detached cmd)', () => {
    const c = capture(true)
    // A cmd Node spawns detached has no console, and Vite's output never reached dev.log from one (only the exit line
    // did), on two Windows runs. launch.ps1's Start-Process start wrote it every time, so the retry uses that one.
    expect(c.file).toBe('powershell.exe')
    expect(c.args.slice(0, 4)).toEqual(['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass'])
    expect(c.args[4]).toBe('-EncodedCommand')
    const script = Buffer.from(c.args[5], 'base64').toString('utf16le')
    expect(script).toBe(`Start-Process -FilePath 'cmd.exe' -ArgumentList '/v:on', '/d', '/c', '${WIN_DEV_CMD}' -WorkingDirectory $env:EBIKI_START_DIR -WindowStyle Hidden`)
    expect(c.opts.stdio).toBe('ignore')
    expect(c.opts.detached).toBe(false) // measured: a detached start lost npm's output on Windows
    expect(c.opts.env.EBIKI_START_DIR).toBe(app)
    expect(c.opts.env.EBIKI_DEVLOG).toBe(path.join(app, 'logs', 'dev.log'))
    expect(c.opts.env.EBIKI_PORT).toBe('3101')
    expect(fs.readFileSync(path.join(app, 'logs', 'dev.log'), 'utf8')).toMatch(/^\[ebiki-start\] [0-9a-f]{40} /)
  })
  it('one command text: launch.ps1 and launch.sh carry exactly the guard\'s strings', () => {
    const ps1 = fs.readFileSync(path.join(REPO, 'scripts', 'launch.ps1'), 'utf8')
    const lsh = fs.readFileSync(path.join(REPO, 'scripts', 'launch.sh'), 'utf8')
    expect(ps1).toContain(`Start-Process -FilePath 'cmd.exe' -ArgumentList '/v:on', '/d', '/c', '${WIN_DEV_CMD}'`)
    expect(lsh).toContain(`EBIKI_DEVLOG="$APP/logs/dev.log" nohup sh -c '${SH_DEV_CMD}'`)
    expect(capture(false).args).toEqual(['-c', SH_DEV_CMD])
  })
  it('POSIX, for real: a server that fails at start leaves its output, its errors and the exit line in dev.log', async () => {
    const bin = path.join(root, 'bin'); fs.mkdirSync(bin)
    fs.writeFileSync(path.join(bin, 'npm'), '#!/bin/sh\necho "vite output"\necho "failed to load config" >&2\nexit 1\n', { mode: 0o755 })
    const old = process.env.PATH
    process.env.PATH = `${bin}${path.delimiter}${old}`
    try { startServer(app, 3101, { win: false }) } finally { process.env.PATH = old }
    const log = path.join(app, 'logs', 'dev.log')
    for (let i = 0; i < 100 && !/\[ebiki-exit\]/.test(fs.readFileSync(log, 'utf8')); i++) await new Promise((r) => setTimeout(r, 50))
    expect(fs.readFileSync(log, 'utf8')).toMatch(/^\[ebiki-start\] [0-9a-f]{40} \S+\nvite output\nfailed to load config\n\[ebiki-exit\] 1\n$/)
  })
})

describe('the watcher lock', () => {
  it('a reused PID (a process that started after the lock was written) is not our watcher', () => {
    const lock = appPaths(app).lock
    fs.mkdirSync(path.dirname(lock), { recursive: true })
    writeJson(lock, { pid: process.ppid, at: new Date().toISOString() })
    expect(watcherAlive(app)).toBe(true)
    writeJson(lock, { pid: process.ppid, at: '2000-01-01T00:00:00Z' })
    expect(watcherAlive(app)).toBe(false)
  })
})

// watch() driven by a fake clock and a scripted world (health answers, files, launcher state).
function world({ t0 = Date.now() } = {}) {
  const w = { now: t0, health: null, alive: null, polls: 0, relaunched: 0, started: 0, script: () => {} }
  const at = (ms) => new Date(ms)
  w.touch = (file) => { fs.mkdirSync(path.dirname(file), { recursive: true }); if (!fs.existsSync(file)) fs.writeFileSync(file, ''); fs.utimesSync(file, at(w.now), at(w.now)) }
  w.hooks = {
    now: () => w.now,
    sleep: async (ms) => { w.now += ms; w.polls++; w.script(w) },
    getHealth: async () => w.health,
    launcherAlive: () => w.alive,
    relaunch: () => { w.relaunched++ },
    startServer: () => { w.started++ },
    killOurs: noKill, install: noInstall, gitAlive: () => false, freeBytes: () => 50e9,
  }
  return w
}
const wcfg = { ...fast, pollMs: 1000, launcherQuietMs: 20 * 60000, launcherGoneMs: 2 * 60000, launcherCapMs: 60 * 60000, statusFreshMs: 3 * 60000, watchMaxMs: 3 * 3600000 }

describe('watch() by behaviour', () => {
  it('in-app path: waits for the old server to stop, then a gone launcher counts once, is relaunched, and a second failure rolls back', async () => {
    await update()
    const w = world()
    const p = appPaths(app)
    w.health = { startSha: OLD } // the old server still runs
    w.script = (w) => {
      if (w.polls === 3) w.health = null                       // the page closed, the old server exited
      if (w.polls === 5) { w.touch(p.attempt); w.alive = false } // a launch, and the launcher is gone at once
    }
    const relaunch = () => { w.relaunched++; w.touch(p.attempt) } // the new launcher marks its attempt, then dies again
    const out = await watch({ app, port: 3101, waitRestart: true, cfg: wcfg, hooks: { ...w.hooks, relaunch } })
    expect(out).toBe('rolledBack')
    const lines = logText()
    expect(lines).toMatch(/the old server stopped; waiting for the restart/)
    expect(lines.match(/the launcher failed/g).length).toBe(2)
    expect(lines).toMatch(/relaunching the launcher once/)
    expect(w.started).toBe(0)        // a launcher failure is retried with the launcher, never a bare server
    expect(w.relaunched).toBe(2)     // the retry, then the old launcher after the rollback
    expect(sh(['rev-parse', 'HEAD'])).toBe(OLD)
  })
  it('a slow, busy launcher (a 30-minute install with status updates) never counts; its server then passes', async () => {
    await update()
    const w = world()
    const p = appPaths(app)
    w.alive = true
    w.script = (w) => {
      const min = (w.now - w.t0) / 60000
      if (w.polls === 1) w.touch(p.attempt)
      if (min < 30 && w.polls % 3 === 0) w.touch(p.status) // the launcher posts its status every 30 s
      if (min >= 30 && !w.up) {
        w.up = true
        write('logs/dev.log', `[ebiki-start] ${NEW} ${new Date(w.now).toISOString()}\nready\n`)
        w.health = { startSha: NEW }
        writeJson(p.health, { entries: [{ kind: 'ok', startSha: NEW, at: new Date(w.now).toISOString() }] })
      }
    }
    w.t0 = w.now
    const out = await watch({ app, port: 3101, waitRestart: true, cfg: { ...wcfg, pollMs: 10000 }, hooks: w.hooks })
    expect(out).toBe('healthy')
    expect(logText()).not.toMatch(/launcher failed/)
  }, 30000)
  it('the retry after one failed start waits while another starter serves the port, and never starts a second server', async () => {
    await update()
    const w = world()
    write('logs/dev.log', `[ebiki-start] ${NEW} ${new Date(w.now).toISOString()}\nfailed to load config from x\n[ebiki-exit] 1\n`)
    w.health = { startSha: NEW } // the app window's revive started one meanwhile
    w.script = (w) => {
      if (w.polls === 6) writeJson(appPaths(app).health, { entries: [{ kind: 'ok', startSha: NEW, at: new Date(w.now).toISOString() }] })
    }
    const out = await watch({ app, port: 3101, cfg: wcfg, hooks: w.hooks })
    expect(out).toBe('healthy')
    expect(w.started).toBe(0)
  })
})
