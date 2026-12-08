// The Arena Mammoth: Stampede (draft raid boss). Spec: a line of K.wall steps; a clean typed answer drives it K.clean
// steps, a glancing answer or a choice 1, a blocked attack K.block; a miss holds; at the wall it slams for +K.slam and
// starts over at the centre. Fury never multiplies the slam; nothing is ever taken away.
import { describe, it, expect } from 'vitest'
import { newFight, strike } from '../fight'
import { raidStep } from '../raid'
import { simulateRaid } from './_sim'
import mod from './behemoth'

const K = mod.K
const o = { ability: mod.id, need: 99, lives: 99 }
const hit = (verdict, mode = 'typed', extra = {}) => ({ verdict, mode, ...extra })
const C = hit('clean')
const G = hit('glancing')
const H = hit('clean', 'choice')
const M = hit('miss')
const A = hit('clean', 'typed', { attack: true })
const run = (hits, s = newFight(), opts = o) => hits.reduce((x, h) => strike(x, h, opts), s)

describe('raid ability: behemoth (stampede)', () => {
  it('has the descriptor fields the contract asks for', () => {
    expect(mod.id).toBe('stampede')
    expect(typeof mod.icon).toBe('string')
    expect(mod.K).toEqual({ wall: 7, clean: 2, glance: 1, choice: 1, block: 2, slam: 3 })
    expect(mod.fxKeys).toEqual(['slam'])
    expect(mod.decision).toBeFalsy()
  })
  it('clean answers drive it 2 steps, glancing and choices 1, a blocked attack 2', () => {
    expect(run([C]).ab.steps).toBe(2)
    expect(run([G]).ab.steps).toBe(1)
    expect(run([H]).ab.steps).toBe(1)
    expect(run([A]).ab.steps).toBe(2)
    expect(run([hit('clean', 'typed', { inserted: 'minion' })]).ab.steps).toBe(2)
  })
  it('the 4th clean answer slams it into the wall: +3 on that strike, and it starts over', () => {
    const before = run([C, C, C])
    expect(before.ab.steps).toBe(6)
    const s = strike(before, C, o)
    expect(s.last.fx).toBe('slam')
    expect(s.last.fxVars).toEqual({ n: K.slam })
    expect(s.damage - before.damage).toBe(2 + K.slam)
    expect(s.ab.steps).toBe(0)
    expect(s.ab.slams).toBe(1)
  })
  it('seven choices reach the wall too', () => {
    const s = run(Array(7).fill(H))
    expect(s.last.fx).toBe('slam')
  })
  it('a miss holds it where it is (never pushed back) and the HUD says it dug in', () => {
    const s = run([C, M, M])
    expect(s.ab.steps).toBe(2)
    expect(s.ab.held).toBe(true)
    expect(mod.hud(s, { K })[0].labelKey).toBe('lg_hud_stampedeHeld')
    const t = strike(s, C, o)
    expect(t.ab.held).toBe(false)
    expect(mod.hud(t, { K })[0].labelKey).toBe('lg_hud_stampede')
    expect(run([C, hit('miss', 'typed', { attack: true })]).ab.steps).toBe(2)
  })
  it('the HUD is a track to the wall, ready when one clean answer slams it', () => {
    const h = (hits) => mod.hud(run(hits), { K })[0]
    expect(h([])).toMatchObject({ type: 'track', pos: 0, max: K.wall, ready: false, vars: { n: 0, m: K.wall } })
    expect(h([C, C]).ready).toBe(false)
    expect(h([C, C, H]).ready).toBe(true)
  })
  it('Fury never multiplies the slam', () => {
    const before = run([C, C, C])
    const s = strike(before, C, { ...o, fury: 2 })
    expect(s.damage - before.damage).toBe(2 * 2 + K.slam)
  })
  it('a power (Hint, 50:50) steps it like a choice', () => {
    const r = raidStep(newFight(), { _cardId: 1 }, { verdict: 'clean', mode: 'typed', aided: true }, { ability: mod.id, need: 30, lives: 3, dayHp: 30 })
    expect(r.next.ab.steps).toBe(K.choice)
  })
  it('never takes anything away: lives and damage are the base rules plus the slams', () => {
    const plain = run([M, C, M, H, M], newFight(), { need: 99, lives: 99 })
    const s = run([M, C, M, H, M])
    expect(s.livesLost).toBe(plain.livesLost)
    expect(s.damage).toBe(plain.damage)
  })
  it('a typical raid run slams it about 1 to 2 times', () => {
    // the reachability learner (75% right; 30% of right answers by choice where offered; 15% glancing), a run of 8 to
    // 12 cards against a boss of its real size (a run never ends the fight early; reachability.test.js's small bars
    // end it early and see about 1)
    let seed = 7
    const rand = () => { seed = (seed * 1103515245 + 12345) >>> 0; return seed / 4294967296 }
    const learner = () => {
      if (rand() >= 0.75) return { verdict: 'miss', mode: 'typed' }
      if (rand() < 0.3) return { verdict: 'clean', mode: 'choice' }
      if (rand() < 0.15) return { verdict: 'glancing', mode: 'typed', attackQ: { prompt: 'slip?', accepted: ['slip'] } }
      return { verdict: 'clean', mode: 'typed' }
    }
    let slams = 0
    const runs = 300
    for (let i = 0; i < runs; i++) {
      const n = [8, 10, 12][i % 3]
      const r = simulateRaid(mod.id, { n, answer: learner, dayHp: 95, lives: 8 })
      slams += r.log.filter((e) => e.after.last && e.after.last.fx === 'slam' && e.after.last.n !== (e.before.last && e.before.last.n)).length
    }
    const avg = slams / runs
    expect(avg).toBeGreaterThanOrEqual(1)
    expect(avg).toBeLessThanOrEqual(2.2)
  })
})
