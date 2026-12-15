// THE DECK STYLE SCANS AND PATHS (runbook docs/deck-styles-guide.md): one resolver, every question prompt framed,
// every creation path listed and resolving to a valid style.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  DECK_CREATION_PATHS, TEACH_STYLES, deckTeachStyle, deckStyleInfo, creationStylePatch, studioStylePatch,
  needsStylePick, buildStylePickPrompt, parseStylePick, descriptionChangePatch,
} from './teachStyle.js'
import { seedRecord, newDeckRecord, deckTypePatch } from './deckRecords.js'
import { CAREERS, courseStyle } from '../features/legends/career.js'

const SRC = path.resolve(__dirname, '..')
const files = []
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.(jsx?|mjs)$/.test(e.name) && !/\.test\./.test(e.name)) files.push(p)
  }
}
walk(SRC)
const read = (p) => fs.readFileSync(p, 'utf8')
const rel = (p) => path.relative(SRC, p).replace(/\\/g, '/')

describe('scans', () => {
  it('a record\'s style field is read only in utils/teachStyle.js', () => {
    const bad = files.filter((p) => rel(p) !== 'utils/teachStyle.js' && /\.teachStyle\b/.test(read(p))).map(rel)
    expect(bad).toEqual([])
  })
  it('every file that writes a goal line writes the style line too', () => {
    const bad = files.filter((p) => rel(p) !== 'utils/questionGoal.js' && /\bgoalLine\(/.test(read(p)) && !/\bstyleLine\(/.test(read(p)) && !/\btierInstruction\([^]{0,400}?\bstyle:/.test(read(p))).map(rel)
    expect(bad).toEqual([])
  })
  it('every question review prompt is told the deck style', () => {
    for (const p of files) {
      const s = read(p)
      let i = -1
      while ((i = s.indexOf('buildQuestionReviewPrompt(', i + 1)) !== -1) {
        if (/export function buildQuestionReviewPrompt\($/.test(s.slice(Math.max(0, i - 16), i + 26))) continue
        const call = s.slice(i, i + 900)
        expect(call, `${rel(p)} calls buildQuestionReviewPrompt without style`).toMatch(/\bstyle:/)
      }
    }
  })
  it('every mintModeId( call site is a listed deck creation path', () => {
    const found = []
    for (const p of files) {
      if (rel(p) === 'utils/teachStyle.js') continue
      const lines = read(p).split('\n')
      lines.forEach((l, n) => {
        if (!/\bmintModeId\(/.test(l) || /function mintModeId|const mintModeId|import /.test(l)) return
        let owner = null
        for (let k = n; k >= 0 && !owner; k--) {
          const m = lines[k].match(/^ {2}const (\w+) = (?:async )?\(/)
          if (m) owner = m[1]
        }
        found.push(`${rel(p)}:${owner}`)
      })
    }
    expect(found.length).toBeGreaterThan(0)
    for (const f of found) expect(Object.keys(DECK_CREATION_PATHS), `unlisted deck creation path ${f}`).toContain(f.split(':')[1])
  })
})

describe('creation paths resolve to a valid style', () => {
  const general = { type: 'general', fields: {}, studyRules: {} }
  it('createMode: the reply\'s pick is stored; a language reply stores none; junk falls to the guess', () => {
    const r1 = { ...general, description: 'whatever', ...creationStylePatch({ reply: { teachStyle: 'worked' } }) }
    expect(deckStyleInfo(r1)).toEqual({ id: 'worked', source: 'ai', custom: null })
    expect(creationStylePatch({ isLanguage: true, reply: { teachStyle: 'worked' } })).toEqual({})
    const r2 = { ...general, description: 'Fractions and decimals at school, mathematics', ...creationStylePatch({ reply: { teachStyle: 'banana' } }) }
    expect(deckTeachStyle(r2)).toBe('worked')
  })
  it('createCourseMode: every course declares a valid style, stored as the course\'s', () => {
    for (const c of CAREERS) {
      const id = courseStyle(c).id
      expect(TEACH_STYLES).toContain(id)
      const rec = { ...general, ...creationStylePatch({ style: c.style, source: 'course' }) }
      expect(deckStyleInfo(rec)).toEqual({ id, source: 'course', custom: null })
    }
    expect(courseStyle(CAREERS.find((c) => c.id === 'security-plus-sy0-701')).id).toBe('scenario')
  })
  it('buildModeFromSpec (Studio): a create takes the spec; an edit keeps the pick unless the spec names another', () => {
    expect(studioStylePatch({ teachStyle: 'identify' }, null, false)).toEqual({ teachStyle: 'identify', teachStyleSource: 'ai' })
    const existing = { ...general, ...creationStylePatch({ style: 'exact', source: 'user' }) }
    expect(studioStylePatch({ teachStyle: 'exact' }, existing, false)).toEqual({})
    expect(studioStylePatch({}, existing, false)).toEqual({})
    expect(studioStylePatch({ teachStyle: 'worked' }, existing, true)).toEqual({})
  })
  it('selectDeck: a new subdeck inherits its parent\'s stored pick; a fresh deck resolves without one', () => {
    const parent = { id: 1, name: 'P', ankiDeck: 'Chemistry', ...general, ...creationStylePatch({ style: 'worked', source: 'user' }) }
    const child = seedRecord([parent], 'Chemistry::Acids', { id: 2, defaults: general })
    expect(deckStyleInfo(child)).toEqual({ id: 'worked', source: 'user', custom: null })
    const fresh = newDeckRecord([], 'Weekend things', { id: 3, defaults: general })
    expect(TEACH_STYLES).toContain(deckTeachStyle(fresh))
    // A typed purpose for the subdeck: Ebi's pick for the parent is dropped (picked again), the learner's stays.
    const aiParent = { ...parent, ...creationStylePatch({ style: 'identify', source: 'ai' }) }
    const typed = newDeckRecord([aiParent], 'Chemistry::Balancing', { id: 4, defaults: general, description: 'Balancing equations step by step' })
    expect(needsStylePick(typed)).toBe(true)
    const kept = newDeckRecord([parent], 'Chemistry::Bases', { id: 5, defaults: general, description: 'Bases and their reactions' })
    expect(deckStyleInfo(kept).source).toBe('user')
  })
  it('Studio: echoing the shown (guessed) style is no change; only a different style is written', () => {
    const guessed = { ...general, description: 'Calculus 2 integration techniques' }
    expect(deckTeachStyle(guessed)).toBe('worked')
    expect(studioStylePatch({ teachStyle: 'worked' }, guessed, false)).toEqual({})
    expect(studioStylePatch({ teachStyle: 'scenario' }, guessed, false)).toEqual({ teachStyle: 'scenario', teachStyleSource: 'ai' })
  })
  it('the one-time pick: only for an unpicked subject deck with a 4+ word description', () => {
    expect(needsStylePick({ ...general, description: 'Knot tying for sailing club' })).toBe(true)
    expect(needsStylePick({ ...general, description: 'knots' })).toBe(false)
    expect(needsStylePick({ type: 'language', description: 'Words for my trip to the coast' })).toBe(false)
    expect(needsStylePick({ ...general, description: 'Knot tying for sailing club', ...creationStylePatch({ style: 'scenario' }) })).toBe(false)
    expect(buildStylePickPrompt({ name: 'Knots', description: 'Knot tying for sailing club' })).toMatch(/"scenario"/)
    expect(parseStylePick({ teachStyle: 'Scenario' })).toEqual({ teachStyle: 'scenario', teachStyleSource: 'ai' })
    expect(parseStylePick({ teachStyle: 'language' })).toBeNull()
    expect(parseStylePick('scenario')).toBeNull()
  })
  it('a changed description re-picks only Ebi\'s picks', () => {
    const ai = { ...general, description: 'old words here now', ...creationStylePatch({ style: 'scenario' }) }
    const next = { ...ai, description: 'new words for the deck', ...descriptionChangePatch(ai) }
    expect(needsStylePick(next)).toBe(true)
    const mine = { ...general, ...creationStylePatch({ style: 'scenario', source: 'user' }) }
    expect(descriptionChangePatch(mine)).toBeNull()
  })
  it('a language switch reads language, and switching back brings the stored pick back', () => {
    const lang = { fields: {}, frontTemplate: 'L', backTemplate: 'L', tagRules: 'L', studyRules: { questionPrompt: 'L' } }
    const gen = { fields: {}, frontTemplate: 'G', backTemplate: 'G', tagRules: 'G', studyRules: { questionPrompt: 'G' } }
    const rec = { ...gen, type: 'general', ...creationStylePatch({ style: 'identify', source: 'user' }) }
    const asLang = { ...rec, ...deckTypePatch(rec, 'language', { language: lang, general: gen }) }
    expect(deckTeachStyle(asLang)).toBe('language')
    const back = { ...asLang, ...deckTypePatch(asLang, 'general', { language: lang, general: gen }) }
    expect(deckTeachStyle(back)).toBe('identify')
  })
})
