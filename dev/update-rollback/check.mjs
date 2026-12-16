// End-to-end proof of the update rollback (plan docs/plans/2026-12-16-update-rollback.md, Task 7; README here).
// Every scenario runs in its OWN scratch clone of this app with its OWN bare remote, on its own port from 3101, with
// its data, keys and machine-local files in the scratch folder. The real launcher (scripts/launch.sh) applies the
// update; a fake `zenity` answers yes, a fake `xdg-open` hands the URL to Playwright's bundled Chromium (muted), a
// fake `npm install` does nothing (node_modules is LINKED from this repo and must never be written). launchmode.json
// = browser, so Electron never runs. This repository's git state, port 3000 and the owner's data are never touched.
//
//   node dev/update-rollback/check.mjs            all scenarios
//   node dev/update-rollback/check.mjs A C M      only these
//   RB_KEEP=1 ...                                  keep the scratch folders (printed) for a look
import fs from 'fs'
import os from 'os'
import path from 'path'
import http from 'http'
import { spawn, spawnSync, execFileSync } from 'child_process'
import { fileURLToPath, pathToFileURL } from 'url'
import { listAppFiles, linkNodeModules } from '../../scripts/scratchTree.mjs'
import { SH_DEV_CMD } from '../../scripts/update-guard.mjs'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const ROOT = fs.mkdtempSync(path.join(process.env.RB_TMP || os.tmpdir(), 'ebiki-rollback-'))
const BASE = path.join(ROOT, 'base')
const FAKEBIN = path.join(ROOT, 'bin')
const PORT0 = Number(process.env.RB_PORT0 || 3101)
const REAL_NPM = execFileSync('bash', ['-lc', 'command -v npm'], { encoding: 'utf8' }).trim()
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const g = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Rollback Check', '-c', 'user.email=check@example.invalid', ...args], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
const started = [] // { pid } process groups we started

// ── the base repository: this working tree as OLD, each scenario's change as a branch ─────────────────────────────
function buildBase() {
  fs.mkdirSync(BASE, { recursive: true })
  for (const rel of listAppFiles(REPO)) {
    const from = path.join(REPO, rel)
    let st
    try { st = fs.lstatSync(from) } catch { continue }
    if (!st.isFile()) continue
    const to = path.join(BASE, rel)
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.copyFileSync(from, to)
  }
  g(BASE, 'init', '-q', '-b', 'master')
  g(BASE, 'add', '-A')
  g(BASE, 'commit', '-q', '-m', 'old: the version that works')
}
const edit = (rel, fn) => {
  const f = path.join(BASE, rel)
  const before = fs.readFileSync(f, 'utf8')
  const after = fn(before)
  if (after === before) throw new Error(`scenario edit changed nothing in ${rel}`)
  fs.writeFileSync(f, after)
}
const afterImport = (anchor, code) => (s) => {
  if (!s.includes(anchor)) throw new Error(`anchor not found: ${anchor}`)
  return s.replace(anchor, `${anchor}\n${code}\n`)
}
const VITE_ANCHOR = "import { fileURLToPath, pathToFileURL } from 'url'"
const BREAK_CONFIG = afterImport(VITE_ANCHOR, "throw new Error('rollback check: a broken release')")
function branch(name, from, change) {
  g(BASE, 'checkout', '-q', '-B', name, from)
  change()
  g(BASE, 'add', '-A')
  g(BASE, 'commit', '-q', '-m', `new: ${name}`)
  const sha = g(BASE, 'rev-parse', 'HEAD')
  g(BASE, 'checkout', '-q', 'master')
  return sha
}

// ── fake programs on PATH ─────────────────────────────────────────────────────────────────────────────────────────
function writeFakes() {
  fs.mkdirSync(FAKEBIN, { recursive: true })
  const w = (name, body) => { fs.writeFileSync(path.join(FAKEBIN, name), `#!/usr/bin/env bash\n${body}\n`); fs.chmodSync(path.join(FAKEBIN, name), 0o755) }
  w('zenity', 'printf "%s\\n" "$*" >> "$RB_DIR/zenity.log"; exit 0')
  w('xdg-open', 'printf "%s\\n" "$1" >> "$RB_DIR/opened.txt"; exit 0')
  // npm install never runs for real here (node_modules is a set of links into this repo). RB_EDIT_ON_INSTALL: a
  // tracked file the "install" edits (scenario E: a hand edit after the update).
  w('npm', `if [ "$1" = install ]; then
  [ -n "\${RB_EDIT_ON_INSTALL:-}" ] && [ -f "$RB_EDIT_ON_INSTALL" ] && printf '\\nedited by hand\\n' >> "$RB_EDIT_ON_INSTALL"
  exit 0
fi
exec "${REAL_NPM}" "$@"`)
}

// ── one scenario's folder ─────────────────────────────────────────────────────────────────────────────────────────
function makeScenario(id, port) {
  const dir = path.join(ROOT, id)
  const remote = path.join(dir, 'remote.git')
  const app = path.join(dir, 'app')
  fs.mkdirSync(dir, { recursive: true })
  g(ROOT, 'clone', '-q', '--bare', BASE, remote)
  g(dir, 'clone', '-q', remote, app)
  linkNodeModules(path.join(REPO, 'node_modules'), path.join(app, 'node_modules'))
  fs.writeFileSync(path.join(app, 'launchmode.json'), JSON.stringify({ mode: 'browser' }))
  for (const d of ['data', 'local', 'env']) fs.mkdirSync(path.join(dir, d), { recursive: true })
  execFileSync(process.execPath, [path.join(app, 'scripts', 'deps-fingerprint.mjs'), '--stamp'], { cwd: app, stdio: 'ignore' })
  const env = {
    ...process.env,
    PATH: `${FAKEBIN}:${process.env.PATH}`,
    RB_DIR: dir,
    EBIKI_PORT: String(port),
    EBIKI_DATA_DIR: path.join(dir, 'data'),
    EBIKI_LOCAL_DIR: path.join(dir, 'local'),
    EBIKI_ENV_DIR: path.join(dir, 'env'),
    EBIKI_BUILT: '0',
    EBIKI_ROLLBACK_TEST: '1',
    EBIKI_ROLLBACK_POLL_MS: '500',
    // A launcher with no server at the new version: gone for 10 s, or silent (no busy sign) for 20 s.
    EBIKI_ROLLBACK_LAUNCHER_GONE_MS: '10000',
    EBIKI_ROLLBACK_LAUNCHER_QUIET_MS: '20000',
    EBIKI_ROLLBACK_STATUS_FRESH_MS: '8000',
  }
  delete env.EBIKI_OPEN
  delete env.EBIKI_AUTO_EXIT
  delete env.EBIKI_GUARD_APP
  const s = {
    id, dir, app, remote, port, env, old: g(app, 'rev-parse', 'HEAD'),
    head: () => g(app, 'rev-parse', 'HEAD'),
    publish: (sha) => g(remote, 'update-ref', 'refs/heads/master', sha),
    record: () => { try { return JSON.parse(fs.readFileSync(path.join(app, '.update-previous'), 'utf8')) } catch { return null } },
    skip: () => { try { return JSON.parse(fs.readFileSync(path.join(app, '.update-skip'), 'utf8')).sha } catch { return null } },
    log: () => { try { return fs.readFileSync(path.join(app, 'logs', 'update.log'), 'utf8') } catch { return '' } },
    devLog: () => { try { return fs.readFileSync(path.join(app, 'logs', 'dev.log'), 'utf8') } catch { return '' } },
    opened: () => { try { return fs.readFileSync(path.join(dir, 'opened.txt'), 'utf8').split('\n').filter(Boolean) } catch { return [] } },
    zenity: () => { try { return fs.readFileSync(path.join(dir, 'zenity.log'), 'utf8') } catch { return '' } },
  }
  return s
}

// The real launcher, as a shortcut runs it (detached: its server and watcher outlive it).
// A shortcut click while another launcher still holds the lock is a FOLLOWER (it skips the update question and the
// guard's start check), so each launch here first waits until no launcher of this app folder runs.
const launchersRunning = (s) => String(spawnSync('ps', ['-eo', 'args='], { encoding: 'utf8' }).stdout || '').split('\n').some((a) => a.includes(path.join(s.app, 'scripts', 'launch.sh')))
async function launch(s, extraEnv = {}) {
  await waitFor('no other launcher running', () => !launchersRunning(s), 3 * MIN)
  return launchNow(s, extraEnv)
}
function launchNow(s, extraEnv = {}) {
  const child = spawn('bash', [path.join(s.app, 'scripts', 'launch.sh')], { cwd: s.app, env: { ...s.env, ...extraEnv }, detached: true, stdio: 'ignore' })
  started.push(child.pid)
  // Not unref'd: awaiting its exit must keep this process alive (its own children are detached from it).
  return new Promise((resolve) => child.on('exit', resolve))
}
// A server started the way the launcher starts it (the in-app and already-running scenarios begin with one).
// The command is the shared one (SH_DEV_CMD: the shell opens dev.log itself, as every starter does).
function startServerAt(s) {
  fs.mkdirSync(path.join(s.app, 'logs'), { recursive: true })
  const devLog = path.join(s.app, 'logs', 'dev.log')
  fs.writeFileSync(devLog, `[ebiki-start] ${s.head()} ${new Date().toISOString()}\n`)
  const child = spawn('sh', ['-c', SH_DEV_CMD], { cwd: s.app, env: { ...s.env, EBIKI_AUTO_EXIT: '1', EBIKI_DEVLOG: devLog }, detached: true, stdio: 'ignore' })
  started.push(child.pid)
  child.unref()
  return child.pid
}
function request(port, method, p, body) {
  return new Promise((resolve) => {
    const data = body == null ? null : JSON.stringify(body)
    const req = http.request({ host: 'localhost', port, path: p, method, timeout: 700000, headers: data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {} }, (res) => {
      let b = ''
      res.on('data', (d) => { b += d })
      res.on('end', () => { let j = null; try { j = JSON.parse(b) } catch { /* */ } resolve({ status: res.statusCode, json: j }) })
    })
    req.on('error', () => resolve(null))
    req.on('timeout', () => { req.destroy(); resolve(null) })
    if (data) req.write(data)
    req.end()
  })
}
const serverSha = async (port) => (await request(port, 'GET', '/api/update?local=1'))?.json?.current || null
async function waitFor(what, fn, ms) {
  const end = Date.now() + ms
  for (;;) {
    let v
    try { v = await fn() } catch { v = false }
    if (v) return v
    if (Date.now() > end) throw new Error(`timed out waiting for: ${what}`)
    await sleep(500)
  }
}
// Our processes only: everything whose command line or working folder is inside this scenario's folder.
function killIn(dir, sig = 'SIGKILL') {
  const ps = spawnSync('ps', ['-eo', 'pid=,args='], { encoding: 'utf8' })
  for (const line of String(ps.stdout || '').split('\n')) {
    const m = line.trim().match(/^(\d+)\s+(.*)$/)
    if (!m) continue
    const pid = Number(m[1])
    if (pid === process.pid) continue
    let cwd = ''
    try { cwd = fs.realpathSync(`/proc/${pid}/cwd`) } catch { /* */ }
    if (m[2].includes(dir) || cwd === dir || cwd.startsWith(dir + path.sep)) { try { process.kill(pid, sig) } catch { /* gone */ } }
  }
}
// The node process serving the port (the dev server itself), for the "killed from Task Manager" scenario.
const portOwner = (port) => Number(String(spawnSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], { encoding: 'utf8' }).stdout || '').trim().split(/\s+/)[0]) || null

// ── the page (Playwright's bundled Chromium only, muted) ──────────────────────────────────────────────────────────
let browser = null
async function chromium() {
  const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
  const entry = path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')
  if (!fs.existsSync(entry)) throw new Error('playwright-core not found in ~/.ebiki-drive (run `npm run smoke` once to install it)')
  const { chromium: c } = await import(pathToFileURL(entry).href)
  return c
}
async function openPage(s, { route } = {}) {
  if (!browser) browser = await (await chromium()).launch({ args: ['--mute-audio'] }) // never executablePath
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 } })
  await ctx.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch { /* */ } })
  if (route) await ctx.route(route.pattern, route.handler)
  const page = await ctx.newPage()
  const posts = []
  page.on('request', (r) => { if (r.url().includes('/api/update-health') && r.method() === 'POST') posts.push(r.postData()) })
  await page.goto(`http://localhost:${s.port}/`).catch(() => {})
  return { page, ctx, posts }
}

// ── scenarios ─────────────────────────────────────────────────────────────────────────────────────────────────────
const S = {}
const MIN = 60000
const rolledBackTo = async (s, sha, newSha) => {
  await waitFor('HEAD back at the old version', () => s.head() === sha, 6 * MIN)
  await waitFor('the pin', () => s.skip() === newSha, MIN)
  await waitFor('the old version answering', async () => (await serverSha(s.port)) === sha.slice(0, 7), 4 * MIN)
}
const notRolledBack = (s, newSha) => { if (s.head() !== newSha) throw new Error(`HEAD moved to ${s.head().slice(0, 7)}`); if (s.skip()) throw new Error('pinned') }

S.A = {
  what: 'vite.config.js throws at load: rolled back, pinned, the old version answers (F: the pin holds, a newer release is offered)',
  make: () => {
    const NEW = branch('sc-A', 'master', () => edit('vite.config.js', BREAK_CONFIG))
    const NEWER = branch('sc-F', NEW, () => edit('vite.config.js', (t) => t.replace("\nthrow new Error('rollback check: a broken release')\n", '\n')))
    return { NEW, NEWER }
  },
  run: async (s, { NEW, NEWER }) => {
    s.publish(NEW)
    await launch(s)
    await rolledBackTo(s, s.old, NEW)
    if (!/rolling back: 2 failed starts in a row/.test(s.log())) throw new Error('no "rolling back" line')
    // The second failure is the GUARD'S OWN retry, and its Vite output reached dev.log (on Windows it once did not:
    // the retry read as a kill and nothing rolled back). Both starts must be judged from their fatal output.
    if (!/retrying the start once/.test(s.log())) throw new Error('the guard never retried the start (the retry path went untested)')
    const fatal = s.log().match(new RegExp(`start at ${NEW.slice(0, 7)}: (exitBeforeListen|crashAfterListen) \\(fatal`, 'g')) || []
    if (fatal.length < 2) throw new Error(`expected both starts judged from a fatal error in dev.log, saw ${fatal.length}`)
    if (new RegExp(`start at ${NEW.slice(0, 7)}: inconclusive`).test(s.log())) throw new Error('a start of the broken release was inconclusive')
    // F: the pinned release is not offered again...
    await launch(s)
    await waitFor('"not offered" in update.log', () => /not offered: release/.test(s.log()), 2 * MIN)
    // ...the rollback was told once...
    if (!/ln_rolledBack|went back/.test(s.zenity()) && !/told the user: ln_rolledBack/.test(s.log())) throw new Error('the rollback was never told')
    // ...and a newer release is.
    s.publish(NEWER)
    killIn(s.app)
    await waitFor('port free', async () => !(await serverSha(s.port)), MIN)
    await launch(s)
    await waitFor('the newer release applied', () => s.head() === NEWER, 3 * MIN)
    return 'F: pinned release not offered; newer one offered and applied'
  },
}
S.B = {
  what: 'a healthy release that is slow to listen (20 s): not rolled back, probation passes',
  make: () => ({ NEW: branch('sc-B', 'master', () => edit('vite.config.js', afterImport(VITE_ANCHOR, 'await new Promise((r) => setTimeout(r, 20000))'))) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    const l = launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    await openPage(s)
    await waitFor('probation passed', () => /probation passed/.test(s.log()) && !s.record(), 6 * MIN)
    await l
    notRolledBack(s, NEW)
  },
}
S.C = {
  what: 'the page throws in render: one clean reload, then rolled back',
  make: () => ({ NEW: branch('sc-C', 'master', () => edit('src/App.jsx', afterImport('export default function App() {', "  throw new Error('rollback check: a render crash')"))) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    const { posts } = await openPage(s)
    await rolledBackTo(s, s.old, NEW)
    const crashes = posts.filter((p) => /"crash"/.test(p || '')).length
    if (crashes < 2) throw new Error(`expected 2 crash posts (one clean reload between), saw ${crashes}`)
  },
}
S.D = {
  what: 'offline after the update, and slow: not rolled back',
  make: () => ({ NEW: branch('sc-D', 'master', () => edit('vite.config.js', afterImport(VITE_ANCHOR, 'await new Promise((r) => setTimeout(r, 20000))'))) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    const l = launch(s)
    await waitFor('the update applied', () => s.head() === NEW, 3 * MIN)
    fs.renameSync(s.remote, s.remote + '.offline')
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    await openPage(s)
    await waitFor('probation passed', () => /probation passed/.test(s.log()) && !s.record(), 6 * MIN)
    await l
    notRolledBack(s, NEW)
  },
}
S.E = {
  what: 'a tracked file edited after the update: rollback refused, the manual line',
  make: () => ({ NEW: branch('sc-E', 'master', () => edit('vite.config.js', BREAK_CONFIG)) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    await launch(s, { RB_EDIT_ON_INSTALL: path.join(s.app, 'README.md') })
    await waitFor('rollback refused', () => /rollback refused: tracked files changed: README\.md/.test(s.log()), 4 * MIN)
    notRolledBack(s, NEW)
    if (s.record()?.state !== 'manual') throw new Error('record not manual')
    await launch(s)
    await waitFor('the manual line told', () => /told the user: ln_rollbackManual/.test(s.log()), 2 * MIN)
  },
}
// Built from parts so the repo's import scan (src/pathCase.test.js) does not read it as a real import of this file.
const MISSING_IMPORT = ['import', "'./rollback-check-missing.js'"].join(' ')
S.G = {
  what: 'a lazy screen whose chunk fails only when opened: the chunk sweep catches it, rolled back',
  make: () => ({ NEW: branch('sc-G', 'master', () => edit('src/features/leech-doctor/LeechScreen.jsx', (t) => `${MISSING_IMPORT}\n${t}`)) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    const { posts } = await openPage(s)
    await rolledBackTo(s, s.old, NEW)
    if (!posts.some((p) => /"chunk"/.test(p || ''))) throw new Error('no chunk crash was posted')
  },
}
S.H = {
  what: 'in-app update (POST /api/update), the page closes and the launcher reopens: the watcher sees the new server fail, rolled back',
  make: () => ({ NEW: branch('sc-H', 'master', () => edit('vite.config.js', BREAK_CONFIG)) }),
  run: async (s, { NEW }) => {
    const pid = startServerAt(s)
    await waitFor('the old server', async () => (await serverSha(s.port)) === s.old.slice(0, 7), 3 * MIN)
    s.publish(NEW)
    const r = await request(s.port, 'POST', '/api/update', {})
    if (!r?.json?.ok) throw new Error(`update POST: ${JSON.stringify(r?.json)}`)
    if (s.head() !== NEW) throw new Error('HEAD did not move')
    try { process.kill(-pid, 'SIGTERM') } catch { /* */ }
    await waitFor('the watcher saw the old server stop', () => /the old server stopped; waiting for the restart/.test(s.log()), 2 * MIN)
    launch(s)
    await rolledBackTo(s, s.old, NEW)
  },
}
S.I = {
  what: 'already running while the launcher applies the update: the old server\'s "ok" never counts, the next start decides',
  make: () => ({ NEW: branch('sc-I', 'master', () => edit('vite.config.js', BREAK_CONFIG)) }),
  run: async (s, { NEW }) => {
    const pid = startServerAt(s)
    await waitFor('the old server', async () => (await serverSha(s.port)) === s.old.slice(0, 7), 3 * MIN)
    s.publish(NEW)
    await launch(s)
    if (s.head() !== NEW) throw new Error('the launcher did not apply the update')
    const ok = await request(s.port, 'POST', '/api/update-health', { kind: 'ok' })
    if (ok?.status !== 204) throw new Error('the old server refused the ok')
    try { process.kill(-pid, 'SIGTERM') } catch { /* */ }
    await waitFor('port free', async () => !(await serverSha(s.port)), MIN)
    if (/probation passed/.test(s.log())) throw new Error('the old server\'s ok counted')
    launch(s)
    await rolledBackTo(s, s.old, NEW)
  },
}
S.J = {
  what: 'a logged "(kept running)" rejection, then SIGTERM and a SIGKILL of node: not rolled back',
  make: () => ({ NEW: branch('sc-J', 'master', () => edit('vite.config.js', afterImport(VITE_ANCHOR, "setTimeout(() => { Promise.reject(new Error('rollback check: harmless')) }, 3000)"))) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    await launch(s)
    await waitFor('the new server', async () => (await serverSha(s.port)) === NEW.slice(0, 7), 3 * MIN)
    await waitFor('the harmless rejection logged', () => /unhandled rejection \(kept running\)/.test(s.devLog()), MIN)
    process.kill(portOwner(s.port), 'SIGTERM')
    await waitFor('exit line', () => /\[ebiki-exit\]/.test(s.devLog()), MIN)
    await sleep(3000)
    await launch(s)
    await waitFor('the new server again', async () => (await serverSha(s.port)) === NEW.slice(0, 7), 3 * MIN)
    process.kill(portOwner(s.port), 'SIGKILL')
    await waitFor('exit line', () => /\[ebiki-exit\]/.test(s.devLog()), MIN)
    await sleep(5000)
    notRolledBack(s, NEW)
    if (s.record()?.state !== 'probation') throw new Error(`record ${s.record()?.state}`)
    return `starts: ${(s.record().starts || []).map((x) => x.kind).join(', ')}`
  },
}
S.K = {
  what: 'the release writes the marker of a conversion older builds refuse, then crashes: not rolled back, manual line',
  make: () => ({
    NEW: branch('sc-K', 'master', () => {
      edit('vite.config.js', afterImport(VITE_ANCHOR, "fs.writeFileSync(path.join(process.env.EBIKI_DATA_DIR, 'rb-conv.marker'), 'x')\nthrow new Error('rollback check: a broken release')"))
      edit('src/server/dataConversions.js', (t) => t.replace(/\n\]\s*$/, "\n  {\n    id: 'rb-conv',\n    marker: 'rb-conv.marker',\n    olderBuild: 'refuses',\n  },\n]\n"))
    }),
  }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    await launch(s)
    await waitFor('rollback refused', () => /rollback refused: data converted during probation: rb-conv/.test(s.log()), 4 * MIN)
    notRolledBack(s, NEW)
    if (s.record()?.state !== 'manual') throw new Error('record not manual')
  },
}
S.L = {
  what: 'in-app update whose NEW launch.sh exits after its first lines: no server at new, the guard rolls back, the old launcher opens the app',
  make: () => ({ NEW: branch('sc-L', 'master', () => edit('scripts/launch.sh', afterImport('PORT="${EBIKI_PORT:-3000}"', 'exit 0'))) }),
  run: async (s, { NEW }) => {
    const pid = startServerAt(s)
    await waitFor('the old server', async () => (await serverSha(s.port)) === s.old.slice(0, 7), 3 * MIN)
    s.publish(NEW)
    const r = await request(s.port, 'POST', '/api/update', {})
    if (!r?.json?.ok) throw new Error(`update POST: ${JSON.stringify(r?.json)}`)
    try { process.kill(-pid, 'SIGTERM') } catch { /* */ }
    await waitFor('the watcher saw the old server stop', () => /the old server stopped; waiting for the restart/.test(s.log()), 2 * MIN)
    await launch(s) // the NEW launcher: exits at once
    await waitFor('launcher failure seen', () => /no server at the new version started: the launcher failed/.test(s.log()), 2 * MIN)
    await rolledBackTo(s, s.old, NEW)
  },
}
S.M = {
  what: 'one lazy chunk answers 504 once, then loads: NOT a failure, probation passes',
  make: () => ({ NEW: branch('sc-M', 'master', () => edit('README.md', (t) => `${t}\n`)) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    const l = launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    let served504 = 0
    const { posts } = await openPage(s, {
      route: {
        pattern: '**/src/components/ModeStudio.jsx*',
        handler: (route) => { if (!served504) { served504++; return route.fulfill({ status: 504, body: 'Outdated Optimize Dep' }) } return route.continue() },
      },
    })
    await waitFor('probation passed', () => /probation passed/.test(s.log()) && !s.record(), 6 * MIN)
    await l
    notRolledBack(s, NEW)
    if (!served504) throw new Error('the 504 was never served')
    if (posts.some((p) => /"crash"/.test(p || ''))) throw new Error('a crash was posted')
    return 'one 504 served, absorbed'
  },
}

// Review fixes (2026-12-16): blockers 1 to 3 as far as Linux can stage them.
S.N = {
  what: 'a rollback stops only THIS folder\'s app window: a sibling folder whose name starts the same keeps running',
  make: () => ({ NEW: branch('sc-N', 'master', () => edit('vite.config.js', BREAK_CONFIG)) }),
  run: async (s, { NEW }) => {
    // Two stand-in "app windows" (only their command lines matter): ours, and one in "<app>-dev".
    const fake = (dir) => {
      const exe = path.join(dir, 'node_modules', 'electron', 'dist', 'electron')
      const c = spawn('bash', ['-c', `exec -a ${JSON.stringify(exe + ' --app-window')} sleep 600`], { detached: true, stdio: 'ignore' })
      started.push(c.pid); c.unref(); return c.pid
    }
    const sibling = `${s.app}-dev`
    fs.mkdirSync(sibling, { recursive: true })
    const mine = fake(s.app)
    const theirs = fake(sibling)
    await sleep(500)
    s.publish(NEW)
    await launch(s)
    await rolledBackTo(s, s.old, NEW)
    const alive = (pid) => { try { process.kill(pid, 0); return true } catch { return false } }
    try {
      if (alive(mine)) throw new Error('this folder\'s app window was not stopped')
      if (!alive(theirs)) throw new Error('the sibling folder\'s app window was stopped')
    } finally { try { process.kill(theirs, 'SIGKILL') } catch { /* */ } }
    return 'own window stopped, "<app>-dev" untouched'
  },
}
S.O = {
  what: 'in-app update whose launcher is slow but busy (status updates for 27 s, past the 20 s quiet limit): never "launcher failed"',
  make: () => ({
    NEW: branch('sc-O', 'master', () => edit('scripts/launch.sh', afterImport('PORT="${EBIKI_PORT:-3000}"', 'for i in 1 2 3 4 5 6 7 8 9; do touch "$APP/.app-status"; sleep 3; done'))),
  }),
  run: async (s, { NEW }) => {
    const pid = startServerAt(s)
    await waitFor('the old server', async () => (await serverSha(s.port)) === s.old.slice(0, 7), 3 * MIN)
    s.publish(NEW)
    const r = await request(s.port, 'POST', '/api/update', {})
    if (!r?.json?.ok) throw new Error(`update POST: ${JSON.stringify(r?.json)}`)
    try { process.kill(-pid, 'SIGTERM') } catch { /* */ }
    await waitFor('the watcher saw the old server stop', () => /the old server stopped; waiting for the restart/.test(s.log()), 2 * MIN)
    // The app window's restart: the busy launcher runs in the background while the window is "closed".
    const l = launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    await openPage(s)
    await waitFor('probation passed', () => /probation passed/.test(s.log()) && !s.record(), 6 * MIN)
    await l
    notRolledBack(s, NEW)
    if (/launcher failed/.test(s.log())) throw new Error('a busy launcher was counted as failed')
  },
}
S.P = {
  what: 'offline fonts and a cold-start 504 of the app\'s entry module: the boot watchdog reloads, nothing is posted, probation passes',
  make: () => ({ NEW: branch('sc-P', 'master', () => edit('README.md', (t) => `${t}\n\n`)) }),
  run: async (s, { NEW }) => {
    s.publish(NEW)
    const l = launch(s)
    await waitFor('the app opened', () => s.opened().length > 0, 3 * MIN)
    let served504 = 0
    let fontsBlocked = 0
    const { page, posts } = await openPage(s, {
      route: {
        pattern: (url) => /fonts\.(googleapis|gstatic)\.com|\/src\/main\.jsx/.test(String(url)),
        handler: (route) => {
          if (/fonts\./.test(route.request().url())) { fontsBlocked++; return route.abort('internetdisconnected') }
          if (!served504) { served504++; return route.fulfill({ status: 504, body: 'Outdated Optimize Dep' }) }
          return route.continue()
        },
      },
    })
    await waitFor('the page rendered after the watchdog reload', async () => (await page.evaluate(() => document.getElementById('root')?.childElementCount || 0).catch(() => 0)) > 0, 2 * MIN)
    await waitFor('probation passed', () => /probation passed/.test(s.log()) && !s.record(), 6 * MIN)
    await l
    notRolledBack(s, NEW)
    if (!served504) throw new Error('the 504 was never served')
    if (!fontsBlocked) throw new Error('the font requests were never blocked')
    if (posts.some((p) => /"crash"/.test(p || ''))) throw new Error(`a crash was posted: ${posts.join(' ')}`)
    return `one entry 504 and ${fontsBlocked} blocked font requests absorbed`
  },
}

// ── run ───────────────────────────────────────────────────────────────────────────────────────────────────────────
async function main() {
  const only = process.argv.slice(2).map((a) => a.toUpperCase())
  const ids = Object.keys(S).filter((id) => !only.length || only.includes(id))
  console.log(`scratch: ${ROOT}`)
  buildBase()
  writeFakes()
  const made = {}
  for (const id of ids) made[id] = S[id].make()
  const results = {}
  let port = PORT0
  const queue = ids.map((id) => ({ id, port: port++ }))
  const CONC = Number(process.env.RB_CONCURRENCY || 4)
  const worker = async () => {
    for (;;) {
      const job = queue.shift()
      if (!job) return
      const t0 = Date.now()
      let s
      try {
        if (await serverSha(job.port) || portOwner(job.port)) throw new Error(`port ${job.port} is busy`)
        s = makeScenario(job.id, job.port)
        const note = await S[job.id].run(s, made[job.id])
        results[job.id] = { ok: true, note: note || '', s: Math.round((Date.now() - t0) / 1000) }
      } catch (e) {
        results[job.id] = { ok: false, note: String(e.message || e), s: Math.round((Date.now() - t0) / 1000), log: s ? s.log().split('\n').slice(-25).join('\n') : '' }
      } finally {
        if (s) { killIn(s.dir); await sleep(500); killIn(s.dir) }
      }
      console.log(`${results[job.id].ok ? 'PASS' : 'FAIL'} ${job.id} (${results[job.id].s}s): ${S[job.id].what}${results[job.id].note ? `\n     ${results[job.id].note}` : ''}`)
      if (!results[job.id].ok && results[job.id].log) console.log(results[job.id].log.split('\n').map((l) => `     | ${l}`).join('\n'))
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONC, queue.length) }, worker))
  const failed = ids.filter((id) => !results[id]?.ok)
  console.log(failed.length ? `FAILED: ${failed.join(', ')}` : 'ALL PASS')
  return failed.length ? 1 : 0
}

let code = 1
try { code = await main() } catch (e) { console.error(e) } finally {
  try { if (browser) await browser.close() } catch { /* */ }
  killIn(ROOT)
  for (const pid of started) { try { process.kill(-pid, 'SIGKILL') } catch { /* gone */ } }
  if (!process.env.RB_KEEP) { await sleep(1000); killIn(ROOT); fs.rmSync(ROOT, { recursive: true, force: true }) }
}
process.exit(code)
