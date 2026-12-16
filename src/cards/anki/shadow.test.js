// The shadow check: the mirror's answer against Anki's, ids only. Invented decks.
import { describe, it, expect } from 'vitest'
import { compareShadow } from './shadow.js'
import { cardFromInfo, noteFromInfo } from '../core/model.js'

const fld = { Front: { value: 'basalt', order: 0 }, Back: { value: 'a dark rock', order: 1 } }
const card = (cardId, over = {}) => ({ cardId, note: 7, deckName: 'Geology::Igneous', modelName: 'Basic', fields: fld, type: 2, queue: 2, due: 10, interval: 4, factor: 2500, reps: 2, lapses: 0, left: 0, mod: 1000, ...over })
const note = (noteId, over = {}) => ({ noteId, modelName: 'Basic', tags: [], fields: fld, mod: 1000, cards: [1], ...over })
const mirror = { key: 'K|1', readAt: 2000 * 1000, cards: { 1: cardFromInfo(card(1)), 2: cardFromInfo(card(2, { deckName: 'Geology' })), 3: cardFromInfo(card(3, { deckName: 'Botany' })) }, notes: { 7: noteFromInfo(note(7)) } }

describe('compareShadow', () => {
  it('cardsInfo equal to the mirror is ok, extra fields ignored', () => {
    expect(compareShadow(mirror, { action: 'cardsInfo', result: [{ ...card(1), question: '<b>x</b>' }] }).status).toBe('ok')
  })
  it('a card that differs and has not changed since the refresh is a diff', () => {
    const r = compareShadow(mirror, { action: 'cardsInfo', result: [card(1, { interval: 9 })] })
    expect(r).toMatchObject({ status: 'diff', diff: [1] })
  })
  it('a card changed after the refresh is stale, not a diff', () => {
    expect(compareShadow(mirror, { action: 'cardsInfo', result: [card(1, { interval: 9, mod: 3000 })] })).toMatchObject({ status: 'stale', stale: [1] })
  })
  it('a card the mirror lacks, unchanged since the refresh, is a diff', () => {
    expect(compareShadow(mirror, { action: 'cardsInfo', result: [card(9)] }).diff).toEqual([9])
  })
  it('notesInfo compares notes', () => {
    expect(compareShadow(mirror, { action: 'notesInfo', result: [note(7, { tags: ['new'] })] }).diff).toEqual([7])
  })
  it('a plain deck search includes subdecks and compares id sets both ways', () => {
    expect(compareShadow(mirror, { action: 'findCards', params: { query: 'deck:"Geology"' }, result: [1, 2] }).status).toBe('ok')
    expect(compareShadow(mirror, { action: 'findCards', params: { query: 'deck:"Geology"' }, result: [1, 4] }).diff.sort()).toEqual([2, 4])
  })
  it('a card Anki lists under its home deck while the mirror has it in a filtered deck is unsure, not a diff', () => {
    const m = { ...mirror, cards: { ...mirror.cards, 6: cardFromInfo(card(6, { deckName: 'Filtered Deck 1' })) } }
    expect(compareShadow(m, { action: 'findCards', params: { query: 'deck:"Geology"' }, result: [1, 2, 6] })).toMatchObject({ status: 'stale', diff: [], stale: [6] })
  })
  it('deck search ignores case like Anki', () => {
    expect(compareShadow(mirror, { action: 'findCards', params: { query: 'deck:"geology"' }, result: [1, 2] }).status).toBe('ok')
  })
  it('a deck name with escaped characters', () => {
    const m = { ...mirror, cards: { 5: cardFromInfo(card(5, { deckName: 'Notes_"A"' })) } }
    expect(compareShadow(m, { action: 'findCards', params: { query: 'deck:"Notes\\_\\"A\\""' }, result: [5] }).status).toBe('ok')
  })
  it('state searches, other actions and no mirror are skipped', () => {
    expect(compareShadow(mirror, { action: 'findCards', params: { query: 'deck:"Geology" is:due' }, result: [1] }).status).toBe('skipped')
    expect(compareShadow(mirror, { action: 'deckNames', result: [] }).status).toBe('skipped')
    expect(compareShadow(null, { action: 'cardsInfo', result: [] }).status).toBe('skipped')
  })
})
