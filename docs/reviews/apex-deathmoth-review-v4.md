# Independent review v4: Death's-Head Moth draft (`deathmoth`), round 9 (2026-12-07)

Reviewer: a fresh agent that did not draw it and had not reviewed it before. Read first: CLAUDE.md "THE BIGGEST RAID
ART RULE" and "RAID BOSS CHECKMARKS", [raid-art-lessons](../raid-art-lessons.md),
[concept sheet v2](apex-deathmoth-concept-v2.md). The verdict below was written before reading
[review v3](apex-deathmoth-review-v3.md) or the artist notes; the v3 follow-up is the last section.

## What I looked at (agent server 3001, Playwright's bundled Chromium, muted)
All images in `/tmp/claude-1000/s/787807346055/scratchpad/dmrev3/` (scratch, not kept):
- `dm.png`, `kit.png`: the owner-view Phase drawings panel (`phasepanel.mjs`, 2x) for the deathmoth and the kitsune;
- `dm-grey.png`, `dm-blur.png`, `dm-greyblur.png` and the kitsune's copies;
- 4x crops: `p1head.png`, `p1book.png`, `p2head.png`, `p2antennae.png`, `p2wingeyes.png`, `p3skull.png`,
  `p3dead.png`, `p3right.png`, `p3left.png`;
- `arena-sheet.png`: the asset view's live arena (compact fight card), 4 moments 0.7 s apart in each phase.

Checks run: `check-idle-breath.mjs` (EBIKI_ONLY=raids/deathmoth): 0 failures. `check-art.mjs` (same filter):
0 failures, 0 warnings. `silhouettes.mjs deathmoth`: full 0.450 / 0.540 / 0.493 (kitsune 0.671 / 0.863 / 0.699),
body-only 0.446 / 0.541 / 0.481 (kitsune 0.626 / 0.591 / 0.700): PASS. Not run: `check-smooth.mjs`, the frame-rate
measurement at 1x/2x baked and unbaked, `check-joints`, `check-moment-clip`, `check-ko-hold` (no fx or impact files yet;
those belong to the fight step). Not compared side by side with the r6 file.

## Verdict table
| # | Item | Result | Why (image) |
|---|---|---|---|
| 0 | Every phase interesting / WTF | **PASS for P3, FAIL for P2** | P3 (`dm.png`): the chest IS a fanged skull and the head that drank hangs dead beside it. A real "WTF IS THAT THING". P2 (`p2head.png`): the wings and hindwing eyes open and a maw gapes, but the moth's own face is the SAME face as P1 (same eyes, same frons, not snapped back, no underside showing). The shriek happens in a separate black hole under the face, so the moment reads as "a mouth opened in its neck", not as the moth shrieking. Action yes, a clear readable moment no. |
| 1 | Phase feel | **PASS (weak in P2)** | Greyscale (`dm-grey.png`): low delta / wide V with discs / skull with flat-ish spread: three different moments, three verbs. Weak point: the head's expression never changes between P1 and P2 (`p1head.png` vs `p2head.png`), unlike the kitsune's wink, snarl and serene face. |
| 2 | Interesting | **FAIL (P2)** | P3 delivers. P2's WTF is spent on a muddled centre (see 3) and the hindwing eyes read soft: red round discs with a gold lid above and a gold arc below make a smiling face, and the blink frame looks like a pair of lips (`arena-sheet.png`, row 2, frame 4; `p2wingeyes.png`). Soft or cute fails. |
| 3 | Clarity | **FAIL (P2)** | P1 reads in a second (moth drinking a book). P3 reads in a second (skull) and is the brightest mass (`dm-greyblur.png`). P2's centre piles up the face, the maw, a red gem-like tongue, the collar, the casing, the shut book and the lunging leg in one small area (`p2head.png`); blurred, it is a dark hole among discs. The lunging foreleg starts INSIDE the bottom of the maw and runs right, so it reads as a pole or a tongue coming out of the mouth, not a leg. P3 also has a second light mass of nearly the skull's value: the dead head (`dm-greyblur.png`), and its wings angle UP at the top corners, so blurred P3 reads as an eared/horned skull rather than a pinned specimen. |
| 4 | Detailed and beautiful | **FAIL (narrowly)** | Beside the kitsune (`kit.png`): her faces carry expression, her linework and value grouping are refined. Here: P1 face is a flat mask with a coarse window-grid hatch on the eyes (`p1head.png`); the P3 skull is a chunky Halloween skull with "angry brow" sockets and stitch-like suture ticks (`p3skull.png`), more cartoon than insect chitin; P2's discs are a flat saturated pink-red. Wings, fur edges, book and casing are well finished. No owner-chosen version exists, so the bar is the kitsune. |
| 5 | Threat | **PASS** | P3's open fanged jaw with blue throat light is the most threatening thing in the set; P2 has a lunging claw and a maw. P1 is calm but big and full width, as the concept asks (greedy, unhurried). |
| 6 | Same character, different silhouettes | **PASS** | Same hawkmoth head construction in P1, P2 and dead in P3 (`p3dead.png`: same frons stripe, eye tufts, palps, green bead). Silhouette pairs well under the kitsune's, body-only P1-P3 0.481 against 0.700. |
| 7 | Nothing broken or stray | **FAIL** | P2 antennae are DETACHED: two dark arcs floating well above the head with a clear gap, reading as eyebrows (`p2antennae.png`). The P2 foreleg grows out of the maw (`p2head.png`). The P3 dead head has no antennae at all, though the concept keeps them trailing over the right wing root (`p3right.png`), and it sits upright and frontal, so it reads as a second creature leaning in rather than a head hanging dead; its "limp neck" is a striped band that reads as part of the casing. |
| 8 | Smooth and sensible motion | **PASS (partly checked)** | `check-idle-breath` 0 failures; no whole-figure drift. Live arena (`arena-sheet.png`): P1 bead climbs and the tube sways, P2 wing eyes blink and dart, P3 jaw talks and the dead proboscis sways. Not checked: per-frame smoothness at 1x/2x baked and unbaked, `check-smooth.mjs`. |

## Overall verdict
**Not ready to show the owner, even as a draft.** P3 is close to the bar and is the strongest phase of any round
I have seen of this boss; P1 is solid. P2 fails three items (interesting, clarity, nothing broken), and the panel has a
visibly broken part (floating antennae) that the owner would see at once.

## Fix list (most important first)
1. **P2 antennae: attach them** to the head's top tufts, same roots as P1, swept back with the snapped head. Re-run
   check-art and look at a 4x crop.
2. **P2 shriek in the HEAD, not under it.** Tilt the head back the 25 to 30 degrees the concept asks, show the pale
   frons underside, and open the palps as fangs AROUND the mouth so the face itself shrieks. The black maw must clearly
   be the head's mouth (connected to the face), not a hole in the neck. Drop or darken the red gem shape inside it
   (reads as a jewel or tongue).
3. **P2 foreleg: give it a root.** Start the lunging leg from the shoulder under the collar (concept section 8),
   clearly separate from the mouth, with its joints drawn as overlaps; the claw foreshortened and crossing the frame
   edge.
4. **P2 hindwing eyes: lose the face/lips read.** Remove or break the gold arc under each eye (or make it a vein band
   that does not echo the lid), make the discs moth-shaped (a lobed hindwing, not a round cushion), and redraw the
   blink so the closed lid is a thin gilt line, not a pair of lips. Lower the pink saturation toward oxblood `#6e1c27`.
5. **P3 dead head: make it hang.** Tilt it 30 to 60 degrees off the root, three-quarter, eyes toward the floor; add
   the hooked antennae trailing down over the right wing root; drop its value one step under the skull's shadow side
   so the skull is the only top light mass; make the neck read as a furred neck from the root (60, 36), not a casing
   strip.
6. **P3 wings: flatter and level** (concept: a pinned specimen, y about 14 to 100, wide in the middle) so the top
   corners stop reading as ears or horns on the skull.
7. **Skull and face finish.** Turn the sutures into plate seams (not stitch ticks), soften the "angry eyebrow" socket
   tops into chitin socket rims with the facet hatch the concept names; on the P1 head, replace the coarse window-grid
   eye hatch with a finer facet texture and give the face a hint of expression (the pseudopupils narrowed on the
   player).
8. Before showing: the fight-step checks (`check-smooth`, joints, moment clip, ko hold) once fx/impact files exist,
   and the missing `lg_ability_bookworm` / `lg_hud_bookworm` strings seen raw in the arena card (`arena-p1-0.png`).

## Review v3's 11 points, checked against this round (read after the verdict above)
| v3 # | Point | Now |
|---|---|---|
| 1 | P3 neck root above the skull, thorax shoulders, dead head from that neck | **Partly.** Fur tufts now sit above the skull's crown and a "limp neck" band runs from behind the crown to the dead head (`p3right.png`), but the band still reads as a casing strip, and the dead head sits upright instead of hanging. |
| 2 | P1/P2 head as the hawkmoth wedge | **Fixed** in shape: wedge, kidney eyes forming the sides, ember-ringed pseudopupils, no catchlights, narrow palps, fringed hooked antennae (`p1head.png`). New break: P2 antennae detached (fix 1 above). |
| 3 | No gold bands on the abdomen | **Fixed** (umber and grey-brown segments, every phase). |
| 4 | P2 head snapped back 25 to 30 degrees | **Not fixed** (`p2head.png`: same upright head; the shriek is a maw under it). |
| 5 | P2 centre: one clear lunge, casing without a hand tip, claws attached | **Partly.** The right foreleg now lunges right and its claw crosses the edge, but it grows out of the maw; the centre is still crowded. |
| 6 | Dead head legibility at panel size | **Fixed for legibility, overshot in value**: it now reads as the same head, but nearly as bright as the skull, upright, without antennae (fix 5 above). |
| 7 | P1 casing as broad diagonal sheets | **Fixed** (`p1book.png`). |
| 8 | Hand-varied detail, insect cues on the skull | **Not fixed** for the skull (brow-plate sockets, stitch-tick sutures, `p3skull.png`); head fur still a row of similar scallops. Mandible-like side plates on the jaw are there. |
| 9 | P3 wings flatter | **Not fixed** (tips still rise to the top corners; ears/horns read blurred). |
| 10 | P3 left casing sheet ragged | **Fixed** (torn hem, folds, a hole, `p3left.png`). |
| 11 | Watch the idle live, rerun the checks | **Done in this review**: live arena frames, idle breath 0 failures, silhouettes pass. |
