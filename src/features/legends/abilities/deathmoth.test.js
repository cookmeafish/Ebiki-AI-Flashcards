// Death's-Head Moth: Bookworm (draft raid boss). Spec: once per phase an honest "I don't know" (a skipped question)
// costs no heart: the moth eats the page instead and heals itself K.heal (never more than the damage this attempt dealt).
import { describe, it, expect } from 'vitest'
import { newFight, strike } from '../fight'
import { raidStep } from '../raid'
import mod from './deathmoth'

const K = mod.K
const o = { ability: mod.id }
const hit = (verdict, mode = 'typed', extra = {}) => ({ verdict, mode, ...extra })
const skip = hit('miss', 'typed', { skipped: true })
const run = (hits, s = newFight(), opts = o) => hits.reduce((x, h) => strike(x, h, opts), s)

describe('raid ability: deathmoth (bookworm)', () => {
  it('has the descriptor fields the contract asks for', () => {
    expect(mod.id).toBe('bookworm')
    expect(typeof mod.icon).toBe('string')
    expect(mod.K).toEqual({ perPhase: 1, heal: 1 })
    expect(mod.fxKeys).toEqual(['eat'])
    expect(mod.decision).toBeFalsy()
  })
  it('the first skip of a phase costs no heart, eats the page and heals the moth', () => {
    const before = run([hit('clean'), hit('clean')])
    const s = strike(before, skip, o)
    expect(s.livesLost).toBe(before.livesLost)
    expect(s.last.fx).toBe('eat')
    expect(s.damage).toBe(before.damage - K.heal)
    expect(s.ab.eaten).toBe(1)
  })
  it('the heal never exceeds the damage dealt (a skip before any hit heals nothing but still costs no heart)', () => {
    const s = strike(newFight(), skip, o)
    expect(s.livesLost).toBe(0)
    expect(s.damage).toBe(0)
    expect(s.last.fx).toBe('eat')
  })
  it('a second skip in the same phase is a plain miss', () => {
    const s1 = run([hit('clean'), skip])
    const s2 = strike(s1, skip, o)
    expect(s2.livesLost).toBe(s1.livesLost + 1)
    expect(s2.last.fx).toBe('')
    expect(s2.ab.eaten).toBe(1)
  })
  it('a new phase gives a new page', () => {
    const s1 = run([hit('clean'), skip], newFight(), { ...o, phase: 1 })
    const s2 = strike(s1, skip, { ...o, phase: 2 })
    expect(s2.livesLost).toBe(s1.livesLost)
    expect(s2.last.fx).toBe('eat')
    expect(s2.ab.eaten).toBe(2)
  })
  it('a plain wrong answer (not a skip) is never eaten', () => {
    const s = run([hit('clean'), hit('miss')])
    expect(s.livesLost).toBe(1)
    expect(s.last.fx).toBe('')
    expect(s.ab.eaten).toBe(0)
  })
  it('attacks and inserted questions are never eaten', () => {
    const base = run([hit('clean')])
    const a = strike(base, hit('miss', 'typed', { attack: true, skipped: true }), o)
    expect(a.livesLost).toBeGreaterThan(base.livesLost)
    expect(a.ab.eaten).toBe(0)
    const i = strike(base, hit('miss', 'typed', { inserted: 'minion', skipped: true }), o)
    expect(i.livesLost).toBeGreaterThan(base.livesLost)
    expect(i.ab.eaten).toBe(0)
  })
  it('the HUD shows whether this phase\'s page is still there', () => {
    const fresh = run([hit('clean')])
    const items = mod.hud(fresh, {})
    expect(Array.isArray(items)).toBe(true)
    expect(items.length).toBe(1)
    const eaten = run([hit('clean'), skip])
    expect(mod.hud(eaten, {})[0]).not.toEqual(items[0])
  })
  it('raidStep passes a skip through to the ability (info.skipped)', () => {
    const q = { _cardId: 7 }
    const before = run([hit('clean'), hit('clean')])
    const { next } = raidStep(before, q, { verdict: 'miss', mode: 'typed', skipped: true }, { ability: mod.id, need: 40, lives: 5, dayHp: 40 })
    expect(next.livesLost).toBe(before.livesLost)
    expect(next.last.fx).toBe('eat')
    const plain = raidStep(before, q, { verdict: 'miss', mode: 'typed' }, { ability: mod.id, need: 40, lives: 5, dayHp: 40 }).next
    expect(plain.livesLost).toBe(before.livesLost + 1)
  })
})
