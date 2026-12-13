// Checks for src/features/legends/exam/cardSync.js (plan D3.6). Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { syncCardText, staleItemIds } from '../../../src/features/legends/exam/cardSync.js'
import { cardSig } from '../../../src/features/legends/exam/examQuestion.js'

const item = (id, front, back, extra = {}) => ({ id, kind: 'concept', front, back, cardNoteId: null, seen: 0, right: 0, ...extra })
const map = () => ({
  version: 2,
  career: { id: 'demo-course' },
  areas: [
    { id: 'a1', title: 'One', items: [
      item('i1', 'Old front', 'Old back', { seen: 4, right: 3, grade: 'good' }),
      item('i2', 'Same', 'Same back'),
      item('i3', 'Added', 'Old added back', { cardNoteId: 99 }),
      item('i4', 'Only in map', 'x'),
    ], nodes: [{ id: 'n1', kind: 'learn', items: ['i1', 'i2'] }] },
    { id: 'a2', title: 'Two', items: [item('j1', 'Other old', 'Other old back')], nodes: [] },
  ],
})
const pkg = {
  id: 'demo-course',
  areas: [
    { id: 'a1', items: [
      { id: 'i1', kind: 'concept', front: 'New front', back: 'New back' },
      { id: 'i2', kind: 'concept', front: 'Same', back: 'Same back' },
      { id: 'i3', kind: 'concept', front: 'Added', back: 'New added back' },
    ] },
    { id: 'a2', items: [{ id: 'j1', kind: 'concept', front: 'Other new', back: 'Other new back' }] },
  ],
}

test('replaces only front and back of changed items in the asked area', () => {
  const m = map()
  const { map: out, changed } = syncCardText(m, pkg, 'a1')
  assert.deepEqual(changed, ['i1'])
  const i1 = out.areas[0].items[0]
  assert.equal(i1.front, 'New front'); assert.equal(i1.back, 'New back')
  assert.equal(i1.seen, 4); assert.equal(i1.right, 3); assert.equal(i1.grade, 'good'); assert.equal(i1.id, 'i1')
  assert.deepEqual(out.areas[0].nodes, m.areas[0].nodes)
})

test('a card the learner added to their deck (cardNoteId) is never changed', () => {
  const { map: out, changed } = syncCardText(map(), pkg, 'a1')
  assert.ok(!changed.includes('i3'))
  assert.equal(out.areas[0].items[2].back, 'Old added back')
})

test('items missing from the package and other areas are untouched', () => {
  const { map: out } = syncCardText(map(), pkg, 'a1')
  assert.equal(out.areas[0].items[3].front, 'Only in map')
  assert.equal(out.areas[1].items[0].front, 'Other old')
})

test('nothing to change returns the SAME map object and no ids', () => {
  const m = map()
  const once = syncCardText(m, pkg, 'a1').map
  const again = syncCardText(once, pkg, 'a1')
  assert.equal(again.map, once)
  assert.deepEqual(again.changed, [])
})

test('the input map is not mutated', () => {
  const m = map(); const before = JSON.stringify(m)
  syncCardText(m, pkg, 'a1')
  assert.equal(JSON.stringify(m), before)
})

test('unknown area, missing package or a map without areas: returned as is', () => {
  const m = map()
  assert.equal(syncCardText(m, pkg, 'nope').map, m)
  assert.equal(syncCardText(m, null, 'a1').map, m)
  assert.deepEqual(syncCardText(m, null, 'a1').changed, [])
  const bare = { version: 1 }
  assert.equal(syncCardText(bare, pkg, 'a1').map, bare)
  assert.equal(syncCardText(null, pkg, 'a1').map, null)
})

test('staleItemIds: area items whose card sig differs from the manifest sig (D3.6 rule 2)', () => {
  const m = map()
  const cards = {
    i1: { sig: cardSig({ front: 'New front', back: 'New back' }) },
    i2: { sig: cardSig({ front: 'Same', back: 'Same back' }) },
    i4: { sig: 'zzz' },
  }
  // i1 differs, i2 matches, i3 has no manifest entry (not judged), i4 differs
  assert.deepEqual(staleItemIds(m, 'a1', cards), ['i1', 'i4'])
  const synced = syncCardText(m, pkg, 'a1').map
  assert.deepEqual(staleItemIds(synced, 'a1', cards), ['i4'])
  assert.deepEqual(staleItemIds(m, 'nope', cards), [])
  assert.deepEqual(staleItemIds(m, 'a1', null), [])
})
