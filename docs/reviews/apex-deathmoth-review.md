# Independent review: the Death's-Head Moth (`deathmoth`), draft apex of the crypt tree (2026-12-06)

Reviewer did not draw it. Read: CLAUDE.md's three starred raid-art sections, `docs/legends-art-guide.md` RAID BOSSES,
`docs/raid-art-lessons.md`, the concept (entry 12 of
[the concepts](../plans/2026-12-06-apex-raid-bosses-concepts.md)), [its review](2026-12-06-apex-concepts-review.md) and
the [artist's log](apex-deathmoth-art.md) (its verdicts not trusted).

## What I looked at (my own renders, agent server on 3001, Playwright's bundled Chromium, muted)
- Owner view: `phasepanel.mjs deathmoth` and `phasepanel.mjs kitsune`, colour, greyscale, and a 7 px blur.
- The same panel at 4x device scale, each phase cropped whole, then zooms on the moth's head, the skull, the leg joints,
  the P2 hindwing eye and shoulder joint, the P3 head on the skull and the P3 forelegs.
- Idle frames per phase from the file (entrance stripped, `setCurrentTime` 0 / 0.7 / 1.4 / 2.1 / 2.8 / 3.5 s).
- Measured: `silhouettes.mjs deathmoth` (full and with books, tome, dust and motes hidden),
  `EBIKI_ONLY=raids/deathmoth check-art.mjs`, path and animation counts.

Numbers: 448 paths, 41 animations (the kitsune 787 at e7328b3, 816 now). Silhouettes full P1-P2 0.535 / P2-P3 0.629 /
P1-P3 0.453 (kitsune 0.671 / 0.863 / 0.699); body-only 0.469 / 0.584 / 0.383, PASS. check-art: 0 failures, 1 overdraw
warning (proboscis highlight). File ends with `</svg>`. Not measured: presented frames under CPU throttling in the real
asset view, baked vs `__ebikiNoBake`; the HOLES map.

## First questions
**Every phase interesting, P2 and P3 a WTF?** NO, not yet.
- P1 "drinks a page": at panel size it reads as a moth sitting on a plinth with a green hose curling from its cheek into
  a green puddle. The open book is a sliver; nothing is visibly drained. Blurred, the green line disappears. Weak action.
- P2 "the eyespots open as eyes": the strongest phase. But the eyes sit small inside yellow discs ringed with tick
  marks, so they read as two gauges or clock faces with eyes pasted in, and the BODY is P1's exactly (same thorax,
  head, expression, height); "rears, forelegs up" is not drawn.
- P3 "the skull on its back is its real face": the reveal is already spent. In P1 and P2 the skull is an ink-outlined
  cartoon skull with separate teeth and dark sockets, the brightest, highest-contrast face in the picture, bigger than
  the moth's own head. The viewer reads the skull as the face from the first second, so P3 is that same skull drawn
  larger with blue eyes and an open jaw: the "only adds size and colour" FAIL. The moth's head on top reads as a
  helmet or hat (the crown slot the concept review removed), and the forelegs crossed behind the skull read as
  crossbones: a Jolly Roger patch, not a moth whose markings came alive.

**Equal to the kitsune, would it hang beside her?** NO. Beside her panel it is darker, flatter and smaller in
presence: a mirrored emblem on a plinth (a badge or biker patch) against her three expressive, lit, different moments.
Her face changes expression every phase; the moth's head is the same mask in P1 and P2 and a hat in P3.

**Crypt tree without being the Lich with more stuff?** Mostly yes in P1 and P2 (insect, sepia, the Grimoire's violet
slit eyes, the library tome, phylactery green). P3 slides back toward the tree's own skeletons: a big grinning skull
with glowing blue eyes (the Lich's head plus the Mourning King's soul blue) wearing a dark dome on top. Fix 1 and 2
keep P3 a MOTH's reveal.

## The 12 checkmarks (judged on the owner-view panel, as the owner)
| # | Checkmark | Verdict | Reason |
|---|---|---|---|
| 1 | Phase feel | FAIL | P1 and P2 share the same body pose, head and expression; only wings, proboscis and eye colour change. "Rears, forelegs up" is not drawn |
| 2 | Interesting | FAIL | P3's WTF is spent: the skull is already the face in P1 and P2, so P3 is the same skull bigger. P2's eyes read as gauges |
| 3 | Clarity | FAIL | P1's action (drinking the page) is unreadable at panel size and gone when blurred; the core is darker than the wings, so the wings lead the eye |
| 4 | Detailed and beautiful (vs kitsune, no chosen version yet) | FAIL | 448 paths vs 787; big flat fills (round dark thorax, plank tome), mirrored flat wings, clip-art skull; finish well under hers |
| 5 | Threat | FAIL | a squat symmetrical badge sitting on a pedestal; the round thorax plus the short yellow-black striped abdomen reads as a BEE; the moth's head is small and its face never changes |
| 6 | Power | PASS (weak) | green ink in P1, violet eyes in P2, soul blue in P3, all on the boss; P1's green is too thin to register |
| 7 | Same character | PASS | same head, wings, abdomen, tome and antennae every phase |
| 8 | Silhouettes | PASS | every pair under the kitsune's, body-only too (measured above) |
| 9 | Nothing broken or stray | FAIL | "what is that?" items: dashed lines on the P3 skull's brow and chin (the rejected dashed "text" is back), a spiral glyph on the P2/P3 forehead, tick marks round the eyes, three glowing beads on the proboscis, red target rings on the wings, a nameplate on the tome, P3 tears that read as eyelashes, crossbones legs; legs are tubes with ball knobs (the Mirror Knight lesson) whose feet vanish behind the tome |
| 10 | Smooth motion | NOT VERIFIED | check-art's idle-breath and smooth checks pass; not measured as the owner sees it (throttled CPU, presented frames, 1x/2x, baked and unbaked) |
| 11 | Motion sense | PASS | life in parts only (antennae, proboscis beads, iris dart, jaw talk); nothing whole-figure. Idle is small: P1 and P2 barely move at panel size |
| 12 | Equal to the kitsune | FAIL | see the first questions |

Verdict: **NOT DONE.** 7 FAIL, 1 not verified. The concept is still the best on the sheet; the execution spends its
best reveal in P1 and reads as a bee badge.

## Fix list, most important first (inner coordinates are the file's own, before the 1.28 body matrix)
1. **Give the P3 reveal back: the P1/P2 skull becomes a FUR PATTERN.** Redraw the `lg-p12` skull (`M47.5 64 C47.5 57.5
   53 54.5 60 54.5 ...`, fill `#e2cf9c`) with NO ink stroke: fill `#b9a27a` at 0.85, a tufted contour (8 to 10 small fur
   notches pointing outward), sockets as soft fur patches `#3a2a1f` with ragged edges (no hard outline), no separate
   teeth (4 or 5 short dark fur streaks across a pale band), scaled 0.8 about (60, 64). It must be clearly LOWER
   contrast than the moth's head. In P3 the bone skull is a new, hard, ink-outlined object pushing OUT of that fur:
   torn fur flaps (`#2c211b`, jagged, curled back) round its rim and two or three tufts falling, so the player sees the
   pattern tear open into a real skull.
2. **Make the moth's head the P1/P2 face, and in P3 a bowed head, never a hat.** P1/P2: head 1.25x about its neck,
   ember eyes `#ffb347` with a `#fff4c0` glint, the proboscis root between the palps at the head's centre line (not off
   the cheek). P2: the eyes widen to rounds with a slit pupil and the palps flare (a new expression). P3: the head
   droops forward and 15 to 20 degrees to one side, seen from above (top of the head, antenna roots), its two eyes as
   downcast half-moons, palps and the uncoiled proboscis hanging limp over the skull's brow. Delete the spiral glyph on
   the forehead (`lg-deathmoth-proboscis` coil in P2/P3): a coil belongs under the head, not printed on the bone.
3. **Kill the bee read; give it a moth's body.** Thorax: replace the round lens (`M31 56 C36 50 47 47.4 60 47.4 C73
   47.4 84 50 89 56 ... 60 87 ... 31 56Z`) with a shield: a broad flat shoulder line at y 48, straight sides tapering to
   a narrow waist (x 50 to 70 at y 86), fur tufts along the shoulder edge. Abdomen: lengthen 30% to a sharp tip, bands
   `#d39a2e` to `#a87a35` and half as tall, add the real death's-head steel-blue dorsal stripe `#5d6b7a`, 3 units wide,
   down the middle.
4. **P2 must REAR (a new pose, not P1 with wings open).** Lift thorax and head 8 units, curl the abdomen tip forward
   under the body, and raise both forelegs ABOVE the shoulders in front of the forewings: femur up and out, tibia up,
   tarsus a hooked claw with two spines, outlined 1.6 so they read against the pale wing. Then P1 (folded, head down,
   drinking), P2 (reared, claws up, eyes flashing) and P3 (head bowed, skull risen) are three poses in greyscale.
5. **The eyespots must read as wing markings that became eyes, not gauges.** Remove the tick marks round each eye
   (the dark ring at r 11.8 and its dashes). Enlarge the eye to about r 8.5 inside the r 11.8 disc. The disc's
   concentric ochre and black rings become the EYELIDS (the eye opens through the pattern: lids drawn as two
   membrane-coloured arcs pulled back). Add a wet highlight and three thin red veins. In P1, show 4 to 6 units of
   hindwing under each folded forewing with the eyespot ring CLOSED (a plain marking), so P2 pays it off.
6. **Make P1's drinking an action you see in one second.** Open the tome big: two fanned pages rising 15 to 20 units,
   with dark ink lines on the left page; the ink lifts off the page as a visible stream (5 or 6 droplets and letter
   fragments) up into the proboscis tip; the lines nearest the tip are faded (eaten). Drop the three glowing beads; one
   swallow bulge travelling up the tube is the idle. Green stays small (family accent).
7. **Legs are insect legs.** No tubes with round knobs: tapered segments, angled joints, two or three spines per tibia,
   and tarsal claws hooked over the tome's front edge (feet visible, not hidden behind it).
8. **P3 forelegs grip, never cross.** Remove the X behind the skull (crossbones). The forelegs come from the shoulders
   and clasp the skull's cheekbones from the sides, claws curled over the zygomatic arches.
9. **P3 soul light, not a blue tongue and cartoon pupils.** Delete the solid blue oval in the mouth; light comes from
   deep in the throat as a soft vertical glow (layered opacities of `#7fd4ff`, no shape edge). Sockets: deep dark with a
   small blue pinpoint flame each, not big blue irises with white glints (a well-known game skeleton's look).
10. **Strays out.** Delete the dashed lines on the P3 skull's brow and chin and the crack's tick ends; the nameplate
    rectangle on the tome; the P3 tear streaks (they read as lashes: if kept, make them one running ink drip per eye
    from the inner corner, 2 units wide, glossy). Move the palette tint off the red target rings to something that
    already reads (the tome's leather cover or the eyespot's outer ring) and delete the rings.
11. **Value hierarchy.** The core must be the brightest: thorax fur `#2c211b` to `#4a3628` with a lit rim `#8a6232`,
    wings one step down (`#e9d6a8` to `#d8c08e`), the tome darkest. Today the wings lead the eye.
12. **Finish to her level.** Organise more detail, do not pile it: burnt deckle edge and a darker termen band on each
    forewing, fur tufts on the thorax rim, the tome given book anatomy (page block lines, corner caps, spine bands).
    Target at least the kitsune's 787 paths, spent on the character.
13. File header comment still describes the old stack of books, ink text lines and drop cap; update it.

After the fixes: re-run the panel (colour, greyscale, blur), the 4x zooms, silhouettes (the P2 rear will change the
numbers), check-art, and the owner-view smoothness measure that was not run here.
