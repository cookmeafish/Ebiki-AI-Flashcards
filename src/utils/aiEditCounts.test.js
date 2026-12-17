import { describe, it, expect } from 'vitest'
import { addAiEdit, aiEditSummary, TRIGGER_MIN } from './aiEditCounts'

describe('AI edit counts (counts only, per path)', () => {
  it('adds an outcome per path', () => {
    let c = {}
    c = addAiEdit(c, 'bulk', 'applied')
    c = addAiEdit(c, 'bulk', 'formatting')
    c = addAiEdit(c, 'leech', 'applied')
    expect(c).toEqual({ bulk: { applied: 1, formatting: 1 }, leech: { applied: 1 } })
  })
  it('never stores anything but path, outcome and a number', () => {
    const c = addAiEdit({}, 'chat', 'markup')
    expect(JSON.stringify(c)).toBe('{"chat":{"markup":1}}')
  })
  it('ignores an unknown path and survives a damaged store', () => {
    expect(addAiEdit({}, 'other', 'applied')).toEqual({})
    expect(addAiEdit('junk', 'bulk', 'applied')).toEqual({ bulk: { applied: 1 } })
  })
  it('the Option B trigger: more than 20% refused over at least 50', () => {
    const make = (applied, refused) => ({ bulk: { applied, formatting: refused } })
    expect(aiEditSummary(make(39, 10), 'bulk').trigger).toBe(false) // 49 suggestions: too few
    expect(aiEditSummary(make(40, 10), 'bulk').trigger).toBe(false) // exactly 20%
    expect(aiEditSummary(make(39, 11), 'bulk')).toEqual({ total: TRIGGER_MIN, refused: 11, share: 0.22, trigger: true })
  })
})
