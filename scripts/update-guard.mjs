// THE UPDATE GUARD: watches the first starts after an update and, when the new version cannot start, goes back to the
// version that worked (plan: docs/plans/2026-12-16-update-rollback.md; decisions in updateRollback.mjs, tested).
//
// One program for every launcher (launch.ps1, launch.sh) and for the in-app update (/api/update), so the logic exists
// once. Before an update moves HEAD it is run with --arm from scripts/ (the version that WORKS) and copies itself into
// .update-guard/; every later call runs that copy, so a release that breaks scripts/ cannot break its own rollback.
//
//   --arm --old <sha> --via launcher|app   before HEAD moves: copy, snapshot data conversion markers, write the record
//   --armed-new <sha>                      after HEAD moved (same sha = it did not move: the record is dropped)
//   --at-start [--splash]                  every launch, before its update check; prints one line:
//                                            ok | relaunch | show:ln_rolledBack | show:ln_rollbackManual
//   --watch [--port <n>] [--wait-restart]  detached: follows the server's starts until a verdict (45 min cap)
//   --status                               JSON: { state, skip }
//
// Files (app folder, gitignored, machine-local): .update-previous (the record, only this program writes it, except the
// server deleting it once the old version's page has shown the line), .update-health.json (written by the server),
// .update-skip (the pinned bad sha), .update-guard/ (the copy, the watch lock, displaced files). It never writes under
// the data folder. Every step goes to logs/update.log as "guard: ...".
import fs from 'fs'
import path from 'path'
import http from 'http'
import { execFileSync, spawn, spawnSync } from 'child_process'
import { fileURLToPath, pathToFileURL } from 'url'
import {
  settings, shapeRecord, lastStartPart, classifyStart, probationVerdict, rollbackAllowed, launcherVerdict,
  parseConversions, changedMarkers, unreadableMarkers, UNREADABLE,
} from './updateRollback.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const GUARD_FILES = ['update-guard.mjs', 'updateRollback.mjs', 'deps-fingerprint.mjs']
const WIN = process.platform === 'win32'

export function appPaths(app) {
  return {
    app,
    record: path.join(app, '.update-previous'),
    health: path.join(app, '.update-health.json'),
    skip: path.join(app, '.update-skip'),
    guardDir: path.join(app, '.update-guard'),
    lock: path.join(app, '.update-guard', 'watch.lock'),
    attempt: path.join(app, '.update-guard', 'attempt'),
    displaced: path.join(app, '.update-guard', 'displaced'),
    devLog: path.join(app, 'logs', 'dev.log'),
    log: path.join(app, 'logs', 'update.log'),
    pending: path.join(app, '.npm-install-pending'),
    status: path.join(app, '.app-status'),
    splash: path.join(app, '.app-splash'),
    launcherLockDir: path.join(app, '.launcher.lock.d'),
    indexLock: path.join(app, '.git', 'index.lock'),
  }
}

export function log(app, text) {
  try {
    fs.mkdirSync(path.join(app, 'logs'), { recursive: true })
    fs.appendFileSync(path.join(app, 'logs', 'update.log'), `${new Date().toISOString()}  guard: ${text}\n`)
  } catch { /* logging never breaks the guard */ }
}

const sleepSync = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms) } catch { /* fine */ } }
// Temp + rename, the rename retried on EPERM/EBUSY (an antivirus or the indexer holding the file on Windows).
export function writeJson(file, value, retries = settings(process.env).renameRetriesMs) {
  const tmp = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + '\n')
  for (let i = 0; ; i++) {
    try { fs.renameSync(tmp, file); return } catch (e) {
      if (i >= retries.length || !['EPERM', 'EBUSY', 'EACCES'].includes(e.code)) { try { fs.rmSync(tmp, { force: true }) } catch { /* */ } throw e }
      sleepSync(retries[i])
    }
  }
}
export const readJson = (file) => { try { return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, '')) } catch { return null } }
const mtime = (file) => { try { return fs.statSync(file).mtimeMs } catch { return null } }
const pidAlive = (pid) => { if (!Number.isInteger(pid) || pid <= 0) return false; try { process.kill(pid, 0); return true } catch (e) { return e.code === 'EPERM' } }

export function git(app, args, opts = {}) {
  return execFileSync('git', ['-C', app, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: opts.timeout || 120000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never', GIT_ASKPASS: 'echo' },
  }).trim()
}
const gitOr = (app, args, fallback = '') => { try { return git(app, args) } catch { return fallback } }

// Where the data lives (as the server resolves it): EBIKI_DATA_DIR, then datadir.json, then the app folder. Read only.
export function dataDir(app) {
  const env = (process.env.EBIKI_DATA_DIR || '').trim()
  if (env) return path.resolve(env)
  const saved = String(readJson(path.join(app, 'datadir.json'))?.dataDir || '').trim()
  return saved ? path.resolve(saved) : app
}
// Each conversion marker: its mtime, null when it is not there (ENOENT only), UNREADABLE for anything else (a share
// that is down, a permission problem): that is never read as "not converted".
export function markerTimes(app, conversions) {
  const dir = dataDir(app)
  const state = (file) => { try { return fs.statSync(file).mtimeMs } catch (e) { return e.code === 'ENOENT' ? null : UNREADABLE } }
  return Object.fromEntries((conversions || []).map((c) => [c.id, state(path.join(dir, c.marker))]))
}
// A data folder outside the app folder must answer for itself: the folder or its modes/ exists. A share or drive
// letter that is gone reads ENOENT for every marker, which would look like "never converted".
export function dataFolderPresent(app) {
  const dir = dataDir(app)
  if (sameFolder(dir, app)) return true
  return fs.existsSync(dir) || fs.existsSync(path.join(dir, 'modes'))
}
const sameFolder = (a, b) => {
  const norm = (p) => { let r = path.resolve(p); try { r = fs.realpathSync(r) } catch { /* missing */ } return WIN || process.platform === 'darwin' ? r.toLowerCase() : r }
  return norm(a) === norm(b)
}
// null = the list could not be read (the rollback then refuses: we cannot tell what the data holds).
const conversionsNow = (app, read = (f) => fs.readFileSync(f, 'utf8')) => { try { return parseConversions(read(path.join(app, 'src', 'server', 'dataConversions.js'))) } catch { return null } }

async function depsModule(app) {
  const own = path.join(HERE, 'deps-fingerprint.mjs')
  const file = fs.existsSync(own) ? own : path.join(app, 'scripts', 'deps-fingerprint.mjs')
  return import(pathToFileURL(file).href)
}

// ── arm ────────────────────────────────────────────────────────────────────
export async function arm({ app, old, via = 'launcher' }) {
  const p = appPaths(app)
  fs.mkdirSync(p.guardDir, { recursive: true })
  for (const f of GUARD_FILES) {
    const from = path.join(HERE, f)
    if (fs.existsSync(from) && path.resolve(from) !== path.resolve(path.join(p.guardDir, f))) fs.copyFileSync(from, path.join(p.guardDir, f))
  }
  let depsBefore = ''
  try { depsBefore = (await depsModule(app)).fingerprint(app) || '' } catch { /* cannot tell */ }
  const record = { v: 1, state: 'probation', old, new: '', at: new Date().toISOString(), via, depsBefore, markers: markerTimes(app, conversionsNow(app)), starts: [], shown: false }
  try { fs.rmSync(p.health, { force: true }) } catch { /* */ }
  writeJson(p.record, record)
  log(app, `armed ${old.slice(0, 7)} -> ? (via ${via})`)
  return record
}

export function armedNew({ app, sha }) {
  const p = appPaths(app)
  const r = shapeRecord(readJson(p.record))
  if (!r) return null
  if (!sha || sha === r.old) { fs.rmSync(p.record, { force: true }); log(app, 'the update did not move HEAD; nothing to watch'); return null }
  r.new = sha
  writeJson(p.record, r)
  log(app, `armed ${r.old.slice(0, 7)} -> ${sha.slice(0, 7)} (via ${r.via}); on probation`)
  return r
}

// ── facts, evidence ────────────────────────────────────────────────────────
export function headFacts(app) {
  return { head: gitOr(app, ['rev-parse', 'HEAD']), branch: gitOr(app, ['rev-parse', '--abbrev-ref', 'HEAD']) }
}
export const readHealth = (app) => { const h = readJson(appPaths(app).health); return { entries: Array.isArray(h?.entries) ? h.entries : [] } }
const readDevLog = (app) => { try { return fs.readFileSync(appPaths(app).devLog, 'utf8') } catch { return '' } }
const startKey = (part) => `${part.sha} ${part.at}`

// Record what the last start in logs/dev.log came to (upsert by its start line).
export function noteLastStart(app, record, { listened = false, answering = false } = {}) {
  const part = lastStartPart(readDevLog(app))
  if (!part.sha || part.sha !== record.new) return { part, start: null }
  const health = readHealth(app)
  const since = Date.parse(part.at) || 0
  const mine = health.entries.filter((e) => e.startSha === record.new && (Date.parse(e.at) || 0) >= since - 2000)
  const intentional = mine.find((e) => e.kind === 'exit')?.reason || ''
  const loaded = mine.some((e) => e.kind === 'load' || e.kind === 'ok')
  let c = classifyStart({ part, listened: listened || loaded, answering, intentional, installPending: fs.existsSync(appPaths(app).pending), dataDir: dataDir(app) })
  if (c.kind === 'inconclusive' && loaded && c.reason !== 'install') c = { kind: 'clean', reason: 'the page loaded' }
  const key = startKey(part)
  const i = record.starts.findIndex((s) => s.key === key)
  const start = { key, sha: part.sha, at: part.at, kind: c.kind, reason: c.reason }
  if (i >= 0) record.starts[i] = start; else record.starts.push(start)
  return { part, start }
}

function devLogTail(app, n) {
  return lastStartPart(readDevLog(app)).text.split(/\r?\n/).filter(Boolean).slice(-n).join(' | ').slice(0, 2000)
}

// ── processes (only OURS: a command line naming the app folder) ────────────
// Is this command line about the app folder: the folder itself or a path inside it, never a sibling whose name merely
// starts the same ("/x/Ebiki" must not match "/x/Ebiki-dev").
export function commandLineInApp(cmd, app, sep = path.sep) {
  if (!cmd) return false
  const root = app.replace(/[\\/]+$/, '')
  if (cmd.includes(root + sep)) return true
  return cmd.split(/\s+/).some((w) => w.replace(/^["']|["']$/g, '') === root)
}

// Windows: the app path goes to PowerShell through the ENVIRONMENT, never inside the script text (a JSON-quoted path
// arrived with doubled backslashes and never matched; a "$" in it was expanded). InApp mirrors commandLineInApp.
export const WIN_APP_ENV = 'EBIKI_GUARD_APP_PATH'
export const winAppEnv = (app) => ({ [WIN_APP_ENV]: app })
export const WIN_INAPP_PS = [
  `$app = [Environment]::GetEnvironmentVariable('${WIN_APP_ENV}')`,
  "$root = $app.Replace('/', '\\').TrimEnd('\\')",
  'function InApp([string]$c) {',
  '  if (-not $c -or -not $root) { return $false }',
  "  $c = $c.Replace('/', '\\')",
  "  if ($c.IndexOf($root + '\\', [StringComparison]::OrdinalIgnoreCase) -ge 0) { return $true }",
  "  foreach ($end in @('\"', ' ')) { if ($c.IndexOf($root + $end, [StringComparison]::OrdinalIgnoreCase) -ge 0) { return $true } }",
  '  return $c.EndsWith($root, [StringComparison]::OrdinalIgnoreCase)',
  '}',
].join('\n')
export function winKillScript(port) {
  return [
    WIN_INAPP_PS,
    `$owners = Get-NetTCPConnection -State Listen -LocalPort ${Number(port)} -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique`,
    'foreach ($o in $owners) { $c = (Get-CimInstance Win32_Process -Filter "ProcessId=$o").CommandLine; if (InApp $c) { & taskkill /PID $o /T /F | Out-Null } }',
    "$ed = $root + '\\node_modules\\electron\\dist\\'",
    'Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.ExecutablePath.StartsWith($ed, [StringComparison]::OrdinalIgnoreCase) } | ForEach-Object { & taskkill /PID $_.ProcessId /T /F | Out-Null }',
  ].join('\n')
}
const runPs = (script, app, timeout = 60000) => spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', script], { windowsHide: true, encoding: 'utf8', timeout, env: { ...process.env, ...winAppEnv(app) } })

function psList() {
  const ps = spawnSync('ps', ['-eo', 'pid=,args='], { encoding: 'utf8' })
  return String(ps.stdout || '').split('\n').map((l) => l.trim().match(/^(\d+)\s+(.*)$/)).filter(Boolean).map((m) => ({ pid: Number(m[1]), args: m[2] }))
}
function portOwners(port) {
  const pids = new Set()
  const lsof = spawnSync('lsof', ['-ti', `tcp:${Number(port)}`, '-sTCP:LISTEN'], { encoding: 'utf8' })
  for (const s of String(lsof.stdout || '').split(/\s+/)) if (/^\d+$/.test(s)) pids.add(Number(s))
  if (!pids.size) { // no lsof (or it saw nothing): fuser prints the pids on stdout
    const fuser = spawnSync('fuser', [`${Number(port)}/tcp`], { encoding: 'utf8' })
    for (const s of String(fuser.stdout || '').split(/\s+/)) if (/^\d+$/.test(s)) pids.add(Number(s))
  }
  return pids
}

export function killOurs(app, port) {
  const me = process.pid
  if (WIN) { runPs(winKillScript(port), app); return }
  const pids = portOwners(port)
  const list = psList()
  const args = new Map(list.map((x) => [x.pid, x.args]))
  for (const { pid, args: a } of list) if (commandLineInApp(a, path.join(app, 'node_modules', 'electron'))) pids.add(pid)
  // Only OUR processes: the command line names the app folder, or (a plain `vite`) it runs inside it.
  const ours = (pid) => {
    if (commandLineInApp(args.get(pid) || '', app)) return true
    try { return commandLineInApp(fs.realpathSync(`/proc/${pid}/cwd`), app) } catch { return false }
  }
  for (const pid of [...pids]) {
    if (pid === me || pid === process.ppid || !ours(pid)) { pids.delete(pid); continue }
    try { process.kill(pid, 'SIGTERM') } catch { /* gone */ }
  }
  sleepSync(1500)
  for (const pid of pids) { try { process.kill(pid, 0); process.kill(pid, 'SIGKILL') } catch { /* gone */ } }
}

// A git process of ours still running (then its .git/index.lock is real, never removed).
export function gitAlive(app) {
  if (WIN) {
    const r = runPs(`${WIN_INAPP_PS}\nif (Get-CimInstance Win32_Process -Filter "Name='git.exe'" | Where-Object { InApp $_.CommandLine }) { 'yes' } else { 'no' }`, app, 30000)
    return r.status === 0 ? r.stdout.trim() !== 'no' : true // cannot tell: assume alive (keep the lock)
  }
  // A git named by its command line, or one running INSIDE the folder (an editor's `git status` names no path).
  return psList().some((x) => x.pid !== process.pid && /(^|\/)git(\s|$)/.test(x.args.split(/\s+/)[0])
    && (commandLineInApp(x.args, app) || cwdInApp(x.pid, app)))
}

// A process's working folder: /proc on Linux, lsof elsewhere (macOS). null = cannot tell.
export function procCwd(pid) {
  try { return fs.realpathSync(`/proc/${pid}/cwd`) } catch { /* no /proc, or gone */ }
  if (process.platform === 'linux') return null
  const r = spawnSync('lsof', ['-a', '-p', String(pid), '-d', 'cwd', '-Fn'], { encoding: 'utf8', timeout: 5000 })
  const line = String(r.stdout || '').split('\n').find((l) => l.startsWith('n'))
  return line ? line.slice(1) : null
}
const realApp = (app) => { try { return fs.realpathSync(app) } catch { return path.resolve(app) } }
const cwdInApp = (pid, app) => { const c = procCwd(pid); return !!c && (commandLineInApp(c, app) || commandLineInApp(c, realApp(app))) }

// A launcher of this app folder running now: true / false / null (cannot tell).
export function launcherAlive(app) {
  if (WIN) {
    const r = runPs(`${WIN_INAPP_PS}\nif (Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'launch\\.ps1|relaunch\\.ps1|launch-ebiki\\.vbs|splash\\.hta|setup\\.ps1' -and (InApp $_.CommandLine) }) { 'yes' } else { 'no' }`, app, 30000)
    return r.status === 0 ? r.stdout.trim() === 'yes' : null
  }
  try {
    // Any launch.sh argument, resolved against the process's own working folder (a relative `bash scripts/launch.sh`
    // or `sh launch.sh`), that is THIS app's launcher; the app folder as launch.sh reports it (`pwd -P`) counts too.
    const want = new Set([path.join(path.resolve(app), 'scripts', 'launch.sh'), path.join(realApp(app), 'scripts', 'launch.sh')])
    return psList().some((x) => {
      if (x.pid === process.pid) return false
      const args = x.args.split(/\s+/).filter((a) => /(^|\/)launch\.sh$/.test(a))
      if (!args.length) return false
      if (args.some((a) => want.has(a))) return true
      const rel = args.filter((a) => !path.isAbsolute(a))
      if (!rel.length) return false
      const cwd = procCwd(x.pid)
      if (!cwd) return false
      return rel.some((a) => { const full = path.resolve(cwd, a); let real = full; try { real = fs.realpathSync(full) } catch { /* gone */ } return want.has(full) || want.has(real) })
    })
  } catch { return null }
}

// The launcher's npm install is running: its marker names a live pid, or (no pid, a launcher's plain marker) it is
// fresher than the install cap. Our own failed install leaves a marker saying so (`by: 'guard'`): not busy.
export function installBusy(app, cfg = settings(process.env)) {
  const p = appPaths(app).pending
  const m = mtime(p)
  if (m == null) return false
  let j = null
  try { j = JSON.parse(fs.readFileSync(p, 'utf8')) } catch { /* a plain timestamp */ }
  if (j && typeof j === 'object') {
    if (j.by === 'guard') return false
    if (Number.isInteger(j.pid)) return j.pid !== process.pid && pidAlive(j.pid)
  }
  return Date.now() - m < cfg.installCapMs
}

// Signs that a launcher is working on a launch right now (see launcherVerdict).
function launcherSigns(app, cfg, now, hooks) {
  const p = appPaths(app)
  const touched = [p.status, p.splash].map(mtime).filter((m) => m != null)
  const lastTouch = touched.length ? Math.max(...touched) : null
  let prompt = false
  try { prompt = /^(PROMPT|ASK)\|/.test(fs.readFileSync(p.status, 'utf8').replace(/^﻿/, '')) } catch { /* no question */ }
  const lockPid = Number(String(readText(path.join(p.launcherLockDir, 'pid'))).trim())
  const lockHeld = fs.existsSync(p.launcherLockDir) && pidAlive(lockPid)
  const install = (hooks.installBusy || installBusy)(app, cfg)
  const busyNow = install || prompt || lockHeld || (lastTouch != null && now - lastTouch < cfg.statusFreshMs)
  const pendingM = install ? now : null
  const lastBusyAt = [lastTouch, pendingM].filter((x) => x != null).reduce((a, b) => Math.max(a, b), -Infinity)
  return { busyNow, lastBusyAt: Number.isFinite(lastBusyAt) ? lastBusyAt : null, alive: (hooks.launcherAlive || launcherAlive)(app) }
}
const readText = (f) => { try { return fs.readFileSync(f, 'utf8') } catch { return '' } }

function runInstall(app, capMs) {
  const r = WIN
    ? spawnSync('cmd', ['/d', '/s', '/c', 'npm install --no-fund --no-audit'], { cwd: app, windowsHide: true, stdio: 'ignore', timeout: capMs })
    : spawnSync('npm', ['install', '--no-fund', '--no-audit'], { cwd: app, stdio: 'ignore', timeout: capMs })
  return r.status === 0 ? 0 : (r.status ?? 1)
}

export async function installIfNeeded(app, cfg, runner = runInstall) {
  const p = appPaths(app)
  let need = fs.existsSync(p.pending)
  try { if (!need) need = (await depsModule(app)).needsInstall(app) === true } catch { /* cannot tell */ }
  if (!need) return 'not needed'
  try { fs.writeFileSync(p.pending, new Date().toISOString()) } catch { /* */ }
  const code = runner(app, cfg.installCapMs)
  if (code === 0) {
    fs.rmSync(p.pending, { force: true })
    try { (await depsModule(app)).writeStamp(app) } catch { /* */ }
    return 'installed'
  }
  // Still pending (the next start retries), but marked as ours and finished: nobody waits on it as a running install.
  try { fs.writeFileSync(p.pending, JSON.stringify({ at: new Date().toISOString(), by: 'guard' })) } catch { /* */ }
  return `install failed (exit ${code}); the next start retries`
}

// THE dev server command, ONE text for every starter: launch.ps1 and launch.sh carry these exact strings (a test keeps
// them equal). The SHELL opens logs/dev.log itself, by the path in EBIKI_DEVLOG (read with delayed expansion on
// Windows, so a "!" or "%" in the folder name stays as it is), and both streams go there. Never a log handle Node
// passes down: on Windows Vite's output through one never reached dev.log (only cmd's own exit line did), so the
// guard's retry looked like a kill and a broken release was never rolled back.
export const DEVLOG_ENV = 'EBIKI_DEVLOG'
export const WIN_DEV_CMD = 'call npm run dev >> "!EBIKI_DEVLOG!" 2>&1 & echo [ebiki-exit] !errorlevel! >> "!EBIKI_DEVLOG!"'
export const SH_DEV_CMD = 'npm run dev >>"$EBIKI_DEVLOG" 2>&1; echo "[ebiki-exit] $?" >>"$EBIKI_DEVLOG"'
// How to spawn it. Windows: through PowerShell's Start-Process, the SAME call launch.ps1 makes, and NOT detached.
// Measured on Windows (dev/update-rollback/win-spawn-probe.mjs): every DETACHED start from node lost npm's output
// (cmd kept only its exit line, PowerShell lost even that), every attached one kept it all. PowerShell is attached and
// exits at once; the cmd it starts is a grandchild that leaves node's job by itself (silent breakaway), so the server
// outlives the guard as the launcher's does. The script goes in -EncodedCommand (no quoting) and the folder in
// EBIKI_START_DIR.
export const START_DIR_ENV = 'EBIKI_START_DIR'
export const WIN_START_PS = `Start-Process -FilePath 'cmd.exe' -ArgumentList '/v:on', '/d', '/c', '${WIN_DEV_CMD}' -WorkingDirectory $env:${START_DIR_ENV} -WindowStyle Hidden`
export function devServerSpawn(win = WIN) {
  return win
    ? { file: 'powershell.exe', args: ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', Buffer.from(WIN_START_PS, 'utf16le').toString('base64')], options: { windowsHide: true, detached: false } }
    : { file: 'sh', args: ['-c', SH_DEV_CMD], options: {} }
}

// Start the server the way the launchers do: the start line, npm run dev, then the exit line, all into logs/dev.log.
// APPENDED, never truncated: another starter (the app window's revive) may be writing its own start there.
// hooks (tests): spawn, win.
export function startServer(app, port, hooks = {}) {
  fs.mkdirSync(path.join(app, 'logs'), { recursive: true })
  const devLog = appPaths(app).devLog
  const env = { ...process.env, EBIKI_AUTO_EXIT: '1', EBIKI_PORT: String(port), [DEVLOG_ENV]: devLog, [START_DIR_ENV]: app }
  // The start line is written here (one ISO time on every platform: cmd's %date% is locale-shaped), then closed.
  fs.appendFileSync(devLog, `[ebiki-start] ${git(app, ['rev-parse', 'HEAD'])} ${new Date().toISOString()}\n`)
  const how = devServerSpawn(hooks.win ?? WIN)
  const child = (hooks.spawn || spawn)(how.file, how.args, { cwd: app, env, detached: true, stdio: 'ignore', ...how.options })
  child.on('error', () => {})
  child.unref()
}

export function relaunchOld(app) {
  const child = WIN
    ? spawn('wscript.exe', [path.join(app, 'launch-ebiki.vbs')], { cwd: app, detached: true, stdio: 'ignore', windowsHide: false })
    : spawn('bash', [path.join(app, 'scripts', 'launch.sh')], { cwd: app, detached: true, stdio: 'ignore' })
  child.on('error', () => {})
  child.unref()
}

// ── rollback ───────────────────────────────────────────────────────────────
function freeBytesOf(dir) {
  try { const s = fs.statfsSync(dir); return Number(s.bavail) * Number(s.bsize) } catch { return null }
}
export function rollbackFacts(app, record, hooks = {}) {
  const { head, branch } = headFacts(app)
  // -z keeps the two status columns (a trimmed first line lost its leading space and one letter of the path).
  let raw = ''
  try { raw = execFileSync('git', ['-C', app, 'status', '--porcelain', '-z', '--untracked-files=no'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }) } catch { raw = '?? unreadable' }
  const dirty = raw.split('\0').map((l) => l.slice(3)).filter(Boolean)
  let oldExists = false
  try { git(app, ['cat-file', '-e', `${record.old}^{commit}`]); oldExists = true } catch { /* missing */ }
  const conversions = conversionsNow(app, hooks.readConversions)
  const now = markerTimes(app, conversions || [])
  const changed = changedMarkers(conversions || [], record.markers, now, Date.parse(record.at) || 0)
  // Files the old release tracks that the update deleted (saved before the reset). Unlistable = refused.
  let deleted = []
  let deletedListed = true
  try { deleted = (hooks.listDeleted ? hooks.listDeleted() : git(app, ['diff', '--name-only', '--diff-filter=D', record.old, record.new])).split('\n').filter(Boolean) } catch { deletedListed = false }
  return {
    cdup: gitOr(app, ['rev-parse', '--show-cdup'], '?'), branch, head, dirtyFiles: dirty, oldExists, changedMarkers: changed, conversions,
    unreadableMarkers: unreadableMarkers(record.markers, now), deleted, deletedListed,
    freeBytes: (hooks.freeBytes || freeBytesOf)(app),
    dataFolderPresent: dataFolderPresent(app),
  }
}

export async function doRollback({ app, record, port = 3000, cfg = settings(process.env), hooks = {} }) {
  const p = appPaths(app)
  // Never under the launcher's own npm install: our reset and install would fight it over node_modules. Postponed,
  // nothing touched; the watcher (or the next launch) asks again.
  if ((hooks.installBusy || installBusy)(app, cfg)) {
    log(app, 'rollback postponed: the launcher\'s dependency install is running')
    return { ok: false, postponed: true, reason: 'install running' }
  }
  const kill = hooks.killOurs || killOurs
  const runGit = hooks.git || ((args, opts) => git(app, args, opts))
  const reset = hooks.reset || ((sha) => runGit(['reset', '--hard', sha], { timeout: cfg.resetTimeoutMs }))
  const facts = rollbackFacts(app, record, hooks)
  const allowed = rollbackAllowed(facts, record, cfg)
  if (!allowed.ok) {
    log(app, `rollback refused: ${allowed.reason}`)
    Object.assign(record, { state: 'manual', reason: allowed.reason, shown: false })
    writeJson(p.record, record)
    return { ok: false, reason: allowed.reason }
  }
  log(app, `rollback allowed: ${record.new.slice(0, 7)} -> ${record.old.slice(0, 7)} (${record.reason || 'failed to start'})`)
  kill(app, port)
  log(app, 'closed this app folder\'s server and app window')
  if (facts.dirtyFiles.includes('package-lock.json')) { gitOr(app, ['checkout', '--', 'package-lock.json']); log(app, 'restored package-lock.json (rewritten by npm install)') }
  // Files the old release tracks that the update deleted: an untracked file there now would be overwritten.
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  for (const rel of facts.deleted) {
    const from = path.join(app, rel)
    if (!fs.existsSync(from)) continue
    const to = path.join(p.displaced, stamp, rel)
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.cpSync(from, to, { recursive: true })
    log(app, `displaced file kept: ${rel} -> .update-guard/displaced/${stamp}/${rel}`)
  }
  const ok = () => gitOr(app, ['rev-parse', 'HEAD']) === record.old && !gitOr(app, ['status', '--porcelain', '--untracked-files=no']).trim()
  // A git killed by its timeout leaves .git/index.lock, and every later git refuses. Removed only when it is older
  // than staleLockMs (a git that just started, e.g. an editor's, owns a fresh one) AND no git of ours is running.
  const clearStaleLock = () => {
    const at = mtime(p.indexLock)
    if (at == null) return
    if (Date.now() - at < cfg.staleLockMs) { log(app, '.git/index.lock is fresh; left alone'); return }
    if ((hooks.gitAlive || gitAlive)(app)) { log(app, 'a git process still runs; .git/index.lock left alone'); return }
    try { fs.rmSync(p.indexLock, { force: true }); log(app, 'removed a stale .git/index.lock (a killed git)') } catch { /* the retry says */ }
  }
  let done = false
  for (let i = 0; i <= cfg.resetRetriesMs.length; i++) {
    try { reset(record.old) } catch (e) { log(app, `reset attempt ${i + 1} failed: ${String(e.message || e).split('\n')[0].slice(0, 200)}`) }
    clearStaleLock()
    if (ok()) { done = true; break }
    if (i < cfg.resetRetriesMs.length) { log(app, `reset not complete (a file may be locked); retrying in ${cfg.resetRetriesMs[i]} ms`); sleepSync(cfg.resetRetriesMs[i]) }
  }
  if (!done) {
    log(app, 'rollback incomplete: the checkout did not match the old version')
    Object.assign(record, { state: 'manual', reason: 'rollback incomplete', shown: false })
    writeJson(p.record, record)
    return { ok: false, reason: 'rollback incomplete' }
  }
  log(app, `reset to ${record.old.slice(0, 7)}`)
  writeJson(p.skip, { sha: record.new, at: new Date().toISOString(), reason: record.reason || 'failed to start' })
  log(app, `pinned ${record.new.slice(0, 7)}: not offered again until a newer release`)
  Object.assign(record, { state: 'rolledBack', clearSession: true, shown: false, afterStarts: 0, rolledBackAt: new Date().toISOString() })
  writeJson(p.record, record)
  try { fs.rmSync(p.health, { force: true }) } catch { /* */ }
  const deps = await installIfNeeded(app, cfg, hooks.install)
  log(app, `dependencies: ${deps}`)
  return { ok: true, reason: 'rolled back' }
}

// The guard's own files go; a displaced-files folder stays (the user's files), and so does .update-skip.
// The watch lock stays only while its watcher still runs (the caller IS that watcher: its finally removes it).
function cleanup(app) {
  const p = appPaths(app)
  for (const f of [p.record, p.health]) { try { fs.rmSync(f, { force: true }) } catch { /* */ } }
  for (const f of GUARD_FILES.concat(['attempt'])) { try { fs.rmSync(path.join(p.guardDir, f), { force: true }) } catch { /* */ } }
}
function finishHealthy(app, reason) { log(app, `probation passed (${reason})`); cleanup(app) }
function abandon(app, reason) { log(app, `abandoned: ${reason}`); cleanup(app) }

// ── at start ───────────────────────────────────────────────────────────────
export async function atStart({ app, splash = false, port = 3000, hooks = {} }) {
  const p = appPaths(app)
  const record = shapeRecord(readJson(p.record))
  if (!record) return 'ok'
  if (record.state === 'rolledBack') {
    record.afterStarts += 1
    // The old version's page posts "seen" (the server then deletes this record). Still here at the second launch
    // after the rollback: the old version did not come up either. The pin stays; the user gets the manual line.
    if (record.afterStarts >= 2) { record.state = 'manual'; record.shown = false; record.reason = 'the earlier version did not start either'; log(app, 'the earlier version did not start either; nothing more is done automatically') }
    else if (!record.shown && splash) { record.shown = true; writeJson(p.record, record); return 'show:ln_rolledBack' }
    writeJson(p.record, record)
    if (record.state !== 'manual') return 'ok'
  }
  if (record.state === 'manual') {
    if (record.shown) return 'ok'
    if (splash) { record.shown = true; writeJson(p.record, record) }
    return 'show:ln_rollbackManual'
  }
  if (!record.new) { log(app, 'the armed update never moved HEAD: dropped'); cleanup(app); return 'ok' }
  if (watcherAlive(app)) return 'ok'
  noteLastStart(app, record)
  writeJson(p.record, record)
  const v = probationVerdict(record, readHealth(app), headFacts(app), settings(process.env))
  if (v.action === 'healthy') { finishHealthy(app, v.reason); return 'ok' }
  if (v.action === 'abandon') { abandon(app, v.reason); return 'ok' }
  if (v.action === 'rollback') {
    record.reason = v.reason
    const r = await doRollback({ app, record, port, hooks })
    if (r.postponed) return 'ok'
    return r.ok ? 'relaunch' : 'show:ln_rollbackManual'
  }
  return 'ok'
}

// ── the watcher ────────────────────────────────────────────────────────────
// When a process started (ms), or null when it cannot be told.
function procStartMs(pid) {
  try {
    if (WIN) {
      const r = spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${Number(pid)}).StartTime.ToUniversalTime().ToString('o')`], { encoding: 'utf8', windowsHide: true, timeout: 20000 })
      const t = Date.parse(String(r.stdout || '').trim())
      return Number.isFinite(t) ? t : null
    }
    const r = spawnSync('ps', ['-o', 'lstart=', '-p', String(Number(pid))], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C', TZ: process.env.TZ || '' } })
    const t = Date.parse(String(r.stdout || '').trim())
    return Number.isFinite(t) ? t : null
  } catch { return null }
}
// The lock's pid is alive AND that process started before the lock was written (a reused pid is a stranger).
export function watcherAlive(app) {
  const l = readJson(appPaths(app).lock)
  if (!l?.pid || l.pid === process.pid || !pidAlive(l.pid)) return false
  const lockAt = Date.parse(l.at)
  const started = procStartMs(l.pid)
  if (started != null && Number.isFinite(lockAt) && started > lockAt + 2000) return false
  return true
}

function getHealth(port) {
  return new Promise((resolve) => {
    const req = http.get({ host: 'localhost', port, path: '/api/update-health', timeout: 3000 }, (res) => {
      let b = ''
      res.on('data', (d) => { b += d })
      res.on('end', () => { try { resolve(JSON.parse(b)) } catch { resolve(res.statusCode ? {} : null) } })
    })
    req.on('error', () => resolve(null))
    req.on('timeout', () => { req.destroy(); resolve(null) })
  })
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// hooks (tests): now, sleep, getHealth, headFacts, launcherAlive, installBusy, startServer, relaunch, killOurs,
// install, gitAlive, freeBytes, reset.
export async function watch({ app, port = 3000, waitRestart = false, cfg = settings(process.env), hooks = {} }) {
  const p = appPaths(app)
  const now = hooks.now || Date.now
  const nap = hooks.sleep || sleep
  const health = hooks.getHealth || getHealth
  const facts = hooks.headFacts || headFacts
  if (watcherAlive(app)) return 'another watcher runs'
  fs.mkdirSync(p.guardDir, { recursive: true })
  writeJson(p.lock, { pid: process.pid, at: new Date().toISOString() })
  const touch = () => { try { const t = new Date(); fs.utimesSync(p.status, t, t) } catch { /* no splash status file */ } }
  try {
    let quietAt = waitRestart ? null : now()
    let deadline = now() + (waitRestart ? 24 * 3600000 : cfg.watchMaxMs)
    let retried = false
    let lastFailAt = -Infinity
    let postponedSaid = false
    const listenedKeys = new Set()
    const loggedStarts = new Set()
    while (now() < deadline) {
      const record = shapeRecord(readJson(p.record))
      if (!record || record.state !== 'probation') return 'no record'
      if (!record.new) { await nap(cfg.pollMs); continue }
      const h = await health(port)
      const answering = !!h && h.startSha === record.new
      const part = lastStartPart(readDevLog(app))
      if (waitRestart && quietAt == null) {
        // The old server still runs the old code: wait until it is gone, then for the restart.
        if (!h) { quietAt = now(); deadline = quietAt + cfg.watchMaxMs; log(app, 'the old server stopped; waiting for the restart') }
        await nap(cfg.pollMs); continue
      }
      if (part.sha === record.new && part.at) {
        const key = `${part.sha} ${part.at}`
        if (answering) listenedKeys.add(key)
        const { start } = noteLastStart(app, record, { listened: listenedKeys.has(key), answering })
        writeJson(p.record, record)
        const said = start ? `${start.key} ${start.kind}` : ''
        if (start && start.kind !== 'running' && !loggedStarts.has(said) && loggedStarts.add(said)) log(app, `start at ${record.new.slice(0, 7)}: ${start.kind} (${start.reason})${start.kind === 'clean' ? '' : `; log: ${devLogTail(app, cfg.devLogTailLines)}`}`)
      } else if (waitRestart && quietAt != null && !answering) {
        // In-app path: a launch was attempted but no server at the new sha has started. A slow launch is normal;
        // only a launcher that is gone, or silent past every step it can take, counts (launcherVerdict). Each
        // attempt counts once.
        const cutoff = Math.max(quietAt, lastFailAt)
        const attempts = [p.attempt, p.status, p.splash].map(mtime).filter((m) => m != null && m >= cutoff).sort((a, b) => a - b)
        const attemptAt = attempts.length ? attempts[0] : null
        if (attemptAt != null) {
          const signs = launcherSigns(app, cfg, now(), hooks)
          if (launcherVerdict({ attemptAt, newServerAt: null, now: now(), ...signs }, cfg) === 'failed') {
            // the next attempt (the relaunch) is one touched from now on; this one never counts again
            lastFailAt = now() - 1000
            record.starts.push({ key: `launcher ${attemptAt}`, sha: record.new, at: new Date(attemptAt).toISOString(), kind: 'launcherFailed', reason: signs.alive === false ? 'the launcher exited and no server started' : 'the launcher went silent and no server started' })
            writeJson(p.record, record)
            log(app, `a launch was attempted after the update and no server at the new version started: the launcher failed (${signs.alive === false ? 'it exited' : 'silent'})`)
          }
        }
      }
      const v = probationVerdict(record, readHealth(app), facts(app), cfg)
      if (v.action === 'healthy') { finishHealthy(app, v.reason); return 'healthy' }
      if (v.action === 'abandon') { abandon(app, v.reason); return 'abandon' }
      if (v.action === 'rollback') {
        touch()
        record.reason = v.reason
        if (!postponedSaid) log(app, `rolling back: ${v.reason}`)
        const r = await doRollback({ app, record, port, cfg, hooks })
        if (r.postponed) { postponedSaid = true; await nap(cfg.pollMs); continue }
        if (r.ok) (hooks.relaunch || relaunchOld)(app)
        return r.ok ? 'rolledBack' : 'refused'
      }
      if (v.action === 'retry' && !retried) {
        const last = record.starts[record.starts.length - 1]
        if (last && last.kind === 'launcherFailed') {
          // A launcher that failed is tried as a launcher again (a bare server would not test it).
          retried = true
          log(app, 'relaunching the launcher once')
          ;(hooks.relaunch || relaunchOld)(app)
          deadline = Math.max(deadline, now() + cfg.watchMaxMs)
        } else if (last && last.kind !== 'running') {
          // ONE starter: never while the port answers (the app window's revive or a launcher got there first) or a
          // launcher is busy, and never under the launcher's npm install.
          const signs = launcherSigns(app, cfg, now(), hooks)
          if (!h && !signs.busyNow && signs.alive !== true) {
            retried = true
            touch()
            log(app, `retrying the start once (${v.reason})`)
            log(app, `dependencies: ${await installIfNeeded(app, cfg, hooks.install)}`)
            ;(hooks.startServer || startServer)(app, port)
            deadline = Math.max(deadline, now() + cfg.watchMaxMs)
          }
        }
      }
      await nap(cfg.pollMs)
    }
    log(app, 'watch ended with no verdict; the next launch carries on')
    return 'timeout'
  } finally {
    try { if (readJson(p.lock)?.pid === process.pid) fs.rmSync(p.lock, { force: true }) } catch { /* */ }
    try { if (!fs.existsSync(p.record) && !fs.readdirSync(p.guardDir).length) fs.rmdirSync(p.guardDir) } catch { /* displaced files stay */ }
  }
}

export function status(app) {
  const p = appPaths(app)
  const r = shapeRecord(readJson(p.record))
  return { state: r ? r.state : 'none', skip: readJson(p.skip)?.sha || null }
}

// ── CLI ────────────────────────────────────────────────────────────────────
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const argv = process.argv.slice(2)
  const arg = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : undefined }
  const app = path.resolve(process.env.EBIKI_GUARD_APP || path.join(HERE, '..'))
  const port = Number(arg('--port') || process.env.EBIKI_PORT || 3000)
  const run = async () => {
    if (argv.includes('--arm')) { await arm({ app, old: arg('--old'), via: arg('--via') }); return '' }
    if (argv.includes('--armed-new')) { armedNew({ app, sha: arg('--armed-new') }); return '' }
    if (argv.includes('--at-start')) return atStart({ app, splash: argv.includes('--splash'), port })
    if (argv.includes('--watch')) return watch({ app, port, waitRestart: argv.includes('--wait-restart') })
    if (argv.includes('--status')) return JSON.stringify(status(app))
    return 'usage: --arm | --armed-new | --at-start | --watch | --status'
  }
  run().then((out) => { if (out) console.log(out); process.exit(0) }).catch((e) => { log(app, `error: ${String(e?.stack || e).slice(0, 400)}`); console.log('ok'); process.exit(0) })
}
