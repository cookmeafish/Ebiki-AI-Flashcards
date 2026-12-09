// node dev/onboarding/check-footer.mjs  (agent server on 3001; EBIKI_URL overrides)
// The onboarding footer (Back / step / Next) must reach the card's bottom edge while a step scrolls: with a sticky
// bottom of 0 it stopped at the content edge and the step's text showed through a strip below it on phones.
// Playwright's bundled Chromium only, muted. Every write is stubbed and keys are served empty (nothing saved, no secret).
import os from 'os'; import path from 'path'; import { pathToFileURL } from 'url'
const { chromium } = await import(pathToFileURL(path.join(process.env.EBIKI_DRIVE_DEPS || path.join(os.homedir(), '.ebiki-drive'), 'node_modules', 'playwright-core', 'index.mjs')).href)
const URL = process.env.EBIKI_URL || 'http://localhost:3001/'
const b = await chromium.launch({ args: ['--mute-audio'] }); let fail = 0
for (const [w, h, zoom] of [[390, 844, null], [390, 844, '2'], [1440, 900, null], [360, 640, '1']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } })
  await ctx.addInitScript((z) => { if (z) localStorage.setItem('ebiki-ui-zoom', z); if (window.speechSynthesis) window.speechSynthesis.speak = () => {} }, zoom)
  await ctx.route('**/api/**', async (r) => {
    const q = r.request()
    if (q.method() !== 'GET') return r.fulfill({ status: 200, body: '{}' })
    if (/\/api\/keys/.test(q.url())) return r.fulfill({ status: 200, body: '{}' })
    if (/\/api\/config(\?|$)/.test(q.url())) { const res = await r.fetch(); const j = await res.json(); j.onboarded = false; return r.fulfill({ response: res, body: JSON.stringify(j) }) }
    return r.continue()
  })
  const p = await ctx.newPage(); await p.goto(URL); await p.waitForTimeout(4000)
  for (let i = 0; i < 6; i++) {
    if (await p.getByRole('button', { name: /^Anthropic/i }).count()) break
    await p.getByRole('button', { name: /^(next|continue|get started|let's go|start)/i }).first().click(); await p.waitForTimeout(600)
  }
  await p.getByRole('button', { name: /^xAI/i }).first().click(); await p.waitForTimeout(400)
  const g = await p.evaluate(() => {
    const d = document.querySelector('[role=dialog] > div')
    const f = [...d.querySelectorAll('div')].find((e) => getComputedStyle(e).position === 'sticky')
    const a = d.getBoundingClientRect(), c = f.getBoundingClientRect()
    return { scroll: d.scrollHeight > d.clientHeight, gap: Math.round(a.bottom - c.bottom), border: parseFloat(getComputedStyle(d).borderBottomWidth) }
  })
  const ok = !g.scroll || g.gap <= g.border + 1
  if (!ok) fail++
  console.log(`${w}x${h} zoom ${zoom || 'default'}: scrolls ${g.scroll}, gap below footer ${g.gap}px -> ${ok ? 'PASS' : 'FAIL'}`)
  await ctx.close()
}
await b.close(); process.exit(fail ? 1 : 0)
