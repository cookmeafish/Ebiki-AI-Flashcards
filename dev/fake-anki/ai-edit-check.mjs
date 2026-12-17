// THE AI EDIT PATHS KEEP A CARD'S FORMATTING (src/utils/aiFieldWrite.js), checked in the real app: the fake
// AnkiConnect (server.mjs) and the dev server on invented temporary data, driven in Playwright's bundled Chromium
// (muted, every AI host stubbed: the stub answers by the call's system prompt). Invented cards:
//   A. bulk edit Accept rewrites one line of a back with a picture, a bold label and a recording: the write keeps
//      the picture, the label and the recording, and changes only that line;
//   B. bulk edit Accept changes a line holding an italic word: refused, the card is not written, the row shows the
//      reason and the suggestion with a Copy button that puts the suggested text on the clipboard;
//   L. a Leech Doctor fix changes a plain line of a back with an italic word elsewhere: applied, the italic stays;
//   M. a Leech Doctor fix changes a line holding an italic word: refused, no write, the suggestion to copy shown.
// The per-path counts (applied / refused, no card text) are read back from the page. Screens at desktop (light)
// and phone width (dark). Exit 1 on a FAIL.
//   node dev/fake-anki/ai-edit-check.mjs [--port 3007] [--anki-port 8797] [--shots dir]
// Never port 3000 or 3001 (the owner's app and the agent server).
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { startFakeAnki } from './server.mjs'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def }
const PORT = Number(arg('--port', 3007))
const ANKI_PORT = Number(arg('--anki-port', 8797))
if (PORT === 3000 || PORT === 3001) { console.error('ports 3000 and 3001 are not for checks'); process.exit(2) }
const SHOTS = arg('--shots', fs.mkdtempSync(path.join(os.tmpdir(), 'ai-edit-check-shots-')))
fs.mkdirSync(SHOTS, { recursive: true })
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const URL0 = `http://localhost:${PORT}/`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 400) { const end = Date.now() + ms; while (Date.now() < end) { try { if (await fn()) return true } catch {} await sleep(step) } return false }
const results = []
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`) }
let shotN = 0
const shot = async (page, label) => { const f = path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${label}.png`); await page.screenshot({ path: f, fullPage: false }).catch(() => {}); return f }

const DECK = 'Harbor Spanish'
const MODE = {
  id: 7373, name: 'Harbor Words', type: 'language', ankiDeck: DECK, description: 'Harbor words in Spanish', fields: {}, teachStyle: 'language',
  studyRules: { studyLanguage: 'Spanish', quizLanguage: '', questionsPerCard: 1, cardsAtOnce: 3, questionLadder: true, wordHints: false, grammarFeedback: false, learnMoment: false, accentDrill: false, adaptive: false },
}
const FAKE_KEY = ['sk', 'ant', 'aiedit', 'invented', 'key'].join('-') + '0'.repeat(40) // shaped like one, never sent
function makeFolders(theme, tab) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-edit-check-data-'))
  const put = (rel, v) => { const f = path.join(data, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2)) }
  put('config.json', { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: theme, activeTab: tab, intelligence: 'normal', lastModelCheck: Date.now(), studyAutoSync: true, showTokenUsage: false, factCheck: false })
  put(`modes/${MODE.name}/config.json`, MODE)
  put('modes/_meta.json', { activeModeId: MODE.id })
  put('modes/.deck-records.json', { done: true, at: new Date().toISOString(), report: [] })
  const env = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-edit-check-env-'))
  fs.writeFileSync(path.join(env, '.env'), `VITE_ANTHROPIC_API_KEY=${FAKE_KEY}\n`)
  const local = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-edit-check-local-'))
  return { data, env, local }
}

const BACK_A = '<img src="ventana-invented.jpg">Traducción: window<br><b>Ejemplo</b>: abre la ventana<br>[sound:ventana-invented.mp3]'
const BACK_B = 'Traducción: door<br>la <i>puerta</i> es roja'
const BACK_L = 'Traducción: knot<br>un <i>nudo</i> fuerte'
const BACK_M = 'Traducción: <i>rope</i><br>la cuerda'

const PARKED = ['.local-sync', '.local-offline', 'player.json', 'logs/token-usage.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-ai-edit-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restore = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restore)

const fake = await startFakeAnki({ port: ANKI_PORT })
const anki = fake.anki
const add = (front, back) => anki.act('addNote', { note: { deckName: DECK, modelName: 'Basic', fields: { Front: front, Back: back }, tags: ['invented'] } })
const idA = add('ventana', BACK_A), idB = add('puerta', BACK_B), idL = add('nudo', BACK_L), idM = add('cuerda', BACK_M)
// P: a recording on the SAME line as text (shared and listening decks); the Doctor's AI never sees the tag.
const idP = add('ancla', 'anchor[sound:ancla-invented.mp3]<br>el ancla pesa')
// L, M and P are leeches: reviewed cards that lapsed often.
for (const c of anki.cards.values()) if (c.note === idL || c.note === idM || c.note === idP) Object.assign(c, { type: 2, queue: 2, interval: 3, reps: 12, lapses: 6, factor: 1300 })
const backOf = (id) => anki.notes.get(id).fields.Back
const writes = new Map()
const act0 = anki.act.bind(anki)
const noteWrite = (params) => { const id = Number(params?.note?.id); writes.set(id, (writes.get(id) || 0) + 1) }
anki.act = (action, p = {}) => {
  if (action === 'updateNoteFields') noteWrite(p)
  if (action === 'multi') for (const a of p.actions || []) if (a.action === 'updateNoteFields') noteWrite(a.params)
  return act0(action, p)
}

// The AI stub: bulk edit gets one suggestion for A and one for B, its verify pass changes nothing, the Leech Doctor
// gets a fix for L and for M; anything else (pose, model checks) a harmless reply.
const BULK = JSON.stringify([
  { noteId: idA, front: 'ventana', recommendedFields: { Front: 'ventana', Back: 'Traducción: window\nEjemplo: abre la ventana grande' }, recommendedTags: ['invented'], reason: 'a fuller example' },
  { noteId: idB, front: 'puerta', recommendedFields: { Front: 'puerta', Back: 'Traducción: door\nla puerta es azul' }, recommendedTags: ['invented'], reason: 'a clearer example' },
])
const LEECH = JSON.stringify({ diagnoses: [
  { noteId: idL, cause: 'confusable', confusedWith: 'lazo', explanation: 'The sense is not pinned down.', mentor: 'Picture a sailor tying it.', fix: { front: '', back: 'Traducción: knot (in a rope)\nun nudo fuerte' } },
  { noteId: idM, cause: 'confusable', confusedWith: 'cable', explanation: 'Too close to another word.', mentor: 'Think of a ship tied to the dock.', fix: { front: '', back: 'Traducción: rope, cord\nla cuerda' } },
  { noteId: idP, cause: 'thin', explanation: 'The example is too short.', mentor: 'Feel its weight.', fix: { front: '', back: 'anchor\nel ancla pesa mucho' } },
] })
function aiReply(body) {
  if (body.includes('You analyze flashcard quality')) return BULK
  if (body.includes('You review proposed flashcard edits')) return '{}'
  if (body.includes('Leech Doctor')) return LEECH
  return 'default'
}

let server = null, browser = null
async function startApp(theme, tab) {
  const folders = makeFolders(theme, tab)
  server = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'], {
    cwd: APP, detached: true, stdio: 'ignore',
    env: { ...process.env, EBIKI_DATA_DIR: folders.data, EBIKI_ENV_DIR: folders.env, EBIKI_LOCAL_DIR: folders.local, EBIKI_ANKI_PORT: String(ANKI_PORT), EBIKI_DEVICE_MACHINE: 'ai-edit-check-invented-machine', EBIKI_BUILT: '0', BROWSER: 'none' },
  })
  server.on('error', () => {})
  return waitFor(async () => (await fetch(URL0)).ok, 90000)
}
function stopApp() {
  const pid = server.pid
  try { process.kill(-pid, 'SIGTERM') } catch {}
  setTimeout(() => { try { process.kill(-pid, 'SIGKILL') } catch {} }, 8000).unref() // a server that ignored SIGTERM
  server = null
}

async function openPage(viewport) {
  const context = await browser.newContext({ viewport })
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: URL0 })
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.hostname === 'localhost') return route.continue()
    if (url.hostname === 'api.anthropic.com' && url.pathname.startsWith('/v1/models')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'claude-opus-5-5' }] }) })
    if (url.hostname === 'api.anthropic.com') {
      const text = aiReply(route.request().postData() || '')
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'm', type: 'message', role: 'assistant', content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } }) })
    }
    return route.abort()
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.goto(URL0)
  return { page, errors, context }
}
// The chooser can come up a few seconds after the screen does: wait for it a while.
const pickPlayer = async (page) => {
  if (await waitFor(async () => (await page.getByText('Who is studying on this computer?').count()) > 0, 6000)) {
    await page.getByRole('button', { name: /🔥/ }).first().click().catch(() => {}) // a player tile (name + streak)
    await waitFor(async () => (await page.getByText('Who is studying on this computer?').count()) === 0, 8000)
    await sleep(500)
  }
}
const counts = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('ebiki-ai-edit-counts') || '{}'))

async function bulkRound(page, label) {
  await pickPlayer(page)
  const bulkBtn = page.locator('text=Ebi bulk edit >> visible=true')
  if (!(await waitFor(async () => (await bulkBtn.count()) > 0, 8000))) {
    // A phone keeps Deck under "More" in the bottom bar.
    const deckNav = page.locator('text=Deck >> visible=true')
    if (!(await deckNav.count())) await page.locator('text=More >> visible=true').first().click()
    await sleep(600)
    await page.locator('text=Deck >> visible=true').first().click()
  }
  await waitFor(async () => (await page.locator('text=ventana >> visible=true').count()) > 0, 30000)
  await shot(page, `${label}-deck`)
  await page.getByRole('button', { name: /Ebi bulk edit/ }).first().click()
  await sleep(500)
  await page.locator('textarea').first().fill('Give every card a clearer example')
  await page.getByRole('button', { name: 'Preview changes' }).click()
  check(await waitFor(async () => (await page.locator('button[title^="Accept:"]').count()) >= 2, 30000), `${label}: bulk edit shows the two suggestions`)
  const accepts = page.locator('button[title^="Accept:"]')
  for (let i = (await accepts.count()) - 1; i >= 0; i--) await accepts.nth(i).click()
  await page.getByRole('button', { name: /Save 2 accepted/ }).click()
  await page.locator('[data-app-dialog]').getByRole('button', { name: 'OK' }).click()
  await waitFor(async () => (await page.locator('[data-rec-refused]').count()) > 0, 15000)
  await sleep(800)
  await shot(page, `${label}-after-save`)
}

try {
  // ── Desktop, light: bulk edit Accept ──
  check(await startApp('light', 'deck'), 'the dev server starts (light theme)')
  browser = await chromium.launch({ headless: true, args: ['--mute-audio'] })
  let { page, errors, context } = await openPage({ width: 1400, height: 900 })
  await bulkRound(page, 'desktop')
  check(backOf(idA) === '<img src="ventana-invented.jpg">Traducción: window<br><b>Ejemplo</b>: abre la ventana grande<br>[sound:ventana-invented.mp3]',
    `A: only the edited line changed; picture, bold label and recording kept (got ${JSON.stringify(backOf(idA))})`)
  check(writes.get(idA) === 1, `A: written once (${writes.get(idA) || 0})`)
  check(backOf(idB) === BACK_B && !writes.get(idB), 'B: the line with an italic word was refused, the card not written')
  const row = page.locator('[data-rec-refused]')
  check(await row.count() === 1, 'B: its row stays with the refusal reason')
  check(/formatting/i.test(await row.innerText()), 'B: the reason names the formatting')
  check(await row.locator('[data-copy-suggestion]').count() === 1 && /la puerta es azul/.test(await row.innerText()), 'B: the suggestion is shown to copy')
  await row.locator('[data-copy-suggestion]').scrollIntoViewIfNeeded()
  await shot(page, 'bulk-refused-desktop-light')
  await row.getByRole('button', { name: /^Copy/ }).click()
  await sleep(400)
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '')
  check(/la puerta es azul/.test(clip), 'B: Copy puts the suggested text on the clipboard')
  const c1 = await counts(page)
  check(c1.bulk?.applied === 1 && c1.bulk?.formatting === 1, `bulk counts: 1 applied, 1 refused (${JSON.stringify(c1.bulk)})`)
  check(!JSON.stringify(c1).includes('puerta') && !JSON.stringify(c1).includes('ventana'), 'the counts hold no card text')
  check(errors.length === 0, `no page errors on desktop (${errors.join(' | ')})`)
  await context.close()

  // ── Desktop, light: Leech Doctor ──
  stopApp(); await sleep(1500)
  check(await startApp('light', 'practice'), 'the dev server starts again (Practice)')
  ;({ page, errors, context } = await openPage({ width: 1400, height: 900 }))
  await pickPlayer(page)
  await page.locator('nav').getByText('Practice', { exact: true }).first().click()
  await sleep(1000)
  const tile = page.locator('text=Leech Doctor >> visible=true').first()
  await waitFor(async () => (await tile.count()) > 0, 30000)
  await shot(page, 'practice-hub')
  await tile.click()
  check(await waitFor(async () => (await page.getByRole('button', { name: 'Diagnose' }).count()) > 0, 30000), 'the Leech Doctor finds the three leeches')
  await page.getByRole('button', { name: 'Diagnose' }).click()
  check(await waitFor(async () => (await page.getByRole('button', { name: 'Fix the card' }).count()) === 3, 30000), 'all three get a fix')
  for (let k = 0; k < 3; k++) { await page.getByRole('button', { name: 'Fix the card' }).first().click(); await sleep(1500) }
  await waitFor(async () => (await page.locator('[data-copy-suggestion]').count()) > 0, 15000)
  await sleep(800)
  check(backOf(idL) === 'Traducción: knot (in a rope)<br>un <i>nudo</i> fuerte', `L: fixed line written, the italic kept (got ${JSON.stringify(backOf(idL))})`)
  check(backOf(idM) === BACK_M && !writes.get(idM), 'M: the line with an italic word was refused, the card not written')
  check(backOf(idP) === 'anchor[sound:ancla-invented.mp3]<br>el ancla pesa mucho', `P: a recording on a text line keeps its place, the text not doubled (got ${JSON.stringify(backOf(idP))})`)
  check(/rope, cord/.test(await page.locator('[data-copy-suggestion]').first().innerText()), 'M: the suggestion is shown to copy')
  await page.locator('[data-copy-suggestion]').first().scrollIntoViewIfNeeded()
  await shot(page, 'leech-refused-desktop-light')
  const c2 = await counts(page)
  check(c2.leech?.applied === 2 && c2.leech?.formatting === 1, `leech counts: 2 applied, 1 refused (${JSON.stringify(c2.leech)})`)
  check(errors.length === 0, `no page errors in the Leech Doctor (${errors.join(' | ')})`)
  await context.close()

  // ── Phone, dark: bulk edit refusal row ──
  stopApp(); await sleep(1500)
  anki.notes.get(idA).fields.Back = BACK_A // so A has a change to suggest again
  check(await startApp('dark', 'deck'), 'the dev server starts again (dark theme)')
  ;({ page, errors, context } = await openPage({ width: 390, height: 844 }))
  await bulkRound(page, 'phone')
  const prow = page.locator('[data-rec-refused]')
  check(await prow.count() === 1, 'phone: the refused row shows')
  await prow.locator('[data-copy-suggestion]').scrollIntoViewIfNeeded()
  const box = await prow.boundingBox()
  check(box && box.width <= 390 + 1, `phone: the row fits the screen width (${box && Math.round(box.width)})`)
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark' }) // the colors as dark mode shows them
  await sleep(400)
  check(await page.evaluate(() => getComputedStyle(document.body).backgroundColor !== 'rgb(255, 255, 255)'), 'phone: dark mode is on for the shot')
  await shot(page, 'bulk-refused-phone-dark')
  check(errors.length === 0, `no page errors on the phone (${errors.join(' | ')})`)
  await context.close()
} catch (e) {
  check(false, `the check itself crashed: ${e.stack || e}`)
} finally {
  if (browser) await browser.close().catch(() => {})
  if (server) stopApp()
  await fake.close?.()
  // Leave the port free: wait until the dev server has really gone (a SIGTERM'd vite can outlive a quick exit).
  await waitFor(async () => { try { await fetch(URL0); return false } catch { return true } }, 15000, 500)
}
console.log(`\nshots: ${SHOTS}`)
const failed = results.filter((r) => !r.ok).length
console.log(failed ? `${failed} FAILED of ${results.length}` : `all ${results.length} passed`)
process.exit(failed ? 1 : 0)
