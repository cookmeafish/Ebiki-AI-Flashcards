// A mode keeps BOTH a course and its own adventure (switchMapKind), and a course in the wrong mode moves with its
// progress (moveCourse). The data folder is an in-memory store here.
import { describe, it, expect, vi, beforeEach } from 'vitest'

const disk = new Map()
const failReads = new Set() // keys whose read fails (a share down, a damaged file)
const failWrites = new Set() // keys whose write fails (read-only, offline)
vi.mock('../storage', () => ({
  featureStore: () => {
    const readOk = new Set()
    return {
      async read(key) { if (failReads.has(key)) return { ok: false, value: null }; readOk.add(key); return { ok: true, value: disk.has(key) ? structuredClone(disk.get(key)) : null } },
      async write(key, value) { if (!readOk.has(key) || failWrites.has(key)) return false; if (value == null) disk.delete(key); else disk.set(key, structuredClone(value)); return true },
      canWrite: (key) => readOk.has(key),
    }
  },
}))
const { switchMapKind, moveCourse, loadMap } = await import('./store')
const { MAP_VERSION } = await import('./map')
const { CAREER_MAP_VERSION } = await import('./career')

const area = (id, done = false) => ({ id, title: id, theme: '', status: 'open', nodes: [{ id: `${id}-l1`, kind: 'learn', title: 'L1', status: done ? 'done' : 'open', items: ['x'] }], items: [{ id: 'x', front: 'f', back: 'b' }] })
const course = (modeId) => ({ version: CAREER_MAP_VERSION, modeId, career: { id: 'security-plus-sy0-701', title: 'CompTIA Security+ SY0-701', version: '1' }, areas: [area('d1', true)] })
const adventure = (modeId) => ({ version: MAP_VERSION, modeId, areas: [area('a1')] })

beforeEach(() => disk.clear())

describe('a course and an adventure in one mode', () => {
  it('switching parks the course whole and brings it back', async () => {
    disk.set('map-31', course(31))
    expect(await switchMapKind(31, 'adventure')).toBe(true)
    expect(disk.has('map-31')).toBe(false) // the start screen: build the adventure
    expect(disk.get('park-31-course').career.id).toBe('security-plus-sy0-701')
    disk.set('map-31', adventure(31)) // the adventure got built
    expect(await switchMapKind(31, 'course')).toBe(true)
    expect(disk.get('map-31').career.id).toBe('security-plus-sy0-701')
    expect(disk.get('map-31').areas[0].nodes[0].status).toBe('done') // progress kept
    expect(disk.get('park-31-adventure').areas[0].id).toBe('a1')
    expect(disk.has('park-31-course')).toBe(false)
  })
})

describe('a course in a language mode moves to its own mode', () => {
  it('moves with its progress and leaves the language mode on its start screen', async () => {
    disk.set('map-33', course(33))
    expect(await moveCourse(33, 31)).toBe(true)
    expect(disk.get('map-31')).toMatchObject({ modeId: 31, career: { id: 'security-plus-sy0-701' } })
    expect(disk.get('map-31').areas[0].nodes[0].status).toBe('done')
    expect(disk.has('map-33')).toBe(false)
    expect((await loadMap(33)).value).toBe(null)
  })
  it('an adventure already in the target mode is parked, never lost', async () => {
    disk.set('map-33', course(33)); disk.set('map-31', adventure(31))
    expect(await moveCourse(33, 31)).toBe(true)
    expect(disk.get('map-31').career.id).toBe('security-plus-sy0-701')
    expect(disk.get('park-31-adventure').areas[0].id).toBe('a1')
  })
  it('a course already in the target mode wins; the moved copy waits parked there', async () => {
    disk.set('map-33', course(33)); disk.set('map-31', { ...course(31), areas: [area('d1')] })
    expect(await moveCourse(33, 31)).toBe(true)
    expect(disk.get('map-31').areas[0].nodes[0].status).toBe('open')
    expect(disk.get('park-31-course').areas[0].nodes[0].status).toBe('done')
    expect(disk.has('map-33')).toBe(false)
  })
  it('an adventure is never moved as a course', async () => {
    disk.set('map-33', adventure(33))
    expect(await moveCourse(33, 31)).toBe(false)
    expect(disk.get('map-33').areas[0].id).toBe('a1')
  })
})

// Task 10 (./cardSource.js): switching where a deck's cards come from never throws a map away.
describe('generated cards and the deck\'s own cards in one deck', () => {
  const deckMap = (modeId, id = 'cards-1') => ({ version: MAP_VERSION, modeId, source: 'deck', areas: [area(id)] })
  it('switching to the deck parks the generated map and shows the fresh deck map', async () => {
    disk.set('map-41', { ...adventure(41), areas: [area('a1', true)] })
    expect(await switchMapKind(41, 'deck', { fresh: deckMap(41) })).toBe(true)
    expect(disk.get('map-41').source).toBe('deck')
    expect(disk.get('park-41-adventure').areas[0].nodes[0].status).toBe('done')
  })
  it('switching back brings the generated map back with its progress, and the deck map waits parked', async () => {
    disk.set('map-41', deckMap(41)); disk.set('park-41-adventure', { ...adventure(41), areas: [area('a1', true)] })
    expect(await switchMapKind(41, 'adventure', { fresh: adventure(41) })).toBe(true) // a parked map beats a fresh one
    expect(disk.get('map-41').areas[0].nodes[0].status).toBe('done')
    expect(disk.get('park-41-deck').source).toBe('deck')
    expect(disk.has('park-41-adventure')).toBe(false)
  })
  it('a fresh map of the wrong kind is never shown', async () => {
    disk.set('map-41', adventure(41))
    expect(await switchMapKind(41, 'deck', { fresh: adventure(41) })).toBe(true)
    expect(disk.has('map-41')).toBe(false)
    expect(disk.get('park-41-adventure').areas[0].id).toBe('a1')
  })
  it('a course moved into a deck whose map is built from its cards parks that map in the deck slot', async () => {
    disk.set('map-33', course(33)); disk.set('map-31', deckMap(31))
    expect(await moveCourse(33, 31)).toBe(true)
    expect(disk.get('park-31-deck').source).toBe('deck')
    expect(disk.has('park-31-adventure')).toBe(false)
  })
})

// MINI GUARDIANS: the one-time conversion of a saved course (store.js convertCourseMids / undoCourseMids; the
// 'career-mid-bosses' entry in src/server/dataConversions.js). Backed up first and checked; the backup reused after a
// crash; nothing written over an unreadable map; a failed write leaves the map as it was; undo keeps progress.
describe('mini guardians conversion', () => {
  const S = () => import('./store')
  const C = () => import('./career')
  const it8 = (id, sec) => ({ id, kind: 'term', front: `F ${id}`, back: `B ${id}`, section: sec })
  const items = Array.from({ length: 24 }, (_, i) => it8(`q${i}`, '1.1'))
  const PKG = { id: 'mid-test', title: 'Mid test', version: '1', areas: [{ id: 'k1', number: '1.0', title: 'Isle', weight: 1, theme: 't', motif: 'castle', palette: 'original', bossName: 'B',
    sections: [{ id: '1.1', title: 'Obj', short: 'Obj' }], items, lessons: Array.from({ length: 6 }, (_, l) => ({ section: '1.1', title: `L${l}`, itemIds: items.slice(l * 4, l * 4 + 4).map((x) => x.id) })) }] }
  // A course as a build before minis saved it: version 2, no minis, no legs; the first `done` lessons finished.
  const oldCourse = async (modeId, done = 0) => {
    const { shapePackage, buildCareerMap, isMid } = await C()
    const m = buildCareerMap(shapePackage(PKG), { modeId, subject: { name: 'x' } }, 1000)
    const { mids: _m, ...career } = m.career
    let k = 0
    return { ...m, version: 2, career, areas: m.areas.map((a) => ({ ...a, nodes: a.nodes.filter((n) => !isMid(n)).map((n) => {
      const { leg: _l, mixIds: _x, mix: _y, ...rest } = n
      if (n.kind === 'learn' && !n.optional && k++ < done) return { ...rest, status: 'done', stars: 3, bestScore: 1, attempts: 1 }
      return n.stage === 'region' ? { ...rest, itemIds: items.map((x) => x.id), count: 15 } : rest
    }) })) }
  }
  beforeEach(() => { failReads.clear(); failWrites.clear() })
  const minis = (m) => m.areas.flatMap((a) => a.nodes.filter((n) => n.stage === 'mid'))

  it('backs up the map exactly as stored, names the mode in the marker, then writes the course with its minis', async () => {
    const { convertCourseMids } = await S()
    const old = await oldCourse(41, 2)
    disk.set('map-41', old)
    expect(await convertCourseMids(41, 5000)).toBe('done')
    expect(disk.get('map-41-pre-mids')).toEqual(old)
    expect(disk.get('career-mids').modes['41']).toMatchObject({ at: 5000, undone: false })
    const now = disk.get('map-41')
    expect(now.version).toBe(3)
    expect(minis(now)).toHaveLength(1)
    expect(now.areas[0].nodes.filter((n) => n.status === 'done' && n.kind === 'learn')).toHaveLength(2)
    expect(await convertCourseMids(41)).toBe('none') // once only
  })
  it('a new course with minis written by this build names its mode in the marker too (the update rollback knows); Undo is not offered for it but works without a backup', async () => {
    const { updateMap: up, undoCourseMids, midsConverted } = await S()
    const { shapePackage, buildCareerMap } = await C()
    await up(47, () => buildCareerMap(shapePackage(PKG), { modeId: 47, subject: { name: 'x' } }, 1000))
    expect(disk.get('career-mids').modes['47']).toMatchObject({ fresh: true, undone: false })
    expect((await midsConverted()).modes).not.toContain('47') // a fresh course: no Undo offered
    expect(await undoCourseMids(47)).toBe('done')
    expect(minis(disk.get('map-47'))).toHaveLength(0)
    expect(disk.get('map-47').areas[0].nodes.find((n) => n.stage === 'region').itemIds).toHaveLength(24)
  })
  it('a new course with minis is NOT written when the marker cannot be read or written (the rollback would not know)', async () => {
    const { updateMap: up } = await S()
    const { shapePackage, buildCareerMap } = await C()
    for (const fail of [failReads, failWrites]) {
      disk.clear(); failReads.clear(); failWrites.clear()
      fail.add('career-mids')
      expect(await up(48, () => buildCareerMap(shapePackage(PKG), { modeId: 48, subject: { name: 'x' } }, 1000))).toBeUndefined()
      expect(disk.has('map-48')).toBe(false)
    }
  })
  it('two computers: after Undo on one, a write from the other never puts the minis back', async () => {
    const { updateMap: up, convertCourseMids, undoCourseMids } = await S()
    disk.set('map-49', await oldCourse(49, 1))
    expect(await convertCourseMids(49)).toBe('done')
    const stale = disk.get('map-49') // the other computer's page still holds the course with its minis
    expect(await undoCourseMids(49)).toBe('done')
    // That page writes its whole (stale) map, e.g. an edit accepted from an old copy.
    await up(49, () => ({ ...stale, updatedAt: 9 }))
    expect(minis(disk.get('map-49'))).toHaveLength(0)
    expect(disk.get('map-49').career.midsOff).toBe(true)
    expect(disk.get('map-49').version).toBe(2)
    // The map file lost its midsOff flag somehow: the marker still says undone, so neither path adds them again.
    const plain = disk.get('map-49'); delete plain.career.midsOff; disk.set('map-49', plain)
    expect(await convertCourseMids(49)).toBe('none')
    await up(49, () => ({ ...stale, updatedAt: 10 }))
    expect(minis(disk.get('map-49'))).toHaveLength(0)
  })
  it('reuses a backup left by a crash (never overwrites it with a half-converted map)', async () => {
    const { convertCourseMids } = await S()
    const old = await oldCourse(42)
    disk.set('map-42', old); disk.set('map-42-pre-mids', { ...old, marker: 'the first backup' })
    expect(await convertCourseMids(42)).toBe('done')
    expect(disk.get('map-42-pre-mids').marker).toBe('the first backup')
  })
  it('an unreadable map, backup or marker, or a failed write: nothing changes and it says failed (tried again next open)', async () => {
    const { convertCourseMids } = await S()
    for (const [kind, key] of [['read', 'map-43'], ['read', 'map-43-pre-mids'], ['read', 'career-mids'], ['write', 'map-43-pre-mids'], ['write', 'career-mids'], ['write', 'map-43']]) {
      disk.clear(); failReads.clear(); failWrites.clear()
      const old = await oldCourse(43, 1)
      disk.set('map-43', old)
      ;(kind === 'read' ? failReads : failWrites).add(key)
      expect(await convertCourseMids(43), `${kind} ${key}`).toBe('failed')
      expect(disk.get('map-43'), `${kind} ${key}`).toEqual(old)
      failReads.clear(); failWrites.clear()
      expect(await convertCourseMids(43), `retry after ${kind} ${key}`).toBe('done')
    }
  })
  it('a map from a newer build or a damaged one is never converted or written', async () => {
    const { convertCourseMids } = await S()
    const newer = { ...(await oldCourse(44)), version: 99 }
    disk.set('map-44', newer)
    expect(await convertCourseMids(44)).toBe('none')
    expect(disk.get('map-44')).toEqual(newer)
    expect(disk.has('map-44-pre-mids')).toBe(false)
    disk.set('map-45', { garbage: true })
    expect(await convertCourseMids(45)).toBe('none')
    expect(disk.get('map-45')).toEqual({ garbage: true })
  })
  it('undo drops the minis, keeps progress made since, marks it undone and is never re-converted; a parked course is undone too', async () => {
    const { convertCourseMids, undoCourseMids, midsConverted } = await S()
    disk.set('map-46', await oldCourse(46, 1))
    expect(await convertCourseMids(46)).toBe('done')
    expect((await midsConverted()).modes).toContain('46')
    const m = disk.get('map-46')
    disk.set('map-46', { ...m, areas: m.areas.map((a) => ({ ...a, nodes: a.nodes.map((n) => (n.id === 'k1-1.1-l2' ? { ...n, status: 'done' } : n)) })) })
    // Park it (the learner switched to an adventure), then undo from Settings.
    expect(await switchMapKind(46, 'adventure')).toBe(true)
    expect(minis(disk.get('park-46-course'))).toHaveLength(1)
    expect(await undoCourseMids(46)).toBe('done')
    const back = disk.get('park-46-course')
    expect(minis(back)).toHaveLength(0)
    expect(back.career.midsOff).toBe(true)
    expect(back.version).toBe(2)
    expect(back.areas[0].nodes.find((n) => n.id === 'k1-1.1-l2').status).toBe('done')
    expect(back.areas[0].nodes.find((n) => n.stage === 'region')).toMatchObject({ count: 15 })
    expect((await midsConverted()).modes).not.toContain('46')
    expect(await switchMapKind(46, 'course')).toBe(true)
    expect(await convertCourseMids(46)).toBe('none')
  })
})
