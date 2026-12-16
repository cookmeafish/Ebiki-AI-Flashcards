// SMOKE RUN: does the BUILT app open its main screens without crashing? Prints PASS or FAIL per screen, exits 1 on
// any failure. Part of the release gate (scripts/release-check.mjs).
//
//   Linux / macOS:   npm run smoke            (or: node scripts/smoke.mjs [--port N])
//   Windows (cmd or PowerShell, from the Ebiki folder):
//                    npm run smoke
//                    node scripts\smoke.mjs --port 3105
//
// Options: --port N (default: a free port; never 3000, the owner's own app), --tree DIR (smoke another copy of the app
// instead of this one), --shots DIR (save a screenshot per screen there), --keep (leave the scratch folder).
//
// What it does, all inside a throwaway temp folder (scripts/scratchTree.mjs): copies the app (git's file list, without
// node_modules, which is linked), builds it (`vite build`, the same optimized build a shortcut launch serves), starts the
// app's own server on that copy with EBIKI_DATA_DIR / EBIKI_ENV_DIR / EBIKI_LOCAL_DIR pointing at empty temp folders
// (a minimal onboarded config.json, no keys), and opens Study, Deck, Legends (without a course, then with the
// Security+ course started) and every Settings pane in Playwright's BUNDLED headless Chromium, muted. Never the
// installed Chrome or Edge (driving them locked the owner's Windows account), never Electron.
// A screen FAILS on: the crash screen (ErrorBoundary), any console error, any page error, any failed request or module
// import, or nothing rendered. Anki is answered by an in-page stand-in (an empty deck) and every request leaving
// localhost gets an empty answer, so the run needs no Anki, no key and no internet, and spends nothing.
import { spawn, spawnSync } from 'child_process'
import fs from 'fs'
import net from 'net'
import os from 'os'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { stageTree, removeTree } from './scratchTree.mjs'
import { parseSmokeArgs, classifyEvent, screenResult, formatResults, smokeVerdict, fakeAnki, OWNER_PORT } from './smokePlan.mjs'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = parseSmokeArgs(process.argv.slice(2))
if (args.errors.length) { for (const e of args.errors) console.error('smoke:', e); process.exit(2) }

const SRC = args.tree ? path.resolve(args.tree) : REPO
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-smoke-'))
const APP = path.join(WORK, 'app')
const DATA = path.join(WORK, 'data')
const ENVDIR = path.join(WORK, 'env')
const LOCAL = path.join(WORK, 'local')
const SHOTS = args.shots ? path.resolve(args.shots) : path.join(WORK, 'shots')
const VITE = (root) => path.join(root, 'node_modules', 'vite', 'bin', 'vite.js')

let server = null
let browser = null
const results = []

async function main() {
  // ── the copy ──────────────────────────────────────────────────────────────
  const nm = fs.existsSync(path.join(SRC, 'node_modules')) ? path.join(SRC, 'node_modules') : path.join(REPO, 'node_modules')
  const n = stageTree(SRC, APP, { nodeModulesFrom: nm })
  console.log(`smoke: copied ${n} files of ${SRC} to ${APP}`)
  for (const d of [DATA, ENVDIR, LOCAL, SHOTS]) fs.mkdirSync(d, { recursive: true })
  fs.writeFileSync(path.join(DATA, 'config.json'), JSON.stringify({
    onboarded: true, appLanguage: 'en', appTheme: 'light', provider: 'anthropic', language: 'Spanish', targetLang: 'English',
  }, null, 2) + '\n')
  const env = { ...process.env, EBIKI_DATA_DIR: DATA, EBIKI_ENV_DIR: ENVDIR, EBIKI_LOCAL_DIR: LOCAL }
  for (const k of ['EBIKI_AUTO_EXIT', 'EBIKI_OPEN', 'EBIKI_EXTRA_HOSTS', 'EBIKI_BUILD_OUT', 'EBIKI_BUILT', 'VITEST']) delete env[k]

  // ── the build ─────────────────────────────────────────────────────────────
  console.log('smoke: building the optimized app (vite build)...')
  const b = spawnSync(process.execPath, [VITE(APP), 'build', '--logLevel', 'warn'], { cwd: APP, env: { ...env, EBIKI_BUILD_OUT: '.ebiki-build' }, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  if (b.status !== 0) {
    results.push(screenResult('build', [`vite build failed (exit ${b.status}): ${tail(b.stderr || b.stdout || String(b.error || ''))}`]))
    return
  }
  results.push(screenResult('build', []))
  // Stamp it the way the server's own background build does, so the server SERVES it (src/server/builtApp.js).
  const { sourceFingerprint, BUILD_DIR, STAMP_FILE } = await import(pathToFileURL(path.join(APP, 'src', 'server', 'builtApp.js')).href)
  const crypto = await import('crypto')
  fs.writeFileSync(path.join(APP, BUILD_DIR, STAMP_FILE), sourceFingerprint(APP, { fs, path, crypto }))

  // ── the server ────────────────────────────────────────────────────────────
  const port = args.port || await freePort()
  if (port === OWNER_PORT) throw new Error('refusing port 3000')
  const logFile = path.join(WORK, 'server.log')
  const log = fs.openSync(logFile, 'w')
  server = spawn(process.execPath, [VITE(APP), '--port', String(port), '--strictPort'], {
    cwd: APP, env: { ...env, EBIKI_BUILT: '1' }, stdio: ['ignore', log, log], windowsHide: true, detached: process.platform !== 'win32',
  })
  let exited = null
  server.on('exit', (code) => { exited = code ?? 'signal' })
  server.on('error', (e) => { exited = e.message })
  const base = `http://localhost:${port}/`
  const ready = await waitFor(async () => {
    if (exited !== null) return 'exited'
    try { const r = await fetch(base, { signal: AbortSignal.timeout(3000) }); return r.ok ? 'ok' : null } catch { return null }
  }, 120000)
  const serverLog = () => { try { return fs.readFileSync(logFile, 'utf8') } catch { return '' } }
  if (ready !== 'ok') {
    results.push(screenResult('server', [`the server did not answer on ${base} (${ready || 'timeout'}): ${tail(serverLog())}`]))
    return
  }
  results.push(screenResult('server', /serving the optimized app/.test(serverLog()) ? [] : [`the server is not serving the build: ${tail(serverLog())}`]))
  console.log(`smoke: server up on ${base}`)

  // ── the browser ───────────────────────────────────────────────────────────
  const chromium = await loadChromium()
  browser = await chromium.launch({ args: ['--mute-audio'] }) // Playwright's bundled Chromium only, never executablePath
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch { /* none */ } })
  const local = new URL(base)
  // Nothing leaves this computer: fonts, AI hosts, Wikimedia, anything not on the smoke server gets an empty answer.
  await context.route((url) => url.hostname !== local.hostname || url.port !== local.port, (route) => route.fulfill({ status: 200, body: '' }))
  await context.route('**/api/anki', async (route) => {
    let body = {}
    try { body = JSON.parse(route.request().postData() || '{}') } catch { /* empty */ }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ result: fakeAnki(body.action, body.params || {}), error: null }) })
  })
  await context.route('**/api/ankiconnect', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
    installed: true, addon: true, configured: true, canInstall: false, ankiRunning: true, ankiMainWindow: true, ankiAwaitingInput: false, ankiDialogs: [], ankiLauncherStuck: false,
  }) }))
  const page = await context.newPage()
  let current = null
  const note = (ev) => { const f = classifyEvent(ev); if (f && current) current.push(f) }
  page.on('console', (m) => note({ kind: 'console', type: m.type(), text: m.text() + locationOf(m) }))
  page.on('pageerror', (e) => note({ kind: 'pageerror', text: String(e?.message || e) }))
  page.on('response', (r) => note({ kind: 'response', status: r.status(), url: r.url() }))
  page.on('requestfailed', (r) => note({ kind: 'requestfailed', url: r.url(), text: r.failure()?.errorText || '' }))

  let shot = 0
  const screen = async (name, act) => {
    current = []
    try {
      await act()
      await page.waitForTimeout(2500) // lazy screens, effects and their requests settle
      const crash = await page.$('[data-ebiki-crash]')
      if (crash) current.push(classifyEvent({ kind: 'crash', text: (await crash.innerText()).replace(/\s+/g, ' ').slice(0, 300) }))
      else {
        const text = await page.evaluate(() => (document.body?.innerText || '').trim().length)
        if (text < 20) current.push(classifyEvent({ kind: 'blank', text: `${text} characters on the page` }))
      }
    } catch (e) { current.push(`could not open: ${String(e?.message || e).split('\n')[0]}`) }
    const f = path.join(SHOTS, `${String(++shot).padStart(2, '0')}-${name.replace(/[^a-z0-9]+/gi, '-')}.png`)
    try { await page.screenshot({ path: f }) } catch { /* page gone */ }
    const r = screenResult(name, current)
    current = null
    results.push(r)
    console.log(`smoke: checked ${name}`) // progress only: PASS/FAIL is printed once, in the summary
    // A crash screen replaces the whole app: reload so the next screen is judged on its own.
    if (!r.ok && await page.$('[data-ebiki-crash]').catch(() => null)) {
      current = []
      await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {})
      await page.waitForSelector(navButton('study'), { timeout: 30000 }).catch(() => {})
      await page.waitForTimeout(2500)
      await closeSettings().catch(() => {})
      current = null
    }
  }
  // With no key the app opens Settings > AI & cost by itself once: close it before driving the screens.
  const closeSettings = async () => {
    if (!(await page.$('.set-side-item'))) return
    await page.getByRole('button', { name: 'Close', exact: true }).first().click({ timeout: 5000 }).catch(() => page.keyboard.press('Escape'))
    await page.waitForSelector('.set-side-item', { state: 'detached', timeout: 5000 }).catch(() => {})
  }
  // The sidebar's buttons by their English names (the config sets English), so the run does not depend on markup
  // details that change between releases.
  const nav = (id) => async () => { await closeSettings(); await page.click(navButton(id), { timeout: 15000 }) }

  await screen('app start', async () => {
    await page.goto(base, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector(`${navButton('study')}, [data-ebiki-crash]`, { timeout: 45000 })
    await page.waitForTimeout(2500)
    await closeSettings()
  })
  await screen('Study', nav('study'))
  await screen('Deck Browser', nav('deck'))
  await screen('Legends (no course)', nav('legends'))
  await screen('Legends (with a course)', async () => {
    await nav('legends')()
    const start = page.getByRole('button', { name: /Make the .+ deck and open it|Open it in /i }).first()
    await start.waitFor({ timeout: 20000 })
    await start.click()
    await page.waitForTimeout(4000) // the deck is made, the course map loads
  })
  // The course's exam practice screen (its own lazy code: the ExamReview / examReview case clash crashed here on Windows).
  await screen('Legends exam practice', async () => {
    // The course home's "More for this course" tile opens it (1.105.0); the screen must then really show.
    await page.locator('[data-extra="exam"]').first().click({ timeout: 15000 })
    await page.waitForSelector('[data-exam-start], [data-exam-run], [data-ebiki-crash]', { timeout: 15000 })
  })
  await screen('Settings', async () => {
    await closeSettings()
    await page.getByRole('button', { name: 'Settings', exact: true }).first().click({ timeout: 15000 })
    await page.waitForSelector('.set-side-item', { timeout: 15000 })
    const panes = await page.$$('.set-side-item')
    if (!panes.length) throw new Error('no Settings panes')
    for (const p of panes) { await p.click(); await page.waitForTimeout(700) }
    await page.keyboard.press('Escape')
  })
}

const NAV_LABEL = { study: 'Study', deck: 'Deck', legends: 'Legends' }
function navButton(id) { return `nav[aria-label="Ebiki"] button[aria-label="${NAV_LABEL[id]}"]` }

function tail(s, n = 1500) { s = String(s || '').trim(); return s.length > n ? '...' + s.slice(-n) : s }
function locationOf(m) { try { const l = m.location(); return l?.url ? ` (${l.url}:${l.lineNumber})` : '' } catch { return '' } }

async function waitFor(fn, ms) {
  const until = Date.now() + ms
  while (Date.now() < until) { const v = await fn(); if (v) return v; await new Promise((r) => setTimeout(r, 500)) }
  return null
}

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer()
    s.unref()
    s.on('error', reject)
    s.listen(0, 'localhost', () => {
      const { port } = s.address()
      s.close(() => (port === OWNER_PORT ? freePort().then(resolve, reject) : resolve(port)))
    })
  })
}

// playwright-core lives OUTSIDE the repo (~/.ebiki-drive, the same place `npm run drive` uses), installed on first run
// with Playwright's own bundled Chromium. package.json gains no dependency.
async function loadChromium() {
  const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
  const entry = path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')
  if (!fs.existsSync(entry)) {
    console.log('smoke: installing playwright-core into', DEPS, '(first run only)')
    fs.mkdirSync(DEPS, { recursive: true })
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
    // Windows runs npm.cmd through a shell; one command string there (args beside shell:true warn DEP0190 on new Node).
    const install = 'install --no-fund --no-audit playwright-core'
    const r = process.platform === 'win32'
      ? spawnSync(`${npm} ${install}`, { cwd: DEPS, stdio: 'inherit', shell: true })
      : spawnSync(npm, install.split(' '), { cwd: DEPS, stdio: 'inherit' })
    if (r.status !== 0 || !fs.existsSync(entry)) throw new Error('could not install playwright-core')
  }
  const { chromium } = await import(pathToFileURL(entry).href)
  if (!fs.existsSync(chromium.executablePath())) {
    console.log("smoke: installing Playwright's bundled Chromium (first run only)")
    const r = spawnSync(process.execPath, [path.join(DEPS, 'node_modules', 'playwright-core', 'cli.js'), 'install', 'chromium'], { stdio: 'inherit' })
    if (r.status !== 0) throw new Error('could not install the bundled Chromium')
  }
  return chromium
}

async function stopServer() {
  if (!server || server.exitCode !== null) return
  const gone = new Promise((r) => server.once('exit', r))
  try {
    if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true })
    else process.kill(-server.pid, 'SIGTERM')
  } catch { try { server.kill('SIGKILL') } catch { /* gone */ } }
  await Promise.race([gone, new Promise((r) => setTimeout(r, 8000))])
}

let cleaned = false
async function cleanup() {
  if (cleaned) return
  cleaned = true
  try { if (browser) await browser.close() } catch { /* closed */ }
  await stopServer()
  if (args.keep) { console.log('smoke: scratch folder kept at', WORK); return }
  try { removeTree(WORK) } catch (e) { console.log('smoke: could not remove', WORK, e.message) }
}
process.on('SIGINT', () => { cleanup().finally(() => process.exit(130)) })

try {
  await main()
} catch (e) {
  results.push(screenResult('smoke run', [String(e?.stack || e)]))
} finally {
  await cleanup()
}
console.log('\n' + formatResults(results))
if (args.shots) console.log('smoke: screenshots in', SHOTS)
process.exit(smokeVerdict(results).ok ? 0 : 1)
