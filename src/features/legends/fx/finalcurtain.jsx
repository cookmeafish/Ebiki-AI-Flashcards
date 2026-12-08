// What Typecast (abilities/finalcurtain.js) LOOKS like, plus the Curtain's drawing on its attack and in its fallen pose.
// The fx contract is in fx/index.js, the juice in fx/_juice.js. Fixed colors from its own drawing (plum velvet,
// antique gold, amber), never theme tokens over the art.
//   ovation      (big)     an act answered with no choices: gold roses rain down on it and two warm footlight beams
//                          sweep up; the curtain takes a deep, grand bow: the rail dips forward, one glove sweeps
//                          across its waist and the other flourishes out, the eye shuts with pleasure (phase 2: the
//                          tongue rolls back in; phase 3: the gilt head bows low on its neck), then it rises again.
//   curtaincall  (medium)  an act with one choice: a single rose and one beam; a smaller bow, the same parts.
// Where its parts turn (the pivots) and the fallen pose come from impact/bosses/finalcurtain.parts.jsx (one source).
import { anim } from './_kit'
import { pivots, HOLD, HOLD_FILTER } from '../impact/bosses/finalcurtain.parts'

const GOLD = '#e6c35c'
const AMBER = '#ffb22e'
const CORE = '#fff1c2'
const ROSE = '#c8324e'
const INK = '#1a0a16'

const B = '.lg-boss[data-motif="finalcurtain"]'
const P = (ph) => `[data-phase="${ph}"]`

const Rose = ({ i }) => (
  <svg viewBox="0 0 12 12" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
    <circle cx="6" cy="6" r="5" fill={i % 3 === 1 ? GOLD : ROSE} stroke={INK} strokeWidth="1" />
    <path d="M6 3.2a2.8 2.8 0 1 1-2.6 3.8M6 4.8a1.2 1.2 0 1 0 1.2 1.2" fill="none" stroke={CORE} strokeWidth=".9" strokeLinecap="round" />
  </svg>
)

const rain = (n, ms) => Array.from({ length: n }, (_, i) => (
  <div key={`r${i}`} className="lgx" style={{ left: `${18 + ((i * 37) % 64)}%`, top: `${4 + (i % 3) * 6}%`, width: 'max(11px, 10%)', aspectRatio: '1', '--spin': `${i % 2 ? 220 : -200}deg`, animation: anim('lgxFall', ms, i * 70, 'ease-in') }}>
    <Rose i={i} />
  </div>
))
const beams = (sides) => sides.map((s) => (
  <div key={`b${s}`} className="lgx" style={{ left: `${50 + s * 26}%`, bottom: 0, width: 'max(12px, 14%)', height: '96%', transformOrigin: '50% 100%', background: `linear-gradient(0deg, ${AMBER}cc, ${GOLD}55 50%, ${GOLD}00)`, '--r': `${-s * 12}deg`, animation: anim('lgrFinalcurtainBeam', 900, 0) }} />
))

// a keyframe list -> CSS (frames: [percent, transform])
const kf = (name, frames) => `@keyframes ${name} { ${frames.map(([p, t]) => `${p} { transform: ${t || 'none'} }`).join(' ')} }`
// the bow on its parts, `f` = how deep (1 = the ovation, a curtain call is smaller)
const bowCss = (key, f, ms) => {
  const d = (v) => +(v * f).toFixed(2)
  const N = `lgrFinalcurtain${key}`
  const sel = (parts, ph = '') => parts.split(' ').map((p) => `${B}${ph}[data-fx="${key === 'Bow' ? 'ovation' : 'curtaincall'}"] .lg-finalcurtain-${p}`).join(', ')
  const at = (a) => `${a} ${ms}ms cubic-bezier(.3,.7,.3,1) both`
  return `
${kf(`${N}Rail`, [['0%'], ['24%', `translateY(${d(-1.5)}px)`], ['50%', `translateY(${d(3)}px) scale(1, ${1 - d(0.08)})`], ['68%', `translateY(${d(3)}px) scale(1, ${1 - d(0.07)})`], ['88%', `translateY(${d(-0.6)}px)`], ['100%']])}
${kf(`${N}Sweep`, [['0%'], ['24%', `rotate(${d(-6)}deg)`], ['50%', `rotate(${d(16)}deg)`], ['68%', `rotate(${d(14)}deg)`], ['100%']])}
${kf(`${N}Flourish`, [['0%'], ['24%', `rotate(${d(6)}deg)`], ['50%', `rotate(${d(-22)}deg)`], ['68%', `rotate(${d(-20)}deg)`], ['100%']])}
${kf(`${N}Flourish2`, [['0%'], ['24%', `rotate(${d(-3)}deg)`], ['50%', `rotate(${d(9)}deg)`], ['68%', `rotate(${d(8)}deg)`], ['100%']])}
${kf(`${N}Sweep2`, [['0%'], ['24%', `rotate(${d(3)}deg)`], ['50%', `rotate(${d(-9)}deg)`], ['68%', `rotate(${d(-8)}deg)`], ['100%']])}
${kf(`${N}Eye`, [['0%'], ['24%', 'scale(1.1)'], ['44%', 'scale(1.05, .12)'], ['72%', 'scale(1.05, .14)'], ['100%']])}
${kf(`${N}PanelL`, [['0%'], ['50%', `skewX(${d(5)}deg)`], ['68%', `skewX(${d(4)}deg)`], ['100%']])}
${kf(`${N}PanelR`, [['0%'], ['50%', `skewX(${d(5)}deg)`], ['68%', `skewX(${d(4)}deg)`], ['100%']])}
${kf(`${N}Tongue`, [['0%'], ['50%', `rotate(${d(8)}deg) scale(.9, ${1 - d(0.3)})`], ['68%', `rotate(${d(7)}deg) scale(.9, ${1 - d(0.28)})`], ['100%']])}
${kf(`${N}Head`, [['0%'], ['24%', `rotate(${d(2)}deg)`], ['50%', `rotate(${d(-4)}deg) scale(${1 - d(0.04)})`], ['68%', `rotate(${d(-3.5)}deg) scale(${1 - d(0.04)})`], ['100%']])}
${sel('cornice tassels')} { animation: ${at(`${N}Rail`)} }
${sel('eye')} { animation: ${at(`${N}Eye`)} }
${sel('panelL')} { animation: ${at(`${N}PanelL`)} }
${sel('panelR')} { animation: ${at(`${N}PanelR`)} }
${sel('gloveL', P(1))} { animation: ${at(`${N}Sweep`)} }
${sel('gloveR', P(1))} { animation: ${at(`${N}Flourish`)} }
${sel('gloveL', P(2))} { animation: ${at(`${N}Sweep2`)} }
${sel('gloveR', P(2))} { animation: ${at(`${N}Flourish2`)} }
${sel('gloveL', P(3))} { animation: ${at(`${N}Flourish`)} }
${sel('gloveR', P(3))} { animation: ${at(`${N}Flourish`)} }
${sel('tongue')} { animation: ${at(`${N}Tongue`)} }
${sel('head')} { animation: ${at(`${N}Head`)} }
`
}

// THE FALLEN POSE (data-down): the knockout's last frame, from the same HOLD table its keyframes end on
const holdCss = [1, 2, 3].map((ph) => Object.entries(HOLD[ph]).map(([part, t]) => `${B}${P(ph)}[data-down] .lg-finalcurtain-${part} { transform: ${t} }`).join('\n')).join('\n')

export default {
  effects: {
    ovation: () => <div className="lgx" style={{ inset: 0 }}>{beams([-1, 1])}{rain(9, 1000)}</div>,
    curtaincall: () => <div className="lgx" style={{ inset: 0 }}>{beams([1])}{rain(3, 900)}</div>,
  },
  floaters: { ovation: 'lg_fx_ovation', curtaincall: 'lg_fx_curtaincall' },
  floaterTone: { ovation: 'success', curtaincall: 'success' },
  // the asset view's replay: a right answer closes the act and the bonus lands with it
  demo: { ovation: { kind: 'hit', damage: 5, lives: 0, fxVars: { n: 3 } }, curtaincall: { kind: 'hit', damage: 3, lives: 0, fxVars: { n: 1 } } },
  juice: {
    ovation: { size: 'big', shake: 1, flash: 1, hitstop: 1, sfx: 'finalcurtain.ovation' },
    curtaincall: { size: 'medium', shake: 1, sfx: 'finalcurtain.curtaincall' },
  },
  css: `
${pivots}
@keyframes lgrFinalcurtainBeam { 0% { transform: translateX(-50%) rotate(var(--r)) scaleY(0); opacity: 0 } 25% { transform: translateX(-50%) rotate(var(--r)) scaleY(1); opacity: .9 } 70% { opacity: .8 } 100% { transform: translateX(-50%) rotate(var(--r)) scaleY(1); opacity: 0 } }
/* THE BOSS BOWS (the whole figure, from its hem): a grand deep bow for an ovation, a small one for a curtain call */
@keyframes lgrFinalcurtainBow { 0% { transform: none } 20% { transform: rotate(-3deg) scale(1.03, 1.06) } 48% { transform: rotate(-9deg) scale(1.02, .9) } 66% { transform: rotate(-8deg) scale(1.02, .91) } 86% { transform: rotate(1deg) scale(1, 1.02) } 100% { transform: none } }
@keyframes lgrFinalcurtainNod { 0% { transform: none } 30% { transform: rotate(-7deg) scale(1, .93) } 60% { transform: rotate(-5deg) scale(1, .95) } 100% { transform: none } }
.lgr-finalcurtain-ovation { transform-origin: 50% 100%; animation: lgrFinalcurtainBow 1100ms cubic-bezier(.3,.7,.3,1) both }
.lgr-finalcurtain-curtaincall { transform-origin: 50% 100%; animation: lgrFinalcurtainNod 700ms cubic-bezier(.3,.7,.3,1) both }
/* ...AND ITS PARTS BOW (the drawing itself) */
${bowCss('Bow', 1, 1100)}
${bowCss('Call', 0.55, 700)}
/* THE ATTACK ON THE PLAYER (impact/assault.js reach + pluck: the arm leaves at 120 ms, the claws close on the heart near
   440 ms, the arm reels back in near 1300 ms): the reaching glove draws back, then LASHES out toward the hearts and
   holds there, the eye glares, the panel by it flares open to let the arm out; phase 2's tongue lashes after it,
   phase 3's head leans in and its jaw snaps. */
${kf('lgrFinalcurtainReach1', [['0%'], ['8%', 'rotate(16deg) scale(.94)'], ['24%', 'translate(4px, -2px) rotate(-24deg) scale(1.1)'], ['70%', 'translate(4px, -2px) rotate(-20deg) scale(1.08)'], ['88%', 'rotate(-4deg)'], ['100%']])}
${kf('lgrFinalcurtainReach2', [['0%'], ['8%', 'rotate(-8deg)'], ['24%', 'translate(-2px, 5px) rotate(10deg)'], ['70%', 'translate(-2px, 4px) rotate(8deg)'], ['100%']])}
${kf('lgrFinalcurtainReach3', [['0%'], ['8%', 'rotate(6deg)'], ['24%', 'translate(1px, -3px) rotate(-12deg)'], ['70%', 'translate(1px, -3px) rotate(-10deg)'], ['100%']])}
${kf('lgrFinalcurtainGlareOn', [['0%'], ['8%', 'scale(.9, .5)'], ['24%', 'scale(1.35)'], ['70%', 'scale(1.3)'], ['100%']])}
${kf('lgrFinalcurtainOpenR', [['0%'], ['8%', 'rotate(1deg)'], ['24%', 'rotate(-5deg)'], ['70%', 'rotate(-4deg)'], ['100%']])}
${kf('lgrFinalcurtainTongueOn', [['0%'], ['8%', 'rotate(6deg)'], ['24%', 'rotate(-14deg)'], ['70%', 'rotate(-10deg)'], ['100%']])}
${kf('lgrFinalcurtainLeanIn', [['0%'], ['8%', 'rotate(1.5deg)'], ['24%', 'rotate(-2deg)'], ['70%', 'rotate(-1.5deg)'], ['100%']])}
${kf('lgrFinalcurtainBite', [['0%'], ['8%', 'rotate(-10deg)'], ['24%', 'rotate(1deg)'], ['34%', 'rotate(-6deg)'], ['46%', 'rotate(0deg)'], ['100%']])}
${B}${P(1)}[data-assault-on] .lg-finalcurtain-gloveR { animation: lgrFinalcurtainReach1 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}${P(2)}[data-assault-on] .lg-finalcurtain-gloveR { animation: lgrFinalcurtainReach2 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}${P(3)}[data-assault-on] .lg-finalcurtain-gloveR { animation: lgrFinalcurtainReach3 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-finalcurtain-eye { animation: lgrFinalcurtainGlareOn 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}${P(1)}[data-assault-on] .lg-finalcurtain-panelR, ${B}${P(3)}[data-assault-on] .lg-finalcurtain-panelR { animation: lgrFinalcurtainOpenR 1500ms ease-out both }
${B}[data-assault-on] .lg-finalcurtain-tongue { animation: lgrFinalcurtainTongueOn 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-finalcurtain-head { animation: lgrFinalcurtainLeanIn 1500ms ease-out both }
${B}[data-assault-on] .lg-finalcurtain-jaw { animation: lgrFinalcurtainBite 1500ms ease-out both }
/* THE KNOCKOUT HOLD (data-down): the curtain has fallen. The rail hangs broken at its right end, the velvet slumped,
   the eye shut, the gloves limp; phase 3's gilt head dropped on its neck, jaw slack, eye dark. No translate of the
   whole figure: it stays in frame. The same values the knockout's keyframes end on (HOLD). */
${holdCss}
${B}${P(3)}[data-down] .lg-finalcurtain-headeye { filter: ${HOLD_FILTER.headeye} }
/* phase 3's face hangs LOW in its box (the gilt head on the long neck), where the defeated tag sits: the tag goes up
   onto the cornice instead, so the fallen face stays clear (the tag, and its pop inside the knockout, both) */
${B}${P(3)} [data-ko-tag], ${B}${P(3)} [data-ko-tag-in] { top: -4px !important }
/* its strike labels ("HEAVY BLOW!") pop in from a smaller size: the box sits at the card's left edge and the shared
   pop's 2.4x start ran past it */
${B} [data-strike-label] { animation-name: lgrFinalcurtainLabel !important }
@keyframes lgrFinalcurtainLabel { 0% { transform: translateX(-50%) scale(1.35) rotate(-4deg); opacity: 0 } 16% { transform: translateX(-50%) scale(.92) rotate(2deg); opacity: 1 } 26% { transform: translateX(-50%) scale(1.05) rotate(-1deg) } 36% { transform: translateX(-50%) scale(1) rotate(0) } 78% { opacity: 1 } 100% { transform: translateX(-50%) translateY(calc(-1 * min(8px, 6cqh))); opacity: 0 } }
`,
}
