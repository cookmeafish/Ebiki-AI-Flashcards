// QUESTION DELIVERY design (docs/plans/2026-12-15-question-delivery-design.md section 8, steps 2 and 3):
//  2. option CLOSENESS follows the card's tier: far options at tiers 1 to 2, close ones at tiers 4 to 5 (no tier, or
//     tier 3: today's order);
//  3. the learner's OWN past wrong answers are the first option source, through the same guards.
import { describe, it, expect } from 'vitest'
import { planChoices, rankDistractors, poolEntry } from './choicePool.js'

const deck = (rows) => rows.map(([front, back, studied = true]) => poolEntry({ front, back, studied }))

describe('closeness follows the tier (step 2)', () => {
  // All share the shown prefix "pa"; "pantano" is the closest to "pantalones" (longest shared start), listed LAST.
  const pool = deck([['palabra', 'word'], ['pañuelo', 'handkerchief'], ['paraguas', 'umbrella'], ['pasaporte', 'passport'], ['patata', 'potato'], ['pantano', 'swamp']])
  it('a mature card (tier 4 to 5) gets the CLOSEST studied words first', () => {
    expect(rankDistractors('pantalones', pool, { prefix: ['pa'], tier: 5 })[0]).toBe('pantano')
    expect(rankDistractors('pantalones', pool, { prefix: ['pa'], tier: 4 })[0]).toBe('pantano')
    const p = planChoices({ answer: 'pantalones', isLanguage: true, entries: pool, meaning: 'trousers', tier: 5 })
    expect(p.kind).toBe('word')
    expect(p.choices[1]).toBe('pantano')
  })
  it('an early card (tier 1 to 2) gets FAR ones first: the closest comes last', () => {
    const r = rankDistractors('pantalones', pool, { prefix: ['pa'], tier: 1 })
    expect(r[r.length - 1]).toBe('pantano')
    const p = planChoices({ answer: 'pantalones', isLanguage: true, entries: pool, meaning: 'trousers', tier: 2 })
    expect(p.choices).not.toContain('pantano')
  })
  it('no tier, or tier 3: the order is unchanged', () => {
    const plain = rankDistractors('pantalones', pool, { prefix: ['pa'] })
    expect(plain).toEqual(['palabra', 'pañuelo', 'paraguas', 'pasaporte', 'patata', 'pantano'])
    expect(rankDistractors('pantalones', pool, { prefix: ['pa'], tier: 3 })).toEqual(plain)
  })
  it('general decks: the term sharing the most words is the closest', () => {
    const terms = deck([['Packet filter', 'drops packets by rule'], ['Proxy server', 'forwards requests'], ['Load balancer', 'spreads traffic'], ['Stateless firewall', 'checks each packet alone']])
    expect(rankDistractors('Stateful firewall', terms, { general: true, tier: 5 })[0]).toBe('Stateless firewall')
    const early = rankDistractors('Stateful firewall', terms, { general: true, tier: 1 })
    expect(early[early.length - 1]).toBe('Stateless firewall')
  })
})

describe('the learner\'s own past wrong answers come first (step 3)', () => {
  const so = deck([['soleado', 'sunny'], ['sonido', 'sound'], ['sopa', 'soup'], ['soldado', 'soldier'], ['sobre', 'envelope']])
  it('a past wrong answer that passes the guards leads the options', () => {
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: so, meaning: 'hat', pastWrong: ['sombrilla'] })
    expect(p.kind).toBe('word')
    expect(p.choices[0]).toBe('sombrero')
    expect(p.choices[1]).toBe('sombrilla')
    expect(p.choices).toHaveLength(4)
  })
  it('never the answer itself, a form of it, an accepted answer, or one the shown hint rules out', () => {
    const p = planChoices({ answer: 'sombrero', accepted: ['sombrero', 'chambergo'], isLanguage: true, entries: so, meaning: 'hat', pastWrong: ['Sombrero', 'sombreros', 'chambergo', 'gorra', '', 'sombrilla'] })
    expect(p.choices[1]).toBe('sombrilla')
    for (const bad of ['Sombrero', 'sombreros', 'chambergo', 'gorra']) expect(p.choices).not.toContain(bad)
    expect(p.choices.filter((c) => c.toLowerCase() === 'sombrero')).toHaveLength(1)
  })
  it('at most two past wrong answers, then the deck', () => {
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: so, meaning: 'hat', pastWrong: ['sombrilla', 'sonaja', 'soplo'] })
    expect(p.choices.slice(1, 3)).toEqual(['sombrilla', 'sonaja'])
    expect(p.choices).not.toContain('soplo')
    expect(so.map((e) => e.word)).toContain(p.choices[3])
  })
  it('they fill a set the deck alone could not (two studied words + one past wrong answer)', () => {
    const two = deck([['soleado', 'sunny'], ['sonido', 'sound']])
    expect(planChoices({ answer: 'sombrero', isLanguage: true, entries: two, meaning: 'hat' })).toBe(null)
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: two, meaning: 'hat', pastWrong: ['sombrilla'] })
    expect(p.kind).toBe('word')
    expect(p.choices).toEqual(['sombrero', 'sombrilla', 'soleado', 'sonido'])
  })
  it('a phrase answer takes only past answers of the same number of words', () => {
    const ph = deck([['buenas noches', 'good night'], ['bien dicho', 'well said'], ['bajo demanda', 'on demand']])
    const p = planChoices({ answer: 'buenos días', isLanguage: true, entries: ph, head: 'buenos días', meaning: 'good morning', pastWrong: ['buenas', 'buen dato'] })
    expect(p.choices[1]).toBe('buen dato')
    expect(p.choices).not.toContain('buenas')
  })
  it('general decks too, through the general guard (a plural of the answer is no wrong option)', () => {
    const terms = deck([['Switch', 'joins devices on a LAN'], ['Hub', 'repeats every frame'], ['Gateway', 'links two networks'], ['Modem', 'converts signals']])
    const p = planChoices({ answer: 'Firewall', head: 'Firewall', isLanguage: false, entries: terms, meaning: 'filters traffic by rule', pastWrong: ['firewalls', 'Router'] })
    expect(p.kind).toBe('word')
    expect(p.choices[1]).toBe('Router')
    expect(p.choices).not.toContain('firewalls')
  })
})
