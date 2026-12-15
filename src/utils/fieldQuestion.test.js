import { describe, it, expect } from 'vitest'
import { fieldQuestion, cardExample } from './fieldQuestion'

// Invented cards only. `t` stands in for the app's i18n: it echoes the key and the vars so the wording is checked by
// structure, never by English text.
const t = (key, vars = {}) => `${key}${Object.keys(vars).sort().map((k) => `|${k}=${vars[k]}`).join('')}`

describe('cardExample: the card back line that shows the word in use', () => {
  it('takes a labelled example line in any of the usual labels', () => {
    expect(cardExample('Traducción: fast\nEjemplo: El tren es muy rápido.', { head: 'rápido' })).toBe('El tren es muy rápido.')
    expect(cardExample('Meaning: tree\nExample: The tree is tall.', { head: 'tree' })).toBe('The tree is tall.')
    expect(cardExample('意味: water\n例文: 水を飲みます。', { head: '水' })).toBe('水を飲みます。')
  })
  it('else an unlabelled line of 3+ words that contains the headword (accents and case folded)', () => {
    expect(cardExample('fast\nEl tren es muy RAPIDO hoy', { head: 'rápido' })).toBe('El tren es muy RAPIDO hoy')
  })
  it('never the meaning line, a pronunciation, a synonym list or a line without the word', () => {
    expect(cardExample('Pronunciación: /ˈra.pi.ðo/\nTraducción: fast\nSinónimos: veloz, ligero', { head: 'rápido' })).toBe('')
    expect(cardExample('Translation: fast\nThe car goes quickly.', { head: 'rápido' })).toBe('')
  })
  it('drops markdown bold and cuts very long lines out', () => {
    expect(cardExample('Ejemplo: **El tren** es rápido.', { head: 'rápido' })).toBe('El tren es rápido.')
    expect(cardExample(`Ejemplo: ${'muy '.repeat(60)}rápido`, { head: 'rápido' })).toBe('')
  })
})

describe('fieldQuestion: the card\'s first (TIER 0) question built from its own fields, no AI call', () => {
  const lang = { isLanguage: true, learnLang: 'Spanish', t }
  it('language card with an example: meaning + example, then asks for the word', () => {
    const q = fieldQuestion({ front: 'rápido (adj.)', back: 'Traducción: fast\nEjemplo: El tren es muy rápido.', ...lang })
    expect(q).toEqual({
      type: 'recall', tier: 0, fromFields: true,
      question: 'qf_meetLang|L=Spanish|ex=El tren es muy rápido.|m=fast',
      acceptedAnswers: ['rápido'],
    })
  })
  it('language card without an example: the no-example wording', () => {
    const q = fieldQuestion({ front: 'árbol', back: 'Translation: tree', ...lang })
    expect(q.question).toBe('qf_meetLangNoEx|L=Spanish|m=tree|w=árbol')
    expect(q.acceptedAnswers).toEqual(['árbol'])
  })
  it('the mode\'s own meaning label wins (the back starts with a pronunciation line)', () => {
    const q = fieldQuestion({ front: 'gato', back: 'Pronunciación: /ˈɡa.to/\nSignificado: cat', label: 'Significado', ...lang })
    expect(q.question).toBe('qf_meetLangNoEx|L=Spanish|m=cat|w=gato')
  })
  it('slash forms are all accepted ("niño/a")', () => {
    const q = fieldQuestion({ front: 'niño/a', back: 'Translation: child', ...lang })
    expect(q.acceptedAnswers).toEqual(expect.arrayContaining(['niño', 'niña']))
  })
  it('a reversed card (learned word on the back, `swap`) asks for the back word', () => {
    const q = fieldQuestion({ front: 'fast', back: 'rápido\nEjemplo: El tren es rápido.', swap: true, ...lang })
    expect(q.acceptedAnswers).toEqual(['rápido'])
    expect(q.question).toBe('qf_meetLang|L=Spanish|ex=El tren es rápido.|m=fast')
  })
  it('general card: the definition, then the term to type', () => {
    const q = fieldQuestion({ front: 'Firewall', back: 'Definition: a filter that allows or blocks network traffic by rules', isLanguage: false, t })
    expect(q).toEqual({
      type: 'recall', tier: 0, fromFields: true,
      question: 'qf_meetTerm|m=a filter that allows or blocks network traffic by rules|w=Firewall',
      acceptedAnswers: ['Firewall'],
    })
  })
  it('a language card whose back labels no meaning line is left to the generator (its sides are not known)', () => {
    expect(fieldQuestion({ front: 'dog', back: 'perro\nEl perro ladra.', ...lang })).toBe(null)
    expect(fieldQuestion({ front: 'perro', back: 'dog', ...lang })).toBe(null)
  })
  it('null when the card has no usable meaning or word, or no t', () => {
    expect(fieldQuestion({ front: 'perro', back: 'Pronunciación: /ˈpe.ro/', ...lang })).toBe(null)
    expect(fieldQuestion({ front: '', back: 'Translation: dog', ...lang })).toBe(null)
    expect(fieldQuestion({ front: 'perro', back: 'Translation: dog', isLanguage: true, learnLang: 'Spanish' })).toBe(null)
  })
  it('a very long general term or a cloze card is left to the generator', () => {
    expect(fieldQuestion({ front: 'The three properties of the information security triad and why each one matters', back: 'Definition: confidentiality, integrity, availability', isLanguage: false, t })).toBe(null)
    expect(fieldQuestion({ front: '{{c1::Paris}} is the capital', back: 'Meaning: capital of France', isLanguage: false, t })).toBe(null)
  })
  it('the wording never carries an em or en dash from the card', () => {
    const q = fieldQuestion({ front: 'rápido', back: 'Traducción: fast — quick\nEjemplo: El tren – es rápido.', ...lang })
    expect(/[–—]/.test(q.question)).toBe(false)
  })
})
