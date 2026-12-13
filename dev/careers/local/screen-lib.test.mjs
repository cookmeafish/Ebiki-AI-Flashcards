// Task A (local AI): dev/careers/local/screen-lib.mjs, the pure half of the question pre-screen.
// Run: node --test dev/careers/local/screen-lib.test.mjs   (built-ins only, no network, no packages)
import test from 'node:test'
import assert from 'node:assert/strict'
import { questionText, parseVerdict, pendingIds } from './screen-lib.mjs'

const q = {
  id: 'x.1', stem: 'A clerk opens a file.', bullets: ['one', 'two'], artifact: { lines: ['L1', 'L2'] },
  ask: 'Which applies?', explain: 'Because.',
  options: [{ t: 'Alpha', ok: true, why: 'right' }, { t: 'Beta', ok: false, why: 'wrong' }],
}

test('questionText lays out every part in order, marking the correct option', () => {
  assert.equal(questionText(q),
    'Stem: A clerk opens a file.\nBullets: one | two\nExhibit: L1 | L2\nAsk: Which applies?\nOptions:\n' +
    '- [CORRECT] Alpha (why: right)\n- Beta (why: wrong)\nExplanation: Because.')
})

test('questionText leaves out empty bullets and a missing exhibit', () => {
  const t = questionText({ ...q, bullets: [], artifact: null, explain: '' })
  assert.ok(!t.includes('Bullets:'))
  assert.ok(!t.includes('Exhibit:'))
  assert.ok(t.endsWith('Explanation: '))
})

test('parseVerdict reads plain JSON', () => {
  assert.deepEqual(parseVerdict('{"negate":"YES","negate_text":"x","complete":"NO","complete_text":"none","offtype":"NO","offtype_text":"none"}'),
    { negate: 'YES', negate_text: 'x', complete: 'NO', complete_text: 'none', offtype: 'NO', offtype_text: 'none' })
})

test('parseVerdict finds the JSON object inside surrounding prose or a code fence', () => {
  const v = parseVerdict('Here you go:\n```json\n{"negate":"NO","negate_text":"none","complete":"YES","complete_text":"only","offtype":"NO","offtype_text":"none"}\n```')
  assert.equal(v.complete, 'YES')
  assert.equal(v.complete_text, 'only')
})

test('parseVerdict upper-cases yes/no and maps anything else to empty', () => {
  const v = parseVerdict('{"negate":"yes","complete":"maybe","offtype":"no"}')
  assert.equal(v.negate, 'YES')
  assert.equal(v.complete, '')
  assert.equal(v.offtype, 'NO')
  assert.equal(v.negate_text, '')
})

test('parseVerdict never throws: unreadable text gives all-empty fields', () => {
  assert.deepEqual(parseVerdict('not json at all'),
    { negate: '', negate_text: '', complete: '', complete_text: '', offtype: '', offtype_text: '' })
  assert.deepEqual(parseVerdict(''), parseVerdict('not json at all'))
})

test('pendingIds keeps order and skips ids already answered with a verdict', () => {
  const qs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
  const done = ['{"id":"a","negate":"NO"}', '', '{"id":"c","negate":""}', 'garbage']
  // c has an empty verdict (the call failed), so it is pending again; a broken line is ignored.
  assert.deepEqual(pendingIds(qs, done), ['b', 'c'])
})

test('parseVerdict skips a stray brace or quote in the prose before the real object', () => {
  assert.equal(parseVerdict('see { oops then {"negate":"YES"}').negate, 'YES')
  assert.equal(parseVerdict('He said "hi, then {"negate":"NO","negate_text":"none"}').negate, 'NO')
})

test('questionText never throws on a missing question or option, and shows a missing stem as empty', () => {
  assert.doesNotThrow(() => questionText(null))
  assert.ok(questionText({ ask: 'A?', options: [null] }).startsWith('Stem: \n'))
})

test('questionText never throws when options is not a list', () => {
  assert.doesNotThrow(() => questionText({ stem: 'S', ask: 'A?', options: 5 }))
  assert.doesNotThrow(() => questionText({ stem: 'S', ask: 'A?', options: { a: 1 } }))
  assert.ok(questionText({ stem: 'S', ask: 'A?', options: 5 }).includes('Options:'))
})

test('parseVerdict stays fast on a long reply full of unmatched braces', () => {
  const t0 = Date.now()
  assert.equal(parseVerdict('{'.repeat(100000)).negate, '')
  assert.ok(Date.now() - t0 < 500, 'took ' + (Date.now() - t0) + ' ms')
  assert.equal(parseVerdict('see { oops then {"negate":"YES"}').negate, 'YES')
})
