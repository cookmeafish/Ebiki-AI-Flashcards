# Death's-Head Moth: art round r4 (hand redraw of the head and thorax)

Draft boss `deathmoth`, live file `public/assets/legends/raids/deathmoth.svg`. Not committed. This report says what the
RENDERS show, not what was intended. Renders are in `.scratch/apex-deathmoth/r4art/`.

## How it was made
- Head, thorax, skull, collar, legs and the P1 right leg were written by hand as path text in
  `.scratch/apex-deathmoth/r4art/{head,body,legs,foreR1}.part`. `assemble.mjs` only joins text (it adds no shapes):
  wings and book come from the reviewed file with group transforms and a few colour swaps.
- Backups: `start.svg` (state before this round), `round1.svg`, `round2.svg`, `round3.svg` (= live).
- Paths: 344 in all, 285 distinct `d` shapes (start file: 734 paths, 266 distinct). 211 distinct shapes are new
  this round. The wings are still the old ones, the right wing a mirror of the left.

## The r6 changes, judged on the renders
| r6 change | What the render shows | Image |
|---|---|---|
| Wedge hawkmoth head, side eyes, hooked antennae, fang palps, no owl, no ridge or brow boards | P1/P2: a narrowing fur wedge with a lit centre, big slanted glossy eye domes on both sides with an ember pseudopupil, clubbed antennae, two furred palp lobes with fang points. Reads as a moth, not an owl. The domes are still large and dark; at panel size they can read a little like goggles | `z3.png`, `z5.png`, `panel-r4.png` |
| Head acts per phase | P1: tipped slightly, eyes turned up at you, tube down to the page. P2: face foreshortened upward, locks thrown up, hard ember points, palps flared, coiled tube in a dark gap. P3: bowed forward, seen from above, eyes at the ends, antennae and palps hanging | `z5.png`, `z7.png` |
| Thorax a broad tapering shield, skull pattern lighter fur in P1/P2 | Shield fills the bottom and width; tan fur skull reads at once. No fur hat, rim or gold hooks; no chin smile line | `l5.png`, `panel-r4.png` |
| P3: fur torn along the skull, flaps, bone skull, uneven and broken teeth | Bone skull under a torn dark rim with flaps at temples, cheek and chin; two canines, a snapped tooth, a gap; jaw moves | `z5.png`, `z7.png` |
| Fur in three values, hand varied | Dark base, mid strands, lit tips on head, palps, thorax and legs. Crown locks varied in length (first try read as a row of scallops: fixed, `z2.png` vs `z3.png`) | `z3.png` |
| Figure bigger, into the headroom without clipping | Head scaled 1.28, skull 1.1, wings 1.12 (P1 and P3 wings kept at their old size to stay inside the frame; P2 forewings raised less). check-art clip passes. Still visibly smaller than the kitsune in the panel | `panel-r4.png` |
| P1 values: head leads, book a step down | Head lit centre and palps are the brightest warm read; book pages darkened. In greyscale blur the head and skull lead, the book is a step below | `l5g.png` |
| P2 claws off the wing-eye irises, hairy tapering legs striking | Sickle claws sit inside the thorax edges, clear of both irises; legs are dark hairy segments with lit hairs | `l5.png` |
| Remove P3 wing slit, dust specks, "hooded executioner" wording | Slit path gone, old dust group gone, header comment rewritten | `l5.png`, file header |

## Checks (live file, no EBIKI_URL)
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` → `1 failure(s), 0 warning(s)`. The failure is the
  knockout frame check below; clip passes.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-joints.mjs` → `0 joint failure(s), 16 boss(es) warned, 3 not checked (no head wrapper)` (no warning names deathmoth).
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs` → `0 idle breath failure(s)`.
- `KO_VERBOSE=1 EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-ko-hold.mjs deathmoth` → `1 ko hold failure(s), 12 s`:
  compact arena 74% of the figure lost (15% off the card bottom, 59% under the DEFEATED tag). The start file measured
  54% (just under the 55% limit). The bigger figure now fails. Cause: this draft has no impact or knockout style yet,
  so the default knockout move sinks the figure under the tag (`ko-compact.png`). Raising the skull and head by 5 units
  did not change it. A `[data-down]` hold in a future `fx/deathmoth.jsx` is the likely fix; not done here.
- `node dev/legends-gallery/silhouettes.mjs deathmoth` → `PASS (every pair within the kitsune's)`: 0.590 / 0.501 / 0.597 (kitsune 0.671 / 0.863 / 0.699).
- Body only (`--hide='.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts'`) → `PASS (every pair within the kitsune's + 0.05, P1-P3 + 0)`: 0.585 / 0.501 / 0.590.
- `npx vitest run src/features/legends/art.test.js src/features/legends/raidDrafts.test.js` → `Tests  153 passed (153)`.
- `node .scratch/apex-deathmoth/redesign/smooth-owner.mjs deathmoth <1|2> <bake|nobake>` (4x CPU throttle), all four:
  median 16.7 ms, 0 late frames, 0 parts with held frames. One jump of 22 px per loop in the proboscis bead (it travels
  the tube and snaps back to the start).

## Checkmarks, judged as the owner would
| # | Checkmark | Verdict | Why |
|---|---|---|---|
| 0 | Something happens, P2/P3 "WTF" | PASS | Drinks a book watching you; shrieks as the wing eyes open; the fur skull tears to a talking bone skull |
| 1 | Phase feel | PASS | Three poses of the head (up and greedy, thrown back, bowed), different in greyscale |
| 2 | Interesting | PASS, weak | P3 reveal lands; P2 is mostly the head and wing eyes, the body is the same shield |
| 3 | Clarity | PASS, weak | One figure, reads in a second; side eyes can read as goggles at small size |
| 4 | Better than the chosen version | not judged | No owner-chosen version for this draft; better than the r6 file on head shape and fur values |
| 5 | Threat | PASS, weak | Fang palps, claws and the skull read dangerous; figure still smaller in frame than the kitsune |
| 6 | Same character, different silhouettes | PASS | Same head and thorax each phase; IoU numbers above |
| 7 | Nothing broken or stray | PASS | Zoomed 5 to 6x (`z5.png`, `z6.png`, `z7.png`): no floating parts found |
| 8 | Smooth motion | PASS, weak | Checks pass; the bead's snap back once per loop is visible |
| - | Knockout hold | FAIL | See check-ko-hold above |

## Honest weak list
1. Knockout check fails in the compact arena (74% lost); needs a knockout hold for this boss.
2. The side eye domes are big dark shapes; at panel size they can still read as goggles or ear muffs, most in P2.
3. P3 head from above reads a bit like a scaled cone; its link to the P1/P2 head is the eyes and palps only.
4. Figure is still smaller than the kitsune's in the owner panel, and the thorax bottom is a flat cut.
5. Wings are untouched old work, one side a mirror of the other.
6. Proboscis bead snaps back each loop.
7. Not shown to an independent reviewer yet; this is the artist's own judgement.
