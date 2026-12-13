// Spec for deckMigration.js (pure). First written as failing tests (2026-12-13); rule revised the same day after the
// owner's review: match an existing Anki deck by the record's name first, remove a record holding nothing (a level
// alone is nothing), never invent "name 2" decks, never make a deck for a removed record.
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { planDeckMigration, MIGRATION_MARK } from './deckMigration.js'

const R = (id, name, ankiDeck) => ({ id, name, ankiDeck, type: 'language' })
const links = (p) => p.links.map(({ recordId, deck, made }) => (made ? { recordId, deck, made } : { recordId, deck }))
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
  assert.deepEqual(p, { done: true, remove: [], links: [], unlink: [], merges: [], report: [] })
})

test('a shared deck keeps the most used record; one holding nothing is removed; one with use gets a deck of its own name', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.equal(p.done, false)
  assert.deepEqual(p.remove, [1])
  assert.deepEqual(links(p), [{ recordId: 9, deck: 'Wrong Link', made: true }])
  assert.deepEqual(p.unlink, [])
})

test('FIRST an existing Anki deck with the record\'s name (any case): linked, Anki\'s spelling kept, nothing made', () => {
  const r = [R(1, 'Spanish', 'Shared'), R(2, 'american english', 'Shared')]
  const p = planDeckMigration(r, { usage: { 1: { chats: 5 }, 2: { chats: 1 } }, ankiDecks: ['Shared', 'American English'] })
  assert.deepEqual(links(p), [{ recordId: 2, deck: 'American English' }])
  assert.deepEqual(p.remove, [])
})

test('an existing deck of that name is linked even for a record holding nothing (its own deck beats removal)', () => {
  const r = [R(1, 'Spanish', 'Shared'), R(2, 'Grammar', 'Shared')]
  const p = planDeckMigration(r, { usage: { 1: { chats: 5 }, 2: {} }, ankiDecks: ['Shared', 'Grammar'] })
  assert.deepEqual(links(p), [{ recordId: 2, deck: 'Grammar' }])
  assert.deepEqual(p.remove, [])
})

test('a record holding only a level (no chats, notes, map) is removed even when its settings differ', () => {
  const r = [{ ...R(1, 'Spanish', 'Shared'), description: 'A' }, { ...R(2, 'Level Only', 'Shared'), description: 'B', studyRules: { questionsPerCard: 3 } }]
  const p = planDeckMigration(r, { usage: { 1: { chats: 2 }, 2: {} }, ankiDecks: ['Shared'] })
  assert.deepEqual(p.remove, [2])
  assert.deepEqual(p.links, [])
  assert.deepEqual(p.merges, [{ from: 2, to: 1 }])
})

test('NEVER a "name 2" deck: a name another record holds means no deck (unlink), never a numbered copy', () => {
  const r = [R(1, 'Keep', 'D'), R(2, 'Chess', 'D'), R(3, 'Other', 'Chess')]
  const p = planDeckMigration(r, { usage: { 1: { chats: 9 }, 2: { chats: 1 }, 3: { chats: 1 } }, ankiDecks: ['D', 'Chess'] })
  assert.deepEqual(p.links, [])
  assert.deepEqual(p.unlink, [2])
})

test('two records wanting one name: the first takes it, the second keeps no deck', () => {
  const r = [R(1, 'Keep', 'D'), R(2, 'chess', 'D'), R(3, 'Chess', 'D')]
  const p = planDeckMigration(r, { usage: { 1: { chats: 9 }, 2: { chats: 1 }, 3: { chats: 1 } }, ankiDecks: ['D'] })
  assert.deepEqual(links(p), [{ recordId: 2, deck: 'chess', made: true }])
  assert.deepEqual(p.unlink, [3])
})

test('a record whose name gives no deck name (blank) keeps no deck', () => {
  const p = planDeckMigration([R(1, 'Keep', 'D'), R(2, '   ', 'D')], { usage: { 1: { chats: 9 }, 2: { chats: 1 } }, ankiDecks: ['D'] })
  assert.deepEqual(p.unlink, [2])
})

test('a deck name from a record name: trimmed, NFC, never a subdeck path', () => {
  const r = [R(1, 'Keep', 'Geo'), R(2, 'Rocks::Hard', 'Geo'), R(3, 'Café ', 'Geo')]
  const p = planDeckMigration(r, { usage: { 1: { chats: 9 }, 2: { chats: 1 }, 3: { chats: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(links(p), [{ recordId: 2, deck: 'Rocks Hard', made: true }, { recordId: 3, deck: 'Café', made: true }])
})

test('records with no deck and records that own their deck are untouched', () => {
  const p = planDeckMigration([R(4, 'Chess', 'Chess'), R(6, 'Drafts', '')], { meta: {}, usage, ankiDecks: ['Chess'] })
  assert.deepEqual([p.remove, p.links, p.unlink], [[], [], []])
})

test('the report has one plain line per decision (kept in the marker, never shown), no dashes', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.equal(p.report.length, 3)
  assert.ok(p.report.every((l) => !/[–—]/.test(l)))
})

test('Anki list unknown (null): refuse to plan (no decisions on a failed read)', () => {
  const p = planDeckMigration(recs, { meta: {}, usage, ankiDecks: null })
  assert.deepEqual(p, { done: false, blocked: 'ankiUnknown', remove: [], links: [], unlink: [], merges: [], report: [] })
})

test('a parked course or adventure counts as use: never removed', () => {
  const u = { ...usage, 1: { chats: 0, map: false, knowledge: 0, parked: true } }
  const p = planDeckMigration(recs, { meta: {}, usage: u, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(p.remove, [])
})

test('the input records are not changed', () => {
  const copy = JSON.parse(JSON.stringify(recs))
  planDeckMigration(recs, { meta: {}, usage, ankiDecks: ['Vocab', 'Chess'] })
  assert.deepEqual(recs, copy)
})

// Invented: shared decks, one record per kind of use, ids as numbers AND strings (older installs).
const mixed = [
  { id: 10, name: 'Hawks', ankiDeck: 'Birds' }, { id: '11', name: 'Owls', ankiDeck: 'birds' }, { id: 12, name: 'Wrens', ankiDeck: 'Birds' },
  { id: 20, name: 'Oaks', ankiDeck: 'Trees' }, { id: 21, name: 'Elms', ankiDeck: 'Trees' },
  { id: 30, name: 'Solo', ankiDeck: 'Rocks' }, { id: 31, name: 'Nodeck', ankiDeck: '' }, null, { id: 32, name: 'Odd', ankiDeck: 42 },
  { id: 40, name: 'Solo', ankiDeck: 'Sand' }, { id: 41, name: 'Dunes', ankiDeck: 'Sand' },
]
const mixedUse = { 10: { chats: 3 }, 11: { map: true }, 12: {}, 20: {}, 21: {}, 30: { chats: 1 }, 40: { chats: 2 }, 41: { chats: 1 } }
const decksNow = ['Birds', 'Trees', 'Rocks', 'Sand', 'Dunes']
const apply = (list, steps) => list.filter((r) => !(r && steps.some((s) => s.kind === 'remove' && String(s.id) === String(r.id))))
  .map((r) => {
    const s = r && steps.find((x) => x.kind !== 'remove' && String(x.id) === String(r.id))
    return s ? { ...r, ankiDeck: s.kind === 'unlink' ? '' : s.deck } : r
  })
const stepsOf = (plan) => [...plan.remove.map((id) => ({ kind: 'remove', id })), ...plan.links.map((n) => ({ kind: 'link', id: n.recordId, deck: n.deck })), ...plan.unlink.map((id) => ({ kind: 'unlink', id }))]
const finalOf = (list) => list.filter(Boolean).map((r) => `${r.id}:${String(r.ankiDeck).toLowerCase()}`).sort()

test('odd records (no deck, null, a number for a deck, string ids) never break the plan and are left alone', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  const touched = stepsOf(plan).map((s) => String(s.id))
  assert.ok(!touched.some((id) => ['30', '31', '32'].includes(id)))
})

test('unsure (a chat could not be read): nothing is removed', () => {
  const sure = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  assert.ok(sure.remove.length > 0)
  const unsure = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow, unsure: true })
  assert.deepEqual(unsure.remove, [])
})

test('CONVERGENT: after ANY part of the move was saved (a crash), planning again finishes the same move', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  const steps = stepsOf(plan)
  assert.ok(steps.length >= 4)
  const full = finalOf(apply(mixed, steps))
  for (let mask = 0; mask < (1 << steps.length); mask++) {
    const half = apply(mixed, steps.filter((_, i) => mask & (1 << i)))
    const again = planDeckMigration(half, { usage: mixedUse, ankiDecks: decksNow })
    const end = apply(half, stepsOf(again))
    assert.deepEqual(finalOf(end), full, `mask ${mask}`)
    const third = planDeckMigration(end, { usage: mixedUse, ankiDecks: decksNow })
    assert.equal(stepsOf(third).length, 0)
  }
})

test('a record with any use is never removed', () => {
  const plan = planDeckMigration(mixed, { usage: mixedUse, ankiDecks: decksNow })
  for (const id of plan.remove) {
    const u = mixedUse[id] || {}
    assert.ok(!(u.chats || u.knowledge || u.map || u.parked || u.stores), `removed ${id}`)
  }
})

const S = (id, name, deck, extra = {}) => ({ id, name, ankiDeck: deck, type: 'general', description: 'Rocks', studyRules: { questionsPerCard: 1 }, ...extra })
test('a record holding per-record progress (raid, practice, gym files) is never removed', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 1 }, 2: { stores: 2 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [])
  assert.ok(p.report[0].includes('Pebbles'))
})
test('a record with no usage reading (its id unknown to the server) is never removed', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.remove, [])
})
test('the ACTIVE record keeps the deck, even with less use', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'Geo')], { usage: { 1: { chats: 3 }, 2: {} }, ankiDecks: ['Geo'], activeId: 2 })
  assert.ok(p.report[0].includes('Pebbles'))
  assert.deepEqual(p.remove, [])
  assert.deepEqual(links(p), [{ recordId: 1, deck: 'Stones', made: true }])
})
test('a link records which deck its cards stay in', () => {
  const p = planDeckMigration([S(1, 'Stones', 'Geo'), S(2, 'Pebbles', 'geo')], { usage: { 1: { chats: 1 }, 2: { chats: 1 } }, ankiDecks: ['Geo'] })
  assert.deepEqual(p.links, [{ recordId: 2, deck: 'Pebbles', from: 'geo', made: true }])
})
