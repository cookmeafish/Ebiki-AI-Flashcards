# The Arena Mammoth (draft apex): art v1, artist's report (2026-12-08)

Drawn by hand from [concept v2](apex-behemoth-concept-v2.md), including the changes in its "Independent review of v2".
Started from `.scratch/behemoth/blockout-v2.svg`. Nothing is committed. It is NOT in `RAID_DRAFTS` (it was added
locally to render the asset view and taken out again), so no fight content exists and none was written.

## Files
- Drawing: `public/assets/legends/raids/behemoth.svg` (388 paths, 22 idle animations; kitsune 787 and 138).
- Working parts and renders: `.scratch/behemoth/r1/`
  - `panel.png` (owner-view Phase drawings panel, 2x), `panel-grey.png`, `panel-grey-blur.png`;
  - `zoom4x_p1..p3.png` (each phase at 4x), `face3.png`, `shedcrop.png`;
  - `sil/`, `sil-body/`, `sil-nospears/` (silhouettes);
  - sources: `p1.svg`, `p2.svg`, `p3.svg`, `head.svg`, `tail.svg`, `build.sh`, `preview.mjs`. The four spears come from
    a small helper (one spear construction, four parameter sets: root, tip, blade type, binding, idle timing).

## The three moments
- **P1, PAWS THE SAND:** head low, tusks forward, round bloodshot eyes narrowed under a heavy brow shelf, it drags its
  right forefoot back through the sand and throws a spray while it measures its charge; a broken spear shaft and an
  arrow already stick out of its shoulder coat.
- **P2, THE TRUNK HISSES:** head up, ears flared wide, forelegs braced apart, its trunk rises in an S and ends in a
  cobra with its hood open (venom green), fangs bared, forked tongue flicking at you.
- **P3, REARS AND RAISES ITS SPEARS:** it rears bellowing, the left foreleg high with the cracked sole to you and a
  sword grown out of the knee as a spur; four champions' spears grown into its shoulders, sheathed in hide to half way,
  fan out from both sides; the right foreleg stamps down at you on a champion's round shield grown in as its sole; the
  coat is half shed and strands fall away; the serpent arches back over the brow, hissing.

## First render gate (from the concept), judged on the panel and the blurred greyscale
| Question | Verdict | Note |
|---|---|---|
| WTF (grew them in)? | PASS, moderate | The shield sole and the hide cones running onto bare wood read as body parts, not stuck-in sticks. The read is "spears grow out of it", not yet a jaw-drop. |
| Hedgehog or geode? | PASS | Two uneven side fans of four, plus a sword and a shield; no disc, nothing above the head. |
| Titan in P1? | PASS | Curved dome and shaggy edge, round bloodshot eyes with amber irises, no slits, no square shoulders. |
| Tentacles? | PASS, watch | The sleeves are now cones that taper onto straight wood with bindings and blades (round 1 had cuffed sleeves that read as ARMS holding spears; fixed). At panel size the left pair can still read as extra arms for a moment. |

## Checkmarks (judged on `panel.png`, colour and greyscale)
| # | Item | Verdict | Note |
|---|---|---|---|
| 0 | Every phase interesting | PASS | paws and sprays / the trunk is a cobra / weapons as anatomy, shield foot |
| 1 | Phase feel | PASS | low wedge, cross with an S, tall lopsided shape; three verbs, holds in greyscale |
| 2 | WTF in P2 and P3 | PASS (P2), WEAK PASS (P3) | P2 lands at once. P3 has a lot to read (raised leg, four spears, sword, shield, serpent) and the "grown in" idea needs a second look |
| 3 | Clarity | WEAK | One big figure each phase. In P3 the face is not the brightest thing: the tusks and the green hood pull the eye as much; P1 tusks outshine the narrowed eyes |
| 4 | Detailed and beautiful | WEAK | Two to three value steps on hide, coat, ivory and bronze, dark recesses and lit edges on tusks, blades and shield; still far below the kitsune's finish (388 paths) |
| 5 | Threat | PASS (P2, P3), WEAK (P1) | P3 roars with crushed brows and bulging eyes; P1 glares but its low pose and small eyes read more grumpy than deadly |
| 6 | Same character, different silhouettes | PASS | Same dome, fringe, brow, round bloodshot eyes, bronze-capped tusks, rust collar, saffron cloth on the girth |
| 7 | Nothing broken or stray | PASS with notes | Legs whole (shoulder, knee, ankle, sole); no floating parts at 4x. Notes below |
| 8 | Smooth, sensible motion | PASS on measurement | Idle only in parts: paw drag and spray, trunk sway, lids blink, ear tremble, hood flare, tongue flicks, iris dart and tremble, spear lift per spear, jaw working, banner rag, falling strands, dust ring. Not measured in the throttled real asset view |

## Checks (live file, agent server 3001, Playwright's bundled Chromium; behemoth was in RAID_DRAFTS for these)
- **Silhouettes, full:** P1-P2 0.618, P2-P3 0.677, P1-P3 0.650 (kitsune 0.671, 0.863, 0.699). PASS.
- **Body-only** (`--hide=.lg-behemoth-sand,.lg-behemoth-dust,.lg-behemoth-shed`): P1-P2 0.536, P2-P3 0.601 (kitsune
  0.591, within +0.05), **P1-P3 0.561** (limit 0.700). PASS.
- **Body-only with the spears hidden too:** 0.516 / 0.550 / 0.562. The pose carries the change, not the spears.
- **`EBIKI_ONLY=raids/behemoth check-art.mjs`:** 0 failures, 0 warnings (one clip failure on the P2 hood, 24.5 past
  the frame at the top of its sway, was fixed by lowering the hood).
- **`check-idle-breath.mjs behemoth`:** 0 failures; no whole-figure loop.
- **`npx vitest run src/features/legends/art.test.js`:** 153 of 153 with behemoth in the drafts list (round before the
  last strand restyle), 151 of 151 after the drafts line was reverted.
- Not run: check-joints with a real fight, check-moment-clip, check-ko-hold, check-smooth (need fight content).

## Still weak (honest)
- **Humanoid read in P3:** a rearing elephant seen head-on with one foreleg raised looks like a figure raising a fist,
  and the belly coat with its zigzag edge plus the girth reads a little like a skirt and belt. Show more of the hind
  legs' weight, lose the zigzag regularity, and let the coat hang in long matted strands.
- **Spears as arms:** the left pair, sleeved in grey hide and starting at the shoulder, can read as extra arms for a
  moment. Shorter, darker cones and more bare wood would push them further toward "quills".
- **P3 value order:** the face should be the clear first read; the tusks, the bright green hood and the white sole
  toenails compete. Dim the hood one step and brighten the eye whites and the throat edge.
- **Mane collar in P3:** the two rust pieces beside the jaw read as cheek flaps or sideburns.
- **Shield foot:** the hide cap over the rim reads partly as a helmet sitting on the shield; the ankle above it needs
  a clearer taper into the cap.
- **P1:** the figure is smaller in its box than the kitsune's, and the sand plate looks a little like a figurine base;
  the narrowed eyes read grumpy before menacing.
- **Finish:** pleats of the coat are strokes, not shaped clumps; ears are flat fills with a few veins. Far below the
  kitsune's detail.
- **The right shoulder foreshadow** (spear and arrow) sits above the shoulder in P1 and low on the flank in P2: it does
  not stay in one place.

## Round 2 (2026-12-08)

Brief: P3 read as an upright multi-armed figure (must not happen); P1 read as a cute grumpy toy; value order; own weak list; depth.

What changed:
- **P3 redrawn as a quadruped rearing like a war horse**, three-quarter view: the barrel runs left to right, tilted up at the front; two hind legs planted wide at the back, the far foreleg stamping (dust ring), the near foreleg raised and bent with its sole turned to the viewer: a champion's shield, hide grown over its rim in tongues, toenails round the rim. The four spears now root along the SPINE and shoulders (ridges of muscle and hide folds under each root) and rise up and backward in two uneven pairs; none point sideways. The girth runs diagonally round the barrel with the saffron cloth hanging straight down under the belly (no belt or skirt read). Coat is matted on the rump and belly as shaped clumps (lit crowns, dark undersides), shed off the back where the spears rose.
- **P3 value order**: the eyes are the brightest thing (near white, hot iris, red veins, deep lids slanted down to the inner corners); the cobra hood is one step darker green; the shield toenails stepped down to a dull bone. The collar is a ruff behind the head, no longer two flaps beside the cheeks.
- **P1**: scaled 1.15 from the ground (bigger in the box), the head lowered under the shoulder hump (charging), shoulders widened, longer tusk reach, matted coat locks on the shoulders, menacing eyes (sneer creases rising to the outer corners, red rims, small pupils; the tired bags removed), more scars (tusk chip, trunk-root scar), ear folds and rim light. The sand mound "base plate" is gone (every phase now has only a soft shadow on the ground); the pawing foot throws sand spray.
- **Foreshadow**: P1 now uses P2's exact spear and arrow, placed at the same screen position.

Checks (agent server 3001, behemoth added to RAID_DRAFTS locally and reverted):
- Panel (asset view, Phase drawings): `.scratch/behemoth/r2/panel.png`; greyscale `grey.png`, blurred `blur.png`, zooms `z3face.png`, `z3shield.png`, `p1.png`, `p3.png` in the same folder. All looked at.
- Silhouettes full: P1-P2 0.643, P2-P3 0.646, P1-P3 0.669 (kitsune 0.671 / 0.863 / 0.699): PASS. Body only: 0.612 / 0.590 / 0.632 (limits 0.676 / 0.641 / 0.700): PASS.
- check-art: 0 failures, 0 warnings (one clip failure on the P1 sand spray fixed by a smaller spray peak). check-idle-breath: 0 failures. art.test.js: 153/153 with the draft listed, 151/151 after the revert.

Still weak:
- P3 is a little smaller in the box than P1 and P2 (the rearing barrel is wide, so the figure shrinks to fit); it may not read as the most impactful phase yet.
- P3's three legs on the ground (two hind, one stamping) sit in a row under the barrel; the rear reads more as "front up" than a full war-horse rear.
- The cobra scales on the P3 trunk read a little like leaves at 4x.
- P1 is still a frontal block; "lower" comes from the lowered head, not a changed body pose.
- The hide tongues over the shield rim can read as fingers gripping it at panel size.

## Round 3 (2026-12-08)

Brief: the independent review (apex-behemoth-review-v1.md) found P3 the smallest, least clear and least threatening
phase, its WTF unreadable (spears stuck in, shield held) and still carrying deity cues.

What changed:
- **P3 redrawn from scratch as a side-on rear**: the barrel tilted up about 35 degrees, weight on two bent hind legs,
  a thick neck, the head thrown up and back in three-quarter view and turned with the body (never square to camera).
  It is now the widest and tallest shape of the three. The body is one outlined union (barrel, chest, rump, neck)
  shaded in three values: lit spine, mid flank, dark belly.
- **The shield is the raised foot's sole**, face to the viewer: one continuous hide cuff over the upper rim (no
  tongues), six toenails set into the lower rim, the brightest bronze in the picture, the boss at the pad's centre.
- **Three spears, rooted back along the spine and rump**, each on a swelling of muscle with hide grown up half the
  shaft, rising up and back like raised quills. None sits behind the head. The fourth spear and the sword spur were dropped.
- **Face**: brows crushed down to the inner corners, a bloodshot, furious near eye, a wide open bellowing jaw (molars,
  tongue, throat), a throat line into the chest. The cobra hood sits apart at the top left, one value darker; the
  cobra scales are overlapping plates.
- **P1**: the right foreleg is now dragged forward IN FRONT of the tusk with bright toenails, a sand furrow and a
  spray arc thrown back. P2 unchanged.

Checks (agent server 3001, behemoth added to RAID_DRAFTS locally and reverted):
- Panel: `.scratch/behemoth/r3/panel.png`; greyscale `grey.png`, blurred `blur.png`, zooms `z3face.png`,
  `z3shield.png`, `p1.png`, `p3.png`, all in `.scratch/behemoth/r3/`. Looked at.
- Silhouettes full: P1-P2 0.644, P2-P3 0.580, P1-P3 0.617: PASS. Body only: 0.613 / 0.548 / 0.579: PASS.
- check-art 0 failures, 0 warnings; check-idle-breath 0 failures; art.test.js 153/153 with the draft, 151/151 after the revert.

Still weak:
- Path count is 375, below round 2's 398 and far below the kitsune's 787. Detail and finish still fall short of her (flat fills, few value steps on the coat and ears).
- The spear sleeves are big hide cones. They read as "grown", but at panel size they lean toward horns or spikes, and the wood shows only briefly before the blades.
- The far eye and far tusk sit close together at the face's left edge; at panel size they are a small busy spot.
- P1 is still a frontal block: the pawing foot fixes "nothing happens", but its body pose is unchanged.
- The girth reads as a plain diagonal strap.

## Round 4: finish (2026-12-08)

Brief: close the gap to the kitsune in finish (she has 787 paths; round 3 had 392) without changing a pose or a
silhouette. The one exception asked for: a charging lean in P1.

What changed:
- **Spears**: the hide now covers only the lower third of each spear. It is a living sleeve, swollen at the root,
  with seven wrinkle rings (lit lips on every other one), two veins and a thin ragged edge creeping up the wood. The
  wooden shaft is long and plainly wood: grain, a crack, two or three wrapped bindings each, and a socket ring before
  the blade.
- **P3 anatomy**:
  - knee and ankle bulges on both hind legs, the elbow bulge on the raised leg, joint folds;
  - wrinkle groups at the shoulder, flank, hip and neck, and folds under the throat;
  - dark recesses in the armpit and groin, and a bright rim light along the spine;
  - matted coat clumps on the rump; the belly coat is scalloped instead of spiked.
- **Girth**: a worn leather strap with a light edge, a dark edge, stitching, scuffs, a bronze buckle with its prong,
  and a hanging tongue.
- **P3 ear**: torn notches, veins, rim light.
- **P3 face**: the far eye is tucked half behind the trunk, smaller and dimmer, and the far tusk is shorter and lower,
  so the near eye and the open jaw lead.
- **P1**: a charging lean onto the front leg (the body skewed over the planted feet; the pawing foot kept), and
  rounded matted clumps with lit crowns round the hump.
- **P2**: six coat clumps at the shoulders. Pose and silhouette unchanged.

Checks (agent server 3001, behemoth added to RAID_DRAFTS locally and reverted):
- Panel: `.scratch/behemoth/r4/panel.png`; greyscale `grey.png`, blurred `blur.png`, zooms `z3face.png`, `z3body.png`,
  `z1top.png` in the same folder. Looked at.
- Paths: 646 (round 3: 392; kitsune: 787).
- Silhouettes full: P1-P2 0.640, P2-P3 0.574, P1-P3 0.629: PASS. Body only: 0.611 / 0.540 / 0.597: PASS.
- check-art: 0 failures, 0 warnings. check-idle-breath: 0 failures. art.test.js: 153/153 with the draft listed,
  151/151 after the revert.

Still weak:
- 646 paths, still below the kitsune's 787.
- The wrinkle groups are cartoon tally marks ("((("). They organise the surface, but at 4x they look stamped rather than drawn.
- The spear sleeves still taper, so at panel size they can read as cones, though they now clearly sit on wood.
- P1's lean is a skew of the whole drawing. It reads as a lean, not a redrawn charging pose.
- The P1 hump clumps read as a ruff of locks; they could be mistaken for a crest.
- P2 got only a little finish, because its pose and silhouette had to stay unchanged.

## Round 5 (2026-12-08)

Brief: the re-review ("close, not ready") failed the one-second WTF read and the finish. The shield leg read as a
cannon or a wheel, the sleeves as drill bits, the head as a knot, the wrinkles as stamped tally marks, and the
figure as one flat grey.

What changed:
- **The raised foreleg is BENT**:
  - the upper arm goes forward to a lit knee bulge, and the forearm drops down to the wrist;
  - the sole is foreshortened toward the viewer under a hide cuff;
  - six toe pads ring the lower rim with the nails set into them;
  - a stronger highlight and a glint on the bronze.
- **The sleeves are flesh, not rings**:
  - each root is a mound of the body itself: outlined in the same pass as the body, so no seam shows where it meets the back;
  - the sleeve has no outline at its root, only along its outer half and the torn edge;
  - three irregular folds, veins, and a raw warm edge where the skin tears on the wood.
- **The head is untangled**: a smoother, lower crest, the trunk lengthened so the cobra hood sits on its own patch of
  background clear of the dome, and the far eye and far tusk stay tucked.
- **Folds, not tally marks**: every fold group is now a few creases of different lengths, offsets and depths, each a
  filled shadow sliver with a lit lip. It is used on the shoulder, flank, hip, leg joints and throat.
- **Warm second colour**:
  - sand-bounce ochre along the belly, under the neck, under the raised leg and up the inner hind leg;
  - warm red-brown inner ear;
  - a bright highlight and a deeper underside on the near tusk; a brighter rim and a glint on the shield.
- **P1 hump**: the clumps are now uneven in size, spacing and angle (two removed).
- **P3 hind feet**: the brown sand wedges are removed; only the dust lines remain.

Checks (agent server 3001, behemoth added to RAID_DRAFTS locally and reverted):
- Panel: `.scratch/behemoth/r5/panel.png`; greyscale `grey.png`, blurred `blur.png`, zooms `z3face.png`, `z3leg.png`,
  `z1top.png`, `zsp.png` in the same folder. Looked at.
- Paths: 623.
- Silhouettes full: P1-P2 0.640, P2-P3 0.553, P1-P3 0.618: PASS. Body only: 0.611 / 0.525 / 0.576: PASS.
- check-art: 0 failures, 0 warnings. A clip failure from the moved hood was fixed by pulling the hood back in.
- check-idle-breath: 0 failures. art.test.js: 153/153 with the draft listed, 151/151 after the revert.

Still weak:
- At panel size the shield foot now reads as a foot, but the knee is half hidden behind the near tusk.
- The sleeves read as flesh at zoom. At panel size they are pale lumps, and the "grown in" read still needs the second look.
- The warm colour is subtle (thin strokes at partial opacity). The figure is still mostly grey beside the kitsune.
- 623 paths, below the kitsune's 787. The total fell slightly because fewer, larger folds replaced the tally marks.
- The P1 lean is still a skew.

## Round 6 (2026-12-08): colour and light as planes, P3 upper left, shield toes, stray bars

Poses, part groups, classes and animation pivots unchanged.

- **Colour and light.** One ramp over every phase (`.scratch/behemoth/r6/recolor.py`): lit planes warm ochre-grey,
  the middle a neutral warm grey, shadows a cool blue. P3's body is now filled planes (cool base, mid, warm turn,
  warm light plane) with a filled warm bounce under the belly and chest; the skull has a warm lit plane. P1 and P2
  get a broad warm plane on the head dome, and the coat on the lit (left) side is a warm dark brown while the right
  stays cool (`p12planes.py`). Inner ears warm in all phases.
- **P3 upper left.** The near tusk is shorter (0.76) and turned up 7 degrees about its root, so the raised knee is
  clear of it. The cobra's six chevrons are three big plates.
- **Shield sole.** Four big toe pads with one nail cap each replace the ring of six pads and six nails.
- **Stray dark bars.** The shed strands beside the hind leg and spears are gone; the shed group now holds two short
  filled locks hanging off the belly.
- Checks: 616 paths; silhouettes full 0.640 / 0.557 / 0.613, body only 0.611 / 0.526 / 0.578 (PASS); check-art 0
  failures 0 warnings; check-idle-breath 0; art.test 153 with the draft listed. Panel `.scratch/behemoth/r6/panel.png`,
  grey and blur `grey.png`, `blur.png`, zooms `zface.png`, `zsp.png`, `c3.png`.
- Still weak: in blur the shield's four toes still give a slightly toothed edge; P3's body light plane is the
  biggest light area, so the face leads mainly by contrast (eye, mouth, tusk) rather than by value; P1's warm/cool coat
  split is a hard line down the middle; the sleeves were not darkened at the root.

## Round 7 (2026-12-08): P3 back to the character's colour, face first, toenails, dome, P1 light

Poses, part groups, classes and animation pivots unchanged.

- **P3 hide = P2's hide.** The barrel, legs and head use P2's blue-grey; the tan light plane and turn plane are gone.
  Warm light is a narrow crescent on the top edge of each body mass (spine, shoulder, hip); cool shadows below. The
  belly bounce is a thin dark warm sliver, no longer a light area.
- **Face first.** The barrel is one value darker than before (P2's hide). The near eye white is pure white, the teeth
  brighter, a pale pink line runs along the inner mouth edge, and the near tusk is a brighter ivory with a wider
  highlight. The skull lost its broad warm plane.
- **Shield sole.** A rim of hide over the lower edge of the disc with four flat ivory toenails set into it, in the
  same ivory as the hind feet's nails; no round pads.
- **Dome.** The P3 fringe is hide-coloured with no outline and a lit top line, so the dome reads as skull, not a cap.
- **P1 light.** One light from the top left: the coat mass is a warm-dark turn value, strands facing the light are
  warm, the underside and right shadows stay cool, chosen by each shape's position along the light (no split line).
- **Spear sleeves** are P2's hide with a shadow-value root where they leave the back; the raw warm edge at the top stays.
- Checks: 629 paths; silhouettes full 0.640 / 0.556 / 0.609, body only 0.611 / 0.524 / 0.573 (PASS); check-art 0
  failures 0 warnings; check-idle-breath 0; art.test 153 with the draft listed. Images in `.scratch/behemoth/r7/`.
- Still weak: the warm top-edge crescents are thin and read only at large size; P1's warm/cool change is subtle at
  panel size; the shield's hide rim reads dark; still behind the kitsune on beauty.

## Round 8 (2026-12-08): colour and value only

Applied to the live file by `.scratch/behemoth/r8/r8colour.py`. No group, class, id or transform changed; a diff of
every class, id and group transform against round 7 is identical. The only geometry touched: the four hide
ellipses inside `lg-behemoth-barrel` are 3 units smaller in radius (same centre and rotate), which widens the
warm top-edge crescent and the cool lower shadow.
- Warm top edges (spine, shoulder, hip) wider and brighter (`#cfb488`); they read at panel size.
- The hide rim round the shield is one step lighter (`#87827b`).
- P1: the lit-side coat strands, coat mass and dome plane are warmer and brighter; the shadow side stays cool.
- Checks: art.test 151 passed. check-art and check-idle-breath printed 0 failures, but with `behemoth` out of
  `RAID_DRAFTS` (owned by the fight-content helper) they likely did not find the motif, and phasepanel said "motif
  not found". The panel is therefore from the preview tool: `.scratch/behemoth/r8/c.png`, `greyblur.png`, `c3.png`.
