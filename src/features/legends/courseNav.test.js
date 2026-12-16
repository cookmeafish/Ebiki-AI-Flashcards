import { describe, it, expect } from 'vitest'
import { islandFor, stepIsland, islandOpenRegion, islandRowFacts, resultBack, nextOnIsland, introShown, returnFocusStep, islandCurrent, INTRO_UNTIL, escClosesPage } from './courseNav'

// An invented two-island course (never a real one): island A has two regions of two lessons and a boss each, then its
// raid; island B one region; the final raid last.
const lesson = (id, region, status = 'locked') => ({ id, kind: 'learn', title: `Lesson ${id}`, region, section: `${region}-s`, status })
const boss = (id, region, status = 'locked') => ({ id, kind: 'boss', stage: 'region', region, section: `${region}-s`, status })
function island(id, number, statuses) {
  const [a1, a2, b1, r1Boss, c1, c2, r2Boss] = statuses
  return {
    id, number, title: `Island ${id}`, status: 'open',
    sections: [{ id: `${id}r1-s`, short: 'One' }, { id: `${id}r2-s`, short: 'Two' }],
    regions: [{ id: `${id}r1`, n: 1, sections: [`${id}r1-s`] }, { id: `${id}r2`, n: 2, sections: [`${id}r2-s`] }],
    nodes: [
      lesson(`${id}-l1`, `${id}r1`, a1), lesson(`${id}-l2`, `${id}r1`, a2), lesson(`${id}-l3`, `${id}r1`, b1), boss(`${id}-b1`, `${id}r1`, r1Boss),
      lesson(`${id}-l4`, `${id}r2`, c1), lesson(`${id}-l5`, `${id}r2`, c2), boss(`${id}-b2`, `${id}r2`, r2Boss),
      { id: `${id}-raid`, kind: 'boss', stage: 'raid', status: 'locked' },
    ],
  }
}
const fresh = () => ({
  career: { id: 'invented-course', title: 'Invented Course', layout: 2 },
  areas: [
    island('a', '1.0', ['open', 'open', 'open', 'locked', 'locked', 'locked', 'locked']),
    island('b', '2.0', ['open', 'open', 'open', 'locked', 'locked', 'locked', 'locked']),
    { id: 'final', final: true, status: 'locked', nodes: [{ id: 'final-raid', kind: 'boss', stage: 'final', status: 'locked' }] },
  ],
})
// Island A: region 1 cleared (boss beaten), region 2 started.
const returning = () => {
  const m = fresh()
  m.areas[0] = island('a', '1.0', ['done', 'done', 'done', 'done', 'done', 'open', 'locked'])
  return m
}

describe('islandFor: only a real island of this course', () => {
  it('finds an island, refuses the final raid, a stale id and a non-course map', () => {
    const m = fresh()
    expect(islandFor(m, 'b').id).toBe('b')
    expect(islandFor(m, 'final')).toBe(null)
    expect(islandFor(m, 'gone')).toBe(null)
    expect(islandFor(m, null)).toBe(null)
    expect(islandFor({ areas: m.areas }, 'a')).toBe(null) // an adventure map (no career): the overview logic is off
  })
  it('stepIsland: the step island, null for the final raid', () => {
    const m = fresh()
    expect(stepIsland({ area: m.areas[1], node: m.areas[1].nodes[0] })).toBe('b')
    expect(stepIsland({ area: m.areas[2], node: m.areas[2].nodes[0] })).toBe(null)
    expect(stepIsland(null)).toBe(null)
  })
})

describe('islandOpenRegion: exactly one region, the one in progress, the learner choice while it holds', () => {
  it('opens the current region by default', () => {
    expect(islandOpenRegion(fresh().areas[0], null)).toBe('ar1')
    expect(islandOpenRegion(returning().areas[0], undefined)).toBe('ar2')
  })
  it('keeps the learner choice (also all closed) while the current region is the same', () => {
    const a = returning().areas[0]
    expect(islandOpenRegion(a, { chosen: 'ar1', atCurrent: 'ar2' })).toBe('ar1')
    expect(islandOpenRegion(a, { chosen: null, atCurrent: 'ar2' })).toBe(null)
  })
  it('progress beats memory: a choice made under another current region is dropped', () => {
    const a = returning().areas[0]
    expect(islandOpenRegion(a, { chosen: 'ar1', atCurrent: 'ar1' })).toBe('ar2')
  })
  it('a layout-1 island (objectives) uses its objective in progress', () => {
    const a = { id: 'x', sections: [{ id: '1.1' }, { id: '1.2' }], nodes: [
      { id: 'x1', kind: 'learn', section: '1.1', status: 'done' }, { id: 'xc', kind: 'checkpoint', section: '1.1', status: 'done' },
      { id: 'x2', kind: 'learn', section: '1.2', status: 'open' }, { id: 'xc2', kind: 'checkpoint', section: '1.2', status: 'locked' },
    ] }
    expect(islandCurrent(a)).toBe('1.2')
    expect(islandOpenRegion(a, null)).toBe('1.2')
  })
})

describe('islandRowFacts: what a row says', () => {
  it('a newcomer: the first island says Start here, never In progress', () => {
    const m = fresh()
    expect(islandRowFacts(m.areas[0], m)).toMatchObject({ done: 0, total: 8, state: 'start', region: null })
    expect(islandRowFacts(m.areas[1], m).state).toBe('new')
  })
  it('a returning learner: In progress with the region in progress', () => {
    const m = returning()
    expect(islandRowFacts(m.areas[0], m)).toMatchObject({ done: 5, state: 'here', region: { n: 2, of: 2 }, bosses: 3, bossesBeaten: 1 })
  })
  it('a cleared island says cleared', () => {
    const m = returning()
    m.areas[1] = { ...m.areas[1], status: 'done' }
    expect(islandRowFacts(m.areas[1], m).state).toBe('cleared')
  })
})

describe('resultBack and nextOnIsland', () => {
  it('an island step goes back to its island page, the final raid to the overview', () => {
    const m = returning()
    // The island's place (1, 2, 3...), never the package's "1.0" domain number (Task 8: "Back to Island 1").
    expect(resultBack(m, { area: { id: 'a' } })).toEqual({ island: 'a', labelKey: 'lg_toIsland', n: 1 })
    expect(resultBack(m, { area: { id: 'final', final: true } })).toEqual({ island: null, labelKey: 'lg_toMap', n: '' })
    expect(resultBack(m, { area: { id: 'gone' } }).island).toBe(null)
  })
  it('Up next here only on the island holding the course next step', () => {
    const m = returning()
    expect(nextOnIsland(m, 'a').node.id).toBe('a-l5')
    expect(nextOnIsland(m, 'b')).toBe(null)
    expect(nextOnIsland({ areas: m.areas }, 'a')).toBe(null)
  })
})

describe('the island intro and the return focus', () => {
  it('the intro stays until INTRO_UNTIL steps are done (a Continue-only newcomer still sees it after lesson 1)', () => {
    expect(INTRO_UNTIL).toBe(2)
    const a = island('a', '1.0', ['done', 'open', 'open', 'locked', 'locked', 'locked', 'locked'])
    expect(introShown(a)).toBe(true)
    expect(introShown(returning().areas[0])).toBe(false)
  })
  it('focus: the played tile when drawn, else the island next step, else the heading', () => {
    const m = returning()
    const a = m.areas[0]
    expect(returnFocusStep(m, a, 'a-l4', () => true)).toBe('a-l4')
    expect(returnFocusStep(m, a, 'a-b1', (id) => id !== 'a-b1')).toBe('a-l5')
    expect(returnFocusStep(m, a, 'a-b1', () => false)).toBe(null)
  })
})

describe('escClosesPage: Esc leaves the island and lesson pages, never a dialog or a text field', () => {
  const tgt = (tagName = 'BODY', extra = {}) => ({ tagName, isContentEditable: false, ...extra })
  it('a plain Esc closes the page', () => {
    expect(escClosesPage({ key: 'Escape', target: tgt() })).toBe(true)
    expect(escClosesPage({ key: 'Esc', target: tgt('BUTTON') })).toBe(true)
  })
  it('other keys never do', () => {
    expect(escClosesPage({ key: 'Enter', target: tgt() })).toBe(false)
  })
  it('not while a dialog is open, nor after another handler took the key, nor mid IME composition', () => {
    expect(escClosesPage({ key: 'Escape', target: tgt() }, { dialogOpen: true })).toBe(false)
    expect(escClosesPage({ key: 'Escape', target: tgt(), defaultPrevented: true })).toBe(false)
    expect(escClosesPage({ key: 'Escape', target: tgt(), isComposing: true })).toBe(false)
  })
  it('not while typing in a field', () => {
    for (const tag of ['INPUT', 'TEXTAREA', 'SELECT']) expect(escClosesPage({ key: 'Escape', target: tgt(tag) }), tag).toBe(false)
    expect(escClosesPage({ key: 'Escape', target: tgt('DIV', { isContentEditable: true }) })).toBe(false)
  })
})
