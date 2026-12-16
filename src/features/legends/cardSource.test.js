// WHERE A CUSTOM DECK'S ADVENTURE GETS ITS CARDS (docs/plans/2026-12-16-legends-redesign.md, Task 10): the pure half.
// Invented decks only (no real deck, mode or note of anyone's).
import { describe, it, expect } from 'vitest'
import {
  cardSourceOf, mapKindOf, deckSourceReady, deckNotes, deckAreas, buildDeckMap, appendDeckAreas, deckNeedsMore,
  shapeGen, genIsDefault, genPlanLines, genAreaLines, perLessonRange, plainText, DECK_MIN_NOTES, DECK_TAG_MIN, GEN_DEFAULTS,
} from './cardSource'
import { ITEMS, PER_LESSON, shapeMap } from './map'
import { buildAreaPrompt, buildMapPrompt } from './prompt'

const names = { range: (a, b) => `Cards ${a} to ${b}`, part: (title, n) => `${title} ${n}` }
// n notes, ids rising with the order they were added, optional tags per note.
const notes = (n, { from = 1, tags = () => [], front = (i) => `term ${i}` } = {}) => Array.from({ length: n }, (_, k) => {
  const i = from + k
  return { noteId: 1000 + i, front: front(i), back: `meaning ${i}`, tags: tags(i) }
})
const subject = { name: 'Botany', label: 'Botany', isLanguage: false, learnLang: 'English', userLang: 'English', modeDeck: 'Botany' }

describe('the setting', () => {
  it('reads every existing map as today\'s behaviour (generate), so no conversion is needed', () => {
    expect(cardSourceOf(null)).toBe('generate')
    expect(cardSourceOf({ areas: [] })).toBe('generate')
    expect(cardSourceOf({ source: 'deck', areas: [] })).toBe('deck')
    expect(cardSourceOf({ source: 'nonsense', areas: [] })).toBe('generate')
  })
  it('names the park slot of each kind of map', () => {
    expect(mapKindOf({ areas: [] })).toBe('adventure')
    expect(mapKindOf({ source: 'deck', areas: [] })).toBe('deck')
    expect(mapKindOf({ career: { id: 'x' }, areas: [] })).toBe('course')
  })
})

describe('too few cards', () => {
  it('asks for at least two areas\' minimum, and says how many more', () => {
    expect(DECK_MIN_NOTES).toBe(ITEMS.min * 2)
    expect(deckSourceReady(0)).toEqual({ ok: false, count: 0, need: DECK_MIN_NOTES })
    expect(deckSourceReady(1)).toEqual({ ok: false, count: 1, need: DECK_MIN_NOTES - 1 })
    expect(deckSourceReady(DECK_MIN_NOTES)).toEqual({ ok: true, count: DECK_MIN_NOTES, need: 0 })
    expect(deckSourceReady(null).ok).toBe(false) // unknown is never "enough"
    expect(deckSourceReady(null).unknown).toBe(true)
  })
})

describe('reading notes', () => {
  it('turns HTML fields into plain text, drops empty and duplicate fronts, keeps the order cards were added', () => {
    const out = deckNotes([
      { noteId: 3, front: '<b>sun</b>flower', back: 'a tall&nbsp;plant<br>with seeds', tags: [] },
      { noteId: 1, front: 'Moss', back: 'tiny plant', tags: ['Plants'] },
      { noteId: 2, front: '  moss ', back: 'again', tags: [] },
      { noteId: 4, front: '', back: 'no front', tags: [] },
      { noteId: 5, front: 'fern', back: '', tags: [] },
    ])
    expect(out.notes.map((n) => n.noteId)).toEqual([1, 3])
    expect(out.notes[1].front).toBe('sunflower')
    expect(out.notes[1].back).toBe('a tall plant\nwith seeds')
    expect(out.skipped.sort()).toEqual([2, 4, 5])
  })
  it('strips tags and entities', () => {
    expect(plainText('a &lt;b&gt; <i>c</i> &amp; d')).toBe('a <b> c & d')
  })
})

describe('areas from a deck', () => {
  it('builds nothing from an empty deck', () => {
    const r = deckAreas([], { names })
    expect(r.areas).toEqual([])
  })
  it('makes one area from exactly the minimum', () => {
    const r = deckAreas(notes(DECK_MIN_NOTES), { names })
    expect(r.areas.length).toBe(1)
    expect(r.areas[0].title).toBe(`Cards 1 to ${DECK_MIN_NOTES}`)
    expect(r.areas[0].items.length).toBe(DECK_MIN_NOTES)
  })
  it('untagged decks come in chunks of ITEMS.max, each item carrying its note id', () => {
    const r = deckAreas(notes(ITEMS.max * 2 + 6), { names })
    expect(r.areas.map((a) => a.items.length)).toEqual([ITEMS.max, ITEMS.max, 6])
    expect(r.areas[1].title).toBe(`Cards ${ITEMS.max + 1} to ${ITEMS.max * 2}`)
    expect(r.areas[0].items[0]).toMatchObject({ front: 'term 1', back: 'meaning 1', cardNoteId: 1001, kind: 'term' })
    for (const a of r.areas) {
      expect(a.detailed).toBe(true)
      expect(a.nodes.at(-1).kind).toBe('boss')
      const lessons = a.nodes.filter((n) => n.kind === 'learn')
      expect(lessons.every((n) => n.itemIds.length >= 1 && n.itemIds.length <= PER_LESSON.max)).toBe(true)
      expect(new Set(lessons.flatMap((n) => n.itemIds)).size).toBe(a.items.length) // every card taught once
    }
  })
  it('a leftover under the minimum waits for more cards', () => {
    const r = deckAreas(notes(ITEMS.max + ITEMS.min - 1), { names })
    expect(r.areas.length).toBe(1)
    expect(r.waiting).toBe(ITEMS.min - 1)
  })
  it('a tag with enough notes makes its own area, in the order its cards were added; usage and app tags never do', () => {
    const tags = (i) => (i <= 10 ? ['freq-common', 'ebiki'] : i <= 17 ? ['Trees::Conifers'] : i <= 20 ? ['moss'] : [])
    const r = deckAreas(notes(30), { names })
    const r2 = deckAreas(notes(30, { tags }), { names })
    expect(r.areas.length).toBe(2)
    expect(r2.areas.map((a) => a.title)).toEqual(['Cards 1 to 23', 'Conifers'])
    expect(r2.areas[1].items.length).toBe(7)
    expect(DECK_TAG_MIN).toBe(6)
  })
  it('a big tag splits into numbered parts', () => {
    const r = deckAreas(notes(ITEMS.max + 8, { tags: () => ['herbs'] }), { names })
    expect(r.areas.map((a) => a.title)).toEqual(['Herbs 1', 'Herbs 2'])
  })
  it('mixed decks: a note with two qualifying tags goes to the first area only', () => {
    const tags = (i) => (i <= 8 ? ['a_tag'] : i <= 16 ? ['b-tag'] : []).concat(i === 3 ? ['b-tag'] : [])
    const r = deckAreas(notes(16, { tags }), { names })
    const ids = r.areas.flatMap((a) => a.items.map((it) => it.cardNoteId))
    expect(new Set(ids).size).toBe(ids.length)
    expect(r.areas.map((a) => a.title)).toEqual(['A tag', 'B tag'])
  })
  it('area ids stay unique and each area gets its own drawing', () => {
    const r = deckAreas(notes(ITEMS.max * 3), { names })
    expect(new Set(r.areas.map((a) => a.id)).size).toBe(3)
    expect(new Set(r.areas.map((a) => a.motif)).size).toBe(3)
  })
})

describe('the deck map', () => {
  it('is a plain map (version 1) marked as built from the deck, readable by shapeMap, first area open', () => {
    const m = buildDeckMap({ modeId: 7, subject, start: { path: 'deck' }, notes: notes(30), deck: 'Botany', names }, 5)
    expect(m.version).toBe(1)
    expect(m.source).toBe('deck')
    expect(m.deckSource.deck).toBe('Botany')
    const shaped = shapeMap(m)
    expect(shaped.areas[0].status).toBe('open')
    expect(shaped.areas[0].nodes[0].status).toBe('open')
    expect(shaped.areas[1].status).toBe('locked')
  })
  it('grows with new cards and never touches the areas already there (progress kept)', () => {
    let m = buildDeckMap({ modeId: 7, subject, start: {}, notes: notes(10), deck: 'Botany', names }, 5)
    m = { ...m, areas: m.areas.map((a) => ({ ...a, frozen: true, nodes: a.nodes.map((n, i) => (i === 0 ? { ...n, status: 'done', stars: 3 } : n)) })) }
    expect(appendDeckAreas(m, notes(10), { names })).toBe(m) // nothing new: the same object (no write)
    const grown = appendDeckAreas(m, notes(20), { names })
    expect(grown.areas[0].items).toEqual(m.areas[0].items)
    expect(grown.areas[0].id).toBe(m.areas[0].id)
    expect(grown.areas[0].frozen).toBe(true)
    expect(grown.areas[0].nodes[0]).toMatchObject({ status: 'done', stars: 3 })
    expect(grown.areas.length).toBe(2)
    expect(grown.areas[1].title).toBe('Cards 11 to 20')
    expect(grown.areas[1].items.every((it) => it.cardNoteId > 1010)).toBe(true)
  })
  it('a skipped duplicate is remembered and never read again', () => {
    const m = buildDeckMap({ modeId: 7, subject, start: {}, notes: [...notes(10), { noteId: 5000, front: 'term 1', back: 'x', tags: [] }], deck: 'D', names }, 5)
    expect(m.deckSource.skipped).toContain(5000)
  })
  it('keeps areas ahead of the learner, so a huge deck is not built all at once', () => {
    const m = buildDeckMap({ modeId: 7, subject, start: {}, notes: notes(ITEMS.max * 30), deck: 'D', names }, 5)
    expect(m.areas.length).toBeLessThan(30)
    expect(deckNeedsMore(m)).toBe(false)
    const reached = { ...m, areas: m.areas.map((a, i) => (i < m.areas.length - 2 ? { ...a, status: 'done' } : a)) }
    expect(deckNeedsMore(shapeMap(reached))).toBe(true)
  })
})

describe('generate settings', () => {
  it('fills defaults and drops nonsense', () => {
    expect(shapeGen(null)).toEqual(GEN_DEFAULTS)
    expect(shapeGen({ kinds: 'rules', level: 'nope', perLesson: '3' })).toEqual({ ...GEN_DEFAULTS, kinds: 'rules', perLesson: 3 })
    expect(genIsDefault({})).toBe(true)
    expect(genIsDefault({ level: 'harder' })).toBe(false)
  })
  it('defaults change no prompt by a single character (nothing changes for anyone who skips them)', () => {
    const area = { title: 'Roots', theme: 'How roots work' }
    expect(buildAreaPrompt(subject, area, { gen: GEN_DEFAULTS })).toEqual(buildAreaPrompt(subject, area))
    expect(buildMapPrompt(subject, { start: { gen: GEN_DEFAULTS } })).toEqual(buildMapPrompt(subject, { start: {} }))
    expect(genPlanLines(GEN_DEFAULTS, subject)).toEqual([])
    expect(genAreaLines(GEN_DEFAULTS, subject)).toEqual([])
  })
  it('a chosen setting reaches the prompts', () => {
    const area = { title: 'Roots', theme: '' }
    const p = buildAreaPrompt(subject, area, { gen: { kinds: 'rules', level: 'easier', perLesson: 2 } })
    expect(p.user).toMatch(/rule/i)
    expect(p.user).toMatch(/easier/i)
    expect(p.user).toMatch(/teaches 2 NEW items/)
    expect(perLessonRange({ perLesson: 3 })).toEqual({ min: 3, max: 3 })
    expect(perLessonRange({})).toEqual(PER_LESSON)
    expect(buildMapPrompt(subject, { start: { gen: { level: 'harder' } } }).user).toMatch(/harder/i)
  })
})
