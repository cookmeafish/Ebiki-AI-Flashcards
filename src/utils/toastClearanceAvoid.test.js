import { describe, it, expect } from 'vitest'
import { toastClearance, TOAST_BASE } from './toastClearance'

const rect = (top, height, width = 300) => ({ top, bottom: top + height, height, width })

describe('toastClearance avoid', () => {
  it('lifts above a main button in the lower half', () => {
    expect(toastClearance([], 800, 1, { avoid: [rect(700, 50)] })).toBe(108)
  })
  it('ignores a main button in the upper half', () => {
    expect(toastClearance([], 800, 1, { avoid: [rect(300, 50)] })).toBe(TOAST_BASE)
  })
  it('honours avoidFrom', () => {
    expect(toastClearance([], 800, 1, { avoid: [rect(300, 50)], avoidFrom: 0.25 })).toBe(508 > 480 ? 480 : 508)
  })
  it('ignores hidden or off-screen avoid rects', () => {
    expect(toastClearance([], 800, 1, { avoid: [rect(700, 0), rect(900, 40), rect(700, 40, 0)] })).toBe(TOAST_BASE)
  })
  it('uses zoom like composers', () => {
    expect(toastClearance([], 800, 2, { avoid: [rect(680, 60)] })).toBe(68)
  })
  it('takes the highest of composers and avoid rects', () => {
    expect(toastClearance([rect(760, 40)], 800, 1, { avoid: [rect(650, 40)] })).toBe(158)
  })
})
