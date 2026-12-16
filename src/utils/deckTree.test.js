import { describe, it, expect } from 'vitest'
import { deckTreeLabel } from './deckTree'

describe('deckTreeLabel', () => {
  it('a top-level deck is itself, not indented', () => {
    expect(deckTreeLabel('Geology')).toEqual({ short: 'Geology', depth: 0, full: 'Geology' })
  })
  it('a sub-deck shows its last part, one level per "::"', () => {
    expect(deckTreeLabel('Geology::2 Rocks')).toEqual({ short: '2 Rocks', depth: 1, full: 'Geology::2 Rocks' })
    expect(deckTreeLabel('A::B::C')).toMatchObject({ short: 'C', depth: 2 })
  })
  it('trims spaces around the parts', () => {
    expect(deckTreeLabel('Music :: Scales').short).toBe('Scales')
  })
  it('an odd name (empty part, nothing) stays whole', () => {
    expect(deckTreeLabel('A::')).toEqual({ short: 'A::', depth: 0, full: 'A::' })
    expect(deckTreeLabel('::B').depth).toBe(0)
    expect(deckTreeLabel(null)).toEqual({ short: '', depth: 0, full: '' })
  })
})
