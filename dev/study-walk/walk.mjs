// STUDY WALK: drives the real Study tab end to end in Playwright's bundled headless Chromium, with EVERY external call
// stubbed: Ebiki's own /api routes answer from in-memory fakes (config, modes, keys, the blob store, feature data,
// players...), AnkiConnect (POST /api/anki) is a fake collection, and the AI provider host answers by prompt kind.
// Nothing reaches the owner's data folder, Anki or an AI provider. Only GETs of the page and its static files reach the
// dev server; an /api request this file does not know is ABORTED and printed.
//
//   node dev/study-walk/walk.mjs            (APP_URL, default http://localhost:3001/; SHOTS = screenshot folder)
//
// Setup: a language mode learning Spanish (app in English), deck "Walk Spanish" with 25 invented cards; "rápido" is the
// only due review card (so it is always asked first), the rest are new. The scenarios cover the answer appeal and the
// remembered accepted answers (wip/appeal). Exit 1 on a FAIL.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const APP_URL = (process.env.APP_URL || 'http://localhost:3001/').replace(/\/?$/, '/')
const ORIGIN = new URL(APP_URL).origin
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'study-walk-shots')
fs.mkdirSync(SHOTS, { recursive: true })
const VERBOSE = !!process.env.WALK_VERBOSE

// ── Playwright: playwright-core outside the repo (same folder as the run-ebiki skill), bundled Chromium only ─────────
// Never the installed Chrome or Edge (driving them locked the owner's Windows account): no executablePath anywhere.
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const entry = path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')
if (!fs.existsSync(entry)) {
  console.log('installing playwright-core into', DEPS, '(first run only)')
  fs.mkdirSync(DEPS, { recursive: true })
  const r = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install', '--no-fund', '--no-audit', 'playwright-core'], { cwd: DEPS, stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0 || !fs.existsSync(entry)) { console.error('could not install playwright-core'); process.exit(1) }
}
const { chromium } = await import(pathToFileURL(entry).href)
if (!fs.existsSync(chromium.executablePath())) {
  const r = spawnSync(process.execPath, [path.join(DEPS, 'node_modules', 'playwright-core', 'cli.js'), 'install', 'chromium'], { stdio: 'inherit' })
  if (r.status !== 0) { console.error('could not install the bundled Chromium'); process.exit(1) }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 250) { const end = Date.now() + ms; while (Date.now() < end) { try { if (await fn()) return true } catch {} await sleep(step) } return false }

// ── invented data ──────────────────────────────────────────────────────────────────────────────────────────────────
const DECK = 'Walk Spanish'
const MODE_ID = 4242
const MODE = {
  id: MODE_ID, name: 'Walk Spanish Record', type: 'language', ankiDeck: DECK, description: 'Spanish vocabulary for everyday life',
  fields: {}, teachStyle: 'language',
  studyRules: { studyLanguage: 'Spanish', quizLanguage: '', questionsPerCard: 1, cardsAtOnce: 3, questionLadder: true, wordHints: false, grammarFeedback: false, learnMoment: false, accentDrill: true, adaptive: false }, // learnMoment off: "I Don't Know" ends the card at once (scenario 4)
}
// [front, English meaning]. All invented for this walk.
const WORDS = [
  ['rápido', 'fast'], ['ventana', 'window'], ['cuchara', 'spoon'], ['montaña', 'mountain'], ['pájaro', 'bird'],
  ['manzana', 'apple'], ['zapato', 'shoe'], ['nube', 'cloud'], ['puente', 'bridge'], ['llave', 'key'],
  ['tormenta', 'storm'], ['camisa', 'shirt'], ['espejo', 'mirror'], ['jardín', 'garden'], ['reloj', 'clock'],
  ['almohada', 'pillow'], ['tenedor', 'fork'], ['ladrillo', 'brick'], ['sombra', 'shadow'], ['tijeras', 'scissors'],
  ['vela', 'candle'], ['escalera', 'staircase'], ['bolsillo', 'pocket'], ['cosecha', 'harvest'], ['hormiga', 'ant'],
  // Scenario 5: a NEW card whose back has a labelled meaning AND an example line (tier 0 from the card's own fields).
  ['árbol', 'tree', 'Traducción: tree<br>Ejemplo: El árbol es alto.'],
]
const CARDS = WORDS.map(([front, meaning, backHtml], i) => {
  const due = i === 0 // the one due review card
  const back = backHtml || `Traducción: ${meaning}`
  return {
    cardId: 1700000000000 + i, note: 1600000000000 + i, deckName: DECK, modelName: 'Basic', ord: 0,
    fields: { Front: { value: front, order: 0 }, Back: { value: back, order: 1 } },
    question: front, answer: back, css: '',
    type: due ? 2 : 0, queue: due ? 2 : 0, interval: due ? 10 : 0, due: due ? 1 : 100 + i, reps: due ? 5 : 0, lapses: 0, left: 0, factor: due ? 2500 : 0, mod: 1700000000,
    meaning,
  }
})
const byFront = new Map(CARDS.map((c) => [c.fields.Front.value, c]))
const byId = new Map(CARDS.map((c) => [c.cardId, c]))
const FAKE_KEY = ['sk', 'ant', 'walk', 'invented', 'key'].join('-') + '0'.repeat(40) // shaped like one, never valid

// ── in-memory stores (kept across reloads) ─────────────────────────────────────────────────────────────────────────
const store = {
  config: { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'study', intelligence: 'normal', lastModelCheck: Date.now(), studyAutoSync: true, studyAutoSyncMinutes: 5, showTokenUsage: false, factCheck: false },
  modes: [MODE], activeModeId: MODE_ID,
  blobs: new Map(),   // discover-store kind|mode -> content
  media: new Map(),   // anki media filename -> base64
  feature: new Map(), // feature|key -> value
  players: new Map(),
  playerLocal: { machineId: 'walkmachine01', playerId: '' },
}
const log = { anki: {}, ai: [], questionPrompts: [], unknownAi: [], unexpected: [], blobWrites: [], gradePrompts: [], appealPrompts: [], external: new Set() }
// What the AI stubs decide, set per scenario: front -> grading row; front -> appeal verdict.
const plan = { grade: new Map(), appeal: new Map() }

// ── fake AnkiConnect ───────────────────────────────────────────────────────────────────────────────────────────────
const reviewer = { queue: [] }
// The deck as the scenario wants it: `only` (fronts) narrows it (scenario 5 studies the árbol card alone); árbol is
// left out of the other sessions so the appeal scenarios meet generated questions.
const deckView = { only: null }
function cardsForQuery(q) {
  const s = String(q || '')
  let list = deckView.only ? CARDS.filter((c) => deckView.only.includes(c.fields.Front.value)) : CARDS.filter((c) => c.fields.Front.value !== 'árbol')
  const cid = s.match(/cid:(\d+)/); if (cid) list = list.filter((c) => c.cardId === Number(cid[1]))
  const nid = s.match(/nid:(\d+)/); if (nid) list = list.filter((c) => c.note === Number(nid[1]))
  if (/deck:/.test(s) && !s.includes(DECK)) return []
  if (/\(is:due OR is:new\)/.test(s)) list = list.filter((c) => c.queue === 2 || c.queue === 0)
  else if (/is:due/.test(s)) list = list.filter((c) => c.queue === 2)
  else if (/is:new/.test(s)) list = list.filter((c) => c.queue === 0)
  if (/is:review/.test(s)) list = list.filter((c) => c.type === 2)
  if (/-is:new/.test(s)) list = list.filter((c) => c.type !== 0)
  return list
}
const publicCard = ({ meaning, ...c }) => c
function anki(action, params = {}) {
  log.anki[action] = (log.anki[action] || 0) + 1
  switch (action) {
    case 'version': return 6
    case 'multi': return (params.actions || []).map((a) => { try { return { result: anki(a.action, a.params), error: null } } catch (e) { return { result: null, error: e.message } } })
    case 'deckNames': return ['Default', DECK]
    case 'deckNamesAndIds': return { Default: 1, [DECK]: 2 }
    case 'createDeck': return 2
    case 'modelNames': return ['Basic']
    case 'modelFieldNames': return ['Front', 'Back']
    case 'findCards': return cardsForQuery(params.query).map((c) => c.cardId)
    case 'findNotes': return [...new Set(cardsForQuery(params.query).map((c) => c.note))]
    case 'cardsInfo': return (params.cards || []).map((id) => byId.get(Number(id))).filter(Boolean).map(publicCard)
    case 'notesInfo': return (params.notes || []).map((nid) => CARDS.find((c) => c.note === Number(nid))).filter(Boolean)
      .map((c) => ({ noteId: c.note, modelName: 'Basic', tags: ['walk'], fields: c.fields, cards: [c.cardId], mod: c.mod }))
    case 'getDeckStats': return { 2: { deck_id: 2, name: DECK, new_count: 20, learn_count: 0, review_count: 1, total_in_deck: CARDS.length } }
    case 'getNumCardsReviewedToday': return 0
    case 'getNumCardsReviewedByDay': return []
    case 'cardReviews': return []
    case 'getReviewsOfCards': return Object.fromEntries((params.cards || []).map((id) => [String(id), []]))
    case 'areSuspended': return (params.cards || []).map(() => false)
    case 'areDue': return (params.cards || []).map((id) => byId.get(Number(id))?.queue === 2)
    case 'sync': return null
    case 'guiDeckReview': reviewer.queue = cardsForQuery(`deck:"${params.name}" (is:due OR is:new)`).map((c) => c.cardId); return true
    case 'guiCurrentCard': { const id = reviewer.queue[0]; if (!id) return null; const c = byId.get(id); return { cardId: id, question: c.question, answer: c.answer, deckName: DECK, modelName: 'Basic', buttons: [1, 2, 3, 4], nextReviews: ['<1m', '<10m', '1d', '4d'], fields: c.fields } }
    case 'guiShowAnswer': return true
    case 'guiAnswerCard': reviewer.queue.shift(); return true // the fake never reschedules: the next session sees the same due card
    case 'guiDeckBrowser': return true
    case 'setDueDate': case 'insertReviews': case 'answerCards': case 'forgetCards': case 'unsuspend': return true
    case 'storeMediaFile': store.media.set(params.filename, params.data); if (/accepted/.test(params.filename)) log.blobWrites.push({ via: 'anki', name: params.filename, json: b64dec(params.data) }); return params.filename
    case 'retrieveMediaFile': return store.media.has(params.filename) ? store.media.get(params.filename) : false
    case 'canAddNotes': return (params.notes || []).map(() => true)
    case 'addTags': case 'removeTags': case 'updateNoteFields': case 'changeDeck': case 'deleteNotes': return null
    default:
      log.anki['UNHANDLED:' + action] = (log.anki['UNHANDLED:' + action] || 0) + 1
      return null
  }
}
const b64dec = (b64) => { try { return Buffer.from(b64, 'base64').toString('utf8') } catch { return '' } }

// ── fake AI provider (Anthropic Messages API shape) ────────────────────────────────────────────────────────────────
function cardOfPrompt(user) {
  const m = String(user).match(/Card front: "([^"]+)"/)
  return m ? byFront.get(m[1].trim()) || null : null
}
function questionFor(card) {
  return {
    question: `Translate to Spanish: '${card.meaning}'`, type: 'recall', hint1: `An everyday word for ${card.meaning}`, hint2: null,
    acceptedAnswers: [card.fields.Front.value], goal: 'word',
    choices: [card.fields.Front.value, 'lento', 'pesado', 'oscuro'], answerIdx: 0, pose: 'default',
  }
}
function aiReply(system, user) {
  const sys = String(system || ''), u = String(user || '')
  const card = cardOfPrompt(u)
  if (/generate structured flashcard quiz questions/i.test(sys)) {
    const n = Number((u.match(/Return a JSON array of exactly (\d+) objects/) || [])[1]) || 1
    log.questionPrompts.push({ front: card?.fields.Front.value, tier: (u.match(/TIER (\d)/) || [])[1] })
    return { kind: 'questions', text: JSON.stringify(Array.from({ length: n }, () => questionFor(card || CARDS[1]))) }
  }
  if (/review flashcard quiz questions before a learner sees them/i.test(sys)) return { kind: 'review', text: JSON.stringify([0, 1, 2, 3, 4].map((i) => ({ i, ok: true }))) }
  if (/check multiple-choice options before a learner sees them/i.test(sys)) return { kind: 'optionCheck', text: '{"flagged": []}' }
  if (/^Evaluate ALL answers for this flashcard/.test(u)) {
    log.gradePrompts.push({ front: card?.fields.Front.value, prompt: u })
    const row = plan.grade.get(card?.fields.Front.value) || { correct: true, feedback: 'Right.', notes: [] }
    return { kind: 'grade', text: JSON.stringify([row]) }
  }
  if (/^A learner says this answer was marked wrong unfairly/.test(u)) {
    log.appealPrompts.push({ front: card?.fields.Front.value, prompt: u })
    const v = plan.appeal.get(card?.fields.Front.value) || { correct: false, why: 'The card asks for another word.' }
    return { kind: 'appeal', text: JSON.stringify(v) }
  }
  if (/pose/i.test(sys) && /default/.test(sys)) return { kind: 'pose', text: 'default' }
  // The background options call (buildOpenChoicesPrompt): 4 options, the asked word first, wrong ones sharing its prefix.
  if (/You write multiple-choice options for a quiz question/i.test(sys)) {
    const word = (u.match(/The correct option is exactly "([^"]+)"/) || [])[1] || card?.fields.Front.value || 'x'
    const pre = (u.match(/Each wrong option starts with "([^"]+)"/) || [])[1] || ''
    const wrong = ['ada', 'eno', 'ilo'].map((s) => `${pre || word.slice(0, 1)}${s}`)
    log.choicePrompts = (log.choicePrompts || 0) + 1
    return { kind: 'choices', text: JSON.stringify({ choices: [word, ...wrong], answerIdx: 0 }) }
  }
  if (/options|choices/i.test(sys + u) && /JSON/i.test(sys + u)) return { kind: 'choices?', text: '{"choices": []}' }
  log.unknownAi.push({ system: sys.slice(0, 160), user: u.slice(0, 200) })
  return { kind: 'unknown', text: '{}' }
}

// ── /api fakes ─────────────────────────────────────────────────────────────────────────────────────────────────────
const json = (route, body, status = 200, headers = {}) => route.fulfill({ status, contentType: 'application/json', headers, body: JSON.stringify(body) })
async function api(route) {
  const req = route.request()
  const url = new URL(req.url())
  const p = url.pathname, m = req.method()
  let body = null
  try { body = req.postData() ? JSON.parse(req.postData()) : null } catch { body = req.postData() }
  const q = url.searchParams
  if (p === '/api/anki' && m === 'POST') return json(route, { result: anki(body?.action, body?.params), error: null })
  if (p === '/api/config') {
    if (m === 'GET') return json(route, store.config)
    if (m === 'POST') { const { __unset, ...rest } = body || {}; Object.assign(store.config, rest); for (const k of __unset || []) delete store.config[k]; return json(route, { ok: true }) }
  }
  if (p === '/api/modes' && m === 'GET') return json(route, { modes: store.modes, activeModeId: store.activeModeId })
  if (p === '/api/modes' && m === 'POST') { if (Array.isArray(body?.modes) && body.modes.length) store.modes = body.modes; if (body?.activeModeId) store.activeModeId = body.activeModeId; return json(route, { ok: true }) }
  if (p === '/api/modes/knowledge' && m === 'GET') return json(route, { content: null, fileCount: 0, files: [] })
  if (p === '/api/keys') return m === 'GET' ? json(route, { anthropic: FAKE_KEY }) : json(route, { ok: true })
  if (p === '/api/ankiformat') return json(route, null)
  if (p === '/api/ankiconnect') return json(route, { installed: true, addon: true, configured: true, ankiRunning: true, ankiMainWindow: true, canInstall: false })
  if (p === '/api/deck-migration' && m === 'GET') return json(route, { done: true, usage: {}, unsure: false, pending: false, backup: null })
  if (p === '/api/discover-store') {
    const key = `${q.get('kind')}|${q.get('mode')}`
    if (m === 'GET') return json(route, { content: store.blobs.get(key) || '', shared: false })
    if (m === 'POST') { store.blobs.set(key, body?.content ?? ''); if (q.get('kind') === 'accepted') log.blobWrites.push({ via: 'store', name: key, json: body?.content }); return json(route, { ok: true }) }
  }
  if (p === '/api/feature-data') {
    const key = `${q.get('feature')}|${q.get('key')}`
    if (m === 'GET') return json(route, { value: store.feature.has(key) ? store.feature.get(key) : null })
    if (m === 'POST') { store.feature.set(key, body?.value ?? null); return json(route, { ok: true }) }
  }
  // This computer's player: what the game picked is kept, so a reload does not ask "Who is studying?".
  if (p === '/api/player-local') { if (m === 'POST' && body && 'playerId' in body) store.playerLocal.playerId = body.playerId; return json(route, store.playerLocal) }
  if (p === '/api/players') { if (m === 'GET') return json(route, { players: [...store.players.values()], unreadable: [] }); if (body?.player?.id) store.players.set(body.player.id, body.player); return json(route, { player: body?.player }) }
  if (p === '/api/game-inbox') return json(route, m === 'GET' ? { items: [] } : { ok: true })
  if (p === '/api/deck-progress') return json(route, m === 'GET' ? { content: '' } : { ok: true })
  if (p === '/api/question-bank') return json(route, m === 'GET' ? { sets: [] } : { ok: true })
  if (p === '/api/chats' || p === '/api/chats-old') return json(route, m === 'GET' ? [] : { ok: true })
  if (p === '/api/usage') return json(route, m === 'GET' ? { models: {}, prices: {} } : { ok: true })
  if (p === '/api/alive' || p === '/api/bye' || p === '/api/log' || p === '/api/launchmode/hello') return route.fulfill({ status: 204, body: '' })
  if (p === '/api/launchmode') return json(route, { mode: 'browser' })
  if (p === '/api/launch-overlay') return json(route, { running: false })
  if (p === '/api/offline') return json(route, { offline: false, pending: 0, changes: [] })
  if (p === '/api/datadir') return json(route, { dataDir: '', shared: false })
  if (p === '/api/update') return json(route, { gitAvailable: false, reachable: false, updateAvailable: false })
  if (p === '/api/chatgpt/status') return json(route, { signedIn: false })
  if (p === '/api/sync-backup') return json(route, { ok: true })
  if (m === 'GET') { log.unexpected.push(`GET ${p}${url.search} (answered 404)`); return json(route, { error: 'not stubbed' }, 404) }
  log.unexpected.push(`${m} ${p}${url.search} (ABORTED) ${String(req.postData() || '').slice(0, 120)}`)
  return route.abort()
}

async function wire(context) {
  await context.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  await context.route('**/*', async (route) => {
    const req = route.request()
    const url = new URL(req.url())
    if (url.origin === ORIGIN) {
      if (url.pathname.startsWith('/api/')) return api(route)
      if (req.method() === 'GET') return route.continue()
      log.unexpected.push(`${req.method()} ${url.pathname} (ABORTED, non-GET to the dev server)`)
      return route.abort()
    }
    if (url.hostname === 'api.anthropic.com') {
      if (url.pathname.startsWith('/v1/models')) return json(route, { data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'claude-opus-5-5' }] })
      let b = {}; try { b = JSON.parse(req.postData() || '{}') } catch {}
      const user = typeof b.messages?.[0]?.content === 'string' ? b.messages[0].content : (b.messages?.[0]?.content || []).map((c) => c.text || '').join('')
      const { kind, text } = aiReply(b.system, user)
      log.ai.push(kind)
      return json(route, { id: 'msg_walk', type: 'message', role: 'assistant', model: b.model, content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 10 } })
    }
    log.external.add(url.host) // fonts, Wiktionary, any other host: never reached
    return route.abort()
  })
}

// ── checks and helpers ─────────────────────────────────────────────────────────────────────────────────────────────
const results = []
const check = (ok, what, evidence = '') => { results.push({ ok: !!ok, what, evidence }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}${evidence ? `  [${evidence}]` : ''}`) }
let shotN = 0
const shot = async (page, label) => { const f = path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${label}.png`); await page.screenshot({ path: f }); console.log('shot:', f); return f }

async function openApp(browser, { viewport = { width: 1400, height: 900 }, theme = 'light', clearSession = false } = {}) {
  store.config.appTheme = theme
  const context = await browser.newContext({ viewport })
  await wire(context)
  const page = await context.newPage()
  const errors = []
  page.on('console', (msg) => { if (msg.type() === 'error' && !/Failed to load resource/.test(msg.text())) errors.push(msg.text().slice(0, 300)) })
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message.slice(0, 300)))
  if (VERBOSE) page.on('console', (msg) => { if (/\[Study\]/.test(msg.text())) console.log('   page:', msg.text().slice(0, 200)) })
  await page.goto(APP_URL, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('text=Talk to Ebi', { timeout: 40000 })
  if (clearSession) await page.evaluate(() => { localStorage.removeItem('ebiki-study-session') })
  await sleep(1200)
  return { context, page, errors }
}

// Study tab → "Study Now" → Start. Returns once a question input shows.
async function startStudy(page) {
  await page.click('nav [aria-label="Study"]', { timeout: 5000 }).catch(() => {})
  await sleep(600)
  const now = page.getByRole('button', { name: /study now/i })
  if (await now.count()) await now.first().click()
  await sleep(1200)
  const start = page.getByRole('button', { name: /^(▶\s*)?start/i })
  if (await start.count()) await start.first().click()
  const ok = await waitFor(async () => (await answerBox(page)) !== null, 30000)
  if (!ok) await shot(page, 'start-failed')
  return ok
}
async function answerBox(page) {
  // The placeholder reads "Type your answer..." and, after a miss, "Try Again...".
  for (const sel of ['main input[placeholder^="Type your answer"]', 'main input[placeholder^="Try Again"]', 'main textarea[placeholder^="Type your answer"]', 'main textarea[placeholder^="Try Again"]']) {
    const el = await page.$(sel)
    if (el && await el.isVisible()) return el
  }
  return null
}
async function questionText(page) {
  // Generated questions read "Translate to Spanish: '<meaning>'" (questionFor below); a NEW card's question is built
  // from its fields with no AI call (utils/fieldQuestion.js): "... how do you say “<meaning>”?".
  return page.evaluate(() => {
    const txt = document.querySelector('main')?.innerText || ''
    return txt.match(/Translate to Spanish: '([^']+)'/)?.[1] || txt.match(/how do you say “([^”]+)”\?/)?.[1] || null
  })
}
const frontOfMeaning = (meaning) => CARDS.find((c) => c.meaning === meaning)?.fields.Front.value
// Type an answer and press Enter. Returns what the screen showed right after: { shake, hint, flash }.
async function answer(page, text) {
  await waitFor(async () => (await answerBox(page)) !== null, 15000)
  const box = await answerBox(page)
  if (!box) { await shot(page, 'no-answer-box'); throw new Error('no answer box on screen') }
  await box.fill(text)
  await box.press('Enter')
  await sleep(250)
  return page.evaluate(() => {
    const main = document.querySelector('main')
    const txt = main?.innerText || ''
    return {
      shake: !!main?.querySelector('[class*="shake"]'),
      hint: /starts with|Hint/i.test(txt) ? (txt.match(/[^\n]*(starts with)[^\n]*/i)?.[0] || 'hint') : null,
      green: !!main?.querySelector('[style*="--c-success"]'),
      text: txt.slice(0, 600),
    }
  })
}
// The study session snapshot the app keeps in localStorage (cards, ratings, results, answers): read-only evidence.
const snapshot = (page) => page.evaluate(() => {
  try { const s = JSON.parse(localStorage.getItem('ebiki-study-session') || 'null'); return (s?.cardState || s?.studyCardState || []) } catch { return [] }
})
const cardInSnap = async (page, front) => (await snapshot(page)).filter((c) => c.front === front && !c.relearn).pop() || null
// Type `text` for the question on screen until the card leaves the screen or reaches the grader (a miss shows retry
// hints first). Returns the front graded.
async function answerCurrent(page, text) {
  await waitFor(async () => !!(await questionText(page)), 20000)
  const meaning = await questionText(page)
  const front = frontOfMeaning(meaning)
  const before = log.gradePrompts.filter((g) => g.front === front).length
  const tries = []
  for (let i = 0; i < 4; i++) {
    const r = await answer(page, typeof text === 'function' ? text(front) : text)
    tries.push(r)
    await sleep(700)
    if (log.gradePrompts.filter((g) => g.front === front).length > before || (await questionText(page)) !== meaning) break
  }
  await waitFor(() => log.gradePrompts.filter((g) => g.front === front).length > before, 20000)
  return { front, meaning, tries }
}
// The graded card's block for `front` (the "Show graded cards" list opened, the card's feedback and its question
// row opened). Returns the Locator, or null when the card is not in the list.
async function openGradedRow(page, front) {
  const toggle = page.getByRole('button', { name: /Show graded cards/ })
  if (await toggle.count()) { await toggle.first().click(); await sleep(400) }
  const card = page.locator('.graded-card', { has: page.locator(`button.chev-btn[aria-label="${front}"]`) }).first()
  if (!(await waitFor(async () => (await card.count()) > 0 && (await card.getAttribute('data-rating')) !== null, 20000))) return null
  const chev = card.locator('button.chev-btn').first()
  if ((await chev.getAttribute('aria-expanded')) !== 'true') { await chev.click(); await sleep(300) }
  const row = card.locator('.row-head').first()
  if (await row.count() && (await row.getAttribute('aria-expanded')) !== 'true') { await row.click(); await sleep(300) }
  await card.scrollIntoViewIfNeeded().catch(() => {})
  return card
}
const layout = [] // graded-card geometry per screenshot (printed at the end)
const appealBtn = (card) => card.getByRole('button', { name: 'I think my answer is right' })
// Screenshots of `card` in four looks: desktop/phone x light/dark (data-theme on <html>), back to desktop light after.
async function shoot4(page, card, label) {
  const out = []
  for (const [vp, size] of [['desktop', { width: 1400, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    await page.setViewportSize(size)
    for (const theme of ['light', 'dark']) {
      await page.evaluate((th) => document.documentElement.setAttribute('data-theme', th), theme)
      await sleep(500)
      await card.scrollIntoViewIfNeeded().catch(() => {})
      await sleep(200)
      out.push(await shot(page, `${label}-${vp}-${theme}`))
    }
    // Measured, not only looked at: the card's box against the viewport, and the header's front name width.
    const m = await card.evaluate((el) => {
      const r = el.getBoundingClientRect(), head = el.querySelector('.card-head'), name = el.querySelector('button.chev-btn')?.parentElement
      return { cardLeft: Math.round(r.left), cardRight: Math.round(r.right), vw: innerWidth, docScroll: document.documentElement.scrollWidth - innerWidth, headScroll: head ? head.scrollWidth - head.clientWidth : null, nameWidth: name ? Math.round(name.getBoundingClientRect().width) : null }
    }).catch(() => null)
    layout.push({ label: `${label}-${vp}`, ...m })
  }
  await page.setViewportSize({ width: 1400, height: 900 })
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'))
  await sleep(400)
  return out
}
const blobHas = (text, cardId) => log.blobWrites.some((w) => { try { return (JSON.parse(w.json).cards?.[`c:${cardId}`] || []).some((e) => e.a === text) } catch { return false } })
const lastBlob = () => { const w = log.blobWrites[log.blobWrites.length - 1]; return w ? String(w.json).replace(/\s+/g, ' ').slice(0, 300) : '(none)' }

// ── run ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const browser = await chromium.launch({ headless: true, args: ['--mute-audio'] }) // bundled Chromium, muted
const allErrors = []
try {
  // SCENARIO 1: "veloz" for rápido goes to grading, the grader says variant, the answer is remembered.
  plan.grade.set('rápido', { correct: true, variant: true, feedback: "Right. The card's word is rápido.", notes: [] })
  let { context, page, errors } = await openApp(browser)
  check(await startStudy(page), 'S0 the study session starts')
  await shot(page, 's1-question')
  const firstQ = await questionText(page)
  check(firstQ === 'fast', 'S1 the due card (rápido) is asked first', `asked: ${firstQ}`)
  const tries = []
  for (let i = 0; i < 4; i++) {
    const before = log.gradePrompts.length
    const r = await answer(page, 'veloz')
    tries.push({ shake: r.shake, hint: r.hint })
    await sleep(700)
    if (log.gradePrompts.length > before || (await questionText(page)) !== 'fast') break
  }
  console.log('   S1 attempts:', JSON.stringify(tries))
  const graded1 = await waitFor(() => log.gradePrompts.some((g) => g.front === 'rápido'), 20000)
  check(graded1, 'S1 "veloz" reaches the grader', `${tries.length} submits; retry hints: ${tries.map((t) => t.hint || '-').join(' | ')}`)
  const wrote = await waitFor(() => log.blobWrites.some((w) => /veloz/.test(w.json || '') && w.json.includes(`c:${CARDS[0].cardId}`)), 15000)
  const lastWrite = log.blobWrites.filter((w) => /veloz/.test(w.json || '')).pop()
  check(wrote, `S1 an 'accepted' blob with "veloz" under key c:${CARDS[0].cardId} is written`, lastWrite ? `${lastWrite.via} ${lastWrite.name}: ${String(lastWrite.json).slice(0, 160)}` : `writes seen: ${log.blobWrites.length}`)
  // The card graded correct: its graded row shows ✓ (or the rating is good/easy) in the graded list.
  await sleep(1500)
  const s1state = await page.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('ebiki-study-session') || 'null'); return (s?.cardState || s?.studyCardState || []).map((c) => ({ front: c.front, rating: c.rating, results: (c.results || []).map((r) => r.correct) })) } catch { return null } })
  const rap = (s1state || []).find((c) => c.front === 'rápido')
  check(rap && rap.results?.[0] === true && /good|easy|hard/.test(rap.rating || ''), 'S1 rápido is graded correct', JSON.stringify(rap || s1state))
  await shot(page, 's1-after-grade')

  // SCENARIO 3 (same session). The grader marks every answer below WRONG; each card's appeal verdict differs.
  // 3a: a different word that fits (variant) → won, rating up, remembered. 3b: a typo → won, NOT remembered.
  // 3c: rejected → "still not right", no button.
  for (const c of CARDS) if (c.fields.Front.value !== 'rápido') plan.grade.set(c.fields.Front.value, { correct: false, feedback: 'Not the word this card asks for.', notes: [] })
  const a = await answerCurrent(page, 'vocablo')
  plan.appeal.set(a.front, { correct: true, variant: true, why: `Your word fits here too; the card's word is ${a.front}.` })
  const b = await answerCurrent(page, (f) => f.slice(0, -1) + 'x') // a typo of the card's word
  plan.appeal.set(b.front, { correct: true, variant: false, why: `A small typo; the card's word is ${b.front}.` })
  const c3 = await answerCurrent(page, 'palabrota')
  plan.appeal.set(c3.front, { correct: false, why: `The card asks for ${c3.front}.` })
  console.log(`   S3 cards: won/variant ${a.front}, won/typo ${b.front}, lost ${c3.front}`)
  await sleep(1500)

  // 4a: the correct row (rápido) has no appeal button.
  const rapCard = await openGradedRow(page, 'rápido')
  check(rapCard && (await appealBtn(rapCard).count()) === 0, 'S4 no appeal button on a correct row (rápido)', rapCard ? `row text: ${(await rapCard.innerText()).replace(/\s+/g, ' ').slice(0, 140)}` : 'graded card not found')

  // 3a: variant appeal.
  const cardA = await openGradedRow(page, a.front)
  const ratingA0 = cardA ? await cardA.getAttribute('data-rating') : null
  const btnA = cardA ? await appealBtn(cardA).count() : 0
  check(cardA && btnA === 1, `S3 the appeal button shows on the missed typed answer (${a.front})`, `rating ${ratingA0}`)
  if (cardA) await shoot4(page, cardA, 's3-button')
  if (cardA && btnA) {
    await appealBtn(cardA).click()
    const won = await waitFor(async () => (await cardA.innerText()).includes('Checked again: your answer counts as correct.'), 20000)
    const ratingA1 = await cardA.getAttribute('data-rating')
    check(won, 'S3 a won appeal shows "Checked again: your answer counts as correct."', (await cardA.innerText()).replace(/\s+/g, ' ').slice(0, 220))
    check(ratingA0 === 'again' && ratingA1 && ratingA1 !== 'again', 'S3 the rating moves up from Again', `${ratingA0} -> ${ratingA1}`)
    check((await appealBtn(cardA).count()) === 0, 'S3 the button is gone after the appeal')
    const cidA = byFront.get(a.front).cardId
    check(await waitFor(() => blobHas('vocablo', cidA), 8000), `S3 a variant appeal remembers "vocablo" for c:${cidA}`, lastBlob())
    const snapA = await cardInSnap(page, a.front)
    check(snapA?.results?.[0]?.correct === true, 'S3 the won row is stored as correct', JSON.stringify({ rating: snapA?.rating, results: snapA?.results?.map((r) => r.correct) }))
    await shoot4(page, cardA, 's3-won')
  }
  // 3b: typo appeal: correct, NOT remembered.
  const cardB = await openGradedRow(page, b.front)
  if (cardB && await appealBtn(cardB).count()) {
    const typo = b.front.slice(0, -1) + 'x'
    await appealBtn(cardB).click()
    const won = await waitFor(async () => (await cardB.innerText()).includes('Checked again: your answer counts as correct.'), 20000)
    await sleep(1500)
    check(won && (await cardB.getAttribute('data-rating')) !== 'again', `S3 a typo appeal (${typo}) counts as correct`, `rating ${await cardB.getAttribute('data-rating')}`)
    check(!blobHas(typo, byFront.get(b.front).cardId), `S3 a typo appeal writes NO accepted entry for "${typo}"`, `blob writes: ${log.blobWrites.length}, last: ${lastBlob()}`)
  } else check(false, `S3 typo case: appeal button on ${b.front}`, cardB ? 'no button' : 'graded card not found')
  // 3c: rejected appeal.
  const cardC = await openGradedRow(page, c3.front)
  if (cardC && await appealBtn(cardC).count()) {
    await appealBtn(cardC).click()
    const lost = await waitFor(async () => (await cardC.innerText()).includes('Checked again: still not right.'), 20000)
    check(lost, 'S3 a rejected appeal shows "Checked again: still not right."', (await cardC.innerText()).replace(/\s+/g, ' ').slice(0, 220))
    check((await appealBtn(cardC).count()) === 0, 'S3 no button after a rejected appeal')
    check((await cardC.getAttribute('data-rating')) === 'again', 'S3 a rejected appeal keeps Again', await cardC.getAttribute('data-rating'))
    await shoot4(page, cardC, 's3-lost')
  } else check(false, `S3 rejected case: appeal button on ${c3.front}`, cardC ? 'no button' : 'graded card not found')
  await page.getByRole('button', { name: /Hide graded cards/ }).first().click().catch(() => {})

  // 4b: an answer picked from CHOICES (a wrong option) gets no button.
  await waitFor(async () => !!(await questionText(page)), 20000)
  const chMeaning = await questionText(page)
  const chFront = frontOfMeaning(chMeaning)
  const show = page.getByRole('button', { name: /Show choices/ })
  if (await show.count()) {
    await show.first().click()
    await sleep(800)
    // The tiles as shown (the choice pool may have replaced the model's options): pick one that is not the answer.
    // Tiles are buttons labelled A to D ("A\n<option>"). Wait out the option check's hold (tiles at opacity .5).
    const tileSel = 'main button.btn-press'
    const readTiles = () => page.$$eval(tileSel, (bs) => bs.map((b) => ({ t: b.innerText.trim(), held: getComputedStyle(b).opacity === '0.5' })).filter((x) => /^[A-F]\s*\n/.test(x.t)))
    await waitFor(async () => { const ts = await readTiles(); return ts.length >= 2 && !ts.some((x) => x.held) }, 8000)
    const tiles = await readTiles()
    let picked = null
    for (const tile of tiles) {
      const option = tile.t.replace(/^[A-F]\s*\n/, '').trim()
      if (option && option !== chFront) { picked = option; await page.locator(tileSel, { hasText: option }).first().click(); break }
    }
    await waitFor(() => log.gradePrompts.some((g) => g.front === chFront), 15000).catch(() => {})
    await sleep(2500)
    const chCard = await openGradedRow(page, chFront)
    const snapCh = await cardInSnap(page, chFront)
    check(chCard && picked && (await appealBtn(chCard).count()) === 0, `S4 no appeal button on an answer picked from choices (${chFront})`, `picked "${String(picked).replace(/\s+/g, ' ')}"; tiles ${tiles.length}; correct=${snapCh?.results?.[0]?.correct}; byChoice=${JSON.stringify(snapCh?.byChoice)}`)
    if (chCard) await shot(page, 's4-choice-row')
    await page.getByRole('button', { name: /Hide graded cards/ }).first().click().catch(() => {})
  } else check(false, 'S4 choices case: a "Show choices" button')

  // 4c: a SKIPPED answer ("I Don't Know", confirmed) gets no button.
  await waitFor(async () => !!(await questionText(page)), 20000)
  const skFront = frontOfMeaning(await questionText(page))
  const idk = page.getByRole('button', { name: /I Don't Know/ })
  if (await idk.count()) {
    await idk.first().click()
    await sleep(500)
    const dlg = page.locator('[data-app-dialog]')
    if (await dlg.count()) { await dlg.getByRole('button').last().click(); await sleep(500) }
    await sleep(2500)
    const skCard = await openGradedRow(page, skFront)
    const snapSk = await cardInSnap(page, skFront)
    check(skCard && (await appealBtn(skCard).count()) === 0 && String(snapSk?.answers?.[0]) === '(skipped)', `S4 no appeal button on a skipped answer (${skFront})`, `answers=${JSON.stringify(snapSk?.answers)} rating=${snapSk?.rating}`)
    if (skCard) await shot(page, 's4-skipped-row')
  } else check(false, "S4 skipped case: an \"I Don't Know\" button")
  allErrors.push(...errors.map((e) => `[session 1] ${e}`))

  // SCENARIO 2: a NEW session (Exit, reload; the in-memory stores are kept). "veloz" now matches rápido at once.
  await page.getByRole('button', { name: /Exit Study/ }).first().click().catch(() => {})
  await sleep(800)
  for (let i = 0; i < 3; i++) { const d = page.locator('[data-app-dialog]'); if (await d.count()) { await d.getByRole('button').last().click(); await sleep(800) } }
  await sleep(2000)
  await page.evaluate(() => localStorage.removeItem('ebiki-study-session')) // whatever Exit left: the next start is NEW
  await context.close()
  ;({ context, page, errors } = await openApp(browser))
  const gradesBefore = log.gradePrompts.length
  check(await startStudy(page), 'S2 a new session starts after the reload')
  const q2 = await questionText(page)
  check(q2 === 'fast', 'S2 rápido is asked again', `asked: ${q2}`)
  const snapQ = (await cardInSnap(page, 'rápido'))?.questions?.[0]
  const r2 = await answer(page, 'veloz')
  const afterSubmit = await page.evaluate(() => (document.querySelector('main')?.innerText || '').slice(0, 400))
  await shot(page, 's2-instant-match')
  check(!r2.shake && !r2.hint, 'S2 "veloz" matches at once: no shake, no retry hint', JSON.stringify({ shake: r2.shake, hint: r2.hint, questionType: snapQ?.type }))
  check(r2.green || /✓|Correct/.test(afterSubmit), 'S2 the answer shows as right (green)', afterSubmit.replace(/\s+/g, ' ').slice(0, 160))
  const g2 = await waitFor(() => log.gradePrompts.slice(gradesBefore).some((g) => g.front === 'rápido'), 20000)
  const p2 = log.gradePrompts.slice(gradesBefore).find((g) => g.front === 'rápido')?.prompt || ''
  // A remembered word is named in its own line under the accepted answers ("Also accepted for this card before" on a
  // recall question), since e7799e2f7e; before that it was appended to the "Accepted answers" line itself.
  const acceptedLines = (p2.match(/(Accepted answers|Also accepted for this card before)[^\n]*/g) || [])
  check(g2 && acceptedLines.some((l) => /veloz/.test(l)), 'S2 the grading prompt names veloz as accepted', acceptedLines.map((l) => l.replace(/\(CORRECT if[^)]*\)/, '(...)').slice(0, 90) + (l.length > 90 ? '... ' + l.slice(-30) : '')).join(' | '))
  allErrors.push(...errors.map((e) => `[session 2] ${e}`))
  await context.close()

  // SCENARIO 5: a NEW card with a labelled meaning and an example: its question comes from the card's own fields,
  // with no AI request for it, and "árbol" is right.
  deckView.only = ['árbol']
  ;({ context, page, errors } = await openApp(browser, { clearSession: true }))
  const qBefore = log.questionPrompts.length
  const t0 = Date.now()
  check(await startStudy(page), 'S5 a session with the árbol card starts')
  const ms5 = Date.now() - t0
  const q5 = await page.evaluate(() => (document.querySelector('main')?.innerText || '').match(/New word[\s\S]*?\?/)?.[0] || (document.querySelector('main')?.innerText || '').slice(0, 300))
  const aiFor5 = log.questionPrompts.slice(qBefore).filter((q) => q.front === 'árbol')
  check(aiFor5.length === 0, 'S5 no question-generation AI request for the árbol card', `${aiFor5.length} request(s); question on screen after ${ms5} ms`)
  check(/New word\. This is how you say “tree”: El árbol es alto\.\s*Now you: how do you say “tree”(?: \(á…\))?\?/.test(q5), 'S5 the question reads from the card\'s fields', q5.replace(/\s+/g, ' ').slice(0, 200))
  await shot(page, 's5-question-desktop')
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(600)
  await shot(page, 's5-question-phone')
  await page.setViewportSize({ width: 1400, height: 900 }); await sleep(400)
  const g5before = log.gradePrompts.length
  const r5 = await answer(page, 'árbol')
  const t5 = await page.evaluate(() => (document.querySelector('main')?.innerText || '').slice(0, 300))
  await shot(page, 's5-answered')
  check(!r5.shake && !r5.hint, 'S5 typing "árbol" is right at once (no shake, no retry hint)', JSON.stringify({ shake: r5.shake, hint: r5.hint }))
  await waitFor(() => log.gradePrompts.length > g5before, 15000)
  console.log('   S5 after answer:', t5.replace(/\s+/g, ' ').slice(0, 160))
  allErrors.push(...errors.map((e) => `[session 3] ${e}`))
  await context.close()
} catch (e) {
  console.error('walk failed:', e.stack || e.message)
  process.exitCode = 1
} finally {
  await browser.close()
  console.log('\nAnki actions:', JSON.stringify(log.anki))
  if (layout.length) console.log('graded card layout (css px; headScroll > 0 = the header overflows):', JSON.stringify(layout))
  console.log('question-generation prompts (card, tier):', JSON.stringify(log.questionPrompts.map((q) => `${q.front}/${q.tier}`)))
  console.log('AI calls by kind:', JSON.stringify(log.ai.reduce((a, k) => ({ ...a, [k]: (a[k] || 0) + 1 }), {})))
  if (log.unknownAi.length) console.log('UNKNOWN AI prompts:', JSON.stringify(log.unknownAi, null, 2))
  if (log.unexpected.length) console.log('UNEXPECTED /api requests:', JSON.stringify([...new Set(log.unexpected)], null, 2))
  if (log.external.size) console.log('external hosts blocked:', [...log.external].join(', '))
  console.log('console errors:', allErrors.length ? JSON.stringify(allErrors, null, 2) : 'none')
  const failed = results.filter((r) => !r.ok)
  console.log(`\n${results.length - failed.length}/${results.length} passed`)
  if (failed.length) process.exitCode = 1
}
