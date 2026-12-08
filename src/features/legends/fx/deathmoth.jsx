// What Bookworm (abilities/deathmoth.js) LOOKS like, plus the moth's drawing on its attack and in its fallen pose. The
// fx contract is in fx/index.js, the juice in fx/_juice.js. Fixed bright colors (never theme tokens over the art).
//   eat   (medium)  an honest skip: the moth tears a page out of its book and draws it up into its mouth (phase 3: into
//                   the skull's jaw), the page crumpling as it goes, a green ink bead climbing ahead of it; a green ring
//                   and three small crosses where it swallows (it heals). The whole moth gulps; the book is yanked, the
//                   proboscis tugs, phase 3's jaw chews.
// Where the book and the mouth are (box %) changes with the phase: the [data-dm-eat] variables below.
import { anim } from './_kit'

const INK = '#1d2230'
const BEAD = '#4dff96'
const BEAD_HI = '#d8ffe6'
const PAPER = '#f6e6c4'
const BLOOD = '#5b1430'

const B = '.lg-boss[data-motif="deathmoth"]'

export default {
  effects: {
    eat: () => <div className="lgx" data-dm-eat="" style={{ inset: 0 }}>
      {/* scraps torn off the book's edge */}
      {[0, 1, 2, 3].map((i) => <div key={`s${i}`} className="lgx" style={{ left: 'var(--dm-bx)', top: 'var(--dm-by)', width: 'max(4px, 4.5%)', aspectRatio: '7 / 5', background: i % 2 ? '#efd9a8' : PAPER, border: `1px solid ${INK}`, clipPath: 'polygon(0 0, 100% 20%, 80% 100%, 10% 80%)',
        '--a': `${-150 + i * 40}deg`, '--d': `${-14 - (i % 2) * 6}px`, '--spin': `${i % 2 ? 260 : -260}deg`, animation: anim('lgxShard', 480, 120 + i * 30) }} />)}
      {/* the green ink bead climbing the proboscis ahead of the page, a glow behind it */}
      <div className="lgx" style={{ width: 'max(5px, 5%)', aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, ${BEAD_HI}, ${BEAD} 55%, #0f7a3f)`, boxShadow: `0 0 0 1px #08260f, 0 0 6px ${BEAD}, 0 0 14px ${BEAD}`, animation: anim('lgrDeathmothBead', 780, 0, 'linear') }} />
      {/* the page itself, a third of the boss's book: torn out at the book, drawn up the proboscis, crumpled into the
          mouth. Sized from the box, so a compact arena gets a small page and a full one a readable one. */}
      <div className="lgx" style={{ width: 'max(10px, 12%)', aspectRatio: '20 / 26', filter: 'drop-shadow(0 0 2px #fff1cf)', animation: anim('lgrDeathmothPage', 780, 0, 'linear') }}>
        <svg viewBox="0 0 20 26" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
          <path d="M1.5 1h13l4 4v17.4l-1.6 1.8-1.5-1.4-1.7 1.8-1.5-1.5-1.7 1.8-1.5-1.5-1.7 1.8-1.5-1.5-1.7 1.8L1.5 23.4Z" fill={PAPER} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M14.5 1v4h4" fill="#d9c49a" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
          <path d="M4 8.4c2-.6 4 .4 6 0s3-.6 5 0M4 11.8c2-.5 3.6.5 5.6 0s3.8-.6 5.6 0M4 15.2c2-.6 4 .4 6 0M4 18.6c1.6-.4 3.4.4 5.4 0" fill="none" stroke={BLOOD} strokeWidth=".9" strokeLinecap="round" />
        </svg>
      </div>
      {/* swallowed: a green ring at the mouth and three crosses rising (it heals) */}
      <div className="lgx" style={{ left: 'var(--dm-mx)', top: 'var(--dm-my)', width: 'max(14px, 20%)', aspectRatio: '1', borderRadius: '50%', border: `2px solid ${BEAD}`, boxShadow: `0 0 8px ${BEAD}, inset 0 0 6px ${BEAD}`, '--s': 1.2, animation: anim('lgxRing', 360, 600) }} />
      {[-1, 0, 1].map((k) => <div key={`h${k}`} className="lgx" style={{ left: `calc(var(--dm-mx) + ${k * 9}%)`, top: 'var(--dm-my)', width: 'max(6px, 6%)', aspectRatio: '1', marginLeft: '-3%', marginTop: '-3%', background: BEAD_HI, clipPath: 'polygon(35% 0, 65% 0, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0 65%, 0 35%, 35% 35%)', filter: `drop-shadow(0 0 3px ${BEAD})`,
        '--h': `${-14 - (k + 1) * 4}px`, animation: anim('lgxRise', 320, 620 + (k + 1) * 40) }} />)}
    </div>,
  },
  floaters: { eat: 'lg_fx_eat' },
  floaterTone: { eat: 'success' },
  // the asset view's replay: an honest skip deals no damage and costs no heart, the moth heals 1
  demo: { eat: { kind: 'miss', damage: 0, lives: 0, fxVars: { n: 1 } } },
  juice: {
    eat: { size: 'medium', shake: 1, hitstop: 1, sfx: 'deathmoth.eat' },
  },
  css: `
/* where its book and its mouth are (box %), per phase: phase 1 drinks the open book at its chest, phase 2 clutches it
   low on the left, phase 3 swallows into the skull's jaw from the book hanging at its lower left */
${B} [data-dm-eat] { --dm-bx: 50%; --dm-by: 66%; --dm-mx: 50%; --dm-my: 28% }
${B}[data-phase="2"] [data-dm-eat] { --dm-bx: 42%; --dm-by: 70%; --dm-mx: 51%; --dm-my: 38% }
${B}[data-phase="3"] [data-dm-eat] { --dm-bx: 25%; --dm-by: 84%; --dm-mx: 50%; --dm-my: 80% }
/* the page: rises out of the book and is TORN (a tug left, a tug right, it comes free), then travels up the proboscis
   in three swaying steps, folding smaller, and crumples into the mouth */
@keyframes lgrDeathmothPage { 0% { left: var(--dm-bx); top: var(--dm-by); transform: translate(-50%, -50%) scale(.5, .2); opacity: 0 } 6% { opacity: 1 } 12% { left: var(--dm-bx); top: calc(var(--dm-by) - 2%); transform: translate(-50%, -50%) rotate(-14deg) } 19% { left: var(--dm-bx); top: calc(var(--dm-by) - 3%); transform: translate(-50%, -50%) rotate(12deg) scale(1.05) } 26% { left: var(--dm-bx); top: calc(var(--dm-by) - 5%); transform: translate(-50%, -50%) rotate(-8deg) scale(1.1) }
  40% { left: calc(var(--dm-bx) + (var(--dm-mx) - var(--dm-bx)) * .3 + 3%); top: calc(var(--dm-by) + (var(--dm-my) - var(--dm-by)) * .3); transform: translate(-50%, -50%) rotate(16deg) scale(1) }
  54% { left: calc(var(--dm-bx) + (var(--dm-mx) - var(--dm-bx)) * .6 - 3%); top: calc(var(--dm-by) + (var(--dm-my) - var(--dm-by)) * .6); transform: translate(-50%, -50%) rotate(-18deg) scale(.85) }
  66% { left: calc(var(--dm-bx) + (var(--dm-mx) - var(--dm-bx)) * .88 + 1.5%); top: calc(var(--dm-by) + (var(--dm-my) - var(--dm-by)) * .88); transform: translate(-50%, -50%) rotate(30deg) scale(.7, .6) }
  74% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%) rotate(120deg) scale(.45, .3); opacity: 1 }
  82% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%) rotate(200deg) scale(.12, .08); opacity: 0 } 100% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%) scale(.1); opacity: 0 } }
@keyframes lgrDeathmothBead { 0%, 22% { left: var(--dm-bx); top: var(--dm-by); transform: translate(-50%, -50%) scale(.4); opacity: 0 } 28% { left: var(--dm-bx); top: calc(var(--dm-by) - 8%); opacity: 1; transform: translate(-50%, -50%) scale(1) } 54% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%) scale(1.3); opacity: 1 } 66% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%) scale(2.4); opacity: 0 } 100% { left: var(--dm-mx); top: var(--dm-my); transform: translate(-50%, -50%); opacity: 0 } }
/* THE BOSS GULPS (the whole figure): a pull back, a swallow that squashes it, a settle */
@keyframes lgrDeathmothGulp { 0% { transform: none } 22% { transform: translateY(-4px) scale(.97, 1.04) } 48% { transform: translateY(5px) scale(1.09, .91) } 66% { transform: translateY(-1px) scale(.98, 1.02) } 82% { transform: scale(1.01, .99) } 100% { transform: none } }
.lgr-deathmoth-eat { transform-origin: 50% 100%; animation: lgrDeathmothGulp 700ms cubic-bezier(.3,.7,.3,1) both }
/* THE ABILITY ON THE REAL PARTS: the book is yanked up toward the mouth, the proboscis tugs, the head nods into the
   pull, the right foreleg tears, phase 3's jaw chews twice */
${B} .lg-deathmoth-proboscis { transform-box: view-box; transform-origin: 60px 35px }
${B} .lg-deathmoth-tufts { transform-box: view-box; transform-origin: 60px 86px }
@keyframes lgrDeathmothYank { 0% { transform: none } 20% { transform: translateY(-5px) rotate(-9deg) } 40% { transform: translateY(-2px) rotate(-4deg) } 70% { transform: rotate(2deg) } 100% { transform: none } }
@keyframes lgrDeathmothTug { 0% { transform: none } 20% { transform: rotate(8deg) scale(1, .9) } 50% { transform: rotate(-4deg) scale(1, .94) } 100% { transform: none } }
@keyframes lgrDeathmothNod { 0% { transform: none } 22% { transform: rotate(4deg) } 55% { transform: rotate(-2deg) } 100% { transform: none } }
@keyframes lgrDeathmothTear { 0% { transform: none } 20% { transform: rotate(14deg) } 50% { transform: rotate(4deg) } 100% { transform: none } }
@keyframes lgrDeathmothChew { 0%, 100% { transform: none } 30% { transform: translateY(4px) } 45% { transform: translateY(-1px) } 62% { transform: translateY(3.5px) } 78% { transform: translateY(-1px) } }
${B}[data-fx="eat"] .lg-deathmoth-book { animation: lgrDeathmothYank 700ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-fx="eat"] .lg-deathmoth-proboscis { animation: lgrDeathmothTug 700ms ease-out both }
${B}[data-fx="eat"] .lg-deathmoth-head { animation: lgrDeathmothNod 700ms ease-out both }
${B}[data-fx="eat"] .lg-deathmoth-foreR, ${B}[data-fx="eat"] .lg-deathmoth-foreR1 { animation: lgrDeathmothTear 700ms ease-out both }
${B}[data-fx="eat"] .lg-deathmoth-jaw { animation: lgrDeathmothChew 700ms ease-in-out both }
/* THE ATTACK ON THE PLAYER (impact/assault.js lunge + drain: it leaves at 120 ms, lands near 440 ms, drinks to about
   1340 ms): it draws its wings back and DARTS, the forelegs grab, the proboscis snaps taut (phase 3: the jaw gapes),
   then it drinks in pulses (the wings pump, the jaw works) and lets go. */
@keyframes lgrDeathmothDartL { 0% { transform: none } 8% { transform: rotate(-3.5deg) scale(0.916) } 22% { transform: rotate(4.5deg) scale(0.892) } 34% { transform: rotate(2.5deg) scale(0.94) } 46% { transform: rotate(4deg) scale(0.904) } 58% { transform: rotate(2.5deg) scale(0.94) } 70% { transform: rotate(4deg) scale(0.904) } 84% { transform: rotate(1.5deg) scale(0.964) } 100% { transform: none } }
@keyframes lgrDeathmothDartR { 0% { transform: none } 8% { transform: rotate(3.5deg) scale(0.916) } 22% { transform: rotate(-4.5deg) scale(0.892) } 34% { transform: rotate(-2.5deg) scale(0.94) } 46% { transform: rotate(-4deg) scale(0.904) } 58% { transform: rotate(-2.5deg) scale(0.94) } 70% { transform: rotate(-4deg) scale(0.904) } 84% { transform: rotate(-1.5deg) scale(0.964) } 100% { transform: none } }
@keyframes lgrDeathmothGrabL { 0% { transform: none } 8% { transform: rotate(10deg) } 22% { transform: rotate(-20deg) } 80% { transform: rotate(-14deg) } 100% { transform: none } }
@keyframes lgrDeathmothGrabR { 0% { transform: none } 8% { transform: rotate(-10deg) } 22% { transform: rotate(20deg) } 80% { transform: rotate(14deg) } 100% { transform: none } }
@keyframes lgrDeathmothTaut { 0% { transform: none } 8% { transform: rotate(6deg) scale(1, .9) } 22% { transform: rotate(-12deg) scale(1, 1.1) } 80% { transform: rotate(-8deg) scale(1, 1.06) } 100% { transform: none } }
@keyframes lgrDeathmothDrink { 0% { transform: none } 10% { transform: translateY(-1px) } 22% { transform: translateY(6px) } 36% { transform: translateY(3px) } 48% { transform: translateY(6px) } 60% { transform: translateY(3px) } 72% { transform: translateY(6px) } 86% { transform: translateY(1px) } 100% { transform: none } }
@keyframes lgrDeathmothLean { 0% { transform: none } 8% { transform: rotate(-4deg) } 22% { transform: rotate(5deg) } 80% { transform: rotate(3deg) } 100% { transform: none } }
${B}[data-assault-on] .lg-deathmoth-wingL { animation: lgrDeathmothDartL 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-deathmoth-wingR { animation: lgrDeathmothDartR 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-deathmoth-foreL { animation: lgrDeathmothGrabL 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-deathmoth-foreR, ${B}[data-assault-on] .lg-deathmoth-foreR1 { animation: lgrDeathmothGrabR 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-deathmoth-proboscis { animation: lgrDeathmothTaut 1500ms cubic-bezier(.3,.7,.3,1) both }
${B}[data-assault-on] .lg-deathmoth-jaw { animation: lgrDeathmothDrink 1500ms ease-in-out both }
${B}[data-assault-on] .lg-deathmoth-head, ${B}[data-assault-on] .lg-deathmoth-skull { animation: lgrDeathmothLean 1500ms cubic-bezier(.3,.7,.3,1) both }
/* THE KNOCKOUT HOLD (data-down): the pose its knockout cinematic (impact/bosses/deathmoth.parts.jsx) ends on, pinned like
   a specimen. The wings lifted a little and spread (never dropped under the DEFEATED tag), the head on its neck (a
   tilt parted it from the body, check-joints), the forelegs splayed, the book dropped, the hindwing eyes shut, phase
   3's skull tipped with its light gone dim and its jaw shut, the silk tufts fallen. No translate of the figure: it
   stays in frame. */
${B}[data-down] .lg-deathmoth-wingL { transform: rotate(2deg) scale(0.952) }
${B}[data-down] .lg-deathmoth-wingR { transform: rotate(-2deg) scale(0.952) }${B}[data-down] .lg-deathmoth-skull { transform: rotate(-8deg); filter: brightness(.72) }
${B}[data-down] .lg-deathmoth-jaw { transform: translateY(-10px) }
/* THE PIN STAYS: the specimen pin the knockout drove in (deathmothPin) is drawn again on the art box itself, the same
   angle, length and entry point (thorax 52% 60%; phase 3 58%), so the held, greyed pose keeps it. It shows only once
   the knockout's strike layer is gone (and not in the first 150 ms of the fall, before that layer mounts after
   JUICE.delay), so there is only ever one pin; a time delay alone restarted whenever the art box re-rendered. */
${B}[data-down] [data-lg-art] { position: relative; --dm-py: 60% }
${B}[data-phase="3"][data-down] [data-lg-art] { --dm-py: 58% }
${B}[data-down]:not(:has([data-strike-fx="ko"])) [data-lg-art]::before, ${B}[data-down]:not(:has([data-strike-fx="ko"])) [data-lg-art]::after { content: ''; position: absolute; pointer-events: none; z-index: 2; transform: rotate(34deg); animation: lgrDeathmothPinHold 150ms steps(1, end) both }
${B}[data-down] [data-lg-art]::before { left: calc(52% - 1.4%); top: calc(var(--dm-py) - 57%); width: 2.8%; height: 57%; transform-origin: 50% 100%; border-radius: 0 0 50% 50% / 0 0 100% 100%; background: linear-gradient(90deg, #6d7487, #ffffff 40%, #c9d0dc 60%, #7d8598); box-shadow: 0 0 0 .5px #1d2230 }
${B}[data-down] [data-lg-art]::after { left: calc(52% - 6%); top: calc(var(--dm-py) - 64%); width: 12%; height: 12%; transform-origin: 50% 533.3%; border-radius: 50%; background: radial-gradient(circle at 34% 30%, #ffffff 0 7%, #8b8fa0 15%, #2a2a36 40%, #09090d); box-shadow: 0 0 0 1px #1d2230 }
@keyframes lgrDeathmothPinHold { from { opacity: 0 } to { opacity: 1 } }
${B}[data-down] .lg-deathmoth-foreR, ${B}[data-down] .lg-deathmoth-foreR1 { transform: rotate(-9deg) }
${B}[data-down] .lg-deathmoth-foreL { transform: rotate(14deg) }
${B}[data-down] .lg-deathmoth-book { transform: translateY(6px) rotate(8deg) }
${B}[data-down] .lg-deathmoth-eyeL, ${B}[data-down] .lg-deathmoth-eyeR { transform: scaleY(.15) }
${B}[data-down] .lg-deathmoth-tufts { transform: translateY(6px); opacity: .5 }
`,
}
