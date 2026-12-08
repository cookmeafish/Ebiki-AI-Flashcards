# The Final Curtain (draft apex): art v1, artist's report (2026-12-08)

Drawn by hand from [concept v2](apex-finalcurtain-concept-v2.md), including its "Independent review of v2" changes.
Started from the blockout `.scratch/finalcurtain/blockout-v2.svg`. Nothing is committed.

## Files
- Drawing: `public/assets/legends/raids/finalcurtain.svg` (212 paths, 16 idle animations; kitsune 787 and 138).
- Draft registration: `src/features/legends/raidDrafts.js` (`RAID_DRAFTS = ['deathmoth', 'finalcurtain']`).
- Renders in `.scratch/finalcurtain/r1/`: `panel.png` (owner-view panel, 2x), `panel-grey.png`,
  `panel-grey-blur.png`, `zoom4x_p1..p3.png`, round backups `finalcurtain-a.svg`, silhouettes in `sil/` and `sil-body/`.

## The three moments
- **P1, PEEKS:** the left glove pinches the curtain shut round one slit where a narrowed amber eye watches you over a
  row of six gilt teeth, while the right glove beckons, its index finger curling, gilt claws through the fingertips.
- **P2, THROWS ITSELF OPEN:** both gloves fling the panels up to the top corners on a red velvet throat, gilt teeth
  hanging from the cornice and rising from the floor, the eye wild in the roof, a gold-edged tongue lashing out.
- **P3, BOWS:** a carved gilt head on a thick vertebral neck has ripped out through the left skin and hangs low-left,
  the living eye heavy-lidded, the cheek cracked and glowing, the broken jaw jutting past the hem; the left glove on a
  gilt arm hauls the torn flap open, the right glove sweeps its panel wide.

## Render gate (from the v2 review), judged on the panel and the blurred greyscale
- **Head on a stick / puppet on a rod:** mostly PASS. The neck is about 28 units wide (head about 60), five vertebrae
  with rosettes and flanges, plus a shoulder scroll, three ribs and the gilt arm in the rip. Weak: the vertebrae still
  read partly as stacked bars.
- **Chronos:** PASS. Warm antique gilt, scrolls and leaves, no plates or white gold, no upright bust.
- **Statue:** PASS, narrowly. The eye is the hottest point, the jaw hangs open, the crack glows. Weak: the head's long
  snout and hooked jaw read more as a gold dragon or fish than carved theatre ornament.

## Checkmarks (judged on `panel.png` and the greyscale)
| # | Item | Verdict | Note |
|---|---|---|---|
| 0 | Every phase interesting | PASS | peek and beckon / mouth thrown open / skin torn, head bowed out |
| 1 | Phase feel | PASS | three verbs, three silhouettes, holds in greyscale |
| 2 | Interesting, WTF in P2 and P3 | PASS | P2 the curtain is a mouth; P3 a gold skeleton under the skin |
| 3 | Clarity | PASS (P2, P3), WEAK (P1) | P3's gold head is the brightest mass; P1 is a dark narrow column whose eye and teeth read but small |
| 4 | Detailed and beautiful | WEAK | far plainer than the kitsune (212 paths); pleats are strokes, the head carving is light |
| 5 | Threat | PASS (P2, P3), WEAK (P1) | P1 is a slim column with a slit; menace from teeth and claws only |
| 6 | Same character, different silhouettes | PASS | cornice fixed; same eye, gold lid edge and uneven teeth each phase |
| 7 | Nothing broken or stray | PASS with notes | see still weak; at 4x no floating parts, every cuff in a fold |
| 8 | Smooth, sensible motion | PASS on measurement | idle only in parts (lid, pupil, finger, tassel, fringe, glove claws, tongue, glow, jaw, crack glow, torn lip, right glove) |

## Checks (live file, agent server 3001, Playwright's bundled Chromium)
- Silhouettes full: P1-P2 0.599 (kitsune 0.671), P2-P3 0.629 (0.863), P1-P3 0.632 (0.699): PASS.
- Body-only (`--hide=.lg-finalcurtain-tongue,.lg-finalcurtain-tassels`): P1-P2 0.529 (0.626), P2-P3 0.615 (0.591,
  inside the +0.05 allowance), **P1-P3 0.631 (0.700)**: PASS. P2-P3 now sits above her pair: the P3 left flap and
  arm widen the top. Narrow them first if a later round pushes it up.
- `EBIKI_ONLY=raids/finalcurtain check-art.mjs`: 0 failures, 1 warning (joints not checked in P1 and P2: no head there,
  as designed).
- `check-idle-breath.mjs`: 0 failures.
- `npx vitest run src/features/legends`: **37 failures, all fight content** the brief excluded. Being in RAID_DRAFTS
  makes every content test demand an ability module and fx, an impact style and assault, a profile, lore, a voice,
  a family tree entry and a hero tint. `art.test.js` (the art's own test) passes. No stubs were written.
- Not run: check-moment-clip, check-ko-hold, check-smooth (fight content needed first).

## Still weak (honest)
- **P3 head species read:** the long snout and hooked jaw lean toward a gold dragon or fish. Shorten the snout, carve
  the cheek and brow more as theatre scrollwork, and pull the grin corner up toward the ear.
- **Far eye:** small and up near the nose tip; at panel size it can read as a little horn. It needs to sit lower on
  the face, bigger, with its carved lid clearer.
- **Neck:** reads partly as stacked bars or books; give the vertebrae rounder edges and deeper gaps between them.
- **P1:** the lens-shaped slit with braid reads a little like a framed window; P1 is narrow and less threatening than
  the kitsune's P1. The beckoning hand is readable but small.
- **P2 panels:** the right panel is a mirrored copy of the left (a matrix transform); redraw it by hand.
- **P3 top-left:** the left glove, flap, arm and ribs are small and crowded at panel size.
- **Detail:** far below the kitsune's finish overall; organise more carving into the cornice, the head and the pleats.

## Round 2 (2026-12-08): the coordinator's six points
Renders in `.scratch/finalcurtain/r2/`: `panel.png`, `panel-grey.png`, `panel-grey-blur.png`, `zoom4x_p1..p3.png`;
the start backup is `start.svg`, and the splice script for the rewritten blocks is `splice.py`.
1. **P3 head is now the curtain's face.** It is a carved gilt face in three-quarter view with a short scroll nose, a
   wide leer whose corners hook up into scrolls, and brows carved down into a scowl. The near eye is the P1 eye's
   markup reused unchanged (amber almond, keyhole pupil, gold-edged lid, the same idle). The upper teeth keep P1's
   uneven profile. The blank far eye is the size of the living eye's socket, with a heavy carved lid and the lower lid
   pushed up. The crack glows across the near cheek, the jaw hangs broken with one tooth gone, and acanthus "hair"
   wraps the crown.
2. **P3 neck is now a spine.** It is five rounded scroll vertebrae on a curve that bulges left out of a big
   collarbone scroll and enters the crown. Each vertebra has a rosette, a left volute, a shadowed far side, and a dark
   cord behind it.
3. **P3 grouping:** two big ribs replace the three small ones; the shoulder scroll is bigger; the left glove is 1.5x
   and sits on the end of the gilt arm; the torn flap is bigger.
4. **P1:** both panels flare to the hem (x 20 to 100). The slit is an organic opening whose velvet lips roll back:
   dark under, lit on the roll, no gold braid frame. The right glove now comes out of the right panel's folded-back
   outer edge (the fold covers the cuff), and the left cuff stays in its fold. The tassel cord is pinned to the panel.
5. **P2:** the right panel and the right glove are drawn by hand, not mirrored: a different swag, folds, fist,
   knuckles and claw set.
6. **Finish:** the velvet has wide soft shadow under each valley, a dark core line, lit crests with highlights, and a
   rounded outer edge. The paths went from 212 to 253 and the animations stayed at 16.

### Checks (live file, agent server 3001)
- **Silhouettes, full:** P1-P2 0.621, P2-P3 0.632, P1-P3 0.684. Pass (kitsune 0.671, 0.863, 0.699).
- **Silhouettes, body only:** P1-P2 0.558, P2-P3 0.608 (limit 0.641), P1-P3 **0.685** (limit 0.700). Pass.
- **`EBIKI_ONLY=raids/finalcurtain` check-art:** 0 failures, 1 warning (no head in P1 and P2, by design).
- **check-idle-breath:** 0 failures.
- **`npx vitest run src/features/legends/art.test.js`:** 151 of 151 pass.

### Checkmarks, round 2
| # | Item | Verdict | Note |
|---|---|---|---|
| 0 | Every phase interesting | PASS | |
| 1 | Phase feel | PASS | holds in the blurred greyscale |
| 2 | WTF in P2 and P3 | PASS | P3 is now plainly the slit's eye and teeth in a gold face |
| 3 | Clarity | PASS | P3's head dominates; P1 is wider and reads better but is still the darkest phase |
| 4 | Detailed and beautiful | WEAK | better velvet; still below the kitsune's finish (253 paths) |
| 5 | Threat | PASS (P2, P3), WEAK (P1) | P1 is broader now; its menace is still the eye, teeth and claws |
| 6 | Same character | PASS | same eye markup, same tooth profile, same cornice |
| 7 | Nothing broken | PASS on the 4x zooms | the right glove's forearm no longer shows past the edge fold |
| 8 | Motion | PASS on measurement | |

### Still weak
- The right-side volutes of the vertebrae line up like a string of beads at panel size.
- The P3 jaw is long and smooth, and can read as a beak or a big grin bar more than a carved jaw.
- The P1 slit still keeps a symmetric lens shape. Its gum bar under the eye can read as a lower lid.
- The cornice carving has no new finish; its frieze is flat.
- The P2 lower velvet lip ends square at both sides.
- Body-only P1-P3 is at 0.685 against 0.700: little room left if P1 widens again.
- Fight content is still missing, so the moment-clip, ko-hold and smooth checks have not run.

## Round 3 (the fix list from review v1)

Images: `.scratch/finalcurtain/r3/` (`panel.png`, `panel-grey.png`, `panel-grey-blur.png`, `zoom_p1..p3.png`, `sil/`, `sil-body/`). The edit script is `splice3.py`, run over `start.svg` (the round 2 file).

What changed, in the review's order:
1. **P3 rip:** a jagged diagonal tear runs from the cornice at x 46 down to the hem at x 79. Its torn lip is curled back, showing a lighter plum lining with a lit fold line, and loose threads flutter. The left skin is ripped off and peeled out to the left: a narrow flap with a jagged edge, lining along that edge and a curled hem. The head sits in the hole, in front of a dark interior that has three gilt ribs.
2. **P3 neck:** the bead rings are gone. In their place is one carved gilt S-scroll, about 45 units long and 14 to 17 wide, with dark and lit sides, a carved centre channel, six acanthus leaves along its back, a big volute at the shoulder and a small one at the bend. It is drawn in front of the torn skin and behind the head.
3. **P3 gloves:** the left glove's cuff comes out of a fold in the peeled flap, with a gilt cuff ring. Its claws hook over the flap's torn edge, where small fresh tears show. The right glove is a long arm out of the hem's fold, its fist dragging the torn panel's corner out wide. Neither sits on a stub.
4. **P3 jaw:** it has snapped off its hinge. There is a dark gap, a sheared pin stub and jagged break edges on both the skull and the jaw. The jaw is heavier, shorter (scaled 0.86), dropped about 14 degrees, with a bite missing from its lower edge, a glowing crack and a carved scroll knob at the chin. The rest pose is on the outer group and the idle on an inner one.
5. **P1:** the slit is drawn in narrow by velvet lips over the old opening and pinched shut under the eye by the left glove. The lid rests lower, so only a strip of the eye shows: sly. The tassel now hangs on a gilt cord from the cornice.
6. **Gloves:** they are about 1.45x bigger in P1 and P2, and the claws scale with them. The P3 gloves are redrawn at the bigger size, with longer forearms. The P1 right fold is wider, so the longer forearm stays tucked in.
7. **P2:** both panels are flung up and out in billowing swags, with fold lines fanning from each fist and a sag line from the fist to the cornice. The right panel is drawn on its own and hangs lower. The tongue is redrawn as an S lash: it bends right, then left, then sweeps round with the tip lifted, and its underside shows at the turn and the tip.
8. **Depth:** each velvet pleat has a shadow band, a dark core, the tint, a tint-hi crest and a thin pale rim. The cornice has a bright top edge, dark recesses and a lit bead line, with the shell's right half in shade. The head has a dark recess under the brow and highlights on the brows, nose and cheek. The neck has 4 value steps.

Checks:

| Check | Result |
|---|---|
| Silhouettes, full | P1-P2 0.566, P2-P3 0.659, P1-P3 0.625 (kitsune 0.671 / 0.863 / 0.699) |
| Silhouettes, body-only (tongue and tassel hidden) | P1-P2 0.526, P2-P3 0.631 (limit 0.641), P1-P3 0.616 (limit 0.700). PASS |
| check-art, `EBIKI_ONLY=raids/finalcurtain` | 0 failures, 1 warning (no head wrapper in P1/P2, by design) |
| check-idle-breath | 0 failures |
| art.test.js | 151 of 151 pass |

Colour, greyscale and blur panels and the 4x zooms were looked at. The grey blur still reads three different moments: a shut curtain with a peeking eye, an open throat with a lashing tongue, and a carved head ripping out of a torn curtain.

Still weak:
- The head covers most of the tear, so the rip mainly reads from the curled lining right of the head, the lining above it and the dark hole below the jaw. The left flap is thin at panel size.
- The jaw is better but still long and tube-like at panel size. The break shows at 4x more than at 1x.
- P1: the panel's ink outline along the old, wider gap still shows as a thin seam outside the new lips.
- P2: the tongue's S reads partly as a hook.
- The left P3 glove's claws sit close to the neck, so the grip on the flap edge is busy at 1x.
- Fight content is still missing, so the moment-clip, ko-hold and smooth checks have not run. `raidDrafts.js` stays uncommitted.

## Round 4

From the re-review (one small round). Script: `.scratch/finalcurtain/r4/r4.py` (applied to `r4/start.svg`), images in `.scratch/finalcurtain/r4/`.

1. P3 face menacing, not sly: both brows driven down hard toward the nose, the near eye opened wide in a glare (lid raised), its keyhole pupil pinched to a slit with a thin red ring, upper teeth about 25% longer, the lower face in gilt shade, a lit rim on the skull.
2. P3 jaw: rebuilt about a third shorter and wider (scale .86 to .8, a thicker body), ending in a squared, carved chin with a rosette (the curl is gone); five teeth along its inner edge with gaps and one broken stub; the hinge break and the crack kept; dropped further (rotate -22) so the gapped teeth show.
3. P2 tongue: about twice as thick (half width 9.8), one S down out of the throat, a pointed tip lifted up and right toward the viewer; gold edge trims, a groove, a dark side, a sheen; a dark throat hole at the root.
4. P1 eye and teeth 1.3x; the lips widened to fit and the pinch point moved down, the pinching glove lowered to match. The old seam outside the lips is covered (the lip overlay carries a velvet stroke).
5. Depth: P1 valleys darkened (3 bands per side) with pale crest rims; P3 a deep valley beside the tear and a lit crest; gilt shade and rims on the P3 face and jaw.

Checks: silhouettes body-only P1-P2 within, P2-P3 0.631, P1-P3 0.619 (PASS); full P2-P3 0.653, P1-P3 0.628 (PASS); check-art 0 failures (1 warning: no head wrapper in P1/P2, expected); idle-breath 0 failures; art.test.js 151 of 151.

Still weak: the tongue's inner bends make two carved corners rather than a smooth curve (reads as an S at panel size, sharper than ideal up close); the P3 lower jaw's teeth are small beside the upper row; the P1 teeth sit partly behind the pinching glove.

## Fight look round 1 (2026-12-08)

The drawing's own parts now act in every fight moment, in all three phases (only the whole box moved before). Template: the deathmoth fight review.

- Pivots per part and per phase (`impact/bosses/finalcurtain.parts.jsx` `PIVOT`), shared with `fx/finalcurtain.jsx`.
- Hit, crit, sharpen: the panels ripple or billow, the eye winces, the teeth clack, the tassels swing; P3 the gilt head recoils and the jaw drops. P3's left panel stays inside the frame (it sits on the left edge).
- The boss's strike: the striking glove lashes out with three gilt rakes from its own tip (per-phase origin and angle), plum vignette.
- Heavy blow: an amber glare blooms on the REAL eye (P1/P2 the slit eye, P3 the head's eye) with two beams; the curtain parts.
- Block: a short plum curtain swish in the lower half only (never over the P3 face); shield and second wind: the curtain braces, then straightens.
- The assault (new pair `reach` + `pluck`): a plum sleeve with gold trim reaches from the striking glove along the boss box edge, then in the band just UNDER the hearts row to the heart; the gloved hand clenches on it, three short slashes and a red burst pluck the heart out, and the arm reels back. It no longer crosses the name, HP bar or the ability chips (the old arc did).
- Typecast ovation and curtain call: the whole curtain takes a bow (rail dips, gloves sweep, eye shuts, panels skew, tongue rolls in, P3 head bows), gold roses fall (bigger now).
- Knockout (2.4 s): shudder, the curtain drops over the stage, then the rail sags and every part slumps; P3's gilt head drops hard on its neck and bounces once. The fallen pose is held by `[data-down]` rules (`HOLD`, the eye dimmed), checked in the real arena (full and compact).

Checks: `npx vitest run` 277 files, 4470 tests passed. `EBIKI_ONLY=raids/finalcurtain check-art` (joints, moment-clip, ko-hold, idle-breath included): 0 failures, 2 warnings (joint warns only for this boss: the P3 knockout head moves 10.5 units off the neck at its drop, which is the intended drop; P1/P2 have no head wrapper). Sheets: `.scratch/fcfight-r1/sheet-<moment>.png` (arena card), `boss-<moment>.png` (boss crop), `ko-timeline-p1..p3.png`, `ko-700-*.png`/`ko-1000-*.png`.

Still weak: the knockout's dropped curtain covers the whole figure for about half a second, so the slump is seen only as it lifts; the P2 assault sleeve rises a long way from the raised glove before it turns under the hearts; the strike rakes are small at panel size; second wind and shield are close to each other.

## Fight look round 2 (2026-12-08)

The fix list from docs/reviews/apex-finalcurtain-fight-review-v1.md, in order:

1. P3 at the left edge: its strike has its own body move (`finalcurtainLash`): a small gather back, then the whole curtain leans toward the hearts and swings back, so the gilt head no longer swings off the card. The held knockout pose (`finalBow`) now settles a few px to the right with a smaller tilt.
2. "HEAVY BLOW!" and the other strike labels pop in from 1.35x instead of the shared 2.4x for this boss (`lgrFinalcurtainLabel`), so the first frames stay inside the card.
3. Knockout drop: each falling panel now has deep folds, a gilt rod, a broad gilt hem with a dark line and a gold fringe; it swings as it falls and lifts away sooner (gone by 62% of its play, about 0.55 s fully closed). In P3 it stops above the gilt head (66% height), so the head is seen sagging and the jaw dropping below its hem.
4. Compact held pose: in P3 the DEFEATED! tag (and its pop in the cinematic) sits up on the cornice, so the fallen face stays clear in both layouts.
5. Ovation floater: the bonus number left the text in all four locales ("Standing ovation!", "Curtain call!"); the floater now reads "-5 Standing ovation!" with the bonus inside the damage, one number.
6. Sharpen scraps bigger, lighter rose so they show on the velvet; the heart landing has a white-hot flash, two gold rings and a bigger red burst.

Checks: `npx vitest run` 277 files, 4470 tests passed. `EBIKI_ONLY=raids/finalcurtain check-art` (joints, moment-clip, ko-hold, idle-breath included): 0 failures, 2 warnings (the same as round 1: the P3 knockout head drop off the neck, 10.5 units; no head wrapper in P1/P2). Sheets: `.scratch/fcfight-r2/` (`sheet-<moment>.png` arena card, `boss-<moment>.png` crops, `boss-four.png`, `sheet-early.png` first 320 ms, `sheet-land.png` heart landing, `ko-timeline-p1..p3.png`, `ko-arena-sheet.png` real arena full and compact).

Still weak: the folds on the drop read faintly at panel size (the hem and fringe carry it); no crack is drawn on the P3 head (it sags and the jaw drops instead); the compact tag on the cornice slightly overhangs the box top; the sharpen scraps fall from above the box and are best seen mid-fall; the dev contact page (`?moment=ko`) does not apply the P3 short drop (it is a per-phase rule on the arena root), only the real arena does.
