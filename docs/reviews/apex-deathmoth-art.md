# Death's-Head Moth (deathmoth): hand-drawn redesign, art review

Date: 2026-12-06. Status: draft (`RAID_DRAFTS`), not committed. Concept:
[apex-deathmoth-redesign-concept.md](apex-deathmoth-redesign-concept.md). The round-4 file this replaces is kept at
`.scratch/apex-deathmoth/deathmoth-round4.svg`; every drawing round is in `.scratch/apex-deathmoth/redesign-r1..r8.svg`;
renders and measurements in `.scratch/apex-deathmoth/redesign/`.

## What was drawn

A bust, hand-written paths (295 paths, 31 circles, 33 animations), one figure, no background.

- **P1, it DRINKS a page.** The wings fold into a tall cape; the hooked antennae are up; the eyes look up at the
  player from under low, jagged brows; the long proboscis runs down into an open book held in the left foreleg, the
  right foreleg pins the page. A green bead of ink travels up the tube, the book's last line empties. The Lich's skull
  is printed in the thorax fur, the grey ruff below the head.
- **P2, it SHRIEKS and the wing eyes open.** Forewings thrown wide, oxblood hindwings out, and on each a Grimoire eye
  (gilt lid and brow plate, cream sclera with red veins, violet iris, black slit) looking at the player; they blink at
  different times and dart. The head is thrown back, brows in a hard V, ember pupils full, the palps flare like
  mandibles, the proboscis is coiled tight; the forelegs strike toward the corners.
- **P3, its back SPEAKS.** The wings rise into a tall cowl with hooked tips, the closed wing eyes sealed with gilt lids;
  the head bows over its own chest, two dark eyes with ember slits watch from above; the fur tears open along the
  skull pattern and the skull is bone: black sockets with soul-blue pinpoints, long canines, an open mouth lit blue
  with a green glint; the separate jaw talks; the Mourning King's grey veil hangs at its sides; the forelegs grip the
  cheekbones; torn fur flaps flutter and tufts fall.
- Family signatures: Lich (skull, green ink, the one `--lg-tint` part), Ink Grimoire (wing eyes, parchment, red drop
  cap), Mourning King (grey veil and collar, soul-blue sockets).

File format: `lg-p1` (P1 only), `lg-p12` wrapping every `lg-p2` layer, `lg-p2`/`lg-p3` start `display:none`;
`lg-deathmoth-*` wrappers for the fight: `wings`, `wingL`, `wingR`, `body`, `skull`, `jaw`, `collar`, `head`,
`proboscis`, `foreL`, `foreR`, `book`, `eyeL`, `eyeR`, `dust`, `tufts`. Idle loops are `lg-loop` animateTransform /
animateMotion only (keyTimes match values and end at 1, no calcMode); the entrance is `lg-in` on the P1 inner wing groups
(the wings fold in from out, 1.5 s, freeze at the file's pose). No `id`, `url()`, `<style>` or `<image>`. The tint:
`var(--lg-tint, #4dff96)` / `-hi` on the ink thread, bead and glints.

## Checks (live file, no EBIKI_URL)

- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` → `0 failure(s), 0 warning(s)` (exit 0).
  The first run failed 5: one animateMotion with keyTimes/keyPoints stayed SMIL (idle and intro, plus 60 main-thread
  frames a second), fixed by dropping keyTimes/keyPoints; and the held knockout lost 77% of the figure in the compact
  arena (a dark, low P3 sank under the DEFEATED tag), fixed by the tall P3 cowl and lighter P3 values.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-joints.mjs` (it checks every boss) →
  `0 joint failure(s), 16 boss(es) warned, 3 not checked (no head wrapper)`; deathmoth is not among the warned.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs` → `0 idle breath failure(s)`.
- `KO_VERBOSE=1 EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-ko-hold.mjs deathmoth` (before the last
  P3 fix) failed `77% of the figure is lost`; after it, it passes inside check-art.
- `node dev/legends-gallery/silhouettes.mjs deathmoth` → `PASS (every pair within the kitsune's)`: P1-P2 0.624
  (kitsune 0.671), P2-P3 0.607 (0.863), P1-P3 0.647 (0.699).
- `node dev/legends-gallery/silhouettes.mjs deathmoth --hide='.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts'`
  → `PASS (every pair within the kitsune's + 0.05, P1-P3 + 0)`: P1-P2 0.622 (0.626), P2-P3 0.607 (0.591, limit 0.641),
  P1-P3 0.650 (0.700). Earlier rounds failed here (P1-P2 0.709 full, P2-P3 0.726 body-only); fixed by narrowing the
  P1 cape, swinging the P2 forewings out flat, and narrowing the P3 cowl's foot.
- `npx vitest run src/features/legends/art.test.js src/features/legends/raidDrafts.test.js` →
  `Tests  153 passed (153)`.
- **Owner-view smoothness** (`node .scratch/apex-deathmoth/redesign/smooth-owner.mjs deathmoth <1|2> <bake|nobake>`:
  real asset view, every drawing animating, CPU 4x, GPU flags, 3 s trace, 43 animated parts tracked per frame):

  | density | bake | presented | dropped | late rAF | parts with held frames | slow big parts |
  |---|---|---|---|---|---|---|
  | 1x | baked | 183 | 0 | 1 | 0 | 0 |
  | 1x | `__ebikiNoBake` | 188 | 0 | 0 | 0 | 0 |
  | 2x | baked | 183 | 0 | 0 | 0 | 0 |
  | 2x | `__ebikiNoBake` | 188 | 0 | 0 | 0 | 0 |

  The biggest single step (39 px) is the ink bead's loop wrap along the proboscis while scaled to 0, by design.
  Headless is the software renderer at 60 Hz, not the owner's 480 Hz GPU screen.
- Owner-view panel: `node dev/legends-gallery/phasepanel.mjs deathmoth <out.png> 2`, looked at beside the kitsune's in
  colour, greyscale and blur (`redesign/cmp9.png`, `redesign/cmp-gb.png`), each phase at 4x (`redesign/zoom4x.png`),
  and the held knockout in both arena layouts (`redesign/ko-full.png`, `redesign/ko-compact.png`).

## Rounds (what each look found and fixed)

1. P2 layers were hidden in P3 only because `lg-p2` sat outside `lg-p12` (P3 showed both phases): every P2 layer now
   sits inside `lg-p12`. The P1 wings were plain: veins, a submarginal band, dark margins, a wing spot added. The P2
   eyes sat too far in: hindwings widened, eyes moved out. The head read too dark: frons, brows and palps lightened.
2. P3 was short, dark and read as "a skull under a hat"; it failed the ko hold and was not the most threatening phase:
   the wings became a tall cowl with hooked tips and sealed gilt-lidded eyes, the Mourning King's veil hangs at the
   skull's sides, the bowed head got a jagged fur edge and combed fur. Silhouettes failed: P1 narrowed, P2 forewings
   swung out flat, P3 cowl foot narrowed.
3. A stray burnt-tip shape floated off the P2 right wing and a tear mark sat outside the P3 cowl: both removed. The bowed
   head's tiny crescents did not read as eyes: two large dark eyes with ember slits now watch from above the skull.
   The one SMIL animation left (animateMotion keyTimes) fixed.

## Checkmarks, judged as the owner (final round)

| # | Item | Verdict | Why |
|---|---|---|---|
| 0 | Every phase interesting | PASS, P1 weakest | P1 drinks a book mid-sip; P2 the wing eyes open and stare; P3 the skull on its back talks under a bowed head and a cowl. P1's sip reads at 4x, only faintly at panel size. |
| 1 | Phase feel | PASS | Three moments, three verbs (drinks / shrieks / speaks), different poses; holds in greyscale. |
| 2 | Interesting / WTF | PASS for P2, PASS for P3 | P2: eyes on the wings looking at you, one-second read in colour and greyscale (light sclera, dark slit). P3: the face you watched is bowed away and the thing talking is the skull on its back. |
| 3 | Clarity | WEAK | One figure, no background; P2 and P3 read. In blur the moth is a brown mass with far less value contrast than the kitsune; P3 is the most impactful but not the clearest (the bowed head and cowl are mid-dark). |
| 4 | Detailed and beautiful, better than the chosen version | FAIL | 295 paths against the round-4 file's 728 and the kitsune's 816. Clean and readable, but not the kitsune's richness; brown on brown. |
| 5 | Threat | PASS, P3 tight | Bigger than the player in every phase; P2 snarling with strike legs; P3 fanged talking skull with a cowl over it. P3 is the most threatening by pose, not yet by value. |
| 6 | Same character, different silhouettes | PASS | Same head, thorax, skull and collar anchor; silhouette pairs all under the kitsune's (numbers above). |
| 7 | Nothing broken or stray | PASS | Every phase at 4x: no floating parts after round 3; joints check clean. |
| 8 | Smooth motion | PASS, measured | 0 held frames, 0 dropped, 1x and 2x, baked and not; idle breath clean; the whole figure never moves in idle. |
| 9 | Coordinator note: P3 the most threatening | PASS, tight | Fanged speaking skull with soul-blue sockets under watching ember eyes, cowl raised; not cute. It would gain from more light on the cowl edges. |
| 10 | Coordinator note: P2 eyes read in one second, greyscale too | PASS | Two cream-and-gold eyes with black slits on dark red, the brightest shapes of the phase. |

## Weak list (honest)

- **Detail and beauty below the bar**: about a third of the previous file's paths; the kitsune is far richer. This
  is the main reason it is not ready for the owner as "equal to the kitsune".
- **Value contrast**: the moth is brown on brown; blurred it is one mass. More light on rims (cowl edges, thorax rim,
  head dome) and a darker underlayer would help clarity.
- **P1's action** (drinking from the book) reads at 4x and faintly at panel size; the book and tube are small.
- **P3 bowed head** still reads a little like a cap from some distances.
- The P1 wing cape is squeezed with a horizontal transform (`matrix(.8 ...)`), so its strokes are slightly thinner
  across than down; invisible at panel size, visible at 4x on close look.
- `lg-deathmoth-foreR` is on two groups (P2/P3 legs and the P1 pinning leg): fight CSS will move both.
- Not done here: the entrance and fight CSS (impact style, assault, ko move, fx), which come in the fight step. The
  ko-hold check passes with the default knockout only.
- Smoothness was measured headless (software renderer, 60 Hz), not on the owner's 480 Hz screen.
- Joints: check-joints passed with no warning for deathmoth; its output does not print a per-boss "checked" line, so
  that it was checked is inferred from no warning and from it reading `RAID_ART`.

---

## Round 2 (2026-12-06): the coordinator's seven points

The coordinator looked at the round-1 owner panel and failed it on threat, interest and beauty. Round 2 edits the
same file by hand. Scripts were used only to put my own hand-written parts together and to look and measure. Backups:
`.scratch/apex-deathmoth/redesign-round1-final.svg` (round 1), `.scratch/apex-deathmoth/r2-a..e.svg` (steps),
`.scratch/apex-deathmoth/redesign-round2-final.svg` (this round). The owner panel is
`.scratch/apex-deathmoth/redesign/owner-panel-round2.png`.

### What changed, point by point
1. **The block.** The body no longer ends in a flat cut. The bottom is a ragged fur hem with tapering tufts and two
   shadow layers fading it out. Wing and cloak hems overlap the bottom edge. The hem is flatter than first drawn so
   the knockout still clears the DEFEATED tag.
2. **Value and focus.** The head is a near-black wedge (#24170f) with a warm rim light on the left spikes. The eyes
   are the hottest points (ember orange on black). Wings are darker, with cool grey outer margins. The collar is
   cooler and darker, so it no longer outshines the face. The bone skull is the main light only in P3.
3. **The face.** The head is wide at the top and comes to a hard point at the mouthparts. Angled brow plates cut
   into the eyes and throw a shadow on them. The eyes are small, deep and lit by an ember slit. The palps are long
   hooked blades. P2 keeps the same build with steeper brows, a wider ember glare, blades flared out (a quick quiver),
   antennae swept back, and the coiled proboscis in a dark mouth.
4. **P3 as the WTF.** The torn fur now opens across most of the thorax. The skull is as wide as the head: narrow and
   long like the Lich's, with a heavy V brow ridge, angular sockets glowing blue from inside, slit pupils and no
   round eyes. The jaw hangs open with long canines and talks. The moth's own head is bowed over it inside a tall
   pointed veil hood, like an executioner, with two ember slits. The wings drape as a heavy cloak with ragged hems.
   The upright "rabbit ear" wings are gone.
5. **Detail.** Each tuft now has three values (dark base, mid body, light stroke), about 44 tufts in rows. The wings
   have veins, scale bands with a light edge, cool margins with marginal spots, and Grimoire script fading into the
   scales. The veil has folds and a lit edge. The book has page edges, a ribbon and a line that empties. Claws have
   light tips. The count is 442 paths (466 shapes), up from 295. That is still only about half the kitsune's 816.
6. **P1's drinking.** The book is bigger (x 8 to 52) and held up toward the face. The proboscis is a bright
   gold line with a green-ink core from the mouth to the page, and a green bead runs up it. There is a green ink
   stain on the page and a line of script that empties.
7. **The pinning leg.** The P1 right leg pins the book's edge under the skull. It has its own class,
   `lg-deathmoth-foreR1`, so the fight can move `lg-deathmoth-foreR` (P2 and P3) without dragging it.

### Checks (round-2 final file; never with EBIKI_URL)
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs`. Last line: `0 failure(s), 0 warning(s)`.
  - On the way it failed the compact knockout twice (58% lost). The fix was a flatter hem and a taller P3 hood;
    the final run held, with the compact arena losing 53.7% (the limit is 55%). That is close to the limit.
  - It also warned twice about a wing vein crossing the new hem. I shortened the vein.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-joints.mjs`. Last line:
  `0 joint failure(s), 16 boss(es) warned, 3 not checked (no head wrapper)`. Deathmoth is not among the warned or
  unchecked bosses.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs`. Last line:
  `0 idle breath failure(s)`.
- `node dev/legends-gallery/silhouettes.mjs deathmoth`: P1-P2 0.593, P2-P3 0.597, P1-P3 0.692 against the kitsune's
  0.671 / 0.863 / 0.699. Last line: `PASS (every pair within the kitsune's)`.
- `node dev/legends-gallery/silhouettes.mjs deathmoth --hide='.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts'`:
  0.579 / 0.597 / 0.674 against 0.626 / 0.591 / 0.700. Last line:
  `PASS (every pair within the kitsune's + 0.05, P1-P3 + 0)`.
  - The first round-2 draft failed P1-P3 (0.742). I narrowed the P1 wing tents and widened the P3 cloak's foot.
  - P1-P3 body-only is 0.674 against a limit of 0.700. It is the tightest pair.
- `npx vitest run src/features/legends/art.test.js src/features/legends/raidDrafts.test.js`: `Tests 153 passed (153)`.
- Owner-view smoothness, run as
  `node .scratch/apex-deathmoth/redesign/smooth-owner.mjs deathmoth <1|2> <bake|nobake>` (4x CPU throttle):
  - All four runs: 0 dropped frames and 0 parts with held frames.
  - Frames presented: 1x bake 183, 1x nobake 189, 2x bake 183, 2x nobake 189.
  - The 1x bake run had one late frame.

### Looking rounds
- **Round 1** (owner panel and 4x zooms) found:
  - The P1 drop-cap on the right wing was mirrored; I moved it to the left wing only.
  - The new tufts were too bright and busy; I darkened them.
  - P3's drooping antennae read as extra arms; I removed them.
  - The P3 blue socket glow was too round and soft.
- **Round 2** found:
  - The shoulder pads showed through the P3 hole. I limited them to P1 and P2.
  - The P3 cheek shapes read soft. I made them angular.
- **Round 3** (panel beside the kitsune in colour, greyscale and blur) found:
  - The silhouette failure and the knockout failure. Both are fixed above.
  - A wing vein crossing the new hem. Fixed.
  - Greyscale reads: P1 is a dark wedge head over a book, P2 is a spread-winged glare with two wing eyes, and P3 is a
    pale hood over a big pale skull. Each phase reads at a glance.

### Checkmarks, judged as the owner (round 2)
| # | Checkmark | Verdict | Why |
|---|---|---|---|
| ⭐ | Every phase interesting | PASS, weak in P1 | P1: the moth drinks ink from the Grimoire (visible line and bead). P2: wings snap open with eyes. P3: the chest tears open to a huge skull with a talking jaw, under a hooded head. P1's action is still small at panel size beside the kitsune's wink. |
| 1 | Phase feel | PASS | Three different moments and moods (feeding, glaring, executing), and they hold in greyscale. |
| 2 | Interesting / WTF | PASS for P3, borderline for P2 | The P3 reveal is now the biggest thing on screen. P2's surprise is the wing eyes. That is good, but less of a "WTF" than P3. |
| 3 | Clarity | PASS | One dominant figure. P3 is the clearest: a pale hood and a pale skull on a dark cloak. |
| 4 | Detailed and beautiful, better than the chosen version | NOT MET | It is better than round 1. But 442 paths is about half the kitsune's 816, and up close the wings and body are still flatter than hers. |
| 5 | Threat | PASS | Wedge head, cutting brows, ember slits and blade palps in every phase. P3 is an executioner looming over a fanged skull. |
| 6 | Same character, different silhouettes | PASS | Same head anchor in every phase. All silhouette pairs are within the limits. P1-P3 body-only is 0.674 against 0.700. |
| 7 | Nothing broken or stray | PASS (my 4x zooms) | No floating parts found. |
| 8 | Smooth motion | PASS | Owner-view runs show 0 dropped frames and 0 held parts, and the breath check passes. |

### Still weak (honest)
- **Detail (checkmark 4) is not at the kitsune's level.** Doubling the paths again would need hand-drawn work on the
  P2 hindwing eye panels, fur inside the P3 hole and the veil. I did not do it this round.
- **The compact knockout loses 53.7%** against a 55% limit. A later change that makes P3 darker or lower could fail it.
- **P1's drinking reads at panel size, but only just.** The line is thin at about 230 px.
- **Fight CSS for `lg-deathmoth-foreR1` is not written.** The class exists, but no fight move targets it yet.
- This file is not committed, and the draft stays out of `RAID_ROSTER`.

## Round 3 (after review r5)

Backup before the round: `.scratch/apex-deathmoth/redesign-round2-backup-before-r3.svg`. Round 3 final copy:
`.scratch/apex-deathmoth/redesign-round3-final.svg`. Owner panel: `.scratch/apex-deathmoth/redesign/owner-panel-round3.png`.
Parts and assembly: `.scratch/apex-deathmoth/r3parts/` (`assemble3.py` puts the hand-drawn parts together).

### What the render shows, point by point
Images: 4x zooms of each phase (`zoom.mjs`), the owner-view phase panel (`phasepanel.mjs deathmoth`, colour, greyscale and
a 10x blur stacked), and the knockout check's arena shots.

1. **Hood removed.** Zoom P3 and owner panel P3: no hood, cowl or cone anywhere. The P3 head is the moth's own furred
   crown seen from above, bowed down over the skull, with half-shut ember slits under it and a pointed lower edge over
   the nose. The grey collar slides across the skull's brow as a ragged veil band with folds hanging at both temples.
   Antennae droop and sway (5.2 s and 5.9 s). Weak: at panel size the bowed head still reads a little like a fur cap
   sitting on the skull, not clearly a head bending forward.
2. **Skull spent only in P3.** Zoom P1 and P2: the chest skull is a fur pattern (same outline, mid browns at low
   opacity, no ink outline, no teeth, no bone white), shortened to end inside the hem. Zoom P3: the fur is torn open
   along that outline, curled flaps at the edges (several flutter), bone underneath.
3. **P3 skull face.** Zoom P3: no mouth oval or tongue; a faint blue glow in the throat; one small blue pinpoint per
   socket, no iris; brow bar merged into the cranium; upper and lower teeth uneven with broken ones; no palps on the
   cranium; the P3 wing eyes are gone; one jaw outline, talking on an uneven double rhythm (4.6 s and 1.7 s).
4. **P2 head acts differently.** Zoom P2: head tilted back 10 degrees, brows lifted and flared, round ember eyes with no
   slit, palps spread as mandibles (snapping loop), a shaded coiled proboscis under the face. Forelegs: open claws at
   mid height with a lunge loop. Weak: the claws strike out to the SIDES more than toward the viewer; the coil is small
   and its ringed end can still read as a little target. The purple wing eyes on the P2 lower wings still have slit
   pupils (the review's "cat-slit" note was taken as the head's eyes; these were not changed).
5. **Face from fur, V chest, values.** Zooms: brows are tufted masses with mid strands; crown tufts curved and varied (no
   zigzag, no owl-mask ridge, the nasal ridge removed); the chest tapers to a V. Blur row: P3 the skull is the only big
   light mass (veil mid grey, cloak and wings darkened). P1: the book was toned down twice and the head given a warm
   rim, but in the blur row the BOOK is still the lightest mass, not the head. That item is not met.
6. **Detail and strays.** 734 paths (target 728+). Added: three-value tufts on body, head and P3 head (65 hand-placed),
   scale rows on the P1 and P3 wings. Removed: rivet dots, the wing drop cap, the parchment "ears", the marginal spots,
   the gold-lidded P3 wing eyes, a stray P3 line at the jaw. 4x zooms: nothing floating or cut found.
7. **Idle.** P3 veil sway (rotate, 5.4 s) and fur-flap flutter present; 39 idle loops in the file.

### Checks (exact command, last line)
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` (no EBIKI_URL): `0 failure(s), 0 warning(s)`
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-joints.mjs`: `0 joint failure(s), 16 boss(es) warned, 3 not checked (no head wrapper)` (no deathmoth line among the warnings)
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs`: `0 idle breath failure(s)`
- `KO_VERBOSE=1 EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-ko-hold.mjs deathmoth`: `0 ko hold failure(s), 11 s`;
  compact arena 53.7% lost (limit 55%; round 2 was 53.7%), full arena 22.2%. Kept under the limit by lifting the P3
  head group 5 units, flattening the P3 cloak hem and making the veil and cloak lighter where the tag covers them.
- `node dev/legends-gallery/silhouettes.mjs deathmoth`: P1-P2 0.591 (0.671), P2-P3 0.570 (0.863), P1-P3 0.684 (0.699): `PASS (every pair within the kitsune's)`
- body-only (`--hide='.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts'`): P1-P2 0.578, P2-P3 0.570, P1-P3 0.667 (0.700): `PASS (every pair within the kitsune's + 0.05, P1-P3 + 0)`.
  P1-P3 first failed (0.763) once the hood was gone; fixed by taller P1 wing tips and wider-flaring P3 cloak edges.
- `npx vitest run src/features/legends/art.test.js src/features/legends/raidDrafts.test.js`: `Tests  153 passed (153)`
- Owner-view smoothness (`smooth-owner.mjs deathmoth <1|2> <bake|nobake>`): 1x bake 183 presented, 0 late, 0 dropped,
  0 held of 51 parts; 1x nobake 188/0/0/0; 2x bake 185/0/0/0; 2x nobake 188/0/0/0.

### Checkmarks (judged as the owner would)
| Item | Verdict | Why |
|---|---|---|
| Every phase interesting | PASS (weak P2) | P3 fur tears open on a bone skull under a veil; P2 rears back, eyes blazing, mandibles snapping; P2's strike reads sideways |
| Phase feel | PASS | three moments: reading, rearing to strike, bowed over the revealed skull; holds in greyscale |
| Clarity | PARTIAL | P3 skull is the one light mass; P1 book still outshines the head in blur |
| Detailed, better than the chosen version | NOT JUDGED BY ME | needs the independent reviewer beside the chosen version |
| Threat | PASS | big, wide, claws out in P2, death's head in P3 |
| Same character, different silhouettes | PASS | numbers above |
| Nothing broken or stray | PASS | 4x zooms, check-art, joints, ko hold |
| Smooth motion | PASS | owner-view numbers above, breath check |

Still weak: P1 value order (book brightest), the P3 bowed head reading partly as a cap, P2 claws striking sideways, P2
wing eyes still slit-pupilled, and the small coil can read as a target. Not committed.
