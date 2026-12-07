# Independent review, round 7: the Death's-Head Moth (`deathmoth`) (2026-12-07)

Reviewer did not draw it. Read first: CLAUDE.md's starred raid-art sections, `docs/legends-art-guide.md` RAID BOSSES,
`docs/raid-art-lessons.md`, the [concept sheet](apex-deathmoth-redesign-concept.md) and [r6](apex-deathmoth-review-r6.md).
Verdicts below were written from the render alone; the artist's report ([art r4](apex-deathmoth-art-r4.md)) was read
afterwards (last section). File reviewed: `public/assets/legends/raids/deathmoth.svg` as committed at a05fb8b.
Previous version: `.scratch/apex-deathmoth/redesign-round3-reviewed.svg` (the file r6 judged).

## What I looked at (agent server on 3001, Playwright's bundled Chromium, muted)
- `phasepanel.mjs deathmoth` at 2x (the owner's Phase drawings panel).
- Each phase alone (entrance stripped, phase layers switched as the arena does) at 8 px per unit for the current file,
  the previous file and the kitsune: colour, greyscale, blur 7 px, greyscale + blur, side by side.
- 16 px per unit crops (4x+): every phase, head half and body half.
- Idle: each phase at 0 to 4.8 s every 0.6 s, pixel diffs against frame 0; P3 frames looked at.
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs`: **1 failure** (knockout hold: 74% of the figure
  lost in the compact arena, 59% under the DEFEATED tag, 15% off the card bottom). No clip failure.
- `silhouettes.mjs deathmoth`: 0.590 / 0.501 / 0.597 (kitsune 0.671 / 0.863 / 0.699) PASS. Body only
  (`--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`): 0.501 P2-P3, 0.590 P1-P3, PASS.
- Path count: 344 `<path>`, 285 distinct shapes, 34 animation elements. Previous: 734 / 266 / 41. Kitsune: 816 / 247 /
  132. (Note: the kitsune also reuses shapes heavily, 687 of 816 share a `d`; r6's "stamped tuft" count is not by itself
  a fault. The visible detail is what matters, and that is the problem below.)
- Images: `/tmp/claude-1000/s/787807346055/scratchpad/moth-rev7/` (scratch, not kept).
- Not measured by me: presented frames in the real asset view under a throttled CPU.

## The r6 top changes: done or not (from the render)
| r6 change | Done? | What the render shows |
|---|---|---|
| 1. Wedge hawkmoth head, lateral eyes (no owl) | DONE, new problem | The owl is gone. The head is now a straight-sided brown box with two huge dark glossy domes bolted on its sides, each with one orange dot. At panel size they read as **goggles or headphones / ear muffs**, at 4x as a fly or a welder's mask. Palps are two leaf-shaped mitts |
| 2. Shield thorax, lighter bone-fur skull, head leads P1 values | PARTLY, and it hurts | Thorax is broad and fills the bottom, but as a **flat brown block cut straight at the bottom edge** with vertical sides. The tan skull is now the **brightest large mass in P1 and P2** (greyscale + blur): the head does not lead, the skull does. Sockets, nose and teeth row read at a glance |
| 3. Hand-varied fur, figure bigger | NOT DONE | Fur became flat fills with a few strand strokes; edges are scalloped outlines. Detail went DOWN (344 paths vs 734). The figure is still clearly smaller than the kitsune: P1 about 60% of her width, P3 sits in the bottom half with the top 40% of the box empty |
| 4. P3: bow from above, tear in progress, broken teeth, hairy legs, no hooks/chin line/slit | PARTLY | Hooks, chin line and wing slit are gone; teeth are uneven fangs with a gap. But the bowed head reads as a **scarab beetle sitting on the skull** (a segmented dome with two legs hanging down), flanked by the same goggle domes: a third headwear read in three rounds (hood, fur hat, beetle). The tear is not visible at panel size: the skull sits in dark fur, no flaps peeling, nothing falling |
| 5. P2 coil reads as a tube, legs tapering, claws off irises | MOSTLY | Claws are off the irises; legs are curved sickle segments. The coil is now an "S" spiral on a black bib with a green dot: less of a third eye, but it reads as an ornament or a question mark, not a tongue |
| 6. Remove "hooded executioner" wording | DONE | Header rewritten |
| 7. Checks after | PARTLY | Silhouettes PASS; check-art FAILS on the knockout hold (new: the bigger figure sinks under the tag) |

## Coordinator's panel notes, confirmed or not
- Skull already very readable in P1 and P2, spoiling the P3 reveal: **CONFIRMED**, worse than r6 (it is the brightest mass).
- Side eye domes read as goggles or headphones: **CONFIRMED** (P1 and P2 at panel size; P3 as ear muffs on the beetle).
- P3 bowed head reads as a beetle or cone on the skull: **CONFIRMED** (a beetle).
- Body a broad brown block cut flat at the bottom: **CONFIRMED** (straight sides, straight cut, little form).
- Figure smaller than the kitsune: **CONFIRMED** (P3 worst: everything in the lower 60%).

## The checkmarks
| # | Checkmark | Verdict | Reasons (parts of the drawing) |
|---|---|---|---|
| 0 | Every phase interesting (biggest rule) | FAIL | P1 drinks a book: reads. P2 hindwing eyes open: reads. P3 is a finished state, not an action: a clean skull with a beetle-shaped hat, no tearing visible, and the skull was already the brightest thing in P1/P2, so nothing is revealed |
| 1 | Phase feel | PASS (weak) | Three outlines (tall folded cape, wide V, low bell) and three faces in greyscale. Weak: the head reads as the same goggled box in P1/P2 and as a separate creature in P3 |
| 2 | WTF in P2 and P3 | P2 PASS, P3 FAIL | P2 "the wing markings are eyes" works. P3: "the skull pattern was a real skull" is spoiled because the pattern is legible and bright from P1; the beetle-hat read makes it comic, not "WTF" |
| 3 | Clarity | FAIL | P1/P2 blurred: brightest is the chest skull, the moth's own face is a dark hole between two black domes. Figure small in the box; P3 leaves the top 40% empty. P3 itself is clear (one bright skull) |
| 4 | Detailed and beautiful vs the kitsune | FAIL | Worse than r6 on detail: 344 paths, flat brown fills, heavy uniform black outlines, clip-art look. Wings are old work, one side a mirror. Only the book and the wing eyes approach her finish. It would not hang beside her as an equal |
| 5 | Threat | FAIL (close) | P3 fangs and blue pinpoints menace. P1/P2: the goggle domes and leaf palps read as goofy, not predatory; the body is a soft block, not a flier's muscle |
| 6 | Same character, different silhouettes | PASS | Silhouette pairs inside the kitsune's (full and body-only). Anchor weak in P3 (the head looks like another animal) |
| 7 | Nothing broken or stray | FAIL | P3 head = beetle on the skull; side domes = goggles/headphones (unnameable as moth eyes at panel size); P1 right foreleg again loops under the body like a hose or tail; P2 coil reads as an "S" ornament; knockout hold FAILS in check-art (74% lost in the compact arena) |
| 8 | Motion | PASS on sense, smoothness NOT VERIFIED by me | Idle only in parts (P3 jaw talks, P2 wing area, P1 small parts; no whole-figure drift in the diffs). Artist reports a 22 px snap-back of the proboscis bead once per loop: a visible pop, should be fixed |

## Better or worse than the previous version
**Mixed, slightly worse overall.** Better: no owl, no fur hat with brim/hooks, no wing slit, no executioner wording,
teeth less regular, claws clear of the wing eyes. Worse: detail and finish dropped sharply (734 to 344 paths, flat fills
where r6 had fur), the skull pattern now outshines the head in P1/P2 (the reveal is more spoiled, not less), the head
gained a new wrong read (goggles), P3 traded a fur hat for a beetle, and the knockout check now fails.

## Overall verdict
**NOT READY TO SHOW THE OWNER, not even as a draft.** FAIL on 0, 3, 4, 5, 7 and P3 of 2.

## The call: (b) this concept, as constructed, has used up its rounds
Seven reviews in, the same two faults keep coming back in new costumes, because they are built into the construction,
not into details:
1. **The reveal is spoiled by design.** A death's-head moth's skull pattern must read to be the signature, so the
   P3 "it was a real skull" moment is always visible from P1. Making it readable (r7) spoils P3; hiding it (r6) made
   P1/P2 a brown owl.
2. **A moth head on top of a skull always reads as headwear.** Hood (r5), fur hat (r6), beetle (r7).
More edit passes on this layout will keep trading one of these for the other, and the detail has been going down.

**Redesign from a different construction, keeping the good parts** (book drinking, the Grimoire wing eyes, the
Lich skull, the Mourning King veil), the "decoy head" moth:
- **P1:** the moth is wrapped in its own mourning veil/folded forewings like a cloak, holding the book; the chest is
  COVERED (no skull visible at all), the moth head drinks. The value lead is the head and the book.
- **P2:** the wings throw open and the hindwing eyes open (as now); the veil still covers the chest.
- **P3:** the veil drops and the chest's skull pattern OPENS ITS JAW and looks at you: the body was the face. The moth
  head goes limp and falls BACK and to one side behind the shoulder (a dead decoy, seen from below, eyes dark), never
  sitting on the skull. That is a real "WTF" (the head was never the face) and has no hat problem.
- Draw it bigger: wings into the 20% headroom in all phases, P3 skull filling the centre of the box, not its bottom.
- Fur and wings redrawn by hand at the kitsune's finish (three values, varied tufts, no mirrored wing), path count and
  visible detail at least r6's.
- Give it an `fx/deathmoth.jsx` knockout hold so `check-ko-hold` passes.

If the coordinator prefers (a) one more focused pass instead, the minimum that could get this file there:
1. Cover the chest skull in P1/P2 (veil or folded forelegs) or drop its value to a dark-on-dark pattern.
2. Remove the P3 head from the top of the skull (fold it back behind, limp) and draw a visible tear with peeling flaps.
3. Shrink the side eye domes, give them facets and a warm rim so they read as compound eyes, not goggles.
4. Restore fur detail (three values, tufts) on head and thorax; round the thorax into form instead of a flat block.
5. Enlarge the whole figure; fix the P1 right foreleg loop and the bead snap; add the knockout hold.
My honest estimate is that (a) would need most of that list anyway, which is a redesign in all but name.

## Where I disagree with the artist's report (art r4, read after my verdicts)
- "In greyscale blur the head and skull lead, the book is a step below": the skull leads; the moth head is a dark
  box between two black domes.
- "Fur in three values, hand varied": at panel size the head and thorax read as flat fills; detail fell from 734 to
  344 paths.
- "P3: fur torn along the skull, flaps": not visible at panel size; the skull simply sits in dark fur.
- "P3 head from above reads a bit like a scaled cone": it reads as a beetle sitting on the skull, and the domes as ear
  muffs.
- Checkmark 0 PASS, 3 PASS, 5 PASS, 7 PASS: I judge 0, 3, 5, 7 FAIL (reasons above). Checkmark 4 "not judged": the
  standard still applies (equal to the kitsune); it fails.
- Agreed with the artist: goggles risk, figure smaller than the kitsune, flat-cut thorax bottom, mirrored old wings,
  bead snap, knockout hold failure.
