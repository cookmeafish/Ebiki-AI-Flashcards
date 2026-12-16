// THE ANKI MIRROR AGREES WITH ANKI (card store Phase 2, Task D; plan docs/plans/2026-12-16-card-store-phase2-mirror.md).
// Starts the fake AnkiConnect (dev/fake-anki/server.mjs), then the real dev server pointed at it (EBIKI_ANKI_PORT) on
// invented, temporary data and local folders, waits for the mirror's first refresh, and drives the real app in
// Playwright's bundled Chromium (muted, every AI host stubbed): the Deck tab (edit a card, add one), then Study (answer
// cards, record them in Anki). Then it waits and reads logs/anki-mirror.log: PASS = zero `diff` lines.
//   node dev/fake-anki/mirror-check.mjs [--port 3004] [--anki-port 8799] [--shots dir]
// Never port 3000 or 3001 (the owner's app and the agent server). Exit 1 on a FAIL.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { startFakeAnki } from './server.mjs'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def }
const PORT = Number(arg('--port', 3004))
const ANKI_PORT = Number(arg('--anki-port', 8799))
if (PORT === 3000 || PORT === 3001) { console.error('ports 3000 and 3001 are not for checks'); process.exit(2) }
const SHOTS = arg('--shots', fs.mkdtempSync(path.join(os.tmpdir(), 'mirror-check-shots-')))
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const URL0 = `http://localhost:${PORT}/`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 300) { const end = Date.now() + ms; while (Date.now() < end) { try { if (await fn()) return true } catch {} await sleep(step) } return false }
const results = []
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`) }
let shotN = 0
const shot = async (page, label) => { const f = path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${label}.png`); await page.screenshot({ path: f }).catch(() => {}); return f }

// ── invented data folder: one language record on the fake deck ─────────────────────────────────────────────────────
const DECK = 'Shadow Spanish'
const MODE = {
  id: 5151, name: 'Shadow Record', type: 'language', ankiDeck: DECK, description: 'Harbor words in Spanish', fields: {}, teachStyle: 'language',
  studyRules: { studyLanguage: 'Spanish', quizLanguage: '', questionsPerCard: 1, cardsAtOnce: 3, questionLadder: true, wordHints: false, grammarFeedback: false, learnMoment: false, accentDrill: false, adaptive: false },
}
const FAKE_KEY = ['sk', 'ant', 'mirror', 'invented', 'key'].join('-') + '0'.repeat(40) // shaped like one, never sent
function makeFolders() {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'mirror-check-data-'))
  const put = (rel, v) => { const f = path.join(data, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2)) }
  put('config.json', { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'study', intelligence: 'normal', lastModelCheck: Date.now(), studyAutoSync: true, studyAutoSyncMinutes: 5, showTokenUsage: false, factCheck: false })
  put(`modes/${MODE.name}/config.json`, MODE)
  put('modes/_meta.json', { activeModeId: MODE.id })
  put('modes/.deck-records.json', { done: true, at: new Date().toISOString(), report: [] })
  const env = fs.mkdtempSync(path.join(os.tmpdir(), 'mirror-check-env-'))
  fs.writeFileSync(path.join(env, '.env'), `VITE_ANTHROPIC_API_KEY=${FAKE_KEY}\n`)
  const local = fs.mkdtempSync(path.join(os.tmpdir(), 'mirror-check-local-'))
  return { data, env, local }
}

// ── the AI stub (Anthropic Messages shape): questions from the card, every answer graded right ─────────────────────
const meaningOf = (back) => (String(back).match(/Traducción:\s*([^<\n]+)/) || [])[1]?.trim() || ''
let fake = null
const frontOfMeaning = (meaning) => { for (const n of fake.anki.notes.values()) if (meaningOf(n.fields.Back) === meaning) return n.fields.Front; return null }
function aiReply(system, user) {
  const sys = String(system || ''), u = String(user || '')
  const front = (u.match(/Card front: "([^"]+)"/) || [])[1]?.trim()
  const note = [...fake.anki.notes.values()].find((n) => n.fields.Front === front)
  const meaning = note ? meaningOf(note.fields.Back) : 'thing'
  if (/generate structured flashcard quiz questions/i.test(sys)) {
    const n = Number((u.match(/Return a JSON array of exactly (\d+) objects/) || [])[1]) || 1
    const q = { question: `Translate to Spanish: '${meaning}'`, type: 'recall', hint1: `A harbor word for ${meaning}`, hint2: null, acceptedAnswers: [front || 'x'], goal: 'word', choices: [front || 'x', 'lento', 'pesado', 'oscuro'], answerIdx: 0, pose: 'default' }
    return JSON.stringify(Array.from({ length: n }, () => q))
  }
  if (/review flashcard quiz questions before a learner sees them/i.test(sys)) return JSON.stringify([0, 1, 2, 3, 4].map((i) => ({ i, ok: true })))
  if (/check multiple-choice options before a learner sees them/i.test(sys)) return '{"flagged": []}'
  if (/^Evaluate ALL answers for this flashcard/.test(u)) return JSON.stringify([{ correct: true, feedback: 'Right.', notes: [] }])
  if (/You write multiple-choice options for a quiz question/i.test(sys)) return JSON.stringify({ choices: [front || 'x', 'faro', 'fardo', 'fango'], answerIdx: 0 })
  if (/pose/i.test(sys)) return 'default'
  return '{}'
}

// ── keep the worktree as it was: the log this run reads, and the app-folder files a server on another data folder writes
const PARKED = ['.local-sync', '.local-offline', 'player.json', 'logs/token-usage.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-mirror-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restore = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restore)

const folders = makeFolders()
const LOG = path.join(folders.local, 'logs', 'anki-mirror.log') // the mirror log follows EBIKI_LOCAL_DIR
fake = await startFakeAnki({ port: ANKI_PORT })
console.log(`fake AnkiConnect on ${ANKI_PORT}, ${fake.anki.cards.size} invented cards; app on ${PORT}; shots ${SHOTS}`)
const serverLog = []
const server = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'], {
  cwd: APP, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, EBIKI_DATA_DIR: folders.data, EBIKI_ENV_DIR: folders.env, EBIKI_LOCAL_DIR: folders.local, EBIKI_ANKI_PORT: String(ANKI_PORT), EBIKI_MIRROR_START_MS: '3000', EBIKI_BUILT: '0', BROWSER: 'none' },
})
server.on('error', () => {})
for (const s of [server.stdout, server.stderr]) s.on('data', (d) => { for (const line of String(d).split('\n')) if (/Anki mirror/.test(line)) { serverLog.push(line.trim()); console.log('  server:', line.trim()) } })
const status = async () => (await fetch(`${URL0}api/anki-mirror/status`)).json()
const comparisons = new Set() // distinct compares the server reported (status.last), so a pass is never vacuous
let browser = null
try {
  check(await waitFor(async () => (await fetch(URL0)).ok, 90000), 'the dev server starts')
  check(await waitFor(async () => !!(await status()).key, 90000, 1000), 'the mirror made its first refresh')
  const st0 = await status()
  console.log('  mirror:', JSON.stringify({ key: st0.key, counts: st0.counts }))
  check(st0.counts?.cards === fake.anki.cards.size && st0.counts?.notes === fake.anki.notes.size, `the mirror holds every card and note (${st0.counts?.cards}/${fake.anki.cards.size}, ${st0.counts?.notes}/${fake.anki.notes.size})`)
  const watch = setInterval(async () => { try { const s = await status(); if (s.last) comparisons.add(`${s.last.at}:${s.last.action}:${s.last.status}`) } catch {} }, 1000)

  browser = await chromium.launch({ headless: true, args: ['--mute-audio'] })
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } })
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  const external = new Set()
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (url.hostname === 'localhost') return route.continue()
    if (url.hostname === 'api.anthropic.com') {
      if (url.pathname.startsWith('/v1/models')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'claude-opus-5-5' }] }) })
      let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
      const user = typeof b.messages?.[0]?.content === 'string' ? b.messages[0].content : (b.messages?.[0]?.content || []).map((c) => c.text || '').join('')
      const sys = Array.isArray(b.system) ? b.system.map((x) => x.text || '').join('') : b.system
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'msg_mirror', type: 'message', role: 'assistant', model: b.model, content: [{ type: 'text', text: aiReply(sys, user) }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 10 } }) })
    }
    external.add(url.host)
    return route.abort()
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.goto(URL0, { waitUntil: 'domcontentloaded' })
  check(await waitFor(async () => (await page.locator('text=Talk to Ebi').count()) > 0, 60000), 'the app loads')
  await sleep(2000)

  // ── DECK: edit a card, then add one ──────────────────────────────────────────────────────────────────────────────
  await page.click('nav [aria-label="Deck"]', { timeout: 10000 }).catch(() => {})
  const rowsShown = await waitFor(async () => (await page.getByRole('button', { name: 'Edit', exact: true }).count()) > 0, 20000)
  check(rowsShown, 'the Deck tab lists the fake deck')
  await shot(page, 'deck')
  if (rowsShown) {
    await page.getByRole('button', { name: 'Edit', exact: true }).first().click() // the newest card's row
    await sleep(600)
    const areas = page.locator('main textarea')
    const n = await areas.count()
    let edited = false
    for (let i = 0; i < n; i++) {
      const v = await areas.nth(i).inputValue()
      if (/Traducción:/.test(v)) { await areas.nth(i).fill(`${v}\nEjemplo: La marea sube.`); edited = true; break }
    }
    await page.getByRole('button', { name: 'Save', exact: true }).first().click().catch(() => {})
    check(edited && await waitFor(() => [...fake.anki.notes.values()].some((n) => /La marea sube/.test(n.fields.Back)), 15000), 'editing a card on the Deck tab reached Anki')
    await shot(page, 'deck-edited')
  }
  await sleep(11000) // the page reports each read at most once per 10 s: let the next ones through
  await page.getByRole('button', { name: '+ Add card' }).click().catch(() => {})
  await sleep(600)
  const before = fake.anki.notes.size
  const areas = page.locator('main textarea')
  await areas.nth(0).fill('faro')
  await areas.nth(1).fill('Traducción: lighthouse')
  await page.getByRole('button', { name: `Add to ${DECK}` }).click().catch(() => {})
  check(await waitFor(() => fake.anki.notes.size === before + 1, 15000), 'adding a card on the Deck tab reached Anki')
  await shot(page, 'deck-added')
  await sleep(11000)
  // a reload of the Deck tab reads the deck again (findCards + cardsInfo + notesInfo after the add)
  await page.click('nav [aria-label="Study"]').catch(() => {})
  await sleep(1500)
  await page.click('nav [aria-label="Deck"]').catch(() => {})
  await sleep(4000)

  // ── STUDY: answer cards and record them in Anki ────────────────────────────────────────────────────────────────
  // A celebration (the streak modal after the first card added) covers the screen: close it first.
  const dismiss = async () => { for (let i = 0; i < 3; i++) { const c = page.getByRole('button', { name: /^continue$/i }); if (await c.count() && await c.first().isVisible()) { await c.first().click().catch(() => {}); await sleep(700) } else break } }
  await dismiss()
  await page.click('nav [aria-label="Study"]').catch(() => {})
  await sleep(800)
  await dismiss()
  await sleep(800)
  const now = page.getByRole('button', { name: /study now/i })
  if (await now.count()) await now.first().click()
  await sleep(1500)
  const start = page.getByRole('button', { name: /^(▶\s*)?start/i })
  if (await start.count()) await start.first().click()
  const box = async () => { for (const sel of ['main input[placeholder^="Type your answer"]', 'main input[placeholder^="Try Again"]', 'main textarea[placeholder^="Type your answer"]']) { const el = await page.$(sel); if (el && await el.isVisible()) return el } return null }
  const started = await waitFor(async () => !!(await box()), 40000)
  check(started, 'a study session starts')
  await shot(page, 'study')
  const revBefore = fake.anki.revlog.length
  let answered = 0
  for (let k = 0; k < 4 && started; k++) {
    const q = await page.evaluate(() => { const t = document.querySelector('main')?.innerText || ''; return t.match(/Translate to Spanish: '([^']+)'/)?.[1] || t.match(/how do you say “([^”]+)”/)?.[1] || t.match(/se dice «([^»]+)»/)?.[1] || null })
    const front = q && frontOfMeaning(q)
    const el = await box()
    if (!front || !el) break
    await el.fill(front)
    await el.press('Enter')
    answered++
    await sleep(2500)
    await dismiss()
    if (!(await waitFor(async () => !!(await box()), 15000))) break
  }
  check(answered >= 2, `answered ${answered} study questions`)
  await shot(page, 'study-answered')
  await dismiss()
  const sync = page.getByRole('button', { name: /Sync \d+ to Anki now/ })
  if (await waitFor(async () => (await sync.count()) > 0, 20000)) await sync.first().click()
  else await page.getByRole('button', { name: 'End Now' }).first().click().catch(() => {})
  check(await waitFor(() => fake.anki.revlog.length > revBefore, 40000), `the study answers were recorded in Anki (${fake.anki.revlog.length - revBefore} reviews)`)
  await shot(page, 'study-synced')

  // ── after: read the deck again so the page reports post-study reads, then the log ─────────────────────────────
  await sleep(11000)
  await page.click('nav [aria-label="Deck"]').catch(() => {})
  await sleep(15000)
  clearInterval(watch)
  const log = fs.existsSync(LOG) ? fs.readFileSync(LOG, 'utf8').split('\n').filter(Boolean) : []
  const kinds = { diff: [], stale: [], skipped: [] }
  for (const line of log) { const k = line.split(' ')[1]; (kinds[k] || (kinds[k] = [])).push(line) }
  console.log('\nanki-mirror.log:')
  for (const line of log) console.log('  ', line)
  console.log(`  by kind: ${Object.entries(kinds).map(([k, v]) => `${k} ${v.length}`).join(', ')}`)
  console.log(`  compares seen in /status: ${comparisons.size} (${[...comparisons].map((c) => c.split(':').slice(1).join(':')).join(', ')})`)
  check(comparisons.size >= 3, `the server compared the page's reads (${comparisons.size} compares seen)`)
  check(kinds.diff.length === 0, `zero diff lines in logs/anki-mirror.log (${kinds.diff.length})`)
  check(!errors.length, `no page errors${errors.length ? ` (${errors.join(' | ')})` : ''}`)
  if (external.size) console.log('  blocked hosts:', [...external].join(', '))
  if (serverLog.length) console.log('  server mirror lines:', serverLog.length)
} finally {
  if (browser) await browser.close().catch(() => {})
  try { process.kill(-server.pid, 'SIGTERM') } catch { /* gone */ }
  await fake.close()
  await sleep(800)
  for (const d of Object.values(folders)) fs.rmSync(d, { recursive: true, force: true })
}
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed} passed, ${failed} failed. Screens: ${SHOTS}`)
process.exit(failed ? 1 : 0)
