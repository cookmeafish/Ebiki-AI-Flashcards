// Edge cases for src/features/legends/exam/bank.js found in review. Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pickSlot, pickSpare, eligibleSlots } from '../../../src/features/legends/exam/bank.js'

test('duplicates in eligible count once: the most recent slot is never returned', () => {
  for (const r of [0, 0.5, 0.99]) assert.equal(pickSlot([2, 2, 1], '12', () => r), 1)
  // 3 unique eligible -> last-1 rule, not last-3: 3 and 4 allowed, 5 (most recent) never
  for (const r of [0, 0.5, 0.99]) assert.notEqual(pickSlot([3, 3, 4, 5], '345', () => r), 5)
  assert.equal(pickSlot([3, 3, 4, 5], '345', () => 0), 3)
  assert.equal(pickSlot([3, 3, 4, 5], '345', () => 0.99), 4)
  // never-asked candidates are unique too
  assert.equal(pickSlot([7, 7, 8], '', () => 0.99), 8)
})

test('rand() returning exactly 1 still returns a slot (index clamped)', () => {
  assert.equal(pickSlot([3, 4, 5], '345', () => 1), 4)
  assert.equal(pickSlot([0, 1, 2], '', () => 1), 2)
  assert.equal(pickSpare([0, 1, 2], '', 0, () => 1), 2)
})

test('upper-case order characters are read like lower case', () => {
  assert.equal(pickSlot([10, 11], 'A', () => 0), 11)
})

test('eligibleSlots never lists a slot twice', () => {
  assert.deepEqual(eligibleSlots('d1d1', {}, { reported: [] }), [0, 1])
})
