// Checks for src/features/legends/exam/examStore.js (plan D3.4). Built-ins only: node --test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pickKey, shapePick, notePicks, createPickStore } from '../../../src/features/legends/exam/examStore.js'

// An in-memory stand-in for featureStore: read -> { ok, value }, write -> boolean.
function fakeStore(initial = {}) {
  const data = { ...initial }
  const log = []
  return {
    data, log, failRead: false, failWrite: false, delay: 0,
    async read(key) { log.push(['read', key]); if (this.delay) await new Promise((r) => setTimeout(r, this.delay)); return this.failRead ? { ok: false, value: null } : { ok: true, value: key in data ? structuredClone(data[key]) : null } },
    async write(key, value) { log.push(['write', key]); if (this.failWrite) return false; data[key] = structuredClone(value); return true },
  }
}

test('pickKey cleans the mode like the map key and names the domain number', () => {
  assert.equal(pickKey(1712345, 3), 'xq-pick-1712345-d3')
  assert.equal(pickKey('My Mode!', '2'), 'xq-pick-mymode-d2')
  assert.equal(pickKey(null, 1), 'xq-pick-default-d1')
  assert.equal(pickKey('***', 5), 'xq-pick-default-d5')
  assert.equal(pickKey(7, 0), null)
  assert.equal(pickKey(7, 'x'), null)
  assert.equal(pickKey(7, 2.5), null)
})

test('shapePick keeps only own string slot orders of 0-9a-f, at most 16 characters', () => {
  assert.deepEqual(shapePick(null), { v: 1, cards: {} })
  assert.deepEqual(shapePick({ v: 1, cards: { a: '38a', b: 5, c: 'xyz', d: '', e: '0123456789abcdef0' } }), { v: 1, cards: { a: '38a', d: '' } })
  assert.deepEqual(shapePick('junk'), { v: 1, cards: {} })
  assert.deepEqual(shapePick({ cards: { a: '1' } }), { v: 1, cards: { a: '1' } })
  const proto = JSON.parse('{"v":1,"cards":{"__proto__":"12","ok":"3"}}')
  const s = shapePick(proto)
  // a "__proto__" card id is dropped (never an item id), the rest kept
  assert.deepEqual(Object.keys(s.cards), ['ok'])
  assert.equal(s.cards.ok, '3')
})

test('shapePick: a file from a newer format (v > 1) is NOT readable (null)', () => {
  assert.equal(shapePick({ v: 2, cards: {} }), null)
})

test('notePicks moves each picked slot to the end of its card order', () => {
  const s = { v: 1, cards: { c1: '012', c2: '5' } }
  const out = notePicks(s, { c1: [0], c3: [10, 2] })
  assert.deepEqual(out, { v: 1, cards: { c1: '120', c2: '5', c3: 'a2' } })
  assert.deepEqual(s, { v: 1, cards: { c1: '012', c2: '5' } })
  assert.equal(notePicks(s, {}), s)
})

test('updatePick reads fresh, applies fn, writes the shaped result', async () => {
  const st = fakeStore({ 'xq-pick-7-d1': { v: 1, cards: { c1: '01' } } })
  const ps = createPickStore(st)
  const out = await ps.updatePick(7, 1, (cur) => notePicks(cur, { c1: [0] }))
  assert.deepEqual(out, { v: 1, cards: { c1: '10' } })
  assert.deepEqual(st.data['xq-pick-7-d1'], { v: 1, cards: { c1: '10' } })
  assert.deepEqual(st.log.map((x) => x[0]), ['read', 'write'])
})

test('updatePick: same object back = no write; failed read = no write, undefined', async () => {
  const st = fakeStore()
  const ps = createPickStore(st)
  const same = await ps.updatePick(7, 1, (cur) => cur)
  assert.deepEqual(same, { v: 1, cards: {} })
  assert.ok(!st.log.some((x) => x[0] === 'write'))
  st.failRead = true
  assert.equal(await ps.updatePick(7, 1, () => ({ v: 1, cards: { c: '1' } })), undefined)
  assert.ok(!st.log.some((x) => x[0] === 'write'))
})

test('updatePick: a newer-format file is never written over', async () => {
  const st = fakeStore({ 'xq-pick-7-d1': { v: 2, cards: {} } })
  const ps = createPickStore(st)
  assert.equal(await ps.updatePick(7, 1, () => ({ v: 1, cards: { c: '1' } })), undefined)
  assert.deepEqual(st.data['xq-pick-7-d1'], { v: 2, cards: {} })
})

test('updatePick: failed write, bad domain or a throwing fn resolve undefined and never reject', async () => {
  const st = fakeStore(); st.failWrite = true
  const ps = createPickStore(st)
  assert.equal(await ps.updatePick(7, 1, () => ({ v: 1, cards: { c: '1' } })), undefined)
  assert.equal(await ps.updatePick(7, 0, () => ({ v: 1, cards: {} })), undefined)
  st.failWrite = false
  assert.equal(await ps.updatePick(7, 1, () => { throw new Error('boom') }), undefined)
  // the queue keeps working after a failure
  assert.deepEqual(await ps.updatePick(7, 1, () => ({ v: 1, cards: { c: '2' } })), { v: 1, cards: { c: '2' } })
})

test('updatePick calls are serialized: each sees the previous write', async () => {
  const st = fakeStore(); st.delay = 5
  const ps = createPickStore(st)
  const a = ps.updatePick(7, 1, (cur) => notePicks(cur, { c: [1] }))
  const b = ps.updatePick(7, 1, (cur) => notePicks(cur, { c: [2] }))
  await Promise.all([a, b])
  assert.deepEqual(st.data['xq-pick-7-d1'], { v: 1, cards: { c: '12' } })
})

test('loadPick: shaped value, or null on a failed read or a newer format', async () => {
  const st = fakeStore({ 'xq-pick-7-d2': { v: 1, cards: { c: '3', bad: 9 } } })
  const ps = createPickStore(st)
  assert.deepEqual(await ps.loadPick(7, 2), { v: 1, cards: { c: '3' } })
  assert.deepEqual(await ps.loadPick(7, 3), { v: 1, cards: {} })
  st.failRead = true
  assert.equal(await ps.loadPick(7, 2), null)
})
