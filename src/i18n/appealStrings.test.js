import { describe, it, expect } from 'vitest'
import es from './locales/es.js'
import zh from './locales/zh.js'
import ja from './locales/ja.js'
import en from './locales/en.js'
const KEYS = ['study_appeal', 'study_appealChecking', 'study_appealWon', 'study_appealLost', 'study_appealError', 'aiJob_study_appeal', 'aiJobHint_study_appeal']
const pick = (m) => m.default || m.STRINGS || m
describe('appeal strings', () => {
  for (const [name, mod] of [['es', es], ['zh', zh], ['ja', ja]]) {
    it(name + ' has every key, translated, without dashes', () => {
      const L = pick(mod), E = pick(en)
      for (const k of KEYS) {
        expect(typeof L[k], k).toBe('string')
        expect(L[k].trim().length, k).toBeGreaterThan(0)
        expect(L[k], k).not.toBe(E[k])
        expect(/[–—]/.test(L[k]), k).toBe(false)
      }
      expect(L.study_appealChecking.includes('…')).toBe(true)
    })
  }
})
