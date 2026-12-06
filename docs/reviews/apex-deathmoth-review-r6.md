# Independent review, round 6: the Death's-Head Moth (`deathmoth`) (2026-12-06)

Reviewer did not draw it and had not reviewed it before. Read first: CLAUDE.md's starred raid-art sections,
`docs/legends-art-guide.md` RAID BOSSES, `docs/raid-art-lessons.md`, the [concept sheet](apex-deathmoth-redesign-concept.md)
and [r5](apex-deathmoth-review-r5.md). The verdicts below were written from the render alone, before the artist's notes.

## What I looked at (agent server on 3001, Playwright's bundled Chromium, muted)
- `phasepanel.mjs deathmoth` and `phasepanel.mjs kitsune` at 2x (owner view).
- Each phase alone at 8 px per unit (entrance stripped, phase layers switched as the arena does), colour, greyscale,
  blurred 7 px, greyscale + blur, beside the kitsune's three phases treated the same way.
- 16 px per unit (4x+) crops: P1 book, P1 right foreleg, P2 head, P2 coil, P2 left wing eye, P3 head, P3 mouth, P3 sides.
- Idle: each phase at 0 / 0.6 / 1.2 / 1.8 / 2.4 / 3 / 3.6 / 4.2 / 4.8 s, pixel diffs against frame 0, montages looked at.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` (no `EBIKI_URL`): `0 failure(s), 0 warning(s)`.
- `silhouettes.mjs deathmoth`: 0.591 / 0.570 / 0.684 (kitsune 0.671 / 0.863 / 0.699): PASS. Body-only
  (`--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`): 0.578 / 0.570 / 0.667 (kitsune 0.626 / 0.591 /
  0.700): PASS.
- 734 `<path>` (kitsune 816), 41 animation elements. **590 of the 734 paths share their `d` with another path** (122
  groups); the top five shapes each appear 53 times: one fur tuft stamped across the body by transform. About 266
  distinct shapes.
- Images: `/tmp/claude-1000/s/787807346055/scratchpad/moth-rev6/` (scratch, not kept).
- Not measured by me: presented frames in the real asset view under a throttled CPU, baked vs `__ebikiNoBake`.

## The r5 FAILs: fixed or not (from the render)
| r5 item | Now | Notes |
|---|---|---|
| 1. P3 pointed hood | FIXED (the cone is gone) | New problem: the moth head now sits on the skull as a dark furry HAT with a V-shaped brim and two orange slits, and the grey collar reads as a helmet rim with two cheek guards. The head is not bowed or seen from above: it looks straight out. "Skull wearing a fur hat" |
| 2. Reveal spent (crisp skull in P1/P2) | FIXED | P1/P2 skull is now a soft mid-brown fur pattern, no teeth, no outline. It is still read at a glance as a skull (clear sockets and nose), so it is not a "second look" detail, but bone and teeth are new in P3 |
| 3. P3 skull face | MOSTLY FIXED | Blue tongue gone (dark throat), pinpoints instead of irises, closed wing eyes gone, palps off the cranium. Still: one even row of identical fangs (no uneven or broken teeth), a curved "smile" line on the chin, two gold hooks hanging at the collar's sides that read as hooks or earrings |
| 4. P2 head acts | PARTLY | Brows flare up, eyes wide with round embers, palps apart: good. Head is only a few units higher, not tipped back. The proboscis coil is still a flat round spiral disc with a green dot in the middle: it reads as a THIRD EYE (or a snail shell) at panel size |
| 5. P2 forelegs strike | PARTLY | They now reach sideways to the wing eyes (the outline changes), not forward at the player. Segments are straight rectangles: rods |
| 6. Moth face (owl mask) | NOT FIXED, worse in P2 | Long striped brow boards, a central ridge, two big round orange eyes in dark discs: in P2 it reads as an OWL. The roster already has an owl raid boss (Lunar Strix) |
| 7. Body build (barrel) | NOT FIXED | Same round fur barrel in every phase, the skull filling a belly |
| 8. Detail, organised | NOT FIXED | Path count rose by stamping one tuft about 53 times; flat fills, brown on brown. Rivet dots gone, second drop cap gone. P2 forewing tops still show two big pale parchment patches that read as leaves or ears |
| 9. Value plan | NOT FIXED in P1 | Greyscale + blur: P1's brightest mass is the book, the head is a dark hole. P3 fine (skull the only big light mass) |
| 10. Motion | FIXED on sense | P3 jaw talks on an uneven beat, veil fringe sways, sockets glow; P2 lids blink and irises dart; P1 bead, antennae, dust. No whole-figure motion |

## The checkmarks
| # | Checkmark | Verdict | Reasons (parts of the drawing) |
|---|---|---|---|
| 0 | Every phase interesting (biggest rule) | FAIL (close) | P1 drinks a book (reads at panel). P2 the wing eyes open (reads in one second, colour and grey). P3 has a talking bone skull, but the planned moment (the fur pattern TEARING open, the moth bowing over it) is not drawn: the curled flaps read as a fur mane, the moth head as a hat. It is a finished state, not an action caught mid-way |
| 1 | Phase feel | PASS (weak) | Three poses and outlines (tall folded cape / wide V / low bell), three expressions (sly drinking / wide-eyed shriek / speaking skull), three idles. Weak point: the moth's own head is the same owl mask construction in P1 and P2, and in P3 it is not bowed |
| 2 | WTF in P2 and P3 | P2 PASS, P3 FAIL | P2: "the wing markings are eyes" is a real reveal. P3: a skull in a fur hat with a grey helmet rim is a costume read, not "the pattern was the real face"; since the fur skull is legible from P1, P3 shows the same face lit up rather than a surprise |
| 3 | Clarity | FAIL | P1 blurred: brightest is the book low left, the head is darkest; the face does not lead. P2 blurred: the brightest points are the two owl eyes and the pale forewing patches. The figure is small in its box beside the kitsune (P1 about 3/4 of the frame width, everything inside the frame while hers fills it and breathes past it). P3 is clear |
| 4 | Detailed and beautiful vs the kitsune | FAIL | About 266 distinct shapes against her 816; fur is one stamped tuft repeated; large flat brown fills, brown on brown with no rich accent outside P2's wing eyes; blocky rectangular leg segments; owl-mask head. Only the book and the wing eyes are finished to her level. It would not hang beside her as an equal |
| 5 | Threat | FAIL (close) | P3 fangs and blue pinpoints are menacing. P2's moth face, round orange eyes under feather-like brows, reads as a cross owl (plush-like, not a predator). The round barrel body reads soft/fat, not a flier's muscle |
| 6 | Same character, different silhouettes | PASS | One palette, collar, skull, wings throughout; silhouettes full and body-only inside the kitsune's per pair. Anchor weakest in P3 (the head shrinks into a hat) |
| 7 | Nothing broken or stray | FAIL | P2 coil = "third eye"; P3 right wing: a black leaf-shaped slit near the edge (about x 117, y 92) with no name; P3 forelegs: dark U-bent pipes at the cheeks (rods, not hairy tapering limbs); P3 gold hooks at the collar sides = "earrings"; P3 chin smile line; P1 right foreleg curls under the body like a tail or hose and holds nothing; P1 dust specks float off the silhouette at the right; P2 claws cover the wing-eye irises. Process: the file's header comment still says "like a hooded executioner" (the rejected wording) |
| 8 | Motion | PASS on sense, smoothness NOT VERIFIED by me | Idle only in the parts, each with its own feel; check-art (idle breath, smooth) 0. Presented frames in the real asset view not measured by me |

## Overall verdict
**NOT READY TO SHOW THE OWNER, not even as a draft.** 5 FAIL (0, 3, 4, 5, 7), P3 of item 2 failing; better than r5 (the
hood is gone, the reveal is saved, the P3 face is cleaned up, the motion is good).

**Can another edit pass of THIS drawing reach the bar? Not realistically.** Every remaining FAIL is in the construction,
not in details: the head is built as an owl mask (round disc, brow boards, frontal round eyes), the body as a barrel,
the fur as one stamped tuft over flat brown fills, the figure small in its box. Two rounds of edits have moved poses
and props around this core and the owner-view panel still reads "brown owl in a cape". The CONCEPT is sound and should
be kept: the drunk book (P1), the wing eyes (P2) and the skull that was under the fur (P3) are the right three moments.

**What design would:** keep the wings, the book, the wing eyes and the P3 skull; redraw the head and thorax.
1. **A hawkmoth head, not an owl.** A narrow wedge head with big faceted eyes set on the SIDES of the head (lateral,
   dark, with ember glints), thick hooked antennae, palps as two fang lobes, the proboscis as a real coiled tube (or
   hidden in P2), no round frontal eye discs, no brow boards, no centre ridge.
2. **A big shield thorax** that fills the bottom of the frame and the width the kitsune's shoulders fill: V-taper from
   furred shoulders, the skull pattern spread across it in lighter bone-tan fur so the skull is the bright mass of the
   body (lit rim on the head in P1 so the face leads, the book one value step darker).
3. **Hand-drawn fur:** varied tuft outlines along each edge in three values, not one tuft stamped 50 times; cut the
   repeat count to a minority of paths.
4. **P3 drawn as the action:** the moth head genuinely foreshortened from above and bowed forward over the skull's
   brow (eyes hidden or slits under it), the collar falling as a ragged veil, the fur torn mid-way along the skull's
   outline with flaps peeling outward and tufts falling, uneven and broken teeth, forelegs as hairy tapering limbs
   gripping the cheekbones.
5. **Bigger in the box:** P2 wings and P3 cloak reaching into the 20% headroom like her tails, so the moth is at least
   her size on the panel.

## Top changes, in priority order
1. Redraw the head as a wedge hawkmoth head with lateral eyes (kills the owl read in P1 and P2; P2 must not read as an owl).
2. Redraw the thorax as a broad tapering shield, lighter bone-fur skull pattern; fix the P1 value plan so the head leads.
3. Replace the stamped fur with hand-varied tufts; enlarge the figure in the frame.
4. P3: draw the bow from above and the tear in progress; uneven broken teeth; hairy legs; remove the gold hooks, chin
   line and the black wing slit.
5. P2: replace the spiral disc (third eye) with a coiled tube that reads as a tube; legs as tapering segments; claws off
   the irises.
6. Remove the "hooded executioner" wording from the file header.
7. After: owner panel colour/grey/blur beside the kitsune, 4x zooms, silhouettes, check-art 0, presented frames.

## Where I disagree with the artist's notes (read after the verdicts, round 3 section)
- "Head tilted back 10 degrees" (P2): on the render the head is a few units higher; no tilt is visible at panel size
  or at 4x.
- "Brows are tufted masses ... no owl-mask ridge, the nasal ridge removed": the brows are still long striped boards
  and a faint vein line runs down the centre of the face; with the round orange eyes, P2 reads as an owl.
- "The chest tapers to a V": the body is still a round barrel in every phase.
- "Upper and lower teeth uneven with broken ones": the P3 upper row is a near-regular row of fangs; nothing reads as
  broken at panel size.
- "65 hand-placed tufts", "734 paths (target 728+)": 590 of the 734 paths repeat another path's shape (one tuft shape
  appears 53 times). The concept asked for the repeat count to be reported with the path count; it was not.
- "Nothing broken or stray: PASS": the P2 coil reads as a third eye, the P3 right wing has an unexplained black slit
  (if it is the planned "bite notch" it does not read as one: it sits inside the wing, not on its edge), gold hooks
  hang at the P3 collar, the P3 legs are U-bent pipes, the P1 right leg reads as a tail.
- "Threat PASS": P2's moth face reads as an owl and the body as a barrel; only P3 carries real menace.
- The file header still describes P3 as "like a hooded executioner" (the wording that caused the r5 hood).
- Agreed with the artist: P1 value order (book brightest), the P3 bowed head reading as a cap, P2 claws striking
  sideways, the coil reading as a target, detail not at the kitsune's level.
