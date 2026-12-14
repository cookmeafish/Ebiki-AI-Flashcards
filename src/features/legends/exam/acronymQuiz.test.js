// The acronym track's typed recall (plan docs/plans/2026-11-16-exam-format-questions.md D4.2, form 1): "What does
// <ACR> stand for?", graded by CODE (no AI, no key, no internet). Invented acronyms only.
import { describe, it, expect } from 'vitest'
import { matchExpansion, acronymRecall as recall, acronymJudge, acronymRecallSet as recallSet } from './acronymQuiz.js'
import en from '../../../i18n/locales/en.js'

// The real English wording, filled like the app's t().
const t = (k, vars = {}) => String(en[k] ?? k).replace(/\{(\w+)\}/g, (m, n) => (n in vars ? vars[n] : m))
const acronymRecall = (e) => recall(e, t)
const acronymRecallSet = (items, entries) => recallSet(items, entries, t)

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
    expect(matchExpansion('zonal query protocol extra', ZQP.expansions)).toBe(false)
    expect(matchExpansion('', ZQP.expansions)).toBe(false)
    expect(matchExpansion('   ', ZQP.expansions)).toBe(false)
    expect(matchExpansion(null, ZQP.expansions)).toBe(false)
    expect(matchExpansion('ZQP', ZQP.expansions)).toBe(false)
    expect(matchExpansion('zonal query protocol', [])).toBe(false)
    expect(matchExpansion('zonal query protocol', undefined)).toBe(false)
  })
})

describe('matchExpansion: what a learner means, not how it is spelled (real answers were marked wrong)', () => {
  const AMP = ['Quartz, Kelp & Moss Board']
  it('"and" and "&" are the same, and "and" is optional', () => {
    expect(matchExpansion('Quartz Kelp and Moss Board', AMP)).toBe(true)
    expect(matchExpansion('Quartz, Kelp, and Moss Board', AMP)).toBe(true)
    expect(matchExpansion('Quartz Kelp Moss Board', AMP)).toBe(true)
  })
  it('a note in brackets is never required, and still counts when typed', () => {
    const P = ['Velvet Tide Protocol Shielded (VTP over Kelp)']
    expect(matchExpansion('Velvet Tide Protocol Shielded', P)).toBe(true)
    expect(matchExpansion('velvet tide protocol shielded (vtp over kelp)', P)).toBe(true)
  })
  it('hyphens and joined words, a leading "the", and a final plural do not matter', () => {
    expect(matchExpansion('Pre shared Moss Key', ['Preshared Moss Key'])).toBe(true)
    expect(matchExpansion('Glim-Fi Guarded Access', ['GlimFi Guarded Access'])).toBe(true)
    expect(matchExpansion('The Coral Cipher Standard', ['Coral Cipher Standard'])).toBe(true)
    expect(matchExpansion('Self-sealing Drive', ['Self-sealing Drives'])).toBe(true)
  })
  it('stays strict where it matters: numbers, missing words, other words', () => {
    expect(matchExpansion('Kelp Cipher 5', ['Kelp Cipher 4'])).toBe(false)
    expect(matchExpansion('Kelp Cipher', ['Kelp Cipher 4'])).toBe(false)
    expect(matchExpansion('Quartz Moss Board', AMP)).toBe(false)
    expect(matchExpansion('Glass Access', ['Grass Access'])).toBe(false)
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
  it('a non-array or non-string listed / expansion is ignored, never split into letters', () => {
    const q = acronymRecall({ id: 'acr-q', acronym: 'QB', expansions: ['Quill Box', null, 7], listed: 'ab' })
    expect(q.accepted).toEqual(['Quill Box'])
    expect(q.explanation).toBe('QB stands for Quill Box.')
    expect(acronymRecall({ id: 'acr-q', acronym: 'QB', expansions: [null, ''] })).toBeNull()
  })
  it('without a t() there is no question (features carry no strings)', () => {
    expect(recall(ZQP)).toBeNull()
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
  it('a miss carries no note: QuizRunner already shows the answer and the explanation (once, not three times)', async () => {
    const q = acronymRecall(TWO)
    expect(await acronymJudge(q, 'managed relay')).toEqual({ correct: false })
    expect(q.explanation).toBe('MRK stands for (1) Managed Relay Key, (2) Message Routing Kernel.')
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
