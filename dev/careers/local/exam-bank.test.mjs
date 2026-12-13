// Checks for src/features/legends/exam/bank.js (plan D3.3/D3.4). Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseSlots, eligibleSlots, pickSlot, pickSpare, notePicked, slotChar, slotOf } from '../../../src/features/legends/exam/bank.js'

const seq = (...vals) => { let i = 0; return () => vals[i++ % vals.length] }

test('slotChar / slotOf map 0-9 and 10-15 to 0-9 and a-f', () => {
  assert.equal(slotChar(0), '0'); assert.equal(slotChar(9), '9'); assert.equal(slotChar(10), 'a'); assert.equal(slotChar(15), 'f')
  assert.equal(slotOf('0'), 0); assert.equal(slotOf('7'), 7); assert.equal(slotOf('a'), 10); assert.equal(slotOf('f'), 15)
  assert.equal(slotOf('z'), -1); assert.equal(slotOf(''), -1)
})

test('parseSlots reads two characters per slot, -- = not shipped', () => {
  const s = parseSlots('d1s1Sna2A3--')
  assert.equal(s.length, 6)
  assert.deepEqual(s[0], { slot: 0, kind: 'definition', level: 1, pick: 1, neg: false })
  assert.deepEqual(s[1], { slot: 1, kind: 'scenario', level: 1, pick: 1, neg: false })
  assert.deepEqual(s[2], { slot: 2, kind: 'scenario', level: 2, pick: 1, neg: true })
  assert.deepEqual(s[3], { slot: 3, kind: 'artifact', level: 1, pick: 2, neg: false })
  assert.deepEqual(s[4], { slot: 4, kind: 'artifact', level: 2, pick: 3, neg: false })
  assert.equal(s[5], null)
})

test('parseSlots: junk pairs are null, odd tail ignored, non-string is []', () => {
  assert.deepEqual(parseSlots('x1d9d1q'), [null, null, { slot: 2, kind: 'definition', level: 1, pick: 1, neg: false }])
  assert.deepEqual(parseSlots(undefined), [])
  assert.deepEqual(parseSlots(42), [])
})

const CODE = 'd1d1s1s1S1S1S2S1A1Sn'
test('eligibleSlots filters by kinds, level, neg and max pick', () => {
  assert.deepEqual(eligibleSlots(CODE, { kinds: ['definition'], level: 1 }), [0, 1])
  assert.deepEqual(eligibleSlots(CODE, { kinds: ['scenario'], level: 1 }), [2, 3])
  // level 2 scenarios, single pick, no negative stems
  assert.deepEqual(eligibleSlots(CODE, { kinds: ['scenario'], level: 2, pick: 1, neg: false }), [4, 5, 7])
  // negative allowed, any pick
  assert.deepEqual(eligibleSlots(CODE, { kinds: ['scenario'], level: 2, neg: true, pick: 3 }), [4, 5, 6, 7, 9])
  // level null = any level; kinds missing = every kind
  assert.deepEqual(eligibleSlots(CODE, { level: null, neg: true, pick: 3 }), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
})

test('eligibleSlots defaults: neg false, pick 1, level any, and skips not-shipped and reported slots', () => {
  assert.deepEqual(eligibleSlots(CODE, {}), [0, 1, 2, 3, 4, 5, 7, 8])
  assert.deepEqual(eligibleSlots('d1--s1', {}), [0, 2])
  assert.deepEqual(eligibleSlots(CODE, { kinds: ['definition', 'scenario'], level: 1 }, { reported: [1, 3] }), [0, 2])
  assert.deepEqual(eligibleSlots('', {}), [])
  assert.deepEqual(eligibleSlots(null, {}), [])
})

test('pickSlot: a never-asked eligible slot first, chosen with rand', () => {
  assert.equal(pickSlot([0, 1, 2, 3], '01', seq(0)), 2)
  assert.equal(pickSlot([0, 1, 2, 3], '01', seq(0.99)), 3)
  assert.equal(pickSlot([0, 1, 2, 3], '', seq(0.5)), 2)
})

test('pickSlot: all asked = random outside the 3 most recent', () => {
  // order oldest first: 4 0 5 1 3 2 ; eligible 0..5 ; last 3 = 1 3 2 ; allowed (eligible order) = 0 4 5
  assert.equal(pickSlot([0, 1, 2, 3, 4, 5], '405132', seq(0)), 0)
  assert.equal(pickSlot([0, 1, 2, 3, 4, 5], '405132', seq(0.99)), 5)
  // slots outside eligible in the order still count as recent? No: only eligible slots' recency matters
  // order 0 1 2 3 7 8 9 (7,8,9 not eligible): the 3 most recent ELIGIBLE are 1 2 3 -> only 0 allowed
  assert.equal(pickSlot([0, 1, 2, 3], '0123789', seq(0.99)), 0)
})

test('pickSlot: 3 or fewer eligible = outside the last 1 only', () => {
  assert.equal(pickSlot([4, 5, 7], '457', seq(0)), 4)
  assert.equal(pickSlot([4, 5, 7], '457', seq(0.99)), 5)
  assert.equal(pickSlot([4, 5], '54', seq(0.3)), 5)
})

test('pickSlot: one eligible returns it; none returns null; live slots read as a-f', () => {
  assert.equal(pickSlot([6], '6', seq(0.5)), 6)
  assert.equal(pickSlot([], '0', seq(0.5)), null)
  assert.equal(pickSlot([10, 11], 'a', seq(0)), 11)
})

test('pickSpare: never the planned slot; null when nothing else', () => {
  assert.equal(pickSpare([0, 1, 2], '', 0, seq(0)), 1)
  assert.equal(pickSpare([0, 1, 2], '12', 0, seq(0)), 1)
  assert.equal(pickSpare([3], '', 3, seq(0)), null)
})

test('notePicked moves each slot to the end once, oldest first, keeps it a string', () => {
  assert.equal(notePicked('', [3]), '3')
  assert.equal(notePicked('3', [3]), '3')
  assert.equal(notePicked('0123', [1]), '0231')
  assert.equal(notePicked('0123', [1, 0]), '2310')
  assert.equal(notePicked(undefined, [10, 2]), 'a2')
  assert.equal(notePicked('012', [null, -1, 99]), '012')
})

test('pure: inputs are not changed', () => {
  const el = [0, 1, 2]; const ord = '01'
  pickSlot(el, ord, seq(0)); pickSpare(el, ord, 0, seq(0))
  assert.deepEqual(el, [0, 1, 2])
})
