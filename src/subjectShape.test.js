// The feature subject App hands every feature (ctx.subject) must carry isLanguage as CODE, never inside a comment:
// a trailing // comment once swallowed it on the same line, and every language deck read as a general subject.
import { test, expect } from 'vitest'
import fs from 'fs'

test('App.jsx subject: isLanguage is a real property, not commented out', () => {
  const src = fs.readFileSync(new URL('./App.jsx', import.meta.url), 'utf8')
  const lines = src.split('\n').filter((l) => l.includes("isLanguage: activeMode.type === 'language'"))
  expect(lines.length).toBeGreaterThan(0)
  for (const l of lines) expect(l.slice(0, l.indexOf('isLanguage:')).includes('//')).toBe(false)
})
