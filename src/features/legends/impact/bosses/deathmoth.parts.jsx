// DEATHMOTH's own impact parts: drawers merged into impact/parts.jsx PARTS. Name each `deathmoth<Name>` (never clashes).
// A drawer is (params, ctx) => node, like the shared ones (ctx: color, accent, glyph, scale, speed); CSS keyframes it
// needs go in `css` (prefix them lgdeathmoth). Deterministic, container units, transforms and opacity only.
//   deathmothDust    a hit: puffs of moth dust (old-paper gold, glinting scales) beaten off both wings
//   deathmothLash    its strike: the proboscis uncoils out of its mouth and lashes at the camera, ink flying off the tip
//   deathmothGlare   its heavy blow: it shrieks (jagged sound off both sides of the head) and the hindwing eyes snap
//                    open huge and glare at you, gold beams out of the pupils
//   deathmothTome    a block: a great oxblood book slams shut in front of its chest
//   deathmothScales  the knockout's panic: its wings shed a falling storm of dust and scales
//   deathmothPages   the knockout's build-up: the pages it ate burst out of it and whirl away
//   deathmothPin     the knockout's climax: a black-headed specimen pin drives in at an angle through its thorax
//
// THE DRAWING ACTS EVERY MOMENT (raids/deathmoth.svg wrappers, each with its own view-box pivot in the file):
//   .lg-deathmoth-wingL / -wingR   each wing on its shoulder (37 48 / 83 48): + turns wingL's tip up and out
//   .lg-deathmoth-head             the hawkmoth head (60 36): only small tilts (check-joints)
//   .lg-deathmoth-proboscis        phase 1's drinking tube (pivot set here at its root, 60 35)
//   .lg-deathmoth-eyeL / -eyeR     phase 2's hindwing eyes        .lg-deathmoth-skull / -jaw   phase 3's real face
//   .lg-deathmoth-book             the book (60 82)    .lg-deathmoth-foreL / -foreR / -foreR1   the forelegs (44 50 / 76 50)
//   .lg-deathmoth-casing           the silk casing (60 80)        .lg-deathmoth-tufts   phase 3's falling silk tufts
// hit      the wings shudder, its head flinches
// crit     both wings jerk up hard, the casing buckles, the book jolts in its grip
// sharpen  the right wing recoils as if cut, the body shears
// strike   (as the proboscis lashes out) the forelegs reach for you, the wings flare back; phase 3's jaw snaps
// heavy    the shriek: the wings fling wide, the hindwing eyes swell, the head rears, phase 3's jaw gapes
// block    the book comes up in front of it, the forelegs hold it, the head ducks
// shield   it turns its head away and its wings shiver
// wind     the wings sag, the hindwing eyes half shut, the skull's light dims
// ko       the wings beat in a panic, the forelegs claw, the skull's light flickers; at the climax (the pin) the wings
//          slam flat and spread, the jaw shuts, the book drops, the eyes close, phase 3's tufts fall; fx/deathmoth.jsx
//          holds that fallen pose (data-down).
const sel = (moment, part) => `.lg-boss[data-motif="deathmoth"][data-moment="${moment}"] .lg-deathmoth-${part}`
// Written as longhands (name, duration, easing, delay): the part rules live in the global impact CSS.
const longhand = (a) => {
  const t = a.match(/cubic-bezier\([^)]*\)|\S+/g)
  const times = t.filter((x) => /^[\d.]+ms$/.test(x))
  const ease = t.find((x) => /^(cubic-bezier|ease|linear)/.test(x)) || 'ease'
  return `animation-name: ${t[0]}; animation-duration: ${times[0]}; animation-timing-function: ${ease}; animation-delay: ${times[1] || '0ms'}; animation-fill-mode: both`
}
const rule = (moment, parts, anim) => `${parts.split(' ').map((p) => sel(moment, p)).join(', ')} { ${longhand(anim)} }`
// The same move for the two wings, mirrored: frames [percent, degrees for wingL (wingR turns the other way), extra].
// The wings fill the frame edge to edge, so a beat is half a turn and half a FOLD (the wing foreshortens toward its root
// as it swings): no tip leaves the art box (check-moment-clip). wingT is the one formula, shared with the hold.
export const wingT = (d) => (d ? `rotate(${+(d * 0.5).toFixed(2)}deg) scale(${+(1 - Math.abs(d) * 0.012).toFixed(3)})` : '')
const wings = (name, frames) => ['L', 'R'].map((s) => `@keyframes ${name}${s} { ${frames.map(([p, d, extra = '']) => `${p} { transform: ${wingT(s === 'L' ? d : -d)}${extra ? ` ${extra}` : ''}${!d && !extra ? 'none' : ''} }`).join(' ')} }`).join('\n')

// THE KNOCKOUT clock (deathmoth.js koMs / koPeak): 2500 ms, the pin lands at 56% (1400 ms). The last frame of every
// part here is the fallen pose fx/deathmoth.jsx holds.
export const css = `
${wings('lgdeathmothShudder', [['0%', 0], ['12%', -5], ['30%', 3], ['52%', -1.5], ['100%', 0]])}
@keyframes lgdeathmothFlinch { 0% { transform: none } 14% { transform: rotate(-5deg) } 40% { transform: rotate(2deg) } 100% { transform: none } }
${wings('lgdeathmothJerk', [['0%', 0], ['10%', 13], ['26%', -6], ['46%', 3], ['70%', -1], ['100%', 0]])}
@keyframes lgdeathmothBuckle { 0% { transform: none } 10% { transform: scale(1.06, .9) } 28% { transform: scale(.97, 1.04) } 50% { transform: scale(1.01, .99) } 100% { transform: none } }
@keyframes lgdeathmothJolt { 0% { transform: none } 10% { transform: rotate(-12deg) translateY(2px) } 30% { transform: rotate(5deg) } 55% { transform: rotate(-2deg) } 100% { transform: none } }
@keyframes lgdeathmothSnapHead { 0% { transform: none } 10% { transform: rotate(4deg) } 30% { transform: rotate(-2deg) } 100% { transform: none } }
@keyframes lgdeathmothCutR { 0% { transform: none } 10% { transform: rotate(-6deg) scale(.85) } 36% { transform: rotate(-3.5deg) scale(.9) } 70% { transform: rotate(-1deg) scale(.97) } 100% { transform: none } }
@keyframes lgdeathmothShear { 0% { transform: none } 10% { transform: skewX(-6deg) } 34% { transform: skewX(3deg) } 100% { transform: none } }
${wings('lgdeathmothFlare', [['0%', 0], ['24%', -6], ['44%', 9], ['70%', 2], ['100%', 0]])}
@keyframes lgdeathmothReachL { 0% { transform: none } 24% { transform: rotate(8deg) } 44% { transform: rotate(-22deg) } 70% { transform: rotate(-6deg) } 100% { transform: none } }
@keyframes lgdeathmothReachR { 0% { transform: none } 24% { transform: rotate(-8deg) } 44% { transform: rotate(22deg) } 70% { transform: rotate(6deg) } 100% { transform: none } }
@keyframes lgdeathmothWhip { 0% { transform: none } 22% { transform: rotate(8deg) scale(1, .92) } 42% { transform: rotate(-14deg) scale(1, 1.08) } 66% { transform: rotate(3deg) } 100% { transform: none } }
@keyframes lgdeathmothSnap { 0% { transform: none } 24% { transform: translateY(4px) } 42% { transform: translateY(-1.5px) } 54% { transform: translateY(3px) } 70% { transform: translateY(-1px) } 100% { transform: none } }
${wings('lgdeathmothFling', [['0%', 0], ['18%', -5], ['36%', 15], ['44%', 13], ['52%', 15], ['60%', 13], ['78%', 4], ['100%', 0]])}
@keyframes lgdeathmothSwell { 0% { transform: none } 18% { transform: scale(.85) } 36% { transform: scale(1.35) } 46% { transform: scale(1.28) } 58% { transform: scale(1.34) } 80% { transform: scale(1.06) } 100% { transform: none } }
@keyframes lgdeathmothRear { 0% { transform: none } 18% { transform: rotate(3deg) } 36% { transform: rotate(-5.5deg) } 58% { transform: rotate(-4deg) } 100% { transform: none } }
@keyframes lgdeathmothGape { 0% { transform: none } 18% { transform: translateY(-1px) } 36% { transform: translateY(6px) } 62% { transform: translateY(5px) } 100% { transform: none } }
@keyframes lgdeathmothRaise { 0% { transform: none } 22% { transform: translateY(-9px) scale(1.12) } 62% { transform: translateY(-8px) scale(1.1) } 100% { transform: none } }
@keyframes lgdeathmothHoldL { 0% { transform: none } 22% { transform: rotate(-12deg) } 62% { transform: rotate(-10deg) } 100% { transform: none } }
@keyframes lgdeathmothHoldR { 0% { transform: none } 22% { transform: rotate(12deg) } 62% { transform: rotate(10deg) } 100% { transform: none } }
@keyframes lgdeathmothDuck { 0% { transform: none } 22% { transform: rotate(6deg) } 62% { transform: rotate(5deg) } 100% { transform: none } }
${wings('lgdeathmothCower', [['0%', 0], ['22%', -6], ['62%', -5], ['100%', 0]])}
@keyframes lgdeathmothTurn { 0% { transform: none } 24% { transform: rotate(-5.5deg) } 60% { transform: rotate(-4deg) } 100% { transform: none } }
${wings('lgdeathmothShiver', [['0%', 0], ['14%', 3], ['24%', -2], ['34%', 3], ['44%', -2], ['56%', 1], ['100%', 0]])}
${wings('lgdeathmothSag', [['0%', 0], ['40%', -6], ['70%', -5], ['100%', 0]])}
@keyframes lgdeathmothDoze { 0%, 100% { transform: none } 40%, 70% { transform: scaleY(.3) } }
@keyframes lgdeathmothDim { 0%, 100% { filter: none } 40%, 70% { filter: brightness(.6) } }
/* THE KNOCKOUT (2500 ms, the pin lands at 56% = 1400 ms) */
${wings('lgdeathmothKoBeat', [['0%', 0], ['4%, 12%', -4], ['17%', 9], ['21%', -4], ['25%', 10], ['29%', -4], ['33%', 11], ['37%', -3], ['41%', 11], ['45%', -2], ['49%', 6], ['53%', -9], ['56%', 12, 'scale(1.03)'], ['59%', 1], ['63%', 6], ['72%', 4], ['100%', 4]])}
@keyframes lgdeathmothKoClawL { 0% { transform: none } 4%, 12% { transform: rotate(-8deg) } 22% { transform: rotate(10deg) } 32% { transform: rotate(-6deg) } 42% { transform: rotate(12deg) } 54% { transform: rotate(4deg) } 60% { transform: rotate(16deg) } 72% { transform: rotate(13deg) } 100% { transform: rotate(14deg) } }
@keyframes lgdeathmothKoClawR { 0% { transform: none } 4%, 12% { transform: rotate(8deg) } 22% { transform: rotate(-10deg) } 32% { transform: rotate(6deg) } 42% { transform: rotate(-12deg) } 54% { transform: rotate(-4deg) } 60% { transform: rotate(-11deg) } 72% { transform: rotate(-8deg) } 100% { transform: rotate(-9deg) } }
@keyframes lgdeathmothKoHead { 0% { transform: none } 4%, 12% { transform: rotate(5deg) } 20% { transform: rotate(-3deg) } 28% { transform: rotate(4deg) } 36% { transform: rotate(-4deg) } 44% { transform: rotate(4deg) } 52% { transform: rotate(-2deg) } 58% { transform: rotate(2deg) } 70%, 100% { transform: none } }
@keyframes lgdeathmothKoSkull { 0% { transform: none; filter: none } 4%, 12% { transform: rotate(4deg); filter: brightness(1.5) } 24% { filter: brightness(.7) } 30% { filter: brightness(1.4) } 38% { filter: brightness(.6) } 44% { filter: brightness(1.3) } 50% { transform: rotate(2deg); filter: brightness(.55) } 56% { transform: rotate(-6deg); filter: brightness(1.6) } 62% { transform: rotate(-9deg); filter: brightness(.7) } 74%, 100% { transform: rotate(-8deg); filter: brightness(.72) } }
@keyframes lgdeathmothKoJaw { 0% { transform: none } 4%, 12% { transform: translateY(5px) } 30% { transform: translateY(3px) } 44% { transform: translateY(6px) } 54% { transform: translateY(5px) } 60% { transform: translateY(-11px) } 64% { transform: translateY(-8.5px) } 68%, 100% { transform: translateY(-10px) } }
@keyframes lgdeathmothKoBook { 0% { transform: none } 4%, 12% { transform: rotate(-6deg) } 30% { transform: rotate(4deg) } 46% { transform: rotate(-3deg) } 56% { transform: none } 66% { transform: translateY(7px) rotate(9deg) } 74% { transform: translateY(5px) rotate(7deg) } 100% { transform: translateY(6px) rotate(8deg) } }
@keyframes lgdeathmothKoEyes { 0% { transform: none } 4%, 12% { transform: scale(1.25) } 40% { transform: scale(1.1) } 54% { transform: scale(1.2) } 62% { transform: scaleY(.4) } 70%, 100% { transform: scaleY(.15) } }
@keyframes lgdeathmothKoTufts { 0%, 54% { transform: none; opacity: 1 } 70% { transform: translateY(7px); opacity: .7 } 100% { transform: translateY(6px); opacity: .5 } }
@keyframes lgdeathmothKoCasing { 0%, 54% { transform: none } 58% { transform: scale(1.05, .9) } 66% { transform: scale(.98, 1.02) } 76%, 100% { transform: none } }
@keyframes lgdeathmothKoProbe { 0% { transform: none } 4%, 12% { transform: rotate(-10deg) } 26% { transform: rotate(8deg) } 40% { transform: rotate(-8deg) } 54% { transform: rotate(6deg) } 64%, 100% { transform: none } }
/* the parts drawn over the box */
@keyframes lgdeathmothDrift { 0% { transform: translate(var(--x0), var(--y0)) rotate(0deg) scale(var(--s0)); opacity: 0 } 14% { opacity: 1 } 100% { transform: translate(var(--x1), var(--y1)) rotate(var(--r)) scale(var(--s1)); opacity: 0 } }
@keyframes lgdeathmothFlutter { 0% { transform: translate(var(--x0), var(--y0)) rotate(0deg) scale(.6); opacity: 0 } 10% { opacity: 1 } 30% { transform: translate(calc(var(--x0) + var(--sw)), calc(var(--y0) + (var(--y1) - var(--y0)) * .3)) rotate(var(--r)) scale(1) } 55% { transform: translate(calc(var(--x0) - var(--sw)), calc(var(--y0) + (var(--y1) - var(--y0)) * .58)) rotate(calc(var(--r) * -1)) scale(1) } 80% { transform: translate(calc(var(--x0) + var(--sw)), calc(var(--y0) + (var(--y1) - var(--y0)) * .82)) rotate(var(--r)) scale(.95); opacity: 1 } 100% { transform: translate(var(--x1), var(--y1)) rotate(0deg) scale(.9); opacity: 0 } }
@keyframes lgdeathmothUncoil { 0% { stroke-dashoffset: 1; opacity: 1 } 42% { stroke-dashoffset: 0; opacity: 1 } 64% { stroke-dashoffset: 0; opacity: 1 } 100% { stroke-dashoffset: .96; opacity: 0 } }
@keyframes lgdeathmothBarb { 0%, 36% { opacity: 0 } 42%, 64% { opacity: 1 } 100% { opacity: 0 } }
@keyframes lgdeathmothLashBox { 0% { transform: scale(var(--dm-ls, 1)) } 42% { transform: scale(calc(var(--dm-ls, 1) * 1.08)) } 100% { transform: scale(var(--dm-ls, 1)) } }
@keyframes lgdeathmothFling { 0% { transform: translate(-50%, -50%) translate(var(--x0), var(--y0)) scale(.3); opacity: 0 } 40% { transform: translate(-50%, -50%) translate(var(--x0), var(--y0)) scale(.3); opacity: 0 } 48% { opacity: 1 } 100% { transform: translate(-50%, -50%) translate(var(--x1), var(--y1)) scale(1.5); opacity: 0 } }
@keyframes lgdeathmothEyeOpen { 0% { transform: scale(.6, 0); opacity: 0 } 16% { transform: scale(1.1, .08); opacity: 1 } 30% { transform: scale(1.2, 1.25) } 40% { transform: scale(1, .95) } 80% { transform: scale(1.04, 1); opacity: 1 } 100% { transform: scale(1.1, .1); opacity: 0 } }
@keyframes lgdeathmothSlit { 0%, 30% { transform: scaleX(1.8) } 44%, 100% { transform: scaleX(.45) } }
@keyframes lgdeathmothBeam { 0%, 30% { transform: rotate(var(--r)) scaleY(0); opacity: 0 } 40% { transform: rotate(var(--r)) scaleY(1); opacity: .95 } 80% { transform: rotate(var(--r)) scaleY(1.15); opacity: .7 } 100% { transform: rotate(var(--r)) scaleY(1.3); opacity: 0 } }
@keyframes lgdeathmothShriek { 0% { transform: translate(0, 0) scale(.4); opacity: 0 } 15% { opacity: 1 } 100% { transform: translate(var(--x1), 0) scale(1.3); opacity: 0 } }
@keyframes lgdeathmothCoverShut { 0% { transform: rotateY(-160deg); opacity: 0 } 10% { opacity: 1 } 40% { transform: rotateY(0deg) } 46% { transform: rotateY(-10deg) } 54% { transform: rotateY(0deg) } 86% { transform: rotateY(0deg); opacity: 1 } 100% { transform: rotateY(0deg); opacity: 0 } }
@keyframes lgdeathmothTomeBox { 0% { transform: scale(.7); opacity: 0 } 10% { opacity: 1 } 40% { transform: scale(1) } 46% { transform: scale(1.1) } 60% { transform: scale(1) } 86% { opacity: 1 } 100% { transform: scale(1.04); opacity: 0 } }
@keyframes lgdeathmothSpine { 0%, 38% { transform: scaleY(0); opacity: 0 } 42% { transform: scaleY(1.2); opacity: 1 } 70% { transform: scaleY(1); opacity: 0 } 100% { opacity: 0 } }
@keyframes lgdeathmothWhirl { 0% { transform: translate(-50%, -50%) translate(0, 0) rotate(0deg) rotateX(0deg) scale(.3); opacity: 0 } 10% { opacity: 1 } 70% { opacity: 1 } 100% { transform: translate(-50%, -50%) translate(var(--x1), var(--y1)) rotate(var(--r)) rotateX(var(--rx)) scale(1.15); opacity: 0 } }
@keyframes lgdeathmothDrive { 0% { transform: rotate(var(--a)) translateY(-46cqw); opacity: 0 } 3% { opacity: 1 } 9% { transform: rotate(var(--a)) translateY(1.5cqw) } 13% { transform: rotate(calc(var(--a) + 2deg)) translateY(0) } 18% { transform: rotate(calc(var(--a) - 1.5deg)) translateY(0) } 24% { transform: rotate(calc(var(--a) + .8deg)) translateY(0) } 30% { transform: rotate(var(--a)) translateY(0); opacity: 1 } 90% { transform: rotate(var(--a)) translateY(0); opacity: 1 } 100% { transform: rotate(var(--a)) translateY(0); opacity: 0 } }
@keyframes lgdeathmothPuncture { 0%, 8% { transform: translate(-50%, -50%) scale(0); opacity: 0 } 10% { transform: translate(-50%, -50%) scale(1.3); opacity: 1 } 30% { transform: translate(-50%, -50%) scale(1); opacity: .9 } 100% { transform: translate(-50%, -50%) scale(.9); opacity: 0 } }
${rule('hit', 'wingL', 'lgdeathmothShudderL 520ms ease-out both')}
${rule('hit', 'wingR', 'lgdeathmothShudderR 520ms ease-out both')}
${rule('hit', 'head', 'lgdeathmothFlinch 500ms ease-out both')}
${rule('crit', 'wingL', 'lgdeathmothJerkL 720ms cubic-bezier(.2,.9,.3,1) both')}
${rule('crit', 'wingR', 'lgdeathmothJerkR 720ms cubic-bezier(.2,.9,.3,1) both')}
${rule('crit', 'casing', 'lgdeathmothBuckle 680ms ease-out both')}
${rule('crit', 'book', 'lgdeathmothJolt 700ms ease-out both')}
${rule('crit', 'head skull', 'lgdeathmothSnapHead 640ms ease-out both')}
${rule('sharpen', 'wingR', 'lgdeathmothCutR 700ms cubic-bezier(.15,.9,.3,1) both')}
${rule('sharpen', 'casing', 'lgdeathmothShear 600ms ease-out both')}
${rule('sharpen', 'head', 'lgdeathmothFlinch 560ms ease-out both')}
${rule('hurt', 'wingL', 'lgdeathmothFlareL 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'wingR', 'lgdeathmothFlareR 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'foreL', 'lgdeathmothReachL 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'foreR foreR1', 'lgdeathmothReachR 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'proboscis', 'lgdeathmothWhip 760ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurt', 'jaw', 'lgdeathmothSnap 760ms ease-out both')}
${rule('hurtBig', 'wingL', 'lgdeathmothFlingL 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'wingR', 'lgdeathmothFlingR 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'eyeL eyeR', 'lgdeathmothSwell 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'head', 'lgdeathmothRear 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('hurtBig', 'jaw', 'lgdeathmothGape 920ms cubic-bezier(.3,.7,.3,1) both')}
${rule('block', 'book', 'lgdeathmothRaise 640ms cubic-bezier(.2,.9,.3,1) both')}
${rule('block', 'foreL', 'lgdeathmothHoldL 640ms cubic-bezier(.2,.9,.3,1) both')}
${rule('block', 'foreR foreR1', 'lgdeathmothHoldR 640ms cubic-bezier(.2,.9,.3,1) both')}
${rule('block', 'head', 'lgdeathmothDuck 640ms ease-out both')}
${rule('block', 'wingL', 'lgdeathmothCowerL 640ms ease-out both')}
${rule('block', 'wingR', 'lgdeathmothCowerR 640ms ease-out both')}
${rule('shield', 'head skull', 'lgdeathmothTurn 680ms ease-out both')}
${rule('shield', 'wingL', 'lgdeathmothShiverL 680ms ease-out both')}
${rule('shield', 'wingR', 'lgdeathmothShiverR 680ms ease-out both')}
${rule('wind', 'wingL', 'lgdeathmothSagL 1000ms ease-in-out both')}
${rule('wind', 'wingR', 'lgdeathmothSagR 1000ms ease-in-out both')}
${rule('wind', 'eyeL eyeR', 'lgdeathmothDoze 1000ms ease-in-out both')}
${rule('wind', 'skull', 'lgdeathmothDim 1000ms ease-in-out both')}
${rule('ko', 'wingL', 'lgdeathmothKoBeatL 2500ms linear both')}
${rule('ko', 'wingR', 'lgdeathmothKoBeatR 2500ms linear both')}
${rule('ko', 'foreL', 'lgdeathmothKoClawL 2500ms linear both')}
${rule('ko', 'foreR foreR1', 'lgdeathmothKoClawR 2500ms linear both')}
${rule('ko', 'head', 'lgdeathmothKoHead 2500ms linear both')}
${rule('ko', 'proboscis', 'lgdeathmothKoProbe 2500ms linear both')}
${rule('ko', 'skull', 'lgdeathmothKoSkull 2500ms linear both')}
${rule('ko', 'jaw', 'lgdeathmothKoJaw 2500ms linear both')}
${rule('ko', 'book', 'lgdeathmothKoBook 2500ms linear both')}
${rule('ko', 'eyeL eyeR', 'lgdeathmothKoEyes 2500ms linear both')}
${rule('ko', 'tufts', 'lgdeathmothKoTufts 2500ms linear both')}
${rule('ko', 'casing', 'lgdeathmothKoCasing 2500ms linear both')}
.lg-boss[data-motif="deathmoth"] .lg-deathmoth-proboscis { transform-box: view-box; transform-origin: 60px 35px }
/* the head tilts on its neck (the chin seam over the collar), never around its middle: a turn there swung the chin off
   the body (check-joints) */
.lg-boss[data-motif="deathmoth"] .lg-deathmoth-head { transform-origin: 60px 44px !important }
/* phase 3: the head wrapper holds a part far right of its pivot (a turn swung it out of the frame); the skull acts there */
.lg-boss[data-motif="deathmoth"][data-phase="3"] .lg-deathmoth-head { animation: none !important; transform: none !important }
.lg-boss[data-motif="deathmoth"] .lg-deathmoth-tufts { transform-box: view-box; transform-origin: 60px 86px }
/* where its proboscis leaves its mouth (box %), and how long it is, per phase: phase 3 lashes from the skull's jaw */
.lg-boss[data-motif="deathmoth"] [data-dm-lash] { --dm-mx: 50%; --dm-my: 28%; --dm-ls: 1 }
.lg-boss[data-motif="deathmoth"][data-phase="2"] [data-dm-lash] { --dm-my: 36%; --dm-ls: .95 }
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-dm-lash] { --dm-my: 80%; --dm-ls: .55 }
/* where the glaring eyes open. Phase 1: ON the folded wings' lower edges (the markings flash under the wing edge).
   Phase 2: over the hindwings' own drawn eyes, smaller and out past the book. Phase 3: the hindwing eyes are shut and
   tucked, so no wing eyes: the SKULL glares, the beams leaving its right socket (never a disc on its cheeks). */
.lg-boss[data-motif="deathmoth"] [data-dm-glare] { --dm-gx: 30%; --dm-gy: 82%; --dm-gw: 26 }
.lg-boss[data-motif="deathmoth"][data-phase="2"] [data-dm-glare] { --dm-gx: 33%; --dm-gy: 64%; --dm-gw: 28 }
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-dm-glare] { --dm-bx: 12%; --dm-by: 59% }
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-dm-glare]:not([data-dm-beam]) { display: none }
/* where the book snaps shut: before its chest; phase 3 low at its right, clear of the skull's face */
.lg-boss[data-motif="deathmoth"] [data-dm-tome] { --dm-tx: 50%; --dm-ty: 66%; --dm-tk: 1 }
.lg-boss[data-motif="deathmoth"][data-phase="2"] [data-dm-tome] { --dm-ty: 70% }
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-dm-tome] { --dm-tx: 80%; --dm-ty: 80%; --dm-tk: .75 }
/* where the pin enters (the thorax; phase 3: the skull's crown) */
.lg-boss[data-motif="deathmoth"] [data-dm-pin] { --dm-px: 52%; --dm-py: 60% }
/* Second wind's heart (the stock part, the first of its wind parts): phase 3's skull jaw sits where the heart would
   stop, so there it rises from lower and stops BELOW the jaw */
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-strike-fx="wind"] [data-strike-clip] > div:first-child > div { --y0: 60 !important; --y1: 41 !important }
.lg-boss[data-motif="deathmoth"][data-phase="3"] [data-dm-pin] { --dm-py: 58% }
`

const INK = '#1d2230'
const PAPER = '#f6e6c4'
const BLOOD = '#5b1430'
const OX = '#9b2a3e'
const GOLD = '#f2c879'
const VIOLET = '#9a5bff'
const rnd = (i, salt = 1) => { const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return x - Math.floor(x) }

// a soft cloud of moth dust with a few glinting scales in it
const Puff = ({ c, i }) => (
  <div style={{ position: 'relative', width: '100%', height: '100%' }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle at 45% 45%, ${c}e6 0 18%, ${c}a0 40%, ${c}40 58%, ${c}00 72%)`, filter: 'blur(.35cqw)' }} />
    {[0, 1, 2].map((k) => <div key={k} style={{ position: 'absolute', left: `${22 + rnd(i * 3 + k, 61) * 56}%`, top: `${22 + rnd(i * 3 + k, 63) * 56}%`, width: '18%', height: '27%', background: k % 2 ? '#fff6dd' : '#8a5a2e', clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)', transform: `rotate(${Math.round(rnd(i + k, 65) * 180)}deg)` }} />)}
  </div>
)
// an ink splat: an oxblood-black blot with satellite drops and a wet highlight
const Splat = ({ i }) => (
  <svg viewBox="-12 -12 24 24" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible', transform: `rotate(${Math.round(rnd(i, 131) * 360)}deg)` }}>
    <path d="M0 -6.5C2.4 -7 3 -4 5.4 -4.6C7.6 -5 8 -2 6.2 -.6C8 1 7.6 4.2 5 4.4C4 6.8 .8 7.4 -.6 5.6C-2.6 7.6 -6 6.4 -5.4 3.8C-8 2.8 -7.6 -.6 -5.6 -1.4C-6.6 -4 -4 -6.4 -2 -5.2C-1.4 -6.2 -.8 -6.4 0 -6.5Z" fill="#2a0f1c" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
    <circle cx="8.6" cy="-7" r="1.5" fill="#2a0f1c" /><circle cx="-8.8" cy="6.4" r="1.1" fill="#2a0f1c" /><circle cx="3" cy="9.4" r=".9" fill="#2a0f1c" />
    <path d="M-2.4 -3C-1 -4 1 -3.8 1.6 -2.6" fill="none" stroke="#b0577a" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
)
// a torn page: dog-eared, script lines, a ragged eaten edge
const Page = ({ tint = PAPER }) => (
  <svg viewBox="0 0 20 26" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M1.5 1h13l4 4v17.4l-1.6 1.8-1.5-1.4-1.7 1.8-1.5-1.5-1.7 1.8-1.5-1.5-1.7 1.8-1.5-1.5-1.7 1.8L1.5 23.4Z" fill={tint} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
    <path d="M14.5 1v4h4" fill="#d9c49a" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
    <path d="M4 8.4c2-.6 4 .4 6 0s3-.6 5 0M4 11.8c2-.5 3.6.5 5.6 0s3.8-.6 5.6 0M4 15.2c2-.6 4 .4 6 0M4 18.6c1.6-.4 3.4.4 5.4 0" fill="none" stroke={BLOOD} strokeWidth=".8" strokeLinecap="round" />
  </svg>
)
// one of its hindwing eyes: oxblood ring, gold rim, a violet iris and a slit pupil
// one of ITS wing scales: a brown-grey paddle with a toothed tip and ridges, the colours of its forewings
const SCALE_TONES = [['#8a7560', '#5e5146'], ['#a8957e', '#6e604f'], ['#6e665e', '#423c37'], ['#c2ad8c', '#806d55']]
const WingScale = ({ i }) => {
  const [hi, lo] = SCALE_TONES[i % SCALE_TONES.length]
  return (
    <svg viewBox="0 0 10 15" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <path d="M4 14.4C3.4 12 1 9.6 1 5.6L1.6 1.4 3 2.6 4.2 1 5.4 2.6 6.8 1 8.2 2.6 9 1.4 9 5.6C9 9.6 6.6 12 6 14.4Z" fill={hi} stroke={INK} strokeWidth=".8" strokeLinejoin="round" />
      <path d="M3.4 3.6 4.4 11.4M5 3.4 5 11.8M6.6 3.6 5.6 11.4" fill="none" stroke={lo} strokeWidth=".6" strokeLinecap="round" />
    </svg>
  )
}
// a torn scrap of a hindwing eye: oxblood with a piece of the gold ring and the violet iris
const EyeFleck = ({ i }) => (
  <svg viewBox="-6 -6 12 12" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible', transform: `rotate(${Math.round(rnd(i, 109) * 360)}deg)` }}>
    <path d="M-5 -1.6-2.6-5 .4-3.6 3-5.4 5.2-2 3.8.6 5.4 3.4 1.6 5.2-1 3.6-4.6 4.8-3.6 1.4Z" fill={BLOOD} stroke={INK} strokeWidth=".8" strokeLinejoin="round" />
    <path d="M-3.4 2.2A3.6 3.6 0 0 1 2.6-2.6" fill="none" stroke="#e0b440" strokeWidth="1.3" />
    <circle cx="-.4" cy=".6" r="1.6" fill="#8e5bd6" stroke={INK} strokeWidth=".5" />
  </svg>
)
const WingEye = ({ ms, delay }) => (
  <svg viewBox="-20 -12 40 24" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M-19 0C-13 -13 13 -13 19 0C13 13 -13 13 -19 0Z" fill={BLOOD} stroke={INK} strokeWidth="1.4" />
    <path d="M-16 0C-11 -10 11 -10 16 0C11 10 -11 10 -16 0Z" fill="#fff3d6" stroke="#d8b240" strokeWidth="1.4" />
    <circle r="7.4" fill={VIOLET} stroke={INK} strokeWidth="1.2" />
    <circle r="4.6" fill="#c9a8ff" opacity=".55" />
    <g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: `lgdeathmothSlit ${ms}ms ease-out ${delay}ms both` }}>
      <ellipse rx="1.8" ry="6.4" fill="#0b0810" />
    </g>
    <circle cx="-2.6" cy="-3" r="1.4" fill="#ffffff" />
  </svg>
)

export default {
  // A hit: puffs of moth dust beaten off both wings, drifting out and down, scales glinting in them.
  deathmothDust: (p, ctx) => Array.from({ length: p.n || 10 }, (_, i) => {
    const side = i % 2 ? 1 : -1
    const x0 = side * (16 + rnd(i, 71) * 16)
    const y0 = (rnd(i, 73) - 0.45) * (p.big ? 40 : 30)
    const w = (p.big ? 19 : 15) * (0.7 + rnd(i, 75) * 0.6) * Math.sqrt(ctx.scale)
    const c = i % 3 === 2 ? '#fff1cf' : i % 3 ? GOLD : '#d9a25e'
    return (
      <div key={`dd${i}`} style={{ position: 'absolute', left: '50%', top: '50%', width: `${w}cqw`, height: `${w}cqw`, marginLeft: `${-w / 2}cqw`, marginTop: `${-w / 2}cqw`,
        '--x0': `${x0}cqw`, '--y0': `${y0}cqw`, '--x1': `${x0 + side * (10 + rnd(i, 77) * (p.big ? 22 : 14))}cqw`, '--y1': `${y0 + 4 + rnd(i, 79) * 14}cqw`, '--s0': 0.35, '--s1': p.big ? 1.9 : 1.5, '--r': `${side * 90}deg`,
        animation: `lgdeathmothDrift ${Math.round((p.big ? 820 : 660) * ctx.speed)}ms cubic-bezier(.12,.75,.3,1) ${Math.round(rnd(i, 81) * 90)}ms both` }}>
        <Puff c={c} i={i} />
      </div>
    )
  }),
  // Its strike: the proboscis uncoils out of its mouth (phase 3: out of the skull's jaw) and lashes at the camera, a
  // barbed sepia tube with an ink line inside, ink drops flung off its tip as it cracks.
  deathmothLash: (p, ctx) => {
    const ms = Math.round(780 * ctx.speed)
    // out of the mouth it coils once, then snaps straight out to the RIGHT, at the player's hearts, the gold barb at its
    // tip flicking ink; it stays inside the box (never down the card)
    const d = 'M0 0C3 5 -3 10 3 12C9 14 12 6 19 7C26 8 30 13 38 12C42 11.5 44 10 46 9'
    const stroke = (w, c, extra = {}) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength="1"
      style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: `lgdeathmothUncoil ${ms}ms cubic-bezier(.3,.8,.3,1) both`, ...extra }} />
    return (
      <div key="dl" data-dm-lash="" style={{ position: 'absolute', left: 'var(--dm-mx, 50%)', top: 'var(--dm-my, 28%)', width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: '-6cqw', top: '-6cqw', width: '58cqw', height: '26cqw', transformOrigin: '6cqw 6cqw', animation: `lgdeathmothLashBox ${ms}ms ease-out both`, filter: `drop-shadow(0 0 1cqw ${GOLD}99)` }}>
          <svg viewBox="-6 -6 58 26" width="100%" height="100%" aria-hidden="true" style={{ overflow: 'visible' }}>
            {stroke(5.4, INK)}
            {stroke(3.4, OX)}
            {stroke(0.9, GOLD)}
            <path d="M44 6.4L50.4 8.6 44.6 11.8Z" fill={GOLD} stroke={INK} strokeWidth=".9" strokeLinejoin="round" style={{ opacity: 0, animation: `lgdeathmothBarb ${ms}ms ease-out both` }} />
          </svg>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: 'absolute', left: '89%', top: '58%', width: `${(7 - i * 0.9).toFixed(1)}cqw`, height: `${(7 - i * 0.9).toFixed(1)}cqw`,
              '--x0': '0cqw', '--y0': '0cqw', '--x1': `${(4 + i * 2.5).toFixed(1)}cqw`, '--y1': `${(-6 + i * 4).toFixed(1)}cqw`, animation: `lgdeathmothFling ${ms}ms ease-out ${i * 18}ms both` }}>
              <Splat i={i} />
            </div>
          ))}
        </div>
      </div>
    )
  },
  // Its heavy blow: it SHRIEKS (jagged oxblood sound off both sides of its head, never over the face) and its two
  // hindwing eyes snap open huge on either side, the pupils narrowing to slits, a gold glare beaming out of each at you.
  deathmothGlare: (p, ctx) => {
    const ms = Math.round(980 * ctx.speed)
    return [
      ...[-1, 1].map((s) => (
        <div key={`ge${s}`} data-dm-glare="" style={{ position: 'absolute', left: `calc(50% + ${s} * var(--dm-gx, 30%))`, top: 'var(--dm-gy, 64%)', width: 'calc(var(--dm-gw, 40) * 1cqw)', height: 'calc(var(--dm-gw, 40) * .6cqw)', marginLeft: 'calc(var(--dm-gw, 40) * -.5cqw)', marginTop: 'calc(var(--dm-gw, 40) * -.3cqw)', filter: `drop-shadow(0 0 2cqw ${VIOLET}) drop-shadow(0 0 .6cqw ${GOLD})`,
          animation: `lgdeathmothEyeOpen ${ms}ms cubic-bezier(.2,.9,.3,1) ${s > 0 ? 60 : 0}ms both` }}>
          <WingEye ms={ms} delay={s > 0 ? 60 : 0} />
        </div>
      )),
      // the glare is AIMED AT THE PLAYER: three beams fan out of the eye on the hearts' side (the card's right), level
      // to up-and-right (0deg points down; -90deg points right), never across its own face or down at the floor
      ...[-100, -116, -132].map((r, k) => (
        <div key={`gb${k}`} data-dm-glare="" data-dm-beam="" style={{ position: 'absolute', left: 'calc(50% + var(--dm-bx, var(--dm-gx, 30%)))', top: 'var(--dm-by, var(--dm-gy, 64%))', width: '6cqw', height: `${k === 1 ? 66 : 54}cqw`, marginLeft: '-3cqw', filter: `drop-shadow(0 0 1.4cqw ${GOLD})`, transformOrigin: '50% 0', borderRadius: '2cqw',
          background: `linear-gradient(#fffbe8, ${GOLD}cc 40%, ${GOLD}00)`, '--r': `${r}deg`, animation: `lgdeathmothBeam ${ms}ms ease-out 60ms both` }} />
      )),
      ...[-1, 1].flatMap((s) => [0, 1, 2].map((k) => (
        <div key={`gs${s}${k}`} style={{ position: 'absolute', left: `${50 + s * 16}%`, top: `${24 + k * 7}%`, width: '14cqw', height: '9cqw', marginLeft: '-7cqw', marginTop: '-4.5cqw', '--x1': `${s * 22}cqw`,
          animation: `lgdeathmothShriek ${Math.round(640 * ctx.speed)}ms ease-out ${120 + k * 110}ms both` }}>
          <svg viewBox="0 0 28 18" width="100%" height="100%" aria-hidden="true" style={{ overflow: 'visible', transform: s < 0 ? 'scaleX(-1)' : 'none' }}>
            <path d="M2 9 L7 2 L11 15 L15 3 L19 14 L23 5 L26 9" fill="none" stroke={INK} strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M2 9 L7 2 L11 15 L15 3 L19 14 L23 5 L26 9" fill="none" stroke={k === 1 ? GOLD : '#ff5f7e'} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))),
    ]
  },
  // A block: a great oxblood book slams shut in front of its chest (the covers swing in and clap, a white line down the
  // spine), then it fades.
  deathmothTome: (p, ctx) => {
    const ms = Math.round(720 * ctx.speed)
    // ONE book seen a little from the side: the back cover and the cream page block (its edges striped), the rounded
    // spine down the left with gold bands, and the front cover swinging shut on its spine and SLAMMING (a gold flash
    // along the closing edge, a puff of paper dust)
    return (
      <div key="tm" data-dm-tome="" style={{ position: 'absolute', left: 'var(--dm-tx, 50%)', top: 'var(--dm-ty, 64%)', width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: '34cqw', height: '42cqw', transform: 'translate(-50%, -50%) scale(var(--dm-tk, 1))', filter: `drop-shadow(0 0 1.4cqw ${GOLD}77) drop-shadow(0 1cqw 0 #0009)` }}>
          <div style={{ position: 'absolute', inset: 0, perspective: '90cqw', animation: `lgdeathmothTomeBox ${ms}ms cubic-bezier(.3,.8,.3,1) both` }}>
            <svg viewBox="0 0 34 42" width="100%" height="100%" aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <path d="M5 2.4h26.4a1.4 1.4 0 0 1 1.4 1.4v34.6a1.4 1.4 0 0 1-1.4 1.4H5Z" fill="#3a0d1d" stroke={INK} strokeWidth="1.2" />
              <path d="M5.6 3.6h25v33.4h-25Z" fill="#f3e3c0" stroke={INK} strokeWidth=".8" />
              <path d="M30.6 6v28.6M29.4 6v28.6M28.2 6v28.6M7 36.4h23.6M7 35.2h23.6" fill="none" stroke="#c9b48a" strokeWidth=".45" />
            </svg>
            <div style={{ position: 'absolute', left: '15%', top: '3%', width: '76%', height: '92%', transformOrigin: '0 50%', backfaceVisibility: 'hidden', animation: `lgdeathmothCoverShut ${ms}ms cubic-bezier(.55,0,.3,1) both` }}>
              <svg viewBox="0 0 26 39" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block' }}>
                <path d="M0 0h24.6a1.4 1.4 0 0 1 1.4 1.4v36.2a1.4 1.4 0 0 1-1.4 1.4H0Z" fill={OX} stroke={INK} strokeWidth="1.2" />
                <path d="M3.4 3.2h19.4v32.6H3.4Z" fill="none" stroke={GOLD} strokeWidth=".8" />
                <path d="M21.4 0l4.6 4.6V1.4A1.4 1.4 0 0 0 24.6 0Z M21.4 39l4.6-4.6v3.2a1.4 1.4 0 0 1-1.4 1.4Z" fill={GOLD} stroke={INK} strokeWidth=".55" />
                <path d="M13.1 11.4c-3.4 0-5.4 2.6-5.4 5.6 0 2 1 3.4 2.2 4.2v2.4h6.4v-2.4c1.2-.8 2.2-2.2 2.2-4.2 0-3-2-5.6-5.4-5.6Z" fill={GOLD} stroke={INK} strokeWidth=".55" />
                <path d="M10.9 16.6a1.1 1.3 0 1 0 .01 0Z M15.3 16.6a1.1 1.3 0 1 0 .01 0Z" fill={INK} />
                <path d="M4.6 28.6c2.6-1.6 5.4-1.6 8.5 0s5.9 1.6 8.5 0" fill="none" stroke={GOLD} strokeWidth=".7" />
              </svg>
            </div>
            <svg viewBox="0 0 34 42" width="100%" height="100%" aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <path d="M2 2.6C3.6 1.8 5 1.8 6.4 2.4v37.4C5 40.4 3.6 40.4 2 39.6Z" fill="#6e1729" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M2.2 8.4h4M2.2 9.8h4M2.2 32.2h4M2.2 33.6h4" stroke={GOLD} strokeWidth=".8" />
            </svg>
            <div style={{ position: 'absolute', right: '6%', top: '4%', width: '1.4cqw', height: '90%', background: '#ffffff', borderRadius: '1cqw', boxShadow: `0 0 2cqw #fff, 0 0 4cqw ${GOLD}`, animation: `lgdeathmothSpine ${ms}ms ease-out both` }} />
          </div>
        </div>
      </div>
    )
  },
  // The knockout's panic: its beating wings shed a falling storm of dust and scales, swaying as they drift down.
  deathmothScales: (p, ctx) => Array.from({ length: p.n || 22 }, (_, i) => {
    const side = i % 2 ? 1 : -1
    const x0 = side * (12 + rnd(i, 91) * 26)
    const y0 = -16 + rnd(i, 93) * 26
    // its OWN wing: brown-grey paddle scales with toothed tips (most), and every fifth a torn fleck of a hindwing eye
    const fleck = i % 5 === 2
    const w = fleck ? 6.5 + rnd(i, 95) * 2 : 4 + rnd(i, 95) * 2.6
    return (
      <div key={`ds${i}`} style={{ position: 'absolute', left: '50%', top: '50%', width: `${w}cqw`, height: `${fleck ? w : w * 1.5}cqw`, marginLeft: `${-w / 2}cqw`, marginTop: `${-w / 2}cqw`,
        '--x0': `${x0}cqw`, '--y0': `${y0}cqw`, '--x1': `${x0 + side * rnd(i, 97) * 8}cqw`, '--y1': `${y0 + 30 + rnd(i, 99) * 20}cqw`, '--sw': `${(2 + rnd(i, 101) * 3).toFixed(1)}cqw`, '--r': `${fleck ? 160 : 70 + rnd(i, 107) * 50}deg`,
        animation: `lgdeathmothFlutter ${Math.round((1000 + rnd(i, 103) * 200) * ctx.speed)}ms ease-in ${Math.round(rnd(i, 105) * 360)}ms both` }}>
        {fleck ? <EyeFleck i={i} /> : <WingScale i={i} />}
      </div>
    )
  }),
  // The knockout's build-up: the pages it ate burst out of its chest and whirl away, tumbling in depth.
  deathmothPages: (p, ctx) => Array.from({ length: p.n || 8 }, (_, i) => {
    const a = Math.PI * (1.08 + (0.84 * i) / ((p.n || 8) - 1)) // a fan, up and out from the chest
    const r = 40 + rnd(i, 111) * 16
    return (
      <div key={`dp${i}`} style={{ position: 'absolute', left: '50%', top: '64%', width: '11cqw', height: '14cqw', perspective: '60cqw',
        '--x1': `${(Math.cos(a) * r).toFixed(1)}cqw`, '--y1': `${(Math.sin(a) * r * 0.85).toFixed(1)}cqw`, '--r': `${Math.round((rnd(i, 113) - 0.5) * 540)}deg`, '--rx': `${Math.round(180 + rnd(i, 115) * 360)}deg`,
        filter: 'drop-shadow(0 0 .8cqw #fff1cf)', animation: `lgdeathmothWhirl ${Math.round(900 * ctx.speed)}ms cubic-bezier(.15,.7,.3,1) ${i * 30}ms both` }}>
        <Page tint={i % 3 === 1 ? '#efd9a8' : PAPER} />
      </div>
    )
  }),
  // The knockout's climax: a black-headed specimen pin drives in at an angle (from up and to the right, off the face)
  // through its thorax and quivers there; a white puncture star where it went in. It holds until the cinematic ends.
  deathmothPin: (p, ctx) => {
    const ms = Math.round(1150 * ctx.speed)
    return (
      <div key="pin" data-dm-pin="" style={{ position: 'absolute', left: 'var(--dm-px, 52%)', top: 'var(--dm-py, 60%)', width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: '-1.6cqw', top: '-64cqw', width: '3.2cqw', height: '64cqw', transformOrigin: '50% 100%', '--a': '34deg', filter: `drop-shadow(0 0 1.2cqw ${GOLD}) drop-shadow(0.8cqw 0.8cqw 0 #0009)`, animation: `lgdeathmothDrive ${ms}ms cubic-bezier(.6,0,.9,.5) both` }}>
          <div style={{ position: 'absolute', left: '0.2cqw', top: '7cqw', width: '2.8cqw', bottom: 0, borderRadius: '0 0 50% 50% / 0 0 100% 100%', background: 'linear-gradient(90deg, #6d7487, #ffffff 40%, #c9d0dc 60%, #7d8598)', border: `0.4cqw solid ${INK}` }} />
          <div style={{ position: 'absolute', left: '-4.4cqw', top: 0, width: '12cqw', height: '12cqw', borderRadius: '50%', background: 'radial-gradient(circle at 34% 30%, #ffffff 0 7%, #8b8fa0 15%, #2a2a36 40%, #09090d)', border: `0.5cqw solid ${INK}` }} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, width: '14cqw', height: '14cqw', animation: `lgdeathmothPuncture ${ms}ms ease-out both` }}>
          <svg viewBox="-10 -10 20 20" width="100%" height="100%" aria-hidden="true" style={{ overflow: 'visible' }}>
            <path d="M0 -9L1.6 -1.6L9 0L1.6 1.6L0 9L-1.6 1.6L-9 0L-1.6 -1.6Z" fill="#ffffff" stroke={GOLD} strokeWidth=".8" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    )
  },
}
