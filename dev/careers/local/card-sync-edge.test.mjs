// Edge cases for src/features/legends/exam/cardSync.js found in review. Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { syncCardText, staleItemIds } from '../../../src/features/legends/exam/cardSync.js'

const area = (items) => ({ areas: [{ id: 'a1', items, nodes: [] }] })
const pkgOf = (items) => ({ areas: [{ id: 'a1', items }] })

test('staleItemIds reads only own keys with a string sig (no inherited constructor/__proto__)', () => {
  const m = area([{ id: 'constructor', front: 'x', back: 'y' }, { id: '__proto__', front: 'x', back: 'y' }, { id: 'toString', front: 'x', back: 'y' }])
  assert.deepEqual(staleItemIds(m, 'a1', {}), [])
  assert.deepEqual(staleItemIds(area([{ id: 'k', front: 'x', back: 'y' }]), 'a1', { k: { sig: 5 } }), [])
  assert.deepEqual(staleItemIds(area([{ id: 'k', front: 'x', back: 'y' }]), 'a1', { k: {} }), [])
})

test('a package item without a string front AND back never overwrites the saved card', () => {
  const m = area([{ id: 'i1', front: 'Kept front', back: 'Kept back', cardNoteId: null }])
  for (const bad of [{ id: 'i1' }, { id: 'i1', front: 'New' }, { id: 'i1', back: 'New' }, { id: 'i1', front: 5, back: 'New' }, { id: 'i1', front: '', back: 'New' }]) {
    const out = syncCardText(m, pkgOf([bad]), 'a1')
    assert.equal(out.map, m)
    assert.deepEqual(out.changed, [])
  }
})

test('cardNoteId 0 or empty string counts as added to the deck (only null/undefined mean not added)', () => {
  // the codebase tests `cardNoteId != null`: any value other than null/undefined means the learner added it
  for (const id of [0, '']) {
    const m = area([{ id: 'i1', front: 'Old', back: 'Old', cardNoteId: id }])
    const out = syncCardText(m, pkgOf([{ id: 'i1', front: 'New', back: 'New' }]), 'a1')
    assert.equal(out.map, m)
  }
  const m = area([{ id: 'i1', front: 'Old', back: 'Old' }])
  assert.deepEqual(syncCardText(m, pkgOf([{ id: 'i1', front: 'New', back: 'New' }]), 'a1').changed, ['i1'])
})
