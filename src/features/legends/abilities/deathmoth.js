// Death's-Head Moth (apex of the Crypt, DRAFT): BOOKWORM · family: a kindness tied to forgetting.
// Once per phase (K.perPhase) an honest "I don't know" (a skipped raid question) costs no heart: the moth eats the page
// instead and heals itself K.heal (never past the damage this attempt dealt). The skip is still an Again in Anki; only
// the heart is spared. A second skip in the same phase is a plain miss. Attacks and inserted questions are never eaten.
// Why: the learner chooses honesty over a guess, once a phase; nearest existing are the Seraph's Mercy (a marked
// question's miss costs no heart) and the Lich (an escaped minion heals him), but here the learner decides when.
import { tuned } from './_rules'

const K = { perPhase: 1, heal: 1 }

export default {
  id: 'bookworm', icon: '📖', K, fxKeys: ['eat'],
  sampleHint: { key: 'lg_hud_bookworm', vars: {} }, // tuning-ok: static
  init: () => ({ eaten: 0, used: 0 }),
  onPhase(s) { s.ab.used = 0 },
  onStrike(s, res, hit, ctx) {
    const k = tuned(K, ctx)
    if (ctx.kind !== 'normal' || ctx.right || !hit.skipped || s.ab.used >= k.perPhase) return
    res.lives = 0
    res.gorge = (res.gorge || 0) + k.heal
    s.ab.used++
    s.ab.eaten++
    res.fx = 'eat'
    res.fxVars = { n: k.heal } // the floater shows the heal ("Page eaten! +1"), so the player sees why the bar rose
  },
  // The page this phase: still there (1) or eaten (0).
  hud: (s, ctx) => {
    const k = tuned(K, ctx)
    const left = Math.max(0, k.perPhase - ((s.ab && s.ab.used) || 0))
    return [{ type: 'track', pos: left, max: k.perPhase, icon: '📖', labelKey: 'lg_hud_bookworm', tone: 'info' }]
  },
}
