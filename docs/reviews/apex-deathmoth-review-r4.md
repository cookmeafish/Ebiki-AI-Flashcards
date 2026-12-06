# Independent review, round 4: the Death's-Head Moth (`deathmoth`), draft apex of the crypt tree (2026-12-06)

Reviewer did not draw it. Read: CLAUDE.md's three starred raid-art sections, `docs/legends-art-guide.md` RAID BOSSES,
`docs/raid-art-lessons.md`, [the apex plan](../plans/2026-12-06-apex-raid-bosses.md) ("What every apex must be"),
concept 12 in [the concepts](../plans/2026-12-06-apex-raid-bosses-concepts.md), `src/features/legends/families.js`,
[round 1](apex-deathmoth-review.md) and [round 3](apex-deathmoth-review-r3.md). The artist's notes
(`apex-deathmoth-art.md`) were not read.

## What I looked at
- `phasepanel.mjs deathmoth` and `phasepanel.mjs kitsune` at 2x (and the moth at 4x), colour, greyscale, 14 px blur.
- Each phase cropped and enlarged 2x from the 2x panel; the P2 head and P3 skull cropped from the 4x panel.
- Idle: the file with the entrance stripped, each phase at 0 / 0.8 / 1.6 / 2.4 / 3.2 / 4 / 4.8 s, frame diffs.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` (gallery default, no EBIKI_URL), last line:
  **`0 failure(s), 0 warning(s)`** (the round-3 clip failures are fixed; the ko step passed).
- `silhouettes.mjs deathmoth`: full P1-P2 0.577 / P2-P3 0.679 / P1-P3 0.551 (kitsune 0.671 / 0.863 / 0.699) PASS;
  body-only (tome, books, dust hidden) 0.518 / 0.636 / 0.510 (kitsune 0.626 / 0.591 / 0.700) PASS within its rule.
- 728 paths, 22 animation elements.
- Not measured: presented frames in the real asset view under a throttled CPU, baked vs `__ebikiNoBake`.

## First questions
**Every phase interesting, P2 and P3 a WTF?** NO.
- P1 "drinks a page": the action reads (open book, proboscis on the page, green ink beads). Acceptable, but quiet:
  blurred it is a brown triangle over a book; the moth's face is a small dark mask with no expression.
- P2 "the eyespots open": the two violet slit eyes on the hindwings are the best thing in the drawing and do read as
  "the markings are eyes". But the moth itself now has a round owl or cat face with big yellow slit eyes and a
  round "O" mouth (a surprised cartoon), and both forelegs are thick planks with round pin joints raised beside the
  head like a bodybuilder flexing. The surprise is undercut by a comic face and a robot pose.
- P3 "the skull is the real face": the brow boxes, teardrops and bun are gone and the skull is cleaner, but it is a
  generic pirate / Jolly Roger skull (egg dome, row of even fangs) pasted in front of a dark square slab. The moth's
  head now lies upside down on the skull's top left like a separate dead beetle; the proboscis is a stick arcing over
  the brow. Nothing shows the pattern TEARING open (the spiky dark triangles round the jaw read as thorns or shards),
  so the WTF "its markings were its real face" is not drawn; it reads "skull badge on a bug". Still a dark blue oval
  in the mouth (tongue or gem).

**Equal to the kitsune?** NO, and not close. Beside her it is a symmetric heraldic emblem on a plinth: every phase is
the same frontal stance on the same book box, the moth's own face is small and nearly expressionless (P1), comic (P2)
or gone (P3). Her faces are big, near the centre, and carry three distinct expressions; this drawing has no face that
acts. Construction is the other gap: thick uniform outlines, flat fills, straight rod legs with round pin joints,
armour-plate shoulders: it reads MECHANICAL (a brass automaton), which the owner rejects.

**Encapsulates its tree?** Partly. Library and the Ink Grimoire (books, ink, script wings, violet slit eyes) yes;
the Lich (skull, soul blue, phylactery-green ink) yes in colour; the Mourning King (graveyard, mourning, a king) has
nothing. Not a collage and not the Lich with more stuff: PASS with that note.

## The checkmarks
| # | Checkmark | Verdict | Reason |
|---|---|---|---|
| 0 | Every phase interesting (biggest rule) | FAIL | P2's reveal is good on the wings but the moth's comic face and flexing pose steal it; P3 is a stock skull, the tearing reveal is not drawn |
| 1 | Phase feel | FAIL (close) | Greyscale gives three states (folded/drinking, spread/arms up, skull), but the body, stance, plinth and legs are the same frontal stilt pose in all three; P1 and P3 do not differ in pose, only in what is pasted on the thorax |
| 2 | Interesting / WTF | FAIL | P2 half (wing eyes yes, moth face comic); P3 no: a pirate skull on a slab, no visible "the pattern became a face" moment |
| 3 | Clarity | FAIL (close) | P3 reads in one second (skull) and is the clearest: good. P1 blurred: the wings lead, the body is a dark hole, no face reads. P2 busy: four rod legs, two plank arms, two wing pairs, a hanging curled abdomen all at the same value |
| 4 | Detailed and beautiful | FAIL | The wing eyes and forewing veins are finished; the body is flat brown plates, the legs are rods, the tome is a plank, the P3 area behind the skull is a dark slab with scattered triangles. Not beautiful beside the kitsune |
| 5 | Threat | FAIL | P1 a scholar bug on a plinth (fine for "quiet"); P2 surprised owl face, fragile stilt legs; P3 a skull grin, the most menacing moment, but the body behind it collapses into clutter. Never bigger or more dangerous than the Lich |
| 6 | Power on the boss | PASS | Green ink drunk in P1, violet wing eyes in P2, soul-blue sockets and talking jaw in P3 |
| 7 | Same character | PASS | Same wings, antennae, tome, palette; one anchor throughout |
| 8 | Silhouettes | PASS | Every pair under the kitsune's, full and body-only |
| 9 | Nothing broken or stray | FAIL | check-art 0 failures (pass for the automatic part), but by eye: P3 moth head upside down on the skull reads as a separate dead insect; P3 proboscis a stick over the brow; P3 blue oval in the mouth; P3 dark square slab behind the skull (unnameable: "box"); P3 diamond-shaped leg brackets at the cheeks; P2 forelegs are planks with pin joints; the P2 abdomen hangs as a curled lobster tail with nothing holding the body up but stilts |
| 10 | Smooth motion | NOT VERIFIED | check-art (incl. idle breath) passes; owner-view presented frames not measured |
| 11 | Motion sense | PASS | Life in parts: proboscis and ink in P1, wing-eye blinks and irises in P2 (new, good), jaw talking in P3; no whole-figure bob |
| 12 | Equal to the kitsune | FAIL | See above |

Verdict: **NOT DONE.** 7 FAIL, 1 not verified. Landed since round 3: clip failures fixed, P2 thorax skull is fur,
P3 brow boxes/teardrops/bun removed, wing eyes blink, abdomen sword gone.

## Unnameable, robotic or comic (one word each, or none)
- P2 moth face: "owl" / "cat", round O mouth: comic.
- P2 forelegs: "planks" with pin joints, flexing: robotic and comic.
- All legs: rods with round bolts at the knees: robotic.
- P1/P2 shoulders: "pauldrons" (armour plates), not moth anatomy.
- P3 moth head: "beetle" lying upside down, not a drooping head.
- P3 proboscis: "stick" / "hair".
- P3 mouth oval: "tongue" / "gem".
- P3 slab behind the skull: "box" / "tombstone".
- P3 triangles round the jaw: "thorns", not torn fur.
- P3 leg brackets with diamonds beside the cheeks: nameless.
- P3 closed hindwing eyes: "discs" / "ears".
- The tome in every phase: a plinth.

## Is more rounds of fixes the way? No: change the approach
Four rounds have fixed listed defects while the drawing stays an emblem. The failures are structural, not local:
1. **Framing**: a full insect standing frontal on a plinth makes the face a small shape in the upper middle. The
   kitsune is a BUST: the face is about a third of the frame. This concept's surprises (eyes on wings, a face on the
   back) need a big face to play against.
2. **Construction**: insect legs drawn as straight rods with bolted joints, uniform thick outlines and flat plates
   will always read mechanical. Patching segments one round at a time has not changed that.
3. **The P3 reveal** is drawn as a separate skull object in front of the body; the concept asks for the moth's own
   thorax pattern to become the face. As long as the skull is a pasted object, it reads as a badge.

Recommended re-approach (a recomposition, allowed: there is no owner-chosen version yet):
- **Bust crop like the kitsune**: head, thorax and the top of the abdomen fill the frame, viewed slightly from
  above; wings sweep up and out behind as a huge cape filling the sides; drop the tome as a plinth (keep ONE open
  book held in the forelegs in P1 only, in the lower third). No stilt legs; only the two forelegs show, as curved,
  hairy, tapering hooks.
- **Make the moth's own head the expressive face**: big furred head, small glittering eyes as dark beads with a
  single ember highlight, palps and a coiled proboscis as its "mouth". P1 eyes half-lidded and greedy, proboscis
  down into the book. P2: head thrown back and recoiled, palps flared, proboscis snapped into a tight coil (alarm),
  while the wings snap open and the wing eyes open. Never a round O mouth or cat eyes.
- **P3 from the thorax itself**: the skull pattern is drawn in the thorax fur in all phases (same position, same
  size). In P3 the head bows forward and DOWN over the chest (seen from above: antennae drooping forward like a hood,
  no inverted head), and the fur skull below it splits along the pattern's edge: fur peels outward in curled flaps,
  the bone underneath with soul-blue pinpoints is the same shape and position as the P1 pattern, its jaw opening. The
  bowed moth head becomes the skull's hood or brow. The reveal then reads as "the pattern was the face".
- **Organic line**: thinner, varied outlines (heavier only on the silhouette), fur edges as tufted strokes, wing
  scales as small soft dashes, no bolts or plates.

## Fix list (if the artist keeps the current composition instead)
1. **P2 face**: replace the round O mouth with flared palps over a coiled proboscis (no open circle); shrink the moth
   eyes back to the P1 size and make them dark beads with an ember highlight (the slit eye belongs to the WING eyes
   only, it must not repeat on the head). Tilt the head back about 15 degrees.
2. **Forelegs and legs everywhere**: remove the round pin joints; draw each segment as a tapered, slightly curved
   shape (thick at the femur, thin at the tarsus) with tufted fur and 2 spines; P2 forelegs held forward toward the
   player as hooked claws, not raised planks beside the head.
3. **P3 moth head**: no inverted head. Bow it forward over the skull's crown, right way up, seen from above (two
   antennae drooping forward over the skull's brow like a hood), proboscis hanging limp down one side. Remove the
   stick over the brow.
4. **P3 tearing**: replace the dark triangles round the jaw with curled fur flaps (`#2c211b`, lit edge `#8a6232`)
   peeled outward from the skull rim at temples, cheeks and chin, and 3 falling tufts, so the skull visibly bursts
   out of the thorax fur.
5. **P3 skull**: delete the blue oval in the mouth (light the throat with a soft glow behind the teeth); narrow the
   jaw, fewer and uneven teeth (some broken), so it reads ancient, not a Jolly Roger.
6. **P3 slab**: the square dark shape behind the skull must become the thorax: rounded shoulders, fur edge, wings
   rooted in it. No straight corners.
7. **P3 leg brackets** beside the cheeks: remove or make them the forelegs gripping the skull's cheekbones with
   hooked claws.
8. **Pauldrons**: reshape the shoulder plates into the tegulae as furred, rounded scales that blend into the thorax.
9. **P1 value**: lift the head and thorax rim with a warm lit edge so blurred the body and face lead, not the wings.
10. **Mourning King**: one small signature in the moth's own material (for example a mourning-veil grey band
    across the forewing tips, or a tattered black crape edge), so the graveyard member is present.
11. After the fixes: panel colour, greyscale, blur; 4x zooms; silhouettes; check-art 0; owner-view smoothness.
