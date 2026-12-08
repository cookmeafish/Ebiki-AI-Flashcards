// The Final Curtain (apex of the Theater, DRAFT): TYPECAST · family: a reward for answering the whole act typed.
// Each phase is an ACT. An act ends at its phase line (or when the run ends: settle). An act with at least K.minAnswers
// answers in it pays at its end: no "Show choices" used = a STANDING OVATION, +K.ovation damage; exactly one used = a
// CURTAIN CALL, +K.call. Two or more choices, or a short act, pay nothing; nothing is ever taken away. Misses are
// allowed; attacks and inserted questions count as answers. The Hint and 50:50 powers never count as a choice (raidStep
// passes them as hit.aided), so a power never quietly costs the ovation; a question counts as a choice once. Fury never
// multiplies the bonus (it is added by the ability, after the strike's own damage). A refund never gives a choice back.
// Why: it rewards recall over recognition across a whole act without ever taking anything; nothing is timed or hidden.
// Nearest existing: the Banshee (something happens at the phase line); none pays for a typed act.
import { barPhase, tuned } from './_rules'

const K = { minAnswers: 3, ovation: 3, call: 1 }

// What the act pays now: [damage, fx] (0 and '' when nothing).
export function actPay(ab, k) {
  if (!ab || (ab.answers || 0) < k.minAnswers) return [0, '']
  if (!ab.choices) return [k.ovation, 'ovation']
  if (ab.choices === 1) return [k.call, 'curtaincall']
  return [0, '']
}
const fresh = (phase) => ({ act: phase || 1, answers: 0, choices: 0 })

export default {
  id: 'typecast', icon: '🎭', K, fxKeys: ['ovation', 'curtaincall'],
  sampleHint: { key: 'lg_hud_typecast_short', vars: { n: 0, m: K.minAnswers } }, // tuning-ok: static
  init: (ctx) => ({ ...fresh(ctx && ctx.phase), owed: 0, owedFx: '', ovations: 0 }),
  // A phase line this answer's own strike did not close (a Sharpen bonus crossed it, or a new attempt starts in a later
  // phase): the act closes here and what it earned is paid on the next answer or at the run's end (onPhase deals none).
  onPhase(s, phase, ctx) {
    if ((s.ab.act || 1) >= phase) return
    const [n, fx] = actPay(s.ab, tuned(K, ctx))
    if (n > 0) { s.ab.owed = (s.ab.owed || 0) + n; s.ab.owedFx = fx }
    Object.assign(s.ab, fresh(phase))
  },
  onStrike(s, res, hit, ctx) {
    const ab = s.ab
    const k = tuned(K, ctx)
    if (ab.owed > 0) {
      res.dmg += ab.owed
      res.fx = ab.owedFx || 'ovation'
      res.fxVars = { n: ab.owed }
      if (res.fx === 'ovation') ab.ovations = (ab.ovations || 0) + 1
      ab.owed = 0; ab.owedFx = ''
    }
    ab.answers = (ab.answers || 0) + 1
    if (hit.mode === 'choice' && !hit.aided) ab.choices = (ab.choices || 0) + 1
    if (!ctx.bar) return
    const dealt = s.damage + res.dmg
    const left = ctx.bar.total - ((ctx.bar.before || 0) + dealt)
    const after = barPhase(ctx.bar, dealt)
    if (left <= 0 || after <= ctx.phase) return
    // This answer closes the act at its phase line: the curtain falls and the act is paid now.
    const [n, fx] = actPay(ab, k)
    if (n > 0) {
      res.dmg += n
      res.fx = fx
      res.fxVars = { n }
      if (fx === 'ovation') ab.ovations = (ab.ovations || 0) + 1
    }
    Object.assign(ab, fresh(after))
  },
  // The run ends with the boss standing: the act in progress takes its bow (and anything still owed is paid).
  settle(s, res, ctx) {
    if (Number.isFinite(ctx.need) && s.damage >= ctx.need) return
    const [n, fx] = actPay(s.ab, tuned(K, ctx))
    const total = n + (s.ab.owed || 0)
    if (!(total > 0)) return
    res.dmg = total
    res.fx = n > 0 ? fx : s.ab.owedFx || 'ovation'
    res.fxVars = { n: total }
    s.ab.owed = 0; s.ab.owedFx = ''
    Object.assign(s.ab, fresh(s.ab.act))
  },
  // The act's state, always shown: too short yet, an ovation coming, a curtain call coming, or no bow this act.
  hud: (s, ctx) => {
    const k = tuned(K, ctx)
    const ab = s.ab || fresh(1)
    const answers = ab.answers || 0
    const choices = ab.choices || 0
    if (choices >= 2) return [{ type: 'chip', icon: '🎭', key: 'lg_hud_typecast_none', tone: 'ink' }]
    if (answers < k.minAnswers) return [{ type: 'chip', icon: '🎭', key: 'lg_hud_typecast_short', vars: { n: answers, m: k.minAnswers }, tone: 'info' }]
    if (!choices) return [{ type: 'chip', icon: '👏', key: 'lg_hud_typecast_ovation', vars: { n: k.ovation }, tone: 'success', ready: true }]
    return [{ type: 'chip', icon: '🎭', key: 'lg_hud_typecast_call', vars: { n: k.call }, tone: 'warning' }]
  },
}
