// A deck made in the app gets the same settings whichever way it was made (2026-12-13: the header's "New deck" and the
// Deck browser's "+ Add Deck" must end in the same deck state).
import { test } from 'vitest'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { newDeckRecord, seedRecord, deckTypePatch } from './deckRecords.js'

const defaults = { type: 'general', description: '', backTemplate: 'Definition: {definition}', studyRules: { cardsAtOnce: 3 } }
const recs = [
  { id: 4, name: 'Geology', ankiDeck: 'Geology', type: 'language', description: 'rocks', studyRules: { studyLanguage: 'Latin' } },
  { id: 9, name: 'Loose', ankiDeck: '', type: 'general' },
]

test('a made deck is the seed: defaults with no parent, the parent copied under a parent', () => {
  assert.deepEqual(newDeckRecord(recs, 'Pottery', { id: 50, defaults }), seedRecord(recs, 'Pottery', { id: 50, defaults }))
  const sub = newDeckRecord(recs, 'Geology::Minerals', { id: 51, defaults })
  assert.equal(sub.type, 'language')
  assert.equal(sub.ankiDeck, 'Geology::Minerals')
  assert.equal(sub.id, 51)
})

test('a typed purpose names THIS deck and wins over the parent description; blank keeps the seed', () => {
  assert.equal(newDeckRecord(recs, 'Geology::Minerals', { id: 52, defaults, description: '  crystal shapes ' }).description, 'crystal shapes')
  assert.equal(newDeckRecord(recs, 'Geology::Minerals', { id: 53, defaults, description: '   ' }).description, 'rocks')
})

// "This deck teaches a language", by hand with no key (2026-12-13).
const LANG = { fields: { translation: true }, frontTemplate: '{word}', backTemplate: 'Translation: {translation}', tagRules: 'lang', studyRules: { questionPrompt: 'Quiz a language learner.' } }
const GEN = { fields: { definition: true }, frontTemplate: '{term}', backTemplate: 'Definition: {definition}', tagRules: 'gen', studyRules: { questionPrompt: 'Quiz a student.' } }

test('switching to a language carries the language layout and prompt while they are still the defaults', () => {
  const rec = { id: 1, type: 'general', ...GEN, studyRules: { ...GEN.studyRules, cardsAtOnce: 5 } }
  const p = deckTypePatch(rec, 'language', { language: LANG, general: GEN })
  assert.equal(p.type, 'language')
  assert.equal(p.backTemplate, LANG.backTemplate)
  assert.equal(p.studyRules.questionPrompt, LANG.studyRules.questionPrompt)
  assert.equal(p.studyRules.cardsAtOnce, 5) // other study settings stay
  const back = deckTypePatch({ ...rec, ...p }, 'general', { language: LANG, general: GEN })
  assert.equal(back.backTemplate, GEN.backTemplate)
  assert.equal(back.studyRules.questionPrompt, GEN.studyRules.questionPrompt)
})

test('a hand-edited layout or prompt stays when the type switches; the same type is no change', () => {
  const rec = { id: 2, type: 'general', ...GEN, backTemplate: 'Mine: {definition}', studyRules: { questionPrompt: 'My own prompt' } }
  const p = deckTypePatch(rec, 'language', { language: LANG, general: GEN })
  assert.equal(p.type, 'language')
  assert.equal('backTemplate' in p, false)
  assert.equal(p.studyRules.questionPrompt, 'My own prompt')
  assert.equal(deckTypePatch(rec, 'general', { language: LANG, general: GEN }), null)
  assert.equal(deckTypePatch({ id: 3, ...GEN }, 'general', { language: LANG, general: GEN }), null) // no type = general
})

test('edited tag rules or field choices stay when the layout is still the default', () => {
  const rec = { id: 4, type: 'general', ...GEN, tagRules: 'Include: my-tag', fields: { definition: true, example: true } }
  const p = deckTypePatch(rec, 'language', { language: LANG, general: GEN })
  assert.equal('backTemplate' in p, false) // edited field choices keep their layout with them
  assert.equal('tagRules' in p, false)
  assert.equal('fields' in p, false)
  const tagsOnly = deckTypePatch({ ...rec, fields: GEN.fields }, 'language', { language: LANG, general: GEN })
  assert.equal(tagsOnly.backTemplate, LANG.backTemplate) // untouched layout + fields follow the type
  assert.deepEqual(tagsOnly.fields, LANG.fields)
  assert.equal('tagRules' in tagsOnly, false)
})

test('both ways of making a deck end in selectDeck(..., { fresh: true }), the newDeckRecord path', () => {
  const app = fs.readFileSync(new URL('../App.jsx', import.meta.url), 'utf8')
  const body = (start) => { const i = app.indexOf(start); assert.ok(i >= 0, start); return app.slice(i, i + 4000) }
  assert.match(body('const handleAddDeck = '), /selectDeck\(name, \{ fresh: true, description: purpose \}\)/)
  assert.match(body('if (spec?.plain) {'), /selectDeck\(deck, \{ fresh: true \}\)/)
  // fresh never links the deckless active record, and seeds through newDeckRecord.
  const sel = body('const selectDeck = async (deck, { fresh')
  assert.match(sel, /if \(!fresh && active && active !== defaultMode && !active\.ankiDeck\)/)
  assert.match(sel, /newDeckRecord\(list, deck, \{[^}]*description: fresh \? description : ''/)
})
