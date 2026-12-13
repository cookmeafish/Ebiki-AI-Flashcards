// Legends walk driver. Replays a steps file from a fresh page every run, so a tester appends steps and runs again.
//   node dev/legends-walk/walk.mjs <steps.json> <outDir> [--phone] [--dark] [--nokey]   (agent server on 3001)
// Steps files and outputs go in a scratch folder, never in the repo. Extra ops: ["eval","js expression"].
// steps.json: [ ["shot","name"], ["click","visible text"], ["clickRole","button","name"], ["clickAt",x,y], ["clickN","text",7],
//               ["type","text"], ["key","Enter"], ["scroll",dy], ["wait",ms], ["nav","Legends"], ["text"] ]
// "text" prints the visible text of the screen (first 2500 chars). "shot" saves <outDir>/<NN>-<name>.png.
// Safe: Anki is stubbed (decks only), AI hosts are blocked (no key, like a fresh install), Legends data lives in
// memory for the run, and every data write is swallowed: nothing on disk changes. Port 3001 only.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
// Playwright's bundled Chromium, from the drive tool's deps (`npm run drive` installs it once), never installed Chrome.
const DEPS = process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive')
const { chromium } = await import(pathToFileURL(path.join(DEPS, 'node_modules', 'playwright-core', 'index.mjs')).href)
const BASE = process.env.EBIKI_URL || 'http://localhost:3001/'
const [stepsFile, out] = process.argv.slice(2)
const phone = process.argv.includes('--phone'), dark = process.argv.includes('--dark')
const steps = JSON.parse(fs.readFileSync(stepsFile, 'utf8'))
fs.mkdirSync(out, { recursive: true })
const DECKS = ['Default', 'Security+', 'Español']
const mem = {}
const browser = await chromium.launch({ args: ['--mute-audio'] })
const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1400, height: 900 } })
await ctx.addInitScript((d) => { try { localStorage.setItem('ebiki-theme', d ? 'dark' : 'light'); window.speechSynthesis.speak = () => {} } catch {} }, dark)
const page = await ctx.newPage(); const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
await page.route(/api\.(anthropic|openai)\.com|generativelanguage|api\.x\.ai/, (r) => r.abort())
await page.route('**/api/feature-data**', async (route) => {
  const u = new URL(route.request().url()); const k = u.searchParams.get('feature') + '/' + u.searchParams.get('key')
  if (route.request().method() === 'GET') return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ value: mem[k] ?? null }) })
  try { mem[k] = JSON.parse(route.request().postData() || '{}').value } catch {}
  return route.fulfill({ contentType: 'application/json', body: '{"ok":true}' })
})
// The config read is rewritten: the theme follows --dark, and the hidden testing mode starts OFF like a real install.
await page.route('**/api/config', async (route) => {
  if (route.request().method() !== 'GET') return route.fulfill({ contentType: 'application/json', body: '{"ok":true}' })
  const res = await route.fetch(); const j = await res.json()
  j.appTheme = dark ? 'dark' : 'light'; j.features = { ...(j.features || {}), legends: { ...(j.features?.legends || {}), cheats: false } }
  await route.fulfill({ response: res, body: JSON.stringify(j) })
})
await page.route(/\/api\/(modes|ankiformat|deck-progress|discover-store|question-bank|chats|players|usage|keys)/, async (route) => {
  if (route.request().method() === 'GET') return route.continue()
  return route.fulfill({ contentType: 'application/json', body: '{"ok":true}' })
})
// --nokey: the keys read answers no key at all (a fresh install's real state). Registered AFTER the generic route:
// Playwright tries the last registered route first.
if (process.argv.includes('--nokey')) {
  await page.route(/\/api\/keys(\?|$)/, (route) => route.request().method() === 'GET' ? route.fulfill({ contentType: 'application/json', body: '{}' }) : route.fulfill({ contentType: 'application/json', body: '{"ok":true}' }))
}
await page.route('**/api/anki', async (route) => {
  let b = {}; try { b = JSON.parse(route.request().postData() || '{}') } catch {}
  const one = (x) => x.action === 'version' ? 6 : x.action === 'deckNames' ? DECKS : x.action === 'deckNamesAndIds' ? Object.fromEntries(DECKS.map((d, i) => [d, i + 1]))
    : x.action === 'multi' ? (x.params?.actions || []).map((a) => ({ result: one(a), error: null })) : /^(find|cards|notes|getDeck|getReviews)/.test(x.action) ? (/Stats$/.test(x.action) ? {} : []) : null
  await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ result: one(b), error: null }) })
})
await page.goto(BASE,{ waitUntil: 'domcontentloaded' })
await page.waitForTimeout(7000)
let n = 0
for (const s of steps) {
  const [op, a, b] = s
  try {
    if (op === 'shot') await page.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${a}.png` })
    else if (op === 'click') await page.getByText(a, { exact: false }).first().click({ timeout: 5000 })
    else if (op === 'clickRole') await page.getByRole(a, { name: b }).first().click({ timeout: 5000 })
    else if (op === 'clickAt') await page.mouse.click(a, b)
    else if (op === 'clickN') { const el = page.getByText(a, { exact: false }).first(); for (let i = 0; i < b; i++) await el.click({ timeout: 5000, delay: 10 }) }
    else if (op === 'type') await page.keyboard.type(a)
    else if (op === 'key') await page.keyboard.press(a)
    else if (op === 'scroll') { await page.mouse.move(phone ? 195 : 800, phone ? 500 : 500); await page.mouse.wheel(0, a) }
    else if (op === 'wait') await page.waitForTimeout(a)
    else if (op === 'nav') await page.evaluate((t) => [...document.querySelectorAll('nav button, nav a, button, a')].find((e) => (e.getAttribute('aria-label') || e.textContent || '').trim() === t)?.click(), a)
    else if (op === 'aria') console.log('--- ARIA ---\n' + (await page.locator(a || 'main').first().ariaSnapshot()).slice(0, b || 6000))
    else if (op === 'eval')console.log('--- EVAL ---\n' + JSON.stringify(await page.evaluate(a)))
    else if (op === 'text') console.log('--- TEXT ---\n' + (await page.evaluate(() => document.body.innerText)).slice(0, 2500))
    if (op !== 'shot' && op !== 'text') await page.waitForTimeout(op === 'wait' ? 0 : 900)
  } catch (e) { console.log(`STEP FAILED ${JSON.stringify(s)}: ${String(e.message).split('\n')[0]}`) }
}
console.log('page errors:', JSON.stringify(errors))
await browser.close()
