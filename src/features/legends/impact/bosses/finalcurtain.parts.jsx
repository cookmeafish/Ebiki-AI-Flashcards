// FINALCURTAIN's own impact parts: drawers merged into impact/parts.jsx PARTS. Name each `finalcurtain<Name>`.
// A drawer is (params, ctx) => node (ctx: color, accent, glyph, scale, speed); keyframes go in `css` (prefix
// lgfinalcurtain). Deterministic, container units, transforms and opacity only. A first draft: simple shapes in the
// boss's own colors (plum velvet, antique gold, amber), to be judged and polished by a later review.
//   finalcurtainSweep  its strike: a white opera glove sweeps out across the card, gilt claw tips first
//   finalcurtainGlare  its heavy blow: the amber almond eye flares wide over the card and glares
//   finalcurtainSwish  a block: a velvet panel swings across in front of it and swallows the blow
//   finalcurtainTeeth  the knockout's build-up: its gilt teeth come loose and tumble down
//   finalcurtainDrop   the knockout's climax: both velvet panels drop shut over it, then fade
const INK = '#1a0a16'
const PLUM = '#4a1d3f'
const CREST = '#7a3a66'
const GOLD = '#e6c35c'
const AMBER = '#ffb22e'
const CORE = '#fff1c2'
const IVORY = '#e9e1d2'

const Glove = () => (
  <svg viewBox="0 0 40 24" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M2 9h14l4-3h12c2 0 2 2 0 2.4h-9l11 .6c2 0 2 2.4 0 2.4l-11-.2 10 1c2 .2 2 2.4 0 2.4l-10-.6 8 1.2c2 .4 1.6 2.6-.4 2.4L20 16.4 16 18H2Z" fill={IVORY} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
    <path d="M32 6.4l4-1.2-2 2.4Z M34 9.4l4.4-.6-2.6 2Z M33 12.2l4.4.4-3 1.6Z M30 15.4l4 1.2-3.2 1Z" fill={GOLD} stroke={INK} strokeWidth=".5" strokeLinejoin="round" />
    <path d="M2 8.4h6v10H2Z" fill={PLUM} stroke={INK} strokeWidth=".8" />
  </svg>
)

const Panel = ({ flip }) => (
  <svg viewBox="0 0 30 80" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', transform: flip ? 'scaleX(-1)' : 'none' }}>
    <path d="M0 0h30v74c-3 4-6 4-8 1-2 4-5 4-7 0-2 4-5 4-7 0-2 4-5 4-8 0Z" fill={PLUM} stroke={INK} strokeWidth="1" />
    <path d="M6 2v70M13 2v71M20 2v70M26 2v69" fill="none" stroke={CREST} strokeWidth="1.6" />
    <path d="M0 74c3 4 6 4 8 0 2 4 5 4 7 0 2 4 5 4 7 0 2 3 5 3 8-1" fill="none" stroke={GOLD} strokeWidth="1.4" />
  </svg>
)

export default {
  finalcurtainSweep: (p, ctx) => (
    <div key="sw" style={{ position: 'absolute', left: '50%', top: '66%', width: '44cqw', height: '26cqw', marginLeft: '-22cqw', marginTop: '-13cqw', transformOrigin: '0% 50%', filter: `drop-shadow(0 0 1.2cqw ${GOLD}88)`,
      animation: `lgfinalcurtainSweep ${Math.round(620 * ctx.speed)}ms cubic-bezier(.3,.8,.3,1) both` }}>
      <Glove />
    </div>
  ),
  finalcurtainGlare: (p, ctx) => {
    const ms = Math.round(760 * ctx.speed)
    return [
      <div key="gl" style={{ position: 'absolute', left: '50%', top: '34%', width: '46cqw', height: '24cqw', marginLeft: '-23cqw', marginTop: '-12cqw', filter: `drop-shadow(0 0 2cqw ${AMBER})`, animation: `lgfinalcurtainGlare ${ms}ms ease-out both` }}>
        <svg viewBox="0 0 46 24" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
          <path d="M2 12C10 1 36 1 44 12 36 23 10 23 2 12Z" fill={AMBER} stroke={INK} strokeWidth="1.4" />
          <path d="M23 4.5c1.6 0 2.4 3 2.4 5 0 1.4-.8 2.2-1.4 2.6l1.6 7.4h-5.2l1.6-7.4c-.6-.4-1.4-1.2-1.4-2.6 0-2 .8-5 2.4-5Z" fill={INK} />
          <path d="M8 9c4-3 8-4 12-4" fill="none" stroke={CORE} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M2 12C10 1 36 1 44 12" fill="none" stroke={GOLD} strokeWidth="1.6" />
        </svg>
      </div>,
      ...[-1, 1].map((s) => (
        <div key={`gb${s}`} style={{ position: 'absolute', left: '50%', top: '34%', width: '5cqw', height: '50cqw', marginLeft: '-2.5cqw', transformOrigin: '50% 0', borderRadius: '2cqw',
          background: `linear-gradient(${CORE}, ${AMBER}bb 45%, ${AMBER}00)`, '--r': `${s * 24}deg`, animation: `lgfinalcurtainBeam ${ms}ms ease-out 80ms both` }} />
      )),
    ]
  },
  finalcurtainSwish: (p, ctx) => (
    <div key="si" style={{ position: 'absolute', left: '50%', top: '8%', width: '40cqw', height: '84%', marginLeft: '-20cqw', filter: `drop-shadow(0 1cqw 0 #0008)`, animation: `lgfinalcurtainSwish ${Math.round(700 * ctx.speed)}ms cubic-bezier(.4,.8,.3,1) both` }}>
      <Panel />
    </div>
  ),
  finalcurtainTeeth: (p, ctx) => Array.from({ length: 6 }, (_, i) => (
    <div key={`ft${i}`} style={{ position: 'absolute', left: `${36 + i * 5.6}%`, top: '40%', width: '4.4cqw', height: '7cqw', marginLeft: '-2.2cqw', '--r': `${(i % 2 ? 1 : -1) * (120 + i * 30)}deg`, '--x1': `${(i - 2.5) * 4}cqw`,
      animation: `lgfinalcurtainTooth ${Math.round((820 + i * 40) * ctx.speed)}ms cubic-bezier(.5,0,.8,.6) ${i * 50}ms both` }}>
      <svg viewBox="0 0 10 16" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
        <path d="M1 1h8l-1.4 9L5 15 2.4 10Z" fill={GOLD} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
        <path d="M3 3l1 6" stroke={CORE} strokeWidth=".9" strokeLinecap="round" />
      </svg>
    </div>
  )),
  finalcurtainDrop: (p, ctx) => {
    const ms = Math.round(1500 * ctx.speed)
    return [-1, 1].map((s) => (
      <div key={`fd${s}`} style={{ position: 'absolute', left: s < 0 ? '4%' : '50%', top: '-4%', width: '46%', height: '100%', transformOrigin: '50% 0', filter: `drop-shadow(0 1cqw 0 #0009)`,
        animation: `lgfinalcurtainDrop ${ms}ms cubic-bezier(.5,0,.6,1) both` }}>
        <Panel flip={s > 0} />
      </div>
    ))
  },
}

// Every animation here ends well inside the knockout (2400 ms): the drop starts at 700 ms and lasts 1500 ms.
export const css = `
@keyframes lgfinalcurtainSweep { 0% { transform: translateX(-30cqw) rotate(-24deg) scale(.6); opacity: 0 } 14% { opacity: 1 } 46% { transform: translateX(10cqw) rotate(6deg) scale(1.15) } 62% { transform: translateX(14cqw) rotate(10deg) scale(1.2); opacity: 1 } 100% { transform: translateX(20cqw) rotate(14deg) scale(1.1); opacity: 0 } }
@keyframes lgfinalcurtainGlare { 0% { transform: scale(.3, .05); opacity: 0 } 18% { transform: scale(1.1, .9); opacity: 1 } 34% { transform: scale(1.25, 1.1) } 70% { transform: scale(1.2, 1.05); opacity: 1 } 100% { transform: scale(1.3, .2); opacity: 0 } }
@keyframes lgfinalcurtainBeam { 0% { transform: rotate(var(--r)) scaleY(0); opacity: 0 } 30% { transform: rotate(var(--r)) scaleY(1); opacity: 1 } 100% { transform: rotate(var(--r)) scaleY(1.1); opacity: 0 } }
@keyframes lgfinalcurtainSwish { 0% { transform: translateX(46cqw) skewX(-14deg); opacity: 0 } 12% { opacity: 1 } 40% { transform: translateX(0) skewX(6deg) } 58% { transform: translateX(-3cqw) skewX(-2deg); opacity: 1 } 100% { transform: translateX(-46cqw) skewX(10deg); opacity: 0 } }
@keyframes lgfinalcurtainTooth { 0% { transform: none; opacity: 0 } 8% { opacity: 1 } 100% { transform: translate(var(--x1), 52cqw) rotate(var(--r)); opacity: 0 } }
@keyframes lgfinalcurtainDrop { 0% { transform: scaleY(0); opacity: 0 } 6% { opacity: 1 } 40% { transform: scaleY(1.04) } 48% { transform: scaleY(.98) } 56% { transform: scaleY(1); opacity: 1 } 100% { transform: scaleY(1); opacity: 0 } }
`
