// What Stampede (abilities/behemoth.js) LOOKS like, plus the Mammoth's drawing on its attack and in its fallen pose.
// The fx contract is in fx/index.js, the juice in fx/_juice.js. Fixed colors from its own drawing (slate hide, old
// ivory, arena bronze, sand), never theme tokens over the art.
//   slam  (big)  the right answers have driven it back to the arena wall: a sandstone wall slides in at the box's right
//                edge (beside the figure, never over it), the whole beast is shoved into it and SLAMS against it, its
//                flank squashed flat: a white burst at the contact, the wall cracks, blocks and sand burst out of it, and
//                the beast reels: the head jars, the ears flap, the eyes squeeze shut, the trunk whips, the spears in
//                its hide rattle; then it shakes it off and charges back to the center.
// Where its parts turn (the pivots) and the fallen pose come from impact/bosses/behemoth.parts.jsx (one source).
import { anim } from './_kit'
import { pivots, HOLD } from '../impact/bosses/behemoth.parts'

const INK = '#1d2230'
const STONE = '#c9a66b'
const STONE_LIT = '#e8cf9a'
const STONE_DARK = '#8a6a3a'
const SAND = '#d9b77a'

const B = '.lg-boss[data-motif="behemoth"]'
const P = (ph) => `[data-phase="${ph}"]`

// the arena wall: sandstone courses, offset like real masonry, with a bronze rail along the top
const Wall = () => (
  <svg viewBox="0 0 24 100" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block' }}>
    <rect x="0" y="0" width="24" height="100" fill={STONE} stroke={INK} strokeWidth="1.2" />
    {Array.from({ length: 9 }, (_, i) => <path key={`c${i}`} d={`M0 ${(i + 1) * 10.5}h24`} stroke={STONE_DARK} strokeWidth="1" />)}
    {Array.from({ length: 10 }, (_, i) => <path key={`j${i}`} d={`M${i % 2 ? 8 : 16} ${i * 10.5}v10.5`} stroke={STONE_DARK} strokeWidth="1" />)}
    <path d="M3 2v96" stroke={STONE_LIT} strokeWidth="1.6" strokeOpacity=".7" />
    <rect x="0" y="0" width="24" height="3.4" fill="#b07a38" stroke={INK} strokeWidth=".8" />
  </svg>
)
// the crack that spreads from where it hit
const Crack = () => (
  <svg viewBox="0 0 24 60" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M2 30l6-4 3 6 5-9 4 3 3-6M8 26l-2-9 4-5M11 32l2 10-4 6 3 8M16 23l3-10M20 26l2 9" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
)

// THE WALL stands at the box's RIGHT EDGE, in the boss's headroom beside it (left: 100%), never over the figure: the
// whole beast is shoved right into it (.lgr-behemoth-slam), its flank squashes flat against the stone, and the impact
// shows where they meet: a white burst, the crack spreading from that point, sand and blocks blown out of it.
const HIT_AT = 340 // ms: the moment the beast reaches the wall (32% of lgrBehemothSlam's 1100 ms)
const wall = (ms) => (
  <div key="w" className="lgx" style={{ left: '100%', top: '4%', width: 'max(9px, 15%)', height: '94%', transformOrigin: '0 100%', filter: 'drop-shadow(0.5cqw 0 0 #0006)', animation: anim('lgrBehemothWall', ms, 0, 'cubic-bezier(.3,.8,.3,1)') }}>
    <Wall />
    <div style={{ position: 'absolute', left: '-6%', top: '26%', width: '112%', height: '46%', animation: anim('lgrBehemothCrack', ms - HIT_AT, HIT_AT, 'ease-out') }}><Crack /></div>
  </div>
)
// the burst where flank meets stone: a white star at the wall's face, half height
const burst = (ms) => (
  <div key="b" className="lgx" style={{ left: '100%', top: '48%', width: '34%', aspectRatio: '1', marginLeft: '-17%', marginTop: '-17%', animation: anim('lgrBehemothBurst', ms, HIT_AT - 20, 'ease-out') }}>
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <path d="M20 0l4 13 13-6-8 11 11 4-12 3 7 12-11-7-4 10-3-11-11 6 6-11L0 21l13-3-8-11 11 5Z" fill="#fff8e6" stroke={STONE_DARK} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  </div>
)
// blocks blown out of the wall at the impact: up and back over the beast, and down into the sand
const rubble = (n, ms) => Array.from({ length: n }, (_, i) => (
  <div key={`r${i}`} className="lgx" style={{ left: `${98 + (i % 3) * 3}%`, top: `${38 + ((i * 11) % 22)}%`, width: `max(4px, ${4 + (i % 3) * 1.5}%)`, aspectRatio: '1.3', background: i % 2 ? STONE : STONE_LIT, border: `1px solid ${INK}`, borderRadius: '2px',
    '--x1': `${(i % 2 ? -1 : 0.4) * (8 + i * 5)}cqw`, '--r': `${(i % 2 ? 1 : -1) * (120 + i * 40)}deg`, animation: anim('lgrBehemothRubble', ms, HIT_AT + i * 25, 'cubic-bezier(.3,.6,.6,1)') }} />
))
// sand blown out at the impact, low along the wall's foot and around the point of contact
const cloud = (ms) => [0, 1, 2].map((i) => (
  <div key={`d${i}`} className="lgx" style={{ left: `${90 + i * 4}%`, top: `${34 + i * 20}%`, width: `${30 - i * 4}%`, aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle, ${SAND}cc 0 30%, ${SAND}55 55%, ${SAND}00 70%)`,
    animation: anim('lgrBehemothCloud', ms, HIT_AT + i * 50, 'ease-out') }} />
))

// a keyframe list -> CSS (frames: [percent, transform])
const kf = (name, frames) => `@keyframes ${name} { ${frames.map(([p, t]) => `${p} { transform: ${t || 'none'} }`).join(' ')} }`
const fxRule = (parts, anim2, ph = '') => `${parts.split(' ').map((p) => `${B}${ph}[data-fx="slam"] .lg-behemoth-${p}`).join(', ')} { animation: ${anim2} }`

// THE FALLEN POSE (data-down): the knockout's last frame, from the same HOLD table its keyframes end on
const holdCss = [1, 2, 3].map((ph) => Object.entries(HOLD[ph]).map(([part, t]) => `${B}${P(ph)}[data-down] .lg-behemoth-${part} { transform: ${t} }`).join('\n')).join('\n')

export default {
  effects: {
    slam: () => <div className="lgx" style={{ inset: 0 }}>{wall(1100)}{cloud(800)}{burst(420)}{rubble(7, 760)}</div>,
  },
  floaters: { slam: 'lg_fx_slam' },
  floaterTone: { slam: 'success' },
  // the asset view's replay: a right answer reaches the wall and the slam lands with it
  demo: { slam: { kind: 'hit', damage: 5, lives: 0, fxVars: { n: 3 } } },
  juice: {
    slam: { size: 'big', shake: 1, flash: 1, hitstop: 1, sfx: 'behemoth.slam' },
  },
  css: `
${pivots}
@keyframes lgrBehemothWall { 0% { transform: translateX(120%) scaleY(.9); opacity: 0 } 14% { transform: translateX(0) scaleY(1); opacity: 1 } 28% { transform: translateX(0) } 34% { transform: translateX(14%) skewY(-2deg) } 44% { transform: translateX(-4%) } 54% { transform: none } 86% { transform: none; opacity: 1 } 100% { transform: translateX(60%); opacity: 0 } }
@keyframes lgrBehemothCrack { 0% { transform: scale(.1); opacity: 0 } 8% { transform: scale(1.1); opacity: 1 } 20% { transform: scale(1) } 80% { opacity: 1 } 100% { transform: scale(1); opacity: 0 } }
@keyframes lgrBehemothRubble { 0% { transform: translate(0, 0) rotate(0); opacity: 0 } 6% { opacity: 1 } 100% { transform: translate(var(--x1), 34cqw) rotate(var(--r)); opacity: 0 } }
@keyframes lgrBehemothCloud { 0% { transform: scale(.2); opacity: 0 } 20% { opacity: 1 } 100% { transform: scale(1.5); opacity: 0 } }
/* THE WHOLE BEAST is shoved back into the wall at its side and slams against it, rebounds, then shakes it off */
/* (in % of the box, so the shove reaches the wall at any box size; pivot at the bottom RIGHT, the side that hits: the
   squash flattens the flank against the stone instead of pulling it off it) */
@keyframes lgrBehemothSlam { 0% { transform: none } 18% { transform: translateX(-4%) scale(1.02, .98) } 32% { transform: translateX(9%) rotate(2deg) scale(.95, 1.03) } 38% { transform: translateX(9%) rotate(1deg) scale(.86, 1.07) } 46% { transform: translateX(8%) scale(.9, 1.05) } 56% { transform: translateX(-5%) rotate(-2deg) scale(1.04, .97) } 66% { transform: translateX(2%) rotate(1deg) } 78% { transform: translateX(-1.5%) rotate(-1.5deg) } 88% { transform: translateX(.5%) rotate(.5deg) } 100% { transform: none } }
@keyframes lgrBehemothBurst { 0% { transform: scale(.1) rotate(0); opacity: 0 } 12% { transform: scale(1.1) rotate(10deg); opacity: 1 } 40% { transform: scale(.9) rotate(18deg); opacity: .9 } 100% { transform: scale(1.3) rotate(30deg); opacity: 0 } }
.lgr-behemoth-slam { transform-origin: 100% 100%; animation: lgrBehemothSlam 1100ms cubic-bezier(.3,.7,.3,1) both }
/* its words stay off its face and the phase 2 hood (the tallest part, at the top centre) and the phase 3 head (top
   left): the slam's floater sits UNDER its feet, in the headroom below the box; so do the shared strike labels
   ("HEAVY BLOW!") in phases 2 and 3 (phase 1's dome of hair keeps them above, where every boss has them) */
${B} [data-ab-floater] { bottom: auto !important; top: 99%; zoom: .88 } /* smaller under its feet: the fitted size ran to the card's edge */
${B}${P(2)} [data-strike-label], ${B}${P(3)} [data-strike-label] { bottom: auto !important; top: 99% }
/* ...AND ITS PARTS REEL (the drawing itself): the head jars, the ears flap, the eyes squeeze shut, the trunk whips, the
   spears in its hide rattle, then it shakes its head clear */
${kf('lgrBehemothJar', [['0%'], ['30%', 'rotate(-4deg)'], ['40%', 'rotate(5deg)'], ['54%', 'rotate(-3deg)'], ['68%', 'rotate(2deg)'], ['80%', 'rotate(-1deg)'], ['100%']])}
${kf('lgrBehemothJar3', [['0%'], ['30%', 'rotate(7deg)'], ['40%', 'translateY(1px) rotate(1deg)'], ['54%', 'rotate(4deg)'], ['68%', 'rotate(.5deg)'], ['80%', 'rotate(2deg)'], ['100%']])}
${kf('lgrBehemothWhip3', [['0%'], ['32%', 'rotate(12deg)'], ['46%', 'rotate(1deg)'], ['62%', 'rotate(6deg)'], ['78%', 'rotate(1deg)'], ['100%']])}
${kf('lgrBehemothFlap', [['0%'], ['32%', 'scale(1.14, .92)'], ['46%', 'scale(.94, 1.03)'], ['60%', 'scale(1.06, .97)'], ['100%']])}
${kf('lgrBehemothDaze', [['0%'], ['30%', 'scale(1.1, .1)'], ['62%', 'scale(1.1, .14)'], ['74%', 'scale(1.1, 1.1)'], ['100%']])}
${kf('lgrBehemothWhip', [['0%'], ['32%', 'rotate(14deg)'], ['46%', 'rotate(-10deg)'], ['62%', 'rotate(5deg)'], ['78%', 'rotate(-2deg)'], ['100%']])}
${kf('lgrBehemothClatter', [['0%'], ['32%', 'rotate(-8deg)'], ['42%', 'rotate(6deg)'], ['54%', 'rotate(-4deg)'], ['66%', 'rotate(2deg)'], ['100%']])}
${kf('lgrBehemothSquash', [['0%'], ['32%', 'scale(1.05, .93)'], ['50%', 'scale(.98, 1.02)'], ['100%']])}
${fxRule('head', 'lgrBehemothJar 1100ms ease-out both', P(1))}
${fxRule('head', 'lgrBehemothJar 1100ms ease-out both', P(2))}
${fxRule('head', 'lgrBehemothJar3 1100ms ease-out both', P(3))}
${fxRule('ears', 'lgrBehemothFlap 1000ms ease-out both')}
${fxRule('eye', 'lgrBehemothDaze 1000ms ease-out both')}
${fxRule('trunk', 'lgrBehemothWhip 1100ms ease-out both', P(1))}
${fxRule('trunk', 'lgrBehemothWhip 1100ms ease-out both', P(2))}
${fxRule('trunk', 'lgrBehemothWhip3 1100ms ease-out both', P(3))}
${fxRule('spears spearA spearB spearC', 'lgrBehemothClatter 1000ms ease-out both')}
${fxRule('legs', 'lgrBehemothSquash 900ms ease-out both', P(1))}
${fxRule('legs', 'lgrBehemothSquash 900ms ease-out both', P(2))}
/* THE ATTACK ON THE PLAYER (impact/assault.js charge + gore: it leaves at 120 ms, lands near 480 ms, holds to about
   1400 ms): it lowers its head, tusks forward, and CHARGES: the legs pump, the ears pin back, the eyes narrow; phase 2's
   hood spreads, phase 3 drops its raised foot and drives in with its tusks, jaw open. */
${kf('lgrBehemothLower', [['0%'], ['8%', 'translateY(-1px) rotate(-2deg)'], ['24%', 'translateY(3px) rotate(1.5deg) scale(.98)'], ['70%', 'translateY(3px) rotate(1deg) scale(.98)'], ['100%']])}
${kf('lgrBehemothLower3', [['0%'], ['8%', 'rotate(4deg)'], ['24%', 'translateY(2px) rotate(1deg)'], ['70%', 'translateY(2px) rotate(1deg)'], ['100%']])}
${kf('lgrBehemothPump', [['0%'], ['10%', 'scale(1.03, .95)'], ['18%', 'scale(.98, 1.03)'], ['26%', 'scale(1.03, .95)'], ['34%', 'scale(.98, 1.03)'], ['70%', 'scale(1.02, .97)'], ['100%']])}
${kf('lgrBehemothDrive3', [['0%'], ['10%', 'rotate(6deg)'], ['24%', 'rotate(-12deg)'], ['70%', 'rotate(-10deg)'], ['100%']])}
${kf('lgrBehemothPinOn', [['0%'], ['12%', 'scale(.88, .94)'], ['70%', 'scale(.88, .94)'], ['100%']])}
${kf('lgrBehemothNarrowOn', [['0%'], ['12%', 'scale(1.08, .45)'], ['70%', 'scale(1.08, .5)'], ['100%']])}
${kf('lgrBehemothHoodOn', [['0%'], ['12%', 'scale(1.28, .96)'], ['70%', 'scale(1.24, .97)'], ['100%']])}
${kf('lgrBehemothJawOn', [['0%'], ['12%', 'rotate(2deg)'], ['26%', 'rotate(-10deg)'], ['70%', 'rotate(-9deg)'], ['100%']])}
${B}${P(1)}[data-assault-on] .lg-behemoth-head, ${B}${P(2)}[data-assault-on] .lg-behemoth-head { animation: lgrBehemothLower 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}${P(3)}[data-assault-on] .lg-behemoth-head { animation: lgrBehemothLower3 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}${P(1)}[data-assault-on] .lg-behemoth-legs, ${B}${P(2)}[data-assault-on] .lg-behemoth-legs, ${B}${P(1)}[data-assault-on] .lg-behemoth-paw { animation: lgrBehemothPump 1500ms linear both }
${B}${P(3)}[data-assault-on] .lg-behemoth-legs { animation: lgrBehemothDrive3 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-behemoth-ears { animation: lgrBehemothPinOn 1500ms ease-out both }
${B}[data-assault-on] .lg-behemoth-eye { animation: lgrBehemothNarrowOn 1500ms ease-out both }
${B}[data-assault-on] .lg-behemoth-hood { animation: lgrBehemothHoodOn 1500ms ease-out both }
${B}[data-assault-on] .lg-behemoth-jaw { animation: lgrBehemothJawOn 1500ms ease-out both }
/* THE KNOCKOUT HOLD (data-down): on its knees, the legs folded, the tusks dug into the sand, the trunk limp, the eyes
   shut, the head still lifted. The same values the knockout's keyframes end on (HOLD). */
${holdCss}
`,
}
