// What Typecast (abilities/finalcurtain.js) LOOKS like. The fx contract is in fx/index.js, the juice in fx/_juice.js.
// Fixed colors from its own drawing (plum velvet, antique gold, amber), never theme tokens over the art. A first draft:
// simple shapes, to be judged and polished by a later review of the fight look.
//   ovation      (big)     an act answered with no choices: gold roses rain down on it and two warm footlight beams
//                          sweep up; the whole curtain takes a deep, grand bow and rises again.
//   curtaincall  (medium)  an act with one choice: a single rose and one beam; a smaller bow.
import { anim } from './_kit'

const GOLD = '#e6c35c'
const AMBER = '#ffb22e'
const CORE = '#fff1c2'
const ROSE = '#c8324e'
const INK = '#1a0a16'

const Rose = ({ i }) => (
  <svg viewBox="0 0 12 12" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
    <circle cx="6" cy="6" r="5" fill={i % 3 === 1 ? GOLD : ROSE} stroke={INK} strokeWidth="1" />
    <path d="M6 3.2a2.8 2.8 0 1 1-2.6 3.8M6 4.8a1.2 1.2 0 1 0 1.2 1.2" fill="none" stroke={CORE} strokeWidth=".9" strokeLinecap="round" />
  </svg>
)

const rain = (n, ms) => Array.from({ length: n }, (_, i) => (
  <div key={`r${i}`} className="lgx" style={{ left: `${18 + ((i * 37) % 64)}%`, top: `${4 + (i % 3) * 6}%`, width: 'max(8px, 7%)', aspectRatio: '1', '--spin': `${i % 2 ? 220 : -200}deg`, animation: anim('lgxFall', ms, i * 70, 'ease-in') }}>
    <Rose i={i} />
  </div>
))
const beams = (sides) => sides.map((s) => (
  <div key={`b${s}`} className="lgx" style={{ left: `${50 + s * 26}%`, bottom: 0, width: 'max(12px, 14%)', height: '96%', transformOrigin: '50% 100%', background: `linear-gradient(0deg, ${AMBER}cc, ${GOLD}55 50%, ${GOLD}00)`, '--r': `${-s * 12}deg`, animation: anim('lgrFinalcurtainBeam', 900, 0) }} />
))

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
@keyframes lgrFinalcurtainBeam { 0% { transform: translateX(-50%) rotate(var(--r)) scaleY(0); opacity: 0 } 25% { transform: translateX(-50%) rotate(var(--r)) scaleY(1); opacity: .9 } 70% { opacity: .8 } 100% { transform: translateX(-50%) rotate(var(--r)) scaleY(1); opacity: 0 } }
/* THE BOSS BOWS (the whole figure, from its hem): a grand deep bow for an ovation, a small one for a curtain call */
@keyframes lgrFinalcurtainBow { 0% { transform: none } 20% { transform: rotate(-3deg) scale(1.03, 1.06) } 48% { transform: rotate(-9deg) scale(1.02, .9) } 66% { transform: rotate(-8deg) scale(1.02, .91) } 86% { transform: rotate(1deg) scale(1, 1.02) } 100% { transform: none } }
@keyframes lgrFinalcurtainNod { 0% { transform: none } 30% { transform: rotate(-7deg) scale(1, .93) } 60% { transform: rotate(-5deg) scale(1, .95) } 100% { transform: none } }
.lgr-finalcurtain-ovation { transform-origin: 50% 100%; animation: lgrFinalcurtainBow 1100ms cubic-bezier(.3,.7,.3,1) both }
.lgr-finalcurtain-curtaincall { transform-origin: 50% 100%; animation: lgrFinalcurtainNod 700ms cubic-bezier(.3,.7,.3,1) both }
`,
}
