// The Final Curtain: Typecast (draft raid boss). Spec: each phase is an act; an act of at least K.minAnswers answers
// pays at its end (the phase line, or the run's end): no "Show choices" = +K.ovation, one = +K.call, more = nothing.
// Powers (Hint, 50:50: hit.aided) never count as a choice; Fury never multiplies the bonus; nothing is taken away.
import { describe, it, expect } from 'vitest'
import { newFight, strike, settleFight } from '../fight'
import { raidStep } from '../raid'
import mod, { actPay } from './finalcurtain'

const K = mod.K
const bar = { total: 30, before: 0, phases: 3 }
const o = { ability: mod.id, need: 30, lives: 99, bar }
const hit = (verdict, mode = 'typed', extra = {}) => ({ verdict, mode, ...extra })
const C = hit('clean')
const H = hit('clean', 'choice')
const M = hit('miss')
const run = (hits, s = newFight(), opts = o) => hits.reduce((x, h) => strike(x, h, opts), s)

describe('raid ability: finalcurtain (typecast)', () => {
  it('has the descriptor fields the contract asks for', () => {
    expect(mod.id).toBe('typecast')
    expect(typeof mod.icon).toBe('string')
    expect(mod.K).toEqual({ minAnswers: 3, ovation: 3, call: 1 })
    expect(mod.fxKeys).toEqual(['ovation', 'curtaincall'])
    expect(mod.decision).toBeFalsy()
  })
  it('a typed act pays a standing ovation at the phase line, on the answer that crosses it', () => {
    const before = run([C, C, C, C])
    const s = strike(before, C, o)
    expect(s.last.fx).toBe('ovation')
    expect(s.damage - before.damage).toBe(2 + K.ovation)
    expect(s.ab.answers).toBe(0)
    expect(s.ab.act).toBe(2)
  })
  it('misses are allowed in an ovation act', () => {
    const s = run([M, C, C, C, C, C])
    expect(s.last.fx).toBe('ovation')
  })
  it('one choice in the act is a curtain call; two pay nothing', () => {
    expect(run([H, C, C, C, C]).last.fx).toBe('curtaincall')
    const two = run([H, H, C, C, C, C])
    expect(two.last.fx).toBe('')
    expect(two.ab.act).toBe(2)
  })
  it('a short act pays nothing', () => {
    expect(actPay({ answers: K.minAnswers - 1, choices: 0 }, K)).toEqual([0, ''])
    expect(actPay({ answers: K.minAnswers, choices: 0 }, K)).toEqual([K.ovation, 'ovation'])
    const short = { ...o, bar: { total: 6, before: 0, phases: 3 }, need: 6 }
    const s = run([C, C], newFight(), short) // the second answer crosses the line with only 2 answers in the act
    expect(s.last.fx).toBe('')
  })
  it('a power (Hint, 50:50) is never a choice, though it is struck like one', () => {
    const aided = hit('clean', 'choice', { aided: true })
    const s = run([aided, C, C, C, C])
    expect(s.ab.choices).toBe(0)
    const r = raidStep(newFight(), { _cardId: 1 }, { verdict: 'clean', mode: 'typed', aided: true }, { ability: mod.id, need: 30, lives: 3, dayHp: 30 })
    expect(r.next.ab.choices).toBe(0)
    expect(r.next.damage).toBe(1)
  })
  it('Fury never multiplies the bonus', () => {
    const before = run([C, C, C, C])
    const s = strike(before, C, { ...o, fury: 2 })
    expect(s.damage - before.damage).toBe(2 * 2 + K.ovation)
  })
  it('the act in progress takes its bow when the run ends, and pays nothing when the act was short', () => {
    const s = settleFight(run([C, M, C]), o)
    expect(s.last.fx).toBe('ovation')
    const t = run([C, C])
    expect(settleFight(t, o)).toBe(t)
  })
  it('attacks and inserted questions count as answers of the act', () => {
    const s = run([C, hit('clean', 'typed', { attack: true }), hit('miss', 'typed', { inserted: 'minion' })])
    expect(s.ab.answers).toBe(3)
  })
  it('never takes anything away: lives and damage are the base rules plus the bonus', () => {
    const plain = run([M, M, H, H], newFight(), { need: 30, lives: 99, bar })
    const s = run([M, M, H, H])
    expect(s.livesLost).toBe(plain.livesLost)
    expect(s.damage).toBe(plain.damage)
  })
  it('the HUD always shows the act state', () => {
    const at = (hits) => mod.hud(run(hits), { K })[0].key
    expect(at([])).toBe('lg_hud_typecast_short')
    expect(at([C, C, C])).toBe('lg_hud_typecast_ovation')
    expect(at([H, C, C])).toBe('lg_hud_typecast_call')
    expect(at([H, H])).toBe('lg_hud_typecast_none')
  })
})
