// Spec for deckMigration.js (pure). Written as failing tests first (2026-12-13).
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { planDeckMigration, MIGRATION_MARK } from './deckMigration.js'

const R = (id, name, ankiDeck) => ({ id, name, ankiDeck, type: 'language' })
const nd = (p) => p.newDecks.map(({ from, ...x }) => x) // eslint-disable-line no-unused-vars
// Invented shape: 3 records share one deck, others own theirs, one has none.
const recs = [
  R(1, 'Generic Words', 'Vocab'),
  R(9, 'Wrong Link', 'Vocab'),
  R(13, 'Main Vocab', 'vocab'),
  R(4, 'Chess', 'Chess'),
  R(6, 'Drafts', ''),
]
const usage = { 1: { chats: 0, map: false, knowledge: 0 }, 9: { chats: 0, map: true, knowledge: 0 }, 13: { chats: 4, map: true, knowledge: 0 }, 4: { chats: 1, map: false, knowledge: 2 } }

test('MIGRATION_MARK is the meta key', () => assert.equal(MIGRATION_MARK, 'deckRecords'))

test('already migrated: nothing to do', () => {
  const p = planDeckMigration(recs, { meta: { deckRecords: 1 }, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(p, { done: true, remove: [], newDecks: [], merges: [], report: [] })
})

test('a shared deck keeps the record with the most use; used others get their own new deck; unused ones are removed', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.equal(p.done, false)
  assert.deepEqual(p.remove, [1])
  assert.deepEqual(nd(p), [{ recordId: 9, deck: 'Wrong Link' }])
})

test('use = chats + knowledge files + a map; a level alone is not use; ties keep the smallest id', () => {
  const two = [R(20, 'B', 'D'), R(10, 'A', 'D')]
  const p = planDeckMigration(two, { meta: {}, usage: { 10: {}, 20: {} }, ankiDecks: ['D'] })
  assert.deepEqual(p.remove, [20])
  assert.deepEqual(p.newDecks, [])
})

test('a new deck name never clashes with an Anki deck or another new deck (case-insensitive, " 2")', () => {
  const list = [R(1, 'Keep', 'D'), R(2, 'chess', 'D'), R(3, 'Chess', 'D')]
  const u = { 1: { chats: 9 }, 2: { chats: 1 }, 3: { chats: 1 } }
  const p = planDeckMigration(list, { meta: {}, usage: u, ankiDecks: ['D', 'Chess'] })
  assert.deepEqual(nd(p), [{ recordId: 2, deck: 'chess 2' }, { recordId: 3, deck: 'Chess 3' }])
})

test('records with no deck and records that own their deck are untouched', () => {
  const p = planDeckMigration([R(4, 'Chess', 'Chess'), R(6, 'Drafts', '')], { meta: {}, usage, ankiDecks: ['Chess'] })
  assert.deepEqual(p.remove, [])
  assert.deepEqual(p.newDecks, [])
})

test('the report has one plain line per decision, naming records and decks', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.equal(p.report.length, 3)
  assert.ok(p.report.some((l) => l.includes('Main Vocab') && l.includes('Vocab')))
  assert.ok(p.report.some((l) => l.includes('Generic Words')))
  assert.ok(p.report.some((l) => l.includes('Wrong Link')))
  assert.ok(p.report.every((l) => !/[–—]/.test(l)))
})

test('Anki list unknown (null): refuse to plan (no decisions on a failed read)', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: null })
  assert.deepEqual(p, { done: false, blocked: 'ankiUnknown', remove: [], newDecks: [], merges: [], report: [] })
})

// Review fixes (2026-12-13): a parked course or adventure is use; new deck names avoid every record's deck, not only
// Anki's; a removed record's name-keyed stores (hooks, grammar notes, Discover) go to the record keeping the deck.
test('a parked course or adventure counts as use: the record gets its own deck instead of being removed', () => {
  const u = { ...usage, 1: { chats: 0, map: false, knowledge: 0, parked: true } }
  const p = planDeckMigration(recs, { meta: {}, usage: u, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(p.remove, [])
  assert.deepEqual(p.newDecks.map((n) => n.recordId).sort(), [1, 9])
})

test('a new deck name never takes a deck another record points at, even one Anki no longer has', () => {
  const r = [R(1, 'Kept', 'Shared'), R(2, 'Gone Deck', 'Shared'), R(3, 'Other', 'Gone Deck')]
  const u = { 1: { chats: 3 }, 2: { chats: 1 }, 3: { chats: 1 } }
  const p = planDeckMigration(r, { meta: {}, usage: u, ankiDecks: ['Shared'] })
  assert.deepEqual(nd(p), [{ recordId: 2, deck: 'Gone Deck 2' }])
})

test('a removed record hands its stores to the record keeping the deck', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(p.merges, [{ from: 1, to: 13 }])
})

test('the input records are not changed', () => {
  const copy = JSON.parse(JSON.stringify(recs))
  planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(recs, copy)
})

// Invented: two shared decks, one record per kind of use, ids as numbers AND strings (older installs).
const mixed = [
  { id: 10, name: 'Hawks', ankiDeck: 'Birds' }, { id: '11', name: 'Owls', ankiDeck: 'birds' }, { id: 12, name: 'Wrens', ankiDeck: 'Birds' },
  { id: 20, name: 'Oaks', ankiDeck: 'Trees' }, { id: 21, name: 'Elms', ankiDeck: 'Trees' },
  { id: 30, name: 'Solo', ankiDeck: 'Rocks' }, { id: 31, name: 'Nodeck', ankiDeck: '' }, null, { id: 32, name: 'Odd', ankiDeck: 42 },
]
const mixedUse = { 10: { chats: 3 }, 11: { map: true }, 12: {}, 20: {}, 21: {}, 30: { chats: 1 } }
const decksNow = ['Birds', 'Trees', 'Rocks']
// Applies the chosen steps of a plan the way the save does (removals, new decks), giving the records left on disk.
const apply = (list, plan, steps) => list.filter((r) => !(r && steps.some((s) => s.kind === 'remove' && String(s.id) === String(r.id))))
  .map((r) => { const s = r && steps.find((x) => x.kind === 'deck' && String(x.recordId) === String(r.id)); return s ? { ...r, ankiDeck: s.deck } : r })
const stepsOf = (plan) => [...plan.remove.map((id) => ({ kind: 'remove', id })), ...plan.newDecks.map((n) => ({ kind: 'deck', ...n }))]
const finalOf = (list) => list.filter(Boolean).map((r) => `${r.id}:${String(r.ankiDeck).toLowerCase()}`).sort()

test('odd records (no deck, null, a number for a deck, string ids) never break the plan and are left alone', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  assert.ok(!plan.remove.some((id) => ['30', '31', '32'].includes(String(id))))
  assert.ok(!plan.newDecks.some((n) => ['30', '31', '32'].includes(String(n.recordId))))
})

test('unsure (a chat could not be read): nothing is removed, would-be removals get their own deck', () => {
  const sure = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  assert.ok(sure.remove.length > 0)
  const unsure = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow, unsure: true })
  assert.deepEqual(unsure.remove, [])
  assert.equal(unsure.newDecks.length, sure.newDecks.length + sure.remove.length)
})

test('CONVERGENT: after ANY part of the move was saved (a crash), planning again finishes the same move', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  const steps = stepsOf(plan)
  const full = finalOf(apply(mixed, plan, steps))
  for (let mask = 0; mask < (1 << steps.length); mask++) {
    const done = steps.filter((_, i) => mask & (1 << i))
    const half = apply(mixed, plan, done)
    // a new deck the move made may exist in Anki already (made right after the save)
    const decks = [...decksNow, ...done.filter((s) => s.kind === 'deck').map((s) => s.deck)]
    const again = planDeckMigration(half, { usage: mixedUse, ankiDecks: decks })
    const end = finalOf(apply(half, again, stepsOf(again)))
    assert.deepEqual(end, full, `mask ${mask}`)
    // and a third plan has nothing left to do
    const third = planDeckMigration(apply(half, again, stepsOf(again)), { usage: mixedUse, ankiDecks: decks })
    assert.equal(third.remove.length + third.newDecks.length, 0)
  }
})

test('a record with any use is never removed, whatever the order of the save', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  for (const id of plan.remove) {
    const u = mixedUse[id] || {}
    assert.ok(!(u.chats || u.knowledge || u.map || u.parked), `removed ${id}`)
  }
})

// Review fixes (2026-12-13): a record is removed only when it is provably an unused, identical copy.
const S = (id, name, deck, extra = {}) => ({ id, name, ankiDeck: deck, type: 'general', description: 'Rocks', studyRules: { questionsPerCard: 1 }, ...extra })
test('a record holding per-record progress (raid, practice, gym files) is never removed', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 1 }, 2: { stores: 2 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [])
  assert.ok(p.report[0].includes('Pebbles')) // the record with progress keeps the deck
  assert.deepEqual(p.newDecks.map((n) => n.recordId), [1])
  const q = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 5 }, 2: { stores: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(q.remove, []) // only raid/gym files, beside a busier keeper: still kept
  assert.deepEqual(q.newDecks.map((n) => n.recordId), [2])
})
test('a record with no usage reading (its id unknown to the server) is never removed', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [])
})
test('the ACTIVE record keeps the deck, even with less use', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 3 }, 2: {} }, ankiDecks: ['Geo'], activeId: 2 })
  assert.ok(p.report[0].includes('Pebbles'))
  assert.deepEqual(p.newDecks.map((n) => n.recordId), [1])
  assert.deepEqual(p.remove, [])
})
test('an unused record whose teaching settings differ from the keeper is kept (own deck), never removed', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo', { description: 'Minerals in depth' })], { usage: { 1: { chats: 1 }, 2: {} }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [])
  assert.deepEqual(p.newDecks.map((n) => n.recordId), [2])
})
test('an unused record with the same teaching settings as the keeper is removed (AI-made extras do not count)', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo', { chatSuggestions: ['x'] })], { usage: { 1: { chats: 1 }, 2: {} }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [2])
})
test('a new deck name is trimmed, NFC, never empty, never a subdeck path, and clears decks in any Unicode form', () => {
  const recs2 = [S(1, 'Keep', 'Geo'), S(2, '  ', 'Geo'), S(3, 'Rocks::Hard', 'Geo'), S(4, 'Café ', 'Geo')]
  const p = planDeckMigration(recs2, { usage: { 1: { chats: 9 }, 2: { chats: 1 }, 3: { chats: 1 }, 4: { chats: 1 } }, ankiDecks: ['Geo', 'Café'] })
  assert.deepEqual(nd(p), [{ recordId: 2, deck: 'Deck 2' }, { recordId: 3, deck: 'Rocks Hard' }, { recordId: 4, deck: 'Café 2' }])
})
test('a new deck records which deck its cards stay in', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'geo')], { usage: { 1: { chats: 1 }, 2: { chats: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.newDecks, [{ recordId: 2, deck: 'Pebbles', from: 'geo' }])
})
