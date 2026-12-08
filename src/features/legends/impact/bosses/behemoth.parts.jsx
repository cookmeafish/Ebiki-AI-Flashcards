// BEHEMOTH's own impact parts: drawers merged into impact/parts.jsx PARTS. Name each `behemoth<Name>`.
// A drawer is (params, ctx) => node (ctx: color, accent, glyph, scale, speed); keyframes go in `css` (prefix
// lgbehemoth). Deterministic, container units, transforms and opacity only. Its own colors only: old ivory, arena
// bronze, slate hide, arena sand.
//   behemothTusks   its strike: two ivory tusk sweeps rip up and out of where its tusks are, at the player
//   behemothStomp   its heavy blow: its slate foot with ivory toenails comes down LOW onto the ground line where its
//                   foot is (never near the face), the ground splits and a sand wave runs out from under it
//   behemothBrace   a block: a bronze war plate swings across its chest and the blow glances off it
//   behemothSpears  the knockout's middle beat: the spears of old champions are torn out of its hide, tumble and land
//                   point first in the sand around it
//   behemothPlough  the knockout's climax: the tusks plough into the sand as it drops to its knees: two sand furrows
//                   spray out sideways from under the tusks
//
// THE DRAWING ACTS EVERY MOMENT (raids/behemoth.svg wrappers; every pivot below is in the part's OWN user units, per
// phase: phase 1's face sits in a translate(0 5) group, phase 3's in a rotate(-14 40 40) group, so their children's
// pivots are written before that transform):
//   .lg-behemoth-head  the head (phase 3: tilts on its neck)    .lg-behemoth-ears / -eye / -tusks / -trunk (in the head)
//   .lg-behemoth-hood  phase 2's cobra hood (its own inline pivot; only scaled here)
//   .lg-behemoth-jaw   phase 3's lower jaw                      .lg-behemoth-legs  the forelegs (phase 3: the raised one)
//   .lg-behemoth-paw   phase 1's pawing foot                    .lg-behemoth-spears / -spearA / -spearB / -spearC
//   .lg-behemoth-cloth / -collar / -coat                        .lg-behemoth-shed  phase 3's shedding hide
// hit      the head jolts, the ears flap, the eye blinks, the trunk swings, the spears in its hide rattle
// crit     the head snaps back, the ears flare, the eye squeezes shut, the trunk whips, the legs buckle; phase 3's jaw drops
// sharpen  the hide flinches from the cut (cloth and coat), the eye widens; phase 3's shed hide jolts
// strike   THE TUSK TOSS: the head dips, then heaves up and to the side with the tusks; the trunk curls, the eye narrows;
//          phase 1 paws the sand, phase 3 kicks its raised foot and its jaw opens
// heavy    REAR AND STAMP: the legs lift and slam down, the head rears, the ears flare wide, the eye glares; phase 2's hood
//          spreads, phase 3's spears bristle and its jaw gapes
// block    it braces: the head ducks behind the tusks, the ears pin back, the eye squints, the legs plant
// shield   it glances off: the head turns away, the trunk recoils, the eye half shuts
// wind     it falters: the head and ears droop, the trunk hangs, the eye half closes
// ko       it shudders, heaves up for one last stamp that MISSES, then drops to its knees: the legs fold, the tusks dig
//          into the sand, the trunk goes limp, the eyes shut, the head stays lifted. fx/behemoth.jsx holds that fallen
//          pose (data-down) from HOLD below.
const INK = '#1d2230'
const IVORY = '#efe4c8'
const BRONZE = '#b07a38'
const BRONZE_LIT = '#e0a75a'
const HIDE = '#5b6878'
const HIDE_LIT = '#8592a3'
const SAND = '#d9b77a'

const B = '.lg-boss[data-motif="behemoth"]'
const P = (ph) => (ph ? `[data-phase="${ph}"]` : '')

// Every pivot (the part's own user units), per phase. `0` = every phase.
const PIVOT = {
  head: { 1: [60, 64], 2: [60, 62], 3: [46, 50] },
  ears: { 1: [60, 48], 2: [60, 42], 3: [42, 16] },
  eye: { 1: [60, 62], 2: [60, 45], 3: [34.6, 17] },
  tusks: { 1: [60, 82], 2: [60, 62], 3: [14, 30] },
  trunk: { 1: [60, 66], 2: [60, 66], 3: [23, 26] },
  jaw: { 3: [34, 28] },
  legs: { 1: [28, 92], 2: [60, 88], 3: [46, 56] },
  paw: { 1: [89, 98] },
  spears: { 1: [96, 80], 2: [104, 80], 3: [86, 66] },
  spearA: { 3: [84.4, 51.5] },
  spearB: { 3: [97.6, 64.6] },
  spearC: { 3: [103.4, 77.6] },
  cloth: { 1: [60, 92], 2: [60, 86], 3: [49, 86] },
  collar: { 1: [60, 70], 2: [60, 62], 3: [44, 44] },
  coat: { 1: [60, 110], 2: [60, 100], 3: [110, 80] },
  shed: { 3: [66, 104] },
}
export const pivots = Object.entries(PIVOT).map(([part, per]) => Object.entries(per).map(([ph, [x, y]]) =>
  `${B}${P(+ph)} .lg-behemoth-${part} { transform-box: view-box; transform-origin: ${x}px ${y}px }`).join('\n')).join('\n')

// THE FALLEN POSE per phase (the knockout's last frame, held by fx/behemoth.jsx under data-down): on its knees, the head
// LIFTED (never dropped), the tusks dug in, the trunk limp, the eyes shut. The spears of old champions are GONE from its
// hide: the knockout tears them loose (behemothSpears draws them falling into the sand), so the drawing's own spears
// shrink away to their roots the moment the falling ones appear (SPEAR_PARTS in koFrames).
const GONE = 'scale(.01)'
const SPEAR_PARTS = ['spears', 'spearA', 'spearB', 'spearC']
export const HOLD = {
  1: { head: 'rotate(-5deg) scale(1.01)', ears: 'scale(.92, .96)', eye: 'scale(1.05, .1)', tusks: 'translateY(2px) scale(1.02, .97)', trunk: 'rotate(7deg) scale(.96, .92)', legs: 'rotate(-6deg) scale(1.04, .9)', paw: 'rotate(10deg) scale(1.03, .9)', spears: GONE, cloth: 'rotate(-2deg)' },
  2: { head: 'rotate(5deg)', ears: 'scale(.9, .94)', eye: 'scale(1.05, .1)', tusks: 'translateY(2px) scale(1.02, .97)', trunk: 'rotate(-9deg)', hood: 'scale(.82, .9)', legs: 'scale(1.06, .9)', spears: GONE, cloth: 'rotate(2deg)' },
  3: { head: 'rotate(7deg)', eye: 'scale(1.05, .12)', jaw: 'rotate(4deg) scale(1, .9)', trunk: 'rotate(-12deg)', ears: 'rotate(8deg)', legs: 'rotate(-12deg)', spearA: GONE, spearB: GONE, spearC: GONE, shed: 'translateY(2px)' },
}

// rules: one moment, parts (space separated), an animation, phases ('' = every phase, else e.g. '12' or '3')
const longhand = (a) => {
  const t = a.match(/cubic-bezier\([^)]*\)|\S+/g)
  const times = t.filter((x) => /^[\d.]+ms$/.test(x))
  const ease = t.find((x) => /^(cubic-bezier|ease|linear)/.test(x)) || 'ease'
  return `animation-name: ${t[0]}; animation-duration: ${times[0]}; animation-timing-function: ${ease}; animation-delay: ${times[1] || '0ms'}; animation-fill-mode: both`
}
const rule = (moment, parts, anim, phases = '') => {
  const ph = phases ? phases.split('') : ['']
  return `${ph.flatMap((p) => parts.split(' ').map((part) => `${B}${P(p)}[data-moment="${moment}"] .lg-behemoth-${part}`)).join(', ')} { ${longhand(anim)} }`
}
const kf = (name, frames) => `@keyframes ${name} { ${frames.map(([p, t]) => `${p} { transform: ${t || 'none'} }`).join(' ')} }`
// a quick shake out and back: [a, b] at the peak and the rebound
const jolt = (a, b, c = '') => [['0%'], ['14%', a], ['38%', b], ['64%', c], ['100%']]
// a held pose: in by `inAt`, held to `outAt`, back by 100%
const holdAt = (pre, pose, inAt = 30, outAt = 70) => [['0%'], [`${Math.round(inAt * 0.55)}%`, pre], [`${inAt}%`, pose], [`${outAt}%`, pose], ['100%']]

// MOMENTS: [moment, ms, ease, [[name, frames, parts, phases], ...]]
const EASE = 'cubic-bezier(.3,.7,.3,1)'
const MOMENTS = [
  ['hit', 540, 'ease-out', [
    ['HeadJolt', jolt('rotate(-3deg)', 'rotate(1.5deg)'), 'head', '12'],
    ['HeadJolt3', jolt('rotate(4deg)', 'rotate(-1.5deg)'), 'head', '3'],
    ['EarFlap', jolt('scale(1.07, .94)', 'scale(.97, 1.02)'), 'ears', ''],
    ['Blink', [['0%'], ['10%', 'scale(1.05, .15)'], ['30%', 'scale(1.05, 1.1)'], ['50%, 100%']], 'eye', ''],
    ['TrunkSwing', jolt('rotate(7deg)', 'rotate(-4deg)', 'rotate(1.5deg)'), 'trunk', ''],
    ['Rattle', jolt('rotate(4deg)', 'rotate(-2.5deg)', 'rotate(1deg)'), 'spears spearA spearB spearC', ''],
    ['JawClack3', jolt('rotate(-5deg)', 'rotate(1deg)'), 'jaw', '3'],
  ]],
  ['crit', 740, 'ease-out', [
    ['HeadSnap', [['0%'], ['10%', 'translateY(-2px) rotate(-5deg)'], ['30%', 'rotate(3deg)'], ['56%', 'rotate(-1deg)'], ['100%']], 'head', '12'],
    ['HeadSnap3', [['0%'], ['10%', 'rotate(7deg)'], ['30%', 'rotate(-3deg)'], ['56%', 'rotate(1deg)'], ['100%']], 'head', '3'],
    ['EarFlare', [['0%'], ['12%', 'scale(1.12, .92)'], ['36%', 'scale(.96, 1.03)'], ['100%']], 'ears', ''],
    ['Squeeze', [['0%'], ['8%', 'scale(1.1, .1)'], ['42%', 'scale(1.1, .14)'], ['60%', 'scale(1.1, 1.14)'], ['100%']], 'eye', ''],
    ['TrunkWhip', [['0%'], ['12%', 'rotate(-14deg)'], ['34%', 'rotate(9deg)'], ['60%', 'rotate(-3deg)'], ['100%']], 'trunk', ''],
    ['TuskRattle', [['0%'], ['8%', 'translateY(2px)'], ['18%', 'translateY(-1.5px)'], ['28%', 'translateY(1.5px)'], ['40%', 'translateY(-.5px)'], ['100%']], 'tusks', ''],
    ['Buckle', [['0%'], ['14%', 'scale(1.05, .9)'], ['40%', 'scale(.98, 1.02)'], ['100%']], 'legs', '12'],
    ['Buckle3', jolt('rotate(-8deg)', 'rotate(3deg)'), 'legs', '3'],
    ['JawDrop3', [['0%'], ['10%', 'rotate(-9deg)'], ['42%', 'rotate(-7deg)'], ['66%', 'rotate(1deg)'], ['100%']], 'jaw', '3'],
    ['Shudder', jolt('rotate(-7deg)', 'rotate(4deg)', 'rotate(-1deg)'), 'spears spearA spearB spearC', ''],
  ]],
  ['sharpen', 700, 'cubic-bezier(.15,.9,.3,1)', [
    ['Cut', [['0%'], ['10%', 'skewX(-5deg) scale(.97, 1)'], ['36%', 'skewX(-2deg)'], ['68%', 'skewX(1deg)'], ['100%']], 'coat cloth', ''],
    ['Widen', [['0%'], ['10%', 'scale(1.26)'], ['44%', 'scale(1.16)'], ['100%']], 'eye', ''],
    ['Wince', jolt('rotate(2.5deg)', 'rotate(-1deg)'), 'head', ''],
    ['ShedJolt3', jolt('translate(1px, -2px)', 'translate(-1px, 1px)'), 'shed', '3'],
    ['EarPin', jolt('scale(.93, .97)', 'scale(1.02)'), 'ears', ''],
  ]],
  // the tusk toss: the head dips, then heaves UP and to the side with the tusks
  ['hurt', 780, EASE, [
    ['Toss1', [['0%'], ['22%', 'translateY(2px) rotate(3deg)'], ['44%', 'translateY(-3px) rotate(-6deg)'], ['62%', 'translateY(-2px) rotate(-5deg)'], ['84%', 'rotate(-1deg)'], ['100%']], 'head', '12'],
    // phase 3's trunk tip sits at the left edge of the art box: its head and trunk only ever turn UP (positive) or drop
    // straight down, never left, or the tip is cut
    ['Toss3', [['0%'], ['22%', 'translateY(1.5px)'], ['44%', 'rotate(6deg)'], ['62%', 'rotate(5deg)'], ['84%', 'rotate(1deg)'], ['100%']], 'head', '3'],
    ['Thrust', [['0%'], ['22%', 'translateY(1px) scale(.98)'], ['44%', 'translateY(-2.5px) scale(1, 1.05)'], ['66%', 'translateY(-1.5px) scale(1, 1.03)'], ['100%']], 'tusks', ''],
    ['Curl', [['0%'], ['22%', 'rotate(5deg)'], ['44%', 'rotate(-10deg) scale(1, .94)'], ['66%', 'rotate(-7deg) scale(1, .96)'], ['100%']], 'trunk', '12'],
    ['Curl3', [['0%'], ['22%', 'rotate(2deg)'], ['44%', 'rotate(8deg)'], ['66%', 'rotate(6deg)'], ['100%']], 'trunk', '3'],
    ['Narrow', [['0%'], ['20%', 'scale(1.1, .45)'], ['72%', 'scale(1.08, .5)'], ['100%']], 'eye', ''],
    ['Paw', [['0%'], ['18%', 'rotate(-14deg)'], ['36%', 'rotate(4deg)'], ['54%', 'rotate(-10deg)'], ['72%', 'rotate(2deg)'], ['100%']], 'paw', '1'],
    ['Kick3', [['0%'], ['22%', 'rotate(6deg)'], ['44%', 'rotate(-9deg)'], ['66%', 'rotate(-6deg)'], ['100%']], 'legs', '3'],
    ['JawOpen3', holdAt('rotate(1deg)', 'rotate(-8deg)', 40, 70), 'jaw', '3'],
  ]],
  // rear and stamp: up off the ground, then down with all its weight
  ['hurtBig', 940, EASE, [
    ['Lift', [['0%'], ['26%', 'translateY(-4px) scale(.98, 1.04)'], ['40%', 'translateY(-5px) scale(.97, 1.05)'], ['52%', 'translateY(1px) scale(1.08, .9)'], ['64%', 'scale(1.03, .97)'], ['100%']], 'legs', '12'],
    ['Lift3', [['0%'], ['26%', 'rotate(10deg)'], ['40%', 'rotate(13deg)'], ['52%', 'rotate(-10deg)'], ['64%', 'rotate(-6deg)'], ['100%']], 'legs', '3'],
    ['Rear', [['0%'], ['26%', 'translateY(-2px) rotate(-2deg)'], ['40%', 'translateY(-3px) rotate(-3deg)'], ['52%', 'translateY(1px) rotate(1deg)'], ['100%']], 'head', '12'],
    ['Rear3', [['0%'], ['26%', 'rotate(4deg)'], ['40%', 'rotate(5deg)'], ['52%', 'rotate(-2deg)'], ['100%']], 'head', '3'],
    ['FlareWide', holdAt('scale(.96)', 'scale(1.14, .96)', 30, 74), 'ears', '12'],
    ['FlareWide3', holdAt('rotate(-3deg)', 'rotate(10deg)', 30, 74), 'ears', '3'],
    ['GlareEye', [['0%'], ['16%', 'scale(.9, .5)'], ['30%', 'scale(1.4)'], ['46%', 'scale(1.32)'], ['60%', 'scale(1.42)'], ['82%', 'scale(1.12)'], ['100%']], 'eye', ''],
    ['Raise', holdAt('rotate(3deg)', 'rotate(-8deg)', 30, 60), 'trunk', '1'],
    ['Spread', holdAt('scale(.95, 1)', 'scale(1.3, .96)', 30, 72), 'hood', '2'],
    ['Bristle', holdAt('rotate(2deg)', 'rotate(-10deg)', 30, 72), 'spearA', '3'],
    ['BristleB', holdAt('rotate(-2deg)', 'rotate(9deg)', 30, 72), 'spearB spearC', '3'],
    ['BristleP', holdAt('rotate(-2deg)', 'rotate(8deg)', 30, 72), 'spears', '12'],
    ['JawGape3', holdAt('rotate(1deg)', 'rotate(-11deg)', 32, 72), 'jaw', '3'],
  ]],
  // it braces behind its tusks
  ['block', 660, 'ease-out', [
    ['Duck', holdAt('translateY(-1px)', 'translateY(3px) scale(.97)', 26, 60), 'head', '12'],
    ['Duck3', holdAt('rotate(1deg)', 'translateY(1px) rotate(4deg)', 26, 60), 'head', '3'],
    ['PinBack', holdAt('scale(1.02)', 'scale(.86, .94)', 24, 60), 'ears', ''],
    ['Squint', holdAt('scale(1.05, .8)', 'scale(1.08, .35)', 20, 60), 'eye', ''],
    ['Plant', holdAt('scale(1.02, .98)', 'scale(1.07, .94)', 20, 60), 'legs', '12'],
    ['Guard3', holdAt('rotate(-2deg)', 'rotate(8deg)', 24, 62), 'legs', '3'],
    ['Brace', holdAt('rotate(-1deg)', 'rotate(3deg) scale(1.03)', 24, 62), 'collar cloth', ''],
  ]],
  ['shield', 660, 'ease-out', [
    ['Turn', jolt('rotate(5deg)', 'rotate(-2deg)'), 'head', '12'],
    ['Turn3', jolt('rotate(5deg)', 'rotate(1deg)'), 'head', '3'],
    ['Recoil', jolt('rotate(-9deg)', 'rotate(4deg)'), 'trunk', '12'],
    ['Recoil3', jolt('rotate(9deg)', 'rotate(2deg)'), 'trunk', '3'],
    ['HalfShut', holdAt('scale(1.05, .8)', 'scale(1.05, .5)', 16, 56), 'eye', ''],
  ]],
  ['wind', 920, 'ease-in-out', [
    ['Droop', holdAt('rotate(-1deg)', 'translateY(2px) rotate(2deg)', 34, 72), 'head', '12'],
    ['Droop3', holdAt('translateY(-.5px)', 'translateY(2.5px) rotate(1deg)', 34, 72), 'head', '3'],
    ['EarSag', holdAt('scale(1.02)', 'scale(.92, .95)', 34, 72), 'ears', ''],
    ['Hang', holdAt('rotate(-2deg)', 'rotate(6deg) scale(1, .95)', 34, 72), 'trunk', '12'],
    ['Hang3', holdAt('rotate(2deg)', 'translateY(2px) rotate(3deg) scale(1, .96)', 34, 72), 'trunk', '3'],
    ['Heavy', holdAt('scale(1.05, .8)', 'scale(1.05, .45)', 30, 76), 'eye', ''],
  ]],
]
const momentCss = MOMENTS.map(([mo, msN, ease, list]) => list.map(([name, frames, parts, phases]) =>
  `${kf(`lgbehemoth${name}`, frames)}\n${rule(mo, parts, `lgbehemoth${name} ${msN}ms ${ease} both`, phases)}`).join('\n')).join('\n')

// THE KNOCKOUT clock (behemoth.js koMs / koPeak): 2400 ms. Struck (0-6%), it shudders (6-34%), heaves up for one last
// stamp (34-46%) that misses, drops to its knees at the climax (54%), bounces once (60%), settles into HOLD (70%).
const KO_SHUDDER = {
  // phase 2's hood reaches the top of the art box: its head never lifts there
  head: { 12: ['rotate(-3deg)', 'rotate(2deg)', 'translateY(-3px) rotate(-4deg)'], 2: ['rotate(-3deg)', 'rotate(2deg)', 'translateY(1px) rotate(-4deg)'], 3: ['rotate(4deg)', 'rotate(-2deg)', 'rotate(6deg)'] },
  ears: { 0: ['scale(1.08, .94)', 'scale(.96, 1.02)', 'scale(1.12, .96)'] },
  eye: { 0: ['scale(1.3)', 'scale(1.2, .6)', 'scale(1.25)'] },
  tusks: { 0: ['translateY(1.5px)', 'translateY(-1px)', 'translateY(-2px)'] },
  trunk: { 12: ['rotate(8deg)', 'rotate(-6deg)', 'rotate(-10deg)'], 3: ['rotate(-5deg)', 'rotate(4deg)', 'rotate(5deg)'] },
  hood: { 0: ['scale(1.1, 1)', 'scale(.96, 1)', 'scale(1.2, 1)'] },
  jaw: { 0: ['rotate(-6deg)', 'rotate(1deg)', 'rotate(-9deg)'] },
  legs: { 12: ['scale(1.02, .98)', 'scale(.99, 1.01)', 'translateY(-4px) scale(.98, 1.04)'], 3: ['rotate(4deg)', 'rotate(-2deg)', 'rotate(14deg)'] },
  paw: { 0: ['rotate(-6deg)', 'rotate(3deg)', 'rotate(-18deg)'] },
  spears: { 0: ['rotate(6deg)', 'rotate(-4deg)', 'rotate(3deg)'] },
  spearA: { 0: ['rotate(-6deg)', 'rotate(4deg)', 'rotate(-3deg)'] },
  spearB: { 0: ['rotate(6deg)', 'rotate(-4deg)', 'rotate(3deg)'] },
  spearC: { 0: ['rotate(5deg)', 'rotate(-3deg)', 'rotate(2deg)'] },
  cloth: { 0: ['rotate(2deg)', 'rotate(-1.5deg)', 'rotate(1deg)'] },
  shed: { 0: ['translateY(-1px)', 'translateY(1px)', 'translateY(-1px)'] },
}
const shudderOf = (part, ph) => { const s = KO_SHUDDER[part] || {}; return s[ph] || s[ph === 3 ? 3 : 12] || s[0] || ['', '', ''] }
// the climax overshoot: the kneel lands a little past the held pose, then settles
const over = (t) => t.replace(/rotate\((-?[\d.]+)deg\)/, (_, d) => `rotate(${+(d * 1.3).toFixed(2)}deg)`).replace(/scale\(([\d.]+), ([\d.]+)\)/, (_, x, y) => `scale(${+(1 + (x - 1) * 1.3).toFixed(3)}, ${+(1 - (1 - y) * 1.3).toFixed(3)})`)
const koFrames = (part, ph) => {
  const [a, b, up] = shudderOf(part, ph)
  const end = HOLD[ph][part]
  // the spears rattle in the hide for the first beat, then are torn out at 16% (384 ms), as behemothSpears' falling
  // spears appear (its part starts at 300 ms and is fully shown by about 390 ms)
  if (SPEAR_PARTS.includes(part)) return [['0%'], ['5%', a], ['11%', b], ['15.5%', a], ['16%, 100%', end]]
  return [['0%'], ['5%', a], ['14%', b], ['24%', a], ['34%', b], ['46%', up], ['54%', over(end)], ['60%', end], ['66%', over(end)], ['72%, 100%', end]]
}
const koCss = [1, 2, 3].map((ph) => Object.keys(HOLD[ph]).map((part) => {
  const name = `lgbehemothKo${ph}${part}`
  return `${kf(name, koFrames(part, ph))}\n${rule('ko', part, `${name} 2400ms linear both`, String(ph))}`
}).join('\n')).join('\n')

// one ivory tusk (a curve rising from its root at the bottom left to a bronze-capped tip at the top right)
const Tusk = ({ flip }) => (
  <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible', transform: flip ? 'scaleX(-1)' : 'none' }}>
    <path d="M4 38C6 24 14 12 30 5l7-3-2 7C22 14 14 25 12 38Z" fill={IVORY} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M30 5l7-3-2 7-5 1Z" fill={BRONZE} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M8 34C10 24 16 16 27 9" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
// the great foot, seen from the front as it comes down: the lower leg in its own slate hide (fading out at the top, so it
// reads as the leg it belongs to), wrinkled at the ankle, flaring into a round pad with five ivory toenails
const Foot = () => (
  <svg viewBox="0 0 40 34" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M9 0h22c1 8 2 14 4 20 2 6 2 12-4 12H9c-6 0-6-6-4-12 2-6 3-12 4-20Z" fill={HIDE} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M11 2c-1 7-2 13-4 19" fill="none" stroke={HIDE_LIT} strokeWidth="2" strokeLinecap="round" />
    <path d="M9 13c7 2 15 2 22 0M7 19c8 2.5 18 2.5 26 0M8 24c7 1.6 17 1.6 24 0" fill="none" stroke={INK} strokeOpacity=".55" strokeWidth="1.1" strokeLinecap="round" />
    {[6, 12.4, 18.6, 24.8, 31].map((x) => <path key={x} d={`M${x - 3} 32c0-3.6 1.4-5.4 3.3-5.4s3.3 1.8 3.3 5.4Z`} fill={IVORY} stroke={INK} strokeWidth="1.1" />)}
  </svg>
)
// the ground splitting under the stamp: dark fissures running out sideways along the sand
const GroundCrack = () => (
  <svg viewBox="0 0 80 14" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M40 4l-6 3-5-2-6 4-7-1-5 3-8-1M40 4l7 2 4-3 7 4 6-2 6 3 7-1M34 7l-2 5M51 3l3-3M23 9l1 4M64 6l2 5" fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
)
// a broken spear (a wooden shaft, a grey iron head)
const Spear = () => (
  <svg viewBox="0 0 8 40" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M2.6 10h2.8v29H2.6Z" fill="#a8825a" stroke={INK} strokeWidth="1" />
    <path d="M5.4 12l5 2.4-1.6 2 1.8 2.6-5.2-1Z" fill={BRONZE_LIT} stroke={INK} strokeWidth=".8" strokeLinejoin="round" />
    <path d="M4 0l3.6 9-3.6 2.2-3.6-2.2Z" fill="#d8d2c4" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
  </svg>
)

export default {
  // where its tusks are, per phase (the css below: --bh-tx/--bh-ty, box %)
  behemothTusks: (p, ctx) => {
    const ms = Math.round(640 * ctx.speed)
    return (
      <div key="bht" data-bh-tusks="" style={{ position: 'absolute', inset: 0 }}>
        {[0, 1].map((i) => (
          <div key={i} style={{ position: 'absolute', left: `calc(var(--bh-tx, 64%) + ${i * 7}cqw)`, top: `calc(var(--bh-ty, 66%) + ${i * 5}cqw)`, width: '30cqw', height: '30cqw', marginLeft: '-6cqw', marginTop: '-24cqw', transformOrigin: '10% 95%',
            '--r0': `${-70 + i * 10}deg`, '--r1': `${18 + i * 8}deg`, filter: `drop-shadow(0 0 1.2cqw ${BRONZE_LIT})`, animation: `lgbehemothSweep ${ms}ms cubic-bezier(.2,.8,.3,1) ${180 + i * 70}ms both` }}>
            <Tusk />
          </div>
        ))}
      </div>
    )
  },
  // where its stamping foot is, per phase (--bh-fx/--bh-fy, box %): the foot comes down there, a sand wave runs out
  behemothStomp: (p, ctx) => {
    const ms = Math.round(880 * ctx.speed)
    return (
      <div key="bhs" data-bh-stomp="" style={{ position: 'absolute', inset: 0 }}>
        {/* LOW: the foot is lifted only a little (at most 12cqw) and lands on the ground line, so it never reaches the
            face; its top fades into the leg above it */}
        <div style={{ position: 'absolute', left: 'var(--bh-fx, 70%)', top: 'var(--bh-fy, 96%)', width: '30cqw', height: '25cqw', marginLeft: '-15cqw', marginTop: '-25cqw', transformOrigin: '50% 100%',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 28%)', maskImage: 'linear-gradient(to bottom, transparent 0, #000 28%)',
          filter: 'drop-shadow(0 .8cqw 0 #0008)', animation: `lgbehemothFoot ${ms}ms cubic-bezier(.55,0,.4,1) 60ms both` }}>
          <Foot />
        </div>
        <div style={{ position: 'absolute', left: 'var(--bh-fx, 70%)', top: 'var(--bh-fy, 96%)', width: '56cqw', height: '8cqw', marginLeft: '-28cqw', marginTop: '-5cqw',
          animation: `lgbehemothGroundCrack ${Math.round(760 * ctx.speed)}ms ease-out ${Math.round(ms * 0.44)}ms both` }}>
          <GroundCrack />
        </div>
        {[-1, 1].map((s) => (
          <div key={s} style={{ position: 'absolute', left: 'var(--bh-fx, 70%)', top: 'var(--bh-fy, 96%)', width: '34cqw', height: '9cqw', marginTop: '-7cqw', marginLeft: s < 0 ? '-34cqw' : 0, transformOrigin: s < 0 ? '100% 100%' : '0 100%',
            borderRadius: '50% 50% 0 0', background: `radial-gradient(ellipse at ${s < 0 ? '100%' : '0'} 100%, ${SAND}ee 0 30%, ${SAND}88 55%, ${SAND}00 72%)`, animation: `lgbehemothSandWave ${Math.round(620 * ctx.speed)}ms ease-out ${Math.round(ms * 0.42)}ms both` }} />
        ))}
      </div>
    )
  },
  // a block: a bronze war plate swings across its chest (phase 3: across its raised foreleg)
  behemothBrace: (p, ctx) => (
    <div key="bhb" data-bh-brace="" style={{ position: 'absolute', left: 'var(--bh-bx, 50%)', top: 'var(--bh-by, 62%)', width: '34cqw', aspectRatio: '1', transform: 'translate(-50%, -50%)' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, ${BRONZE_LIT} 0 18%, ${BRONZE} 46%, #6e4520 72%)`, border: `0.9cqw solid ${INK}`, boxShadow: `inset 0 0 0 1.6cqw #8a5a26, 0 0 2cqw ${BRONZE_LIT}`,
        animation: `lgbehemothPlate ${Math.round(640 * ctx.speed)}ms cubic-bezier(.3,.8,.3,1) both` }}>
        <div style={{ position: 'absolute', left: '42%', top: '42%', width: '16%', height: '16%', borderRadius: '50%', background: IVORY, border: `0.5cqw solid ${INK}` }} />
      </div>
    </div>
  ),
  // the knockout's build-up: the spears of old champions shake loose and fall from where they stand in its hide
  // THE MIDDLE BEAT (about 390 to 1250 ms): each spear is torn up and out of the hide, tumbles, and lands point first in
  // the sand around it (a puff where it lands), standing there as it drops to its knees among them; they fade at the end
  behemothSpears: (p, ctx) => (
    <div key="bhsp" data-bh-spears="" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 4 }, (_, i) => {
        const ms = Math.round(1500 * ctx.speed)
        const delay = Math.round(i * 80 * ctx.speed)
        return (
          <div key={`sp${i}`} style={{ position: 'absolute', left: `calc(var(--bh-sx, 78%) + ${(i - 1.5) * 6}cqw)`, top: `calc(var(--bh-sy, 52%) + ${(i % 2) * 5}cqw)`, width: '7cqw', height: '34cqw', marginLeft: '-3.5cqw', marginTop: '-17cqw',
            '--r0': `${30 + i * 10}deg`, '--rm': `${(i % 2 ? 1 : -1) * 120 + 40}deg`, '--r1': `${(i % 2 ? 1 : -1) * (160 + i * 4)}deg`, '--xm': `${(i - 1.5) * 5}cqw`, '--x1': `${(i - 1.5) * 11}cqw`,
            filter: 'drop-shadow(0 0 .8cqw #000a)', animation: `lgbehemothSpearFall ${ms}ms cubic-bezier(.4,0,.7,1) ${delay}ms both` }}>
            <Spear />
            {/* at its point (the top of the spear, which lands downward) */}
            <div style={{ position: 'absolute', left: '50%', top: '-3cqw', width: '14cqw', height: '6cqw', marginLeft: '-7cqw', borderRadius: '50%', background: `radial-gradient(ellipse, ${SAND}ee 0 35%, ${SAND}00 70%)`,
              animation: `lgbehemothSpearPuff ${ms}ms ease-out ${delay}ms both` }} />
          </div>
        )
      })}
    </div>
  ),
  // the knockout's climax: two sand furrows spray out sideways from under its tusks as it drops to its knees
  behemothPlough: (p, ctx) => (
    <div key="bhp" data-bh-plough="" style={{ position: 'absolute', inset: 0 }}>
      {[-1, 1].map((s) => (
        <div key={s} style={{ position: 'absolute', left: `calc(var(--bh-px, 50%) + ${s * 6}cqw)`, top: 'var(--bh-py, 92%)', width: '30cqw', height: '14cqw', marginTop: '-12cqw', marginLeft: s < 0 ? '-30cqw' : 0, transformOrigin: s < 0 ? '100% 100%' : '0 100%',
          '--sx': s, animation: `lgbehemothFurrow ${Math.round(900 * ctx.speed)}ms cubic-bezier(.2,.8,.3,1) both` }}>
          <svg viewBox="0 0 60 28" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', overflow: 'visible', transform: s < 0 ? 'scaleX(-1)' : 'none' }}>
            <path d="M0 28C10 18 24 8 42 4c8-2 14 0 18 4-10 0-22 6-30 12-6 5-10 8-12 8Z" fill={SAND} stroke="#8a6a3a" strokeWidth="1" strokeLinejoin="round" />
            {[12, 24, 36, 48].map((x, i) => <circle key={x} cx={x} cy={14 - i * 3} r={1.6 + (i % 2)} fill={SAND} stroke="#8a6a3a" strokeWidth=".6" />)}
          </svg>
        </div>
      ))}
    </div>
  ),
}

// Every animation here ends well inside the knockout (2400 ms): the spears are gone by 300 + 240 + 1500 = 2040 ms and the
// furrows by 1250 + 900 = 2150 ms.
export const css = `
${pivots}
/* where its own parts are (box %), per phase, for the drawn effects: the tusks (strike), the stamping foot (heavy), the
   war plate (block), the spears in its hide and the tusks' furrows (knockout) */
${B} [data-bh-tusks] { --bh-tx: 66%; --bh-ty: 84% }
${B}${P(2)} [data-bh-tusks] { --bh-tx: 68%; --bh-ty: 64% }
${B}${P(3)} [data-bh-tusks] { --bh-tx: 18%; --bh-ty: 46% }
${B} [data-bh-stomp] { --bh-fx: 72%; --bh-fy: 101% }
${B}${P(2)} [data-bh-stomp] { --bh-fx: 72%; --bh-fy: 102% }
${B}${P(3)} [data-bh-stomp] { --bh-fx: 20%; --bh-fy: 99% }
${B} [data-bh-brace] { --bh-bx: 50%; --bh-by: 66% }
${B}${P(3)} [data-bh-brace] { --bh-bx: 22%; --bh-by: 66% }
${B} [data-bh-spears] { --bh-sx: 80%; --bh-sy: 54%; --bh-fall: 26cqw }
${B}${P(2)} [data-bh-spears] { --bh-sx: 84%; --bh-sy: 54%; --bh-fall: 26cqw }
${B}${P(3)} [data-bh-spears] { --bh-sx: 84%; --bh-sy: 38%; --bh-fall: 42cqw }
${B} [data-bh-plough] { --bh-px: 50%; --bh-py: 98% }
${B}${P(3)} [data-bh-plough] { --bh-px: 22%; --bh-py: 92% }
@keyframes lgbehemothSweep { 0% { transform: rotate(var(--r0)) scale(.6); opacity: 0 } 12% { opacity: 1 } 40% { transform: rotate(var(--r1)) scale(1.05) } 70% { opacity: 1 } 100% { transform: rotate(calc(var(--r1) + 8deg)) scale(1.08) translateX(3cqw); opacity: 0 } }
@keyframes lgbehemothFoot { 0% { transform: translateY(-9cqw) scale(.96); opacity: 0 } 10% { opacity: 1 } 40% { transform: translateY(-12cqw) scale(.98) } 50% { transform: translateY(0) scale(1.1, .86) } 58% { transform: scale(1, 1.03) } 66% { transform: none } 80% { transform: none; opacity: 1 } 100% { transform: none; opacity: 0 } }
@keyframes lgbehemothSandWave { 0% { transform: scale(.1, .3); opacity: 0 } 20% { opacity: 1 } 60% { transform: scale(1, 1); opacity: .9 } 100% { transform: scale(1.2, .6); opacity: 0 } }
@keyframes lgbehemothPlate { 0% { transform: translateX(-30cqw) rotate(-90deg) scale(.6); opacity: 0 } 14% { opacity: 1 } 40% { transform: translateX(0) rotate(8deg) scale(1.04) } 52% { transform: rotate(-4deg) scale(.97) } 64% { transform: rotate(0) scale(1); opacity: 1 } 100% { transform: translateX(10cqw) rotate(30deg) scale(.9); opacity: 0 } }
@keyframes lgbehemothSpearFall { 0% { transform: rotate(var(--r0)); opacity: 0; animation-timing-function: cubic-bezier(.2,.8,.4,1) } 6% { opacity: 1 } 24% { transform: translate(var(--xm), -10cqw) rotate(var(--rm)); animation-timing-function: cubic-bezier(.5,0,.9,.5) } 50% { transform: translate(var(--x1), var(--bh-fall, 26cqw)) rotate(var(--r1)) } 54% { transform: translate(var(--x1), calc(var(--bh-fall, 26cqw) - 1cqw)) rotate(calc(var(--r1) + 3deg)) } 58% { transform: translate(var(--x1), var(--bh-fall, 26cqw)) rotate(var(--r1)) } 86% { opacity: 1 } 100% { transform: translate(var(--x1), var(--bh-fall, 26cqw)) rotate(var(--r1)); opacity: 0 } }
@keyframes lgbehemothSpearPuff { 0%, 49% { transform: scale(.2); opacity: 0 } 52% { transform: scale(.6); opacity: 1 } 70% { transform: scale(1.5); opacity: .7 } 86%, 100% { transform: scale(1.8); opacity: 0 } }
@keyframes lgbehemothGroundCrack { 0% { transform: scaleX(.05); opacity: 0 } 12% { opacity: 1 } 40% { transform: scaleX(1) } 80% { opacity: 1 } 100% { transform: scaleX(1); opacity: 0 } }
@keyframes lgbehemothFurrow { 0% { transform: scale(.05, .2); opacity: 0 } 10% { opacity: 1 } 40% { transform: scale(1, 1.1) } 70% { transform: scale(1.1, .9); opacity: .9 } 100% { transform: scale(1.15, .7); opacity: 0 } }
/* THE DRAWING in every moment */
${momentCss}
/* ko: it shudders, heaves up for one last stamp that misses, and drops to its knees */
${koCss}
`
