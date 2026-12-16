import { describe, it, expect } from 'vitest'
import { pastWrongAnswers, registerPastWrongSource, warmPastWrong, pastWrongFor, lastMiss, fixOldDue, fixOldQuestion, FIX_OLD } from './pastWrong.js'

describe('fix your old answer', () => {
  const now = 100 * 24 * 60 * 60 * 1000
  const list = [
    { front: 'la ventana', question: 'Old question ___', answer: 'la puerta', expected: 'la ventana / ventana', at: now - 5 },
    { front: 'la ventana', question: 'Newer question ___', answer: '(skipped)', expected: 'la ventana', at: now - 1 },
    { front: 'el techo', question: 'Q ___', answer: 'el techo', expected: 'el techo', at: now - 1 },
    { front: 'el suelo', question: 'Q ___', answer: 'el piso', expected: 'el suelo', at: now - 200 * 24 * 60 * 60 * 1000 },
  ]
  it('the newest real miss: its question, what was written, the accepted answers', () => {
    expect(lastMiss(list, 'la ventana', { now })).toEqual({ question: 'Old question ___', answer: 'la puerta', accepted: ['la ventana', 'ventana'] })
  })
  it('never a give-up, an answer that was right after all, or a miss older than the limit', () => {
    expect(lastMiss(list, 'el techo', { now })).toBe(null)
    expect(lastMiss([{ front: 'x', question: 'Q', answer: 'ventána', expected: 'ventana', at: now }], 'x', { now })).toBe(null)
    expect(lastMiss([{ front: 'x', question: 'Q', answer: 'ventanas', expected: 'ventana', at: now }], 'x', { now })).toBe(null)
    // a teaching question that shows its answer, an undated row, one worked off in the gym, a sentence answer
    expect(lastMiss([{ front: 'x', question: '"ventana" means window. What is window?', answer: 'puerta', expected: 'ventana', at: now }], 'x', { now })).toBe(null)
    expect(lastMiss([{ front: 'x', question: 'Q ___', answer: 'puerta', expected: 'ventana' }], 'x', { now })).toBe(null)
    expect(lastMiss([{ front: 'x', question: 'Q ___', answer: 'puerta', expected: 'ventana', at: now, cleared: 1 }], 'x', { now })).toBe(null)
    expect(lastMiss([{ front: 'x', question: 'Why?', answer: 'no idea really', expected: 'because the light passes through the glass pane', at: now }], 'x', { now })).toBe(null)
    expect(lastMiss(list, 'el suelo', { now })).toBe(null)
    expect(lastMiss(list, 'la mesa', { now })).toBe(null)
  })
  it('due on about one day in three, stable within a day', () => {
    let due = 0
    for (let d = 0; d < 300; d++) { const k = `2026-01-${d}`; if (fixOldDue(42, k)) due++; expect(fixOldDue(42, k)).toBe(fixOldDue(42, k)) }
    expect(due).toBeGreaterThan(300 / FIX_OLD.every / 2)
    expect(due).toBeLessThan(300 / FIX_OLD.every * 1.5)
  })
  it('the question shows what was written and asks the same thing again', () => {
    const t = (k, v) => `${k}:${v.a}|${v.q}`
    const q = fixOldQuestion({ question: 'Q ___', answer: 'la puerta', accepted: ['la ventana'] }, { t, tier: 4 })
    expect(q).toMatchObject({ type: 'recall', tier: 4, fixOld: true, question: 'qx_fixOld:la puerta|Q ___', acceptedAnswers: ['la ventana'] })
    expect(fixOldQuestion(null, { t })).toBe(null)
  })
})

// Invented cards and answers.
const rows = [
  { front: 'la ventana', answer: 'la puerta', at: 10 },
  { front: 'La  Ventana', answer: 'el vidrio', at: 30 },
  { front: 'la ventana', answer: 'La Puerta', at: 20 },
  { front: 'la ventana', answer: '(skipped)', at: 40 },
  { front: 'la ventana', answer: "I don't know", at: 41 },
  { front: 'la ventana', answer: '', at: 42 },
  { front: 'el techo', answer: 'el suelo', at: 50 },
]

describe('past wrong answers', () => {
  it('distinct answers for the card, newest first, give-ups and blanks left out', () => {
    expect(pastWrongAnswers(rows, 'la ventana')).toEqual(['el vidrio', 'La Puerta'])
    expect(pastWrongAnswers(rows, 'el techo')).toEqual(['el suelo'])
    expect(pastWrongAnswers(rows, 'la mesa')).toEqual([])
    expect(pastWrongAnswers(null, 'la ventana')).toEqual([])
    expect(pastWrongAnswers(rows, '')).toEqual([])
  })
  it('a long essay is no option', () => {
    expect(pastWrongAnswers([{ front: 'x', answer: 'word '.repeat(40) }], 'x')).toEqual([])
  })
  it('read per mode after a warm; a failing source never empties the others', async () => {
    registerPastWrongSource('ok', async (modeId) => (modeId === 7 ? rows : []))
    registerPastWrongSource('broken', async () => { throw new Error('down') })
    await warmPastWrong(7)
    expect(pastWrongFor(7, 'el techo')).toEqual(['el suelo'])
    expect(pastWrongFor(8, 'el techo')).toEqual([])
  })
})
