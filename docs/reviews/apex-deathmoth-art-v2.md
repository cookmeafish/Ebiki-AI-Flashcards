# Death's-Head Moth (draft apex): art v2, artist's report

Drawn by hand from `docs/reviews/apex-deathmoth-concept-v2.md` (2026-12-07). Nothing is committed.

## Files
- Live drawing: `public/assets/legends/raids/deathmoth.svg`. It is built from hand-written parts in
  `.scratch/apex-deathmoth/v2art/parts/`, joined by `assemble.sh`, which only concatenates text.
- Fx: `src/features/legends/fx/deathmoth.jsx`. The 'eat' effect is a placeholder; the knockout hold is real.
- Backups:
  - the start: `.scratch/apex-deathmoth/v2art/start.svg`;
  - rounds: `round1/`, `round2/`, `round3/` (svg plus fx).
- Renders, all in `.scratch/apex-deathmoth/v2art/`:
  - owner-view panels: `round2/panel.png`, `round3/panel.png`;
  - kitsune panel: `round2/kitsune.png`;
  - greyscale and greyscale-blur, each beside the kitsune: `round3/grey.png`, `round3/blur.png`.
- Silhouettes: `.scratch/silhouettes/deathmoth/silhouettes[-nobg].png`.
- Knockout look: `kocheck.mjs` takes a shot of the real arena.

## Rounds
1. **First assembly.**
   - Problem: in P3, a fur root and the neck crossed over the skull crown and read as a band or hat.
   - Fix: the root moved behind the right temple, and the neck now leaves from there.
   - The dead head was turned 28 degrees so it hangs limp to the right; before, it sat upright.
2. **Skull and silhouette.**
   - The skull was scaled 1.06 from its jaw, so the crown fills the dark thorax dome. The dome had framed it like headwear.
   - The P3 hindwings were turned down and out from their roots, because the body-only P2-P3 pair failed at 0.671.
   - The knockout wings were reduced from 20 to 9 degrees: at 20 they clipped the top edge in P2 (check-art CUT FAIL).
3. **Casing and head.**
   - The P3 split sheets now start at cheekbone height, not at the skull's temples. Before, they hugged the crown like a hood edge.
   - The knockout head tilt was removed: check-joints reported the head leaving the body by 11.9 units at 22 degrees and 3.8 at 7 degrees.

## Sheet items: what the render shows (`round3/panel.png`, `round3/grey.png`, the 4x crops)
- **One neck root (60,36):**
  - P1 and P2: the head sits on a short furred neck over the collar.
  - P3: the neck leaves from behind the skull's right temple (about 72,44), not exactly from (60,36). This is a deliberate change so it never crosses the skull.
- **P1 (drinks the book):**
  - low delta of sepia forewings, with the bite notch on the left and a burnt edge on the right;
  - head upright, with kidney compound eyes and amber-ringed pseudopupils looking at the player;
  - the proboscis runs down into the open book, with green beads climbing it;
  - the top script line fades as it is drunk;
  - the left claw is on the page and the right claw (foreR1) on the right edge.
  - The skull is hidden: the grey casing covers the chest.
- **P2 (shrieks):**
  - forewings flung up into a V, tips at about (-12,-12) and (132,-12);
  - oxblood hindwings with the two eyes open, the left one higher;
  - the head is raised, with the frons underside, an open dark mouth, palps flared up beside it like fangs, and pupils wide;
  - the casing strains along a taut seam with radiating creases, and a torn end flutters;
  - the left leg clutches the shut book; the right leg lunges, its claw crossing the right edge.
  - The skull is hidden.
- **P3 (the reveal):**
  - the casing has split and its two sheets peel aside;
  - the chest is an insect skull: chitin plates, sutures, heavy brow plates, black sockets with blue pinpoints, nasal slits, cheekbones, mandible plates, and uneven fangs with a talking jaw;
  - the head that drank and shrieked hangs dead off the right shoulder: eyes without pupils, slack palps, trailing antennae, and the last green bead still in the hanging proboscis;
  - the book falls shut at low left; the right claw tears the right sheet.
  - The dead head looks like the same head: the same outline, frons and eyes, darker.
- **Banned words:** grep over the svg and fx finds 0.
- **Structure:**
  - lg-p1, lg-p2 inside lg-p12, lg-p3; the lg-in entrance (wings); the tinted part var(--lg-tint, #4dff96).
  - Every lg-deathmoth-* wrapper from the start file is present, including foreR1, jaw and tufts. casing is added.
  - SMIL is only animateTransform and animateMotion.

## Checks (on the live file, EBIKI_URL unset, dev server 3001, Playwright's bundled Chromium)
| Command | Last line |
|---|---|
| `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` | `0 failure(s), 0 warning(s)` |
| `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-joints.mjs` | `0 joint failure(s), 16 boss(es) warned, 3 not checked (no head wrapper)` (it checks every boss; deathmoth is not in the warned list) |
| `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs` | `0 idle breath failure(s)` |
| `KO_VERBOSE=1 EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-ko-hold.mjs deathmoth` | `0 ko hold failure(s), 12 s` (full arena 17.1% lost; compact 46.0% lost) |
| `node dev/legends-gallery/silhouettes.mjs deathmoth` | `PASS (every pair within the kitsune's)`: P1-P2 0.473, P2-P3 0.598, P1-P3 0.543 |
| same with `--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts` | `PASS (every pair within the kitsune's + 0.05, P1-P3 + 0)`: P1-P2 0.473, P2-P3 0.605, P1-P3 0.530 |
| `npx vitest run src/features/legends/art.test.js src/features/legends/raidDrafts.test.js` | `Tests 153 passed (153)` |
| `smooth-owner.mjs deathmoth` at 1 and 2, bake and nobake | 185 to 194 frames presented, 0 dropped, 0 parts with held frames, 0 slowBig. The proboscis bead's 29 px step is its loop wrapping while scaled to 0, so it is invisible. |

Dev server note: its `import.meta.glob` for `abilities/index.js` and `fx/index.js` was stale, so the new files were not seen. I touched both files (no content change) before the final checks. Every check above ran after that.

## Checkmarks, judged as the owner would
1. **Phase feel: PASS.** Each phase is a different moment and holds in greyscale: drinks, shrieks with the eyes opening, cracks open as a skull with the head dead.
2. **Interesting: PASS, leaning weak.** P2's eyes opening and P3's skull with the dead head are real "what is that" moments. P2's head, though, is raised rather than clearly snapped back 25 to 30 degrees.
3. **Clarity: PASS.** One figure in every phase, and P3 (the skull) is the clearest read when blurred. P3 is smaller in the frame than P2.
4. **Better than the chosen version and equal to the kitsune: FAIL (my judgement).**
   - It is cleaner and more coherent than the start file.
   - Beside the kitsune it fills less of the frame, has lower value contrast, and fewer small decisions per area.
5. **Threat: weak PASS.** P2 (V wings, lunging claw) and P3 (skull) read as threats. P1 reads calm and stately rather than dangerous, which fits the concept but is the least threatening.
6. **Same character, different silhouettes: PASS** on every number. Body-only P2-P3 (0.605) passes only with the tool's 0.05 margin; it is above the kitsune's raw 0.591.
7. **Nothing broken or stray: PASS** at 4x: no floating parts, and the dead head is joined by its neck.
8. **Smooth motion: PASS:** no idle drift, check-idle-breath is clean, and the owner-view measurement is clean.

## Weak list (honest)
- **Clothing read:** in P1 and P2, the grey casing under a pale fur collar can read as a grey garment with a fur collar. That is the riskiest read against the "never headwear or clothing" intent. No hood is visible.
- **P2 head:** it is raised, not foreshortened back. The long brown throat reads like a pillar.
- **Size:** the figure is smaller in frame than the kitsune, and P3 is narrower than P2. Its impact comes from the skull, not from scale.
- **Knockout:** the compact arena loses 46% (the check allows 55%, the sheet's budget is 30%), because the body and casing column runs to y 123. There is no knockout cinematic yet; the hold only lifts the wings, tips the skull and shuts the jaw.
- **Missing pieces:**
  - The 'eat' effect is a placeholder.
  - The i18n keys `lg_fx_eat` and the bookworm floater do not exist yet, so abilityfx.test will fail until they are added. That was out of scope.
  - There is no impact/bosses style for deathmoth.
- **Not looked at:** the round 3 owner panel looked identical to round 2 at panel size; it may have been served from the snapshot cache. The round 3 casing change was checked in my own 4x renders instead.

## Round 4 (after the coordinator's NOT-done look)

All of it was drawn by hand in `.scratch/apex-deathmoth/v2art/parts/`. The backup is `.scratch/apex-deathmoth/v2art/round4/`, which holds the svg, the fx, the parts, `panel.png`, `grey.png`, `blur.png`, `grey-final.png`, `color-final.png` and `smooth/*.json`.

| # | Item | Done | Verdict |
|---|---|---|---|
| 1 | Insect body, no garment, no collar ring | The thorax is now a furred moth thorax: three fur values, combed tufts, tegulae. A segmented hawkmoth abdomen sits behind it: black rings over ochre side patches, a blue-grey dorsal stripe with segment ticks, fur at each segment edge. The silk is only strands: loose bundles binding the thorax in P1, taut lines in P2 with one snapped and whipping, torn bundles hanging off both shoulders in P3. The slab is gone. The collar is now two separate patagia fur lobes. | PASS. It reads as a moth, not a person in a bag (panel + greyscale). |
| 2 | Head: dark glossy compound eyes, palps, menace | The P1 eyes are big dark domes. They have facet hatch, a sky glint, and a black pseudopupil with a faint amber halo that drifts toward the player. The frons is a narrow strip of dark fur, the brow tufts slant down to the middle, and the palps are furred. | PARTIAL. It is insect and watching, but at panel size the head is small and dark: the menace reads only up close. |
| 3 | Wing patterning, fill the frame | Every wing has mottle blobs in four values, a pale wavy band, a black wavy band, and ochre and black hindwing margins. The base values went up one step so they hold in greyscale. The whole figure is scaled 1.05 about (60,62). 1.08 cut the knockout wings at the clip edge, so the knockout wing spread dropped from 9 to 4 degrees and foreR1 from 14 to 9. | PARTIAL. The wings are patterned now, not cardboard, but they are still flatter than real hawkmoth wings. The frame fill is still below the kitsune's: she fills it with tails and aura, the moth is a narrower shape. |
| 4 | P2 shriek | The head is thrown back and twisted: the underside and throat fur show, the mouth is open with a red gullet, and the palps fling out sideways like fangs and shake. The proboscis uncoils out of the mouth, with pulsing sound arcs. The lunging claw is redrawn larger and foreshortened, with four hooks toward the viewer (x stays at or under 137.6 inside the clip). The wing eyes are kept. | PASS on the action. The head is still small compared with the wings. |
| 5 | P3 insect skull, dead head, no slab | The skull is faceted chitin plates: a crown plate, temple and cheek plates, the far side a value darker, sutures. It has heavy slanted brow plates, deep slanted sockets with a facet rim and one pulsing blue point each, a keel and breathing slits, and mouthparts made of a lip plate and two hooked mandibles that work. There are no teeth. The dead head is the P1 head itself at 0.95 scale: same eyes, frons, crown and slack palps, lit one value below the skull, with filmed eyes and no pupils. The abdomen now fills the area under the skull. | PASS on the drawing. The dead head reads as a grey moth head, but at panel size its link to the P1 head is weaker than up close. |
| 6 | Contrast, P3 clearest | The wing and thorax base values went up one step. In greyscale the P3 skull is the clearest element of the three phases. | PARTIAL. Beside the kitsune the moth is still darker overall: she is white figures on dark, the moth is mid-brown on dark. The P3 hindwings almost vanish in greyscale. |

**Checks** (on the live file, no EBIKI_URL set):
- check-art: 0 failures, 0 warnings. A P1 silk strand ended past the thorax, so I shortened it.
- check-joints: 0 failures, and the deathmoth is not among the warned bosses.
- check-idle-breath: 0.
- check-ko-hold: 0.
- Silhouettes, full: P1-P2 0.447, P2-P3 0.574, P1-P3 0.514. PASS against the kitsune's 0.671 / 0.863 / 0.699.
- Silhouettes, body only: 0.446 / 0.579 / 0.501. PASS.
- vitest (art + raidDrafts): 153 passed.
- smooth-owner at 1x and 2x, baked and unbaked, 4x throttle: median 16.7 ms, 0 dropped.

**Still weak, honestly:**
- The P1 head is too small and too dark to carry the menace at panel size.
- The overall value is darker and muddier than the kitsune.
- The P3 hindwings are lost in greyscale.
- The frame fill is below the kitsune's.
- This is not yet "better than the kitsune". A further round should enlarge the head about 1.2x on its root, lighten the P3 hindwings, and add rim light along the wing and thorax edges.

**i18n**: the fx floater uses `lg_fx_eat`. The locale files are outside this task's files, so I did not add the key. It is still needed in all four locales.

## Round 5: working through the independent review's fix list (docs/reviews/apex-deathmoth-review-v2.md)

Everything was drawn by hand in `.scratch/apex-deathmoth/v2art/parts/`. The backup is `.scratch/apex-deathmoth/v2art/round5/`, which holds:
- the live svg, the fx and the parts;
- `pat/`;
- `panel.png` (the owner-view Phase drawings panel);
- `color.png`, `grey.png` and `blur.png` (the moth over the kitsune);
- `smooth/*.json`.

I kept the silhouettes, the P2 wing eyes, the book with its drop cap, the green bead, and the head-on-top / skull-in-chest construction.

| # | Fix-list item | What was drawn | Verdict on the render |
|---|---|---|---|
| 1 | Kill the bee | The striped abdomen and the blue-grey centre plate are gone in every phase. The abdomen is now a tapered umber body, `#3a2a1f`, with sepia fur. Ochre side patches sit half under ragged fur that overhangs each segment edge, so there are no ruled bands. A soft sepia sheen runs down the back. It is posed per phase: P1 tucked, P2 curled forward and foreshortened (rotate -7, squashed), P3 hanging lower. | PASS. In `panel.png` it reads as a furred moth body. The ochre peeks out at the sides as hawkmoth patches. |
| 2 | Silk, not sticks | Every grey rod is gone. In P1 and P2 two broad, irregular, translucent sheets lie diagonally across the chest only: `#5f5a66` / `#57525f`, folds `#8d8794`, shade `#3e3a45`, ragged hems with fine threads. In P2 the same sheets carry radiating strain creases, a taut stitched seam and one fluttering torn end. | PARTIAL. They now read as cloth or silk, but because the two sheets cross they still form a broad grey X at panel size. |
| 3 | P3 split for real | Behind the skull, thorax fur now frames the cheekbones and closes under the open jaw, so the skull sits IN the chest. Two torn sheets hang from the shoulders, peeling outward and sagging, with lit zig-zag torn edges and loose threads. They replace the dangling strings. | PASS. |
| 4 | P3 skull menacing | The jaw is open. There are seven uneven upper fangs (one broken to a stub, one missing) and four lower fangs on a lower lip plate. Two hooked mandibles work at the sides. There is a blue glow deep in the throat and no smile line. The sockets are angular, deep and slope in and down to the middle, with facet hatching round the rims and small blue pinpoints set low. The cranium is cut into sharp sutured plates on a crest. | PASS. It is the most menacing thing in the set, and it holds blurred. |
| 5 | P2 threat display | The tongue and the white tusks are gone. The head is rotated -18 and shows a pale ridged underside of the frons over a dark mouth gap. The dark furred palps flare round the mouth like hooked fangs and shake. The kidney eyes are narrowed, with wide ember-ringed pupils. The proboscis shoots out straight with one kink and quivers, and sound rings come off the mouth. | PARTIAL. It is no longer cute, and the open mouth and flared palps read. The "snapped back" angle reads more as a tilt than a throw, and the head is still small beside the V of wings. |
| 6 | P3 dead head = P1 head | It is built from the P1 head itself: the same kidney eyes and facets, frons stripe, brow tufts, crown and palps. The values are dulled one step, there are no pupils, and a pale film covers the eyes. It hangs at 122 degrees from a neck stretched out from behind the skull's right temple, swings slowly, and its antennae trail down. The proboscis hangs straight behind it with the green bead. | PARTIAL. Up close it is clearly the P1 head lolled over (`round5` crop). At panel size it is a busy mid-brown knot beside the wing tip, and the proboscis is mostly hidden behind it. |
| 7 | P1 head without goggles | The eye masks are gone. The compound eyes are kidney shapes in the head's own outline: brown, with facet hatch and a warm rim band on the inner edge. The pseudopupils are slit-shaped with a thin ember ring. The frons stripe is lighter, the palps are furred with no white tips, and the head is scaled 1.12. | PASS. In `blur.png` the P1 face is the brightest spot, above the book. |
| 8 | P1 drinking | The page values are one step down. The top right-page line is faded almost away, the lines nearest the tube are darkened, and two green ink trails with droplets run from the letters to the tube tip. The fading-line animation is kept. | PASS. |
| 9 | P2 lunge leg | The ball is replaced by a real segmented foreleg. The femur leaves the shoulder; the tibia is thick and hairy with three cream sickle spines; three tarsal segments swell toward the viewer; two open sickle claws pass the frame edge (x up to 136). | PARTIAL. It reads as a leg with claws, but at panel size it is a thin dark line over the right wing, not a big foreshortened lunge. |
| 10 | P3 book and stray shape | The grey shell shape (a page fan) is removed, and the book lies shut low left under the left foreleg's claw. The right foreleg now reaches up and hooks its claws into the right sheet's torn edge, dragging silk threads out. | PASS on the book. PARTIAL on the tearing claw: it is crowded by the dead head. |
| 11 | Wings | The ruled ledger lines are removed from every forewing in every phase. Each forewing now has dark marbled veining, a pale stigma spot ringed in black, and scattered scale dashes in three values, on top of the earlier mottle, wavy bands and bite and burn edges. The right wings carry them mirrored. | PARTIAL. There are no ledger lines left and the marbling shows, but the wings still look flatter and less rich than real hawkmoth wings. |
| 12 | Motion | See the checks below. `check-idle-breath` does cover the draft: it loads `RAID_ART`, which includes the drafts. I proved it by serving a copy with a planted whole-figure bob through `BREATH_SVG_DIR`, and it FAILED on deathmoth in all 3 phases; the real file passes. | PASS on the measured checks. I did not watch the real asset view frame by frame myself beyond smooth-owner. |

**Checks** (on the live file, no EBIKI_URL set):

| Check | Result |
|---|---|
| check-art | 0 failures, 0 warnings |
| check-joints | 0 failures; deathmoth is not among the warned bosses |
| check-idle-breath | 0 failures |
| check-ko-hold | 0 failures |
| Silhouettes, full | P1-P2 0.445, P2-P3 0.588, P1-P3 0.478. PASS (kitsune 0.671 / 0.863 / 0.699) |
| Silhouettes, body only | 0.441 / 0.590 / 0.466. PASS. P2-P3 has the smallest margin: the limit is 0.641 |
| vitest (art + raidDrafts) | 153 passed |
| smooth-owner, 1x and 2x, baked and unbaked, 4x throttle | median 16.7 ms, p95 16.7 ms, 0 dropped |

**Beside the kitsune** (`color.png`, `grey.png`, `blur.png`): the moth is still clearly darker and lower in contrast. She is light figures on dark; the moth is mid-brown on dark. Only the P3 skull matches her clarity.

**Honest overall verdict for round 5:** much nearer the brief than round 4. The bee read is gone, and so are the straps, the cute grin and the friendly skull. It is still NOT kitsune level. What is left:
- the low overall value;
- the small P2 head and thin lunge leg;
- the busy dead head at panel size;
- the crossing sheets still forming an X.

## Round 6 (2026-12-07): the coordinator's six points

All drawn by hand in the parts; backups in `.scratch/apex-deathmoth/v2art/round6/` (parts-start, parts, pat, svg, fx, panel, colour/grey/blur beside the kitsune, check logs, smooth runs).

| # | Point | What changed | Verdict |
|---|---|---|---|
| 1 | P2 head small, reads as a mask or a dog's muzzle | P2 head redrawn and scaled 1.3x on its root (60,12), tipped back: we look up at the furred underside with a central ridge, crown fur bristling behind it. The pale frons and muzzle are gone. A big black mouth gap with a pale lip and a dark red throat. Palps flared outward 22 degrees round the mouth as pale-edged fangs. Eyes are hard narrowed ember crescents (stroke 1.6) under brows dragged down. Antennae thrown back further. Shriek rings moved outside the head. | Better: a big dark hole in the face, readable when blurred. Still weak: at panel size the head can read as a hollow helmet or bucket rather than a screaming insect face. The jaw underside is not strongly lit. |
| 2 | Value: darker and lower contrast than the kitsune | Wing fills lifted two steps (forewing #8a633e to #bb8f62, hindwing #932a37 to #a8323f, P3 wings to match). Thorax #523a28 to #76563c; abdomen base #3a2a1f to #544030. Rim light on the wing leading edges (#f3d8a8, pink on the hindwings) and on the lit shoulder and flank. P1 face lifted: frons #c4a27a, parting #f4e2be, brighter eye rims. | Partial. In greyscale and blur the figure is still clearly darker than the kitsune in every phase. Brightest focal: P3 skull is clear; P2 is the mouth contrast; P1's face is only a small light patch. |
| 3 | Wings are flat boards | The ruled ledger lines on the P3 forewings are removed. Every phase gets soft lighter scale patches near the leading edge and a darker patch toward the base. The P1 forewing gets a dark wavy band with a pale scale band outside it. Bite notch kept. | Better form, with a hawk-moth band on P1. P2 and P3 do not have the wavy band. |
| 4 | The silk sheets make an X | Sheet B redrawn higher and shorter: it now runs across the upper right shoulder and ends in a torn, draping tail at about (87–93, 55–64), instead of crossing to the centre. Folds and hem threads redrawn to match. | The X is broken in P1 and P2. |
| 5 | P2 lunge leg too thin | A furred underlayer about 6 units wide with standing hair under the femur and tibia. The tarsus and claws are scaled 1.22x about the claw tip, so they swell toward the viewer. | Thicker and reads as reaching out. The scale is held about the tip so the knockout still fits the clip. |
| 6 | P3 dead head reads as a separate blob | The head now hangs upright with its face to the viewer (rotate 28, scale 1.1): frons, dull hatched eyes and palps are visible. A thicker, lighter neck with a lit top edge and a fur collar at the join. Antennae trail down. | Face and neck read in a zoom. At panel size the neck reads partly as a horn off the skull. |

Kept from round 5, as asked: the P3 skull with the open fanged jaw.

### Checks (live file, no EBIKI_URL)
- check-art (deathmoth): 0 failures, 0 warnings. One knockout cut appeared (the enlarged tarsus) and was fixed by scaling about the claw tip. One overdraw warning (the pale wing band) was fixed by shortening the stroke. The full all-boss run did not finish inside the time limit and was not used.
- check-joints: 0 failures; deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold: 0 failures.
- Silhouettes, full, deathmoth vs kitsune: P1-P2 0.448 / 0.671, P2-P3 0.550 / 0.863, P1-P3 0.485 / 0.699. PASS.
- Silhouettes, body only, deathmoth vs kitsune: P1-P2 0.444 / 0.626, P2-P3 0.551 / 0.591, P1-P3 0.474 / 0.700. PASS. P2-P3 is closest to its limit.
- vitest art + raidDrafts: 153 passed.
- smooth-owner, 4x CPU throttle: median 16.7 ms and 0 dropped frames in every run (1x and 2x, baked and unbaked). Late frames: 0 / 1 / 0 / 4. No held parts.

### Honest verdict
Real progress on points 4 and 5, and on 1 and 6 when zoomed in. Point 2 is the weakest: beside the kitsune the moth is still darker and lower in contrast, and P1 has no strong bright focal. The P2 shriek needs another look at panel size, because the head can read as a hollow helmet. Not ready for the owner without another value pass.

## Round 7 (2026-12-07): the coordinator's three points

Drawn by hand in the parts. Backups are in `.scratch/apex-deathmoth/v2art/round7/`: parts-start, parts, pat, svg, fx, panel, colour/grey/blur beside the kitsune, check logs, smooth runs.

| # | Point | What changed | Verdict |
|---|---|---|---|
| 1 | P2 head read as a hollow bucket, helmet or hood | The round 6 P2 head is deleted. P2 now uses the P1 head itself, copied from P1: same wedge, kidney eyes with ember rims and black pseudopupils, frons and parting, crown fur, brow tufts. It is scaled 1.35 on its root, tilted back 9 degrees and foreshortened (scale y .88). The shriek sits BELOW the face: a dark open mouth with a pale lip and a red throat, both palps splayed wide as pale-edged fangs (animated), and the proboscis shot out of the mouth. Shriek rings sit beside the mouth, and the antennae are raised to clear the bigger head. | On the panel it is the same moth, mouth open below its face. The two eyes and the face's fur shape read at panel size. Weak: the tilt back is mild, and the mouth is smaller than the face, so the shriek reads more from the splayed palps than from the gape. |
| 2 | P3 dead head floated as a ball, top right | It now hangs beside the skull's right cheek: the P1 head turned toward us, tilted 35 degrees. The eyes are the same kidney shapes, clouded milky grey (the dead read). The frons, crown and palps are the P1 ones, dulled. The neck is a sagging fur stalk from the right shoulder, bowing down beside the skull into the head, lit on its outer edge. The proboscis hangs straight down with the last green bead. The antennae trail down. The whole stalk and head swing slightly about the shoulder. | Reads as the P1 face hanging dead beside the cheek, with the stalk visible. The cloudy eyes help most. |
| 3 | Value | Thorax lifted to #8a6848 and abdomen base to #68503a (both shared by P2 and P3). P1 face: frons #e0c294, wedge and eyes one step lighter, stronger eye highlights, brighter pseudopupil rings and catchlights. | In blur, P1's face is now a clear bright spot and P2's face is the brightest point with the dark mouth under it. Still darker overall than the kitsune in every phase. |

### Checks (live file, no EBIKI_URL)
- check-art (deathmoth): 0 failures, 0 warnings.
- check-joints: 0 failures; deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold: 0 failures.
- Silhouettes, full, deathmoth vs kitsune: P1-P2 0.441 / 0.671, P2-P3 0.568 / 0.863, P1-P3 0.488 / 0.699. PASS.
- Silhouettes, body only, deathmoth vs kitsune: P1-P2 0.437 / 0.626, P2-P3 0.570 / 0.591, P1-P3 0.476 / 0.700. PASS. P2-P3 is close to its limit.
- vitest art + raidDrafts: 153 passed.
- smooth-owner, 4x CPU throttle: median 16.7 ms, 0 dropped frames and 0 late frames in all four runs (1x and 2x, baked and unbaked).

### Honest verdict
P2 is now the same character screaming, and P3's dead head is the P1 face. Both were the round 6 fails. Still open:
- Overall value is below the kitsune.
- The P2 mouth could be bigger and the head tilted further back.
- P2 and P3 forewings still lack the wavy band.

## Round 8 (2026-12-07): review v3's 11-point list

Drawn by hand in the parts. Backups in `.scratch/apex-deathmoth/v2art/round8/`: parts-start, pat-start, parts, pat, svg, fx, panel, colour/grey/blur beside the kitsune, check logs, smooth runs, and `live/` frames of the asset view's live arena.

| # | Point | What changed | Verdict |
|---|---|---|---|
| 1 | P3 skull in the head's place, no neck root | Skull lowered 9 units, so its crown sits at about y 43. The P3 abdomen and the fur frame under the jaw moved down with it, giving a furred waist. A furred collar on the thorax at the root (60, 36) sits over the crown, with furred shoulder lobes either side of it. The thorax now shows round the crown. The old strap along the skull's right edge is gone. The dead head hangs from the root: a thick furred neck rises from the collar, bends right over the right wing root, then runs down outside the skull to the head beside the cheek. | Construction fixed: there is a neck root above the skull. Risk: at panel size the top of the neck arc reads a little like a handle over the skull. |
| 2 | P1/P2 head a cute round bug | New face in one source (`pat/face.txt`), used for P1, P2 and the dead head. A wedge narrowing to the palps. Kidney eyes that form the head's upper sides, with facet hatch and a dull sheen. Small black pseudopupils ringed in ember, no catchlights. A narrow frons with a pale parting. Two narrow furred palps closed like a snout. Seven separate crown tufts in three values, each a different size and lean. Longer fringes on the antennae. | P1 reads as a watching predator, not a toy. |
| 3 | Gold-banded abdomen says bee | New abdomen (`pat/abdomen2.txt`) in all three phases: umber and grey-brown segment plates, hand-drawn tufts at every join with a different rhythm each time, and light tips on a few. No yellow anywhere. | Fixed. |
| 4 | P2 head not snapped back | The new face, tilted 13 degrees and foreshortened 0.8. The pale underside of the snout shows. The palps are long blades flared up and out past the eyes, up to eye level. The open mouth sits below the face. | Better. Risk: the long pale palps can read as tusks or whiskers. The body under it does not rise. |
| 5 | P2 centre tangle, no clear lunge | Right foreleg redrawn as one lunge straight out from the shoulder in front of the wing: thick furred femur, a knee, a spined tibia, a tarsus swelling toward the viewer, and two big sickle claws hooking down past the frame edge. A subtle animated thrust. Sheet A is shortened to end on the chest with a ragged hem. The torn flutter end and the hand-like tip are gone. | Clear at panel size: one arm reaching at you. |
| 6 | Dead head a grey ball or goggles | It is the new face with dull colours: dark dull eyes with a faint film, no pseudopupils, frons lighter. Scaled 1.18, up from 1.05. It hangs tilted beside the skull's cheek. | Partly fixed. At panel size it is still a rounded mass with the frons stripe. The face reads at 4x zoom more than at panel size. |
| 7 | P1 casing like shoulder pads | Sheet A redrawn as a broad diagonal band from the left shoulder down to the right hip under the book, with a ragged hem. Sheet B is a second band with the same lean, lower round the waist, its torn end hanging. The right-shoulder pad is gone. | Reads as a diagonal sheet, with no X. |
| 8 | Stamped fur, a mask-like skull | The thorax and the patagia edge are redrawn as irregular tufts instead of the repeated scallop. Head and abdomen are covered by points 2 and 3. Skull: a ring of short facet ticks and a dotted facet line round each socket, fur tufts parting at the cheekbones, and mandible plates under the fangs. | Done. The cheek fur and mandible plates are partly hidden by the legs. |
| 9 | P3 wings flatter | Measured, not changed: the P3 forewing tips are already at y 24 to 28, inside the 14 to 30 asked for. P3's top (level wings) already differs from P2's V. | Not changed. |
| 10 | P3 left sheet a grey slab | Ragged torn hem, a strip hanging loose from it, a hole torn through the silk, and fold shading. | Done. |
| 11 | Watch the idle live | Captured the asset view's live arena in P1, P2 and P3 (clicking Next phase), 6 frames 0.3 s apart (`round8/live/`). Every phase animates in its figure area. Nothing broken, jumping or cut at the compact size. | Looked at frames, not continuous playback. The arena shows the untranslated keys `lg_ability_bookworm` and `lg_hud_bookworm`: the draft's i18n, outside this brief. |

### Checks (live file, no EBIKI_URL)
- check-art (deathmoth): 0 failures, 0 warnings. Two clip fails along the way were fixed: the P2 head top (lowered the head a little) and the dead head's swing past the right edge (head moved left 2 units, swing reduced).
- check-joints: 0 failures, deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold: 0 failures.
- Silhouettes, full, deathmoth vs kitsune: P1-P2 0.451 / 0.671, P2-P3 0.560 / 0.863, P1-P3 0.472 / 0.699. PASS.
- Silhouettes, body only, deathmoth vs kitsune: P1-P2 0.447 / 0.626, P2-P3 0.561 / 0.591, P1-P3 0.460 / 0.700. PASS. P1-P3 is under 0.700 as required.
- vitest art + raidDrafts: 153 passed.
- smooth-owner, 4x CPU throttle: median 16.7 ms and 0 dropped frames in all four runs. Late frames 1 / 1 / 0 / 1, no held parts.

### Honest verdict
P1 and the abdomen are the biggest step: no longer a cute bee. The P2 lunge is clear and P3 now has a real neck root. Still weak:
- The dead head at panel size: rounded, the face only clear when zoomed.
- The neck arc over the skull may read as a handle.
- The P2 palps may read as tusks.
- The overall value is still below the kitsune (unchanged this round).

## Round 9 (2026-12-07): new artist, the coordinator's four points

Drawn by hand in the parts (`80-head.part` for points 1 to 3; `10-wings.part`, `20-body.part`, `25-root.part`, `50-collar.part` for point 4), re-assembled. P1 untouched. Backups in `.scratch/apex-deathmoth/v2art/round9/`: start.svg, parts-start, pat-start, parts, pat, svg, owner-view panel, colour/grey/blur beside the kitsune, a 2x crop of the P3 head and a 4x crop of the P2 head, check logs, smooth runs.

| # | Point | What changed | What the owner-view panel shows |
|---|---|---|---|
| 1 | P2 palps read as tusks or whiskers, the round mouth as a goofy "ahh" | The long pale palps are gone. In their place two SHORT dark palps (#3a281b), hooked like fangs, hard against the corners of the mouth, with a thin lit outer edge and a pale tip; they still twitch (same speed as before). The round O is replaced by a jagged dark gape, wider than the snout and 1.2x the old mouth, with a torn zigzag rim, short bone-dark teeth (#b89c72, not white) on both lips and a deep red angular throat. The pale upper lip is gone and the snout underside is a step darker so it no longer reads as a lip. The face is foreshortened more (0.8 to 0.7 high) so the head reads tipped back. The proboscis is darker (it read as a tongue) and leaves from the bottom of the gape. The shriek rings are dimmer. Same face as P1 (same wedge, eyes, frons, crown). | A fanged dark maw under the P1 face, readable in colour, greyscale and blurred. Weaker: "thrown back" reads as a squashed face more than a head snapped back; the body does not rise with it. |
| 2 | P3 neck arc read as a bucket handle | The arch is deleted. The neck is now a thick furred stalk: it leaves the right collar lobe beside the skull's crown (a collar tuft laps over its root), runs DOWN and out at a slant, fatter in its middle where it sags, ragged fur on both edges, the fur under it hanging down. Its highest point is its root; it never rises over the skull. The swing pivot moved to the root (82, 44). | No handle. A furred band running from beside the crown down to the head. At panel size it is short (the head covers its lower half) and could still be read as a furred limb rather than a neck. |
| 3 | P3 dead head a rounded grey mass | The P1 face, hanging nearly upright off the stalk end (tilt -15 degrees instead of +35), crown toward the neck, snout down, scale 1.1. A step lighter than the wings (wedge #a8957c, frons #e4d4b8, fur tufts lifted), a thicker outline (1.9) to separate it from the hindwing. Eyes are the P1 kidney shapes in a dull dark grey with a milky film, no pupils, the hatch and sheen faint. The palps hang slack and slightly parted. Antennae flopped behind it, the proboscis with the last green bead straight down off the snout. | It reads as the moth's face: wedge, two kidney eyes, frons, snout. In greyscale it is a face, not a ball. Weak: at a glance the grey eyes can still read a little like goggles. |
| 4 | Overall value darker than the kitsune | Every wing and body fill lifted one step (11% toward white for mid values, 5% for darks, highlights untouched; the violet and gold wing eyes untouched). Rim lights on the lit (left) side made stronger: wing leading edges, thorax shoulder and flank, abdomen left edge (brighter, wider, near full opacity). | Brighter and warmer in every phase; the P2 and P3 wings now read as light tan. Still clearly darker than the kitsune (her white fur and gold corona are a different value scheme); the P1 head was not lifted, as P1 was to be kept. |

Kept: the P3 skull with its open fanged jaw, the P2 wing eyes, the P1 drinking pose and book, every `lg-deathmoth-*` wrapper and phase layer, SMIL rules (only animateTransform; no new animation, every edited one keeps keyTimes matching values and ending at 1).

### Checks (live file, no EBIKI_URL, agent server on 3001)
- check-art (deathmoth): 0 failures, 0 warnings.
- check-joints: 0 failures; deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold (KO_VERBOSE): 0 failures; full arena 19.8% of the held boss lost, compact arena 49.9% (limit 55%; the compact figure is the closest to its limit).
- check-moment-clip ran in 1 s with deathmoth named: it walks only the live roster, so this draft's moment frames were NOT checked by it. check-art's own clip check passed.
- Silhouettes, full, deathmoth vs kitsune: P1-P2 0.450 / 0.671, P2-P3 0.540 / 0.863, P1-P3 0.493 / 0.699. PASS.
- Silhouettes, body only: P1-P2 0.446 / 0.626, P2-P3 0.541 / 0.591, P1-P3 0.481 / 0.700. PASS (P1-P3 under 0.700).
- vitest art + raidDrafts: 153 passed.
- smooth-owner, 4x CPU throttle, dsf 1 and 2, baked and unbaked: median 16.7 ms, 0 late, 0 dropped frames, 0 parts with held frames in all four runs.

### Honest weak list
- P2 "head thrown back" is carried by foreshortening only; the shoulders do not rise. The shriek reads from the gape and fangs, not from the pose.
- P3 neck is short on screen; the head hides its lower half. It reads as a furred stalk, but nothing proves at a glance that it is a neck rather than a limb.
- P3 dead head eyes can still read faintly as goggles at panel size.
- Overall value still below the kitsune.
- The idle was measured (breath, smooth runs), not watched live in the arena this round.
- No independent review of round 9 yet.

## Round 10 (2026-12-07): review v4's fix list

Drawn by hand in the parts (`80-head.part`, `70-legs.part`, `10-wings.part`, `30-skull.part`), re-assembled. Backups in `.scratch/apex-deathmoth/v2art/round10/`: start.svg, parts-start, pat-start, parts, pat, svg, the owner-view panel, colour/grey/blur beside the kitsune, panel crops of each phase head (p1crop, p2crop, p3crop), a skull zoom (sk.png), check logs and smooth runs.

| # | Point | What changed | What the owner-view panel shows |
|---|---|---|---|
| 1 | P2 antennae float like eyebrows | Rebuilt inside the head group, rooted in the crown tufts at P1's roots, scaled back to their own length and swept back with the head. | Attached to the head at panel size and in the 4x crop. The left one leaves nearly level because of the head tilt, so the pair is lopsided. |
| 2 | Shriek under the face, a mouth in the neck | The P2 head was rebuilt as one unit. The P1 face is foreshortened (0.62 high) and tilted, with a pale U-shaped underside plate under it (keel, fur marks, shadowed far side): the head seen from below. The jagged gape sits INSIDE that plate, its top against the snout. The palps are short dark fangs growing from the plate on both sides of the gape and hooking in under it. The red gem is gone (the throat is near black). The proboscis is dropped in P2 to clear the centre. | One head, screaming with its own mouth: face, pale underside, fanged gape. The "thrown back" read comes from the visible underside; an in-plane tilt of 9 degrees adds lean. |
| 3 | P2 foreleg grows out of the maw | The femur now starts at (80, 55) from a dark furred coxa at the shoulder, under a lip of collar fur. The swing pivot moved with it. | The leg starts at the shoulder, right of and below the fang tip, clearly apart from the mouth. The gap is small (a few units). |
| 4 | P2 hindwing eyes read as smiling faces | The gold arc under each eye is removed. Each hindwing is redrawn as a lobed moth hindwing: an angled apex and a scalloped outer margin. The ochre and black margin bands follow the scallops and are broken by the veins. The colour is oxblood (#7a2b34, shadow #4a161d). The dark socket now blinks WITH the eyeball, so a blink leaves only a thin gilt line. The P3 hindwings got the same oxblood. | No smile: lobed oxblood wings with a lidded eye. Weak: the margin band still runs as a broad U below each eye. |
| 5 | P3 dead head upright and frontal, too bright, no antennae, neck reads as a casing strip | The head hangs three-quarter (narrowed 0.8, skewed) and tilted 40 degrees off the neck end, crown to the root and snout to the floor. It is one value under the skull's shadow side (wedge #7e6c56, frons #b6a382, eyes #3e352e). Two hooked antennae trail from the crown behind the head and down past its far side. The neck starts at the collar root (68, 41), runs over the right shoulder, then hangs down outside the temple to the crown. It is drawn as fur (ragged outline, short flicks in two values, fur hanging from its underside), with no long stripes. | The skull is the only light mass at the top. The head reads as a dead moth head hanging on its side, the neck as a fur mantle over the shoulder. Weak: at panel size the hanging head is a darker, busier shape and its face reads less instantly than the round 9 upright one. |
| 6 | P3 wing tips read as ears or horns | Each P3 forewing is rotated 10 degrees down about its root and scaled 0.92, so the tips sit at about y 35 instead of 24. | Level wings, a pinned look; the top corners are clear. Weak: the forewing tips are still pointed, so a viewer may still see ears. |
| 7 | Skull and face finish | The thick slanting brow bars are removed. Each socket now sits in a raised chitin rim with a band of fine facet cross-hatch, plus a thin light edge on its top. The stitch-like tick rings and the dotted line round the sockets are gone. P1/P2/dead eyes: the coarse 3x3 window grid became a finer facet hatch (12 lines per eye, thinner). P1 pseudopupils narrowed into slits fixed on the player. | Insect chitin rather than an angry Halloween brow, and still menacing (the angular sockets are kept). The finer eye facets read as texture, not a window. |

Kept: P1's pose, book and drinking action; the P3 skull and its open fanged jaw; the P2 wing eyes (violet slit, gilt lid); every `lg-deathmoth-*` wrapper and phase layer. All motion is animateTransform, with keyTimes matching values and ending at 1. No new loops were added; the antenna, fang and leg loops moved with their parts.

### Checks (live file, no EBIKI_URL, agent server on 3001)
- check-art (deathmoth): 0 failures, 0 warnings.
- check-joints: 0 failures; deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold (KO_VERBOSE): 0 failures. Full arena 19.5% of the held boss lost, compact arena 49.4% (limit 55%).
- Silhouettes, full, deathmoth vs kitsune: P1-P2 0.451 / 0.671, P2-P3 0.508 / 0.863, P1-P3 0.481 / 0.699. PASS.
- Silhouettes, body only: P1-P2 0.447 / 0.626, P2-P3 0.509 / 0.591, P1-P3 0.469 / 0.700. PASS.
- vitest art + raidDrafts: 153 passed.
- smooth-owner, 4x CPU throttle, dsf 1 and 2, baked and unbaked: median 16.7 ms, 0 late, 0 dropped, 0 parts with held frames in all four runs.
- Not run: check-moment-clip (it skips drafts, see round 9).

### Honest weak list
- The P3 dead head in three-quarter reads less instantly as a face at panel size than the round 9 upright one did; it now reads as "a hanging head" first.
- The P2 hindwing margin band still makes a broad U under each eye.
- The P2 antennae are lopsided (left nearly level).
- The P3 forewing tips are pointed and may still suggest ears to some viewers.
- Overall value is still darker than the kitsune.
- The idle was measured, not watched live in the arena, this round.
- No independent review of round 10 yet.

## Round 11 (2026-12-07): review v5's fix list

Drawn by hand in the parts (`70-legs.part`, `10-wings.part`, `20-body.part`, `25-root.part`, `50-collar.part`, `60-book.part`, `80-head.part`), re-assembled. Backups in `.scratch/apex-deathmoth/v2art/round11/`: start.svg, parts-start, pat-start, parts, pat, svg, the owner-view panel, colour/grey/blur beside the kitsune, phase crops, zooms of the P2 head and the P3 right side, check logs and smooth runs.

| # | Point | What changed | What the owner-view panel shows |
|---|---|---|---|
| 1 | P3 right foreleg a flat stick into the dead head | Redrawn as femur, tibia and tarsus, each tapering and overlapping at the joint, rooted in the cheek fur under the right cheekbone, climbing between the skull and the dead head. Sickle spines on the inner edge like the P1 legs. Two pale sickle claws hooked in the torn edge of the right casing sheet with silk strands dragged out. The dead head (with its antennae, proboscis and bead) moved 3 units right so the knee keeps a gap; it never touches the head. | A spined, jointed leg with a claw in the silk. Thin at panel size: it reads as a leg in the 4x crop, as a dark segmented line at panel size. |
| 2 | P3 forewings short stubs that read as ears | The forewings were re-fitted by hand (an affine per wing on the drawn wing) into a long, flat, nearly level pinned spread: tips at about x -16 and 136, leading edges at y 30 to 45, the root tucked behind the skull's upper edge so no flat end shows. Veins, scale marks and the oxblood edge are the wing's own. | A winged skull with a level spread across the middle; no points above the crown, in colour and blurred greyscale. |
| 3 | P3 fur cap on the crown, neck arcing over it | The three collar lumps and the shoulder lobes are gone, and the P1/P2 thorax is now P1/P2 only (in P3 the split chest IS the skull), so nothing sits on the crown. A ragged fur parting frames the temples and cheeks below the crown line (25-root, under the casing). The neck is new: short, furred, leaving the skull's right temple and dropping to the dead head, lit fur along its top, dark hanging fur below, swaying with the head (same loop, same pivot). | A bare skull crown. The neck reads as one short furred piece from the right temple to the dead head. |
| 4 | P2 head upright | The whole head (face, pale underside, gape, fang palps, antennae) tilts 27 degrees back and to the side about the neck, with the pale underside showing. | The head is cocked back and screaming. |
| 5 | P3 book a flat block | The P3 book is now the P2 book's drawing (red cover, gilt panel, inset, corner fittings, cream page edges, dark spine), turned onto its side and a value darker, plus scuffs, a rubbed corner and a spine crack. | The same book as P1 and P2, held shut by the left claw. |
| 6 | P2 lunge claw ends inside | The last tarsal segment and its claws are drawn 1.15x larger and turned down 12 degrees, so the claws cross the frame edge into the headroom. Larger failed check-art in the knockout pose (the leg swings out), so 1.15 is the most that fits. | The claws reach past the frame edge, toward the panel edge. |

Checks on the live file (agent server on 3001):
- check-art: 0 failures, 0 warnings.
- check-joints: 0 failures, deathmoth not warned.
- check-idle-breath: 0 failures.
- check-ko-hold: 0 failures. Full arena 19.9% lost, compact 49.3% (limit 55%).
- Silhouettes, full: P1-P2 0.422, P2-P3 0.516, P1-P3 0.452. Body-only: 0.418, 0.517, 0.443 (kitsune 0.626 / 0.591 / 0.700). PASS.
- vitest (art + raidDrafts): 153 passed.
- smooth-owner, 4x CPU throttle, dsf 1 and 2, baked and unbaked: median 16.7 ms, 0 late, 0 dropped, 0 parts with held frames in all four runs.

Still weak:
- The P3 right leg is thin and dark at panel size; it is clearly a leg only from close up.
- The P2 head tilt is in the picture plane, so it reads as a cocked head more than a head thrown backward.
- The P3 neck leaves the skull's upper right edge, so at a glance it can still read as a tail or handle.
- The P3 forewings are a re-fit of the old drawing, so their veins and marks are stretched a little.
- check-moment-clip does not cover drafts; the fight frames were not checked for cuts.

## Coordinator's checkmarks on round 11 (owner-view panel, 2026-12-07)
Judged on a fresh owner-view render of the asset view's Phase drawings panel (scratch panel11.png).
- 0 Every phase interesting: PASS. P1 drinks the book watching you; P2 shrieks, wing markings are eyes; P3 the chest is a fanged skull, the head hangs dead.
- 1 Phase feel: PASS. Three verbs, three silhouettes; P2 head reads cocked more than thrown back (weak).
- 2 Interesting, not soft: PASS. Nothing cute left; the P3 reveal is the WTF.
- 3 Clarity: PASS. One figure per phase; P3 skull the brightest mass. Weak: P3 can read as a winged-skull badge.
- 4 Detailed and beautiful: PASS, narrowly. Wings and the P3 book plainer than the kitsune's finish; overall value still darker than hers.
- 5 Threat: PASS. P2 fangs and lunge, P3 open jaw.
- 6 Same character: PASS. Same wedge head alive in P1/P2, dead in P3; silhouettes well under the kitsune's.
- 7 Nothing broken: PASS on the panel. P3 right leg thin at panel size.
- 8 Motion: PASS on measurement (idle-breath, smooth-owner, joints, ko-hold). Fight-moment clip not yet checked (no fx/impact files; check-moment-clip skips drafts).
Verdict: shown to the owner as a DRAFT. Still open: fight content (impact style, fx, texts), the fight-step checks, and the value lift.

## Fight content round 1 (2026-12-08)
Built the deathmoth's fight content without touching the art file.
- Impact style (`impact/bosses/deathmoth.js` + `.parts.jsx`): its own glyph (a torn page), its own colours (gold and oxblood) and its own parts. Hit: moth dust beaten off the wings. Crit: a big dust storm. Sharpen: a cut across the right wing. Strike: the proboscis uncoils and lashes, flicking ink. Heavy blow: the hindwing eyes open and glare, and it shrieks. Block: book covers slam shut. Shield: pages deflect. Second wind: pages drift down onto the heart. Assault: lunge + drain, so the proboscis drinks the heart.
- Knockout: 2.5 s. The wings beat as it fights the pin, then a storm of scales, then its pages whirl out, then a specimen pin drives in at 1.4 s with a ring, dust and falling pages. The `pinned` body move is unique to it. The hold: wings spread, book dropped, wing eyes shut, phase 3 skull dimmed.
- Bookworm `eat` (`fx/deathmoth.jsx`): a page is torn from the book (the position follows the phase) and drawn up into the mouth, crumpling as it goes, with a green bead climbing ahead of it. Then a green ring and three crosses for the heal. The figure gulps, the book is yanked, the proboscis tugs, and the jaw chews in phase 3. The floater `lg_fx_eat` is in all four locales.
- Entrance `lgMothFlight`: it darts in out of the dark like a moth to a lamp, then lands heavy.
- Fixes from the checks: the wings fill the frame, so wing beats are half a turn and half a fold (`wingT`). The head tilts on its neck, with smaller turns. In phase 3 the head wrapper stays still.
- Checks (deathmoth only): vitest 4436/4436, check-art 0 fail and 0 warn (it had 56 cuts before the wing fix), check-moment-clip 0, check-joints 0 warnings (it had 20), check-ko-hold 0 (the compact held KO keeps 79.5% of its pixels), check-idle-breath 0.
- Still weak:
  - In the compact arena the eat page is large next to the small boss.
  - The `-3` damage floater overlaps "Page eaten!".
  - The phase 2 heavy-blow glare eyes sit over the hindwing eyes but cover the book.
  - The knockout scales read as generic gold dust in phase 1.
  - Not yet judged by an independent reviewer or by the owner.

## Fight content round 2 (2026-12-08)
- Eat: the page is now sized from the box (max(10px, 12%) wide, about a third of before). It is torn out at the book (it tugs left, then right, then comes free), climbs the proboscis in three swaying steps while folding smaller, and crumples into the mouth. The green bead climbs ahead of it. Round 1 frozen frames all looked the same because freezing every animation hid the travel. Real-time series at 7 times (compact and full arena, phase 2) show the travel.
- The "-3 Page eaten!" overlap: it is one floater, one line. What crossed the "-3" was the green heal ring at the mouth. The ring is now smaller (20% of the box, scale 1.2), comes later (600 ms) and stays at the mouth, under the floater.
- Phase 2 heavy blow: the glare eyes open smaller (28 against 40) and further out (33%), and the beams that crossed toward the middle are hidden. The book stays readable.
- Knockout scales: the moth's own brown-grey paddle wing scales with toothed tips, plus torn hindwing-eye flecks (oxblood, a gold ring piece, a violet iris). The dust after the pin is brown-grey too.
- Boss name: the real fight (RaidRun, the test fight included) passes `t('lg_raidBoss_deathmoth')`. Only the dev sheet and the asset view's demo arena show the raw id, and they do that for every boss. Nothing changed.
- Shot: ?arena=deathmoth (the real knockout, compact and full) and the asset view's Impact moments in all three phases.
- Checks: vitest 4436/4436; check-art, check-moment-clip, check-ko-hold, check-idle-breath and check-joints all 0 failures. The compact held knockout keeps 79.5% of its pixels.
- Still weak:
  - The eat effect was proven only in phase 2 (the demo arena sits in phase 2). The phase 1 and 3 book and mouth spots are set but were not shot.
  - In the compact arena the page is small (about 10 px) and the scales read as specks.
  - In the phase 3 heavy blow the eyes sit over the cheeks.

## Fight content round 3 (2026-12-08)

The fixes from the independent fight review (docs/reviews/apex-deathmoth-fight-review-v1.md), in its order. Frames were shot as real-time series in the real arena card (the `?fx=` cell with the strike swapped in, damage 4/14/24 of 30 for the three phases). Sheets are in `.scratch/dmfight-r3/`.

1. The attack is now the proboscis. A new shared travel `tube` and impact `sip` were added to impact/assault.js and AssaultFx.jsx; both are additive, and the pair is unique.
   - A tube shoots out of the moth's mouth to the heart. The mouth is set per phase in `assault.from`; in phase 3 it is the skull's jaw.
   - The tube has an ink outline, an oxblood core and a gold thread.
   - It dips under the hearts row and rises into the heart from below.
   - The tip pierces the heart (a gold ring and a shrinking red glow). Red pulses then run back along the tube into the mouth, and the tube reels in.
   - The stock lunge page is gone, so nothing large crosses the HP bar or the name. BossArena passes `bh` and `phase` in the assault geometry.
2. The strike (hurt): the proboscis coils once out of the mouth and snaps out to the right, toward the hearts, with a gold barb at the tip. It stays inside the box and has no lime green.
3. Block: the double door is replaced by one book seen from the side.
   - It has a back cover, a striped cream page block, a rounded spine with gold bands, and an oxblood front cover with a gold skull that swings shut and slams.
   - In phase 3 it sits low at the right, at 0.75 size, clear of the skull's face.
4. Heavy blow:
   - Phase 1: the eyes open on the folded wings' lower edges.
   - Phase 2: the eyes sit over the drawn hindwing eyes.
   - Phase 3: there are no eye discs. The beams leave the skull's right socket.
   - The beams no longer point at the floor. Three beams fan from the eye on the hearts' side, level to up-and-right, toward the player.
5. Knockout:
   - The pin stays. The held pose redraws it on the art box (`::before` shaft and `::after` head, same angle and entry point). It shows only once the ko strike layer has gone, so there is never a second pin.
   - The jaw shuts: the cinematic and the hold both end at translateY(-10px).
   - The wing beat has a clear slam at 49 to 59% of the cinematic: a raise, then a hard flat sweep and a bounce.
6. Bookworm: `res.fxVars = { n: heal }` is set. The fx gets `demo: { eat: { damage 0, lives 0, n 1 } }`. The `lg_fx_eat` string is now "Page eaten! +{n}" in en, es, ja and zh, the same pattern as the Lich's escape.
7. Small fixes:
   - The sharpen page scraps are larger: 6 at 0.8, up from 7 at 0.45.
   - In phase 3, the Second wind heart rises from lower and stops under the jaw. This is a CSS override in the boss's own file.

Checks: full vitest is 276 files, 4436 tests, all passed. After the last edits, the legends and i18n tests passed (97 files, 1863 tests). With EBIKI_ONLY=raids/deathmoth, check-art, check-joints (no deathmoth warning), check-ko-hold, check-idle-breath and check-moment-clip all report 0 failures.

Still weak:
- The heavy blow's beams are hard to see beside the tube, which crosses the same region.
- The tube brushes the "Phase N" and "Page" chips on its way under the hearts.
- The block book is small in the compact arena.
