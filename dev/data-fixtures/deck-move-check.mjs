// The one-time deck move (2026-12-13) on INVENTED data folders shaped like each older release, plus broken ones, run
// through the REAL app: a real server on its own data folder (EBIKI_DATA_DIR), Playwright's bundled Chromium (muted),
// Anki stubbed (its deck list only), AI hosts blocked. Plan: docs/plans/2026-12-13-safe-deck-conversion.md.
//   node dev/data-fixtures/deck-move-check.mjs [outDir] [--only <name>]
// Port 3011 (its own server, never 3000, never the agent server's 3001 data). Each fixture: start, wait for the move
// (or its notice), check the result on disk, reload (nothing happens a second time), then Undo through the API and
// compare modes/ with the start. One fixture also clicks Undo in Settings. Screenshots go to outDir. Exit 1 on a FAIL.
// Backups the server writes into the app folder during the run are removed at the end (only the ones it made).
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const PORT = 3011
const OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : fs.mkdtempSync(path.join(os.tmpdir(), 'deck-move-'))
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null
fs.mkdirSync(OUT, { recursive: true })

// ── Invented fixtures ──────────────────────────────────────────────────────────────────────────────────────────
const CONFIG = { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'study' }
const mode = (id, name, ankiDeck, extra = {}) => ({ id, name, type: 'general', description: `Learn ${name}`, ankiDeck, fields: {}, studyRules: { questionsPerCard: 1, cardsAtOnce: 3 }, ...extra })
const langMode = (id, name, ankiDeck, extra = {}) => ({ ...mode(id, name, ankiDeck), type: 'language', description: 'Learn Italian', studyRules: { studyLanguage: 'Italian', questionsPerCard: 1, cardsAtOnce: 3 }, ...extra })
const FIXTURES = {
  // 1.50 to 1.79 shape (the record shape has not changed since 1.50): three records share one deck
  'era-1.50': { decks: ['Botany', 'Rivers'], files: {
    'modes/Plants/config.json': mode(1700000000001, 'Plants', 'Botany'),
    'modes/Plants/knowledge/notes.md': '# Leaves\nveins',
    'modes/Seeds/config.json': mode(1700000000002, 'Seeds', 'Botany'),
    'modes/Roots/config.json': mode(1700000000003, 'Roots', 'Botany'),
    'modes/Rivers/config.json': mode(1700000000004, 'Rivers', 'Rivers'),
    'modes/_meta.json': { activeModeId: 1700000000003 },
    'chats/c1.json': { id: 'c1', mode: 'Seeds', title: 'Seeds chat', messages: [{ role: 'user', content: 'hi' }, { role: 'assistant', content: 'hello' }] },
  }, expect: { removed: [], ownDeck: ['Seeds', 'Plants'], kept: ['Roots', 'Rivers'], made: ['Plants', 'Seeds'] } }, // Roots is active: it keeps "Botany"
  // 1.68 / 1.73 era: language records, a Legends map, string ids from hand edits, a tombstone file
  'era-1.73': { decks: ['Italiano', 'Default'], files: {
    'modes/Italian A/config.json': langMode(5, 'Italian A', 'Italiano'),
    'modes/Italian B/config.json': langMode('6', 'Italian B', 'Italiano'),
    'modes/Italian C/config.json': langMode(7, 'Italian C', 'italiano'),
    'modes/_meta.json': { activeModeId: 7 },
    'modes/.deleted.json': [{ id: 3, at: '2026-11-01T00:00:00Z' }],
    'features/legends/map-6.json': { v: 1, areas: [] },
    'features/learner/level-7.json': { level: 12 },
  }, expect: { removed: ['Italian A'], ownDeck: ['Italian B'], kept: ['Italian C'], made: ['Italian B'] } }, // C is active: it keeps the deck; B holds a map; A holds nothing
  // pre-modes: only the legacy ankiformat.json (two profiles on one deck)
  'legacy': { decks: ['Words'], files: {
    'ankiformat.json': { profiles: [{ id: 1, name: 'Words one', ankiDeck: 'Words', fields: {} }, { id: 2, name: 'Words two', ankiDeck: 'Words', fields: {} }], activeProfileId: 1 },
  }, expect: { anyOf: true } },
  // broken: a corrupt config, a record with no id, no deck, a deck Anki no longer has, a BOM, _meta naming nobody,
  // and a chat that cannot be parsed (so NOTHING may be removed)
  'broken': { decks: ['Stars'], files: {
    'modes/Comets/config.json': mode(21, 'Comets', 'Stars'),
    'modes/Moons/config.json': '﻿' + JSON.stringify(mode(22, 'Moons', 'Stars')),
    'modes/Planets/config.json': mode(23, 'Planets', 'Stars'),
    'modes/Broken/config.json': '{"id": 24, "name": "Bro',
    'modes/Noid/config.json': { name: 'Noid', ankiDeck: 'Stars' },
    'modes/Nodeck/config.json': mode(25, 'Nodeck', ''),
    'modes/Gone/config.json': mode(26, 'Gone', 'Deleted deck'),
    'modes/_meta.json': { activeModeId: 999 },
    'chats/bad.json': '{"mode": "Pla',
  }, expect: { removed: [], kept: ['Comets', 'Moons', 'Planets', 'Nodeck', 'Gone'] } },
  // nothing shared: the move only writes its marker
  'clean': { decks: ['Alpha', 'Beta'], files: {
    'modes/Alpha/config.json': mode(31, 'Alpha', 'Alpha'), 'modes/Beta/config.json': mode(32, 'Beta', 'Beta'), 'modes/_meta.json': { activeModeId: 31 },
  }, expect: { removed: [], ownDeck: [], kept: ['Alpha', 'Beta'], noBackup: true, made: [] } },
  // THE EARLIEST RELEASES (1.0 era): no modes, ankiformat.json holds ONE format object ({ fields, ankiDeck }). The
  // legacy conversion makes the "Language Learning" record, then the deck move runs in the same start (one jump).
  'era-1.0': { decks: ['Vocabulario'], files: {
    'ankiformat.json': { ankiDeck: 'Vocabulario', fields: { front: '{word}', back: '{translation}' } },
  }, expect: { anyOf: true, kept: ['Language Learning'], made: [], noBackup: true } },
  // 1.0 era whose deck was deleted in Anki since: the deck is made again, empty, under the same name.
  'era-1.0-deck-gone': { decks: ['Other'], files: {
    'ankiformat.json': { ankiDeck: 'Old Words', fields: { front: '{word}', back: '{translation}' } },
  }, expect: { anyOf: true, kept: ['Language Learning'], made: ['Old Words'], noBackup: true } },
  // An early folder release: the modes LIST inside ankiformat.json (before mode folders), two sharing a deck.
  'era-modes-list': { decks: ['Kanji'], files: {
    'ankiformat.json': { modes: [{ id: 3, name: 'Kanji N5', ankiDeck: 'Kanji', type: 'language', fields: {} }, { id: 4, name: 'Kanji N4', ankiDeck: 'Kanji', type: 'language', fields: {} }], activeModeId: 3 },
  }, expect: { anyOf: true, removed: ['Kanji N4'], kept: ['Kanji N5'], made: [] } },
  // 1.79 to 1.84.12 shape with the cases the owner's review found (invented names): a record holding only a level
  // shares the deck (removed, no deck made); a record named like a deck Anki already has (linked to it, never
  // "name 2"); a record whose own deck is gone from Anki (made again, empty, same name).
  'era-1.79': { decks: ['Portugues', 'British English'], files: {
    'modes/Portuguese BR/config.json': langMode(51, 'Portuguese BR', 'Portugues'),
    'modes/Language Learning/config.json': langMode(52, 'Language Learning', 'Portugues', { description: 'other wording' }),
    'modes/British English/config.json': langMode(53, 'British English', 'Portugues'),
    'modes/Netcerts/config.json': mode(54, 'Netcerts', 'net+'),
    'modes/_meta.json': { activeModeId: 51 },
    'features/learner/level-52.json': { level: 20 },
    'chats/p1.json': { id: 'p1', mode: 'Portuguese BR', title: 'Oi', messages: [{ role: 'user', content: 'oi' }, { role: 'assistant', content: 'ola' }] },
    'chats/b1.json': { id: 'b1', mode: 'British English', title: 'Tea', messages: [{ role: 'user', content: 'hi' }, { role: 'assistant', content: 'hello' }] },
  }, expect: { removed: ['Language Learning'], kept: ['Portuguese BR', 'British English', 'Netcerts'], links: { 'British English': 'British English' }, made: ['net+'] } },
  // read-only modes folder: the move must fail visibly, change nothing and try again later
  'readonly': { decks: ['Tides'], readonly: true, files: {
    'modes/Ebb/config.json': mode(41, 'Ebb', 'Tides'), 'modes/Flow/config.json': mode(42, 'Flow', 'Tides'), 'modes/_meta.json': { activeModeId: 41 },
  }, expect: { failVisible: true } },
}

// ── Helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const write = (root, rel, v) => { const f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof v === 'string' ? v : JSON.stringify(v, null, 2)) }
const hashTree = (dir) => {
  const out = {}
  const walk = (d, rel) => { if (!fs.existsSync(d)) return; for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p, path.join(rel, n)); else out[path.join(rel, n)] = crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex') } }
  walk(dir, '')
  return out
}
const records = (data) => {
  const dir = path.join(data, 'modes'); const out = []
  for (const n of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const f = path.join(dir, n, 'config.json')
    try { out.push({ folder: n, ...JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, '')) }) } catch { /* not a record */ }
  }
  return out
}
const backupsNow = () => fs.readdirSync(APP).filter((n) => n.startsWith('local-data-backup-deck-records-'))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 500) { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await sleep(step) } return false }

async function startServer(data, envDir) {
  const p = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(PORT), '--strictPort'],
    { cwd: APP, env: { ...process.env, EBIKI_DATA_DIR: data, EBIKI_ENV_DIR: envDir, EBIKI_BUILT: '0', BROWSER: 'none' }, stdio: 'ignore', detached: true })
  p.on('error', () => {})
  const up = await waitFor(async () => { try { return (await fetch(`http://localhost:${PORT}/`)).ok } catch { return false } }, 60000)
  if (!up) throw new Error('server did not start')
  return p
}
const stopServer = async (p) => { try { process.kill(-p.pid, 'SIGTERM') } catch { /* gone */ } await sleep(800) }

async function openPage(browser, decks) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } })
  await ctx.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  const page = await ctx.newPage(); const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.route(/api\.(anthropic|openai)\.com|generativelanguage|api\.x\.ai/, (r) => r.abort())
  const made = []
  await page.route('**/api/anki', async (route) => {
    let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
    const one = (x) => x.action === 'version' ? 6 : x.action === 'deckNames' ? [...decks, ...made] : x.action === 'deckNamesAndIds' ? Object.fromEntries([...decks, ...made].map((d, i) => [d, i + 1]))
      : x.action === 'createDeck' ? (made.push(x.params?.deck), 99) : x.action === 'multi' ? (x.params?.actions || []).map((a) => ({ result: one(a), error: null }))
        : /^(find|cards|notes|getDeck|getReviews)/.test(x.action) ? (/Stats$/.test(x.action) ? {} : []) : null
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ result: one(b), error: null }) })
  })
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  return { page, ctx, errors, made }
}

// ── Run ────────────────────────────────────────────────────────────────────────────────────────────────────────
const before = new Set(backupsNow())
// A server on a shared data folder mirrors it into the APP folder's .local-sync/ (and .local-offline/ when the folder
// is unreachable): park whatever is there now and put it back at the end, so a run never leaves fixture data behind.
// player.json too: the game writes this computer's player id into the APP folder on first start.
const PARKED = ['.local-sync', '.local-offline', 'player.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-deck-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restoreParked = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restoreParked)
const browser = await chromium.launch({ args: ['--mute-audio'] })
const results = []
for (const [name, fx] of Object.entries(FIXTURES)) {
  if (ONLY && name !== ONLY) continue
  const root = fs.mkdtempSync(path.join(os.tmpdir(), `deckfx-${name}-`))
  const data = path.join(root, 'data'), envDir = path.join(root, 'env')
  fs.mkdirSync(data, { recursive: true }); fs.mkdirSync(envDir, { recursive: true })
  write(data, 'config.json', CONFIG)
  for (const [rel, v] of Object.entries(fx.files)) write(data, rel, v)
  // An install's files are old: a damaged file written seconds ago reads as "being written" and the load waits for it.
  const hourAgo = new Date(Date.now() - 3600 * 1000)
  for (const rel of Object.keys(fx.files)) fs.utimesSync(path.join(data, rel), hourAgo, hourAgo)
  const fails = []
  const check = (ok, what) => { if (!ok) fails.push(what) }
  const chatsStart = hashTree(path.join(data, 'chats')), featuresStart = hashTree(path.join(data, 'features'))
  if (fx.readonly) fs.chmodSync(path.join(data, 'modes'), 0o555)
  let server
  try {
    server = await startServer(data, envDir)
    const { page, ctx, errors, made } = await openPage(browser, fx.decks)
    const marker = path.join(data, 'modes', '.deck-records.json')
    if (fx.expect.failVisible) {
      const seen = await waitFor(async () => /couldn't finish updating your decks/i.test(await page.evaluate(() => document.body.innerText)), 30000)
      await page.screenshot({ path: path.join(OUT, `${name}-1-notice.png`) })
      check(seen, 'no visible notice when the move could not finish')
      check(!fs.existsSync(marker), 'marker written although the move failed')
      check(!fs.existsSync(path.join(data, 'modes', '.deck-records.lock')), 'lock left behind after a failed move')
      check(records(data).length === 2, 'a record changed or vanished on a read-only folder')
    } else {
      const moved = await waitFor(() => fs.existsSync(marker), 30000)
      await sleep(1500)
      await page.screenshot({ path: path.join(OUT, `${name}-1-after-move.png`) })
      check(moved, 'the move never finished (no marker)')
      const shown = await page.evaluate(() => document.body.innerText)
      check(!/on another computer|couldn't finish updating your decks|could not be saved|not saved/i.test(shown), 'a failure notice is on screen after a move that worked')
      // SILENT when it works (the owner, 2026-12-13: "get rid of this message"), and never "(missing)".
      check(!/keeps each deck's teaching settings|their own new, empty deck|was an unused copy/i.test(shown), 'a notice about the move is on screen after it worked')
      await sleep(2500) // the "every chosen deck exists" rule runs after the move settles
      const madeNow = [...made].sort()
      if (fx.expect.made) check(JSON.stringify(madeNow) === JSON.stringify([...fx.expect.made].sort()), `decks made in Anki: [${madeNow.join(', ')}], expected [${fx.expect.made.join(', ')}]`)
      check(!madeNow.some((d) => / \d+$/.test(d)), `a numbered copy deck was made: ${madeNow.join(', ')}`)
      check(new Set(madeNow.map((d) => d.toLowerCase())).size === madeNow.length, 'a deck was made twice')
      check(!/\((missing|not found)\)/i.test(await page.evaluate(() => document.body.innerText)), 'a deck shows as missing')
      const recs = records(data)
      const names = recs.map((r) => r.name)
      for (const k of fx.expect.kept || []) check(names.includes(k), `record "${k}" is gone`)
      for (const k of fx.expect.removed || []) check(!names.includes(k), `record "${k}" should have been removed`)
      for (const k of fx.expect.removed || []) check(!made.some((d) => d.toLowerCase() === k.toLowerCase()), `a deck was made for the removed record "${k}"`)
      for (const [k, deck] of Object.entries(fx.expect.links || {})) { const r = recs.find((x) => x.name === k); check(r && r.ankiDeck === deck, `record "${k}" is not linked to the existing deck "${deck}" (has "${r?.ankiDeck}")`) }
      for (const k of fx.expect.ownDeck || []) { const r = recs.find((x) => x.name === k); check(r && r.ankiDeck && r.ankiDeck.toLowerCase() !== fx.files[Object.keys(fx.files).find((f) => f.includes(`/${k}/`))]?.ankiDeck?.toLowerCase(), `record "${k}" did not get its own deck`) }
      const byDeck = new Map(); for (const r of recs) if (r.ankiDeck) { const k = String(r.ankiDeck).toLowerCase(); byDeck.set(k, (byDeck.get(k) || 0) + 1) }
      if (name !== 'broken') check([...byDeck.values()].every((n) => n === 1), 'two records still share a deck')
      for (const [rel, v] of Object.entries(fx.files)) {
        if (typeof v !== 'string' || !rel.startsWith('modes/')) continue
        let bad = false; try { JSON.parse(v.replace(/^﻿/, '')) } catch { bad = true }
        // kept as is, or set aside by the load as <name>.corrupt-<stamp> (same bytes): never lost
        const dir = path.dirname(path.join(data, rel)), base = path.basename(rel)
        const copies = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n === base || n.startsWith(`${base}.corrupt-`)) : []
        if (bad) check(copies.some((n) => fs.readFileSync(path.join(dir, n), 'utf8') === v), `the damaged file ${rel} was changed or removed`)
      }
      check(JSON.stringify(hashTree(path.join(data, 'chats'))) === JSON.stringify(chatsStart), 'chats changed')
      check(JSON.stringify(hashTree(path.join(data, 'features'))) === JSON.stringify(featuresStart), 'features changed')
      const mk = JSON.parse(fs.readFileSync(marker, 'utf8'))
      check(fx.expect.noBackup ? !mk.backup : !!mk.backup, fx.expect.noBackup ? 'a backup was made with nothing to move' : 'the marker names no backup')
      const afterMove = hashTree(path.join(data, 'modes'))
      const backupsAfter = backupsNow().length
      // second start: nothing happens again
      await page.reload({ waitUntil: 'domcontentloaded' }); await sleep(9000)
      check(backupsNow().length === backupsAfter, 'a second start made another backup')
      check(JSON.stringify(hashTree(path.join(data, 'modes'))) === JSON.stringify(afterMove), 'a second start changed modes/')
      // undo: the first fixture clicks it in Settings, the rest use the API
      if (mk.backup) {
        if (name === 'era-1.50') {
          await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Settings/.test(b.textContent))?.click())
          await sleep(800)
          await page.evaluate(() => [...document.querySelectorAll('button, [role=tab], a')].find((b) => /Data & updates/.test(b.textContent))?.click())
          await sleep(1500)
          const card = page.locator('[data-deck-move-undo]')
          check(await card.count() === 1, 'no Undo card in Settings > Data & updates')
          await card.scrollIntoViewIfNeeded().catch(() => {})
          await page.screenshot({ path: path.join(OUT, `${name}-2-undo-card.png`) })
          await card.getByRole('button').click()
          await sleep(600)
          await page.screenshot({ path: path.join(OUT, `${name}-3-undo-confirm.png`) })
          await page.keyboard.press('Enter')
          await sleep(1200)
          await page.screenshot({ path: path.join(OUT, `${name}-4-undo-done.png`) })
          await sleep(3000)
        } else {
          const r = await page.evaluate(async () => (await fetch('/api/deck-migration', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'restore' }) })).json())
          check(r.ok, `undo failed: ${r.error}`)
        }
        // A record with no id gets one at load (before the move, so the backup has it): compare those by name and deck.
        const origOf = (n) => { const v = fx.files[`modes/${n}/config.json`]; try { return typeof v === 'string' ? JSON.parse(v.replace(/^﻿/, '')) : v } catch { return null } }
        const back = records(data).map((r) => `${origOf(r.name)?.id === undefined ? undefined : r.id}:${r.name}:${r.ankiDeck}`).sort()
        const orig = Object.entries(fx.files).filter(([f]) => /^modes\/[^/]+\/config\.json$/.test(f)).map(([, v]) => { try { const o = typeof v === 'string' ? JSON.parse(v.replace(/^﻿/, '')) : v; return `${o.id}:${o.name}:${o.ankiDeck}` } catch { return null } }).filter(Boolean).sort()
        if (!fx.files['ankiformat.json']) check(JSON.stringify(back) === JSON.stringify(orig), `undo did not put the records back: ${back.join(', ')}`)
        const mk2 = JSON.parse(fs.readFileSync(marker, 'utf8'))
        check(mk2.restored === true, 'after Undo the marker is not marked restored (the move would run again)')
      }
    }
    check(!errors.length, `page errors: ${errors.join(' | ')}`)
    await ctx.close()
  } catch (e) { fails.push(`crashed: ${e.message}`) }
  finally {
    if (fx.readonly) fs.chmodSync(path.join(data, 'modes'), 0o755)
    if (server) await stopServer(server)
  }
  results.push({ name, fails })
  console.log(`${fails.length ? 'FAIL' : 'PASS'}  ${name}${fails.length ? `\n      - ${fails.join('\n      - ')}` : ''}`)
}
await browser.close()
for (const n of backupsNow()) if (!before.has(n)) fs.rmSync(path.join(APP, n), { recursive: true, force: true })
restoreParked(); process.removeListener('exit', restoreParked)
console.log(`screens: ${OUT}`)
process.exitCode = results.some((r) => r.fails.length) ? 1 : 0
