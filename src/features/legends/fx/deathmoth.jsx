// What the deathmoth raid ability (Bookworm) LOOKS like, plus the knockout hold. DRAFT: the 'eat' effect is a
// placeholder (green ink drops drawn up off the page); the knockout hold is real. The fx contract is in fx/index.js,
// the juice in fx/_juice.js. Fixed bright colors (never theme tokens over the art).
import { center, anim } from './_kit'

const INK = '#4dff96'
const HOT = '#d8ffe6'

export default {
  effects: {
    // Eat (placeholder): drops of green ink rise off the page into the proboscis.
    eat: () => <>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="lgx" style={{ left: `${40 + i * 4}%`, top: `${58 + (i % 3) * 4}%`, width: 6, height: 6, borderRadius: '50%', background: i % 2 ? HOT : INK, boxShadow: `0 0 0 1.5px #08260f, 0 0 8px ${INK}`, '--h': `${-40 - (i % 3) * 10}px`, animation: anim('lgxRise', 700, i * 60) }} />)}
      <div className="lgx" style={{ ...center, width: 70, height: 70, borderRadius: '50%', border: `3px solid ${INK}`, boxShadow: `0 0 10px ${INK}`, '--s': 1.2, animation: anim('lgxRing', 520, 300) }} />
    </>,
  },
  floaters: { eat: 'lg_fx_eat' },
  floaterTone: { eat: 'success' },
  juice: {
    eat: { size: 'medium', shake: 1 },
  },
  css: `
@keyframes lgrDeathmothSip { 0%, 100% { transform: none } 40% { transform: scale(1.03, .97) } 70% { transform: scale(.99, 1.01) } }
.lgr-deathmoth-eat { transform-origin: 50% 100%; animation: lgrDeathmothSip 600ms ease-in-out both }
/* THE KNOCKOUT HOLD (data-down): the moth sags as if pinned. The wings lift a little and spread (never drop under the
   DEFEATED tag), the head stays on its neck (a tilt parted it from the body, check-joints), and in phase 3 the skull tips and its jaw
   shuts. No translate: the figure stays in frame. */
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-wingL { transform: rotate(4deg) }
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-wingR { transform: rotate(-4deg) }
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-skull { transform: rotate(-8deg) }
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-jaw { transform: translateY(-1.5px) }
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-foreR,
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-foreR1 { transform: rotate(-9deg) }
.lg-boss[data-motif="deathmoth"][data-down] .lg-deathmoth-foreL { transform: rotate(14deg) }
`,
}
