// The one-time MINI GUARDIANS conversion of saved Legends courses (1.106.0; src/server/dataConversions.js
// 'career-mid-bosses') on INVENTED data folders holding a course in every stage a learner can be in when the new build
// first opens it, plus a parked course, a course of the first layout, a damaged map, one from a newer build and a
// read-only folder, run through the REAL app: a real server on its own data folder (EBIKI_DATA_DIR), Playwright's
// bundled Chromium (muted), Anki stubbed, AI hosts blocked. Model: deck-move-check.mjs. Plan:
// docs/plans/2026-12-16-legends-redesign.md, Task 11.
//   node dev/data-fixtures/career-mids-check.mjs [outDir] [--root <dir>] [--only <name>]
// Port 3012 (its own server, never 3000 or 3001). Each fixture: start, open Legends, wait for the conversion (or its
// notice), check the map, the backup and the marker on disk, reload (nothing happens a second time), then Undo
// (one fixture through Settings > Data & updates, the others through the command scripts/undo-career-mids.mjs) and
// check the minis are gone and every finished step is kept. Screenshots go to outDir. Exit 1 on a FAIL.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { pathToFileURL, fileURLToPath } from 'node:url'

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const VITE = path.join(path.dirname(createRequire(path.join(APP, 'package.json')).resolve('vite/package.json')), 'bin', 'vite.js')
const PORT = 3012
const arg = (k) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : null)
const OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : fs.mkdtempSync(path.join(os.tmpdir(), 'mids-check-'))
const ROOT = arg('--root') || os.tmpdir()
const ONLY = arg('--only')
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(ROOT, { recursive: true })

// ── Invented fixtures: a course of two islands, one Part of 8 lessons (4 cards each) per island ──────────────────────
// The shape a build before mini guardians saved (version 2, layout 2): each guardian asks 15 questions on its Part.
const MODE_ID = 1764000000001
const CONFIG = { onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light', activeTab: 'legends', features: { legends: {} } }
const MODE = { id: MODE_ID, name: 'Harbor Safety', type: 'general', description: 'Learn harbor safety', ankiDeck: 'Harbor', fields: {}, studyRules: { questionsPerCard: 1, cardsAtOnce: 3 } }
const LESSONS = 8, CARDS = 4
const blank = { stars: 0, bestScore: 0, attempts: 0, optional: false }
const doneNode = { status: 'done', stars: 3, bestScore: 1, attempts: 1 }
function island(no, { lessonsDone = 0, guardian = false, raid = false } = {}) {
  const id = `h${no}`
  const items = Array.from({ length: LESSONS * CARDS }, (_, i) => ({ id: `${id}i${i}`, kind: 'term', front: `Signal ${no}.${i}`, back: `What harbor signal ${no}.${i} means`, section: `${no}.1`, cardNoteId: null, seen: 0, right: 0 }))
  const lessons = Array.from({ length: LESSONS }, (_, l) => ({ id: `${id}-${no}.1-l${l + 1}`, title: `Signals ${l + 1}`, ...blank, status: l < lessonsDone ? 'done' : l === lessonsDone ? 'open' : 'locked', ...(l < lessonsDone ? doneNode : {}),
    kind: 'learn', section: `${no}.1`, region: 'r1', itemIds: items.slice(l * CARDS, l * CARDS + CARDS).map((x) => x.id) }))
  const all = items.map((x) => x.id)
  return { id, title: `Harbor ${no}`, theme: 'docks', motif: 'pirate', palette: 'original', status: raid ? 'done' : 'open', detailed: true, frozen: !!raid, number: `${no}.0`, weight: 50,
    sections: [{ id: `${no}.1`, title: `Signals of harbor ${no}`, short: `Signals ${no}` }], regions: [{ id: 'r1', n: 1, sections: [`${no}.1`] }], bossName: `Harbor master ${no}`, story: [], canDo: [], items,
    nodes: [...lessons,
      { id: `${id}-r1-boss`, title: '', ...blank, status: guardian ? 'done' : lessonsDone >= LESSONS ? 'open' : 'locked', ...(guardian ? doneNode : {}), kind: 'boss', stage: 'region', region: 'r1', itemIds: all, count: 15, motif: 'dojo', bossName: `Gate keeper ${no}` },
      { id: `${id}-weak`, title: '', ...blank, status: guardian ? 'open' : 'locked', optional: true, kind: 'weak', itemIds: [] },
      { id: `${id}-boss`, title: '', ...blank, status: raid ? 'done' : guardian ? 'open' : 'locked', ...(raid ? doneNode : {}), kind: 'boss', stage: 'raid', motif: 'titan', count: 25, itemIds: all }] }
}
function course(states = [{}, {}], extra = {}) {
  const areas = states.map((s, i) => island(i + 1, s))
  const finalOpen = states.every((s) => s.raid)
  return { version: 2, modeId: MODE_ID, career: { id: 'harbor-fixture', title: 'Harbor fixture course', version: '1', layout: 2, acronyms: true, acronymCount: 0 }, subject: { name: 'Harbor Safety', description: '' },
    createdAt: 1000, updatedAt: 1000, start: null, helpers: { scroll: 0, shield: 0 }, days: {},
    areas: [...areas, { id: 'final', final: true, title: 'Harbor fixture course', theme: '', motif: 'castle', palette: 'original', status: finalOpen ? 'open' : 'locked', detailed: true, frozen: false, number: '', weight: 0, sections: [], regions: [], bossName: '', story: [], canDo: [], items: [],
      nodes: [{ id: 'final-raid', title: '', ...blank, status: finalOpen ? 'open' : 'locked', kind: 'boss', stage: 'final', motif: 'ophanim', count: 30, itemIds: [] }] }], ...extra }
}
const ALL = { lessonsDone: LESSONS, guardian: true, raid: true }
const layout1 = () => {
  const m = course([{ lessonsDone: 2 }, {}])
  return { ...m, career: { ...m.career, layout: 1 }, areas: m.areas.map((a) => (a.final ? a : { ...a, regions: [], nodes: a.nodes.map((n) => (n.stage === 'region' ? { ...n, kind: 'checkpoint', stage: undefined, region: undefined } : { ...n, region: undefined })) })) }
}
const adventure = { version: 1, modeId: MODE_ID, subject: { name: 'Harbor Safety' }, areas: [{ id: 'a1', title: 'Quay', theme: '', motif: 'pirate', palette: 'original', status: 'open', detailed: true, items: [], nodes: [{ id: 'a1-l1', kind: 'learn', title: 'Knots', status: 'open', ...blank, itemIds: [] }] }] }

const MAP = `features/legends/map-${MODE_ID}.json`
const FIXTURES = {
  'course-fresh': { files: { [MAP]: course() }, expect: { converted: true, minis: 2, mini: { h1: 'required' }, doneLessons: 0 } },
  'course-mid-part': { files: { [MAP]: course([{ lessonsDone: 2 }, {}]) }, expect: { converted: true, minis: 2, mini: { h1: 'required' }, doneLessons: 2, undoInSettings: true } },
  'course-past-split': { files: { [MAP]: course([{ lessonsDone: 6 }, {}]) }, expect: { converted: true, minis: 2, mini: { h1: 'optional' }, doneLessons: 6 } },
  'course-guardian-beaten': { files: { [MAP]: course([{ lessonsDone: LESSONS, guardian: true }, {}]) }, expect: { converted: true, minis: 2, mini: { h1: 'passed' }, doneLessons: LESSONS, guardianKept: 'h1' } },
  'course-island-cleared': { files: { [MAP]: course([ALL, { lessonsDone: 1 }]) }, expect: { converted: true, minis: 2, mini: { h1: 'passed', h2: 'required' }, doneLessons: LESSONS + 1, islandDone: 'h1' } },
  'course-final-open': { files: { [MAP]: course([ALL, ALL]) }, expect: { converted: true, minis: 2, mini: { h1: 'passed', h2: 'passed' }, doneLessons: 2 * LESSONS, finalOpen: true } },
  // The course waits parked (an adventure is on screen): left exactly as it is until it is brought back.
  'course-parked': { files: { [MAP]: adventure, [`features/legends/park-${MODE_ID}-course.json`]: course([{ lessonsDone: 3 }, {}]) }, expect: { converted: false } },
  'course-layout-1': { files: { [MAP]: layout1() }, expect: { converted: false } },
  'course-corrupt': { files: { [MAP]: '{"version": 2, "areas": [ {"id": "h1", "nodes": [' }, expect: { converted: false, corrupt: true } },
  'course-newer': { files: { [MAP]: { ...course(), version: 9 } }, expect: { converted: false } },
  // A read-only folder: the conversion says so once, changes nothing, and works at the next open once writable.
  'course-readonly': { readonly: true, files: { [MAP]: course([{ lessonsDone: 2 }, {}]) }, expect: { failVisible: true, converted: true, minis: 2, mini: { h1: 'required' }, doneLessons: 2 } },
}

// ── Helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const write = (root, rel, v) => { const f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof v === 'string' ? v : JSON.stringify(v, null, 2)) }
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }
const hashTree = (dir) => {
  const out = {}
  const walk = (d, rel) => { if (!fs.existsSync(d)) return; for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p, path.join(rel, n)); else out[path.join(rel, n)] = crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex') } }
  walk(dir, '')
  return out
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms, step = 400) { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await sleep(step) } return false }
const minisOf = (m) => (m?.areas || []).flatMap((a) => (a.nodes || []).filter((n) => n.stage === 'mid').map((n) => ({ ...n, area: a.id })))
const miniState = (n) => (n.status === 'done' && n.passed === 'guardian' ? 'passed' : n.optional ? 'optional' : 'required')
const doneLessons = (m) => (m?.areas || []).flatMap((a) => a.nodes || []).filter((n) => n.kind === 'learn' && n.status === 'done').length

async function startServer(data, envDir) {
  const p = spawn(process.execPath, [VITE, '--port', String(PORT), '--strictPort'],
    { cwd: APP, env: { ...process.env, EBIKI_DATA_DIR: data, EBIKI_ENV_DIR: envDir, EBIKI_BUILT: '0', BROWSER: 'none' }, stdio: 'ignore', detached: true })
  p.on('error', () => {})
  const up = await waitFor(async () => { try { return (await fetch(`http://localhost:${PORT}/`)).ok } catch { return false } }, 60000)
  if (!up) throw new Error('server did not start')
  return p
}
const stopServer = async (p) => { try { process.kill(-p.pid, 'SIGTERM') } catch { /* gone */ } await waitFor(async () => { try { await fetch(`http://localhost:${PORT}/`); return false } catch { return true } }, 10000) }

async function openPage(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } })
  await ctx.addInitScript(() => { try { window.speechSynthesis.speak = () => {} } catch {} })
  const page = await ctx.newPage(); const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.route(/api\.(anthropic|openai)\.com|generativelanguage|api\.x\.ai/, (r) => r.abort())
  await page.route('**/api/anki', async (route) => {
    let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
    const one = (x) => x.action === 'version' ? 6 : x.action === 'deckNames' ? ['Harbor'] : x.action === 'deckNamesAndIds' ? { Harbor: 1 }
      : x.action === 'multi' ? (x.params?.actions || []).map((a) => ({ result: one(a), error: null })) : /^(find|cards|notes|getDeck|getReviews)/.test(x.action) ? (/Stats$/.test(x.action) ? {} : []) : null
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ result: one(b), error: null }) })
  })
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  return { page, ctx, errors }
}
const NOTICE = /mini guardians could not be saved/i

// ── Run ────────────────────────────────────────────────────────────────────────────────────────────────────────
// The server mirrors a shared data folder into the APP folder's .local-sync/ (and player.json): park what is there.
const PARKED = ['.local-sync', '.local-offline', 'player.json'].map((n) => ({ from: path.join(APP, n), to: path.join(APP, `${n}.before-mids-check`) }))
for (const p of PARKED) if (fs.existsSync(p.from)) fs.renameSync(p.from, p.to)
const restoreParked = () => { for (const p of PARKED) { fs.rmSync(p.from, { recursive: true, force: true }); if (fs.existsSync(p.to)) fs.renameSync(p.to, p.from) } }
process.on('exit', restoreParked)
const browser = await chromium.launch({ args: ['--mute-audio'] })
const results = []
for (const [name, fx] of Object.entries(FIXTURES)) {
  if (ONLY && name !== ONLY) continue
  const root = fs.mkdtempSync(path.join(ROOT, `midsfx-${name}-`))
  const data = path.join(root, 'data'), envDir = path.join(root, 'env')
  fs.mkdirSync(data, { recursive: true }); fs.mkdirSync(envDir, { recursive: true })
  write(data, 'config.json', CONFIG)
  // An invented key (AI hosts are blocked) so the app opens on Legends, not on the "add a key" settings.
  write(envDir, '.env', 'VITE_ANTHROPIC_API_KEY=sk-ant-fixture-not-a-real-key\n')
  write(data, `modes/${MODE.name}/config.json`, MODE)
  write(data, 'modes/_meta.json', { activeModeId: MODE_ID })
  for (const [rel, v] of Object.entries(fx.files)) write(data, rel, v)
  const hourAgo = new Date(Date.now() - 3600 * 1000)
  for (const rel of Object.keys(fx.files)) fs.utimesSync(path.join(data, rel), hourAgo, hourAgo)
  const legends = path.join(data, 'features', 'legends')
  const mapFile = path.join(data, MAP), backupFile = path.join(legends, `map-${MODE_ID}-pre-mids.json`), markerFile = path.join(legends, 'career-mids.json')
  const fails = []
  const check = (ok, what) => { if (!ok) fails.push(what) }
  const startTree = hashTree(legends)
  const original = typeof fx.files[MAP] === 'string' ? null : fx.files[MAP]
  if (fx.readonly) fs.chmodSync(legends, 0o555)
  let server
  try {
    server = await startServer(data, envDir)
    let { page, ctx, errors } = await openPage(browser)
    if (fx.expect.failVisible) {
      const seen = await waitFor(async () => NOTICE.test(await page.evaluate(() => document.body.innerText)), 30000)
      await sleep(900) // the toast's fade-in
      // The warning toast (ctx.warn), not the green "done" one and not the AI error link to Settings.
      check(NOTICE.test(await page.evaluate(() => document.querySelector('[data-warn-notice]')?.textContent || '')), 'the notice is not the warning toast')
      await page.screenshot({ path: path.join(OUT, `${name}-1-notice.png`) })
      await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'))
      await sleep(300)
      await page.screenshot({ path: path.join(OUT, `${name}-1-notice-dark.png`) })
      await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'))
      check(seen, 'no visible notice when the conversion could not save')
      check(JSON.stringify(hashTree(legends)) === JSON.stringify(startTree), 'something changed in a read-only folder')
      // Writable again: the next open converts.
      fs.chmodSync(legends, 0o755)
      await page.reload({ waitUntil: 'domcontentloaded' })
    }
    if (fx.expect.converted) {
      const done = await waitFor(() => readJson(mapFile)?.version === 3, 30000)
      check(done, 'the course was never converted (still version 2)')
      await sleep(1500)
      await page.screenshot({ path: path.join(OUT, `${name}-2-after.png`) })
      const shown = await page.evaluate(() => document.body.innerText)
      // SILENT when it works: no notice of any kind about the conversion.
      check(!NOTICE.test(shown) && !/mini guardian/i.test(shown.split('\n').filter((l) => /saved|added|new/i.test(l)).join('\n')), 'a notice about the conversion is on screen after it worked')
      const map = readJson(mapFile)
      const minis = minisOf(map)
      check(minis.length === fx.expect.minis, `minis: ${minis.length}, expected ${fx.expect.minis}`)
      for (const [area, state] of Object.entries(fx.expect.mini || {})) { const m = minis.find((n) => n.area === area); check(m && miniState(m) === state, `${area} mini is ${m ? miniState(m) : 'missing'}, expected ${state}`) }
      check(doneLessons(map) === fx.expect.doneLessons, `done lessons: ${doneLessons(map)}, expected ${fx.expect.doneLessons}`)
      check(new Set(minis.map((n) => n.motif)).size === minis.length || minis.every((n, i) => minis.findIndex((x) => x.area === n.area && x.motif === n.motif) === i), 'two minis of one island share a drawing')
      if (fx.expect.guardianKept) { const g = map.areas.find((a) => a.id === fx.expect.guardianKept).nodes.find((n) => n.stage === 'region'); check(g.status === 'done' && g.count === 15 && g.itemIds.length === LESSONS * CARDS, 'a beaten guardian was changed') }
      for (const a of map.areas.filter((x) => !x.final)) { const g = a.nodes.find((n) => n.stage === 'region'); if (g.status !== 'done') check(g.itemIds.length < LESSONS * CARDS && (g.mixIds || []).length > 0, `${a.id}: the guardian still asks the whole Part`) }
      if (fx.expect.islandDone) check(map.areas.find((a) => a.id === fx.expect.islandDone).status === 'done', 'a cleared island is no longer cleared')
      if (fx.expect.finalOpen) check(map.areas.find((a) => a.final).status === 'open', 'the final is no longer open')
      const backup = readJson(backupFile)
      check(backup && (!original || JSON.stringify(backup) === JSON.stringify(original)), 'the backup is missing or is not the map as it was stored')
      check(readJson(markerFile)?.modes?.[String(MODE_ID)]?.undone === false, 'the marker does not name the mode')
      // Second start: nothing happens again.
      const after = hashTree(legends)
      await page.reload({ waitUntil: 'domcontentloaded' }); await sleep(6000)
      const again = hashTree(legends)
      check(JSON.stringify(Object.keys(again).filter((k) => !/^step-|^rewards-|^raid-/.test(k))) === JSON.stringify(Object.keys(after).filter((k) => !/^step-|^rewards-|^raid-/.test(k))) && again[path.basename(backupFile)] === after[path.basename(backupFile)], 'a second start changed the backup or added files')
      check(minisOf(readJson(mapFile)).length === fx.expect.minis, 'a second start changed the minis')
      // Undo: one fixture through Settings > Data & updates, the rest through the command (server stopped).
      if (fx.expect.undoInSettings) {
        await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Settings/.test(b.textContent || b.getAttribute('aria-label') || ''))?.click())
        await sleep(800)
        await page.evaluate(() => [...document.querySelectorAll('button, [role=tab], a')].find((b) => /Data & updates/.test(b.textContent))?.click())
        await sleep(1500)
        const card = page.locator('[data-mids-undo]')
        check(await card.count() === 1, 'no Undo card in Settings > Data & updates')
        await card.scrollIntoViewIfNeeded().catch(() => {})
        await page.screenshot({ path: path.join(OUT, `${name}-3-undo-card.png`) })
        await card.getByRole('button').click()
        await sleep(600)
        await page.screenshot({ path: path.join(OUT, `${name}-4-undo-confirm.png`) })
        await page.keyboard.press('Enter')
        await waitFor(async () => /removed/i.test(await card.innerText().catch(() => '')), 10000)
        await page.screenshot({ path: path.join(OUT, `${name}-5-undo-done.png`) })
      } else {
        await ctx.close(); await stopServer(server); server = null
        const r = spawnSync(process.execPath, [path.join(APP, 'scripts', 'undo-career-mids.mjs')], { cwd: APP, env: { ...process.env, EBIKI_DATA_DIR: data, EBIKI_PORT: String(PORT) }, encoding: 'utf8', timeout: 120000 })
        check(r.status === 0, `the undo command failed: ${(r.stderr || r.stdout || '').slice(0, 300)}`)
      }
      const back = readJson(mapFile)
      check(minisOf(back).length === 0, 'Undo left minis on the course')
      check(back?.version === 2 && back?.career?.midsOff === true, 'Undo did not give the course back to older builds (version 2, midsOff)')
      check(doneLessons(back) === fx.expect.doneLessons, 'Undo lost finished lessons')
      for (const a of (back?.areas || []).filter((x) => !x.final)) { const g = a.nodes.find((n) => n.stage === 'region'); check(g.itemIds.length === LESSONS * CARDS && !g.mixIds, `${a.id}: Undo did not give the guardian its whole Part back`) }
      check(readJson(markerFile)?.modes?.[String(MODE_ID)]?.undone === true, 'after Undo the marker is not marked undone (the conversion would run again)')
      if (server) {
        // And the conversion does not run again.
        await page.reload({ waitUntil: 'domcontentloaded' }); await sleep(5000)
        check(minisOf(readJson(mapFile)).length === 0, 'the conversion ran again after Undo')
        await ctx.close()
      }
    } else {
      await sleep(7000)
      await page.screenshot({ path: path.join(OUT, `${name}-2-after.png`) })
      check(!fs.existsSync(backupFile), 'a backup was made of a course that was not converted')
      check(!fs.existsSync(markerFile), 'the marker was written for a course that was not converted')
      check(!NOTICE.test(await page.evaluate(() => document.body.innerText)), 'the failure notice is on screen with nothing to convert')
      if (fx.expect.corrupt) {
        const kept = fs.readdirSync(legends).filter((n) => n.startsWith(`map-${MODE_ID}.json`))
        check(kept.some((n) => fs.readFileSync(path.join(legends, n), 'utf8') === fx.files[MAP]), 'the damaged map was changed or removed')
      } else {
        for (const [rel, v] of Object.entries(fx.files)) check(JSON.stringify(readJson(path.join(data, rel))) === JSON.stringify(v), `${rel} changed`)
      }
      await ctx.close()
    }
    check(!errors.length, `page errors: ${errors.join(' | ')}`)
  } catch (e) { fails.push(`crashed: ${e.message}`) }
  finally {
    try { fs.chmodSync(legends, 0o755) } catch { /* gone */ }
    if (server) await stopServer(server)
  }
  results.push({ name, fails })
  console.log(`${fails.length ? 'FAIL' : 'PASS'}  ${name}${fails.length ? `\n      - ${fails.join('\n      - ')}` : ''}`)
}
await browser.close()
restoreParked(); process.removeListener('exit', restoreParked)
console.log(`screens: ${OUT}`)
process.exitCode = results.some((r) => r.fails.length) ? 1 : 0
