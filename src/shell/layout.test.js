import { describe, it, expect } from 'vitest'
import { SHELL, isPhoneWidth, barSlots, BAR_SLOTS, moreEscCloses, morePick } from './layout'

describe('shell breakpoints', () => {
  it('a phone-width window gets the bottom bar, a tablet keeps the side column', () => {
    expect(isPhoneWidth(390)).toBe(true)          // a phone at zoom 1
    expect(isPhoneWidth(390 / 1.35)).toBe(true)   // a phone at the default zoom
    expect(isPhoneWidth(820 / 1.35)).toBe(false)  // a tablet at the default zoom: icon column
    expect(isPhoneWidth(SHELL.phoneBelow)).toBe(false)
  })
  it('the bar breakpoint sits below the icon-only one and the rail one', () => {
    expect(SHELL.phoneBelow).toBeLessThan(SHELL.collapseBelow)
    expect(SHELL.collapseBelow).toBeLessThan(SHELL.railHideBelow)
  })
})

describe('phone bottom bar slots', () => {
  const ids = (xs) => xs.map((x) => x.id)
  const items = 'study legends practice chat deck discover picture stats assets'.split(' ').map((id) => ({ id }))
  it('shows every screen when they fit, with no More slot', () => {
    const r = barSlots(items.slice(0, 5), 'chat')
    expect(ids(r.shown)).toEqual(['study', 'legends', 'practice', 'chat', 'deck'])
    expect(r.more).toEqual([])
    expect(r.moreActive).toBe(false)
  })
  it('keeps the first four and puts the rest behind More (never more than BAR_SLOTS slots)', () => {
    const r = barSlots(items, 'study')
    expect(r.shown.length + 1).toBe(BAR_SLOTS)
    expect(ids(r.shown)).toEqual(['study', 'legends', 'practice', 'chat'])
    expect(ids(r.more)).toEqual(['deck', 'discover', 'picture', 'stats', 'assets'])
    expect(r.moreActive).toBe(false)
  })
  it('marks More current when the current screen is one of the hidden ones', () => {
    expect(barSlots(items, 'stats').moreActive).toBe(true)
    expect(barSlots(items, 'assets').moreActive).toBe(true)
  })
  it('More sheet: Esc closes it unless already handled or an app dialog / top overlay is up', () => {
    expect(moreEscCloses({ key: 'Escape' })).toBe(true)
    expect(moreEscCloses({ key: 'Escape', defaultPrevented: true })).toBe(false)
    expect(moreEscCloses({ key: 'Escape', dialogUp: true })).toBe(false)
    expect(moreEscCloses({ key: 'Enter' })).toBe(false)
  })
  it('More sheet: a pick never drops focus (screen gets it, else back on More)', () => {
    expect(morePick({ id: 'stats' }, 'study')).toEqual({ action: 'open', focus: 'screen' })
    expect(morePick({ id: 'stats' }, 'stats')).toEqual({ action: 'none', focus: 'more' })
    expect(morePick({ id: '__settings', onPick: () => {} }, 'study')).toEqual({ action: 'run', focus: 'more' })
    expect(morePick(null, 'study')).toEqual({ action: 'none', focus: 'more' })
  })
  it('survives odd input', () => {
    expect(barSlots(null, 'x')).toEqual({ shown: [], more: [], moreActive: false })
    expect(barSlots(items, 'x', 1).shown.length).toBe(1) // at least one slot plus More
  })
})
