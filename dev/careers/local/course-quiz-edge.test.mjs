// Edge cases for src/features/legends/exam/courseQuiz.js found in review. Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { planLessonQuiz } from '../../../src/features/legends/exam/courseQuiz.js'

const it = (id, extra = {}) => ({ id, kind: 'term', front: `F ${id}`, back: `B ${id}`, seen: 0, right: 0, ...extra })
const lesson = (id, itemIds, extra = {}) => ({ id, kind: 'learn', section: '9.2', status: 'open', stars: 0, itemIds, ...extra })
const SLOTS = 'd1d1s1s1S1S1S2S1A1Sn'
const man = (ids) => ({ objectives: { '9.2': { cards: Object.fromEntries(ids.map((k) => [k, { sig: 'x', slots: SLOTS }])) } } })
const zero = () => 0

test('shakiest first follows weakItems: an UNSEEN card counts as 0.5, between a card always missed and one always right', () => {
  const area = { items: [it('i9-2-u'), it('i9-2-m', { seen: 3, right: 0 }), it('i9-2-r', { seen: 2, right: 2 }), it('i9-2-n')],
    nodes: [lesson('L1', ['i9-2-u', 'i9-2-r', 'i9-2-m'], { status: 'done' }), lesson('L2', ['i9-2-n'])] }
  const plan = planLessonQuiz(area, area.nodes[1], { manifest: man(['i9-2-u', 'i9-2-m', 'i9-2-r', 'i9-2-n']), completed: 0, rand: zero })
  assert.deepEqual(plan.items.filter((x) => x.role === 'review').map((x) => x.item.id), ['i9-2-m', 'i9-2-u', 'i9-2-r'])
})

test('a card named twice in a lesson is asked once', () => {
  const area = { items: [it('i9-2-a')], nodes: [lesson('L1', ['i9-2-a', 'i9-2-a'])] }
  const plan = planLessonQuiz(area, area.nodes[0], { manifest: man(['i9-2-a']), completed: 0, rand: zero })
  assert.equal(plan.items.length, 1)
})

test('odd inputs never throw: null items, itemIds not a list, reports null, no area items, a node without section', () => {
  const area = { items: [null, it('i9-2-a')], nodes: [lesson('L0', 'i9-2-a', { status: 'done' }), lesson('L1', ['i9-2-a'])] }
  assert.doesNotThrow(() => planLessonQuiz(area, area.nodes[1], { manifest: man(['i9-2-a']), reports: null, completed: 0, rand: zero }))
  assert.doesNotThrow(() => planLessonQuiz({ nodes: [] }, lesson('X', ['i9-2-a']), { manifest: man(['i9-2-a']), completed: 0, rand: zero }))
  assert.doesNotThrow(() => planLessonQuiz(area, lesson('X', 'nope'), { manifest: null, completed: 0, rand: zero }))
  const noSection = { items: [it('i9-2-a'), it('i8-1-z')], nodes: [{ id: 'A', kind: 'learn', status: 'done', itemIds: ['i8-1-z'] }, { id: 'B', kind: 'learn', status: 'open', itemIds: ['i9-2-a'] }] }
  const plan = planLessonQuiz(noSection, noSection.nodes[1], { manifest: man(['i9-2-a', 'i8-1-z']), completed: 0, rand: zero })
  // without a section the objective comes from the item ids: another objective's lesson is never a review source
  assert.ok(!plan.items.some((x) => x.item.id === 'i8-1-z'))
})

test('no em dash anywhere in the file', () => {
  const src = fs.readFileSync(new URL('../../../src/features/legends/exam/courseQuiz.js', import.meta.url), 'utf8')
  assert.ok(!src.includes('—'))
})
