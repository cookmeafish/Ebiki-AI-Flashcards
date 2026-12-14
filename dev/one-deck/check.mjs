// ONE DECK EVERYWHERE (2026-12-13): the deck a screen shows is ALWAYS the header's deck. Real app on an invented data
// folder (own server on port 3012, EBIKI_DATA_DIR), Playwright's bundled Chromium (muted), Anki stubbed (deck list
// only), AI hosts blocked. Plan: docs/plans/2026-12-13-one-deck-everywhere.md (T9).
//   node dev/one-deck/check.mjs [outDir]
// For each screen: every element marked data-screen-deck must name the header's deck; no deck picker of its own
// (data-own-deck-picker); a record with no deck shows the "Choose a deck" button (data-choose-deck), which opens the
// HEADER picker. Then the header deck is switched and every screen is checked again. A second window on the same
// folder follows the switch. Desktop and phone width. Exit 1 on a FAIL.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const PORT = 3012
const OUT = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'one-deck-'))
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 300) { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await sleep(step) } return false }

// Invented records: two decks, and one record with no deck (never the owner's names). Record NAMES differ from deck
// names on purpose: the name is an internal key, and a screen showing it is a mode leaking back into the UI.
const DECKS = ['Tide Pools', 'Star Charts', 'Unused Deck']
const rec = (id, name, ankiDeck) => ({ id, name, type: 'general', description: `Learn ${name}`, ankiDeck, fields: {}, studyRules: { questionsPerCard: 1, cardsAtOnce: 3 } })
const RECORDS = [rec(101, 'Kelpwise Record', 'Tide Pools'), rec(102, 'Orbitwise Record', 'Star Charts'), rec(103, 'Driftwise Record', '')]
const RECORD_NAMES = RECORDS.map((r) => r.name)
// What the stubbed Anki answers, changed by the scenarios below: its deck list, or closed (every call fails).
const ANKI = { decks: DECKS, down: false, made: [] }
let aiCalls = 0 // requests that tried to reach an AI host (all blocked); picking a deck must make none
const SCREENS = ['study', 'study-start', 'discover', 'deck', 'chat', 'picture', 'stats']
const TAB_LABEL = { legends: 'Legends', practice: 'Practice', study: 'Study', discover: 'Discover', deck: 'Deck', chat: 'Chat', picture: 'Picture', stats: 'Stats' }
// An obviously fake key, assembled here so no key-shaped literal sits in the file; never sent (AI hosts are blocked).
const FAKE_KEY = ['sk', 'ant', 'invented', 'test', 'key'].join('-') + '0'.repeat(24)

function makeFolder() {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'one-deck-data-'))
  const put = (rel, v) => { const f = path.join(data, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof v === 'string' ? v : JSON.stringify(v, null, 2)) }
  put('config.json', { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'study' })
  for (const r of RECORDS) put(`modes/${r.name}/config.json`, r)
  put('modes/_meta.json', { activeModeId: 101 })
  put('modes/.deck-records.json', { done: true, at: new Date().toISOString(), report: [] }) // the one-time move already ran
  const env = fs.mkdtempSync(path.join(os.tmpdir(), 'one-deck-env-'))
  fs.writeFileSync(path.join(env, '.env'), `VITE_ANTHROPIC_API_KEY=${FAKE_KEY}\n`)
  // This computer's own files (the per-computer selected deck), never the real app folder.
  const local = fs.mkdtempSync(path.join(os.tmpdir(), 'one-deck-local-'))
  return { data, env, local }
}

async function startServer({ data, env, local }) {
  const p = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'],
    { cwd: APP, env: { ...process.env, EBIKI_DATA_DIR: data, EBIKI_ENV_DIR: env, EBIKI_LOCAL_DIR: local, EBIKI_BUILT: '0', BROWSER: 'none' }, stdio: 'ignore', detached: true })
  p.on('error', () => {})
  if (!(await waitFor(async () => { try { return (await fetch(`http://localhost:${PORT}/`)).ok } catch { return false } }, 60000))) throw new Error('server did not start')
  return p
}

// `shared`: open the page in that context (two windows of one app share its storage and its BroadcastChannel).
async function openPage(browser, viewport, shared = null) {
  const ctx = shared || await browser.newContext({ viewport })
  if (!shared) await ctx.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  const page = await ctx.newPage(); const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.route(/api\.(anthropic|openai)\.com|generativelanguage|api\.x\.ai/, (r) => { aiCalls++; return r.abort() })
  await page.route('**/api/anki', async (route) => {
    if (ANKI.down) return route.abort()
    const DECKS = ANKI.decks
    let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
    // createDeck adds the deck (what Anki does); the scenarios read ANKI.made.
    if (b.action === 'createDeck' && b.params?.deck) { ANKI.made.push(b.params.deck); if (!ANKI.decks.includes(b.params.deck)) ANKI.decks = [...ANKI.decks, b.params.deck] }
    const one = (x) => x.action === 'version' ? 6 : x.action === 'createDeck' ? 1 : x.action === 'deckNames' ? DECKS : x.action === 'deckNamesAndIds' ? Object.fromEntries(DECKS.map((d, i) => [d, i + 1]))
      : x.action === 'multi' ? (x.params?.actions || []).map((a) => ({ result: one(a), error: null }))
        : /^(find|cards|notes|getDeck|getReviews)/.test(x.action) ? (/Stats$/.test(x.action) ? {} : []) : null
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ result: one(b), error: null }) })
  })
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-header-deck]', { timeout: 30000 })
  await sleep(1500)
  return { page, ctx, errors }
}

const headerDeck = (page) => page.$eval('[data-header-deck] button[aria-haspopup]', (b) => b.textContent.trim()).catch(() => null)
async function pickHeaderDeck(page, deck) {
  await page.click('[data-header-deck] button[aria-haspopup]')
  await page.waitForSelector('[role="listbox"] [role="option"]', { timeout: 5000 })
  for (const o of await page.$$('[role="listbox"] [role="option"]')) if ((await o.textContent()).includes(deck)) { await o.click(); break }
  await waitFor(async () => (await headerDeck(page))?.includes(deck), 8000)
  await sleep(600)
}
async function goTab(page, id) {
  await page.click(`nav [aria-label="${TAB_LABEL[id === 'study-start' ? 'study' : id]}"]`, { timeout: 5000 }).catch(() => {})
  await sleep(900)
  if (id === 'study-start') { // the start screen (deck, languages, Start) opens after "Study now"
    const go = page.getByRole('button', { name: /study now/i })
    if (await go.count()) { await go.first().click().catch(() => {}); await sleep(1200) }
  }
}

const results = []
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`) }

async function screenCheck(page, label, expected) {
  for (const id of SCREENS) {
    await goTab(page, id)
    const shown = await page.$$eval('[data-screen-deck]', (els) => els.filter((e) => e.offsetParent !== null).map((e) => e.textContent.trim()))
    // A deck picker of its own = a <select> listing a deck, or a dropdown button in the screen showing a deck or
    // labelled as a deck choice. Allowed only when marked as an explicit OTHER-deck target (Copy to / Move to).
    const own = await page.evaluate((decks) => {
      const main = document.querySelector('main') || document.body
      const isDeck = (s) => decks.some((d) => String(s || '').includes(d))
      const sel = [...main.querySelectorAll('select')].filter((s) => !s.closest('[data-deck-target]') && [...s.options].some((o) => isDeck(o.textContent)))
      const dd = [...main.querySelectorAll('button[aria-haspopup="listbox"]')].filter((b) => !b.closest('[data-header-deck],[data-deck-target],[data-screen-deck-picker]')
        && (isDeck(b.textContent) || /deck/i.test(b.getAttribute('aria-label') || '')))
      return [...sel, ...dd].map((e) => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 40))
    }, DECKS)
    const bad = shown.filter((s) => !s.includes(expected))
    check(!bad.length, `${label} ${id}: every deck shown is "${expected}"${bad.length ? ` (saw ${JSON.stringify(bad)})` : ''}`)
    check(!own.length, `${label} ${id}: no deck picker of its own (only views of the one selection)${own.length ? ` (saw ${JSON.stringify(own)})` : ''}`)
    const leaked = await page.evaluate((names) => names.filter((n) => document.body.innerText.toLowerCase().includes(n.toLowerCase())), RECORD_NAMES)
    check(!leaked.length, `${label} ${id}: no internal record name on screen${leaked.length ? ` (saw ${leaked.join(', ')})` : ''}`)
    // The owner: no page shows the deck twice. Besides the header, a screen names its deck at most once (explicit
    // other-deck targets such as Copy/Move and "Also read another deck" excluded).
    const times = await page.evaluate((deck) => {
      const m = document.querySelector('main'); if (!m) return 0
      const c = m.cloneNode(true); c.querySelectorAll('[data-deck-target]').forEach((e) => e.remove())
      return (c.textContent.split(deck).length - 1)
    }, expected)
    check(times <= 1, `${label} ${id}: the deck is named at most once on the screen (${times})`)
    await page.screenshot({ path: path.join(OUT, `${label}-${id}.png`) })
  }
}

// A server on a separate data folder mirrors it into the APP folder's .local-sync/ (and .local-offline/): park what is
// there now and put it back at the end, so a run never leaves invented data behind.
// player.json too: the game writes this computer's player id into the APP folder on first start.
const PARKED = ['.local-sync', '.local-offline', 'player.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-one-deck`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
process.on('exit', () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } })
const folder = makeFolder()
const server = await startServer(folder)
const browser = await chromium.launch({ args: ['--mute-audio'] })
try {
  for (const [vp, viewport] of [['desktop', { width: 1400, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const { page, ctx, errors } = await openPage(browser, viewport)
    await pickHeaderDeck(page, 'Tide Pools')
    await screenCheck(page, `${vp}-start`, 'Tide Pools')
    await pickHeaderDeck(page, 'Star Charts')
    check((await headerDeck(page))?.includes('Star Charts'), `${vp}: header switched to Star Charts`)
    // A screen reader hears the deck in the picker's name, and the switch is announced.
    const named = await page.$eval('[data-header-deck] button[aria-haspopup]', (b) => b.getAttribute('aria-label') || '').catch(() => '')
    check(named.includes('Star Charts'), `${vp}: the picker's accessible name names the deck (${named})`)
    check(await waitFor(async () => (await page.$eval('[data-header-deck] [role="status"]', (e) => e.textContent).catch(() => '')).includes('Star Charts'), 3000), `${vp}: the switch is announced to screen readers`)
    await screenCheck(page, `${vp}-switched`, 'Star Charts')

    if (vp === 'desktop') { // THE DECK SCREEN'S PICKER IS THE SAME SELECTION (the owner, 2026-12-14: "remember to sync")
      const watcher = await openPage(browser, viewport, ctx)
      // Picture shows its deck line only inside a made card (same screenDeckPicker); the others always show it.
      for (const id of ['deck', 'study-start', 'discover']) {
        await goTab(page, id)
        const want = (await headerDeck(page))?.includes('Tide Pools') ? 'Star Charts' : 'Tide Pools'
        const sp = await page.$('main [data-screen-deck-picker] button[aria-haspopup]')
        check(sp, `${id}: the screen shows the deck as a picker`)
        if (!sp) continue
        await sp.click()
        await page.waitForSelector('[role="listbox"] [role="option"]', { timeout: 5000 }).catch(() => {})
        for (const o of await page.$$('[role="listbox"] [role="option"]')) if ((await o.textContent()).includes(want)) { await o.click(); break }
        check(await waitFor(async () => (await headerDeck(page))?.includes(want), 8000), `${id}: picking "${want}" on the screen moves the header`)
        check(await waitFor(async () => (await headerDeck(watcher.page))?.includes(want), 8000), `${id}: ... and the other window`)
        await page.screenshot({ path: path.join(OUT, `sync-from-${id}.png`) })
        const back = want === 'Tide Pools' ? 'Star Charts' : 'Tide Pools'
        await pickHeaderDeck(page, back)
        await goTab(page, id)
        const now = await page.$eval('main [data-screen-deck-picker] button[aria-haspopup]', (b) => b.textContent.trim()).catch(() => '')
        check(now.includes(back), `${id}: picking "${back}" in the header moves the screen's picker (${now})`)
      }
      await watcher.page.close()
      await pickHeaderDeck(page, 'Star Charts') // the checks below start from the switched deck
    }
    if (vp === 'desktop') { // a second window of the same app follows the switch (same context: one profile)
      const two = await openPage(browser, viewport, ctx)
      check((await headerDeck(two.page))?.includes('Star Charts'), 'second window opens on the switched deck')
      await pickHeaderDeck(page, 'Tide Pools')
      check(await waitFor(async () => (await headerDeck(two.page))?.includes('Tide Pools'), 5000), 'second window follows a switch in the first')
      await two.page.close()
      // Another browser (a tab beside the app window) shares no channel: it follows when it comes back to the front.
      const other = await openPage(browser, viewport)
      check((await headerDeck(other.page))?.includes('Tide Pools'), 'another browser opens on the selected deck')
      await pickHeaderDeck(page, 'Star Charts')
      await other.page.evaluate(() => window.dispatchEvent(new Event('focus')))
      check(await waitFor(async () => (await headerDeck(other.page))?.includes('Star Charts'), 5000), 'another browser follows when it comes back to the front')
      await other.ctx.close()
      await pickHeaderDeck(page, 'Tide Pools')
    }

    await pickHeaderDeck(page, 'No deck chosen') // a record with no deck: "Choose a deck" opens the header picker
    const hdr = (await headerDeck(page)) || ''
    check(!RECORD_NAMES.some((n) => hdr.includes(n)), `${vp}: a record with no deck is never named in the header (${hdr})`)
    for (const id of ['discover', 'deck', 'study-start', 'legends', 'practice']) {
      await goTab(page, id)
      const btn = await page.$('main [data-choose-deck]')
      const pickerTxt = await page.$eval('main [data-screen-deck-picker] button[aria-haspopup]', (b) => b.textContent.trim()).catch(() => null)
      check(btn || /choose a deck|no deck chosen/i.test(pickerTxt || ''), `${vp} ${id}: no deck shows "Choose a deck" (button or the deck picker)`)
      check((await page.$$('main [data-choose-deck]')).length <= 1, `${vp} ${id}: at most one "Choose a deck" button`)
      const txt = await page.$eval('main', (m) => m.innerText).catch(() => '')
      check(!RECORD_NAMES.some((n) => txt.includes(n)) && !/\b(in|for) no deck chosen/i.test(txt), `${vp} ${id}: no record name, no sentence around "no deck chosen"`)
      if (btn) {
        await btn.click()
        check(await page.$('[data-header-deck] button[aria-expanded="true"]'), `${vp} ${id}: "Choose a deck" opens the header picker`)
        await page.keyboard.press('Escape')
      }
      await page.screenshot({ path: path.join(OUT, `${vp}-nodeck-${id}.png`) })
    }
    if (vp === 'desktop') { // SCENARIOS: reload, Anki closed, the deck deleted in Anki, a new deck, a stale selection
      const reload = async () => { await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForSelector('[data-header-deck]', { timeout: 30000 }); await sleep(2500) }
      const named = () => page.$eval('[data-header-deck] button[aria-haspopup]', (b) => b.getAttribute('aria-label') || '').catch(() => '')
      await pickHeaderDeck(page, 'Star Charts')
      await reload()
      check((await headerDeck(page))?.includes('Star Charts'), 'reload: the selected deck stays selected')

      ANKI.down = true
      await reload()
      check((await headerDeck(page))?.includes('Star Charts'), 'Anki closed: the header keeps the deck')
      check(/not connected/i.test(await named()), 'Anki closed: the header says Anki is not connected')
      check(!/not found/i.test((await headerDeck(page)) || ''), 'Anki closed: the deck is never marked missing')
      for (const id of ['deck', 'study-start', 'discover']) {
        await goTab(page, id)
        const shown = await page.$$eval('[data-screen-deck]', (els) => els.filter((e) => e.offsetParent !== null).map((e) => e.textContent.trim()))
        check(shown.every((t) => t.includes('Star Charts')), `Anki closed ${id}: shows only the selected deck (${JSON.stringify(shown)})`)
        // The screen picker behaves like the header's: pickable exactly when the header is (known decks), named offline.
        const hdrLive = await page.$eval('[data-header-deck] button[aria-haspopup]', (b) => !b.disabled).catch(() => false)
        const scr = await page.$eval('main [data-screen-deck-picker] button', (b) => ({ live: !b.disabled, name: b.getAttribute('aria-label') || '' })).catch(() => null)
        if (scr) check(scr.live === hdrLive && /not connected/i.test(scr.name), `Anki closed ${id}: the screen picker matches the header (live ${scr.live}/${hdrLive}, "${scr.name}")`)
      }
      await page.screenshot({ path: path.join(OUT, 'scenario-anki-closed.png') })

      ANKI.down = false; ANKI.decks = DECKS.filter((d) => d !== 'Star Charts')
      await reload()
      // The owner (2026-12-13): a chosen deck Anki lacks is made again, EMPTY, under the same name: never "(missing)".
      check(await waitFor(async () => ANKI.decks.includes('Star Charts'), 10000), 'deck deleted in Anki: made again in Anki under the same name')
      check(ANKI.made.filter((d) => d === 'Star Charts').length === 1, `deck deleted in Anki: made once (${ANKI.made.join(', ')})`)
      check(!ANKI.made.some((d) => / \d+$/.test(d)), 'deck deleted in Anki: never a numbered copy')
      const shownDeck = (await headerDeck(page)) || ''
      check(shownDeck.includes('Star Charts') && !/missing|not found/i.test(shownDeck), `deck deleted in Anki: the header shows it as a normal deck (${shownDeck})`)
      for (const id of ['deck', 'study-start', 'discover', 'chat', 'picture']) {
        await goTab(page, id)
        // Explicit other-deck targets (Chat's "Also read another deck", Copy/Move) list other decks on purpose.
        const txt = await page.$eval('main', (m) => { const c = m.cloneNode(true); c.querySelectorAll('[data-deck-target]').forEach((e) => e.remove()); return c.textContent }).catch(() => '')
        check(!txt.includes('Tide Pools') && !txt.includes('Unused Deck'), `deck deleted ${id}: never falls back to another deck`)
      }
      await page.screenshot({ path: path.join(OUT, 'scenario-deck-deleted.png') })

      ANKI.decks = [...DECKS, 'Coral Reefs']
      // A deck made in Anki shows in the header list once the window comes to the front, with no reload.
      await page.evaluate(() => window.dispatchEvent(new Event('focus')))
      await sleep(2000)
      await page.click('[data-header-deck] button[aria-haspopup]')
      const listed = await page.$$eval('[role="listbox"] [role="option"]', (os) => os.map((o) => o.textContent)).catch(() => [])
      check(listed.some((o) => o.includes('Coral Reefs')), 'a deck new in Anki: listed after the window comes to the front, no reload')
      await page.keyboard.press('Escape')
      await reload()
      const before = aiCalls
      await pickHeaderDeck(page, 'Coral Reefs')
      check((await headerDeck(page))?.includes('Coral Reefs'), 'a deck new in Anki: picking it selects it')
      const saved = await (await fetch(`http://localhost:${PORT}/api/modes`)).json().catch(() => ({}))
      const made = (saved.modes || []).filter((m) => m.ankiDeck === 'Coral Reefs')
      check(made.length === 1 && String(saved.activeModeId) === String(made[0].id), 'a deck new in Anki: one record made and selected')
      check(aiCalls === before, `a deck new in Anki: no AI call (${aiCalls - before})`)
      await goTab(page, 'deck')
      check((await page.$$eval('[data-screen-deck]', (els) => els.map((e) => e.textContent))).every((t) => t.includes('Coral Reefs')), 'a deck new in Anki: the Deck screen follows')

      // PER COMPUTER (owner 2026-12-14): another computer on the share picking a deck writes the shared seed; this
      // computer keeps its own pick.
      const metaFile = path.join(folder.data, 'modes', '_meta.json')
      const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'))
      fs.writeFileSync(metaFile, JSON.stringify({ ...meta, activeModeId: 102 }))
      await reload()
      check((await headerDeck(page))?.includes('Coral Reefs'), "per computer: another computer's pick on the share does not move this one")
      const localFile = path.join(folder.local, 'active-deck.json')
      check(fs.existsSync(localFile), "per computer: this computer's pick is kept outside the data folder")
      // a computer with no pick of its own starts on the shared seed
      fs.rmSync(localFile, { force: true })
      await reload()
      check((await headerDeck(page))?.includes('Star Charts'), 'per computer: with no pick of its own, starts on the last deck picked on the share')
      // ...and keeps it from then on, even if it never picks (else it went on following every other computer)
      fs.writeFileSync(metaFile, JSON.stringify({ ...meta, activeModeId: 101 }))
      await reload()
      check((await headerDeck(page))?.includes('Star Charts'), 'per computer: a computer that never picks stops following the share after its first start')
      // stale selection: this computer's own pick names a record that is gone
      fs.writeFileSync(localFile, JSON.stringify({ byFolder: { [folder.data]: 987654 } }))
      await reload()
      const h = (await headerDeck(page)) || ''
      check(DECKS.concat('Coral Reefs').some((d) => h.includes(d)) && !RECORD_NAMES.some((n) => h.includes(n)), `stale selection (a record that is gone): opens on a real deck (${h})`)
      ANKI.decks = DECKS
    }
    check(!errors.length, `${vp}: no page errors${errors.length ? ` (${errors.join(' | ')})` : ''}`)
    await ctx.close()
  }
} finally {
  await browser.close()
  try { process.kill(-server.pid, 'SIGTERM') } catch { /* gone */ }
  await sleep(800)
  for (const d of [folder.data, folder.env, folder.local]) fs.rmSync(d, { recursive: true, force: true })
}
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed} passed, ${failed} failed. Screens: ${OUT}`)
process.exit(failed ? 1 : 0)
