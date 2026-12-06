# Independent review, round 3: the Death's-Head Moth (`deathmoth`), draft apex of the crypt tree (2026-12-06)

Reviewer did not draw it. Read: CLAUDE.md's three starred raid-art sections, `docs/legends-art-guide.md` RAID BOSSES,
`docs/raid-art-lessons.md`, [the apex plan](../plans/2026-12-06-apex-raid-bosses.md), concept 12 in
[the concepts](../plans/2026-12-06-apex-raid-bosses-concepts.md), `src/features/legends/families.js` (crypt: lich, with
graveyard the Mourning King and library the Ink Grimoire) and [the previous review](apex-deathmoth-review.md) (13
fixes). The artist's self-assessment was not read before these verdicts were written.

## What I looked at (agent server on 3001, Playwright's bundled Chromium, muted)
- `phasepanel.mjs deathmoth` and `phasepanel.mjs kitsune` at 2x, colour, greyscale, a 14 px blur at 2x (7 px at 1x).
- Each phase cropped and enlarged 2x from the 2x panel (4x total).
- Idle: the file with the entrance stripped, each phase at 0 / 0.8 / 1.6 / 2.4 / 3.2 / 4 s.
- Measured: `silhouettes.mjs deathmoth` full and body-only (`--hide` tome, books, dust),
  `EBIKI_ONLY=raids/deathmoth check-art.mjs`, `check-ko-hold.mjs` alone, path and animation counts.

Numbers: 787 paths (the kitsune's exact pinned figure; 513 of them repeat another path's `d`, mostly mirrored and
phase copies), 21 animation elements. Silhouettes full P1-P2 0.496 / P2-P3 0.676 / P1-P3 0.485 (kitsune 0.671 / 0.863 /
0.699), body-only 0.442 / 0.634 / 0.436 (kitsune 0.626 / 0.591 / 0.700): PASS. **check-art: 43 FAILURES**: 42 `clip`
(P2's horizontal antennae `M0 -5 C-24 -8 -52 -10 -78 -8 ...` and their pinnae, the P2 spread forewing tips, and the
raised foreleg hooks `M0 0 C-0.5 -9 -1.5 -18 -5 -27` with the claw circle at (-5, -27.2), 24.6 to 30.1 units past the
frame against 24 headroom) and 1 `ko` (the ko-hold step crashed inside check-art; run alone it reports 0 failures).
Not measured: presented frames under CPU throttle in the real asset view, baked vs `__ebikiNoBake`, the HOLES map.

## First questions
**Every phase interesting, P2 and P3 a WTF?** Better than round 2, still NO.
- P1 "drinks a page": now readable as an action (fanned book, proboscis to the page, ink droplets, a swallow bead).
  Pass at panel size, though blurred it is a moth-shaped blob over a book; the drinking itself is gone.
- P2 "the eyespots open as eyes": the eyes now read as eyes (lids, veins, wet highlight). But the hindwings are two
  flat orange saucers with an eye pasted in the middle, and the "rear" is the body lifted onto stilt legs with both
  forelegs raised as two straight poles that frame the head like goalposts with hooks on top. It reads as a moth
  standing on stilts holding two staffs, not a rearing predator.
- P3 "the skull is its real face": the round-2 fix gave the reveal back in P1 (the fur skull is soft and low
  contrast, good) but **P2 shows a pale, hard-edged bone skull again** (separate teeth, crisp sockets), so the reveal is
  half spent before P3. P3 itself is a cartoon: an egg-shaped skull with two rectangular brow BOXES (sunglasses
  frames), angry eyebrows, blue TEARDROP pupils, a blue blob in the mouth, and the moth's head on top reads as a hair
  bun or pompadour with the proboscis as a loose curl of hair. No torn fur flaps are visible at panel size, so nothing
  says "the pattern tore open": it is a skull badge pinned on a moth. Comic, not a WTF.

**Equal to the kitsune?** NO. Beside her it is a symmetric emblem on a plinth: flat fills, mirrored wings, three
near-identical front-on stances on the same box. Her three faces carry three expressions; the moth's own face is a
mask with no mouth, the same in P1 and P2, and a hat in P3. The P3 skull has an expression, but a cartoon one.

**Encapsulates its tree?** Mostly YES in idea: library (book, ink, script on the forewings), Ink Grimoire (violet slit
eyes in P2), Lich and graveyard (a skull, soul-blue light), phylactery green (the ink). Weak points: the Mourning
King's graveyard has nothing of its own, and P3's skull is a generic pirate skull rather than anything the Lich or the
Mourning King would recognise. Not a collage, not "the Lich with more stuff": PASS with that note.

## The 12 checkmarks
| # | Checkmark | Verdict | Reason |
|---|---|---|---|
| 1 | Phase feel | FAIL (close) | Three poses now exist in greyscale (folded drinking / stilted arms-up / skull face). But P2's "rear" is the same upright body raised on stilt legs; P1 and P2 share head, mask face and expression (only the eye shape changes) |
| 2 | Interesting | FAIL | P3 reads as a cartoon skull with a bun: comic, not unsettling. P2 shows the hard bone skull already, spending P3 |
| 3 | Clarity | FAIL | The steel-blue abdomen stripe reads as a SWORD BLADE (tapered pointed tip) stabbed into the book in P1 and P3, and as a grave cross in greyscale; blurred, the P1 core is darker than the wings so the wings lead; the tome is a plain plinth |
| 4 | Detailed and beautiful | FAIL | Path count matches the kitsune exactly but visible finish does not: flat body fills, mirrored wings, stick legs, a plank tome; the eyes are the only finely finished parts |
| 5 | Threat | FAIL | A badge on a pedestal; P2 on stilts looks fragile; the moth's own face has no mouth or menace; P3's skull grin with brow boxes and tear drops is goofy |
| 6 | Power | PASS | Green ink drunk in P1, violet eyes in P2, soul-blue skull light in P3, all on the boss |
| 7 | Same character | PASS | Same wings, head, antennae, tome, abdomen, palette anchors every phase |
| 8 | Silhouettes | PASS | Every pair under the kitsune's, body-only too |
| 9 | Nothing broken or stray | FAIL | check-art clip FAILS (42); the tome lock plate (previous fix 10 asked to delete the nameplate) still on P2/P3; P3 brow rectangles and teardrop pupils unnameable as anatomy; the P2 forelegs pass in front of the wings as straight poles with question-mark hooks; P2/P3 hind legs are bare stilts from the body to the tome |
| 10 | Smooth motion | NOT VERIFIED | Not measured as the owner sees it (throttled CPU, presented frames, 1x/2x, baked and unbaked) |
| 11 | Motion sense | PASS (weak) | Life in parts only (proboscis sway and swallow, iris dart, jaw talk, antennae). P2's idle is nearly still at panel size (only the irises move; the wing eyes never blink) |
| 12 | Equal to the kitsune | FAIL | See the first questions |

Verdict: **NOT DONE.** 7 FAIL, 1 not verified. Round 2 fixes that landed: P1 fur skull, P1 action, eye anatomy in
P2, shield thorax, books open, forelegs clasp the skull. Not landed or reversed: P2 skull still hard bone (fix 1),
P3 head reads as a hat (fix 2), P3 soul light still a blob plus cartoon eyes (fix 9), the tome plate (fix 10), legs
still sticks (fix 7), and a new clip failure from the P2 spread.

## Unnameable, broken, floating, comic or tame
- The steel-blue stripe: reads as a sword or dagger, not a moth marking (P1, P3; in P2 a short grey bar).
- The P3 rectangular brows: sunglasses frames.
- The P3 blue teardrop pupils: tears or cartoon eyes.
- The P3 blue oval in the mouth: a tongue or a gem.
- The P3 moth head: a hair bun / pompadour; the proboscis: a curl of hair across the brow.
- The P3 hindwing eyes shut: two pistachio or clam shells.
- The tome's small rectangle with a dot (P2, P3): a lock or nameplate.
- The P2 forelegs: two poles with hooks (goalposts, shepherd's crooks).
- The P2 and P3 hind legs: thin stilts; the body floats on them above the tome.
- The P2 abdomen tip: a small dark hook under the body, nameless at panel size.
- The forewings in P2 and P3 stand up like a fly's or bee's wings; with the short banded abdomen it still leans bee.

## Fix list, most important first
Inner coordinates are the file's own (before the 1.28 body matrix).
1. **Fix the clip (check-art must be 0).** In P2 bring the horizontal antennae in (end the shafts near x -66 instead of
   -78/-83, or raise them 20 degrees so they curve up instead of out) and pull the spread forewing tips in by about
   8 units or scale the P2 wing group 0.92 about the shoulder pivot (38.2, 52.2 / mirrored). Shorten the raised
   foreleg tibia so the hook at (-5, -27.2) ends inside 24 units of headroom. Re-run `check-art` with `EBIKI_ONLY`.
2. **P2's skull is still fur, not bone.** Use the P1 fur-pattern skull (soft `#b9a27a`, ragged sockets, fur streaks, no
   ink outline) in P2 too; only allow it a faint glow or one twitch in the idle (the pattern stirring), so the bone
   skull is NEW in P3. Today P2 shows the hard bone skull with separate teeth.
3. **Take the comedy out of the P3 skull.** Delete the two rectangular brow boxes and the angry eyebrow strokes; shape
   the brow ridge into the bone itself (a heavy supraorbital ridge shaded darker, no outline box). Make the skull
   narrower at the jaw and longer (a real skull's cheekbones and a lantern jaw, not an egg). Replace the blue teardrop
   pupils with a small round pinpoint of `#7fd4ff` deep in each socket with a soft layered halo (3 circles at falling
   opacity, no hard edge). Delete the blue oval in the mouth; light the throat with a soft vertical glow behind the
   teeth only. Fewer, longer teeth with gaps (8 upper, 6 lower), some broken, so it reads ancient, not a chattering
   toy.
4. **Make the tearing visible.** Round 2 fix 1 asked for torn fur flaps round the skull's rim; at panel size there are
   none. Draw 6 to 8 dark curled flaps (`#2c211b` with a `#8a6232` lit edge) 4 to 7 units long, peeled outward from the
   skull rim at the cheeks, temples and chin, and 3 falling tufts. This is the WTF: the pattern tore open.
5. **The moth head on P3 must read as a drooping head, not a hat.** Rotate it 20 degrees to one side, lower it so it
   overlaps the skull's crown by about a third (a head hanging over the edge, not sitting on top), show the two antenna
   roots and the half-closed ember eyes from above, and let the proboscis hang straight down as a limp line beside the
   skull (never curling across the brow like a lock of hair). Remove the round dome silhouette.
6. **Recolour the abdomen stripe so it stops being a sword.** Remove the pointed tip (the abdomen ends in a blunt
   furry tip), break the stripe into short segments that follow each band (one per segment, slightly curved), and drop
   its value to sit between the bands (`#4b5560` at 0.8). Lines 473, 524, 579 (`M58.5 86 L61.5 86 L61.5 107.6 L60
   110.4 ...`).
7. **P2 rears as a body, not on stilts.** Tilt the thorax back about 15 degrees, curl the abdomen forward under it (a
   visible curve, not a small hook), and plant the middle and hind legs as bent, spined insect legs gripping the
   tome's top edge (knees out, feet hooked), not straight stilts from the body. Forelegs: three segments with an
   angle at each joint (femur out and up, tibia up and in, tarsus curled into a claw toward the player), spines on the
   tibia, never a straight pole with a crook. Give the moth's own face a mouth in P2: palps flared apart over an open
   dark mouth with the coiled proboscis visible, so its expression changes from P1.
8. **P2 hindwings: wing, not saucer.** Give each hindwing a real moth outline (a scalloped outer edge, a darker
   marginal band, veins radiating from the body crossing the ochre) and let the eye sit off-centre toward the inner
   edge as a marking would. Add a blink to the wing eyes in the idle (lids close for about 120 ms every 4 to 5 s,
   offset left/right), so P2's idle has life.
9. **Delete the tome's lock plate** (P2 and P3) and give the tome book anatomy: page block lines on the fore-edge,
   corner caps, raised spine bands, a darker top board so the moth stays brighter.
10. **Value hierarchy on the core.** Lighten the thorax rim and head with a warm lit edge (`#8a6232` to `#b58646`) and
    darken the wings one step in P1, so blurred the body leads, not the wing triangles.
11. **Legs everywhere are insect legs** (round-2 fix 7 still open): tapered segments, angled joints, two or three
    spines per tibia, hooked tarsal claws visibly over the tome's edge.
12. **Finish by organising, not by count.** 787 paths with 513 repeated `d` values is a mirrored copy count, not
    visible detail. Spend detail where the eye lands: fur texture on the thorax rim and head, scale rows on the wings
    differing left and right only in wear (one bite, one burn), the skull's bone surface (sutures as thin, low-contrast
    lines, never dashes).
13. After the fixes: panel colour, greyscale and blur; 4x zooms; silhouettes again (P2 changes); `check-art` 0 failures
    including the ko step; the owner-view smoothness measure.
