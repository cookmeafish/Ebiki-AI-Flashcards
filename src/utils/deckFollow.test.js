import { describe, it, expect } from 'vitest'
import { planFollow, shapeRecords } from './deckFollow'

const rec = (id, deck, extra = {}) => ({ id, name: `Record ${id}`, ankiDeck: deck, ...extra })
const A = rec(11, 'Reef Fish'), B = rec(22, 'Moon Phases'), C = rec(33, 'Knots')

describe('planFollow', () => {
  it('follows a deck switch made in another window', () => {
    expect(planFollow({ modes: [A, B], activeId: 11 }, { modes: [A, B], activeId: 22 })).toEqual({ list: null, switchTo: 22, held: null })
  })
  it('does nothing when nothing changed (no re-render, no write)', () => {
    expect(planFollow({ modes: [A, B], activeId: 11 }, { modes: [{ ankiDeck: 'Reef Fish', name: 'Record 11', id: 11 }, B], activeId: 11 })).toEqual({ list: null, switchTo: null, held: null })
  })
  it('adopts a record made in another window (a new deck picked there)', () => {
    const p = planFollow({ modes: [A], activeId: 11 }, { modes: [A, C], activeId: 33 })
    expect(p.list.map((m) => m.id)).toEqual([11, 33])
    expect(p.switchTo).toBe(33)
  })
  it('adopts a deck relinked in another window without switching', () => {
    const p = planFollow({ modes: [A, B], activeId: 11 }, { modes: [{ ...A, ankiDeck: 'Reef Fish 2' }, B], activeId: 11 })
    expect(p.list[0].ankiDeck).toBe('Reef Fish 2')
    expect(p.switchTo).toBeNull()
  })
  it('holds the switch during a live study session and says which deck is waiting', () => {
    expect(planFollow({ modes: [A, B], activeId: 11 }, { modes: [A, B], activeId: 22 }, { liveSession: true })).toEqual({ list: null, switchTo: null, held: 22 })
  })
  it('a failed or empty read is never "every deck is gone"', () => {
    for (const bad of [null, undefined, {}, { modes: [] }, { modes: 'x' }, { modes: [{ id: 'no' }] }]) {
      expect(planFollow({ modes: [A, B], activeId: 11 }, bad)).toEqual({ list: null, switchTo: null, held: null })
    }
  })
  it('a saved choice naming no record keeps this window on its own deck', () => {
    expect(planFollow({ modes: [A, B], activeId: 11 }, { modes: [A, B], activeId: 99 }).switchTo).toBeNull()
  })
  it('this window\'s record deleted elsewhere: follows the saved choice, even mid-session', () => {
    const p = planFollow({ modes: [A, B], activeId: 11 }, { modes: [B, C], activeId: 99 }, { liveSession: true })
    expect(p.switchTo).toBe(22)
    expect(p.held).toBeNull()
  })
  it('string ids from an older build compare as the same record', () => {
    expect(planFollow({ modes: [A, B], activeId: 11 }, { modes: [{ ...A, id: '11' }, { ...B, id: '22' }], activeId: '11' })).toEqual({ list: null, switchTo: null, held: null })
  })
})

describe('shapeRecords', () => {
  it('keeps numeric ids and drops broken entries', () => {
    expect(shapeRecords([{ id: '5', name: 'x' }, null, 3, { id: 'a' }]).map((m) => m.id)).toEqual([5])
    expect(shapeRecords('nope')).toEqual([])
  })
  it('a repeated id keeps its first record (merged shared folders)', () => {
    const out = shapeRecords([{ id: 5, ankiDeck: 'First' }, { id: '5', ankiDeck: 'Second' }, { id: 6 }])
    expect(out.map((m) => [m.id, m.ankiDeck])).toEqual([[5, 'First'], [6, undefined]])
  })
})
