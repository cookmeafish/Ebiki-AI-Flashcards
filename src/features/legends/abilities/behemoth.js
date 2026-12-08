// The Arena Mammoth (apex of the Beast Pit, DRAFT): STAMPEDE · family: a tug toward a wall, paid when it hits it.
// A line of K.wall steps runs from the centre of the arena to its wall, and the HUD always shows where the mammoth
// stands on it. Every right answer drives it back toward the wall: a CLEAN typed answer K.clean steps (Focus-aware,
// hitClean), a glancing answer or a choice K.glance / K.choice (the Hint and 50:50 powers are struck like a choice),
// a BLOCKED attack K.block. Inserted questions count like raid questions. A miss HOLDS it where it is (it digs in, the
// HUD says so): nothing is ever taken back. When it reaches the wall it SLAMS into it: +K.slam damage to the boss on
// that strike, and it charges back to the centre (the step count starts over at 0; steps past the wall are not
// carried). A new run or a rally starts it at the centre (no dayState).
// Fury never multiplies the slam (it is added by the ability, after the strike's own damage). An overturned answer
// (re-check, appeal) is refunded in hearts and damage only, like every ability: the mammoth does not step for it.
// Numbers (the independent concept review): a wall of 7 is 4 clean answers, or 7 with choices; at 5 or 6 it slammed on
// every 3rd clean answer (3+ slams a run, too often). Measured: about 1 to 2 slams in a typical raid (behemoth.test.js,
// reachability.test.js REACH=1).
// Why: it rewards typed recall (2 steps against 1) and blocking its attacks, it moves on every right answer of any
// kind, and nothing is timed, hidden or taken away. Nearest existing: the Horseman's road (every right answer one
// stretch, a miss can throw it away); here a miss never costs ground and clean answers and blocks count double.
import { tuned, hitClean } from './_rules'

const K = { wall: 7, clean: 2, glance: 1, choice: 1, block: 2, slam: 3 }

// How many steps this answer drives it (0 = a miss: it holds).
export function stepsFor(hit, ctx, res, k) {
  if (!ctx.right) return 0
  if (ctx.kind === 'attack') return k.block
  if (hit.mode === 'choice') return k.choice
  return hitClean(ctx, res) ? k.clean : k.glance
}

export default {
  id: 'stampede', icon: '🦣', K, fxKeys: ['slam'],
  sampleHint: { key: 'lg_hud_stampede', vars: { n: 0, m: K.wall } }, // tuning-ok: static
  init: () => ({ steps: 0, held: false, slams: 0 }),
  onStrike(s, res, hit, ctx) {
    const k = tuned(K, ctx)
    const n = stepsFor(hit, ctx, res, k)
    if (!n) { s.ab.held = true; return }
    s.ab.held = false
    s.ab.steps = (s.ab.steps || 0) + n
    if (s.ab.steps < k.wall) return
    // the wall: it slams into it and charges back to the centre
    res.dmg += k.slam
    res.fx = 'slam'
    res.fxVars = { n: k.slam }
    s.ab.steps = 0
    s.ab.slams = (s.ab.slams || 0) + 1
  },
  // Where it stands, always shown; after a miss the label says it dug in (it held, nothing lost). `ready` = one clean
  // answer (or a block) slams it.
  hud: (s, ctx) => {
    const k = tuned(K, ctx)
    const steps = (s.ab && s.ab.steps) || 0
    const vars = { n: steps, m: k.wall }
    return [{ type: 'track', pos: steps, max: k.wall, icon: '🦣', labelKey: s.ab && s.ab.held ? 'lg_hud_stampedeHeld' : 'lg_hud_stampede', vars, tone: 'warning', ready: k.wall - steps <= k.clean }]
  },
}
