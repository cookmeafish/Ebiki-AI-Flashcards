import { describe, it, expect } from 'vitest'
import { quizProgress } from './quizProgress'

const main = (k) => ({ prompt: `q${k}` })
describe('quizProgress: the count never grows', () => {
  const base = [main(1), main(2), main(3)]
  it('counts the main set alone', () => {
    expect(quizProgress(base, 0)).toMatchObject({ kind: 'main', i: 1, n: 3, done: 0 })
    expect(quizProgress(base, 2, true)).toMatchObject({ kind: 'main', i: 3, n: 3, done: 3 })
  })
  it('keeps the total when missed questions come back at the end', () => {
    const run = [...base, { ...main(1), _retry: true }, { ...main(3), _retry: true }]
    expect(quizProgress(run, 1).n).toBe(3)
    expect(quizProgress(run, 3)).toMatchObject({ kind: 'retry', n: 3, done: 3, ri: 1, rn: 2 })
    expect(quizProgress(run, 4)).toMatchObject({ kind: 'retry', ri: 2, rn: 2 })
  })
  it('labels an inserted question (a fight attack) apart and keeps the main position', () => {
    const run = [main(1), main(2), { prompt: 'attack', _extra: true }, main(3)]
    expect(quizProgress(run, 2)).toMatchObject({ kind: 'extra', i: 2, n: 3, done: 2 })
    expect(quizProgress(run, 3)).toMatchObject({ kind: 'main', i: 3, n: 3 })
  })
  it('survives an empty list', () => {
    expect(quizProgress([], 0)).toMatchObject({ n: 0, done: 0 })
  })
})
