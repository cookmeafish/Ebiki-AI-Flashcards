// C24 (examChecks.js `askGiveaway`) on the REAL course package: two objective 2.2 asks that reviewers found giving the
// answer away, in their old form (fixtures/giveaway-asks-2-2-old.json), and near misses built from them.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { courseIndex, checkQuestion, askGiveaway } from '../../src/features/legends/exam/examChecks.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(fs.readFileSync(path.resolve(HERE, '..', '..', 'public', 'careers', 'security-plus-sy0-701.json'), 'utf8'))
const ctx = courseIndex(pkg)
const old = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'giveaway-asks-2-2-old.json'), 'utf8')).questions
const byId = (id) => structuredClone(old.find((q) => q.id === id))
const MSP = 'i2-2-de32c64f.2'
const DRIVEBY = 'i2-2-27f7e27b.9'
const VENDORS = 'i2-2-7ed0784b'
const SUPPLIERS = 'i2-2-65e2fa17'

describe('C24 on the old 2.2 asks', () => {
  it('"Which supply chain path did the attack use?" with MSP the only supply chain option', () => {
    const r = askGiveaway(byId(MSP), ctx)
    expect(r).toHaveLength(1)
    expect(r[0]).toMatch(/"supply chain"/)
  })
  it('"Which control from the drive-by card fits this need?" with only the answer from that card', () => {
    const r = askGiveaway(byId(DRIVEBY), ctx)
    expect(r).toHaveLength(1)
    expect(r[0]).toMatch(/"drive-by" card/)
  })
  it('is a warning, never a failure', () => {
    const f = checkQuestion(byId(MSP), ctx).filter((x) => x.check === 'C24')
    expect(f.map((x) => x.level)).toEqual(['warn'])
  })
})

describe('C24 near misses that must not fire', () => {
  it('the supply chain ask with every option a supply chain path', () => {
    const q = byId(MSP)
    q.options[0] = { ...q.options[0], t: 'Vendors', item: VENDORS }
    q.options[2] = { ...q.options[2], t: 'Suppliers', item: SUPPLIERS }
    expect(askGiveaway(q, ctx)).toEqual([])
  })
  it('the supply chain ask where a wrong option is also a supply chain path', () => {
    const q = byId(MSP)
    q.options[3] = { ...q.options[3], t: 'Vendors', item: VENDORS }
    expect(askGiveaway(q, ctx)).toEqual([])
  })
  it('the drive-by card ask where a wrong option also comes from that card', () => {
    const q = byId(DRIVEBY)
    q.options[3] = { ...q.options[3], item: 'i2-2-27f7e27b' }
    expect(askGiveaway(q, ctx)).toEqual([])
  })
  it('an ask that names no card or group', () => {
    const q = byId(MSP)
    q.ask = 'Which of the following did the attack use?'
    expect(askGiveaway(q, ctx)).toEqual([])
  })
})

// C24 widened and C25 (test-wise tells) on real questions: old 2.2 forms reviewers flagged, their fixed forms, and
// real tells from the 1.1 to 2.1 hand sweeps (fixtures/giveaway-tells.json, docs/reviews/2026-11-26-giveaway-sweep-code.md).
const tells = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'giveaway-tells.json'), 'utf8'))
const warnsOf = (q) => checkQuestion(q, ctx).filter((f) => f.check === 'C24' || f.check === 'C25')

describe('C24/C25 fire on the old forms', () => {
  for (const o of tells.old) {
    it(`${o.q.id} (${o.from}): ${o.tell}`, () => {
      const w = warnsOf(o.q)
      expect(w.some((f) => f.check === o.check)).toBe(true)
      expect(w.every((f) => f.level === 'warn')).toBe(true)
    })
  }
})

describe('C24/C25 stay quiet on the fixed forms', () => {
  for (const q of tells.fixed) it(q.id, () => expect(warnsOf(q)).toEqual([]))
})

describe('known limits: old forms only meaning can see', () => {
  for (const m of tells.missed) it(`${m.q.id} (${m.from}) is not caught: ${m.why}`, () => expect(warnsOf(m.q)).toEqual([]))
})

describe('C25 on real tells from the 1.1 to 2.1 hand sweeps', () => {
  const pattern = { overlap: /echoes the stem or ask/, hedge: /absolutes beside a hedged answer/, list: /group "actor type" \(a card's list\)/ }
  for (const s of tells.sweep) it(`${s.detector}: ${s.q.id}`, () => expect(warnsOf(s.q).some((f) => pattern[s.detector].test(f.msg))).toBe(true))
  it('overlap near miss: a wrong option echoing the stem as much as the key', () => {
    const s = structuredClone(tells.sweep.find((x) => x.detector === 'overlap').q)
    const k = s.options.findIndex((o) => o.ok)
    const w = s.options.findIndex((o) => !o.ok)
    s.options[w] = { ...s.options[w], t: s.options[k].t.replace(/^(\S+)/, 'Never $1') }
    expect(warnsOf(s).some((f) => /echoes the stem/.test(f.msg))).toBe(false)
  })
  it('hedge near miss: the same wrong absolutes beside a flat answer', () => {
    const s = structuredClone(tells.sweep.find((x) => x.q.id === 'i1-3-ba3703a5.1').q)
    const k = s.options.findIndex((o) => o.ok)
    s.options[k] = { ...s.options[k], t: 'A small change hides side effects too' }
    expect(warnsOf(s).some((f) => /absolutes beside/.test(f.msg))).toBe(false)
  })
})

describe('C25 form tells that were only described (aligned options)', () => {
  it('the drive-by routes with every decoy ending "on real sites" and one key not (shared ending)', () => {
    const q = structuredClone(tells.fixed.find((x) => x.id === 'i2-2-27f7e27b.5'))
    const k = q.options.findIndex((o) => o.ok && /Injected/.test(o.t))
    q.options[k] = { ...q.options[k], t: 'Compromised legitimate websites' }
    const r = warnsOf(q).filter((f) => f.check === 'C25')
    expect(r.map((f) => f.msg).join()).toMatch(/lacks the ending "real sites"/)
    // fixed: every option ends the same way
    expect(warnsOf(tells.fixed.find((x) => x.id === 'i2-2-27f7e27b.5'))).toEqual([])
  })
})
