import { describe, it, expect } from 'vitest'
import { choiceOneColumn } from './choiceLayout.js'

describe('option tiles never break a word', () => {
  it('a phone puts 8-letter forms in one column (two columns broke them mid-word)', () => {
    expect(choiceOneColumn(['leyó', 'leía', 'leer', 'leyeron'], { phone: true })).toBe(true)
    expect(choiceOneColumn(['dormía', 'dormí', 'dormir', 'durmió'], { phone: true })).toBe(true)
  })
  it('a phone keeps two columns for short options', () => {
    expect(choiceOneColumn(['sol', 'mar', 'pan', 'luz'], { phone: true })).toBe(false)
    expect(choiceOneColumn(['22', '23', '25', '443'], { phone: true })).toBe(false)
  })
  it('a desktop keeps two columns for words, one for sentences', () => {
    expect(choiceOneColumn(['dormía', 'dormí', 'dormir', 'durmió'])).toBe(false)
    expect(choiceOneColumn(['x'.repeat(43), 'y'])).toBe(true)
  })
})
