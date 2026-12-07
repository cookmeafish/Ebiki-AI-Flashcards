# Concept sheet: the Death's-Head Moth redesign (`deathmoth`), stage 1 (2026-12-06)

Draft apex of the Crypt tree (top: the Lich; members: graveyard, the Mourning King; library, the Ink Grimoire). The
round-4 drawing is retired by the [apex plan](../plans/2026-12-06-apex-raid-bosses.md) "Decided" line. This is a new,
hand-drawn file. Nothing is drawn yet. Starting direction: "Recommended redesign" in
[review r4](apex-deathmoth-review-r4.md), with [r3](apex-deathmoth-review-r3.md) and
[concept 12](../plans/2026-12-06-apex-raid-bosses-concepts.md).

What I looked at before writing (agent server on 3001, Playwright's bundled Chromium):
- the kitsune panel at 2x;
- the Lich panel;
- the Mourning King and Ink Grimoire boss files with the entrance stripped, and both banners;
- the round-4 moth, all three phases;
- the Swarm Queen panel, the other insect raid boss, so this moth stays clear of it.

Measured on the kitsune (`raids/kitsune.svg`, viewBox 120):
- head roughly y 40 to 81, chin pivot at (60, 81), face about 44 units wide;
- the bust below the chin;
- 816 `<path>`, 132 `<animate*>`.

## 1. Concept and how it fuses the tree
**Concept in three words: the book-eating moth.** The name stays "The Death's-Head Moth": a colossal hawkmoth that
eats what the crypt forgot. The skull printed in its fur turns out to be the crypt's real face.

Personality, constant in every phase: quiet, hungry, scholarly, never frantic. It escalates in power, never in noise.

One signature per member, each redrawn in the moth's own material (fur, scales, wing membrane), never pasted on:

| Member | Its signature in the member's art | Redrawn in the moth as | Where it shows |
|---|---|---|---|
| **Lich** (top) | crowned skull with long upper fangs; phylactery green | **The skull pattern is HIS skull**: long narrow cranium, deep brow, two long upper canines. In P1 and P2 it is drawn in bone-tinted FUR on the thorax. In P3 the same shape is real bone. The family accent is phylactery green (lich `#4dff96`), only as the ink the moth drinks. | thorax, every phase; bone in P3 |
| **Ink Grimoire** (library) | violet slit eye under a gilt brow plate; a book with a drop cap | **The hindwing eyespots are its eye**: violet slit iris, and the gilt brow plate redrawn as a gold-edged scale lid over each eyespot. The forewings are parchment printed with a few lines of faded script and ONE red drop cap. | eyes in P2 (closed seams in P1); script on the forewings every phase |
| **Mourning King** (graveyard) | a pale grey veil around a crowned skull; soul-blue light (tears, lantern) | **His veil is the moth's collar**: the pale grey fur ruff (the real patagia) round the moth's neck. In P1 and P2 it is a mourning mantle. In P3 it falls forward over the bone skull's brow AS ITS VEIL. His soul-blue light is the colour that wakes in the P3 sockets. | collar every phase; veil and blue light in P3 |

It is not a collage: one insect body, one palette family (sepia, bone, ink). Each signature is anatomy the moth already
has: thorax pattern, hindwing eyespots, neck ruff.

It is not the Lich with more stuff:
- no robe, throne, crown or ribcage true form;
- sepia, not purple and green;
- the bone in P3 is a face rising out of fur, not a skeleton body.

It is not the Swarm Queen (amber, black, big red compound eyes, honeycomb, a yellow-and-black banded abdomen):
- no honey amber;
- no red eyes;
- no striped abdomen in view (the bust crops it, and the visible tip is plain umber);
- no comb backdrop.

## 2. Framing and anchor
**A bust like the kitsune.**
- What is in frame: the moth's head, thorax and shoulders, cropped below the chest. Seen face-on, from very slightly
  above.
- The wings sweep up and out BEHIND as a cape filling the sides and top. No plinth, no stilt legs.
- The legs: only the two forelegs show, as curved, hairy, tapering limbs with sickle spines.
- No background. The wings are the character's own aura, like her tails.

Layout in viewBox units (0 to 120). The skull box is fixed in all three phases.

| Part | P1 / P2 | P3 |
|---|---|---|
| Moth head (fur dome, eyes, palps) | about 46 wide, y 18 to 58 (about a third of the frame), centered x 60 | bows forward and down: crown at y about 44, overlapping the skull's top as a hood |
| Mourning collar (grey ruff) | ring under the head, y 52 to 62 | falls forward over the skull's brow as a veil |
| Thorax | broad shield, x about 26 to 94, y 56 to 120 (cropped) | same |
| **Skull, ONE fixed box** | **x 42 to 78, y 60 to 100**, bone-tinted fur pattern | **x 42 to 78, y 60 to 100**, the same outline in real bone |
| Wings | cape behind, roots at the shoulders about (38, 62) and (82, 62) | same roots |

The anchor holds in every phase:
- the same head construction: a tufted fur dome, two deep-set eyes under heavy scale-fur brows, two palps, a coiled
  proboscis, two hooked hawkmoth antennae (thick, finely fringed, hooked at the tip);
- the same face view (frontal);
- the same proportions (head to thorax), the same broad build, the same grey collar;
- the same skull outline in the same box, and the same script-printed sepia forewings.

## 3. The three phases (each sentence: a verb and a mood)
Every phase is a different MOMENT. The pose, the face, the wings and the idle all change. Wings and colour alone are
never the change.

**P1: it DRINKS a page (greedy, unhurried).**
- The moth holds an open book low on the left in its forelegs. One sickle claw pins the page.
- Its proboscis uncoils in a long S down past the thorax, beside the skull and never across it, into the page. The
  script on the page runs off the paper into the tube as a green thread.
- It looks up at you from under its brows while it keeps drinking, the way a cat eats with its eyes on you.
- Wings folded back and down behind it, a tall narrow cape.
- What HAPPENS: a page is being emptied while you watch. The top lines are already blank, and green beads climb the
  proboscis.
- The skull on the thorax is only a soft fur pattern: ragged-edged, mid-value, no outline. You notice it the second
  time you look.

**P2: it SHRIEKS and throws its wings open (alarmed, furious).** The real death's-head moth squeaks when disturbed.
- The book drops out of frame. The head jerks back and up, about 10 degrees.
- The palps flare apart like mandibles, the proboscis snaps into a tight coil between them, and the antennae sweep
  back flat.
- Both forelegs strike forward toward the player, claws open.
- The wings snap up and out into a wide V, uncovering the oxblood hindwings. On each hindwing a gilt-lidded EYESPOT
  opens: a violet slit eye, wet, with veins. It is the Ink Grimoire's eye, and it looks AT you.
- **WTF**: the markings on its wings were eyes, and they move on their own (they track while the moth's own eyes
  stay on you).
- The thorax skull stays FUR. Its only change is a faint stir in the idle (the pattern tightens once, as if it
  breathed). The reveal is saved for P3.

**P3: its back SPEAKS (serene, final, ancient).**
- The moth BOWS: its head drops forward and down over its own chest, right way up, seen from above. The antennae
  droop forward like a hood's brim, the eyes are half-shut and obedient, and the proboscis hangs limp down one side.
- The grey collar slides forward over the skull's brow: the Mourning King's veil.
- Below it, the fur pattern TEARS OPEN along its own outline. Fur curls outward in dark flaps at the temples, cheeks
  and chin, with a few tufts falling. Under it is BONE in exactly the shape and place of the pattern: the Lich's long
  cranium, brow ridge, long upper canines, uneven ancient teeth (some broken).
- The sockets light with one soul-blue pinpoint each. The jaw opens and it SPEAKS.
- The wings lower and spread DOWN and out like a mourning cloak, framing the skull. The hindwing eyes close and tuck
  out of sight behind the forewings, so no closed eye discs read as ears.
- **WTF**: what you took for a pattern is the real face, and the moth is only its hood and its servant.
- This is the clearest phase: one huge pale face in the middle of the darkest field. It is the most impactful: the
  first time the boss has a mouth that talks.

All three are action words with different moods: drinks (greedy), shrieks (alarmed), speaks (serene). P1 and P3 differ
the most:
- head up and looking, against head bowed;
- wings folded tall, against wings spread low;
- the face at the top, against the face at the centre;
- moth-face expression, against skull-face expression.

## 4. Face acting per phase (and how it reads in greyscale at panel size)
Moths have no lids and no mouth. The face acts through four parts:
- the scale-fur BROWS, two heavy tufted ridges that lower or lift over the eyes;
- the EYES, almond-shaped visible parts of dark faceted domes, each with one ember highlight that sharpens or dims;
- the PALPS, two furred fang-like lobes either side of the mouth;
- the PROBOSCIS.

Never round shiny black eyes with a big highlight (that is the cute "fuzzy moth" look). Never an O mouth. Never cat
or owl slit eyes on the moth's own head: the slit belongs only to the wing eyes.

| Phase | Brows | Eyes | Palps | Proboscis | Expression | Greyscale at panel size |
|---|---|---|---|---|---|---|
| P1 | low, angled down to the centre | half-hidden under the brows, looking UP at you; ember a narrow crescent | closed together around the tube | long S, working (beads rising) | greedy and sly, watching you while it feeds | a light collar ring frames a dark head with two bright slits; the S line reads as one clear stroke to the book |
| P2 | lifted and flared up and out | wide, the ember a full hard point | flared apart like mandibles, dark gap between | tight coil, the "bared fangs" | shriek, threat display | head tipped back, a dark wedge between pale palps; two big wing eyes, light lid against dark pupil, read as eyes even without colour |
| P3 | relaxed and drooping (seen from above, they shade the eyes) | nearly shut, ember dimmed to a glint | hanging loose | limp, straight down one side | submission, the servant bows | the moth reads as a dark hood; the face is the white skull with two black sockets, each with a bright point, and a dark open jaw |

The face leads every phase. P1 and P2 it is the moth's head. P3 it is the skull, with the bowed head as its brow and
hood.

## 5. Palette and value plan
One main colour per phase, the power colour of that phase, and the family accent (phylactery green) kept small every
time. Proposed values, to be tuned on the panel:

| Phase | Main | Supporting | Power colour | Family accent (small) |
|---|---|---|---|---|
| P1 | **parchment sepia** (forewing `#6b4a2e`, parchment patches `#d9c49a`) | umber fur `#3a2a1f`, ink `#17110d`, bone-fur pattern `#b9a27a`, collar grey `#a7a3a8` / shade `#6e6a72`, one red drop cap `#8a2a2a` | none beyond the ember eyes `#ffb347` | green ink thread and beads `#4dff96` (the Lich's) |
| P2 | **oxblood** hindwings `#6e1c27` (the Grimoire's crimson cover, deepened) | sepia forewings as P1 | violet eyes `#9b5cff`, gilt lids `#c9a227` | one green bead left in the coiled proboscis |
| P3 | **bone** `#ece0c4` (skull), lit by **soul blue** `#7fd4ff` (the Mourning King's lantern) | wings and moth head darkened one step to `#2a1e16` / `#4a3524` | soul-blue sockets and throat glow | a faint green glint deep in the throat behind the teeth |

Value plan, checked with a 6 to 8 px blur at panel size:
- **P1**: the lightest masses are the collar ring and the head's warm rim light (`#8a6232` to `#b58646` on the fur
  edge), framing the darkest-and-sharpest spot, the eyes with their embers. The book page is light but sits low-left
  and smaller. The skull pattern is mid-value. The wings are one step darker than the body and low in contrast. The
  r4 fault was dark body, light wings: here the head leads.
- **P2**: the head (pale palps, collar, embers) is the brightest point at top centre. The two wing eyes are the second
  focus at the sides: high contrast but smaller than the head. The oxblood hindwings are dark-mid, so the eyes pop out
  of them. The forewings are mid.
- **P3**: the skull is the lightest and largest mass in the whole set, centred. Everything else drops a value step
  (wings, moth head, forelegs), and the veil is a soft mid-grey band on the brow. The soul-blue points are the only
  saturated colour. Blurred, it reads as a pale skull in a dark cloak.

## 6. Silhouette plan
Three clearly different outlines from the boss's own body and wings, while the head-thorax core stays the anchor:

| Phase | Overall outline | Head | Forelegs | Wings |
|---|---|---|---|---|
| P1 | a tall narrow hooded triangle, peak at the antenna tips | upright, at the top | low left, round the book (a bulge low-left, asymmetric) | folded back and down, tight to the body |
| P2 | a wide V or crescent, widest at the top corners | thrown back, antennae flat back | thrust forward and out at mid-height (two hooks breaking the outline) | raised high and wide |
| P3 | a low wide bell (an A shape), flat-topped, widest at the bottom corners | bowed below where the P1 head was; the outline's top drops about 25 units | gripping the skull's cheekbones from the sides | lowered and spread down and out |

- P1 and P3 differ the most: tall and narrow against low and wide, and the head's position moves. This goes against
  the kitsune trap of an unchanged body under a new aura.
- **Body-only run**: the wings ARE the body here, so the body-only run hides only the book, ink, dust and falling tufts.
  Even then the head (up, back, bowed) and the forelegs (book, strike, grip) move the core outline every phase.
- Target from `silhouettes.mjs deathmoth`, full and body-only: each pair at or under the kitsune's same pair. Kitsune
  full: P1-P2 0.671 / P2-P3 0.863 / P1-P3 0.699. Kitsune body-only: 0.626 / 0.591 / 0.700. The body-only P1-P3 pair
  must be no higher than hers, with no margin.
- Headroom: the P2 wing tips and the P1 antenna tips stay inside the frame plus 20% (round 3 failed clip on exactly
  these). The P2 spread is planned inside x -12 to 132, y above -12.

## 7. Construction plan: drawn by hand
Every shape is written by hand as SVG paths in the file, curve by curve, and adjusted by eye on renders. No script
generates, repeats, rotates or assembles parts. Scripts are used only to LOOK and MEASURE.

**Fur edges** (head dome, brows, collar, thorax rim, legs):
- each edge is one closed path whose outline is a run of tufts of VARIED length and curve (3 to 7 units, some
  doubled back);
- layered in three values (shadow tuft mass, mid, lit tips), so fur reads as fur at 4x and as a soft lit rim at panel
  size;
- never a zigzag of equal teeth, never a smooth plate. The shoulders are furred tegulae, not pauldrons.

**Forelegs**, one tapering curved closed path per segment:
- coxa and femur thick and bent, tibia thinner, tarsus thin and hooked;
- the two sides of each segment get different curvature, so no rods;
- joints are overlaps of the segments, never circles or bolts;
- two or three curved sickle spines on each tibia;
- hair tufts along the back edge;
- each claw does something every phase: pins the page, strikes, grips the cheekbones.

**Wings**:
- outline drawn with a scalloped trailing edge;
- veins as tapered strokes radiating from the root (thick at the root, fading out);
- scale texture as small soft dashes in rows following the veins, low contrast;
- the script as 3 to 4 short lines of faded ink marks with one drop cap, on the forewings only.

**Wear**: the right side is NOT a copy of the left. I may mirror a base outline once as a starting point, then edit the
right side by hand:
- a bite notch on one forewing, a burn-browned edge on the other;
- different tears in the trailing edges;
- one antenna bent slightly more than the other;
- the head tilted about 6 degrees in P1.

**Line weight**:
- the outer silhouette at 1.1 to 1.4;
- inner lines at 0.4 to 0.8, tapered where possible (filled shapes rather than strokes);
- no uniform thick outline on every part (the "brass robot" look in r4).

**The skull reveal**:
- the P1/P2 fur pattern and the P3 bone are drawn from ONE outline path in the fixed box (x 42 to 78, y 60 to 100);
- the P3 tear flaps are drawn ALONG that outline, curling outward;
- so the bone is visibly what was under the fur, never a separate object in front of a slab.

Phase layers per the guide: `lg-p1`, `lg-p12`, `lg-p2`, `lg-p3`. Hook wrappers for the fight:
- `lg-deathmoth-head` (pivot at the neck seam, about (60, 58));
- `lg-deathmoth-skull` and `lg-deathmoth-jaw`;
- `lg-deathmoth-wingL` / `-wingR` (pivots at the wing roots);
- `lg-deathmoth-foreL` / `-foreR`;
- `lg-deathmoth-proboscis`;
- `lg-deathmoth-book`;
- `lg-deathmoth-eyesL` / `-eyesR` (the wing eyes);
- `lg-deathmoth-collar`.

**Tools, only to check**:
- `phasepanel.mjs deathmoth` at 1x and 2x, colour, greyscale and a 6 to 8 px blur;
- renders of each phase cropped and zoomed 2 to 4x (face, skull, joins, claws);
- idle frames with the entrance stripped (0 to 4.8 s);
- the HOLES map and the ARM check;
- `silhouettes.mjs deathmoth` (full and body-only);
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-art.mjs` with NO `EBIKI_URL` (clip, joints, moment clip,
  ko hold, idle breath, smooth);
- `grep -o '<path' | wc -l`.

Detail budget: about the kitsune's (she has 816 paths now). Distinct shapes where the eye lands (face, fur, skull,
claws, wing eyes), not mirrored duplicates. Round 3 counted 513 repeated `d` values in 787 paths. Here the repeat count
will be reported with the path count.

## 8. Idle life, in the parts only
The whole figure, the thorax and the full wings never bob, drift or breathe (`check-idle-breath.mjs`). Big parts are
still. Small parts carry the life, each with its own feel:

| Phase | Part | Motion | Feel |
|---|---|---|---|
| P1 | proboscis | a green bead climbs the S every 2.4 s, the tube swells slightly where it passes | swallowing, greedy |
| P1 | page | the top line of script fades out and the next one darkens toward the tube, about every 3 s | something is being emptied |
| P1 | antennae | slow independent sway about their roots, offset timings | listening |
| P1 | wing tip | two or three scale-dust motes fall from the lower wing edge and fade | old, dry, papery |
| P2 | wing eyes | gilt lids blink about 120 ms every 4 to 5 s (left and right offset); the irises dart and track | wrong, alive, watching |
| P2 | palps | fast small quiver (2 to 3 px, quick) | the shriek held |
| P2 | antennae | a short tremble | alarm |
| P2 | skull pattern | one faint tightening every 6 s (small, fur-only) | the hint that it is alive |
| P3 | jaw | opens and closes in a talking cadence (uneven beats, never a metronome) | it speaks |
| P3 | sockets | the blue pinpoints flicker and swell slightly | soul light |
| P3 | fur flaps | small flutter at the tear edges; one tuft at a time drifts down and fades | still tearing |
| P3 | veil fringe | slow sway of the collar's lower edge | mourning |
| P3 | moth antennae | a very small droop sway | the bowed servant |

Speeds follow the rule: a part over 30% of the figure moves 3 px or more at 12 px/s or more, or not at all. Every part
listed above is small. The easing is left to the app (no `calcMode`). `keyTimes` match `values` and end at 1.

## 9. Risks and how I avoid each
| Risk | What would cause it | How I avoid it |
|---|---|---|
| **Cute** ("fuzzy moth" meme) | big round shiny eyes, a fluffy round head, pastel fur, a small smile | deep-set almond eyes under heavy brows with an ember, not a white highlight; hard tufted silhouette edges; dark umber fur with a hot rim; fang-like palps; sickle spines |
| **Comic** | an O mouth, cartoon brows or teardrop pupils, a head that reads as a bun or hat, a flexing pose | the face acts through brows, embers, palps and proboscis only; the P3 head bows right way up as a hood; the P2 forelegs strike forward, never raised beside the head; soul light as pinpoints with a soft falloff, never teardrops or a mouth gem |
| **Robotic** | rods, round joints, bolts, uniform outlines, plates, pauldrons | hand-drawn tapering curved segments, overlapping joints, fur on every edge, varied line weight, furred tegulae |
| **Badge or pirate skull** | a separate skull object, an egg dome, even fang rows | one outline shared with the fur pattern, torn flaps along it, the Lich's long cranium and canines, uneven broken teeth, the veil on the brow |
| **Tame / weak** | slim build, a timid pose, a small face | broad furred thorax filling the frame bottom; a predator's look from under the brows in P1; a threat display in P2; an ancient talking skull in P3; wings as a frame-filling cape. Bigger than the Lich in presence, never a scholar bug on a plinth |
| **Cluttered** | ink droplets everywhere, many books, dust, script on every surface, every member's prop | one book (P1 only), one ink thread, three dust motes, script only on the forewings, no background, one signature per member; every element nameable in one word: book, ink, dust, script, eye, collar, veil, flap, tuft |
| **The skull spent early** | a crisp bone skull in P2 | the pattern stays soft fur through P2 |
| **P2 eyes lost or ears** | eyes centred on round saucer wings; closed eyes in P3 | scalloped, veined hindwings with the eye set off-centre toward the inner edge; in P3 the hindwings tuck behind the forewings |
| **The Mourning King missing** | (r3, r4) | the collar and veil are anatomy present every phase; the P3 soul blue is his lantern's |
| **Clip, joints, ko** | wing tips or antenna tips past the headroom; a head swinging off its neck | spreads planned inside the box with a margin; the head pivots at the neck seam; check-art for the boss alone, 0 failures, before anyone sees it |
| **Too like the Swarm Queen** | amber and black, red compound eyes, a striped abdomen | sepia, oxblood and bone; dark ember eyes; no visible stripes; no comb |

## Coordinator notes on approval (2026-12-06)
Approved as written, with the hooked hawkmoth antennae, the long proboscis and the entrance below. Two notes:
1. P3 is serene in MOOD but must read as the MOST threatening phase (like the kitsune's serene, divine, dangerous P3):
   the talking bone jaw and blue sockets are a deadly thing speaking, never calm or cute.
2. P2's WTF (the wing eyes open and look at the player) must read in one second at panel size and in greyscale.

## Left for the fight step
- The entrance (approved by the coordinator, 2026-12-06): a flutter-in on short erratic wingbeats that ends with the
  wings folding into the P1 cape. The entrance code is written in the fight step, not with the art.
- The `bookworm` ability idea is unchanged. The P1 drunk page is its visual tie.
