// A name-it deck: a wrong option the question itself names (rules out) is no choice at all. Invented rivers.
import { describe, it, expect } from 'vitest'
import { dropOptionsNamedInQuestion } from './choicePool.js'

describe('options the question already names', () => {
  const opts = ['Silverrun', 'Greywater', 'Redfork', 'Bluemouth']
  it('drops a wrong option named in the question, keeps the right one', () => {
    const q = 'A classmate says the Greywater has the biggest delta here. Which river really does?'
    expect(dropOptionsNamedInQuestion(opts, 'Silverrun', q)).toEqual(['Silverrun', 'Redfork', 'Bluemouth'])
  })
  it('matches whole words only, accents and case aside', () => {
    expect(dropOptionsNamedInQuestion(['Sílverrun', 'Red', 'Blue', 'Green'], 'Sílverrun', 'Which river is reddish?')).toHaveLength(4)
    expect(dropOptionsNamedInQuestion(['Sílverrun', 'Red', 'Blue', 'Green'], 'Sílverrun', 'Not the RED one, so which?')).toEqual(['Sílverrun', 'Blue', 'Green'])
  })
  it('never leaves fewer than 3 options (an "A or B?" question keeps its pair) and never drops the right one', () => {
    expect(dropOptionsNamedInQuestion(['Silverrun', 'Greywater'], 'Silverrun', 'Silverrun or Greywater?')).toEqual(['Silverrun', 'Greywater'])
    expect(dropOptionsNamedInQuestion(opts, 'Silverrun', 'Greywater, Redfork or Silverrun: which floods yearly?')).toEqual(opts)
    expect(dropOptionsNamedInQuestion(opts, 'Silverrun', '')).toEqual(opts)
  })
})
