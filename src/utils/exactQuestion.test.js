import { describe, it, expect } from 'vitest'
import { exactQuestion, exactText, shownWords } from './exactQuestion.js'
import '../i18n/testSetup.js'
import { makeT } from '../i18n/index.js'

const t = makeT('en')
// An invented poem line (never a real text).
const card = { front: 'The Harbor Song, line 2', back: 'and lamps are lit along the quiet quay' }
const DASH = /[–—]/

describe('word-for-word questions from the fields', () => {
  it('less of the line is shown as the tier climbs', () => {
    const shown = [0, 1, 2, 3, 4, 5].map((tier) => shownWords(8, tier))
    expect(shown[0]).toBeGreaterThan(shown[2])
    expect(shown[2]).toBeGreaterThan(shown[4])
    expect(shown[4]).toBe(0)
  })
  it('tier 0 shows the start and accepts the missing words OR the whole line', () => {
    const q = exactQuestion({ ...card, tier: 0, t })
    expect(q.question).toMatch(/and lamps are lit along/)
    expect(q.question).not.toMatch(/quiet quay/)
    expect(q.acceptedAnswers).toEqual(['and lamps are lit along the quiet quay', 'the quiet quay'])
    expect(q.type).toBe('recall')
  })
  it('tier 2 shows only the first words; tier 4 only the reference', () => {
    const q2 = exactQuestion({ ...card, tier: 2, t })
    expect(q2.question).toMatch(/"and lamps ___"/)
    expect(q2.acceptedAnswers).toContain('are lit along the quiet quay')
    const q4 = exactQuestion({ ...card, tier: 4, t })
    expect(q4.question).toMatch(/The Harbor Song, line 2/)
    expect(q4.question).not.toMatch(/lamps/)
    expect(q4.acceptedAnswers).toEqual(['and lamps are lit along the quiet quay'])
  })
  it('the hint is the NEXT word not shown, never a word on screen or a letter', () => {
    const q2 = exactQuestion({ ...card, tier: 2, t })
    expect(q2.hint1).toBe('are')
    expect(q2.hint2).toBe('are lit')
    const q4 = exactQuestion({ ...card, tier: 4, t })
    expect(q4.hint1).toBe('and')
  })
  it('a two-word line: tier 0 shows its first word, later tiers ask all of it; markup, sound tags and punctuation never count', () => {
    const q = exactQuestion({ front: 'Motto', back: 'Ever <b>onward</b>. [sound:x.mp3]', tier: 0, t })
    expect(q.acceptedAnswers).toEqual(['ever onward', 'onward'])
    expect(q.question).toMatch(/"Ever ___"/)
    const q3 = exactQuestion({ front: 'Motto', back: 'Ever onward.', tier: 3, t })
    expect(q3.acceptedAnswers).toEqual(['ever onward'])
    expect(q3.question).not.toMatch(/ever/i)
    expect(exactText('one<br>two – three')).toBe('one two, three')
  })
  it('refuses what it cannot ask: no reference, no text, a cloze, a very long passage, no t', () => {
    expect(exactQuestion({ front: '', back: 'x y z', tier: 0, t })).toBeNull()
    expect(exactQuestion({ front: 'Ref', back: '', tier: 0, t })).toBeNull()
    expect(exactQuestion({ front: 'Ref', back: '{{c1::word}} more', tier: 0, t })).toBeNull()
    expect(exactQuestion({ front: 'Ref', back: Array(80).fill('word').join(' '), tier: 0, t })).toBeNull()
    expect(exactQuestion({ ...card, tier: 0 })).toBeNull()
  })
  it('every tier is dash-free and in every locale', () => {
    for (const code of ['en', 'es', 'zh', 'ja']) for (let tier = 0; tier <= 5; tier++) {
      const q = exactQuestion({ ...card, tier, t: makeT(code) })
      expect(q.question).not.toMatch(DASH)
      expect(q.question).not.toMatch(/qx_|qfb_/)
    }
  })
})
