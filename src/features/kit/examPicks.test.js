import { describe, it, expect } from 'vitest'
import { EXAM_LETTERS, letterOf, togglePick, pickStatus } from './examPicks.js'
import { choiceIndex, strikeIndex } from '../../utils/keys.js'

const key = (k, extra = {}) => ({ key: k, code: '', ...extra })

describe('letters', () => {
  it('A to G for up to 7 options', () => {
    expect(EXAM_LETTERS).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G'])
    expect(letterOf(0)).toBe('A')
    expect(letterOf(6)).toBe('G')
    expect(letterOf(7)).toBe('')
    expect(letterOf(-1)).toBe('')
  })
})

describe('togglePick: pick one', () => {
  it('a pick replaces the earlier one', () => {
    expect(togglePick([], 2, 1)).toEqual({ value: [2], refused: false })
    expect(togglePick([2], 0, 1)).toEqual({ value: [0], refused: false })
  })
  it('picking the same option again keeps it (picking never clears a single choice)', () => {
    expect(togglePick([2], 2, 1)).toEqual({ value: [2], refused: false })
  })
})

describe('togglePick: select N', () => {
  it('adds up to N, in the order picked', () => {
    let r = togglePick([], 3, 2)
    expect(r).toEqual({ value: [3], refused: false })
    r = togglePick(r.value, 1, 2)
    expect(r).toEqual({ value: [3, 1], refused: false })
  })
  it('picking a chosen option clears it', () => {
    expect(togglePick([3, 1], 3, 2)).toEqual({ value: [1], refused: false })
  })
  it('a pick past N is refused and never replaces an earlier pick', () => {
    expect(togglePick([3, 1], 0, 2)).toEqual({ value: [3, 1], refused: true })
  })
  it('never mutates the value it was given', () => {
    const v = [3]
    togglePick(v, 1, 2)
    expect(v).toEqual([3])
  })
  it('an index outside the options is ignored', () => {
    expect(togglePick([1], -1, 2)).toEqual({ value: [1], refused: false })
    expect(togglePick([1], 1.5, 2)).toEqual({ value: [1], refused: false })
  })
})

describe('pickStatus', () => {
  it('ready only with exactly N chosen, and says how many more', () => {
    expect(pickStatus([], 2)).toEqual({ count: 0, need: 2, more: 2, ready: false })
    expect(pickStatus([4], 2)).toEqual({ count: 1, need: 2, more: 1, ready: false })
    expect(pickStatus([4, 0], 2)).toEqual({ count: 2, need: 2, more: 0, ready: true })
    expect(pickStatus([4], 1)).toEqual({ count: 1, need: 1, more: 0, ready: true })
  })
  it('a missing value or need reads as nothing chosen, pick one', () => {
    expect(pickStatus(undefined, undefined)).toEqual({ count: 0, need: 1, more: 1, ready: false })
  })
})

describe('choiceIndex with letters', () => {
  it('reads A to G by key, either case, within the option count', () => {
    expect(choiceIndex(key('a'), 4, { letters: true })).toBe(0)
    expect(choiceIndex(key('D'), 4, { letters: true })).toBe(3)
    expect(choiceIndex(key('e'), 4, { letters: true })).toBe(-1)
    expect(choiceIndex(key('g'), 7, { letters: true })).toBe(6)
    expect(choiceIndex(key('h'), 7, { letters: true })).toBe(-1)
  })
  it('digits still work with letters on', () => {
    expect(choiceIndex(key('2'), 4, { letters: true })).toBe(1)
  })
  it('letters only when asked for', () => {
    expect(choiceIndex(key('a'), 4)).toBe(-1)
  })
  it('-1 while Shift is held (Shift + digit strikes an option out)', () => {
    expect(choiceIndex(key('!', { code: 'Digit1', shiftKey: true }), 4, { letters: true })).toBe(-1)
    expect(choiceIndex(key('A', { shiftKey: true }), 4, { letters: true })).toBe(-1)
  })
  it('the old behaviour without options is unchanged', () => {
    expect(choiceIndex(key('&', { code: 'Digit1' }), 4)).toBe(0)
    expect(choiceIndex(key('1', { ctrlKey: true }), 4)).toBe(-1)
  })
})

describe('strikeIndex', () => {
  it('Shift + digit by physical key', () => {
    expect(strikeIndex(key('!', { code: 'Digit1', shiftKey: true }), 4)).toBe(0)
    expect(strikeIndex(key('#', { code: 'Digit3', shiftKey: true }), 4)).toBe(2)
    expect(strikeIndex(key('%', { code: 'Digit5', shiftKey: true }), 4)).toBe(-1)
  })
  it('nothing without Shift, or with Ctrl/Cmd/Alt, auto-repeat or IME', () => {
    expect(strikeIndex(key('1', { code: 'Digit1' }), 4)).toBe(-1)
    expect(strikeIndex(key('!', { code: 'Digit1', shiftKey: true, ctrlKey: true }), 4)).toBe(-1)
    expect(strikeIndex(key('!', { code: 'Digit1', shiftKey: true, repeat: true }), 4)).toBe(-1)
    expect(strikeIndex(key('!', { code: 'Digit1', shiftKey: true, isComposing: true }), 4)).toBe(-1)
    expect(strikeIndex(null, 4)).toBe(-1)
  })
})
