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
