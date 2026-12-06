# Independent review, round 5: the Death's-Head Moth (`deathmoth`), hand-drawn redesign (2026-12-06)

Reviewer did not draw it. Read first: CLAUDE.md's starred raid-art sections, `docs/legends-art-guide.md` RAID BOSSES,
`docs/raid-art-lessons.md`, the [concept sheet](apex-deathmoth-redesign-concept.md), [r3](apex-deathmoth-review-r3.md)
and [r4](apex-deathmoth-review-r4.md). The artist's notes ([apex-deathmoth-art.md](apex-deathmoth-art.md)) were read
only after the verdicts below were written; disagreements are at the end.

## What I looked at (agent server on 3001, Playwright's bundled Chromium, muted)
- `phasepanel.mjs deathmoth` and `phasepanel.mjs kitsune` at 2x (owner view).
- Each phase rendered alone at 8 px per unit (entrance stripped, phase layers switched as the arena does), colour,
  greyscale, blurred, greyscale + blurred, beside the kitsune's three phases treated the same way.
- 4x+ crops: P1 book and proboscis, P2 head, P2 wing eye, P3 skull face, P3 sides and mouth.
- Idle: each phase at 0 / 0.6 / 1.2 / 1.8 / 2.4 / 3 / 3.6 / 4.2 / 4.8 s, pixel diffs against frame 0, and the P3 jaw
  and a P2 wing eye cropped across frames.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs`: `0 failure(s), 0 warning(s)`.
- `silhouettes.mjs deathmoth`: P1-P2 0.593 / P2-P3 0.597 / P1-P3 0.692 (kitsune 0.671 / 0.863 / 0.699): PASS.
  Body-only (`--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`): 0.579 / 0.597 / 0.674 (kitsune
  0.626 / 0.591 / 0.700): PASS (P2-P3 within the +0.05, P1-P3 under hers).
- 442 `<path>` (kitsune 816), 30 animation elements (28 idle loops).
- Images: `/tmp/claude-1000/s/787807346055/scratchpad/moth-rev/` (scratch, not kept).
- Not measured by me: presented frames in the real asset view under a throttled CPU, baked vs `__ebikiNoBake`.

## First questions
**Every phase interesting, P2 and P3 a WTF?** Partly.
- P1 "drinks a page": the action reads at 4x (book, gold tube with a green core, ink splash on the page). At panel
  size the book is the brightest mass, low left, and the drinking line is thin; the face does nothing new.
- P2 "the wing eyes open": the best moment in the file. Two big cream-and-violet slit eyes with gilt lids on oxblood
  hindwings read as eyes in one second, colour and greyscale. But the moth itself is P1's head unchanged: same brows,
  same eyes, same height; the palps cross into an X over the mouth and the coiled proboscis reads as a gold spiral
  (a snail shell or a target) in a black triangle.
- P3 "its back speaks": the reveal does not land because the skull is already a crisp bone skull with teeth in P1 and
  P2 (the concept asked for a soft, outline-free fur pattern you notice on a second look). P3 is a bigger version of
  a skull we have seen twice, under a tall grey POINTED HOOD with a dark face opening and two ember eyes. That hood is
  the single most dangerous thing in the file: `docs/raid-art-lessons.md` records the Seraph's "pointed white hood ...
  reads as a hate group's hood". Grey-white, conical, eye slits in a dark opening: same read.

**Equal to the kitsune?** NO. At panel size the moth fills less of its box than she does (P1 about 3/4 of the width),
its colours are brown on brown, and only P2 has a part (the wing eyes) as finished as her face. Her three faces act;
the moth's own face is one fixed owl mask in P1 and P2 and a pair of eyes under a hood in P3.

## The checkmarks
| # | Checkmark | Verdict | Reasons (parts of the drawing) |
|---|---|---|---|
| 0 | Every phase interesting (biggest rule) | FAIL | P2 passes on the wing eyes. P1 is quiet (the face, the body and the wings are the same block as P2's; only the book is new). P3's reveal is spent: the skull is already bone in P1 and P2 |
| 1 | Phase feel | FAIL | Greyscale gives three states, but P1 and P2 share the SAME head: brow plates, ember eyes, nasal ridge, zigzag crown at the same place and angle (not "thrown back 10 degrees", not "brows lifted and flared"). The P2 forelegs hang to the bottom corners rather than strike. The barrel body with the skull is identical in P1 and P2. P1 and P3 differ by the hood and the skull's size, not by the moth's pose (its head is upright and looking in P3 too, not bowed and seen from above) |
| 2 | Interesting / WTF (P2, P3) | P2 PASS, P3 FAIL | P2: "the markings are eyes" reads at a glance. P3: no "the pattern was a face" moment, because the face was on the thorax from frame one; the dark jagged ring round the skull reads as a frame, not fur tearing along the pattern's outline; the new thing is a pointed hood |
| 3 | Clarity | FAIL (close) | P2 and P3 read in one second. P1 blurred: the brightest masses are the book (low left) and the skull, the head is a dark hole; the face does not lead. P3 blurred: the hood and the skull are two stacked light masses of similar weight, so it reads "hooded figure on top of a skull", two characters |
| 4 | Detailed and beautiful | FAIL | 442 paths against her 816 and the r4 file's 728. Fur is tick marks on flat brown fills; the head crown is a run of equal zigzag teeth (the concept forbade "a zigzag of equal teeth"); the brow plates and the centre ridge read as a carved wooden mask or helmet; the P1 forewing tops show two parchment patches that read as scrolls or ears; two drop caps ("A" on the wing and on the book) repeat; the round dots on the wings (P1 at about (31, 52) and (93, 52), P2 at the wing roots) read as bolts or rivets. Only the wing eyes and the book are finished to her level |
| 5 | Threat | FAIL (close) | P3 fangs and blue sockets are menacing; P2's wing eyes are menacing. But the body is a round fur barrel (a pot belly, the "fat" read), the moth's own face is a sleepy owl mask with no mouth, and the P3 menace comes from a hood costume rather than the creature |
| 6 | Same character, different silhouettes | PASS | One anchor (head, collar, thorax, skull, palette) and every silhouette pair, full and body-only, inside the kitsune's. Note: in P3 the moth head inside the hood is smaller and darker, so the anchor is weakest there |
| 7 | Nothing broken or stray | FAIL | See the list below: blue oval "tongue" with a green dot in the P3 mouth (an r4 defect back), cat-slit pupils in the moth's own amber eyes (P2), P3 "eyes" in the skull sockets instead of pinpoints, a separate bone brow bar across the skull (reads as a visor or sunglasses, an r3 defect in a new form), two palps sitting on top of the cranium like horns, closed wing eyes at the P3 sides with lash ticks (read as grins or moustaches; the concept said tuck them out of sight), a doubled cheek outline when the jaw drops |
| 8 | Smooth, sensible motion | PASS on sense, smoothness NOT VERIFIED by me | Idle life is in the parts only (P1 bead, page line, antennae, dust; P2 lid blinks, palp quiver, antenna tremble; P3 jaw, socket glow, falling tufts); no whole-figure bob; check-art (idle breath, smooth) 0 failures. Owner-view presented frames were measured by the artist headless at 60 Hz only. Missing from the concept's list: P3 veil sway and fur-flap flutter, P2 skull tighten. The P3 jaw repeats the same 2.8 s cycle (a metronome, the concept asked for uneven talk) and its slide shows a second chin outline beside the skull's edge at the open frame |

Verdict: **NOT DONE.** 6 FAIL, 1 split (P2 pass, P3 fail), smoothness not verified by me. Better than r4 on
construction (no rods, bolts on legs or plinth, the face no longer an O mouth) and on P2's wing eyes.

## Unnameable or off-brief, one word each
- P3 grey cone with a dark opening: "hood" (the hate-group read). Highest priority.
- P3 blue oval in the mouth with a green dot: "tongue" / "gem".
- P3 bone band over the sockets: "visor".
- P3 ice-blue slit irises in the sockets: "eyes" (the skull looks alive and masked, not ancient).
- P3 two dark curved shapes on the cranium top: "horns".
- P3 gold lids with lash ticks at the sides: "grins".
- P1/P2 centre ridge + brow plates: "mask" / "owl".
- P2 crossed palps: "X"; P2 proboscis spiral: "snail" / "target".
- P1/P2 wing rivet dots: "bolts".
- P1 parchment patches on the wing tops: "scrolls" / "ears".
- P1/P2 head crown: equal "zigzag" (a crown, which the guide counts as boring when it is the change).

## Exact changes, in priority order
1. **Remove the pointed hood (P3).** The moth's head itself bows forward and DOWN over the skull's brow, seen from
   above (crown toward the viewer, antennae drooping forward like a hood's brim, ember eyes half-shut slits), and the
   grey collar slides forward as a soft ragged VEIL band across the skull's brow, hanging in folds at the temples.
   No cone, no point, no dark opening. The outline top must be the moth's furred dome and drooping antennae.
2. **Give the reveal back (P1, P2).** Draw the thorax skull in P1 and P2 as FUR: the same outline, mid-value
   (`#b9a27a` blended toward the thorax brown), ragged tuft edges, no ink outline, no separate teeth (at most darker
   fur where the sockets and nose are). Bone, teeth and a clean edge only in P3, with the fur flaps curling outward
   ALONG that outline (lit edge `#8a6232`) so P3 reads "the pattern tore open".
3. **P3 skull face.** Delete the blue mouth oval and the green dot; light the throat with a soft blue glow behind the
   teeth instead. Replace the slit irises with one small soul-blue pinpoint per socket (a soft falloff, no iris
   shape). Merge the brow bar into the cranium as a carved ridge (one shape, no separate outlined band). Fewer,
   uneven, some broken teeth. Remove the two palps standing on the cranium (they belong to the bowed head, hanging
   loose). Hide the closed wing eyes at the sides (tuck the hindwings behind the forewings).
4. **P2 head acts.** Rotate the head group back about 10 degrees about the neck seam (60, 58) and lift it; lift and
   flare the brow plates up and out (they are lowered in P1); make the eyes wider with ROUND ember points (no vertical
   slit: the slit belongs only to the wing eyes); spread the palps apart as two separate mandibles with a dark gap
   (not crossed), and draw the coiled proboscis as a tight coil between them, not a flat spiral glyph.
5. **P2 forelegs strike.** Bring both forelegs forward and out at mid height, claws open toward the viewer
   (foreshortened, overlapping the thorax edge), instead of hanging to the bottom corners.
6. **The moth's face (P1, P2).** Replace the centre nasal ridge and the flat brow boards with tufted fur brows
   (three values) over deep-set eyes; replace the equal zigzag crown with varied tufts of different length and curve.
   This removes the owl-mask/helmet read.
7. **Body build.** Reshape the thorax from a round barrel into a broad shield that tapers (V from the shoulders),
   with the fur hem breaking upward at the sides; keep the bottom ragged. It must read as a powerful flier's chest,
   not a belly.
8. **Detail, organised.** Raise visible detail toward hers on the character, not around it: fur tufts in three
   values over the whole thorax and head (not tick marks), wing scale dashes in rows along the veins, the forewing
   script kept faint. Remove the rivet dots, the second drop cap (keep the one on the book) and the parchment "ear"
   patches on the P1 wing tops. Target: path count at least the r4 file's 728, repeat count reported.
9. **Value plan.** P1: a warm lit rim on the head dome and brows so the head is the brightest mass after the book is
   toned down one step. P3: the skull the only big light mass; veil mid-grey, everything else one step darker.
10. **Motion.** Give the P3 jaw at least two overlapping loops of different lengths (or uneven keyframes over a
    longer period) so the talk does not repeat on a beat; fix the second chin outline (move the jaw's outline inside
    the cheek edge or hinge the jaw by rotation at the jaw corners). Add the planned P3 veil sway and fur-flap flutter.
    Then measure owner-view presented frames (1x and 2x, baked and `__ebikiNoBake`).
11. After the changes: owner panel in colour, greyscale and blur beside the kitsune, 4x zooms, silhouettes (full and
    body-only), check-art 0.

## Where I disagree with the artist's notes (read after the verdicts)
- "P2: the head is thrown back, brows in a hard V": the P2 head is the P1 head at the same position and angle.
- "P2: the forelegs strike toward the corners": they hang down to the bottom corners; nothing comes at the player.
- "P3: the head bows over its own chest ... watch from above": it is upright inside a hood, looking straight out.
- "P3: soul-blue pinpoints ... slit pupils and no round eyes": the sockets hold iris shapes with slit highlights,
  which read as eyes; the concept and r4 asked for pinpoints.
- "Inside a tall pointed veil hood, like an executioner": that is the reason P3 fails; an executioner's or a
  hate group's cone is a costume, not the Mourning King's veil.
- Checkmark 7 "PASS": the blue mouth oval (an r4 item) is back, and the slit pupils on the moth's own eyes break the
  concept's rule.
- Agreed with the artist: detail and beauty FAIL, brown-on-brown value weakness, P1's action faint at panel size.
