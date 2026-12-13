// Edge cases for src/features/legends/exam/examStore.js found in review. Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createPickStore } from '../../../src/features/legends/exam/examStore.js'

function fakeStore(initial = {}) {
  const data = { ...initial }
  const writes = []
  return {
    data, writes,
    async read(key) { return { ok: true, value: key in data ? structuredClone(data[key]) : null } },
    async write(key, value) { writes.push([key, value]); data[key] = structuredClone(value); return true },
  }
}

test('fn returning nothing, null, a non-object or an array never writes (no wiped history)', async () => {
  for (const bad of [() => undefined, () => null, () => 'x', () => 5, () => [], () => true]) {
    const st = fakeStore({ 'xq-pick-7-d1': { v: 1, cards: { c1: '012' } } })
    const ps = createPickStore(st)
    assert.equal(await ps.updatePick(7, 1, bad), undefined)
    assert.equal(st.writes.length, 0)
    assert.deepEqual(st.data['xq-pick-7-d1'], { v: 1, cards: { c1: '012' } })
  }
})

test('fn returning a newer-format state never writes (no deleted file)', async () => {
  const st = fakeStore({ 'xq-pick-7-d1': { v: 1, cards: { c1: '0' } } })
  const ps = createPickStore(st)
  assert.equal(await ps.updatePick(7, 1, () => ({ v: 2, cards: {} })), undefined)
  assert.equal(st.writes.length, 0)
  assert.deepEqual(st.data['xq-pick-7-d1'], { v: 1, cards: { c1: '0' } })
})

test('a good update after a refused one still works', async () => {
  const st = fakeStore()
  const ps = createPickStore(st)
  await ps.updatePick(7, 1, () => null)
  assert.deepEqual(await ps.updatePick(7, 1, () => ({ v: 1, cards: { c: '3' } })), { v: 1, cards: { c: '3' } })
  assert.equal(st.writes.length, 1)
})
