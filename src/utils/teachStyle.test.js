import { describe, it, expect } from 'vitest'
import {
  TEACH_STYLES, SUBJECT_STYLES, shapeTeachStyle, stageOf, deckTeachStyle, deckStyleInfo, teachStylePatch,
  descriptionChangePatch, styleSourceKind, guessTeachStyle, shapeCustomStyle, styleLine, styleOptionsLine,
  styleReviewLine, styleGrading, styleChoiceForm, styleSignature, styleCatalogue, styleSpec, styleGradingRule, styleAppealRule,
  subjectOptionsLine, subjectReviewLine, subjectGradingRule, styleGoalFallback, subjectGoalFallback,
} from './teachStyle.js'
import { cardGoal } from './questionGoal.js'
import { GOALS } from './questionGoal.js'

const DASH = /[—–]/

describe('shapeTeachStyle', () => {
  it('reads model spellings and refuses unknown or newer values', () => {
    expect(shapeTeachStyle(' Scenario. ')).toBe('scenario')
    expect(shapeTeachStyle('WORKED')).toBe('worked')
    expect(shapeTeachStyle('concept')).toBe('') // a goal id, never a style
    expect(shapeTeachStyle('hologram')).toBe('')
    expect(shapeTeachStyle(null)).toBe('')
    expect(shapeTeachStyle({ id: 'exact' })).toBe('')
  })
  it('no style id equals a goal id', () => {
    for (const s of TEACH_STYLES) expect(GOALS).not.toContain(s)
  })
})

describe('the resolver', () => {
  it('a language record is language whatever is stored', () => {
    expect(deckTeachStyle({ type: 'language', teachStyle: 'exact', teachStyleSource: 'user' })).toBe('language')
  })
  it('a valid stored pick wins, with its source', () => {
    expect(deckStyleInfo({ type: 'general', teachStyle: 'worked', teachStyleSource: 'user', description: 'poems' }))
      .toEqual({ id: 'worked', source: 'user', custom: null })
    expect(deckStyleInfo({ teachStyle: 'scenario' }).source).toBe('ai') // no source = Ebi's
  })
  it('a stored language pick on a subject deck is ignored (switched back from a language)', () => {
    expect(deckTeachStyle({ type: 'general', teachStyle: 'language', description: 'Practice for the hiking guide course' })).toBe('general')
  })
  it('a stored custom without a usable custom style falls to the guess', () => {
    expect(deckStyleInfo({ teachStyle: 'custom', customStyle: { early: 'x' }, description: 'chemistry homework' }).id).toBe('worked')
  })
  it('an older deck with nothing stored reads the guess, else general; nothing is written', () => {
    const rec = Object.freeze({ type: 'general', description: 'Bird calls of the northern forest', ankiDeck: 'Nature' })
    expect(deckStyleInfo(rec)).toEqual({ id: 'identify', source: 'guess', custom: null })
    expect(deckStyleInfo({ description: 'misc stuff' })).toEqual({ id: 'general', source: 'default', custom: null })
    expect(deckStyleInfo(null).id).toBe('general')
  })
  it('fuzz: always returns a known style', () => {
    const junk = [undefined, null, 1, 'x', [], {}, { teachStyle: 42 }, { teachStyle: 'custom', customStyle: 'text' },
      { type: 'language' }, { type: 'mystery', teachStyle: '???' }, { description: { a: 1 } }, { teachStyle: 'exact', teachStyleSource: 'robot' }]
    for (const r of junk) expect(TEACH_STYLES).toContain(deckTeachStyle(r))
  })
  it('the deck name counts for the guess (a child deck "Math::Fractions")', () => {
    expect(deckTeachStyle({ ankiDeck: 'Math::Fractions' })).toBe('worked')
  })
})

describe('storing a pick', () => {
  it('stores only valid subject picks', () => {
    expect(teachStylePatch('Scenario', 'ai')).toEqual({ teachStyle: 'scenario', teachStyleSource: 'ai' })
    expect(teachStylePatch('language', 'ai')).toBeNull()
    expect(teachStylePatch('nonsense', 'ai')).toBeNull()
    expect(teachStylePatch('worked', 'robot')).toBeNull()
    expect(teachStylePatch('custom', 'ai', { early: 'a' })).toBeNull()
  })
  it('a changed description drops an Ebi pick, never the learner\'s or a course\'s', () => {
    expect(descriptionChangePatch({ teachStyle: 'worked', teachStyleSource: 'ai' })).toEqual({ teachStyle: undefined, teachStyleSource: undefined, customStyle: undefined })
    expect(descriptionChangePatch({ teachStyle: 'worked', teachStyleSource: 'user' })).toBeNull()
    expect(descriptionChangePatch({ teachStyle: 'scenario', teachStyleSource: 'course' })).toBeNull()
    expect(descriptionChangePatch({ description: 'x' })).toBeNull()
  })
  it('who picked it', () => {
    expect(styleSourceKind({ teachStyle: 'exact', teachStyleSource: 'user' })).toBe('user')
    expect(styleSourceKind({ description: 'algebra' })).toBe('auto')
    expect(styleSourceKind({ type: 'language' })).toBe('auto')
  })
})

describe('the keyword guess (invented descriptions, four locales)', () => {
  const cases = [
    ['Network security exam prep for my certification', 'scenario'],
    ['Pharmacology for the nursing board exam', 'scenario'],
    ['Contract law cases for second year', 'scenario'],
    ['First aid and CPR refresher', 'scenario'],
    ['Private pilot ground school', 'scenario'],
    ['Chess openings I keep forgetting', 'scenario'],
    ['Calculus 2 integration techniques', 'worked'],
    ['Python standard library functions', 'worked'],
    ['Organic chemistry reactions', 'worked'],
    ['Accounting principles, debits and credits', 'worked'],
    ['Music theory: intervals and chords', 'worked'],
    ['Capitals of Africa', 'identify'],
    ['World War I history, key battles', 'identify'],
    ['Wine regions of Europe', 'identify'],
    ['Anatomy of the hand', 'identify'],
    ['Psalms I am learning by heart', 'exact'],
    ['Lines for the school play, word for word', 'exact'],
    ['A sonnet a week to recite', 'exact'],
    // weak words never decide (the review: an analysis deck graded word for word, a physics deck as cases)
    ['Romantic poems: themes and meter', ''],
    ["Ohm's law and circuits", 'worked'],
    ['Morse code letters', ''],
    ['Device driver basics', ''],
    ['Cooking techniques and recipes', ''],
    ['Things I want to remember', ''],
    ['Philosophy of mind', ''],
    // Spanish
    ['Preguntas de medicina interna', 'scenario'],
    ['Álgebra lineal para el examen', 'worked'],
    ['Banderas y capitales del mundo', 'identify'],
    ['Versículos para recitar', 'exact'],
    // Chinese
    ['急救知识', 'scenario'],
    ['高中物理公式', 'worked'],
    ['中国历史朝代', 'identify'],
    ['唐诗背诵', 'exact'],
    // Japanese
    ['看護師国家試験の対策', 'scenario'],
    ['プログラミングの基礎', 'worked'],
    ['日本の歴史の年表', 'identify'],
    ['好きな詩を暗唱する', 'exact'],
  ]
  for (const [d, want] of cases) it(`"${d}" → ${want || 'none'}`, () => expect(guessTeachStyle({ description: d })).toBe(want))
  it('word boundaries: "lawn care" is not law, "a+b" is not A+', () => {
    expect(guessTeachStyle({ description: 'Lawn care for beginners' })).toBe('')
    expect(guessTeachStyle({ description: 'simplify a+b terms' })).toBe('')
  })
  it('exact never comes from a weak word', () => {
    for (const d of ['Quotes from customers about sales', 'Song lyrics I like', 'Definitions for biology'])
      expect(guessTeachStyle({ description: d })).not.toBe('exact')
  })
})

describe('custom styles', () => {
  const reply = {
    name: 'Knot tying', early: 'name the knot from what it does', middle: 'which knot fits this load and rope',
    mature: 'what fails if this knot is tied wrong', hint: 'the family of knots', options: 'other knots of the same family',
    grading: 'meaning', trap: 'two knots both hold', choiceOnly: 'pick the knot for the job',
  }
  it('shapes a stubbed reply for an invented topic and stores it', () => {
    const c = shapeCustomStyle(reply)
    expect(c.name).toBe('Knot tying')
    expect(teachStylePatch('custom', 'ai', reply)).toEqual({ teachStyle: 'custom', teachStyleSource: 'ai', customStyle: c })
    expect(deckStyleInfo({ teachStyle: 'custom', teachStyleSource: 'ai', customStyle: c })).toEqual({ id: 'custom', source: 'ai', custom: c })
  })
  it('junk gives null (general)', () => {
    for (const j of [null, 'text', [], {}, { early: 'x' }, { name: 'n', early: 'abcde' }]) expect(shapeCustomStyle(j)).toBeNull()
  })
  it('caps, strips dashes, closes the grading list, fills from general', () => {
    const c = shapeCustomStyle({ ...reply, early: 'a '.repeat(300) + 'end', middle: 'x — y', grading: 'vibes', options: '' })
    expect(c.early.length).toBeLessThanOrEqual(200)
    expect(c.middle).not.toMatch(DASH)
    expect(c.grading).toBe('meaning')
    expect(c.options).toBe(styleSpec('general').options)
  })
  it('a hint naming letters or a length is dropped', () => {
    for (const hint of ['the first two letters', 'the number of characters', 'its length', 'starts with the shown letter', '首字母'])
      expect(shapeCustomStyle({ ...reply, hint }).hint).toBe(styleSpec('general').hint)
  })
})

describe('prompt lines', () => {
  it('every style x goal x tier line is dash-free; general is empty everywhere', () => {
    for (const s of TEACH_STYLES) for (const g of GOALS) for (let t = 0; t <= 5; t++) {
      const line = styleLine(s, g, t, s === 'custom' ? { early: 'early step here', middle: 'middle step', mature: 'mature step' } : null)
      expect(line).not.toMatch(DASH)
      if (s === 'general' || s === 'language') expect(line).toBe('') // language: the ladder and goal frame it
      else expect(line.length).toBeGreaterThan(20)
    }
  })
  it('the stage follows the tier', () => {
    expect(stageOf(0)).toBe('early'); expect(stageOf(1)).toBe('early'); expect(stageOf(3)).toBe('middle'); expect(stageOf(5)).toBe('mature')
    expect(styleLine('worked', 'formula', 0)).toContain(styleSpec('worked').early)
    expect(styleLine('worked', 'formula', 5)).toContain(styleSpec('worked').mature)
  })
  it('a custom style is framed as deck notes the fixed rules win over; an unusable one gives nothing', () => {
    expect(styleLine('custom', 'concept', 2, { name: 'Knots', early: 'aaaa', middle: 'bbbb', mature: 'cccc' })).toMatch(/^DECK NOTES/)
    expect(styleLine('custom', 'concept', 2, null)).toBe('')
  })
  it('every style has a choice-only form, options and grading', () => {
    for (const s of TEACH_STYLES) {
      expect(styleChoiceForm(s).length).toBeGreaterThan(10)
      expect(['meaning', 'result', 'wording']).toContain(styleGrading(s))
    }
    expect(styleGrading('exact')).toBe('wording')
    expect(styleGrading('worked')).toBe('result')
    expect(styleGrading('custom', { early: 'aaaa', middle: 'bbbb', grading: 'wording' })).toBe('wording')
    expect(styleOptionsLine('general')).toBe('')
    expect(styleReviewLine('general')).toBe('')
    expect(styleReviewLine('exact')).toContain('paraphrase')
  })
  it('only a word-for-word deck changes the grader and the appeal', () => {
    expect(styleGradingRule('exact')).toMatch(/WORD FOR WORD/)
    expect(styleGradingRule('exact')).toMatch(/synonym/)
    expect(styleAppealRule('exact')).toMatch(/paraphrase/)
    for (const s of ['language', 'scenario', 'worked', 'identify', 'general']) { expect(styleGradingRule(s)).toBe(''); expect(styleAppealRule(s)).toBe('') }
    expect(styleGradingRule('custom', { early: 'aaaa', middle: 'bbbb', grading: 'wording' })).toMatch(/WORD FOR WORD/)
    expect(styleGradingRule('exact')).not.toMatch(DASH)
  })
  it('the style sets only the FALLBACK goal: a word-for-word line is a fact, a clearer card shape still wins', () => {
    const line = { isLanguage: false, front: 'The Harbor Song, line 2', back: 'and lamps are lit along the quay' }
    expect(cardGoal(line)).toBe('concept')
    expect(cardGoal({ ...line, fallback: styleGoalFallback('exact') })).toBe('fact')
    expect(cardGoal({ isLanguage: false, front: 'Rate of growth', back: 'later value over earlier value, minus one', fallback: styleGoalFallback('worked') })).toBe('formula')
    expect(cardGoal({ isLanguage: false, front: 'How to reset the router', back: '1. Unplug it\n2. Wait 30 s\n3. Plug in', fallback: 'fact' })).toBe('procedure')
    expect(styleGoalFallback('identify')).toBe('fact') // its answer is the name, at every tier
    for (const s of ['scenario', 'general', 'custom', 'language']) expect(styleGoalFallback(s)).toBe('')
    expect(subjectGoalFallback({ isLanguage: true, deckStyle: { id: 'exact' } })).toBe('')
  })
  it('feature subjects: options, review and grading lines follow subject.deckStyle; never on a language subject', () => {
    const s = (id, isLanguage = false) => ({ isLanguage, deckStyle: { id, source: 'user', custom: null } })
    expect(subjectOptionsLine(s('scenario'))).toMatch(/Wrong options for this deck/)
    expect(subjectReviewLine(s('scenario'))).toMatch(/reject a question/)
    expect(subjectGradingRule(s('exact'))).toMatch(/WORD FOR WORD/)
    for (const f of [subjectOptionsLine, subjectReviewLine, subjectGradingRule]) {
      expect(f(s('exact', true))).toBe('')
      expect(f(s('general'))).toBe('')
      expect(f({})).toBe('')
    }
  })
  it('the reuse signature: empty for general, per style otherwise, custom by its parts', () => {
    expect(styleSignature('general')).toBe('')
    expect(styleSignature('scenario')).toBe('|ts:scenario')
    const a = styleSignature('custom', { early: 'aaaa', middle: 'bbbb' })
    expect(a).toMatch(/^\|ts:custom:/)
    expect(styleSignature('custom', { early: 'aaaa', middle: 'bbbc' })).not.toBe(a)
  })
  it('the catalogue names every subject style and is dash-free', () => {
    const c = styleCatalogue()
    for (const s of SUBJECT_STYLES) expect(c).toContain(`"${s}"`)
    expect(c).not.toMatch(DASH)
  })
})
