# Independent review v5: Death's-Head Moth draft (`deathmoth`), round 10 (2026-12-07)

Reviewer: a fresh agent that did not draw it and had not reviewed it before. Read first: CLAUDE.md "THE BIGGEST RAID
ART RULE" and "RAID BOSS CHECKMARKS", [raid-art-lessons](../raid-art-lessons.md),
[concept sheet v2](apex-deathmoth-concept-v2.md). The verdict below was written before reading
[review v4](apex-deathmoth-review-v4.md) or the artist notes; the v4 follow-up is the last section.

## What I looked at (agent server 3001, Playwright's bundled Chromium, muted)
All images in `/tmp/claude-1000/s/787807346055/scratchpad/dmrev4/` (scratch, not kept):
- `dm.png`, `kit.png`: the owner-view Phase drawings panel (`phasepanel.mjs`, 2x) for the deathmoth and the kitsune;
- `dm_grey.png`, `dm_greyblur.png` and the kitsune's copies;
- 4x crops: `p1head.png`, `p1book.png`, `p1legs.png`, `p2head.png`, `p2eyes.png`, `p2claw.png`, `p3skull.png`,
  `p3dead.png`, `p3legs.png`, `p3top.png`, `p3wingL.png`, `p3book.png`;
- `arena_sheet.png`: the asset view's live arena drawing, 4 moments 0.7 s apart in each phase (`arena-p<N>-<k>.png`).

Checks run (EBIKI_ONLY=raids/deathmoth): `check-idle-breath.mjs` 0 failures; `check-art.mjs` 0 failures, 0 warnings;
`check-joints.mjs` 0 failures, no deathmoth warning (near vacuous: no fight fx or impact files exist yet).
`silhouettes.mjs deathmoth`: full 0.451 / 0.508 / 0.481 (kitsune 0.671 / 0.863 / 0.699), body-only 0.447 / 0.509 /
0.469 (kitsune 0.626 / 0.591 / 0.700): PASS. Not run: `check-smooth.mjs`, the 1x/2x baked and unbaked frame-rate
measurement, `check-moment-clip`, `check-ko-hold` (fight step). Not compared side by side with the r6 file.

## Verdict table
| # | Item | Result | Why (image) |
|---|---|---|---|
| 0 | Every phase interesting / WTF | **PASS** | P1 (`dm.png`): it drinks the open book through its proboscis while its ember eyes hold you; a bead climbs the tube live (`arena_sheet.png` row 1). P2: wings snap up, the hindwing markings are open slit eyes and the face opens into a fanged shriek between flared palps (`p2head.png`, `p2eyes.png`). P3: the chest is a fanged skull with blue sockets and throat, and the head that drank hangs dead to the right with the last green bead (`p3legs.png`). P2 and P3 each a real "what is that". |
| 1 | Phase feel | **PASS** | Greyscale (`dm_grey.png`): low delta / wide V with two eyes / skull with the dead head off one side. Three verbs (drinks, shrieks, speaks), three moods. P1 and P3 differ the most (face at top vs face in the chest). Weak spot: the P2 head is still upright, not snapped back (concept 2), so the head pose barely changes from P1. |
| 2 | Interesting | **PASS** | Busy and menacing, not cute: the wing eyes are slit pupils under jagged gilt lids (`p2eyes.png`), the P2 blink is a thin slit (`arena_sheet.png` row 2, frame 4), the P3 reveal is genuinely unexpected. |
| 3 | Clarity | **PASS (with a P3 read risk)** | One-second read in every phase; blurred (`dm_greyblur.png`) P3's skull is the brightest, biggest mass and P3 is the clearest phase. P2 centre is busy but the face/maw, the book and the lunging leg are separable (`p2head.png`, `p2claw.png`). Risk: in P3 the forewings stick up at crown level as two short points, so the blurred silhouette reads as a skull with ears or a winged-skull emblem (`p3top.png`, `dm_greyblur.png`); see fix 2. |
| 4 | Detailed and beautiful | **PASS (narrowly)** | No owner-chosen version, so the bar is the kitsune (`kit.png`). Detail is organised on the focal parts: facet hatch and ember pseudopupils on the head (`p1head.png`), plate seams and faceted socket rims on the skull (`p3skull.png`), script and drop cap on the book (`p1book.png`), wing scale dashes and veins. Below her in finish on the P3 secondary parts: the P3 forewings are plain stubs (`p3wingL.png`), the P3 book is a flat block (`p3book.png`). |
| 5 | Threat | **PASS** | P2 fanged shriek plus a lunging clawed leg; P3 open fanged jaw with blue throat light, the most threatening frame of the set. P1 is calm but big, full width and watching, as the concept asks. |
| 6 | Same character, different silhouettes | **PASS** | Same wedge head with mesh eyes, frons stripe, fringed hooked antennae in P1 and P2, and the same head dead in P3 (`p3dead.png`: tilted, three-quarter, antennae trailing, bead). Same striped abdomen and wing colours throughout. Silhouette pairs far under the kitsune's (body-only P1-P3 0.469 vs 0.700). |
| 7 | Nothing broken or stray | **FAIL** | P3's right foreleg is a straight flat dark rod with a square end, running from the skull's right cheekbone into the dead head (`p3legs.png`). It reads as a stick or a handle bolted into the skull, not a leg (the "tube arm / stick" lesson), and it does not tear a casing sheet as the concept says. Also P3: the three round fur lumps on the skull crown read as a fur cap or hair (`p3top.png`), the r6 "fur hat" problem in a smaller form, and the furred neck arcs over the crown like a tail. Everything else connects: P1 legs are segmented with spines and claws on the book (`p1legs.png`), the P3 left leg holds the shut book, the P2 antennae are attached. |
| 8 | Smooth and sensible motion | **PASS (partly checked)** | `check-idle-breath` 0 failures; no whole-figure drift or bob in the live frames (`arena_sheet.png`): P1 bead climbs the tube, P2 wing eyes blink and dart, P3 socket lights change. Not checked: per-frame smoothness at 1x/2x baked and unbaked, `check-smooth.mjs`. |

## Overall verdict
**Not ready to show the owner yet, but close.** One checkmark fails (7: the P3 stick leg and the fur cap on the
skull), both small and drawable. P1 and P2 now hold up; P3 is the strongest frame and its reveal works. After fixes 1
to 3 below and a fresh look at the panel, it is ready to show as a DRAFT.

## Fix list (most important first)
1. **P3 right foreleg: draw it as a leg.** Root it in the fur under the skull's right cheekbone (concept 2), give it
   two or three tapering segments with overlapping joints and sickle spines like the P1 legs (`p1legs.png`), and end
   it in a claw gripping and pulling the right casing sheet aside. Never a straight flat rod; it must not run into the
   dead head.
2. **P3 forewings: flat and level, a pinned spread** (concept 2: x about -16 to 136, y about 14 to 100, wide across
   the middle), long hawkmoth-pointed forewings with veins and oxblood at the edges, so the top corners stop reading as
   ears or horns on the skull. Lengthen them; today they are short stubs above the crown.
3. **P3 crown fur: lose the cap.** Replace the three round fur lumps on top of the skull with the fur PARTING around
   the skull along the split seam (concept 7), ragged and varied, lower than the crown line; make the neck read as a
   short furred neck from the root (60, 36) dropping to the dead head, not an arc over the crown.
4. **P2 head: snap it back** the 25 to 30 degrees the concept asks, with the pale frons underside showing, so the
   head pose also changes between P1 and P2 (today only the mouth does).
5. **P3 book**: give the shut book in the leg's shadow a spine, page edges and a worn cover, matching the P1 book's
   finish (`p3book.png`).
6. **P2 lunge**: let the foreshortened claw cross the frame edge as the concept asks (it ends inside today,
   `p2claw.png`).
7. Fight step (not art): the raw `lg_ability_bookworm` / `lg_hud_bookworm` strings and the motif id as the boss name
   on the arena card (`arena-p1-0.png` in the first capture), and `check-smooth`, `check-moment-clip`, `check-ko-hold`
   once fx and impact files exist.

## Review v4's 8 points, checked against this round (read after the verdict above)
| v4 # | Point | Now |
|---|---|---|
| 1 | P2 antennae attached | **Fixed** (both rise from the head's top tufts, `p2head.png`). |
| 2 | P2 shriek in the head, head tilted back, red gem dropped | **Partly.** The maw is now the face's own mouth between the flared palps, and the red inside is a dark throat, not a gem. The head is still upright (fix 4). |
| 3 | P2 foreleg with a root, separate from the mouth | **Mostly fixed.** It starts from the right shoulder fur, clear of the mouth, with segments and spines (`p2claw.png`); the claw does not cross the frame edge (fix 6). |
| 4 | P2 hindwing eyes without the face/lips read | **Fixed.** Lobed oxblood hindwings, slit pupils under jagged gilt lids, the gold now an edge band; the blink is a thin slit (`p2eyes.png`, `arena_sheet.png`). |
| 5 | P3 dead head hangs | **Fixed.** Tilted, three-quarter, antennae trailing, darker than the skull, bead in the proboscis (`p3dead.png`). |
| 6 | P3 wings flatter and level | **Not fixed** (fix 2). |
| 7 | Skull and face finish | **Mostly fixed.** Plate seams instead of stitch ticks, faceted socket rims (`p3skull.png`); the socket tops are still angular "angry brows", acceptable. |
| 8 | Fight-step checks and raw strings | **Open** (fight step, fix 7). |
