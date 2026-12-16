// The no-AI fallback question (App generateQuestionsForCard's fallback): it shows the card's meaning line, and the
// WHOLE back, as before, when the back has no line that reads as a meaning (oversight, 2026-12-16).
import { describe, it, expect } from 'vitest'
import { fallbackMeaningText } from './choicePool.js'

describe('fallbackMeaningText', () => {
  it('a back with a meaning line shows only that line', () => {
    const back = 'Pronunciación: /ˈɡa.to/\nTraducción: cat\nEjemplo: El gato duerme.'
    expect(fallbackMeaningText(back, { head: 'gato', label: 'Traducción' })).toBe('cat')
  })
  it('a back with no line that reads as a meaning shows the whole back, unchanged', () => {
    const back = 'Pronunciación: /ˈɡa.to/\nEjemplo: El gato duerme.'
    expect(fallbackMeaningText(back, { head: 'gato', label: 'Traducción' })).toBe(back)
  })
  it('a back that is only the headword, IPA or a tag shows the whole back', () => {
    for (const back of ['gato', '/ˈɡa.to/', 'n.']) expect(fallbackMeaningText(back, { head: 'gato' })).toBe(back)
  })
  it('an empty or missing back gives an empty text, never "undefined"', () => {
    expect(fallbackMeaningText('', { head: 'gato' })).toBe('')
    expect(fallbackMeaningText(undefined, { head: 'gato' })).toBe('')
  })
})
