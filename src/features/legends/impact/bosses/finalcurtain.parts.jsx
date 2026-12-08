// FINALCURTAIN's own impact parts: drawers merged into impact/parts.jsx PARTS. Name each `finalcurtain<Name>`.
// A drawer is (params, ctx) => node (ctx: color, accent, glyph, scale, speed); keyframes go in `css` (prefix
// lgfinalcurtain). Deterministic, container units, transforms and opacity only. Its own colors only: plum velvet,
// antique gold, amber, ivory gloves.
//   finalcurtainClaws  its strike: three gilt claw rakes torn out of the reaching glove's fingertips, at the player
//   finalcurtainGlare  its heavy blow: amber light flares out of ITS OWN eye (per phase, where the eye is drawn) and two
//                      footlight beams glare out at the player
//   finalcurtainSwish  a block: a velvet fold swings across its lower half and swallows the blow (phase 3: at its
//                      right, clear of the gilt face)
//   finalcurtainTeeth  the knockout's build-up: its gilt teeth come loose and tumble down (from where its teeth are)
//   finalcurtainDrop   the knockout's climax: both velvet panels drop shut over it, then fade
//
// THE DRAWING ACTS EVERY MOMENT (raids/finalcurtain.svg wrappers; every pivot is set below, in view-box units, per
// phase where the part moves between phases):
//   .lg-finalcurtain-cornice   the gilt rail, its shoulders         .lg-finalcurtain-tassels   phase 1's tassel
//   .lg-finalcurtain-panelL / -panelR   the velvet panels, hung from the rail
//   .lg-finalcurtain-eye / -teeth       phases 1-2's amber eye and gilt teeth      .lg-finalcurtain-throat / -tongue  phase 2
//   .lg-finalcurtain-gloveL / -gloveR   the opera gloves (gloveR is the one that reaches for you)
//   .lg-finalcurtain-rip / -neck / -head / -jaw / -headeye   phase 3's torn skin and carved gilt head (headeye only
//                                       glows: it carries its own transform attribute, so CSS never moves it)
// hit      the rail jolts, the velvet ripples, the eye blinks, the tassel swings; phase 3's head flinches, the jaw clacks
// crit     the rail bucks, the velvet billows, the tassel flies, the eye squeezes shut, the teeth rattle; phase 3's head
//          snaps back and the jaw drops
// sharpen  the velvet recoils from the cut (the right panel most), the eye widens; phase 3's rip gapes
// strike   the reaching glove winds back and LASHES out at you, the panel flares to let it out, the eye narrows; phase 2's
//          tongue lashes too, phase 3's jaw snaps
// heavy    the amber eye swells and glares, the gloves drag the velvet open, the teeth bare; phase 2's throat swells,
//          phase 3's head rears, its jaw gapes, its eye burns
// block    the curtain closes: both panels swing in, the eye squints, the gloves tuck in; phase 3 ducks behind its glove
// shield   it flinches back: the eye half shuts, the velvet shivers, phase 3's head turns away
// wind     it sags: the rail dips, the eye droops half shut, the gloves hang; phase 3's head lowers and its eye dims
// ko       struck wide-eyed, it shudders while its teeth fall, then THE CURTAIN FALLS: the rail breaks loose at its right
//          end and drops, the velvet slumps shut, the eye shuts, the gloves go limp; phase 3's gilt head DROPS on its
//          neck, its jaw slack and its eye dark. fx/finalcurtain.jsx holds that fallen pose (data-down) from HOLD below.
const INK = '#1a0a16'
const PLUM = '#4a1d3f'
const CREST = '#7a3a66'
const GOLD = '#e6c35c'
const AMBER = '#ffb22e'
const CORE = '#fff1c2'

const B = '.lg-boss[data-motif="finalcurtain"]'
const P = (ph) => (ph ? `[data-phase="${ph}"]` : '')

// Every pivot (view-box units), per phase where the part sits elsewhere. `0` = every phase.
const PIVOT = {
  cornice: { 0: [60, 12] },
  tassels: { 0: [96.6, 16.4] },
  eye: { 0: [60, 35], 2: [60, 36] },
  teeth: { 0: [60, 55], 2: [60, 58] },
  throat: { 0: [60, 60] },
  tongue: { 0: [60, 76] },
  panelL: { 0: [40, 18], 2: [22, 12], 3: [10, 18] },
  panelR: { 0: [80, 18], 2: [98, 12], 3: [90, 18] },
  gloveL: { 0: [40, 95], 2: [12, 22], 3: [-6, 60] },
  gloveR: { 0: [95, 76], 2: [106, 22], 3: [104, 104] },
  rip: { 0: [40, 70] },
  neck: { 0: [26, 16] },
  head: { 0: [52, 52] },
  jaw: { 0: [48.6, 93.5] },
}
export const pivots = Object.entries(PIVOT).map(([part, per]) => Object.entries(per).map(([ph, [x, y]]) =>
  `${B}${P(+ph)} .lg-finalcurtain-${part} { transform-box: view-box; transform-origin: ${x}px ${y}px }`).join('\n')).join('\n')

// THE FALL: the rail breaks loose at its right end and drops, pivoting on its left end (RAIL_AT); every part hangs from
// it, so each turns about that same point (written about the part's own pivot) and then slumps in its own way.
const RAIL_AT = [8, 10]
const RAIL = { deg: 5, drop: { 1: 2, 2: 2, 3: 0 } }
const pivotOf = (part, ph) => PIVOT[part][ph] || PIVOT[part][0]
const fall = (part, ph, f = 1, extra = '') => {
  const [x, y] = pivotOf(part, ph)
  const d = RAIL.drop[ph] * f, r = +(RAIL.deg * f).toFixed(2)
  const t = `translateY(${+d.toFixed(2)}px) translate(${RAIL_AT[0] - x}px, ${RAIL_AT[1] - y}px) rotate(${r}deg) translate(${x - RAIL_AT[0]}px, ${y - RAIL_AT[1]}px)`
  return extra ? `${t} ${extra}` : t
}
// THE FALLEN POSE per phase (the knockout's last frame, held by fx/finalcurtain.jsx under data-down). `filter` parts
// dim instead of moving.
const OWN = {
  1: { cornice: '', tassels: 'rotate(-14deg)', panelL: 'rotate(-3deg) scale(1, .96)', panelR: 'rotate(3deg) scale(1, .96)', eye: 'scale(1.05, .08)', teeth: 'translateY(3px) scale(.92)', gloveL: 'rotate(16deg)', gloveR: 'rotate(26deg)' },
  2: { cornice: '', panelL: 'rotate(-12deg) scale(1, .95)', panelR: 'rotate(12deg) scale(1, .95)', eye: 'scale(1.05, .08)', teeth: 'scale(.94)', throat: 'scale(.97)', tongue: 'rotate(10deg) scale(.9, .72)', gloveL: 'translate(4px, 22px) rotate(24deg)', gloveR: 'translate(-4px, 22px) rotate(-24deg)' },
  // phase 3's left panel and glove sit at the frame's left edge: they turn back against the rail's fall (never past it)
  3: { cornice: '', panelL: 'rotate(-6deg) scale(1, .96)', panelR: 'rotate(4deg) scale(1, .96)', rip: 'scale(.94)', neck: 'rotate(-4deg)', head: 'translateY(2px) rotate(-9deg) scale(.86)', jaw: 'rotate(-9deg)', gloveL: 'translateX(4px) rotate(18deg)', gloveR: 'rotate(22deg)' },
}
// the climax overshoot (54%) and its bounce (60%) where a part's own fall is bigger than the rail's: phase 3's head
// DROPS hard on its neck and bounces once
const OVER = {
  3: { head: ['translateY(4px) rotate(-12deg) scale(.82)', 'translateY(1px) rotate(-6deg) scale(.88)'], neck: ['rotate(-6deg)', 'rotate(-3deg)'], jaw: ['rotate(-12deg)', 'rotate(-7deg)'],
    panelL: ['rotate(-7deg) scale(1, .95)', 'rotate(-5deg) scale(1, .97)'], gloveL: ['translateX(5px) rotate(20deg)', 'translateX(4px) rotate(16deg)'] },
}
export const HOLD = Object.fromEntries([1, 2, 3].map((ph) => [ph, Object.fromEntries(Object.entries(OWN[ph]).map(([part, own]) => [part, fall(part, ph, 1, own)]))]))
export const HOLD_FILTER = { headeye: 'brightness(.45) saturate(.5)' }

// rules: one moment, parts (space separated), an animation, phases ('' = every phase, else e.g. '12' or '3')
const longhand = (a) => {
  const t = a.match(/cubic-bezier\([^)]*\)|\S+/g)
  const times = t.filter((x) => /^[\d.]+ms$/.test(x))
  const ease = t.find((x) => /^(cubic-bezier|ease|linear)/.test(x)) || 'ease'
  return `animation-name: ${t[0]}; animation-duration: ${times[0]}; animation-timing-function: ${ease}; animation-delay: ${times[1] || '0ms'}; animation-fill-mode: both`
}
const rule = (moment, parts, anim, phases = '') => {
  const ph = phases ? phases.split('') : ['']
  return `${ph.flatMap((p) => parts.split(' ').map((part) => `${B}${P(p)}[data-moment="${moment}"] .lg-finalcurtain-${part}`)).join(', ')} { ${longhand(anim)} }`
}
const kf = (name, frames) => `@keyframes ${name} { ${frames.map(([p, t]) => `${p} { transform: ${t || 'none'} }`).join(' ')} }`

// THE KNOCKOUT clock (finalcurtain.js koMs / koPeak): 2400 ms, the curtain falls at 54% (1300 ms). Struck (0-6%), it
// shudders wide-eyed (6-46%), the rail gives (54%), bounces (60%), settles into HOLD (70%).
const koFrames = (part, ph, shudder) => {
  const end = HOLD[ph][part]
  const mid = (f, own) => fall(part, ph, f, own)
  const over = (OVER[ph] && OVER[ph][part]) || [OWN[ph][part], OWN[ph][part]]
  return [['0%', ''], ['5%', shudder[0]], ['14%', shudder[1]], ['24%', shudder[0]], ['34%', shudder[1]], ['46%', shudder[2] || ''],
    ['54%', mid(1.25, over[0])], ['60%', mid(0.85, over[1])], ['66%', mid(1.06, OWN[ph][part])], ['72%, 100%', end]]
}
const KO_SHUDDER = {
  cornice: ['translateY(-2px) rotate(-1.2deg)', 'rotate(1deg)'],
  tassels: ['rotate(22deg)', 'rotate(-16deg)'],
  panelL: ['skewX(3deg)', 'skewX(.5deg)'], panelR: ['skewX(-3deg)', 'skewX(2.5deg)'],
  eye: ['scale(1.3)', 'scale(1.2, .6)', 'scale(1.1, .9)'],
  teeth: ['translateY(1.5px)', 'translateY(-1px)'],
  throat: ['scale(1.05)', 'scale(.97)'], tongue: ['rotate(-14deg)', 'rotate(10deg)'],
  gloveL: ['rotate(6deg)', 'rotate(-3deg)'], gloveR: ['rotate(-14deg)', 'rotate(8deg)'],
  rip: ['scale(1.06)', 'scale(.98)'], neck: ['rotate(2deg)', 'rotate(-1.5deg)'],
  head: ['rotate(3deg)', 'rotate(-2deg)'], jaw: ['rotate(-8deg)', 'rotate(-2deg)'],
}
const koCss = [1, 2, 3].map((ph) => Object.keys(OWN[ph]).map((part) => {
  const name = `lgfinalcurtainKo${ph}${part}`
  return `${kf(name, koFrames(part, ph, KO_SHUDDER[part] || ['', '']))}\n${rule('ko', part, `${name} 2400ms linear both`, String(ph))}`
}).join('\n')).join('\n')

const Panel = ({ flip }) => (
  <svg viewBox="0 0 30 80" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', transform: flip ? 'scaleX(-1)' : 'none' }}>
    <path d="M0 0h30v74c-3 4-6 4-8 1-2 4-5 4-7 0-2 4-5 4-7 0-2 4-5 4-8 0Z" fill={PLUM} stroke={INK} strokeWidth="1" />
    {/* deep folds: dark valleys gathered at the rod, widening to the hem, with a lit crest beside each */}
    <path d="M3.5 3C3 30 2.6 55 3.4 75M10.5 3c-.6 27-1 52-.4 73M17.5 3c.3 27 .6 52 .2 73M24.5 3c.5 27 .9 51 .5 71" fill="none" stroke="#1e0a1b" strokeOpacity=".6" strokeWidth="3.2" />
    <path d="M6.6 3c.4 26 .7 50 .3 70M13.6 3c-.2 26-.3 51 .2 71M20.8 3c.5 26 .8 50 .5 70M27.4 3c-.2 25 .1 48 .3 69" fill="none" stroke={CREST} strokeWidth="1.2" />
    {/* the gilt rod it hangs from */}
    <path d="M0 .8h30" stroke={GOLD} strokeWidth="2.6" />
    {/* the gilt hem: a broad gold band along the scallops, a dark inner line, and a gold fringe under it */}
    <path d="M0 71.5c3 4 6 4 8 0 2 4 5 4 7 0 2 4 5 4 7 0 2 3 5 3 8-1" fill="none" stroke={GOLD} strokeWidth="2.6" />
    <path d="M0 73.6c3 4 6 4 8 0 2 4 5 4 7 0 2 4 5 4 7 0 2 3 5 3 8-1" fill="none" stroke={INK} strokeWidth=".7" />
    <path d="M2 75.5v3.4M5 76.6v3M8 75v3.6M11 76.6v3M14 75.2v3.6M17 76.6v3M20 75.2v3.6M23 76.6v3M26 75.4v3.4M29 74.6v3.2" fill="none" stroke={GOLD} strokeWidth=".9" strokeLinecap="round" />
  </svg>
)

// one gilt claw rake: a tapered gold gash with a white-hot core
const Rake = () => (
  <svg viewBox="0 0 60 8" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M0 4C16 1.6 36 1 60 3.2 36 5.8 16 6.6 0 4Z" fill={GOLD} stroke={INK} strokeWidth=".8" strokeLinejoin="round" />
    <path d="M8 4C22 2.8 38 2.6 54 3.4" fill="none" stroke={CORE} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)

export default {
  // where the reaching glove's fingertips are, per phase (the css below: --fc-cx/--fc-cy, box %)
  finalcurtainClaws: (p, ctx) => {
    const ms = Math.round(620 * ctx.speed)
    return (
      <div key="fcc" data-fc-claws="" style={{ position: 'absolute', inset: 0 }}>
        {[-1, 0, 1].map((i) => (
          <div key={i} style={{ position: 'absolute', left: 'var(--fc-cx, 90%)', top: `calc(var(--fc-cy, 60%) + ${i * 5}cqw)`, width: '28cqw', height: '4.4cqw', marginTop: '-2.2cqw', transformOrigin: '0 50%',
            '--r': `calc(var(--fc-ca, 6deg) + ${i * 7}deg)`, filter: `drop-shadow(0 0 1cqw ${AMBER})`, animation: `lgfinalcurtainRake ${ms}ms cubic-bezier(.2,.8,.3,1) ${200 + (i + 1) * 45}ms both` }}>
            <Rake />
          </div>
        ))}
      </div>
    )
  },
  finalcurtainGlare: (p, ctx) => {
    const ms = Math.round(820 * ctx.speed)
    return (
      <div key="gl" data-fc-glare="" style={{ position: 'absolute', inset: 0 }}>
        {/* the eye's own light flaring out (a soft amber bloom round the drawn eye, never a second eye) */}
        <div style={{ position: 'absolute', left: 'var(--fc-ex, 50%)', top: 'var(--fc-ey, 29%)', width: 'var(--fc-ew, 40cqw)', aspectRatio: '1', transform: 'translate(-50%, -50%)', borderRadius: '50%',
          background: `radial-gradient(circle, ${CORE}cc 0 12%, ${AMBER}88 30%, ${AMBER}00 66%)`, animation: `lgfinalcurtainBloom ${ms}ms ease-out 120ms both` }} />
        {/* two footlight beams glaring out of the eye at the player */}
        {[0, 1].map((i) => (
          <div key={i} style={{ position: 'absolute', left: 'var(--fc-ex, 50%)', top: 'var(--fc-ey, 29%)', width: '7cqw', height: '58cqw', marginLeft: '-3.5cqw', transformOrigin: '50% 0', borderRadius: '3cqw',
            background: `linear-gradient(${CORE}, ${AMBER}c0 40%, ${AMBER}00)`, '--r': `${-72 - i * 26}deg`, animation: `lgfinalcurtainBeam ${ms}ms ease-out ${200 + i * 60}ms both` }} />
        ))}
      </div>
    )
  },
  finalcurtainSwish: (p, ctx) => (
    <div key="si" data-fc-swish="" style={{ position: 'absolute', left: 'var(--fc-sx, 50%)', top: '40%', width: 'var(--fc-sw, 40cqw)', height: '58%', transform: 'translateX(-50%)' }}>
      <div style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 1cqw 0 #0008)', animation: `lgfinalcurtainSwish ${Math.round(640 * ctx.speed)}ms cubic-bezier(.4,.8,.3,1) both` }}>
        <Panel />
      </div>
    </div>
  ),
  finalcurtainTeeth: (p, ctx) => (
    <div key="fts" data-fc-teeth="" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={`ft${i}`} style={{ position: 'absolute', left: `calc(var(--fc-tx, 40%) + var(--fc-tw, 22%) * ${(i / 5).toFixed(2)})`, top: 'var(--fc-ty, 44%)', width: '4.4cqw', height: '7cqw', marginLeft: '-2.2cqw', '--r': `${(i % 2 ? 1 : -1) * (120 + i * 30)}deg`, '--x1': `${(i - 2.5) * 4}cqw`,
          animation: `lgfinalcurtainTooth ${Math.round((820 + i * 40) * ctx.speed)}ms cubic-bezier(.5,0,.8,.6) ${i * 50}ms both` }}>
          <svg viewBox="0 0 10 16" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
            <path d="M1 1h8l-1.4 9L5 15 2.4 10Z" fill={GOLD} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
            <path d="M3 3l1 6" stroke={CORE} strokeWidth=".9" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  ),
  finalcurtainDrop: (p, ctx) => {
    const ms = Math.round(1500 * ctx.speed)
    return [-1, 1].map((s) => (
      <div key={`fd${s}`} data-fc-drop="" style={{ position: 'absolute', left: s < 0 ? '4%' : '50%', top: '-4%', width: '46%', height: 'var(--fc-dh, 100%)', transformOrigin: '50% 0', filter: `drop-shadow(0 1cqw 0 #0009)`,
        animation: `lgfinalcurtainDrop ${ms}ms cubic-bezier(.5,0,.6,1) both` }}>
        <Panel flip={s > 0} />
      </div>
    ))
  },
}

// Every animation here ends well inside the knockout (2400 ms): the drop starts at 700 ms and lasts 1500 ms.
export const css = `
${pivots}
/* where its own parts are (box %), per phase, for the drawn effects: the reaching glove's fingertips (claws), the eye
   (glare), the block's velvet fold, the teeth that fall */
${B} [data-fc-claws] { --fc-cx: 90%; --fc-cy: 60%; --fc-ca: 6deg }
${B}${P(2)} [data-fc-claws] { --fc-cx: 92%; --fc-cy: 14%; --fc-ca: 24deg }
${B}${P(3)} [data-fc-claws] { --fc-cx: 92%; --fc-cy: 80%; --fc-ca: -26deg }
${B} [data-fc-glare] { --fc-ex: 50%; --fc-ey: 29%; --fc-ew: 40cqw }
${B}${P(2)} [data-fc-glare] { --fc-ey: 30% }
${B}${P(3)} [data-fc-glare] { --fc-ex: 28%; --fc-ey: 60%; --fc-ew: 30cqw }
${B} [data-fc-swish] { --fc-sx: 50%; --fc-sw: 40cqw }
${B}${P(3)} [data-fc-swish] { --fc-sx: 80%; --fc-sw: 30cqw }
${B} [data-fc-teeth] { --fc-tx: 40%; --fc-tw: 22%; --fc-ty: 44% }
${B}${P(2)} [data-fc-teeth] { --fc-tx: 24%; --fc-tw: 52%; --fc-ty: 16% }
${B}${P(3)} [data-fc-teeth] { --fc-tx: 12%; --fc-tw: 26%; --fc-ty: 74% }
@keyframes lgfinalcurtainRake { 0% { transform: rotate(var(--r)) scaleX(0); opacity: 0 } 12% { opacity: 1 } 34% { transform: rotate(var(--r)) scaleX(1) } 70% { opacity: 1 } 100% { transform: rotate(var(--r)) scaleX(1.05) translateX(4cqw); opacity: 0 } }
@keyframes lgfinalcurtainBloom { 0% { transform: translate(-50%, -50%) scale(.2); opacity: 0 } 22% { transform: translate(-50%, -50%) scale(1.1); opacity: 1 } 70% { transform: translate(-50%, -50%) scale(1); opacity: .85 } 100% { transform: translate(-50%, -50%) scale(1.25); opacity: 0 } }
@keyframes lgfinalcurtainBeam { 0% { transform: rotate(var(--r)) scaleY(0); opacity: 0 } 30% { transform: rotate(var(--r)) scaleY(1); opacity: 1 } 100% { transform: rotate(var(--r)) scaleY(1.1); opacity: 0 } }
@keyframes lgfinalcurtainSwish { 0% { transform: translateX(40cqw) skewX(-14deg); opacity: 0 } 12% { opacity: 1 } 40% { transform: translateX(0) skewX(6deg) } 58% { transform: translateX(-2cqw) skewX(-2deg); opacity: 1 } 100% { transform: translateX(-30cqw) skewX(10deg); opacity: 0 } }
@keyframes lgfinalcurtainTooth { 0% { transform: none; opacity: 0 } 8% { opacity: 1 } 100% { transform: translate(var(--x1), 52cqw) rotate(var(--r)); opacity: 0 } }
/* the drop: phase 3's stops above its gilt head (the head sags and the jaw drops below its hem); it lifts away soon
   after the climax so the slump is seen */
${B}${P(3)} [data-fc-drop] { --fc-dh: 66% }
@keyframes lgfinalcurtainDrop { 0% { transform: scaleY(0) skewX(4deg); opacity: 0 } 6% { opacity: 1 } 30% { transform: scaleY(.8) skewX(-3deg) } 40% { transform: scaleY(1.04) skewX(1deg) } 45% { transform: scaleY(.98) skewX(0); opacity: 1 } 50% { transform: scaleY(1) } 56% { opacity: .25 } 62%, 100% { transform: scaleY(1); opacity: 0 } }
/* THE DRAWING: hit */
${kf('lgfinalcurtainJolt', [['0%'], ['12%', 'translateY(-2px) rotate(-1.5deg)'], ['34%', 'translateY(1px) rotate(1deg)'], ['60%', 'rotate(-.4deg)'], ['100%']])}
${kf('lgfinalcurtainRippleL', [['0%'], ['14%', 'skewX(4deg)'], ['34%', 'skewX(-3deg)'], ['56%', 'skewX(1.5deg)'], ['100%']])}
${kf('lgfinalcurtainRippleR', [['0%'], ['14%', 'skewX(-4deg)'], ['34%', 'skewX(3deg)'], ['56%', 'skewX(-1.5deg)'], ['100%']])}
${kf('lgfinalcurtainBlink', [['0%'], ['10%', 'scaleY(.12)'], ['28%', 'scale(1.06, 1.1)'], ['50%, 100%']])}
${kf('lgfinalcurtainSwing', [['0%'], ['16%', 'rotate(16deg)'], ['40%', 'rotate(-9deg)'], ['66%', 'rotate(4deg)'], ['100%']])}
${kf('lgfinalcurtainChatter', [['0%'], ['14%', 'translateY(1.5px)'], ['30%', 'translateY(-1px)'], ['46%', 'translateY(1px)'], ['100%']])}
${kf('lgfinalcurtainFlinchR', [['0%'], ['14%', 'rotate(10deg)'], ['40%', 'rotate(-3deg)'], ['100%']])}
${kf('lgfinalcurtainFlinchL', [['0%'], ['14%', 'rotate(-8deg)'], ['40%', 'rotate(3deg)'], ['100%']])}
${kf('lgfinalcurtainHeadFlinch', [['0%'], ['14%', 'rotate(2.5deg)'], ['40%', 'rotate(-1deg)'], ['100%']])}
${kf('lgfinalcurtainClack', [['0%'], ['12%', 'rotate(-7deg)'], ['30%', 'rotate(1deg)'], ['48%', 'rotate(-3deg)'], ['100%']])}
${rule('hit', 'cornice', 'lgfinalcurtainJolt 520ms ease-out both')}
${rule('hit', 'panelL', 'lgfinalcurtainRippleL 560ms ease-out both', '12')}
${kf('lgfinalcurtainRippleL3', [['0%'], ['14%', 'skewX(4deg)'], ['34%', 'skewX(.5deg)'], ['56%', 'skewX(2deg)'], ['100%']])}
${rule('hit', 'panelL', 'lgfinalcurtainRippleL3 560ms ease-out both', '3')}
${rule('hit', 'panelR', 'lgfinalcurtainRippleR 560ms ease-out both')}
${rule('hit', 'eye', 'lgfinalcurtainBlink 520ms ease-out both')}
${rule('hit', 'tassels', 'lgfinalcurtainSwing 620ms ease-out both')}
${rule('hit', 'teeth', 'lgfinalcurtainChatter 520ms linear both')}
${rule('hit', 'gloveR', 'lgfinalcurtainFlinchR 520ms ease-out both')}
${rule('hit', 'gloveL', 'lgfinalcurtainFlinchL 520ms ease-out both')}
${rule('hit', 'head', 'lgfinalcurtainHeadFlinch 520ms ease-out both')}
${rule('hit', 'jaw', 'lgfinalcurtainClack 520ms ease-out both')}
/* crit */
${kf('lgfinalcurtainBuck', [['0%'], ['10%', 'translateY(-4px) rotate(-3.5deg)'], ['28%', 'translateY(1px) rotate(2.5deg)'], ['52%', 'rotate(-1deg)'], ['100%']])}
${kf('lgfinalcurtainBillowL', [['0%'], ['12%', 'skewX(7deg) scale(1.03, .97)'], ['32%', 'skewX(-4deg)'], ['58%', 'skewX(2deg)'], ['100%']])}
${kf('lgfinalcurtainBillowR', [['0%'], ['12%', 'skewX(-7deg) scale(1.03, .97)'], ['32%', 'skewX(4deg)'], ['58%', 'skewX(-2deg)'], ['100%']])}
${kf('lgfinalcurtainFly', [['0%'], ['12%', 'rotate(48deg)'], ['34%', 'rotate(-24deg)'], ['58%', 'rotate(10deg)'], ['100%']])}
${kf('lgfinalcurtainSqueeze', [['0%'], ['8%', 'scale(1.12, .1)'], ['40%', 'scale(1.1, .14)'], ['58%', 'scale(1.1, 1.15)'], ['100%']])}
${kf('lgfinalcurtainRattle', [['0%'], ['8%', 'translateY(3px) scale(1.05)'], ['18%', 'translateY(-2px)'], ['28%', 'translateY(2px)'], ['40%', 'translateY(-1px)'], ['100%']])}
${kf('lgfinalcurtainGulp', [['0%'], ['10%', 'scale(.92)'], ['34%', 'scale(1.04)'], ['100%']])}
${kf('lgfinalcurtainWhip', [['0%'], ['12%', 'rotate(-20deg)'], ['36%', 'rotate(12deg)'], ['64%', 'rotate(-4deg)'], ['100%']])}
${kf('lgfinalcurtainFlingL', [['0%'], ['12%', 'rotate(-14deg)'], ['36%', 'rotate(6deg)'], ['100%']])}
${kf('lgfinalcurtainFlingR', [['0%'], ['12%', 'rotate(16deg)'], ['36%', 'rotate(-6deg)'], ['100%']])}
${kf('lgfinalcurtainSnapHead', [['0%'], ['10%', 'rotate(4deg)'], ['30%', 'rotate(-2.5deg)'], ['56%', 'rotate(1deg)'], ['100%']])}
${kf('lgfinalcurtainJawDrop', [['0%'], ['10%', 'rotate(-7deg)'], ['40%', 'rotate(-5deg)'], ['64%', 'rotate(1deg)'], ['100%']])}
${kf('lgfinalcurtainRecoil', [['0%'], ['10%', 'rotate(3deg)'], ['34%', 'rotate(-2deg)'], ['100%']])}
${rule('crit', 'cornice', 'lgfinalcurtainBuck 720ms ease-out both')}
${rule('crit', 'panelL', 'lgfinalcurtainBillowL 720ms ease-out both', '12')}
${kf('lgfinalcurtainBillowL3', [['0%'], ['12%', 'skewX(7deg)'], ['32%', 'skewX(1deg)'], ['58%', 'skewX(3deg)'], ['100%']])}
${rule('crit', 'panelL', 'lgfinalcurtainBillowL3 720ms ease-out both', '3')}
${rule('crit', 'panelR', 'lgfinalcurtainBillowR 720ms ease-out both')}
${rule('crit', 'tassels', 'lgfinalcurtainFly 760ms ease-out both')}
${rule('crit', 'eye', 'lgfinalcurtainSqueeze 720ms ease-out both')}
${rule('crit', 'teeth', 'lgfinalcurtainRattle 700ms linear both')}
${rule('crit', 'throat', 'lgfinalcurtainGulp 700ms ease-out both')}
${rule('crit', 'tongue', 'lgfinalcurtainWhip 720ms ease-out both')}
${rule('crit', 'gloveL', 'lgfinalcurtainFlingL 720ms ease-out both', '12')}
${rule('crit', 'gloveR', 'lgfinalcurtainFlingR 720ms ease-out both', '12')}
${rule('crit', 'head', 'lgfinalcurtainSnapHead 700ms ease-out both')}
${rule('crit', 'jaw', 'lgfinalcurtainJawDrop 720ms ease-out both')}
${rule('crit', 'neck', 'lgfinalcurtainRecoil 700ms ease-out both')}
/* sharpen: the blade cuts the velvet */
${kf('lgfinalcurtainCutR', [['0%'], ['10%', 'skewX(-8deg) scale(.93, 1)'], ['34%', 'skewX(-4deg) scale(.96, 1)'], ['68%', 'skewX(1deg)'], ['100%']])}
${kf('lgfinalcurtainCutL', [['0%'], ['10%', 'skewX(5deg)'], ['36%', 'skewX(-2deg)'], ['100%']])}
${kf('lgfinalcurtainWiden', [['0%'], ['10%', 'scale(1.28)'], ['44%', 'scale(1.18)'], ['100%']])}
${kf('lgfinalcurtainGape', [['0%'], ['10%', 'scale(1.12, 1.04)'], ['44%', 'scale(1.06, 1.02)'], ['100%']])}
${rule('sharpen', 'panelR', 'lgfinalcurtainCutR 700ms cubic-bezier(.15,.9,.3,1) both')}
${rule('sharpen', 'panelL', 'lgfinalcurtainCutL 640ms ease-out both')}
${rule('sharpen', 'eye', 'lgfinalcurtainWiden 680ms ease-out both')}
${rule('sharpen', 'rip', 'lgfinalcurtainGape 700ms ease-out both')}
${rule('sharpen', 'head', 'lgfinalcurtainHeadFlinch 600ms ease-out both')}
${rule('sharpen', 'gloveR', 'lgfinalcurtainFlinchR 600ms ease-out both')}
${rule('sharpen', 'cornice', 'lgfinalcurtainJolt 560ms ease-out both')}
/* strike: the reaching glove winds back and LASHES at you */
${kf('lgfinalcurtainLash1', [['0%'], ['22%', 'rotate(18deg) scale(.94)'], ['42%', 'translate(4px, -2px) rotate(-26deg) scale(1.1)'], ['62%', 'translate(3px, -1px) rotate(-20deg) scale(1.08)'], ['82%', 'rotate(-4deg)'], ['100%']])}
${kf('lgfinalcurtainLash2', [['0%'], ['22%', 'rotate(-8deg)'], ['42%', 'translate(-2px, 5px) rotate(10deg)'], ['62%', 'translate(-1px, 4px) rotate(8deg)'], ['100%']])}
${kf('lgfinalcurtainLash3', [['0%'], ['22%', 'rotate(6deg)'], ['42%', 'translate(1px, -3px) rotate(-12deg)'], ['62%', 'rotate(-9deg)'], ['100%']])}
${kf('lgfinalcurtainJab', [['0%'], ['22%', 'rotate(6deg)'], ['42%', 'rotate(-10deg)'], ['70%', 'rotate(-4deg)'], ['100%']])}
${kf('lgfinalcurtainFlare', [['0%'], ['22%', 'rotate(1deg)'], ['42%', 'rotate(-5deg)'], ['70%', 'rotate(-2deg)'], ['100%']])}
${kf('lgfinalcurtainNarrow', [['0%'], ['20%', 'scale(1.1, .45)'], ['70%', 'scale(1.08, .5)'], ['100%']])}
${kf('lgfinalcurtainTongueLash', [['0%'], ['22%', 'rotate(6deg)'], ['42%', 'rotate(-16deg) scale(1.04)'], ['66%', 'rotate(-10deg)'], ['100%']])}
${kf('lgfinalcurtainSnap', [['0%'], ['22%', 'rotate(-10deg)'], ['40%', 'rotate(1deg)'], ['56%', 'rotate(-5deg)'], ['72%', 'rotate(0deg)'], ['100%']])}
${kf('lgfinalcurtainLean', [['0%'], ['22%', 'rotate(1.5deg)'], ['42%', 'rotate(-2deg)'], ['100%']])}
${rule('hurt', 'gloveR', 'lgfinalcurtainLash1 760ms cubic-bezier(.3,.7,.3,1) both', '1')}
${rule('hurt', 'gloveR', 'lgfinalcurtainLash2 760ms cubic-bezier(.3,.7,.3,1) both', '2')}
${rule('hurt', 'gloveR', 'lgfinalcurtainLash3 760ms cubic-bezier(.3,.7,.3,1) both', '3')}
${rule('hurt', 'gloveL', 'lgfinalcurtainJab 760ms cubic-bezier(.3,.7,.3,1) both', '13')}
${rule('hurt', 'panelR', 'lgfinalcurtainFlare 760ms ease-out both', '13')}
${rule('hurt', 'eye', 'lgfinalcurtainNarrow 760ms ease-out both')}
${rule('hurt', 'tongue', 'lgfinalcurtainTongueLash 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'jaw', 'lgfinalcurtainSnap 760ms ease-out both')}
${rule('hurt', 'head', 'lgfinalcurtainLean 760ms ease-out both')}
/* heavy: the amber eye glares */
${kf('lgfinalcurtainGlareEye', [['0%'], ['16%', 'scale(.9, .5)'], ['30%', 'scale(1.5)'], ['44%', 'scale(1.42)'], ['58%', 'scale(1.5)'], ['80%', 'scale(1.15)'], ['100%']])}
${kf('lgfinalcurtainPartL', [['0%'], ['18%', 'rotate(-1deg)'], ['34%', 'rotate(5deg)'], ['70%', 'rotate(4deg)'], ['100%']])}
${kf('lgfinalcurtainPartR', [['0%'], ['18%', 'rotate(1deg)'], ['34%', 'rotate(-5deg)'], ['70%', 'rotate(-4deg)'], ['100%']])}
${kf('lgfinalcurtainDrag', [['0%'], ['18%', 'rotate(-4deg)'], ['34%', 'rotate(12deg)'], ['70%', 'rotate(10deg)'], ['100%']])}
${kf('lgfinalcurtainBare', [['0%'], ['18%', 'translateY(-1px)'], ['34%', 'translateY(2px) scale(1.1)'], ['70%', 'translateY(2px) scale(1.08)'], ['100%']])}
${kf('lgfinalcurtainSwell', [['0%'], ['18%', 'scale(.95)'], ['34%', 'scale(1.07)'], ['70%', 'scale(1.05)'], ['100%']])}
${kf('lgfinalcurtainUpL', [['0%'], ['18%', 'rotate(3deg)'], ['34%', 'rotate(-6deg)'], ['70%', 'rotate(-5deg)'], ['100%']])}
${kf('lgfinalcurtainUpR', [['0%'], ['18%', 'rotate(-3deg)'], ['34%', 'rotate(6deg)'], ['70%', 'rotate(5deg)'], ['100%']])}
${kf('lgfinalcurtainRear', [['0%'], ['18%', 'rotate(-1.5deg)'], ['34%', 'rotate(3deg)'], ['70%', 'rotate(2.5deg)'], ['100%']])}
${kf('lgfinalcurtainJawGape', [['0%'], ['18%', 'rotate(1deg)'], ['34%', 'rotate(-11deg)'], ['70%', 'rotate(-10deg)'], ['100%']])}
${kf('lgfinalcurtainSpread3', [['0%'], ['18%', 'rotate(4deg)'], ['34%', 'rotate(-9deg)'], ['70%', 'rotate(-7deg)'], ['100%']])}
@keyframes lgfinalcurtainBurn { 0%, 100% { filter: none } 30%, 70% { filter: brightness(1.7) drop-shadow(0 0 2px ${AMBER}) } }
${rule('hurtBig', 'eye', 'lgfinalcurtainGlareEye 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'panelL', 'lgfinalcurtainPartL 920ms ease-out both', '1')}
${rule('hurtBig', 'panelR', 'lgfinalcurtainPartR 920ms ease-out both', '13')}
${rule('hurtBig', 'gloveL', 'lgfinalcurtainDrag 920ms ease-out both', '1')}
${rule('hurtBig', 'teeth', 'lgfinalcurtainBare 920ms ease-out both', '1')}
${rule('hurtBig', 'teeth throat', 'lgfinalcurtainSwell 920ms ease-out both', '2')}
${rule('hurtBig', 'tongue', 'lgfinalcurtainTongueLash 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'gloveL', 'lgfinalcurtainUpL 920ms ease-out both', '2')}
${rule('hurtBig', 'gloveR', 'lgfinalcurtainUpR 920ms ease-out both', '2')}
${rule('hurtBig', 'head', 'lgfinalcurtainRear 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'jaw', 'lgfinalcurtainJawGape 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'headeye', 'lgfinalcurtainBurn 920ms ease-out both')}
${rule('hurtBig', 'gloveL gloveR', 'lgfinalcurtainSpread3 920ms ease-out both', '3')}
/* block: the curtain closes in front of it */
${kf('lgfinalcurtainCloseL', [['0%'], ['22%', 'rotate(-6deg)'], ['62%', 'rotate(-5deg)'], ['100%']])}
${kf('lgfinalcurtainCloseR', [['0%'], ['22%', 'rotate(6deg)'], ['62%', 'rotate(5deg)'], ['100%']])}
${kf('lgfinalcurtainCloseL2', [['0%'], ['22%', 'rotate(-14deg)'], ['62%', 'rotate(-12deg)'], ['100%']])}
${kf('lgfinalcurtainCloseR2', [['0%'], ['22%', 'rotate(14deg)'], ['62%', 'rotate(12deg)'], ['100%']])}
${kf('lgfinalcurtainSquint', [['0%'], ['22%', 'scale(1.05, .25)'], ['62%', 'scale(1.05, .3)'], ['100%']])}
${kf('lgfinalcurtainClamp', [['0%'], ['22%', 'scale(.9, .86)'], ['62%', 'scale(.92, .88)'], ['100%']])}
${kf('lgfinalcurtainTuck', [['0%'], ['22%', 'rotate(18deg)'], ['62%', 'rotate(15deg)'], ['100%']])}
${kf('lgfinalcurtainPinch', [['0%'], ['22%', 'rotate(7deg)'], ['62%', 'rotate(6deg)'], ['100%']])}
${kf('lgfinalcurtainRetract', [['0%'], ['22%', 'rotate(6deg) scale(.86, .7)'], ['62%', 'rotate(5deg) scale(.88, .74)'], ['100%']])}
${kf('lgfinalcurtainGuard3', [['0%'], ['22%', 'translate(-8px, -5px) rotate(-10deg)'], ['62%', 'translate(-7px, -4px) rotate(-8deg)'], ['100%']])}
${kf('lgfinalcurtainDuck', [['0%'], ['22%', 'rotate(-2deg)'], ['62%', 'rotate(-1.6deg)'], ['100%']])}
${kf('lgfinalcurtainShut', [['0%'], ['22%', 'rotate(1deg)'], ['62%', 'rotate(.5deg)'], ['100%']])}
${kf('lgfinalcurtainSway3', [['0%'], ['22%', 'rotate(4deg)'], ['62%', 'rotate(3deg)'], ['100%']])}
${rule('block', 'panelL', 'lgfinalcurtainCloseL 640ms cubic-bezier(.2,.9,.3,1) both', '1')}
${rule('block', 'panelR', 'lgfinalcurtainCloseR 640ms cubic-bezier(.2,.9,.3,1) both', '1')}
${rule('block', 'panelL', 'lgfinalcurtainCloseL2 640ms cubic-bezier(.2,.9,.3,1) both', '2')}
${rule('block', 'panelR', 'lgfinalcurtainCloseR2 640ms cubic-bezier(.2,.9,.3,1) both', '2')}
${rule('block', 'eye', 'lgfinalcurtainSquint 640ms ease-out both')}
${rule('block', 'teeth', 'lgfinalcurtainClamp 640ms ease-out both', '2')}
${rule('block', 'tongue', 'lgfinalcurtainRetract 640ms ease-out both')}
${rule('block', 'gloveR', 'lgfinalcurtainTuck 640ms cubic-bezier(.2,.9,.3,1) both', '1')}
${rule('block', 'gloveL', 'lgfinalcurtainPinch 640ms cubic-bezier(.2,.9,.3,1) both', '1')}
${rule('block', 'gloveR', 'lgfinalcurtainGuard3 640ms cubic-bezier(.2,.9,.3,1) both', '3')}
${rule('block', 'head', 'lgfinalcurtainDuck 640ms ease-out both')}
${rule('block', 'jaw', 'lgfinalcurtainShut 640ms ease-out both')}
${rule('block', 'panelR', 'lgfinalcurtainSway3 640ms ease-out both', '3')}
/* shield: it flinches back from the bubble */
${kf('lgfinalcurtainShy', [['0%'], ['18%', 'scale(1.04, .4)'], ['50%', 'scale(1, .6)'], ['100%']])}
${kf('lgfinalcurtainShiverL', [['0%'], ['14%', 'rotate(1.5deg)'], ['26%', 'rotate(-1deg)'], ['38%', 'rotate(1.2deg)'], ['52%', 'rotate(-.6deg)'], ['100%']])}
${kf('lgfinalcurtainShiverR', [['0%'], ['14%', 'rotate(-1.5deg)'], ['26%', 'rotate(1deg)'], ['38%', 'rotate(-1.2deg)'], ['52%', 'rotate(.6deg)'], ['100%']])}
${kf('lgfinalcurtainTurn', [['0%'], ['22%', 'rotate(2deg)'], ['60%', 'rotate(1.5deg)'], ['100%']])}
${kf('lgfinalcurtainRaise', [['0%'], ['22%', 'rotate(-7deg)'], ['60%', 'rotate(-5deg)'], ['100%']])}
${rule('shield', 'eye', 'lgfinalcurtainShy 680ms ease-out both')}
${rule('shield', 'panelL', 'lgfinalcurtainShiverL 680ms ease-out both')}
${rule('shield', 'panelR', 'lgfinalcurtainShiverR 680ms ease-out both')}
${rule('shield', 'head', 'lgfinalcurtainTurn 680ms ease-out both')}
${rule('shield', 'gloveR gloveL', 'lgfinalcurtainRaise 680ms ease-out both')}
/* wind: it sags while the player gets a heart back */
${kf('lgfinalcurtainDip', [['0%'], ['40%', 'translateY(2px) rotate(-1.2deg)'], ['70%', 'translateY(2px) rotate(-1deg)'], ['100%']])}
${kf('lgfinalcurtainDroop', [['0%'], ['40%', 'scale(1, .35)'], ['70%', 'scale(1, .4)'], ['100%']])}
${kf('lgfinalcurtainHangR', [['0%'], ['40%', 'rotate(12deg)'], ['70%', 'rotate(10deg)'], ['100%']])}
${kf('lgfinalcurtainHangL', [['0%'], ['40%', 'rotate(8deg)'], ['70%', 'rotate(7deg)'], ['100%']])}
${kf('lgfinalcurtainSlumpL', [['0%'], ['40%', 'rotate(-1.5deg) scale(1, .98)'], ['70%', 'rotate(-1.2deg) scale(1, .98)'], ['100%']])}
${kf('lgfinalcurtainSlumpR', [['0%'], ['40%', 'rotate(1.5deg) scale(1, .98)'], ['70%', 'rotate(1.2deg) scale(1, .98)'], ['100%']])}
${kf('lgfinalcurtainLower', [['0%'], ['40%', 'rotate(-2.5deg)'], ['70%', 'rotate(-2deg)'], ['100%']])}
${kf('lgfinalcurtainSlack', [['0%'], ['40%', 'rotate(-5deg)'], ['70%', 'rotate(-4deg)'], ['100%']])}
@keyframes lgfinalcurtainDim { 0%, 100% { filter: none } 40%, 70% { filter: brightness(.6) } }
${rule('wind', 'cornice', 'lgfinalcurtainDip 1000ms ease-in-out both')}
${rule('wind', 'eye', 'lgfinalcurtainDroop 1000ms ease-in-out both')}
${rule('wind', 'gloveR', 'lgfinalcurtainHangR 1000ms ease-in-out both', '13')}
${rule('wind', 'gloveL', 'lgfinalcurtainHangL 1000ms ease-in-out both', '13')}
${rule('wind', 'panelL', 'lgfinalcurtainSlumpL 1000ms ease-in-out both')}
${rule('wind', 'panelR', 'lgfinalcurtainSlumpR 1000ms ease-in-out both')}
${rule('wind', 'head', 'lgfinalcurtainLower 1000ms ease-in-out both')}
${rule('wind', 'jaw', 'lgfinalcurtainSlack 1000ms ease-in-out both')}
${rule('wind', 'headeye', 'lgfinalcurtainDim 1000ms ease-in-out both')}
${rule('wind', 'tongue', 'lgfinalcurtainRetract 1000ms ease-in-out both')}
/* THE KNOCKOUT (2400 ms): the curtain falls */
${koCss}
@keyframes lgfinalcurtainKoEye { 0% { filter: none } 5%, 46% { filter: brightness(1.6) drop-shadow(0 0 2px ${AMBER}) } 54% { filter: brightness(1.2) } 72%, 100% { filter: ${HOLD_FILTER.headeye} } }
${rule('ko', 'headeye', 'lgfinalcurtainKoEye 2400ms linear both', '3')}
`
