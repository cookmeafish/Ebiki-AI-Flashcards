// cardPathsFrom (bankBuild.mjs) must give the SAME ids build-career.mjs gives the shipped items, or C22's overview rule
// would read no outline place for a card. Checked on the real Security+ source cards against the shipped package.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { cardPathsFrom } from './bankBuild.mjs'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const SRC = path.join(ROOT, 'dev', 'careers', 'sources', 'security-plus-sy0-701', 'cards')
const PKG = path.join(ROOT, 'public', 'careers', 'security-plus-sy0-701.json')

describe('cardPathsFrom', () => {
  it('invented cards: an outline card gets its path, an extra card none', () => {
    const p = cardPathsFrom([{ obj: '9.2', path: ['Faults', 'After firing'] }, { obj: '9.2', extra: true, path: [], term: 'X' }])
    expect(Object.values(p)).toEqual([['Faults', 'After firing']])
    expect(Object.keys(p)[0]).toMatch(/^i9-2-[0-9a-f]{8}$/)
  })
  it('every shipped outline item of the course has a path under the same id', () => {
    if (!fs.existsSync(SRC) || !fs.existsSync(PKG)) return
    const newest = new Map()
    for (const f of fs.readdirSync(SRC)) {
      const m = f.match(/^(\w+)-cards(?:\.r(\d+))?\.json$/); if (!m) continue
      if (!newest.has(m[1]) || newest.get(m[1]).pass < Number(m[2] || 0)) newest.set(m[1], { f, pass: Number(m[2] || 0) })
    }
    const paths = cardPathsFrom([...newest.values()].flatMap((x) => JSON.parse(fs.readFileSync(path.join(SRC, x.f), 'utf8'))))
    const items = JSON.parse(fs.readFileSync(PKG, 'utf8')).areas.flatMap((a) => a.items)
    const under = items.filter((it) => it.id === 'i3-3-6e60aacd' || it.id === 'i3-3-82b44cee')
    expect(under).toHaveLength(2)
    for (const it of under) expect(paths[it.id]).toBeTruthy()
    // Regulated data sits under Data types.
    expect(paths['i3-3-6e60aacd'].slice(0, 1)).toEqual(paths['i3-3-82b44cee'])
    const missing = items.filter((it) => it.kind === 'term' && !paths[it.id]).length
    expect(missing / items.length).toBeLessThan(0.2)
  })
})
