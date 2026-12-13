// Checks for src/features/legends/exam/courseQuiz.js, lesson planning (plan D3.5, D4.1). Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { planLessonQuiz, objectiveOf, completedLessons } from '../../../src/features/legends/exam/courseQuiz.js'

const it = (id, extra = {}) => ({ id, kind: 'term', front: `F ${id}`, back: `B ${id}`, seen: 0, right: 0, ...extra })
const lesson = (id, itemIds, extra = {}) => ({ id, kind: 'learn', section: '9.2', status: 'open', stars: 0, itemIds, ...extra })
// Objective 9.2: lessons L1 (done), L2 (done), L3 (the one played). Item ids carry the objective: i9-2-*.
const area = () => ({
  id: 'demo-d9',
  items: [it('i9-2-a', { seen: 4, right: 1 }), it('i9-2-b', { seen: 2, right: 2 }), it('i9-2-c', { seen: 3, right: 0 }), it('i9-2-d'), it('i9-2-e'),
    it('i9-2-brief', { kind: 'brief' }), it('i9-3-z', { seen: 1, right: 0 })],
  nodes: [
    lesson('L1', ['i9-2-brief', 'i9-2-a', 'i9-2-b'], { status: 'done', stars: 2 }),
    lesson('L2', ['i9-2-c'], { status: 'done', stars: 3 }),
    lesson('L3', ['i9-2-d', 'i9-2-e']),
    lesson('M1', ['i9-3-z'], { section: '9.3', status: 'done', stars: 1 }),
  ],
})
const SLOTS = 'd1d1s1s1S1S1S2S1A1Sn'
const manifest = () => ({ objectives: { '9.2': { file: 'q-9-2.json', cards: Object.fromEntries(['a', 'b', 'c', 'd', 'e'].map((k) => [`i9-2-${k}`, { sig: 'x', slots: SLOTS }])) } } })
const zero = () => 0

test('objectiveOf reads the objective from a course item id', () => {
  assert.equal(objectiveOf('i9-2-4be07a13'), '9.2')
  assert.equal(objectiveOf('i1-10-abc'), '1.10')
  assert.equal(objectiveOf('acr-x'), null)
  assert.equal(objectiveOf(undefined), null)
})

test('completedLessons counts done lessons across the whole map', () => {
  const a = area()
  assert.equal(completedLessons({ areas: [a, { nodes: [lesson('Q', [], { status: 'done' })] }] }), 4)
  assert.equal(completedLessons(null), 0)
})

test('a lesson asks each NEW card once from a level 1 definition slot, then earlier cards of the objective from scenario slots, shakiest first', () => {
  const plan = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: { v: 1, cards: {} }, completed: 0, rand: zero })
  assert.equal(plan.bank, true)
  assert.deepEqual(plan.items.map((x) => [x.item.id, x.role, x.slot]), [
    ['i9-2-d', 'new', 0], ['i9-2-e', 'new', 0],
    // reviews: c (0/3), a (1/4), b (2/2); never the briefing, never another objective
    ['i9-2-c', 'review', 2], ['i9-2-a', 'review', 2], ['i9-2-b', 'review', 2],
  ])
  assert.equal(plan.obj, '9.2')
  // a spare per card, never its planned slot, same kind of slot
  for (const x of plan.items) { assert.notEqual(x.spare, x.slot); assert.ok(x.spare === null || (x.role === 'new' ? [0, 1] : [2, 3]).includes(x.spare)) }
})

test('reviews: at most 4, and only cards of lessons already done in the same objective', () => {
  const a = area()
  a.items.push(it('i9-2-f'), it('i9-2-g'), it('i9-2-h'))
  a.nodes.splice(2, 0, lesson('L2b', ['i9-2-f', 'i9-2-g', 'i9-2-h'], { status: 'done', stars: 1 }))
  const m = manifest(); for (const k of ['f', 'g', 'h']) m.objectives['9.2'].cards[`i9-2-${k}`] = { sig: 'x', slots: SLOTS }
  const plan = planLessonQuiz(a, a.nodes[3], { manifest: m, pick: { v: 1, cards: {} }, completed: 0, rand: zero })
  assert.equal(plan.items.filter((x) => x.role === 'review').length, 4)
  // a lesson not yet done does not feed reviews
  const open = area(); open.nodes[1].status = 'open'
  const p2 = planLessonQuiz(open, open.nodes[2], { manifest: manifest(), pick: { v: 1, cards: {} }, completed: 0, rand: zero })
  assert.ok(!p2.items.some((x) => x.item.id === 'i9-2-c'))
})

test('the pick state steers the slot: never-asked first', () => {
  const plan = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: { v: 1, cards: { 'i9-2-d': '0', 'i9-2-c': '23' } }, completed: 0, rand: zero })
  const by = Object.fromEntries(plan.items.map((x) => [x.item.id, x.slot]))
  assert.equal(by['i9-2-d'], 1)
  // both scenario slots asked: the last-1 rule (2 eligible) avoids the most recent (3)
  assert.equal(by['i9-2-c'], 2)
})

test('reported slots are never planned', () => {
  const plan = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: { v: 1, cards: {} }, reports: { 'i9-2-d': [0] }, completed: 0, rand: zero })
  assert.equal(plan.items[0].slot, 1)
  assert.equal(plan.items[0].spare, null)
})

test('format gate: fewer than 3 lessons done = single pick, no negative stem; 3 or more = up to pick 3 and negatives', () => {
  const early = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: { v: 1, cards: {} }, completed: 2, rand: zero })
  for (const x of early.items) { assert.equal(x.want.pick, 1); assert.equal(x.want.neg, false); assert.equal(x.want.level, 1) }
  const later = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: { v: 1, cards: {} }, completed: 3, rand: zero })
  for (const x of later.items) { assert.equal(x.want.pick, 3); assert.equal(x.want.neg, true); assert.equal(x.want.level, 1) }
  // lessons never use level 2
  assert.deepEqual(early.items[0].want.kinds, ['definition'])
  assert.deepEqual(early.items[2].want.kinds, ['scenario'])
})

test('the whole lesson is NOT bank when its objective has not shipped, or a new card has no usable slot or stale text', () => {
  const none = planLessonQuiz(area(), area().nodes[2], { manifest: { objectives: {} }, pick: null, completed: 0, rand: zero })
  assert.deepEqual(none, { bank: false, reason: 'notShipped', obj: '9.2', items: [] })
  const m = manifest(); m.objectives['9.2'].cards['i9-2-e'].slots = 's1s1----'
  assert.equal(planLessonQuiz(area(), area().nodes[2], { manifest: m, pick: null, completed: 0, rand: zero }).reason, 'noSlot')
  const m2 = manifest(); delete m2.objectives['9.2'].cards['i9-2-d']
  assert.equal(planLessonQuiz(area(), area().nodes[2], { manifest: m2, pick: null, completed: 0, rand: zero }).reason, 'noSlot')
  const st = planLessonQuiz(area(), area().nodes[2], { manifest: manifest(), pick: null, stale: ['i9-2-e'], completed: 0, rand: zero })
  assert.equal(st.bank, false); assert.equal(st.reason, 'stale')
})

test('a REVIEW card without a usable slot (or stale) is left out, the lesson stays bank', () => {
  const m = manifest(); m.objectives['9.2'].cards['i9-2-c'].slots = 'd1d1'
  const plan = planLessonQuiz(area(), area().nodes[2], { manifest: m, pick: null, stale: ['i9-2-a'], completed: 0, rand: zero })
  assert.equal(plan.bank, true)
  assert.deepEqual(plan.items.filter((x) => x.role === 'review').map((x) => x.item.id), ['i9-2-b'])
})

test('a node that is not a lesson, or a lesson with no quizzable card, is not bank', () => {
  const a = area()
  assert.equal(planLessonQuiz(a, { id: 'B', kind: 'boss', itemIds: [] }, { manifest: manifest(), completed: 0, rand: zero }).reason, 'notLesson')
  assert.equal(planLessonQuiz(a, lesson('X', ['i9-2-brief']), { manifest: manifest(), completed: 0, rand: zero }).reason, 'empty')
})

test('pure: map, manifest and pick are not changed', () => {
  const a = area(); const m = manifest(); const p = { v: 1, cards: { 'i9-2-d': '0' } }
  const before = JSON.stringify([a, m, p])
  planLessonQuiz(a, a.nodes[2], { manifest: m, pick: p, completed: 0, rand: zero })
  assert.equal(JSON.stringify([a, m, p]), before)
})
