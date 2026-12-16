// shortRule (bankBuild.mjs): the build hands the card's RECORDED REASON to C22, so shortNeed can allow 4 for a card
// whose decisions another objective's bank asks. Invented card ids.
import { describe, it, expect } from 'vitest'
import { shortRule } from './bankBuild.mjs'

const OVERLAP = 'Its decisions are asked by i1-4-0a1b2c3d.2: every remaining decision is asked there.'
const reasons = { 'i9-1-aaaa0001': OVERLAP, 'i9-1-aaaa0002': 'too short' }

describe('shortRule', () => {
  it('a real build with --allow-short returns the recorded reason, else false', () => {
    const r = shortRule({ allowShort: true, shortReasons: reasons })
    expect(r('i9-1-aaaa0001')).toBe(OVERLAP)
    expect(r('i9-1-aaaa0002')).toBe(false)
    expect(r('i9-1-aaaa0003')).toBe(false)
  })
  it('a preview with --allow-short returns the reason when there is one, else true (the old 6)', () => {
    const r = shortRule({ allowShort: true, shortReasons: reasons, preview: true })
    expect(r('i9-1-aaaa0001')).toBe(OVERLAP)
    expect(r('i9-1-aaaa0003')).toBe(true)
  })
  it('without --allow-short nothing is short, reason or not', () => {
    expect(shortRule({ shortReasons: reasons })('i9-1-aaaa0001')).toBe(false)
    expect(shortRule({ shortReasons: reasons, preview: true })('i9-1-aaaa0001')).toBe(false)
  })
})
