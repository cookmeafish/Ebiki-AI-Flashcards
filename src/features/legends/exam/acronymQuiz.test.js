// The acronym track's typed recall (plan docs/plans/2026-11-16-exam-format-questions.md D4.2, form 1): "What does
// <ACR> stand for?", graded by CODE (no AI, no key, no internet). Invented acronyms only.
import { describe, it, expect } from 'vitest'
import { matchExpansion, acronymRecall, acronymJudge, acronymRecallSet } from './acronymQuiz.js'

const ZQP = { id: 'acr-zqp', acronym: 'ZQP', expansions: ['Zonal Query Protocol'] }
const TWO = { id: 'acr-mrk', acronym: 'MRK', expansions: ['Managed Relay Key', 'Message Routing Kernel'] }
const LISTED = { id: 'acr-dgx', acronym: 'DGX', expansions: ['Data Gate Exchange'], listed: ['Digital Gate Exchange'] }

describe('matchExpansion', () => {
  it('accepts an expansion after fold: case, punctuation, extra spaces and full-width forms do not matter', () => {
    expect(matchExpansion('zonal query protocol', ZQP.expansions)).toBe(true)
    expect(matchExpansion('  Zonal-Query   Protocol. ', ZQP.expansions)).toBe(true)
    expect(matchExpansion('ＺＯＮＡＬ query protocol', ZQP.expansions)).toBe(true)
  })
  it('accepts any meaning of a two-meaning acronym', () => {
    expect(matchExpansion('message routing kernel', TWO.expansions)).toBe(true)
    expect(matchExpansion('managed relay key', TWO.expansions)).toBe(true)
  })
  it('refuses a partial, a different or an empty answer, and the acronym itself', () => {
    expect(matchExpansion('zonal query', ZQP.expansions)).toBe(false)
    expect(matchExpansion('zonal query protocols extra', ZQP.expansions)).toBe(false)
    expect(matchExpansion('', ZQP.expansions)).toBe(false)
    expect(matchExpansion('   ', ZQP.expansions)).toBe(false)
    expect(matchExpansion(null, ZQP.expansions)).toBe(false)
    expect(matchExpansion('ZQP', ZQP.expansions)).toBe(false)
    expect(matchExpansion('zonal query protocol', [])).toBe(false)
    expect(matchExpansion('zonal query protocol', undefined)).toBe(false)
  })
})

describe('acronymRecall', () => {
  it('builds a typed QuizRunner question that names the acronym and accepts every expansion plus the listed spelling', () => {
    const q = acronymRecall(LISTED)
    expect(q.kind).toBe('typed')
    expect(q.prompt).toBe('What does DGX stand for?')
    expect(q.accepted).toEqual(['Data Gate Exchange', 'Digital Gate Exchange'])
    expect(q.target).toBe('acr-dgx')
    expect(q.choices).toBeUndefined()
    expect(q.explanation).toBe('DGX stands for Data Gate Exchange.')
  })
  it('a two-meaning acronym lists every meaning in the explanation', () => {
    expect(acronymRecall(TWO).explanation).toBe('MRK stands for (1) Managed Relay Key, (2) Message Routing Kernel.')
  })
  it('never mutates the entry; a broken entry gives null', () => {
    const e = structuredClone(LISTED)
    acronymRecall(e)
    expect(e).toEqual(LISTED)
    for (const bad of [null, undefined, {}, { acronym: 'X', expansions: [] }, { id: 'a', acronym: '', expansions: ['A b'] }, { id: 'a', acronym: 'AB', expansions: 'Ab' }]) {
      expect(acronymRecall(bad)).toBeNull()
    }
  })
})

describe('acronymJudge (QuizRunner judge prop)', () => {
  it('right answer: correct, no note', async () => {
    const r = await acronymJudge(acronymRecall(ZQP), 'Zonal query protocol')
    expect(r).toEqual({ correct: true })
  })
  it('the listed spelling counts as right', async () => {
    expect((await acronymJudge(acronymRecall(LISTED), 'digital gate exchange')).correct).toBe(true)
  })
  it('a miss shows the expansion (never a bare "wrong")', async () => {
    const r = await acronymJudge(acronymRecall(TWO), 'managed relay')
    expect(r.correct).toBe(false)
    expect(r.note).toBe('MRK stands for (1) Managed Relay Key, (2) Message Routing Kernel.')
  })
})

describe('acronymRecallSet', () => {
  it('one question per acronym item, in the items order, from the entries by id; unknown ids and other kinds are skipped; never two of one id', () => {
    const entries = [ZQP, TWO, LISTED]
    const items = [{ id: 'acr-mrk', kind: 'acronym' }, { id: 'acr-zzz', kind: 'acronym' }, { id: 'i1-1-x', kind: 'term' }, { id: 'acr-zqp', kind: 'acronym' }, { id: 'acr-mrk', kind: 'acronym' }]
    expect(acronymRecallSet(items, entries).map((q) => q.target)).toEqual(['acr-mrk', 'acr-zqp'])
  })
  it('empty or missing input gives an empty list', () => {
    expect(acronymRecallSet([], [ZQP])).toEqual([])
    expect(acronymRecallSet(undefined, undefined)).toEqual([])
  })
})
