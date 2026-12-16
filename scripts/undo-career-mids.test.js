// The command-line Undo of the mini guardians conversion, on an invented data folder: a converted course (shown and
// parked) loses its minis and keeps progress, the old files are kept, the marker says undone, a damaged map is left
// alone, a dry run changes nothing, and a second run finds nothing to do.
import { describe, it, expect, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { undoCareerMids, resolveDataDir, MARKER } from './undo-career-mids.mjs'
import { shapePackage, buildCareerMap, removeMidBosses, isMid } from '../src/features/legends/career'
import { shapeMap } from '../src/features/legends/map'

const canRead = (m) => shapeMap(m) != null // what the command passes (the app's own version check)

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-undomids-'))
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }))

const items = Array.from({ length: 24 }, (_, i) => ({ id: `w${i}`, kind: 'term', front: `Front ${i}`, back: `Back ${i}`, section: '1.1' }))
const PKG = { id: 'undo-test', title: 'Undo test', version: '1', areas: [{ id: 'z1', number: '1.0', title: 'Isle', weight: 1, theme: 't', motif: 'castle', palette: 'original', bossName: 'B',
  sections: [{ id: '1.1', title: 'Obj', short: 'Obj' }], items, lessons: Array.from({ length: 6 }, (_, l) => ({ section: '1.1', title: `L${l}`, itemIds: items.slice(l * 4, l * 4 + 4).map((x) => x.id) })) }] }
const course = (modeId) => buildCareerMap(shapePackage(PKG), { modeId, subject: { name: 'x' } }, 1000)
const minis = (m) => m.areas.flatMap((a) => a.nodes.filter(isMid))
const folder = (name) => {
  const data = path.join(ROOT, name), dir = path.join(data, 'features', 'legends')
  fs.mkdirSync(dir, { recursive: true })
  const put = (f, v) => fs.writeFileSync(path.join(dir, f), typeof v === 'string' ? v : JSON.stringify(v))
  const get = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
  return { data, dir, put, get }
}

describe('undo-career-mids command', () => {
  it('removes the minis from the shown and the parked course, keeps progress and the old files, marks it undone', () => {
    const f = folder('a')
    const now = course(7)
    expect(minis(now)).toHaveLength(1)
    const done = { ...now, areas: now.areas.map((a) => ({ ...a, nodes: a.nodes.map((n, i) => (n.kind === 'learn' && i < 2 ? { ...n, status: 'done', stars: 2 } : n)) })) }
    f.put('map-7.json', done)
    f.put('park-8-course.json', course(8))
    f.put('map-7-pre-mids.json', { ...done, version: 2, areas: [] })
    f.put('map-8-pre-mids.json', '{ damaged')
    f.put('career-mids.json', { v: 1, modes: { 7: { at: 1 }, 8: { at: 1 } } })
    const r = undoCareerMids({ dataDir: f.data, remove: removeMidBosses, canRead,now: new Date(5000) })
    expect(r.ok).toBe(true)
    expect(r.changed.sort()).toEqual(['map-7.json', 'park-8-course.json'])
    const back = f.get('map-7.json')
    expect(minis(back)).toHaveLength(0)
    expect(back.version).toBe(2)
    expect(back.career.midsOff).toBe(true)
    expect(back.areas[0].nodes.filter((n) => n.status === 'done' && n.kind === 'learn')).toHaveLength(2)
    expect(minis(f.get('park-8-course.json'))).toHaveLength(0)
    expect(fs.readdirSync(f.dir).filter((n) => n.includes('.before-undo-'))).toHaveLength(2)
    expect(JSON.parse(fs.readFileSync(path.join(f.data, MARKER), 'utf8')).modes).toMatchObject({ 7: { undone: true }, 8: { undone: true } })
    expect(r.skipped.map((s) => s.file)).toEqual(['map-8-pre-mids.json'])
    // Again: nothing left to do.
    expect(undoCareerMids({ dataDir: f.data, remove: removeMidBosses, canRead }).changed).toEqual([])
  })
  it('a dry run changes nothing; a damaged map is left as it is; no legends folder is not an error', () => {
    const f = folder('b')
    f.put('map-3.json', course(3))
    f.put('map-3-pre-mids.json', course(3))
    f.put('park-3-course.json', '{ broken')
    const before = fs.readFileSync(path.join(f.dir, 'map-3.json'), 'utf8')
    const r = undoCareerMids({ dataDir: f.data, remove: removeMidBosses, canRead,dryRun: true })
    expect(r.changed).toEqual(['map-3.json'])
    expect(fs.readFileSync(path.join(f.dir, 'map-3.json'), 'utf8')).toBe(before)
    expect(fs.existsSync(path.join(f.data, MARKER))).toBe(false)
    expect(r.skipped.map((s) => s.file)).toEqual(['park-3-course.json'])
    expect(undoCareerMids({ dataDir: path.join(ROOT, 'nothing'), remove: removeMidBosses, canRead })).toMatchObject({ ok: true, changed: [] })
  })
  it('never downgrades a map written by a newer Ebiki (version above 3), and leaves a course started with its minis alone', () => {
    const f = folder('c')
    const newer = { ...course(4), version: 4 }
    f.put('map-4.json', newer)
    f.put('map-4-pre-mids.json', course(4))
    f.put('map-5.json', course(5))
    f.put('map-5-pre-mids.json', course(5))
    f.put('career-mids.json', { v: 1, modes: { 4: { at: 1 }, 5: { at: 1, fresh: true } } })
    const before4 = fs.readFileSync(path.join(f.dir, 'map-4.json'), 'utf8')
    const before5 = fs.readFileSync(path.join(f.dir, 'map-5.json'), 'utf8')
    const r = undoCareerMids({ dataDir: f.data, remove: removeMidBosses, canRead })
    expect(r.changed).toEqual([])
    expect(fs.readFileSync(path.join(f.dir, 'map-4.json'), 'utf8')).toBe(before4)
    expect(fs.readFileSync(path.join(f.dir, 'map-5.json'), 'utf8')).toBe(before5)
    expect(r.skipped.find((s) => s.file === 'map-4.json').why).toMatch(/newer Ebiki/)
    expect(r.skipped.find((s) => s.file === 'map-5-pre-mids.json').why).toMatch(/started with its mini guardians/)
    expect(JSON.parse(fs.readFileSync(path.join(f.data, MARKER), 'utf8')).modes['4'].undone).toBeUndefined()
  })
  it('finds the data folder like the app (EBIKI_DATA_DIR first)', () => {
    expect(resolveDataDir('/app', { EBIKI_DATA_DIR: path.join(ROOT, 'x') })).toBe(path.join(ROOT, 'x'))
  })
})
