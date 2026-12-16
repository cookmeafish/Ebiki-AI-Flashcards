import { describe, it, expect } from 'vitest'
import { lessonRead, markRead, readSetFor, forgetRead, capFirst, lessonPlace, lessonName, nodeLessonName, cardTitle, pointsLayout, footHint, plainCategory, topicStarts } from './lessonRead.js'

describe('lessonRead: Start the quiz only once every card is read', () => {
  it('nothing read: locked, hint to open each card', () => {
    const r = lessonRead(['a', 'b', 'c'], new Set())
    expect(r).toMatchObject({ read: 0, total: 3, allRead: false, hint: 'lgc_readHintMany', bar: 0 })
  })
  it('one card left: the hint names the last card', () => {
    const r = lessonRead(['a', 'b', 'c'], new Set(['a', 'b']))
    expect(r).toMatchObject({ read: 2, allRead: false, hint: 'lgc_readHintLast', bar: 2 })
  })
  it('all read: enabled', () => {
    const r = lessonRead(['a', 'b'], new Set(['b', 'a']))
    expect(r).toMatchObject({ read: 2, total: 2, allRead: true, hint: 'lgc_readHintDone', bar: 2 })
  })
  it('ids read elsewhere never count; duplicates count once', () => {
    const r = lessonRead(['a', 'a', 'b'], new Set(['a', 'z']))
    expect(r).toMatchObject({ read: 1, total: 2, allRead: false })
  })
  it('a lesson already done starts all read (a replay is never gated)', () => {
    expect(lessonRead(['a', 'b'], new Set(), { done: true }).allRead).toBe(true)
  })
  it('a lesson with no cards is never gated', () => {
    expect(lessonRead([], new Set()).allRead).toBe(true)
  })
  it('the bar: reading fills at most the first two of four segments', () => {
    expect(lessonRead(['a', 'b', 'c'], new Set(['a'])).bar).toBe(1)
    expect(lessonRead(['a', 'b', 'c'], new Set(['a', 'b', 'c'])).bar).toBe(2)
  })
})

describe('the read store keeps a lesson read for the page life, per lesson', () => {
  it('marks and reads back, separate per key', () => {
    forgetRead()
    markRead('m:a:n1', 'x')
    markRead('m:a:n1', 'y')
    expect([...readSetFor('m:a:n1')].sort()).toEqual(['x', 'y'])
    expect(readSetFor('m:a:n2').size).toBe(0)
    forgetRead()
    expect(readSetFor('m:a:n1').size).toBe(0)
  })
  it('readSetFor returns a copy (state stays immutable)', () => {
    forgetRead()
    markRead('k', 'x')
    const s = readSetFor('k'); s.add('evil')
    expect(readSetFor('k').has('evil')).toBe(false)
  })
})

describe('capFirst: key points start with a capital', () => {
  it('capitalises the first letter only', () => {
    expect(capFirst('comes after the other two')).toBe('Comes after the other two')
    expect(capFirst('Already fine')).toBe('Already fine')
    expect(capFirst('ípsilon')).toBe('Ípsilon')
  })
  it('leaves code, acronyms written lower on purpose and empty text alone', () => {
    expect(capFirst('')).toBe('')
    expect(capFirst('802.1X controls ports')).toBe('802.1X controls ports')
    expect(capFirst('`chmod` sets rights')).toBe('`chmod` sets rights')
    expect(capFirst('iPhone pairing')).toBe('iPhone pairing')
    expect(capFirst('eFuse burns')).toBe('eFuse burns')
  })
})

describe('lessonName: lessons of one topic are told apart by their cards, not "(3/4)"', () => {
  it('names a counted lesson by its cards, the topic first', () => {
    expect(lessonName('Harbour safety (3/4)', ['Lighting (harbour safety)', 'Sensors (harbour safety)', 'Infrared beam (harbour safety)']))
      .toEqual({ name: 'Harbour safety: lighting, sensors, infrared beam', topic: 'Harbour safety', list: 'Lighting, sensors, infrared beam' })
  })
  it('leaves out the card that only names the topic itself (the overview card)', () => {
    expect(lessonName('Sky watching (1/3)', ['Sky watching (hobby)', 'Star chart (sky watching)', 'Red torch (sky watching)']).name)
      .toBe('Sky watching: star chart, red torch')
    expect(lessonName('Signals (1/2)', ['Ship signals', 'Flag code (signal kind)', 'Lamp code (signal kind)']).name)
      .toBe('Signals: flag code, lamp code')
  })
  it('when most cards name the topic in their own name, only the card that IS the topic goes', () => {
    expect(lessonName('Knots (1/2)', ['Knots (rope work)', 'Slip knots', 'Hitch knots', 'Bend']).name).toBe('Knots: slip knots, hitch knots, bend')
  })
  it('a "Topic: " prefix the cards repeat is dropped', () => {
    expect(lessonName('Flags (2/3)', ['Flags: Signal flag (SF)', 'Flags: Pennant']).name).toBe('Flags: signal flag, pennant')
  })
  it('keeps names with capitals inside (proper names, acronyms) as written', () => {
    expect(lessonName('Night sky (2/3)', ['Polar Star (night sky)', 'Milky Way (night sky)', 'meteor (night sky)']).name)
      .toBe('Night sky: Polar Star, Milky Way, meteor')
    expect(lessonName('Knots (2/2)', ['TCP knot (knots)', 'Bowline (knots)']).name).toBe('Knots: TCP knot, bowline')
  })
  it('at most three cards named, then an ellipsis', () => {
    expect(lessonName('Tides (2/2)', ['Spring tide', 'Neap tide', 'Tide table', 'Slack water']).name).toBe('Tides: spring tide, neap tide, tide table,\u00a0…') // the ellipsis never wraps onto a line of its own
  })
  it('a lesson without a counter keeps its title', () => {
    expect(lessonName('Knots', ['Bowline', 'Reef knot'])).toEqual({ name: 'Knots', topic: 'Knots', list: '' })
    expect(lessonName('Tides (1/2)', [])).toEqual({ name: 'Tides (1/2)', topic: 'Tides (1/2)', list: '' })
    expect(lessonName('', [])).toEqual({ name: '', topic: '', list: '' })
  })
  it('lessons of one long topic differ in their list (a phone shows the list first)', () => {
    expect(lessonName('Long harbour topic name (1/3)', ['Long harbour topic name (x)', 'Pilot boat (port)', 'Mooring (port)']).list).toBe('Pilot boat, mooring')
    expect(lessonName('Long harbour topic name (2/3)', ['Tug (port)', 'Buoy (port)']).list).toBe('Tug, buoy')
  })
  it("nodeLessonName reads the fronts of the lesson's own cards", () => {
    const area = { items: [{ id: 'a', front: 'Tug (port)' }, { id: 'b', front: 'Buoy (port)' }, { id: 'c', kind: 'brief', front: 'Ports' }] }
    expect(nodeLessonName(area, { title: 'Ports (2/2)', itemIds: ['a', 'b', 'c'] }).name).toBe('Ports: tug, buoy')
    expect(nodeLessonName(area, null).name).toBe('')
  })
})

describe("cardTitle: a card's heading drops the bracket every card of the lesson repeats", () => {
  const fronts = ['Lighting (harbour safety)', 'Sensors (harbour safety)', 'Gate Point (GP, harbour safety)']
  it('drops a bracket shared by two or more cards, or equal to the topic', () => {
    expect(cardTitle('Lighting (harbour safety)', fronts, 'Harbour safety')).toBe('Lighting')
    expect(cardTitle('Bollards (Harbour Safety)', ['Bollards (Harbour Safety)'], 'Harbour safety')).toBe('Bollards')
  })
  it('keeps a bracket that says something of its own', () => {
    expect(cardTitle('Gate Point (GP, harbour safety)', fronts, 'Harbour safety')).toBe('Gate Point (GP, harbour safety)')
    expect(cardTitle('Triad (ABC)', ['Triad (ABC)'], 'Triad')).toBe('Triad (ABC)')
    expect(cardTitle('Plain', fronts, 'x')).toBe('Plain')
  })
  it('drops a leading "Topic: " the heading repeats', () => {
    expect(cardTitle('Flags: Pennant (PN)', ['Flags: Pennant (PN)'], 'Flags')).toBe('Pennant (PN)')
  })
})

describe('pointsLayout: short key points read as tags, sentences as a list', () => {
  it('all short: chips', () => {
    expect(pointsLayout(['Deterrent', 'Works in the dark'])).toBe('chips')
    // Short phrases of a few words are still tags: one bare word among them read as a broken bullet in a list.
    expect(pointsLayout(['Deterrent', 'Avoid shadows and glare', 'Thermal cameras can work at night'])).toBe('chips')
  })
  it('a point written as a sentence makes it a list', () => {
    expect(pointsLayout(['Deterrent', 'Works at night.'])).toBe('list')
  })
  it('any long point: a list', () => {
    expect(pointsLayout(['Deterrent', 'Enforced by a system rather than a person'])).toBe('list')
    expect(pointsLayout([])).toBe('list')
  })
})

describe('lessonPlace:Island / Part / Lesson numbers for the eyebrow', () => {
  const area = { id: 'd1', nodes: [
    { id: 'l1', kind: 'learn', section: 's1', itemIds: ['i1'] },
    { id: 'l2', kind: 'learn', section: 's1', itemIds: ['i2'] },
    { id: 'c1', kind: 'checkpoint', section: 's1' },
    { id: 'l3', kind: 'learn', section: 's2', itemIds: ['i3'] },
    { id: 'c2', kind: 'checkpoint', section: 's2' },
  ], sections: [{ id: 's1', title: 'One' }, { id: 's2', title: 'Two' }], items: [{ id: 'i1' }, { id: 'i2' }, { id: 'i3' }] }
  const map = { career: { id: 'x' }, areas: [{ id: 'd0', nodes: [] }, area] }
  it('finds the part and the lesson number across the island', () => {
    expect(lessonPlace(map, area, 'l3')).toEqual({ island: 2, part: 2, lesson: 3 })
    expect(lessonPlace(map, area, 'l1')).toEqual({ island: 2, part: 1, lesson: 1 })
  })
  it('not a course or not a lesson: null', () => {
    expect(lessonPlace({ areas: [area] }, area, 'l1')).toBe(null)
    expect(lessonPlace(map, area, 'c1')).toBe(null)
  })
})

describe('footHint: the footer never says "Ready for the quiz" beside a Start it cannot press', () => {
  it('with a key it follows the read state', () => {
    expect(footHint(lessonRead(['a'], new Set(['a'])), true)).toBe('lgc_readHintDone')
    expect(footHint(lessonRead(['a', 'b'], new Set(['a'])), true)).toBe('lgc_readHintLast')
  })
  it('all read with no key: says the quiz needs a key', () => {
    expect(footHint(lessonRead(['a'], new Set(['a'])), false)).toBe('lgc_readHintNoKey')
  })
  it('not all read with no key: still says what to read', () => {
    expect(footHint(lessonRead(['a', 'b', 'c'], new Set()), false)).toBe('lgc_readHintMany')
  })
})

describe('plainCategory: an outline path in plain words', () => {
  it('drops the outline numbers and keeps the last two steps', () => {
    expect(plainCategory('3.1 Knots and lines > Bends > Sheet bend')).toBe('Bends › Sheet bend')
    expect(plainCategory('2.4 Tides')).toBe('Tides')
  })
  it('accepts other separators and keeps text without a path as it is', () => {
    expect(plainCategory('Weather / Clouds / Cirrus')).toBe('Clouds › Cirrus')
    expect(plainCategory('Navigation')).toBe('Navigation')
    expect(plainCategory('')).toBe('')
  })
  it('keeps a version number that is part of a name', () => {
    expect(plainCategory('1.2 Protocols > TLS 1.3')).toBe('Protocols › TLS 1.3')
  })
})

describe('topicStarts: a run of lessons on one topic names the topic once', () => {
  it('marks the first row of each run of a named topic', () => {
    const names = [{ topic: 'Signals', list: 'Flags, lamps' }, { topic: 'Signals', list: 'Horns' }, { topic: 'Knots', list: 'Bowline' }, { topic: 'Signals', list: 'Bells' }]
    expect(topicStarts(names)).toEqual([true, false, true, true])
  })
  it('a lesson with no card list has no topic label (its name is the topic)', () => {
    expect(topicStarts([{ topic: 'Overview', list: '' }, { topic: 'Signals', list: 'Flags' }, { topic: 'Signals', list: 'Horns' }])).toEqual([false, true, false])
  })
})
