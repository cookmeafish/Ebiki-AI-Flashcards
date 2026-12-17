import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { shapeEbiV2, localText, ebiV2Average, ebiV2Url, EBI_V2_EMOTES, shapeEbiIdeas, ebiIdeaUrl } from './ebiV2'

describe('Ebi v2 styles from verdicts.json', () => {
  it('keeps safe ids in file order with their scores, verdict and reasons', () => {
    const list = shapeEbiV2({
      'round-pop': { name: { en: 'Round pop', es: 'Pop redondo' }, idea: 'a ball body', scores: { silhouette: 8, small: 9.25, appeal: 11, bogus: 3 }, verdict: 'yes', reasons: ['clear curl', ''] },
      'ink-line': { verdict: 'maybe' },
    })
    expect(list.map((s) => s.id)).toEqual(['round-pop', 'ink-line'])
    expect(list[0].scores).toEqual({ silhouette: 8, small: 9.3 }) // 11 is out of range, an unknown axis is dropped
    expect(list[0].verdict).toBe('yes')
    expect(list[0].reasons).toEqual(['clear curl'])
    expect(list[1].verdict).toBe('') // only yes/no count
  })
  it('drops an id that would reach outside its folder, and reads a { styles } wrapper', () => {
    expect(shapeEbiV2({ '../x': {}, 'a/b': {}, ok: {} }).map((s) => s.id)).toEqual(['ok'])
    expect(shapeEbiV2({ styles: { ok: {} } }).map((s) => s.id)).toEqual(['ok'])
    expect(shapeEbiV2(null)).toEqual([])
    expect(shapeEbiV2([1, 2])).toEqual([])
  })
  it('names in the app language, English as the fallback', () => {
    expect(localText({ en: 'A', ja: 'エー' }, 'ja')).toBe('エー')
    expect(localText({ en: 'A' }, 'zh')).toBe('A')
    expect(localText('Plain', 'es')).toBe('Plain')
    expect(localText(null, 'en')).toBe('')
  })
  it('averages only the scores given', () => {
    expect(ebiV2Average({ a: 8, b: 9 })).toBe(8.5)
    expect(ebiV2Average({})).toBe(null)
  })
  it('every style on disk has all 14 emotes, each a safe, well-formed SVG', () => {
    const dir = path.resolve('public/assets/ebi-v2')
    const file = path.join(dir, 'verdicts.json')
    if (!fs.existsSync(file)) return // nothing drawn yet
    const styles = shapeEbiV2(JSON.parse(fs.readFileSync(file, 'utf8')))
    for (const s of styles) {
      for (const e of EBI_V2_EMOTES) {
        const p = path.join(path.resolve('public'), ebiV2Url(s.id, e))
        expect(fs.existsSync(p), `${s.id}/${e}.svg`).toBe(true)
        const svg = fs.readFileSync(p, 'utf8')
        expect(svg.trim().endsWith('</svg>'), `${s.id}/${e} ends with </svg>`).toBe(true)
        expect(/<image\b|<script\b|\bhref\s*=\s*["'](?!#)|url\((?!#)/i.test(svg), `${s.id}/${e} loads nothing`).toBe(false)
      }
    }
  })
})

describe('Ebi ideas (one pose each) from ideas.json', () => {
  it('keeps safe ids in file order, reads an { ideas } wrapper', () => {
    expect(shapeEbiIdeas({ ideas: { 'tide-ink': { name: 'Tide ink', family: 'media' }, '../x': {}, bad: 3 } })).toEqual([{ id: 'tide-ink', name: 'Tide ink', idea: '', family: 'media', experiment: false }])
    // Off-brief ideas (not mascot-grade) are kept as experiments, shown apart; any other group value is a plain idea.
    expect(shapeEbiIdeas({ a: { group: 'experiments' }, b: { group: 'x' } }).map((s) => s.experiment)).toEqual([true, false])
    expect(shapeEbiIdeas({ ok: {} }).map((s) => s.id)).toEqual(['ok'])
    expect(shapeEbiIdeas(null)).toEqual([])
    expect(ebiIdeaUrl('ok')).toBe('/assets/ebi-v2/ideas/ok.svg')
  })
  it('every idea on disk is one safe, well-formed SVG, no id twice with a finished style', () => {
    const file = path.resolve('public/assets/ebi-v2/ideas.json')
    if (!fs.existsSync(file)) return
    const ideas = shapeEbiIdeas(JSON.parse(fs.readFileSync(file, 'utf8')))
    const styles = new Set(shapeEbiV2(JSON.parse(fs.readFileSync(path.resolve('public/assets/ebi-v2/verdicts.json'), 'utf8'))).map((s) => s.id))
    for (const s of ideas) {
      expect(styles.has(s.id), `${s.id} is not also a finished style`).toBe(false)
      const p = path.join(path.resolve('public'), ebiIdeaUrl(s.id))
      expect(fs.existsSync(p), `ideas/${s.id}.svg`).toBe(true)
      const svg = fs.readFileSync(p, 'utf8')
      expect(svg.trim().endsWith('</svg>'), `${s.id} ends with </svg>`).toBe(true)
      expect(/<image\b|<script\b|\bhref\s*=\s*["'](?!#)|url\((?!#)|<text\b/i.test(svg), `${s.id} loads nothing, no text`).toBe(false)
    }
  })
})
