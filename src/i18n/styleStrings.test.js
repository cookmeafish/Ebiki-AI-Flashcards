import { describe, it, expect } from 'vitest'
import en from './locales/en.js'
import es from './locales/es.js'
import zh from './locales/zh.js'
import ja from './locales/ja.js'

const KEYS = Object.keys(en).filter((k) => k.startsWith('ts_') || k.startsWith('hr_style') || k === 'aiJob_deck_style' || k === 'aiJobHint_deck_style')
const holes = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',')

describe('deck style strings', () => {
  it('the English list is complete', () => expect(KEYS.length).toBe(38))
  for (const [code, loc] of [['es', es], ['zh', zh], ['ja', ja]]) {
    it(`${code} has every key, translated, with the same placeholders and no dashes`, () => {
      for (const k of KEYS) {
        expect(typeof loc[k], `${code}.${k}`).toBe('string')
        expect(loc[k].trim().length, `${code}.${k}`).toBeGreaterThan(0)
        expect(holes(loc[k]), `${code}.${k}`).toBe(holes(en[k]))
        expect(loc[k], `${code}.${k}`).not.toMatch(/[—–]/)
        if (en[k].length > 12) expect(loc[k], `${code}.${k} left in English`).not.toBe(en[k])
      }
    })
  }
})
