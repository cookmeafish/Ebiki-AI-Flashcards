// QUESTION DELIVERY design (docs/plans/2026-12-15-question-delivery-design.md section 8, steps 4 and 6; plan
// docs/plans/2026-12-16-question-delivery-4-6-10.md):
//  4. FORM OPTIONS: other forms of the answer ("comí", "comer" for "comió") are wrong options ONLY when the question's
//     sentence forces one form (`forcedForm: true`); option source 3, after past wrong answers and the deck's words.
//  6. THE FLIP: a general card whose answer is no term (an expansion, an explanation) and that has no fair set gets
//     the flip instead: its meaning shown, its TERM picked among the deck's terms.
import { describe, it, expect } from 'vitest'
import { planChoices, poolEntry } from './choicePool.js'

const deck = (rows) => rows.map(([front, back, studied = true]) => poolEntry({ front, back, studied }))
const ai = (choices, answerIdx = 0) => ({ choices, answerIdx })

describe('form options only in a sentence that forces one form (step 4)', () => {
  const none = deck([['mesa', 'table'], ['libro', 'book']]) // nothing sharing the prefix "c"
  const forms = ai(['comió', 'comí', 'comer', 'comieron'])
  it('forced: the other forms of the word are the wrong options', () => {
    const p = planChoices({ answer: 'comió', head: 'comer', isLanguage: true, entries: none, meaning: 'to eat', ai: forms, forcedForm: true })
    expect(p).not.toBe(null)
    expect(p.loose).toBeFalsy()
    expect(p.choices[0]).toBe('comió')
    expect([...p.choices].sort()).toEqual(['comer', 'comieron', 'comió', 'comí'])
  })
  it('not forced: no form of the answer is ever a wrong option (it could be right too)', () => {
    const p = planChoices({ answer: 'comió', head: 'comer', isLanguage: true, entries: none, meaning: 'to eat', ai: forms })
    for (const f of ['comí', 'comer', 'comieron']) expect(p?.choices || []).not.toContain(f)
  })
  it('never an accepted answer, in any case', () => {
    const p = planChoices({ answer: 'comió', accepted: ['comió', 'comio'], head: 'comer', isLanguage: true, entries: none, meaning: 'to eat', ai: ai(['comió', 'Comio', 'comí', 'comer', 'comieron']), forcedForm: true })
    expect(p.choices.filter((c) => c.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '') === 'comio')).toHaveLength(1)
  })
  it('a form must keep to the shown hint and the answer\'s number of words', () => {
    const p = planChoices({ answer: 'comió', head: 'comer', isLanguage: true, entries: none, meaning: 'to eat', ai: ai(['comió', 'comí', 'ate', 'ha comido', 'comieron', 'comer']), forcedForm: true })
    expect(p.choices).not.toContain('ate')
    expect(p.choices).not.toContain('ha comido')
  })
  it('source order: past wrong answers, then the deck\'s words, then forms', () => {
    const co = deck([['cocina', 'kitchen'], ['correr', 'to run']])
    const p = planChoices({ answer: 'comió', head: 'comió', isLanguage: true, entries: co, meaning: 'ate', ai: forms, forcedForm: true, pastWrong: ['cenó'] })
    expect(p.choices[1]).toBe('cenó')
    expect(p.choices.slice(2, 4).sort()).toEqual(['cocina', 'correr'])
    expect(p.spare.length + 4).toBeGreaterThanOrEqual(4)
  })
  it('a small deck still gets forms (they are no invented terms)', () => {
    const p = planChoices({ answer: 'comió', head: 'comer', isLanguage: true, entries: none, meaning: 'to eat', ai: forms, forcedForm: true, deckSize: 5 })
    expect(p?.choices).toContain('comí')
  })
  it('general decks ignore it', () => {
    const terms = deck([['Switch', 'joins devices'], ['Hub', 'repeats frames'], ['Gateway', 'links networks']])
    const p = planChoices({ answer: 'Firewall', head: 'Firewall', isLanguage: false, entries: terms, meaning: 'filters traffic', ai: ai(['Firewall', 'Firewalls', 'Router', 'Proxy']), forcedForm: true })
    expect(p.choices).not.toContain('Firewalls')
  })
})

describe('the flip: meaning shown, term picked (step 6)', () => {
  const terms = deck([['TPM', 'a chip that keeps keys'], ['HSM', 'a box that keeps keys for many servers'], ['FDE', 'the whole disk encrypted'], ['MFA', 'two or more proofs of identity'], ['VPN', 'an encrypted tunnel']])
  const own = terms.filter((e) => e.word !== 'TPM')
  const base = { answer: 'Trusted Platform Module', head: 'TPM', isLanguage: false, entries: own, meaning: 'a chip on the board that stores the device keys' }
  it('no model options: the flip, the card\'s term among the deck\'s terms', () => {
    const p = planChoices(base)
    expect(p.kind).toBe('flip')
    expect(p.choices[0]).toBe('TPM')
    expect(p.choices).toHaveLength(4)
    for (const c of p.choices.slice(1)) expect(['HSM', 'FDE', 'MFA', 'VPN']).toContain(c)
    expect(p.prompt).toBe(base.meaning)
    expect(p.word).toBe('TPM')
  })
  it('never after a typed question that showed the term (noFlip)', () => {
    expect(planChoices({ ...base, noFlip: true })?.kind).not.toBe('flip')
  })
  it('a deck card meaning the same thing (an alias) is never a wrong option', () => {
    // Only 3 other terms, one of them the alias: without the guard the alias had to be picked.
    const alias = [...own.slice(0, 2), ...deck([['Platform key chip', 'a chip on the board that stores the device keys']])]
    const p = planChoices({ ...base, entries: alias })
    expect(p?.choices || []).not.toContain('Platform key chip')
  })
  it('a fair model set still wins (the flip is the fallback)', () => {
    const p = planChoices({ ...base, ai: ai(['Trusted Platform Module', 'Trusted Process Monitor', 'Total Protection Mode', 'Token Policy Manager']) })
    expect(p.kind).toBe('ai')
  })
  it('model options that are all unfair: the flip, never the raw set', () => {
    const p = planChoices({ ...base, ai: ai(['Trusted Platform Module', 'the Trusted Platform Module', 'Trusted Platform Modules', 'TPM']) })
    expect(p.kind).toBe('flip')
    expect(p.raw).toBeFalsy()
  })
  it('never when the meaning names the term (it would give it away)', () => {
    const p = planChoices({ ...base, meaning: 'TPM: a chip that stores the device keys' })
    expect(p?.kind).not.toBe('flip')
  })
  it('never for a card whose answer IS its term (the word form of today)', () => {
    const p = planChoices({ ...base, answer: 'TPM' })
    expect(p.kind).toBe('word')
  })
  it('never with fewer than 3 other terms', () => {
    expect(planChoices({ ...base, entries: own.slice(0, 2) })).toBe(null)
  })
  it('a small deck may flip (the deck\'s own terms, nothing invented)', () => {
    const p = planChoices({ ...base, deckSize: 6 })
    expect(p.kind).toBe('flip')
  })
  it('language decks never flip', () => {
    const p = planChoices({ ...base, isLanguage: true })
    expect(p?.kind).not.toBe('flip')
  })
})
