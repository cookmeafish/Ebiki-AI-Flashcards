// THE COURSE SCREENS' SHARED LOOK (docs/plans/2026-12-16-legends-redesign.md, Task 1): one accent per island from the
// tested text tokens, drawn line icons instead of emoji, sentence case (the one uppercase word is the green CTA's own
// class), no hardcoded colors.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { ISLAND_ACCENTS, CAREER_ACCENTS } from './careerProgress'
import { TEXT_TOKENS } from '../../config/contrast'
import { C } from '../../config/tokens'
import { ICON_NAMES } from './icons'

// The files that draw ONLY course screens (CareerMap.jsx and NodeRun.jsx are shared with adventure maps).
const COURSE_FILES = ['CourseHome.jsx', 'IslandScreen.jsx']
const src = (f) => fs.readFileSync(path.resolve(__dirname, f), 'utf8')
// Code only: comments may say anything.
const code = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
const EMOJI = /\p{Extended_Pictographic}/u

describe('course look', () => {
  it('every island accent is a contrast-tested text token with a C entry', () => {
    for (const list of [ISLAND_ACCENTS, ...Object.values(CAREER_ACCENTS)]) {
      for (const name of list) {
        const css = name.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
        expect(TEXT_TOKENS, name).toContain(css)
        expect(C[name], name).toBeTruthy()
      }
      expect(list, 'brand red is kept for "you are here"').not.toContain('brand')
    }
  })
  it('course screens draw icons, never emoji (the test tools excepted: they are marked with ⚡)', () => {
    for (const f of COURSE_FILES) {
      const bad = code(src(f)).split('\n').filter((l) => EMOJI.test(l.replace(/⚡/g, '')))
      expect(bad, f).toEqual([])
    }
  })
  it('sentence case: no uppercase text transform on course screens', () => {
    for (const f of COURSE_FILES) expect(code(src(f)), f).not.toMatch(/textTransform:\s*['"]uppercase/)
  })
  it('no hardcoded colors on course screens (tokens only)', () => {
    for (const f of COURSE_FILES) expect(code(src(f)), f).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(/)
  })
  it('a locked action stays focusable (aria-disabled, never disabled) and names what opens it (Task 4)', () => {
    for (const f of COURSE_FILES) {
      const tags = code(src(f)).match(/<button\b[^>]*aria-disabled[^>]*>/g) || []
      expect(tags.length, f).toBeGreaterThan(0)
      for (const tag of tags) {
        expect(tag, `${f}: the reason travels in the button's name`).toMatch(/aria-label=/)
        expect(tag, `${f}: a disabled button cannot be focused`).not.toMatch(/\sdisabled(=|\s+[a-zA-Z-]+=|\s*\/?>)/)
      }
    }
  })
  it('every icon a course screen names exists', () => {
    for (const f of COURSE_FILES) {
      const names = [...code(src(f)).matchAll(/<Icon name=["']([a-zA-Z]+)["']/g)].map((m) => m[1])
      for (const n of names) expect(ICON_NAMES, `${f}: ${n}`).toContain(n)
    }
  })
})
