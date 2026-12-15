// THE SMALL-DECK RULE (owner 2026-12-15, design docs/plans/2026-12-15-question-delivery-design.md section 9): while the
// DECK holds fewer than SMALL_DECK (20) cards, a wrong option the model INVENTED that looks like a card term is never
// shown: the learner could pick the one option they have a card for. Counted by cards IN THE DECK (`deckSize`), not
// cards studied. `deckSize` missing = a big deck (today's behavior, unchanged).
// Language mode, small deck: deck words first (unchanged); else the meaning form when the caller allows it; else the
// deck's own fitting words even if fewer than 3 (`short: true`, 2 options are still a choice); else null. Never 'ai'.
// General mode, small deck: model options that are TERM-SHAPED (1 to 6 words, no "?", at most 48 characters) are
// dropped, except plain numbers ("23": a number never reads as "the card I don't have"); longer statement-like options
// stay. Fewer than 2 fair options left: null (never the raw model set). Deck-term choices are unchanged.
// Invented examples only.
import { describe, it, expect } from 'vitest'
import { planChoices, poolEntry, SMALL_DECK } from './choicePool'

const deck = (rows) => rows.map(([front, back]) => poolEntry({ front, back }))

describe('small decks never show invented term options', () => {
  it('SMALL_DECK is 20', () => { expect(SMALL_DECK).toBe(20) })

  const tiny = deck([['casa', 'house']])
  const ai = { choices: ['sombrilla', 'sombrero', 'sonaja', 'soplo'], answerIdx: 1 }
  it('language, big or unknown size: the model options as today', () => {
    expect(planChoices({ answer: 'sombrero', isLanguage: true, entries: tiny, meaning: 'hat', ai }).kind).toBe('ai')
    expect(planChoices({ answer: 'sombrero', isLanguage: true, entries: tiny, meaning: 'hat', ai, deckSize: 20 }).kind).toBe('ai')
  })
  it('language, small deck: no model options; null when nothing else fits', () => {
    expect(planChoices({ answer: 'sombrero', isLanguage: true, entries: tiny, meaning: 'hat', ai, deckSize: 5 })).toBe(null)
    const loose = { choices: ['sombrero', 'gorra', 'casco', 'boina'], answerIdx: 0 }
    expect(planChoices({ answer: 'sombrero', isLanguage: true, entries: tiny, meaning: 'hat', ai: loose, deckSize: 5 })).toBe(null)
  })
  it('language, small deck: the meaning form when the caller allows it', () => {
    const small = deck([['casa', 'house'], ['gato', 'cat'], ['libro', 'book'], ['mesa', 'table']])
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: small, head: 'sombrero', meaning: 'hat', ai, deckSize: 6, allowMeaning: true })
    expect(p.kind).toBe('meaning')
    expect(p.choices[0]).toBe('hat')
  })
  it('language, small deck: fewer than 3 fitting deck words still make a short choice', () => {
    const two = deck([['sopa', 'soup'], ['sofá', 'sofa'], ['casa', 'house']])
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: two, meaning: 'hat', ai, deckSize: 4 })
    expect(p.kind).toBe('word')
    expect(p.short).toBe(true)
    expect(p.choices[0]).toBe('sombrero')
    expect(p.choices.slice(1).sort()).toEqual(['sofá', 'sopa'])
    expect(p.choices).not.toContain('sombrilla')
  })
  it('language, small deck: 3+ fitting deck words work exactly as before', () => {
    const three = deck([['sopa', 'soup'], ['sofá', 'sofa'], ['sobre', 'envelope'], ['casa', 'house']])
    const p = planChoices({ answer: 'sombrero', isLanguage: true, entries: three, meaning: 'hat', ai, deckSize: 5 })
    expect(p.kind).toBe('word')
    expect(p.short).toBeUndefined()
    expect(p.choices).toHaveLength(4)
  })

  const few = deck([['Fermentation', 'yeast turns sugar into alcohol'], ['Proofing', 'the final rise of dough']])
  it('general, small deck: invented term options are dropped, statements stay', () => {
    const terms = { choices: ['Autolyse', 'Lamination', 'Retarding', 'Scoring'], answerIdx: 0 }
    expect(planChoices({ answer: 'Autolyse', isLanguage: false, entries: few, ai: terms })?.kind).toBe('ai')
    expect(planChoices({ answer: 'Autolyse', isLanguage: false, entries: few, ai: terms, deckSize: 8 })).toBe(null)
    const statements = { choices: ['Resting flour and water before the salt goes in', 'Folding butter into dough in thin layers', 'Chilling shaped dough overnight to slow it down', 'Cutting the top of a loaf just before baking'], answerIdx: 0 }
    const p = planChoices({ answer: 'Resting flour and water before the salt goes in', isLanguage: false, entries: few, ai: statements, deckSize: 8 })
    expect(p.kind).toBe('ai')
    expect(p.choices).toHaveLength(4)
  })
  it('general, small deck: plain numbers are not term cards and stay', () => {
    const nums = { choices: ['180', '200', '220', '250'], answerIdx: 2 }
    const p = planChoices({ answer: '220', isLanguage: false, entries: few, ai: nums, deckSize: 8 })
    expect(p.kind).toBe('ai')
    expect(p.choices[0]).toBe('220')
    expect(p.choices).toHaveLength(4)
  })
})
