import { describe, it, expect } from 'vitest'
import es from './locales/es.js'
import zh from './locales/zh.js'
import ja from './locales/ja.js'
import en from './locales/en.js'
const KEYS = ['qf_meetLang', 'qf_meetLangNoEx', 'qf_meetTerm']
const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',')
describe('tier 0 strings', () => {
  for (const [name, L] of [['es', es], ['zh', zh], ['ja', ja]]) {
    it(name + ' has every key with the same placeholders and line breaks, no dashes', () => {
      for (const k of KEYS) {
        expect(typeof L[k], k).toBe('string')
        expect(L[k], k).not.toBe(en[k])
        expect(ph(L[k]), k).toBe(ph(en[k]))
        expect(L[k].split('\n').length, k).toBe(en[k].split('\n').length)
        expect(/[–—]/.test(L[k]), k).toBe(false)
      }
    })
  }
})
