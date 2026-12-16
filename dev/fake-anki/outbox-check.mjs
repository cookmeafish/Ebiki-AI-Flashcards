// THE ANSWER QUEUE IN THE REAL APP (card store Phase 3, Task H; plan docs/plans/2026-12-16-card-store-phase3-outbox.md).
// The fake AnkiConnect (server.mjs) and the real dev server on invented, temporary data and local folders, driven in
// Playwright's bundled Chromium (muted, every AI host stubbed), with the per-computer switch ON:
//   A. Anki open: answers go through the queue, each card answered exactly once in Anki's review log.
//   B. Anki closed: the start screen says so calmly, a session runs from this computer's copy, answers wait (the header
//      counter shows them), and one of them is also reviewed "on the phone" meanwhile.
//   C. Anki reopens: the waiting answer goes in at once (once), the phone-reviewed one becomes a conflict for the
//      learner (nothing added to Anki), the Settings card names it, and "Keep Anki's" settles it with nothing added.
// Screens at desktop and phone width, light and dark. Exit 1 on a FAIL.
//   node dev/fake-anki/outbox-check.mjs [--port 3005] [--anki-port 8798] [--shots dir]
// Never port 3000 or 3001 (the owner's app and the agent server).
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { startFakeAnki } from './server.mjs'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def }
const PORT = Number(arg('--port', 3005))
const ANKI_PORT = Number(arg('--anki-port', 8798))
if (PORT === 3000 || PORT === 3001) { console.error('ports 3000 and 3001 are not for checks'); process.exit(2) }
const SHOTS = arg('--shots', fs.mkdtempSync(path.join(os.tmpdir(), 'outbox-check-shots-')))
fs.mkdirSync(SHOTS, { recursive: true })
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const URL0 = `http://localhost:${PORT}/`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 400) { const end = Date.now() + ms; while (Date.now() < end) { try { if (await fn()) return true } catch {} await sleep(step) } return false }
const results = []
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`) }
let shotN = 0
const shot = async (page, label, opts = {}) => { const f = path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${label}.png`); await page.screenshot({ path: f, ...opts }).catch(() => {}); return f }

// ── invented data folder: one language record on the fake deck ─────────────────────────────────────────────────────
const DECK = 'Shadow Spanish'
const MODE = {
  id: 6161, name: 'Shadow Queue', type: 'language', ankiDeck: DECK, description: 'Harbor words in Spanish', fields: {}, teachStyle: 'language',
  studyRules: { studyLanguage: 'Spanish', quizLanguage: '', questionsPerCard: 1, cardsAtOnce: 3, questionLadder: true, wordHints: false, grammarFeedback: false, learnMoment: false, accentDrill: false, adaptive: false },
}
const FAKE_KEY = ['sk', 'ant', 'queue', 'invented', 'key'].join('-') + '0'.repeat(40) // shaped like one, never sent
function makeFolders() {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'outbox-check-data-'))
  const put = (rel, v) => { const f = path.join(data, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2)) }
  put('config.json', { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'study', intelligence: 'normal', lastModelCheck: Date.now(), studyAutoSync: true, studyAutoSyncMinutes: 5, showTokenUsage: false, factCheck: false })
  put(`modes/${MODE.name}/config.json`, MODE)
  put('modes/_meta.json', { activeModeId: MODE.id })
  put('modes/.deck-records.json', { done: true, at: new Date().toISOString(), report: [] })
  const env = fs.mkdtempSync(path.join(os.tmpdir(), 'outbox-check-env-'))
  fs.writeFileSync(path.join(env, '.env'), `VITE_ANTHROPIC_API_KEY=${FAKE_KEY}\n`)
  const local = fs.mkdtempSync(path.join(os.tmpdir(), 'outbox-check-local-'))
  return { data, env, local }
}

// ── the AI stub: questions from the card, every answer graded right ────────────────────────────────────────────────
const meaningOf = (back) => (String(back).match(/Traducción:\s*([^<\n]+)/) || [])[1]?.trim() || ''
let fake = null
let anki = null // the collection, kept across "Anki closed and reopened"
const frontOfMeaning = (meaning) => { for (const n of anki.notes.values()) if (meaningOf(n.fields.Back) === meaning) return n.fields.Front; return null }
function aiReply(system, user) {
  const sys = String(system || ''), u = String(user || '')
  const front = (u.match(/Card front: "([^"]+)"/) || [])[1]?.trim()
  const note = [...anki.notes.values()].find((n) => n.fields.Front === front)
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

const PARKED = ['.local-sync', '.local-offline', 'player.json', 'logs/token-usage.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-outbox-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restore = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restore)

const folders = makeFolders()
fake = await startFakeAnki({ port: ANKI_PORT })
anki = fake.anki
console.log(`fake AnkiConnect on ${ANKI_PORT}, ${anki.cards.size} invented cards; app on ${PORT}; shots ${SHOTS}`)
const server = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'], {
  cwd: APP, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, EBIKI_DATA_DIR: folders.data, EBIKI_ENV_DIR: folders.env, EBIKI_LOCAL_DIR: folders.local, EBIKI_ANKI_PORT: String(ANKI_PORT), EBIKI_MIRROR_START_MS: '2000', EBIKI_OUTBOX_EVERY_MS: '3000', EBIKI_DEVICE_MACHINE: 'outbox-check-invented-machine', EBIKI_BUILT: '0', BROWSER: 'none' },
})
server.on('error', () => {})
for (const s of [server.stdout, server.stderr]) s.on('data', (d) => { for (const line of String(d).split('\n')) if (/Anki outbox|Anki mirror|Devices/.test(line)) console.log('  server:', line.trim()) })
const api = async (p, body) => (await fetch(`${URL0}api/anki-outbox/${p}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined)).json()
const reviewsOf = (cardId) => anki.revlog.filter((r) => r[1] === cardId && r[3] >= 1).length
let browser = null
try {
  check(await waitFor(async () => (await fetch(URL0)).ok, 90000), 'the dev server starts')
  check(await waitFor(async () => !!(await (await fetch(`${URL0}api/anki-mirror/status`)).json()).key, 90000, 1000), 'the mirror made its first refresh')
  check((await api('setting', { on: true })).on === true, 'the switch turns on (off by default)')
  check(await waitFor(async () => (await api('status')).writer === true && (await api('status')).hasDeviceId === true, 30000), 'this server is the writer and has a device id')
  check(await waitFor(() => fs.readdirSync(path.join(folders.local, '.ebiki-store')).some((d) => fs.existsSync(path.join(folders.local, '.ebiki-store', d, 'anki-day.json'))), 30000), 'Anki\'s day was read with the mirror')

  browser = await chromium.launch({ headless: true, args: ['--mute-audio'] })
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } })
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (url.hostname === 'localhost') return route.continue()
    if (url.hostname === 'api.anthropic.com') {
      if (url.pathname.startsWith('/v1/models')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'claude-opus-5-5' }] }) })
      let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
      const user = typeof b.messages?.[0]?.content === 'string' ? b.messages[0].content : (b.messages?.[0]?.content || []).map((c) => c.text || '').join('')
      const sys = Array.isArray(b.system) ? b.system.map((x) => x.text || '').join('') : b.system
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'msg_queue', type: 'message', role: 'assistant', model: b.model, content: [{ type: 'text', text: aiReply(sys, user) }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 10 } }) })
    }
    return route.abort()
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  // The game's "Who is studying on this computer?" picker (another run in this folder can move player.json aside
  // for a moment): pick the player already there, as a learner would.
  const pickPlayer = async () => { if (await page.getByText('Who is studying on this computer?').count()) { await page.getByRole('radio').first().click().catch(() => page.locator('text=Ebiki learner').first().click().catch(() => {})); await sleep(800) } }
  const dismiss = async () => { await pickPlayer(); for (let i = 0; i < 3; i++) { const c = page.getByRole('button', { name: /^continue$/i }); if (await c.count() && await c.first().isVisible()) { await c.first().click().catch(() => {}); await sleep(700) } else break } }
  const box = async () => { for (const sel of ['main input[placeholder^="Type your answer"]', 'main input[placeholder^="Try Again"]', 'main textarea[placeholder^="Type your answer"]']) { const el = await page.$(sel); if (el && await el.isVisible()) return el } return null }
  // One study run: start, answer up to `max` questions, press "Sync N now". Returns how many were answered.
  async function studyRun(label, max) {
    await dismiss()
    await page.click('nav [aria-label="Study"]').catch(() => {})
    await sleep(800)
    await dismiss()
    const now = page.getByRole('button', { name: /study now/i })
    await sleep(1500)
    await pickPlayer()
    if (await now.count()) await now.first().click()
    await sleep(1500)
    // The session setup screen: with the queue on and Anki closed, a calm line, never the "needs setting up" banner.
    if (label.includes('closed')) {
      await sleep(2500)
      const main = (await page.locator('main').innerText().catch(() => '')) || ''
      check(!/needs setting up/i.test(main) && /Anki is closed/i.test(main), `${label}: the setup screen is calm (no setup banner)`)
      await shot(page, `${label}-setup`)
    }
    const start = page.getByRole('button', { name: /^(▶\s*)?start/i })
    if (await start.count()) await start.first().click()
    const started = await waitFor(async () => !!(await box()), 40000)
    check(started, `${label}: a study session starts`)
    await shot(page, `${label}-study`)
    let answered = 0
    for (let k = 0; k < max && started; k++) {
      // The stub's question, or the app's own first-meeting question for a new card ("... ¿cómo se dice «seagull»?").
      const q = await page.evaluate(() => { const t = document.querySelector('main')?.innerText || ''; return t.match(/Translate to Spanish: '([^']+)'/)?.[1] || t.match(/se dice «([^»]+)»/)?.[1] || t.match(/how do you say “([^”]+)”/)?.[1] || null })
      const front = q && frontOfMeaning(q)
      const el = await box()
      if (!front || !el) break
      await el.fill(front)
      await el.press('Enter')
      answered++
      await sleep(2500)
      await dismiss()
      if (k < max - 1 && !(await waitFor(async () => !!(await box()), 15000))) break
    }
    const sync = page.getByRole('button', { name: /Sync \d+ to Anki now|Save \d+ for Anki now/ })
    if (await waitFor(async () => (await sync.count()) > 0, 20000)) await sync.first().click()
    return answered
  }
  const leaveStudy = async () => { await page.evaluate(() => { try { localStorage.removeItem('ebiki-study-session') } catch {} }); await page.reload({ waitUntil: 'domcontentloaded' }); await sleep(2500) }

  await page.goto(URL0, { waitUntil: 'domcontentloaded' })
  check(await waitFor(async () => (await page.locator('text=Talk to Ebi').count()) > 0, 60000), 'the app loads')
  await sleep(2000)

  // ── A. Anki open ───────────────────────────────────────────────────────────────────────────────────────────────
  const before = new Map([...anki.cards.keys()].map((id) => [id, reviewsOf(id)]))
  const answeredA = await studyRun('A-online', 2)
  check(answeredA === 2, `A: answered ${answeredA} questions`)
  check(await waitFor(() => [...anki.cards.keys()].reduce((n, id) => n + reviewsOf(id) - before.get(id), 0) === answeredA, 30000), 'A: the answers reached Anki through the queue')
  await sleep(4000)
  const addedA = [...anki.cards.keys()].map((id) => reviewsOf(id) - before.get(id)).filter((n) => n > 0)
  check(addedA.length === answeredA && addedA.every((n) => n === 1), `A: each card answered exactly once in Anki (${JSON.stringify(addedA)})`)
  const stA = await api('status')
  check(!(stA.counts?.pending || stA.counts?.sending || stA.counts?.uncertain), `A: nothing left waiting (${JSON.stringify(stA.counts)})`)
  await shot(page, 'A-after')
  await leaveStudy()

  // ── B. Anki closed ─────────────────────────────────────────────────────────────────────────────────────────────
  await fake.close()
  await page.reload({ waitUntil: 'domcontentloaded' })
  check(await waitFor(async () => (await page.locator('[data-outbox-offline]').count()) > 0, 40000), 'B: the start screen says Anki is closed and studying goes on')
  await shot(page, 'B-start-closed')
  const beforeB = new Map([...anki.cards.keys()].map((id) => [id, reviewsOf(id)]))
  const answeredB = await studyRun('B-closed', 2)
  check(answeredB === 2, `B: answered ${answeredB} questions with Anki closed`)
  check(await waitFor(async () => ((await api('status')).counts?.pending || 0) === answeredB, 20000), 'B: the answers wait in the queue')
  check(!(await page.locator('main').innerText()).includes('Synced to Anki'), 'B: nothing says "Synced to Anki" while Anki is closed')
  await page.getByRole('button', { name: /Show graded cards/ }).first().click().catch(() => {})
  check(await waitFor(async () => (await page.locator('main').getByText('Waiting for Anki').count()) >= answeredB, 35000), 'B: each graded card says "Waiting for Anki"')
  check(await waitFor(async () => (await page.locator('[data-outbox-counter]').count()) > 0, 40000), 'B: the header counter shows them')
  await shot(page, 'B-counter')
  // Journey item 2: the counter opens Settings, which names the waiting cards, not only a count.
  await page.locator('[data-outbox-counter]').first().click()
  check(await waitFor(async () => (await page.locator('[data-outbox-waiting-list] li').count()) === answeredB, 15000), 'B: Settings lists each waiting card')
  await page.locator('[data-answer-queue]').first().scrollIntoViewIfNeeded().catch(() => {})
  await shot(page, 'B-settings-waiting-list')
  await page.keyboard.press('Escape')
  // At phone width the counter is a short number, so the deck name keeps its room.
  const wide = page.viewportSize()
  await page.setViewportSize({ width: 390, height: 844 })
  check(await waitFor(async () => /^⏳ \d+$/.test(((await page.locator('[data-outbox-counter]').first().innerText().catch(() => '')) || '').trim()), 10000), 'B: at phone width the counter is a short number')
  await shot(page, 'B-counter-phone')
  await page.setViewportSize(wide)
  const waitingB = (await api('status')).waitingCards || []
  check(waitingB.length === answeredB, `B: the waiting cards are known (${waitingB.length})`)
  // The same card reviewed "on the phone" while Anki was closed (it arrives through AnkiWeb as a newer review).
  const phoneCard = waitingB[0]
  anki.act('answerCards', { answers: [{ cardId: phoneCard, ease: 3 }] })
  await leaveStudy()

  // ── C. Anki reopens ────────────────────────────────────────────────────────────────────────────────────────────
  fake = await startFakeAnki({ port: ANKI_PORT, anki })
  check(await waitFor(async () => { const s = await api('status'); return (s.counts?.pending || 0) === 0 && (s.attention || []).length === 1 }, 60000), 'C: on reopening, the queue empties and one answer needs the learner')
  const otherCard = waitingB.find((id) => id !== phoneCard)
  check(reviewsOf(otherCard) - beforeB.get(otherCard) === 1, 'C: the other answer went into Anki exactly once')
  check(reviewsOf(phoneCard) - beforeB.get(phoneCard) === 1, 'C: the phone-reviewed card got nothing added (only the phone\'s review)')
  const att = (await api('status')).attention[0]
  check(att?.state === 'conflict' && att?.cardId === phoneCard, `C: it is a conflict on that card (${att?.state})`)
  await page.reload({ waitUntil: 'domcontentloaded' })
  check(await waitFor(async () => (await page.locator('[data-outbox-counter]').count()) > 0, 40000), 'C: the counter points to the answer that needs the learner')
  await page.locator('[data-outbox-counter]').first().click()
  check(await waitFor(async () => (await page.locator('[data-outbox-row="conflict"]').count()) === 1, 15000), 'C: the Settings card lists the conflict')
  await shot(page, 'C-settings-conflict')
  const rowText = await page.locator('[data-outbox-row="conflict"]').first().innerText()
  check(/another device/.test(rowText) && !/[\u2014\u2013]/.test(rowText), 'C: the row says it plainly, no dashes')
  // Phone width and dark theme, same screen.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
  await sleep(800)
  await page.locator('[data-answer-queue]').first().scrollIntoViewIfNeeded().catch(() => {})
  await shot(page, 'C-settings-conflict-phone-dark')
  await page.getByRole('button', { name: /Keep Anki's/ }).first().click()
  check(await waitFor(async () => ((await api('status')).attention || []).length === 0, 15000), 'C: "Keep Anki\'s" settles it')
  check(reviewsOf(phoneCard) - beforeB.get(phoneCard) === 1, 'C: and still nothing was added to Anki for it')
  check(await waitFor(async () => (await page.locator('[data-outbox-row]').count()) === 0 && (await page.locator('[data-answer-queue]').innerText()).includes('No answers waiting'), 15000), 'C: the row leaves the Settings card, which says nothing waits')
  await shot(page, 'C-settled-phone-dark')
  await page.setViewportSize({ width: 1400, height: 900 })
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light' })

  // ── D. A hand-off whose reply was lost, then the switch goes off (at-most-once review 2026-12-16) ──────────────
  // The server writes the answers but the page never hears back ("could not be saved"). The switch is turned off and
  // Anki opens: the page must not ALSO record them on its direct path while the queue sends its copy.
  await leaveStudy()
  await fake.close()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(2500)
  let lose = true
  await page.route('**/api/anki-outbox/append', async (route) => {
    if (!lose) return route.continue()
    lose = false
    await route.fetch().catch(() => {}) // the server writes them
    return route.abort() // and the reply is lost
  })
  const beforeD = new Map([...anki.cards.keys()].map((id) => [id, reviewsOf(id)]))
  const answeredD = await studyRun('D-lost-reply-closed', 2)
  check(answeredD === 2, `D: answered ${answeredD} questions with Anki closed`)
  check(await waitFor(async () => ((await api('status')).counts?.pending || 0) === answeredD, 20000), 'D: the lost hand-off still reached the queue')
  check(await waitFor(async () => /could not be saved/i.test((await page.locator('main').innerText().catch(() => '')) || ''), 15000), 'D: the page says the answers were not saved')
  const waitingD = ((await api('status')).waitingList || []).map((w) => w.cardId)
  check((await api('setting', { on: false })).on === false, 'D: the switch goes off')
  fake = await startFakeAnki({ port: ANKI_PORT, anki })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(4000)
  await dismiss()
  const syncD = page.getByRole('button', { name: /Sync \d+ to Anki now|Save \d+ for Anki now/ })
  if (await waitFor(async () => (await syncD.count()) > 0, 20000)) await syncD.first().click()
  check(await waitFor(async () => { const s = await api('status'); return !(s.counts?.pending || s.counts?.sending || s.counts?.uncertain) }, 60000), 'D: the queue sent them')
  await sleep(6000)
  const addedD = waitingD.map((id) => reviewsOf(id) - beforeD.get(id))
  check(waitingD.length === answeredD && addedD.every((n) => n === 1), `D: each answer went into Anki exactly once (${JSON.stringify(addedD)})`)
  check(((await api('status')).attention || []).length === 0, 'D: nothing needs the learner (no review of our own read as one elsewhere)')
  check(!(await page.locator('main').innerText()).includes('could not be saved'), 'D: the "not saved" line is gone once the queue answered')
  await shot(page, 'D-after')
  check(!errors.length, `no page errors${errors.length ? ` (${errors.join(' | ')})` : ''}`)
} finally {
  if (browser) await browser.close().catch(() => {})
  try { process.kill(-server.pid, 'SIGTERM') } catch { /* gone */ }
  await fake.close().catch(() => {})
  await sleep(800)
  for (const d of Object.values(folders)) fs.rmSync(d, { recursive: true, force: true })
}
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed} passed, ${failed} failed. Screens: ${SHOTS}`)
process.exit(failed ? 1 : 0)
