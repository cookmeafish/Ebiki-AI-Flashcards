// THE DECK EDITOR KEEPS A CARD'S FORMATTING (src/utils/editorSave.js), checked in the real app: the fake AnkiConnect
// (server.mjs) and the dev server on invented temporary data, driven in Playwright's bundled Chromium (muted, every
// AI host stubbed, no AI call needed). Invented cards:
//   A. a back with a "<b>Label</b>:" bold label, a picture before the sound: editing another line keeps all of it,
//      byte for byte, in place;
//   B. a back with italic and underlined words: editing a plain line keeps them; editing the formatted line is
//      refused with a message saying what to do, and the card in Anki is not changed;
//   C. a field left untouched while only the tags change is not written (writes are counted in the fake);
//   D. a line added above the first line stays its own line.
// Screens at desktop (light) and phone width (dark). Exit 1 on a FAIL.
//   node dev/fake-anki/deck-editor-check.mjs [--port 3007] [--anki-port 8797] [--shots dir]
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
const SHOTS = arg('--shots', fs.mkdtempSync(path.join(os.tmpdir(), 'deck-editor-check-shots-')))
fs.mkdirSync(SHOTS, { recursive: true })
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const URL0 = `http://localhost:${PORT}/`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 400) { const end = Date.now() + ms; while (Date.now() < end) { try { if (await fn()) return true } catch {} await sleep(step) } return false }
const results = []
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`) }
let shotN = 0
const shot = async (page, label) => { const f = path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${label}.png`); await page.screenshot({ path: f }).catch(() => {}); return f }

const DECK = 'Shadow Spanish'
const MODE = {
  id: 6262, name: 'Shadow Editor', type: 'language', ankiDeck: DECK, description: 'Harbor words in Spanish', fields: {}, teachStyle: 'language',
  studyRules: { studyLanguage: 'Spanish', quizLanguage: '', questionsPerCard: 1, cardsAtOnce: 3, questionLadder: true, wordHints: false, grammarFeedback: false, learnMoment: false, accentDrill: false, adaptive: false },
}
const FAKE_KEY = ['sk', 'ant', 'editor', 'invented', 'key'].join('-') + '0'.repeat(40) // shaped like one, never sent
function makeFolders(theme) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-editor-check-data-'))
  const put = (rel, v) => { const f = path.join(data, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2)) }
  put('config.json', { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: theme, activeTab: 'deck', intelligence: 'normal', lastModelCheck: Date.now(), studyAutoSync: true, showTokenUsage: false, factCheck: false })
  put(`modes/${MODE.name}/config.json`, MODE)
  put('modes/_meta.json', { activeModeId: MODE.id })
  put('modes/.deck-records.json', { done: true, at: new Date().toISOString(), report: [] })
  const env = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-editor-check-env-'))
  fs.writeFileSync(path.join(env, '.env'), `VITE_ANTHROPIC_API_KEY=${FAKE_KEY}\n`)
  const local = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-editor-check-local-'))
  return { data, env, local }
}

const BACK_A = 'Traducción: window<br><b>Ejemplo</b>: abre la ventana<br><img src="ventana-invented.jpg"><br>[sound:ventana-invented.mp3]'
const BACK_B = 'Traducción: door<br>la <i>puerta</i> es <u>roja</u>'
const BACK_C = '<b>Traducción:</b> ladder<br><b>Ejemplo:</b> sube la escalera'

const PARKED = ['.local-sync', '.local-offline', 'player.json', 'logs/token-usage.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-deck-editor-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restore = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restore)

const fake = await startFakeAnki({ port: ANKI_PORT })
const anki = fake.anki
const add = (front, back) => anki.act('addNote', { note: { deckName: DECK, modelName: 'Basic', fields: { Front: front, Back: back }, tags: ['invented'] } })
const idA = add('ventana', BACK_A), idB = add('puerta', BACK_B), idC = add('escalera', BACK_C)
const backOf = (id) => anki.notes.get(id).fields.Back
// Every field write per note (a write of the same bytes would pass a content check, so writes are counted).
const writes = new Map()
const act0 = anki.act.bind(anki)
anki.act = (action, p = {}) => {
  if (action === 'updateNoteFields') { const id = Number(p.note?.id); writes.set(id, [...(writes.get(id) || []), Object.keys(p.note?.fields || {})]) }
  if (action === 'multi') for (const a of p.actions || []) if (a.action === 'updateNoteFields') { const id = Number(a.params?.note?.id); writes.set(id, [...(writes.get(id) || []), Object.keys(a.params?.note?.fields || {})]) }
  return act0(action, p)
}
const BACK_D = 'Traducción: boat<br><b>Ejemplo</b>: el barco navega'
const idD = add('barco', BACK_D)
let server = null, browser = null, folders = null

async function startApp(theme) {
  folders = makeFolders(theme)
  server = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'], {
    cwd: APP, detached: true, stdio: 'ignore',
    env: { ...process.env, EBIKI_DATA_DIR: folders.data, EBIKI_ENV_DIR: folders.env, EBIKI_LOCAL_DIR: folders.local, EBIKI_ANKI_PORT: String(ANKI_PORT), EBIKI_DEVICE_MACHINE: 'deck-editor-check-invented-machine', EBIKI_BUILT: '0', BROWSER: 'none' },
  })
  server.on('error', () => {})
  return waitFor(async () => (await fetch(URL0)).ok, 90000)
}
function stopApp() { try { process.kill(-server.pid, 'SIGTERM') } catch {} server = null }

async function openPage(viewport) {
  const context = await browser.newContext({ viewport })
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.hostname === 'localhost') return route.continue()
    if (url.hostname === 'api.anthropic.com' && url.pathname.startsWith('/v1/models')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'claude-opus-5-5' }] }) })
    if (url.hostname === 'api.anthropic.com') return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ id: 'm', type: 'message', role: 'assistant', content: [{ type: 'text', text: 'default' }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } }) })
    return route.abort()
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.goto(URL0)
  return { page, errors, context }
}
const pickPlayer = async (page) => { if (await page.getByText('Who is studying on this computer?').count()) { await page.getByRole('radio').first().click().catch(() => {}); await sleep(800) } }

// The row of the card whose back holds `text`, its editor opened; returns the editor's Back box.
async function openEditor(page, front) {
  await pickPlayer(page)
  const row = page.locator('div').filter({ has: page.getByRole('button', { name: /^edit$/i }) }).filter({ hasText: front }).last()
  await row.getByRole('button', { name: /^edit$/i }).first().click()
  await sleep(600)
  const boxes = page.locator('main textarea')
  await waitFor(async () => (await boxes.count()) >= 2, 8000)
  return boxes.nth(1)
}
const setLine = async (box, i, text) => { const v = await box.inputValue(); const lines = v.split('\n'); lines[i] = text; await box.fill(lines.join('\n')) }
const save = async (page) => { await page.getByRole('button', { name: /^save$/i }).first().click(); await sleep(2500) }

try {
  check(await startApp('light'), 'the dev server starts (light theme)')
  browser = await chromium.launch({ headless: true, args: ['--mute-audio'] })
  let { page, errors, context } = await openPage({ width: 1400, height: 900 })
  await pickPlayer(page)
  check(await waitFor(async () => (await page.getByText('ventana').count()) > 0, 30000), 'the Deck tab lists the invented cards')
  await shot(page, 'deck-list-desktop-light')

  // A: edit the first line; the bold label, the picture and the sound stay byte for byte, in place.
  let box = await openEditor(page, 'ventana')
  await setLine(box, 0, 'Traducción: windowpane')
  await shot(page, 'A-editing-desktop-light')
  await save(page)
  const wantA = BACK_A.replace('window<br>', 'windowpane<br>')
  check(await waitFor(() => backOf(idA) === wantA, 8000), `A: only the changed line was rewritten (got ${JSON.stringify(backOf(idA))})`)
  await shot(page, 'A-saved-desktop-light')

  // B1: edit the plain line next to the formatted one: the italic and underline stay.
  box = await openEditor(page, 'puerta')
  await setLine(box, 0, 'Traducción: front door')
  await save(page)
  const wantB = BACK_B.replace('door<br>', 'front door<br>')
  check(await waitFor(() => backOf(idB) === wantB, 8000), `B1: the formatted line kept its italic and underline (got ${JSON.stringify(backOf(idB))})`)

  // B2: edit the formatted line: refused with what to do, the card in Anki unchanged, the editor still open.
  box = await openEditor(page, 'puerta')
  await setLine(box, 1, 'la puerta es azul')
  await save(page)
  const refusal = page.getByText(/Edit that line in Anki itself/)
  check(await waitFor(async () => (await refusal.count()) > 0, 6000), 'B2: the refusal says to edit that line in Anki or remove its formatting first')
  check(backOf(idB) === wantB, 'B2: the card in Anki was not changed')
  check((await page.locator('main textarea').count()) >= 2, 'B2: the editor stays open with the typed text')
  check(await page.getByText('Not saved: see why in the message.').count() > 0 && !(await page.getByText(/Is Anki open\?/).count()), 'B2: beside Save it says not saved, never "Is Anki open?"')
  await shot(page, 'B2-refused-desktop-light')
  await page.getByRole('button', { name: /^cancel$/i }).first().click().catch(() => {})

  // C: only the tags change: the back is not written.
  const modBefore = anki.notes.get(idC).mod
  await openEditor(page, 'escalera')
  const tagBox = page.locator('main input').filter({ hasNot: page.locator('[type=checkbox]') })
  const tagsInput = page.locator('main input[value*="invented"]').first()
  await tagsInput.fill('invented extra-tag').catch(() => {})
  await save(page)
  check(backOf(idC) === BACK_C, 'C: the untouched back is byte-identical')
  check(!(writes.get(idC) || []).some((f) => f.includes('Back')), `C: the back was never written (writes ${JSON.stringify(writes.get(idC) || [])})`)

  // D: a line added ABOVE the first line stays its own line (a review found it fused into the old first line).
  box = await openEditor(page, 'barco')
  await box.fill('Nota: común\n' + (await box.inputValue()))
  await save(page)
  // A labelled back: the new line's label is bolded like a new card back's; the old lines are kept byte for byte.
  check(await waitFor(() => backOf(idD) === '<b>Nota:</b> común<br>' + BACK_D, 8000), `D: the new top line is its own line (got ${JSON.stringify(backOf(idD))})`)
  check(!(writes.get(idD) || []).some((f) => f.includes('Front')), 'D: the untouched front was not written')
  check(await waitFor(() => anki.notes.get(idC).tags.includes('extra-tag'), 6000), `C: the tag change itself went in (tags ${JSON.stringify(anki.notes.get(idC).tags)}, mod ${modBefore})`)
  void tagBox
  check(!errors.length, `no page errors (${errors.join(' | ')})`)
  await context.close()

  // Phone width, dark: the refusal message fits and reads.
  stopApp()
  await sleep(1500)
  check(await startApp('dark'), 'the dev server starts again (dark theme)')
  ;({ page, errors, context } = await openPage({ width: 390, height: 844 }))
  await pickPlayer(page)
  await waitFor(async () => (await page.getByText('puerta').count()) > 0, 30000)
  box = await openEditor(page, 'puerta')
  await setLine(box, 1, 'la puerta es verde')
  await save(page)
  check(await waitFor(async () => (await page.getByText(/Edit that line in Anki itself/).count()) > 0, 6000), 'phone: the refusal shows')
  check(backOf(idB) === wantB, 'phone: the card in Anki was not changed')
  await shot(page, 'B2-refused-phone-dark')
  check(!errors.length, `phone: no page errors (${errors.join(' | ')})`)
  await context.close()
} catch (e) {
  check(false, `the run finished (${e.message.split('\n')[0]})`)
} finally {
  await browser?.close().catch(() => {})
  if (server) stopApp()
  await fake.close?.()
  for (const d of Object.values(folders || {})) fs.rmSync(d, { recursive: true, force: true })
}
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} passed; screenshots in ${SHOTS}`)
process.exit(failed.length ? 1 : 0)
