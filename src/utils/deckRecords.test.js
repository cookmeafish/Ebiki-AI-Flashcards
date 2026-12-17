// Spec for deckRecords.js (pure). Written as failing tests first (2026-12-13).
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { recordForDeck, duplicateRecords, nearestAncestorRecord, seedRecord, deckEntries, defaultDeckPlan } from './deckRecords.js'

const R = (id, name, ankiDeck, extra = {}) => ({ id, name, ankiDeck, type: 'general', studyRules: { cardsAtOnce: 3 }, ...extra })
const recs = [
  R(30, 'Kites C', 'Kites'),
  R(12, 'Kites A', 'Kites'),
  R(20, 'Kites B', 'kites'),
  R(5, 'Botany', 'Botany', { type: 'language', studyRules: { studyLanguage: 'Latin' } }),
  R(7, 'Loose', ''),
  R(8, 'Gone', 'Old Deck'),
]

test('recordForDeck: exact name, oldest (smallest numeric) id wins', () => {
  assert.equal(recordForDeck(recs, 'Kites').id, 12)
})
test('recordForDeck: falls back to a case-insensitive match only when no exact match exists', () => {
  assert.equal(recordForDeck([R(20, 'x', 'kites')], 'Kites').id, 20)
  assert.equal(recordForDeck(recs, 'Kites').id, 12)
})
test('recordForDeck: string ids compare as numbers', () => {
  assert.equal(recordForDeck([R('100', 'a', 'D'), R('9', 'b', 'D')], 'D').id, '9')
})
test('recordForDeck: none, empty deck, bad input', () => {
  assert.equal(recordForDeck(recs, 'Nope'), null)
  assert.equal(recordForDeck(recs, ''), null)
  assert.equal(recordForDeck(null, 'Kites'), null)
})
test('duplicateRecords: the other records on that deck (exact or case-insensitive), by id', () => {
  assert.deepEqual(duplicateRecords(recs, 'Kites').map((r) => r.id), [20, 30])
  assert.deepEqual(duplicateRecords(recs, 'Botany'), [])
})
test('nearestAncestorRecord: walks up the :: path', () => {
  const list = [R(1, 'L', 'Lang'), R(2, 'LV', 'Lang::Verbs')]
  assert.equal(nearestAncestorRecord(list, 'Lang::Verbs::Irregular').id, 2)
  assert.equal(nearestAncestorRecord(list, 'Lang::Nouns').id, 1)
  assert.equal(nearestAncestorRecord(list, 'Lang'), null)
  assert.equal(nearestAncestorRecord(list, 'Other::X'), null)
})
test('seedRecord: copies the nearest ancestor once, deep, with its own id, deck and a unique internal name', () => {
  const list = [R(5, 'Botany', 'Botany', { studyRules: { studyLanguage: 'Latin' }, tagRules: ['a'] })]
  const s = seedRecord(list, 'Botany::Trees', { id: 99, defaults: { type: 'general', studyRules: {} } })
  assert.equal(s.id, 99)
  assert.equal(s.ankiDeck, 'Botany::Trees')
  assert.equal(s.studyRules.studyLanguage, 'Latin')
  s.studyRules.studyLanguage = 'Greek'; s.tagRules.push('b')
  assert.equal(list[0].studyRules.studyLanguage, 'Latin')
  assert.deepEqual(list[0].tagRules, ['a'])
  assert.equal(s.name, 'Botany::Trees')
})
test('seedRecord: no ancestor = a copy of the defaults', () => {
  const d = { type: 'general', studyRules: { cardsAtOnce: 2 } }
  const s = seedRecord([], 'Rocks', { id: 4, defaults: d })
  assert.deepEqual({ ...s }, { type: 'general', studyRules: { cardsAtOnce: 2 }, id: 4, ankiDeck: 'Rocks', name: 'Rocks' })
  s.studyRules.cardsAtOnce = 9
  assert.equal(d.studyRules.cardsAtOnce, 2)
})
test('seedRecord: the internal name never clashes (case-insensitive), adds " 2", " 3"', () => {
  const list = [R(1, 'rocks', 'Pebbles'), R(2, 'Rocks 2', 'Stones')]
  assert.equal(seedRecord(list, 'Rocks', { id: 3, defaults: {} }).name, 'Rocks 3')
})
test('deckEntries: Anki order, each deck with its record id or null, duplicate count; missing and unlinked records after', () => {
  const e = deckEntries(recs, ['Botany', 'Kites', 'Rocks'])
  assert.deepEqual(e, [
    { deck: 'Botany', recordId: 5, duplicates: 0 },
    { deck: 'Kites', recordId: 12, duplicates: 2 },
    { deck: 'Rocks', recordId: null, duplicates: 0 },
    { deck: 'Old Deck', recordId: 8, duplicates: 0, missing: true },
    { deck: '', recordId: 7, duplicates: 0, unlinked: true },
  ])
})
test('deckEntries: Anki list unknown (null) = records only, never marked missing', () => {
  const e = deckEntries([R(5, 'B', 'Botany'), R(7, 'L', '')], null)
  assert.deepEqual(e, [
    { deck: 'Botany', recordId: 5, duplicates: 0, unknown: true },
    { deck: '', recordId: 7, duplicates: 0, unlinked: true },
  ])
})
test('deckEntries: Anki list unknown = the decks in name order, not the order records were made', () => {
  const e = deckEntries([R(5, 'Z', 'zoology'), R(6, 'A', 'Algebra'), R(7, 'M', 'music')], null)
  assert.deepEqual(e.map((x) => x.deck), ['Algebra', 'music', 'zoology'])
})
test('deckEntries: an empty Anki list is a real answer (every linked record missing)', () => {
  assert.equal(deckEntries([R(5, 'B', 'Botany')], [])[0].missing, true)
})

test('defaultDeckPlan: no record names a deck = the active record gets the default name', () => {
  assert.deepEqual(defaultDeckPlan([R(4, 'a', ''), R(9, 'b', '')], 9, 'Invented Default'), { recordId: 9, deck: 'Invented Default' })
  assert.deepEqual(defaultDeckPlan([R(4, 'a', '  ')], '4', ' Invented Default '), { recordId: 4, deck: 'Invented Default' })
})
test('defaultDeckPlan: nothing to do when any record has a deck, no records, no active record, or no name', () => {
  assert.equal(defaultDeckPlan([R(4, 'a', ''), R(9, 'b', 'Botany')], 4, 'X'), null) // a deck exists: never a second default
  assert.equal(defaultDeckPlan([], 1, 'X'), null) // the placeholder only (no records read): never written
  assert.equal(defaultDeckPlan(null, 1, 'X'), null)
  assert.equal(defaultDeckPlan([R(4, 'a', '')], 5, 'X'), null)
  assert.equal(defaultDeckPlan([R(4, 'a', '')], 4, ''), null)
})
