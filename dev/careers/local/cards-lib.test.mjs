// Task B (local AI): dev/careers/local/cards-lib.mjs, the pure half of the "is this card's example concrete?" read.
// Run: node --test dev/careers/local/cards-lib.test.mjs   (built-ins only, no network, no packages)
import test from 'node:test'
import assert from 'node:assert/strict'
import { latestCardFiles, exampleInput, parseExampleVerdict } from './cards-lib.mjs'

test('latestCardFiles keeps the highest revision per file stem, numerically, sorted by stem', () => {
  const names = ['d2-cards.r9.json', 'd1-cards.r2.json', 'd2-cards.r10.json', 'd1-cards.r7.json', 'd1-extras.r3.json', 'README.md', 'd1-extras.r1.json', 'notes.r2.txt']
  assert.deepEqual(latestCardFiles(names), ['d1-cards.r7.json', 'd1-extras.r3.json', 'd2-cards.r10.json'])
})

test('latestCardFiles of nothing is an empty list', () => {
  assert.deepEqual(latestCardFiles([]), [])
})

test('exampleInput shows term, definition and example on their own lines', () => {
  assert.equal(exampleInput({ term: 'Masking', definition: 'Hides part of a value.', example: 'A receipt shows ****4321.', keyPoints: ['x'] }),
    'Term: Masking\nDefinition: Hides part of a value.\nExample: A receipt shows ****4321.')
})

test('exampleInput turns a missing field into an empty value', () => {
  assert.equal(exampleInput({ term: 'T' }), 'Term: T\nDefinition: \nExample: ')
})

test('parseExampleVerdict reads JSON, also inside prose', () => {
  assert.deepEqual(parseExampleVerdict('{"abstract":"YES","reason":"no actor or system"}'), { abstract: 'YES', reason: 'no actor or system' })
  assert.deepEqual(parseExampleVerdict('Sure: {"abstract":"no","reason":"names a laptop"} done'), { abstract: 'NO', reason: 'names a laptop' })
})

test('parseExampleVerdict never throws and gives empty fields on junk or other values', () => {
  assert.deepEqual(parseExampleVerdict('???'), { abstract: '', reason: '' })
  assert.deepEqual(parseExampleVerdict('{"abstract":"perhaps"}'), { abstract: '', reason: '' })
})

test('latestCardFiles sorts by stem, not by the whole file name', () => {
  assert.deepEqual(latestCardFiles(['a-b.r1.json', 'a.r10.json']), ['a.r10.json', 'a-b.r1.json'])
})
