# Independent review v3: Death's-Head Moth draft (`deathmoth`), round 7 file (2026-12-07)

Reviewer: a fresh agent that did not draw it and had not reviewed it before. Read: CLAUDE.md "THE BIGGEST RAID ART
RULE" and "RAID BOSS CHECKMARKS", [raid-art-lessons](../raid-art-lessons.md), the
[concept sheet v2](apex-deathmoth-concept-v2.md). The artist's report and review v2 were NOT read before this verdict.

## What I looked at (all in `/tmp/claude-1000/s/787807346055/scratchpad/`)
- `dm/panel7.png`: the coordinator's owner-view panel.
- `dmrev2/dm.png`, `dmrev2/kit.png`: my own owner-view panels (`phasepanel.mjs ... 2`, agent server on 3001).
- `dmrev2/dm_g.png`, `dmrev2/dm_gb.png`: greyscale and greyscale blurred (12 px at 2x).
- 4x crops: `dmrev2/crop_h1.png` (P1 head), `crop_h2.png` (P2 head), `crop_p1body.png`, `crop_p2body.png`,
  `crop_skull.png`, `crop_p3top.png`, `crop_dead.png` (P3 dead head), `crop_p3low.png`.
- `dmrev2/frames.png`: six panel frames 0.7 s apart. The Phase drawings panel shows still drawings, so all six were
  pixel-identical; I did NOT see the idle play live.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs`: `0 idle breath failure(s)`.
- `node dev/legends-gallery/silhouettes.mjs deathmoth`: P1-P2 0.441, P2-P3 0.568, P1-P3 0.488, PASS. Body-only
  (`--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`): 0.437 / 0.570 / 0.476 against the kitsune's
  0.626 / 0.591 / 0.700, PASS.
- File: 550 paths, 32 animateTransforms (kitsune: 24 `<path>` elements by the same grep; counts are not the bar).

## Verdict per checkmark
| # | Item | Verdict | Why, as seen |
|---|---|---|---|
| 0 | EVERY PHASE INTERESTING / WTF | **PASS (weak in P2)** | P1: it drinks the book, green ink climbing the tube, the page lines blanking (`crop_p1body.png`): an action. P2: the wing eyes open, violet slits in gilt lids (`crop_p2body.png`): a WTF. P3: a giant fanged skull with a dead moth head hanging beside it (`dm.png`): a real "what is that" moment. P2's own shriek is weak (row 2). |
| 1 | PHASE FEEL | **PASS with a fault** | Greyscale (`dm_g.png`) holds three moments: book-drinking delta, V with eye wings, skull cross. P1 and P3 differ most. But the P2 head is NOT snapped back: it is the P1 head upright with a black mouth hole and white whisker-tusks (`crop_h2.png`, compare `crop_h1.png`), the same eyes, same angle. "Shrieks" is carried by one mouth, not the body. |
| 2 | INTERESTING (not soft/cute/tame) | **FAIL** | P1 reads as a cute bug reading a book: a round ball head, two round eyes with orange rings and white catchlights, and two round palp lumps that read as a gas-mask snout (`crop_h1.png`). Soft and toy-like, not a predator watching you. The P3 skull carries the set alone. |
| 3 | CLARITY | **FAIL (P2)** | P1 and P3 read in one second blurred (`dm_gb.png`: P3 skull is the brightest, biggest mass, as planned). P2's centre is a tangle (`crop_p2body.png`): a grey casing sheet runs diagonally across the chest and ends in a hand-like point at the right wing eye, so it reads as a grey SLEEVE with a hand; the real right foreleg arcs behind it over the shoulder to the right edge like a scorpion tail; the book, a second leg and whisker-tusks all overlap in the same 30 units. "Which part lunges at me" cannot be read. |
| 4 | DETAILED AND BEAUTIFUL (no chosen version: bar = kitsune + r6) | **FAIL** | Beside `kit.png` it is flat cel-shaded fills with uniform outlines. The head fur, the shoulder fur and every abdomen ring use the same scallop arc repeated (`crop_h1.png`, `crop_p1body.png`): stamped, not drawn. The wings are the best part (script, burnt edge, bite notch). The kitsune has line elegance and a beautiful face; this face is a mask of simple ovals. |
| 5 | THREAT | **FAIL (P1, P2)** | P1: a bee-like bug holding a book with round "cute" eyes (`crop_h1.png`) is not a dangerous apex. P2: the gaping mouth helps but the body is unchanged under it. P3 passes: the fanged skull with blue pinpoints is menacing (`crop_skull.png`). The gold-banded abdomen in every phase (`crop_p1body.png`, `crop_p3low.png`) reads as a bee/wasp, which the concept bans ("no stripes", Swarm Queen risk). |
| 6 | SAME CHARACTER, DIFFERENT SILHOUETTES | **PASS (numbers) with a risk** | Silhouettes pass with large margins (above). P1 and P2 share the head. In P3 the dead head keeps the frons stripe, palps and fur cap (`crop_dead.png`) so at 4x it is "the same head, dead"; at panel size and blurred (`dm_gb.png`) it is a grey ball with mesh panes, closer to a fencing mask or goggles than a head. The concept's own follow-up applies: enlarge it, lighten the frons. |
| 7 | NOTHING BROKEN OR STRAY | **FAIL** | (a) P3 has no visible neck root above the skull: the skull's crown is the top of the body and the abdomen hangs straight off its jaw (`crop_p3top.png`, `crop_p3low.png`), so the skull sits in the HEAD position and there is no thorax. The dead head hangs from a brown band curving down the skull's right edge that reads as a strap, not a neck. This is the concept's rejected read "its face turned into a skull" (section 11). (b) P2 casing sheet ending in a hand shape (`crop_p2body.png`): not nameable in one word. (c) P2 pale crescent claws at the far right (`crop_p2body.png`, right edge) read detached from the leg. (d) P1 casing reads as grey shoulder pads, not a chest casing (`crop_p1body.png`). (e) The P3 left casing sheet is a flat grey slab beside the skull (`crop_skull.png`). |
| 8 | SMOOTH AND SENSIBLE MOTION | **PASS (measured, not watched)** | `check-idle-breath.mjs` reports 0 failures. The panel shows stills, so I did not see the idle play; the live arena idle still needs a look by eye before the owner sees it. |

Concept points that hold and must be kept: the P1 drinking action with the climbing green beads; the P2 Grimoire wing
eyes; the P3 skull as the biggest brightest mass, only in P3; no bone colour in P1/P2; the shut book in P3; the green
bead in the dead proboscis; wing script, bite notch and burnt edge.

## Overall verdict
**Not ready to show the owner, even as a draft.** P3 is close to the brief's WTF and is the strongest frame. P1 and
P2 read as a cartoon bee with goggle eyes, and P3 puts the skull in the head's place with no neck root, which is the
exact read the concept was rebuilt to avoid. The owner would call P1 cute and P2 messy at a glance.

## Fix list (most important first, each drawable)
1. **P3 construction: give the skull a neck root ABOVE it.** Lower the skull about 8 to 10 units (crown at y about 38
   as the sheet says) and draw a short furred neck plus a furred collar band rising from the top of the skull's crown
   to the root at about (60, 36). Hang the dead head from THAT neck, the neck visibly stretched and bending to the
   right, overlapping the right wing root. Draw furred thorax shoulders (tegulae) on either side of the skull's crown
   so the skull is ON the thorax, and a short furred waist between the jaw and the abdomen. Remove the brown strap
   along the skull's right edge.
2. **Redraw the P1/P2 head as the sheet's hawkmoth wedge.** Replace the round ball with a wedge narrowing to the
   palps; make the compound eyes kidney-shaped dark masses that form the head's upper sides with a facet hatch; replace
   the round orange-ringed eyes with small dark pseudopupils ringed in ember, no white catchlights; replace the two
   round palp lumps with two narrow furred palps closed like a snout. Thicken the antennae, fringe them, hook the tips
   unequally. Break the fur cap into tufts of three values so it is not a hat.
3. **Remove the abdomen's gold bands** in all phases: segments in umber and grey-brown with fur at the joins, no yellow.
4. **P2 head snapped back 25 to 30 degrees** with the frons underside showing and the palps flared above the eye line,
   as the sheet says; the body follows (shoulders rising).
5. **P2 centre: one clear lunge.** Make the right foreleg the lunging part: forward and out to the right, its claw
   drawn larger and crossing the frame edge, in front of the wing. Shorten the grey casing sheet so it ends on the
   chest with a ragged hem (no hand-shaped tip). Attach or remove the pale crescent claws at the right edge.
6. **Dead head legibility at panel size**: enlarge it about 20%, lighten the frons stripe a step, darken the mesh eye
   panes to the P1 eye colour (dull, no pseudopupil) so they stop reading as goggles.
7. **P1 casing**: shape it as broad diagonal silk sheets across the chest (under the book), not two pads on the
   shoulders.
8. **Detail where the eye lands**: hand-vary the fur tufts on head, shoulders and abdomen (no repeated scallop arc),
   add line weight variation and a second shading value on the face, the casing folds and the skull sutures; add the
   sheet's insect cues to the skull (facet hatch round the sockets, fur parting at the cheekbones, mandible plates
   under the fangs) so it reads as the moth's chitin, not a Halloween mask with brow plates.
9. **P3 wings flatter**: bring the forewing tips down toward level (y about 14 to 30 at the tips) so the P3 top differs
   from P2's V, keeping the pointed hawkmoth shape.
10. **P3 left casing sheet**: give it ragged torn hems and folds so it reads as a peeling silk sheet, not a grey slab.
11. After the redraw: watch the idle live in the asset view's live arena (the panel is still) and rerun
    `check-idle-breath.mjs` and `silhouettes.mjs` (body-only P1-P3 must stay at or under 0.700).
