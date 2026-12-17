// THE AI EDIT PATHS KEEP A CARD'S FORMATTING (src/utils/aiFieldWrite.js), checked in the real app: the fake
// AnkiConnect (server.mjs) and the dev server on invented temporary data, driven in Playwright's bundled Chromium
// (muted, every AI host stubbed: the stub answers by the call's system prompt). Invented cards:
//   A. bulk edit Accept rewrites one line of a back with a picture, a bold label and a recording: the write keeps
//      the picture, the label and the recording, and changes only that line;
//   B. bulk edit Accept changes a line holding an italic word: refused, the card is not written, the row shows the
//      reason and the suggestion with a Copy button that puts the suggested text on the clipboard;
//   L. a Leech Doctor fix changes a plain line of a back with an italic word elsewhere: applied, the italic stays;
//   M. a Leech Doctor fix changes a line holding an italic word: refused, no write, the suggestion to copy shown.
//   D. a duplicate merge (it rewrites the survivor and DELETES the duplicate): the survivor has a bold label, an
//      italic word and a recording with its linked credit, the picture lives only on the duplicate: read back,
//      nothing is lost and the duplicate is gone;
//   E. a duplicate merge whose duplicate has formatting: refused, BOTH notes kept unchanged, the merge to copy shown;
//   R. the feedback chat's update_card on a back with a picture, a bold label and a recording with credit: applied,
//      all kept;
//   S. the feedback chat's update_card changing a line with an italic word: refused, no write, the receipt says so
//      and the suggestion to copy is in the chat.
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
// D and E: two duplicate groups (same front). The survivor is the older note (added first).
const CREDIT_D = '<div>\u{1F50A} <a href="https://example.org/faro-invented">Invented Speaker · CC BY-SA</a></div>'
const BACK_D1 = '<b>Traducción</b>: lighthouse<br>el <i>faro</i> brilla<br>[sound:faro-invented.mp3]' + CREDIT_D
const BACK_D2 = '<img src="faro-invented.jpg">Traducción: lighthouse<br>Sinónimo: linterna'
const BACK_E1 = 'Traducción: buoy'
const BACK_E2 = 'Traducción: buoy<br>la <i>boya</i> roja'
const idD1 = add('faro', BACK_D1), idD2 = add('faro', BACK_D2), idE1 = add('boya', BACK_E1), idE2 = add('boya', BACK_E2)
// R and S (the feedback chat): added for their round only, when the deck holds just them.
const CREDIT_R = '<div>\u{1F50A} <a href="https://example.org/remo-invented">Invented Speaker · CC BY-SA</a></div>'
const BACK_R = '<img src="remo-invented.jpg">Traducción: oar<br><b>Ejemplo</b>: el remo flota<br>[sound:remo-invented.mp3]' + CREDIT_R
const BACK_S = 'Traducción: sail<br>la <i>vela</i> blanca'
const backOf = (id) => anki.notes.get(id)?.fields.Back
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
// The merge: one merged text per group, by the headword the app sent with it.
const MERGED = { faro: { Front: 'faro', Back: 'Traducción: lighthouse\nel faro brilla\nSinónimo: linterna' }, boya: { Front: 'boya', Back: 'Traducción: buoy\nla boya roja' } }
const meaningOf = (back) => (String(back).match(/Traducción:\s*([^<\n]+)/) || [])[1]?.trim() || ''
const frontOfMeaning = (meaning) => { for (const n of anki.notes.values()) if (meaningOf(n.fields.Back) === meaning) return n.fields.Front; return null }
function aiReply(sys, user) {
  const all = `${sys}\n${user}`
  if (all.includes('You analyze flashcard quality')) return BULK
  if (all.includes('You review proposed flashcard edits')) return '{}'
  if (all.includes('Leech Doctor')) return LEECH
  if (all.includes('You confirm whether similar-looking flashcards')) return '[]'
  if (all.includes('You merge duplicate flashcards')) {
    return JSON.stringify([...user.matchAll(/"group":(\d+),"headword":"([^"]+)"/g)].map(([, g, h]) => ({ group: Number(g), headword: h, mergedFields: MERGED[h] || {} })))
  }
  if (all.includes('You are a study tutor')) {
    const front = (sys.match(/Front: "([^"]+)"/) || [])[1]
    if (front === 'remo') return 'Listo. <action>{"type":"update_card","newBack":"Traducción: oar\\nEjemplo: el remo flota en el agua"}</action>'
    if (front === 'vela') return 'Listo. <action>{"type":"update_card","newBack":"Traducción: sail\\nla vela es blanca"}</action>'
    return 'Vale.'
  }
  // Study: one question per card from its meaning, every answer graded right (as dev/fake-anki/outbox-check.mjs).
  const front = (user.match(/Card front: "([^"]+)"/) || [])[1]?.trim()
  const note = [...anki.notes.values()].find((n) => n.fields.Front === front)
  const meaning = note ? meaningOf(note.fields.Back) : 'thing'
  if (/generate structured flashcard quiz questions/i.test(sys)) {
    const n = Number((user.match(/Return a JSON array of exactly (\d+) objects/) || [])[1]) || 1
    const q = { question: `Translate to Spanish: '${meaning}'`, type: 'recall', hint1: `A harbor word for ${meaning}`, hint2: null, acceptedAnswers: [front || 'x'], goal: 'word', choices: [front || 'x', 'lento', 'pesado', 'oscuro'], answerIdx: 0, pose: 'default' }
    return JSON.stringify(Array.from({ length: n }, () => q))
  }
  if (/review flashcard quiz questions before a learner sees them/i.test(sys)) return JSON.stringify([0, 1, 2, 3, 4].map((i) => ({ i, ok: true })))
  if (/check multiple-choice options before a learner sees them/i.test(sys)) return '{"flagged": []}'
  if (/^Evaluate ALL answers for this flashcard/.test(user)) return JSON.stringify([{ correct: true, feedback: 'Right.', notes: [] }])
  if (/You write multiple-choice options for a quiz question/i.test(sys)) return JSON.stringify({ choices: [front || 'x', 'faro', 'fardo', 'fango'], answerIdx: 0 })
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
      let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
      const user = (b.messages || []).map((m) => (typeof m.content === 'string' ? m.content : (m.content || []).map((c) => c.text || '').join(''))).join('\n')
      const sys = Array.isArray(b.system) ? b.system.map((x) => x.text || '').join('') : String(b.system || '')
      const text = aiReply(sys, user)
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

  // ── Desktop, light: duplicate merges (D applied, E refused) ──
  stopApp(); await sleep(1500)
  check(await startApp('light', 'deck'), 'the dev server starts again (duplicate merges)')
  ;({ page, errors, context } = await openPage({ width: 1400, height: 900 }))
  await pickPlayer(page)
  await waitFor(async () => (await page.locator('text=faro >> visible=true').count()) > 0, 30000)
  await page.getByRole('button', { name: 'Scan for duplicates' }).click()
  const pickDup = page.locator('button[title="Select: will merge when you click Merge selected"]')
  check(await waitFor(async () => (await pickDup.count()) === 2, 40000), 'the scan finds the two duplicate groups')
  await shot(page, 'merge-groups')
  for (let i = (await pickDup.count()) - 1; i >= 0; i--) await pickDup.nth(i).click()
  await page.getByRole('button', { name: /Merge 2 selected/ }).click()
  await page.locator('[data-app-dialog]').getByRole('button', { name: 'OK' }).click()
  await waitFor(async () => (await page.locator('[data-dup-refused]').count()) > 0, 20000)
  await sleep(1000)
  const d1 = backOf(idD1) || ''
  const at = (s) => d1.indexOf(s)
  check(anki.notes.has(idD1) && !anki.notes.has(idD2), `D: the survivor stays, the duplicate is deleted (${anki.notes.has(idD1)}, ${anki.notes.has(idD2)})`)
  // The new line takes the survivor's bold label style ("<b>Sinónimo:</b> linterna").
  check(['<b>Traducción</b>: lighthouse', 'el <i>faro</i> brilla', '<b>Sinónimo:</b> linterna', '<img src="faro-invented.jpg">', CREDIT_D].every((s) => at(s) >= 0),
    `D: nothing lost: bold label, italic, the new line, the duplicate's picture and the linked credit (got ${JSON.stringify(d1)})`)
  check((d1.match(/\[sound:faro-invented\.mp3\]/g) || []).length === 1 && at(CREDIT_D) > at('[sound:faro-invented.mp3]'), 'D: the recording once, its credit right after it')
  check(writes.get(idD1) === 1, `D: survivor written once (${writes.get(idD1) || 0})`)
  check(anki.notes.has(idE1) && anki.notes.has(idE2) && backOf(idE1) === BACK_E1 && backOf(idE2) === BACK_E2 && !writes.get(idE1) && !writes.get(idE2),
    'E: the refused merge deleted nothing and wrote nothing')
  const drow = page.locator('[data-dup-refused]')
  check(await drow.count() === 1 && /formatting/i.test(await drow.innerText()), 'E: its group stays with the reason')
  check(/la boya roja/.test(await drow.locator('[data-copy-suggestion]').innerText().catch(() => '')), 'E: the merged text is shown to copy')
  await drow.scrollIntoViewIfNeeded()
  await shot(page, 'merge-refused-desktop-light')
  const c3 = await counts(page)
  check(c3.merge?.applied === 1 && c3.merge?.formatting === 1, `merge counts: 1 applied, 1 refused (${JSON.stringify(c3.merge)})`)
  check(errors.length === 0, `no page errors in the merges (${errors.join(' | ')})`)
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

  // ── Desktop, light: the feedback chat's update_card (R applied, S refused) ──
  stopApp(); await sleep(1500)
  const inDeck = [...new Set([...anki.cards.values()].filter((c) => c.deckName === DECK).map((c) => c.note))]
  anki.act('deleteNotes', { notes: inDeck }) // the deck holds just the two chat cards, so a session asks both
  const idR = add('remo', BACK_R), idS = add('vela', BACK_S)
  check(await startApp('light', 'study'), 'the dev server starts again (Study)')
  ;({ page, errors, context } = await openPage({ width: 1400, height: 900 }))
  await pickPlayer(page)
  const answerBox = async () => { for (const sel of ['main input[placeholder^="Type your answer"]', 'main textarea[placeholder^="Type your answer"]']) { const el = await page.$(sel); if (el && await el.isVisible()) return el } return null }
  const now = page.getByRole('button', { name: /study now/i })
  await waitFor(async () => (await now.count()) > 0, 30000)
  await now.first().click()
  await sleep(1500)
  const start = page.getByRole('button', { name: /^(▶\s*)?start/i })
  if (await start.count()) await start.first().click()
  check(await waitFor(async () => !!(await answerBox()), 40000), 'a study session starts on the two chat cards')
  let answered = 0
  for (let k = 0; k < 2; k++) {
    const q = await page.evaluate(() => { const t = document.querySelector('main')?.innerText || ''; return t.match(/Translate to Spanish: '([^']+)'/)?.[1] || t.match(/se dice «([^»]+)»/)?.[1] || t.match(/how do you say “([^”]+)”/)?.[1] || null })
    const front = q && frontOfMeaning(q)
    const el = await answerBox()
    if (!front || !el) break
    await el.fill(front); await el.press('Enter'); answered++
    await sleep(2500)
    if (k === 0 && !(await waitFor(async () => !!(await answerBox()), 20000))) break
  }
  check(answered === 2, `both chat cards answered (${answered})`)
  const graded = page.getByRole('button', { name: /Show graded cards/ })
  if (await waitFor(async () => (await graded.count()) > 0, 20000)) await graded.first().click()
  async function chatOn(front, text) {
    const head = page.locator(`button.chev-btn[aria-label="${front}"]`).first()
    await waitFor(async () => (await head.count()) > 0 && !(await head.isDisabled()), 30000)
    // A celebration (streak, daily goal) can cover the screen after a session: closed as a learner would.
    for (let i = 0; i < 3; i++) { const c = page.getByRole('button', { name: /^continue$/i }); if (await c.count() && await c.first().isVisible()) { await c.first().click().catch(() => {}); await sleep(700) } else break }
    await shot(page, `chat-${front}-before`)
    if ((await head.getAttribute('aria-expanded')) !== 'true') await head.click({ timeout: 15000 })
    // THIS card's chat box: the session shuffles the cards, and "the last box on the page" was the other card's
    // whenever this one came first (the message went to the wrong card). The innermost block holding both the card's
    // header and a chat box is the card.
    const chatBox = 'input[placeholder^="Fix a typo, flag a bad question"]'
    const input = page.locator('div').filter({ has: head }).filter({ has: page.locator(chatBox) }).last().locator(chatBox).first()
    await waitFor(async () => (await input.count()) > 0, 10000)
    await input.fill(text); await input.press('Enter')
  }
  await chatOn('remo', 'Please add more to the example')
  check(await waitFor(async () => (await page.getByText('Card updated in Anki').count()) > 0, 30000), 'R: the chat says the card was updated')
  check(backOf(idR) === '<img src="remo-invented.jpg">Traducción: oar<br><b>Ejemplo</b>: el remo flota en el agua<br>[sound:remo-invented.mp3]' + CREDIT_R,
    `R: only the edited line changed; picture, bold label, recording and credit kept (got ${JSON.stringify(backOf(idR))})`)
  await shot(page, 'chat-applied-desktop-light')
  await chatOn('vela', 'Change the example please')
  check(await waitFor(async () => (await page.getByText(/Card not changed: a line I'd change has formatting/).count()) > 0, 30000), 'S: the receipt says the card was not changed, and why')
  check(backOf(idS) === BACK_S && !writes.get(idS), 'S: the line with an italic word was refused, the card not written')
  const chatCopy = page.locator('[data-copy-suggestion]').filter({ hasText: 'la vela es blanca' }).first()
  check(/la vela es blanca/.test(await chatCopy.innerText().catch(() => '')), 'S: the suggestion is in the chat to copy')
  await chatCopy.scrollIntoViewIfNeeded().catch(() => {})
  await shot(page, 'chat-refused-desktop-light')
  const c4 = await counts(page)
  check(c4.chat?.applied === 1 && c4.chat?.formatting === 1, `chat counts: 1 applied, 1 refused (${JSON.stringify(c4.chat)})`)
  check(errors.length === 0, `no page errors in the feedback chat (${errors.join(' | ')})`)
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
// The summary names every failing case with its reason: a run read by its last line alone must not hide them.
console.log(failed ? `${failed} FAILED of ${results.length}:\n${results.filter((r) => !r.ok).map((r) => `  - ${r.what}`).join('\n')}` : `all ${results.length} passed`)
process.exit(failed ? 1 : 0)
