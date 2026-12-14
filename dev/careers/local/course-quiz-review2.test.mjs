// Second review of src/features/legends/exam/courseQuiz.js. Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { completedLessons, planLessonQuiz } from '../../../src/features/legends/exam/courseQuiz.js'

test('completedLessons never counts acronym-track sets (kind learn, track set, optional)', () => {
  const map = { areas: [{ nodes: [
    { id: 'acr-l1', kind: 'learn', track: 'acr', optional: true, status: 'done', itemIds: [] },
    { id: 'acr-l2', kind: 'learn', track: 'acr', optional: true, status: 'done', itemIds: [] },
    { id: 'acr-l3', kind: 'learn', track: 'acr', optional: true, status: 'done', itemIds: [] },
    { id: 'l1', kind: 'learn', section: '1.1', status: 'done', itemIds: [] },
  ] }] }
  assert.equal(completedLessons(map), 1)
})

test('a null options argument behaves like no options (no TypeError)', () => {
  const r = planLessonQuiz({ items: [], nodes: [] }, { kind: 'learn', itemIds: [] }, null)
  assert.equal(r.bank, false)
  assert.equal(r.reason, 'empty')
})

test('review ties break like weakItems: equal share right -> fewer seen first', () => {
  const items = [
    { id: 'i1-1-new', kind: 'term', seen: 0, right: 0 },
    { id: 'i1-1-aaa', kind: 'term', seen: 4, right: 2 },
    { id: 'i1-1-bbb', kind: 'term', seen: 0, right: 0 },
  ]
  const nodes = [
    { id: 'n1', kind: 'learn', section: '1.1', status: 'done', itemIds: ['i1-1-aaa', 'i1-1-bbb'] },
    { id: 'n2', kind: 'learn', section: '1.1', status: 'open', itemIds: ['i1-1-new'] },
  ]
  const slots = 'd1d1s1s1S1S1'
  const manifest = { objectives: { '1.1': { cards: { 'i1-1-new': { slots }, 'i1-1-aaa': { slots }, 'i1-1-bbb': { slots } } } } }
  const r = planLessonQuiz({ items, nodes }, nodes[1], { manifest, rand: () => 0 })
  assert.equal(r.bank, true, JSON.stringify(r))
  assert.deepEqual(r.items.filter((e) => e.role === 'review').map((e) => e.item.id), ['i1-1-bbb', 'i1-1-aaa'])
})
