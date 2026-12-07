# Concept sheet v2: the Death's-Head Moth, "decoy head" construction (`deathmoth`) (2026-12-07)

Draft apex of the Crypt tree (top: the Lich; members: the Mourning King, graveyard; the Ink Grimoire, library). This
replaces the construction in the [first concept sheet](apex-deathmoth-redesign-concept.md) after
[r6](apex-deathmoth-review-r6.md) and [r7](apex-deathmoth-review-r7.md) found two faults built into it:
1. the skull pattern had to read in P1 and P2 to be the signature, so the P3 skull reveal was always spoiled;
2. a moth head drawn on top of the skull always read as headwear (a hood in r5, a fur hat in r6, a beetle in r7).

Nothing is drawn yet. The ability is fixed: **Bookworm** (`src/features/legends/abilities/deathmoth.js`). Once per
phase an honest skip costs no heart: the moth eats the page and heals 1. So the book stays, in every phase.

What I looked at before writing (agent server on 3001, Playwright's bundled Chromium):
- the owner-view Phase drawings panel for the current `deathmoth.svg` and for the kitsune;
- the Lich panel and the Mourning King and Ink Grimoire boss art;
- the current file's structure (344 paths, hook wrappers listed in section 8).

The draft was attacked by an independent reviewer; its 14 findings and how each was settled are in section 12. This
version already includes the fixes.

## 0. The construction in one paragraph
**The body was the face.** The moth's real face is a skull on the FRONT of its thorax. In P1 and P2 that chest is
sealed in a torn grey silk casing (the moth's own cocoon silk, spun in the Mourning King's grey) and covered by the
forelegs and the book. So no skull, no bone colour and no skull lines are visible at all.

The moth head on top is a DECOY. It acts, drinks and shrieks, and it sits on ONE fixed neck root in every phase.

In P3:
- the casing SPLITS down the middle and its two torn sheets peel aside and sag;
- the chest underneath is a huge insect skull, built from pale chitin plates, which opens its jaw and looks at you;
- the decoy head goes limp and drops sideways off its neck root, over the right shoulder.

The skull sits BELOW the neck root, never where the head was, and the head is never on, above or in front of the
skull. The skull is the biggest, brightest thing in P3, and only in P3.

**Artist brief vocabulary** (process lesson: words in a brief produce the look). Never use: hood, cowl, cloak, mantle,
robe, shroud, veil-over-head, executioner, wrapped, wound, bandage, corpse. Use: casing, silk sheet, split, peel,
spread, pinned.

## 1. The three moments (each one sentence: what HAPPENS, the WTF)
| Phase | Moment (verb, mood) | What happens, caught mid-way | WTF |
|---|---|---|---|
| **P1** | It **DRINKS** the book while it watches you (greedy, unhurried). | The moth holds an open book against its sealed chest with its proboscis in the page. The top lines are already blank, green ink beads climb the tube, and the dark pseudopupils of its compound eyes are fixed on you. | (P1 needs an action, not a WTF.) A boss feeding on a book, watching you while it eats. |
| **P2** | It **SHRIEKS** and throws its wings open (alarmed, furious). | Disturbed mid-meal, it moves all at once: the head snaps up and back, the palps flare open, the wings snap up into a V and the two hindwing markings OPEN as eyes. One foreleg lunges at you; the other clutches the shut book against the straining casing. | The markings on its wings were eyes, and they track you while its own eyes shriek. |
| **P3** | Its **BODY SPEAKS** (serene, final, deadly). | The casing is splitting down the middle, its two sheets mid-peel. Under it the chest IS a skull, opening its jaw with blue light in the sockets. The head that drank and shrieked hangs dead on its neck off to the side. | The head was never the face. The body was. |

The verbs differ (drinks / shrieks / speaks) and so do the moods (greedy / alarmed / serene and deadly).

P1 and P3 differ the most:

| | P1 | P3 |
|---|---|---|
| The face | the head at the top | the chest in the centre |
| The head | alive, watching you | dead, hanging to one side |
| The wings | a low delta | a flat pinned spread |
| The chest | sealed | split open |

## 2. Silhouette per phase (viewBox 0 to 120, headroom 20% each side)
**One fixed neck root in every phase: about (60, 36).** The head sits on it in P1 and P2 and hangs from it in P3. A
short furred neck under the collar is visible in P1 and P2 too, so the P3 neck is the same part, now stretched by the
dead weight, never a stalk appearing from nowhere.

**Nothing above shoulder height except the head and antennae, in any phase.** There is never a pointed or arched
outline round the head, whether from silk OR from wings.

**P1: a low, wide delta (a broad triangle with the head on top).**
- Outline: the head and antennae up to y about -10; the shoulder line at about y 44; the base full width, x about 0 to
  120, with the wing tips into the headroom at the bottom corners.
- Head: upright, y about 0 to 34, on the root.
- Forelegs and book: both forelegs in front at chest height, holding the open book across the chest.
- Wings: folded flat and swept back in a hawkmoth's resting delta. Their leading edges run from the shoulders DOWN and
  out to the bottom corners, never up past the shoulders.

**P2: a wide V / crescent, widest at the top corners.**
- Outline: wing tips into the headroom at about (-14, -12) and (134, -12).
- Head: snapped back 25 to 30 degrees. The palps rise above the eye line and the pale frons underside shows.
- Forelegs and book, asymmetric:
  - the right foreleg lunges forward and to the side, its claw drawn larger (foreshortened) and crossing the frame
    edge;
  - the left foreleg clutches the shut book to the chest.
- Wings: forewings up and out. The hindwings fan below them with the eyes at mid height, at x about 4 to 30 and 90 to
  116. They are not mirrored: the left eye sits a little higher.

**P3: a flat wide cross (a pinned specimen).**
- Outline: the wings spread flat and level across the middle, x about -16 to 136, y about 14 to 100. The skull dome
  sits in the centre below the neck root, and the dead head hangs to the right.
- Head: dead, hanging off the root to the right, three-quarter view, at x about 76 to 106 and y about 26 to 56. It
  overlaps the right wing root, never the skull.
- Forelegs and book:
  - the leg roots sit under the skull's cheekbones, in visible fur;
  - the left foreleg lets the book fall shut, low left, in the leg's shadow;
  - the right foreleg tears a casing sheet aside.
- Wings: spread flat and level, hawkmoth-pointed forewings with veins and oxblood showing at the edges. The hindwing
  eyes are shut and tucked behind the forewings, so no eye discs show.

Each pair of phases now differs in a clear way:
- P1 (wide base, narrow top) and P2 (wide top) are opposite triangles.
- P3 (wide in the middle, flat across) differs from both, and its top is asymmetric (the head hangs off one side).

**Body-only run.** Use `--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`. The casing counts as body
and is not hidden.

**Targets.** Run `silhouettes.mjs deathmoth`, full and body-only. Each pair must be at or under the kitsune's same pair:
- full: P1-P2 0.671, P2-P3 0.863, P1-P3 0.699;
- body-only: P1-P2 0.626, P2-P3 0.591, P1-P3 0.700. The P1-P3 pair is no higher than 0.700, with no margin.

The wide P1 base moves P1 toward P3's width. If the body-only P1-P3 pair comes out over 0.700, widen the gap
through the P3 wing height (flat and level against P1's sloping delta) and the head position, not by narrowing P1
again.

## 3. Value plan (greyscale, blurred 6 to 8 px at panel size)
| Phase | 1st (brightest) | 2nd | 3rd | Dark |
|---|---|---|---|---|
| **P1** | the moth's FACE: pale ash-grey frons stripe and palp tips, the ember rings round the two pseudopupils, the lit fur rim on the head | the book's page, low and smaller, one step below the face | the grey collar ruff framing the head; the silk casing's fold highlights | the casing mid-dark grey; the wings a step darker |
| **P2** | the FACE (pale flared palps round the dark open mouth gap, frons underside, collar) at top centre | the two wing eyes: pale gilt lids and yellowed whites round violet irises, high contrast but smaller than the face | casing highlights, the lunging claw tip | oxblood hindwings dark-mid, so the eyes pop; forewings mid |
| **P3** | the SKULL, the largest light mass in the set, centred | the soul-blue pinpoints in the sockets and the throat glow | the dead head, ONE step below the skull's shadow side, with its frons stripe and hooked antennae still readable; the casing's torn lit edges | the wings a step darker; the shut book in the leg's shadow |

Rules held in every phase:
- **No bone colour and no skull shape on the torso in P1 or P2.** The casing is mourning grey with lavender-grey
  shadows. The bone colours (`#ece0c4`, `#b9a27a`) exist only in P3.
- The casing never outshines the face: its brightest fold highlight is at most the collar's value.
- In P3 no paper shows. The book is shut in shadow; there is no page in the jaw (dropped: it could read as a tongue or
  as comic).

## 4. How the P3 reveal stays hidden in P1 and P2
**Covered three times over.** In P1 and P2 the chest has:
- the silk casing (chest ONLY: it never covers the wings in any phase, so P2's wing snap needs no cloth to vanish);
- the forelegs folded across it;
- the book (open in front of it in P1, clutched against it in P2).

**No hint drawn under the casing.** There are no sockets, no nose, no teeth row, no rounded lump with features and no
glow through the silk. The folds follow a plain rounded thorax. The skull is drawn ONLY inside the `lg-p3` layer.

**The one foreshadow** (allowed, not a reveal): in P2 the casing strains.
- Creases radiate across it.
- A seam down its middle is pulled taut (the line P3 splits along).
- One torn silk end flutters.

It says "something under there" without saying what.

**The name stays honest.** P1 and P2 are still a death's-head moth by:
- its anatomy: hawkmoth head, hooked antennae, sepia forewings with script, oxblood hindwings;
- its name on the card.

The skull is the payoff, not a signature that must show early.

**A split, not a costume taken off.** The casing is the moth's own silk and the skull is the moth's own chitin. P3 is a
casing splitting along its seam (like a cocoon or a moult), never a garment removed to show a skeleton.

## 5. The head: built so it can never read as headwear, goggles, owl or beetle
**A hawkmoth wedge**, about 32 to 34 units wide, narrowing to the palps.
- **The compound eyes** are part of the head's OUTLINE: two kidney-shaped dark masses forming the upper sides,
  overlapped at the top by scale-fur tufts. Never round domes bolted on.
- Each eye has a fine facet hatch, a warm rim band and a dark **pseudopupil**: the real dark spot that seems to follow
  the viewer, ringed in ember.
  - P1: aimed at the player (the gaze).
  - P2: wide and hard.
  - P3: gone (dead eyes).
- No round frontal eye discs, no brow boards, no centre ridge.

**The rest of the face:**
- the pale ash-grey **frons** (the strip between the eyes, down to the palps) is the face's light;
- two furred **palps** close in front like a snout and open like fangs in P2;
- the **proboscis** comes out between them;
- the **hooked antennae** are thick and finely fringed, the two not identical (the head's signature shape).

**In P3 the head is in only one place: hanging off the same neck root to the right.**
- It is three-quarter (not underside-on), one value step below the skull.
- Frons, palps and antennae keep the P1 construction, so it is obviously the same head, now dead:
  - the palps slack;
  - the eyes without pseudopupils;
  - the antennae trailing down over the right wing root;
  - the proboscis hanging straight down, with the LAST green bead still in it (a rhyme with P1).

## 6. Figure size and framing (120 x 120 box, 20% headroom)
For comparison, the kitsune: head y 40 to 81, face about 44 wide, filling the width with her tails into the headroom.

| Phase | Face box | Figure extent | Against the kitsune |
|---|---|---|---|
| P1 | head x about 43 to 77, y about 0 to 34 | antennae to y -10; the delta base x 0 to 120 and past, cropped at the bottom | at least her width and height |
| P2 | head about y -4 to 30 (snapped back) | wings x -14 to 134, y -12 to 120 | wider than her, into the headroom like her P2 foxfire |
| P3 | **skull x about 32 to 88 (56 wide), crown y about 38, sockets y about 58, cheekbones y about 72, jaw closed to y about 96, open to about 104; centred** | wings x -16 to 136, y about 14 to 100; the dead head at upper right | the skull is wider than her face (56 against 44) and sits in the middle of the box; the top of the box holds the neck, the hanging head and the wing leading edges |

Headroom: every part stays inside x and y -24 to 144 over every loop (`clip`). The parts to watch are the P2 wing
tips and the P1 antenna tips.

## 7. Palette (one main colour and one accent per phase)
| Phase | Main | Supporting | Accent |
|---|---|---|---|
| P1 | parchment sepia forewings `#6b4a2e` with script lines | silk casing `#5f5a66` (highlight `#8d8794`, shade `#3e3a45`); umber fur `#3a2a1f`; ash frons `#c9c4bc`; collar grey `#a7a3a8`; book page `#d9c49a` with one red drop cap `#8a2a2a` | ember eyes `#ffb347`; green ink thread and beads `#4dff96` (the Lich's, small) |
| P2 | oxblood hindwings `#6e1c27` | as P1, the book shut (drop cap hidden) | ember (the moth's eyes) and violet `#9b5cff` with gilt lids `#c9a227` (the wing eyes) ONLY: no green, no red cap |
| P3 | bone chitin `#ece0c4`, shaded `#b9a27a` | everything else one value step darker; the casing darker grey | soul blue `#7fd4ff` (the Mourning King's lantern) in the sockets and throat; the single green bead in the dead proboscis |

The family ties are each drawn in the moth's own material, never pasted on:
- **the Mourning King**: the casing's grey (his veil's colour, as silk) and the P3 soul blue;
- **the Ink Grimoire**: the hindwing eyes and the forewing script;
- **the Lich**: the green ink and, in P3, a skull at all.

The skull is NOT the Lich's cranium. It is an insect skull: pale chitin plates meeting at visible sutures, the sockets
ringed with a faint facet hatch, fur parting round the cheekbones along the split seam, and uneven fangs set in
mandible-like plates (some broken, one gap). It reads instantly as a skull and never as the Lich or the Reaper.

## 8. Parts kept from the current file and parts drawn new
**Kept** (from `public/assets/legends/raids/deathmoth.svg`, reworked in place, not regenerated):
- the **book** (the best-finished part in r6 and r7), with its drop cap and script. It now shows in all three phases:
  open and drunk in P1, clutched shut in P2, falling shut in shadow in P3.
- the **hindwing eyes** (the Grimoire's violet slit eye with the gilt lid) and their blink and iris-dart idle;
- the **P3 menace**: the uneven fangs with a gap, the blue pinpoints, the talking jaw idle and its uneven beat. These
  are redrawn into the new insect skull, about 1.5x larger.
- the P1 **proboscis S with the climbing green beads**, with the 22 px snap-back fixed: the bead fades out at the end
  of its loop and in at the start, never jumps;
- the **oxblood hindwing** colour and the forewing script idea;
- the hook wrapper NAMES and pivots where the part still exists: `lg-deathmoth-wings`, `-wingL`, `-wingR`, `-body`,
  `-skull`, `-jaw`, `-collar`, `-book`, `-foreL`, `-foreR`, `-head` (pivot moves to the fixed neck root, about
  (60, 36)), `-proboscis`, `-eyeL`, `-eyeR`, `-tufts`.

**Drawn new, by hand.** No script generates, repeats or assembles parts; scripts only look and measure.
- the **head** (section 5), the **neck** (short in P1/P2, stretched in P3), the **dead-head pose**;
- the **thorax and fur**:
  - tufts of varied length in three values along every furred edge, no stamped tuft;
  - furred tegulae across a broad shoulder line under the collar;
  - a flier's taper, never a barrel or a flat-cut block.
- the **silk casing** (new wrapper `lg-deathmoth-casing`, pivot at the chest):
  - P1: smooth broad diagonal sheets, chest only;
  - P2: the same sheets straining, with the taut seam;
  - P3: split, two sheets peeling aside.
  - Ragged hems, no straight edges, no points, no thin horizontal bands (they read as a mummy).
- the **insect skull** (section 7);
- the **wings, both sides by hand**, no mirrored wing:
  - a bite notch on one forewing and a burnt edge on the other;
  - different tears in the trailing edges;
  - veins tapering from the root, scale texture as low-contrast dashes;
  - three poses: P1 resting delta, P2 V, P3 flat spread.
- the **forelegs**:
  - tapering, hairy, curved segments with sickle spines, joints drawn as overlaps;
  - their roots visible under the collar in P1/P2 and under the cheekbones in P3;
  - every claw does something: holds the book, lunges, clutches, tears the casing.
- **`fx/deathmoth.jsx`** and the `impact/bosses/deathmoth.*` files at the fight step (none exist yet), including the
  knockout hold below.

**The detail bar:**
- There is no owner-chosen version: the draft was never approved and no earlier round was shown to the owner. The bar
  is therefore the kitsune, plus the r6 file (`.scratch/apex-deathmoth/redesign-round3-reviewed.svg`, the most detailed
  round), judged on the render side by side (colour, greyscale, 4x crops). A path or shape count is reported but never
  used as the bar (r7 measured the kitsune at only 247 distinct shapes, so a count proves nothing).
- Detail goes where the eye lands: the face, fur edges, casing folds, skull sutures, claws, wing eyes.
- Every element is nameable in one word: head, neck, antenna, eye, palp, proboscis, collar, casing, wing, wing-eye,
  foreleg, claw, book, skull, jaw, fang.

## 9. Idle (in the parts only; no whole-figure motion)
| Phase | Part | Motion | Feel |
|---|---|---|---|
| P1 | proboscis | a green bead climbs every 2.4 s, fading in and out (no snap) | swallowing |
| P1 | page | the top script line fades as the next darkens toward the tube | being emptied |
| P1 | antennae | slow independent sway, offset timings | listening |
| P1 | pseudopupils | a small shift that keeps them on you | watching |
| P2 | wing eyes | gilt lids blink about 120 ms every 4 to 5 s, left and right offset; irises dart | alive, wrong |
| P2 | palps | small fast quiver | the shriek held |
| P2 | casing | one torn end flutters; the seam creases tighten once in a while | straining |
| P3 | jaw | talking cadence, uneven beats | it speaks |
| P3 | sockets | blue points flicker and swell slightly | soul light |
| P3 | casing sheets | the torn hems ripple; the lower sheet sways | still peeling |
| P3 | dead head | antennae swing a little; the proboscis tip and its green bead sway | dead weight |

Big parts (wings, thorax, skull) never breathe or bob. A big part moves 3+ px at 12+ px/s or not at all.

## 10. Knockout (held pose in `[data-down]`, `fx/deathmoth.jsx`)
**Numbers.**
- The DEFEATED tag starts 10 px above the box's bottom edge (`top: calc(100% - 10px)`). The compact arena's box is
  about 68 px, so the tag covers roughly box y 102 and below in viewBox units.
- The open jaw reaches y about 104, so the held pose CLOSES the jaw partly and lifts nothing down. Held jaw tip at
  y 98 or above.

**Cinematic** (fight step):
- the last green bead drains out of the dead head's proboscis as the sockets go dark from the outside in;
- the jaw cracks;
- the wings shed their scales as a burst of dust and blank paper scraps;
- the book drops shut.

**Held pose:**
- the skull tilted about 10 degrees, the jaw half shut and cracked, the sockets dark;
- the wings folded down about 20 degrees at the roots, kept inside the box sides;
- the dead head hanging straight down from its root, still above y 60;
- no translate of the whole figure down by more than 3 units, no shrink;
- opacity never under 0.25.

**Budget:** at most 30% of the figure lost in the compact arena (outside the card plus under the tag), against the 55%
limit; the skull stays wholly above the tag. This is an estimate. It is proved with `check-ko-hold.mjs` (both
layouts) at the fight step, not assumed.

## 11. Risks and rejected looks checked
| Risk / rejected look | How this design avoids it |
|---|---|
| Hood, cowl, pointed or arched outline round a head (the Seraph's hood, r5) | nothing above shoulder height but the head and antennae in any phase. The P1 wings are a low delta whose edges run DOWN from the shoulders. The casing is chest only. |
| Headwear on the skull (hood r5, fur hat r6, beetle r7) | one fixed neck root above the skull; the dead head drops sideways off it; it is never on, over or in front of the skull |
| "The Lich (or the Reaper) took his hood off": a costume reveal | an insect skull of chitin plates, not the Lich's cranium. The silk is the moth's own, split along a seam. The P3 wings are a flat pinned spread, not a cape. None of the garment words appear in any brief. |
| "Its face turned into a skull" | the skull sits below the neck root (crown y 38); the head stays and dies beside it |
| The limp head reading as a second creature or a dead animal | the same construction as P1, three-quarter view, one value step below the skull, frons and hooked antennae readable, the neck visible in every phase, the green bead rhyme |
| Owl (r6) | wedge head, eyes forming the head's sides, no round frontal discs or brow boards; the roster's owl (Lunar Strix) is the check |
| Goggles / headphones (r7) | no domes; kidney eyes inside the outline, with facets, a rim and pseudopupils |
| A blank face in P1 | pseudopupils aimed at the player |
| Barrel / flat block body | a tapered furred thorax with a broad shoulder line |
| The skull spent early | section 4 |
| Mummy | broad diagonal silk sheets, no thin bands; none of the brief words "wrapped" or "wound" |
| Badge or pirate skull | the skull IS the thorax: fur parts round its cheekbones along the split, sutured chitin, uneven fangs |
| Cute / comic | no round shiny eyes, no smile; threat display in P2; no paper in the P3 mouth |
| Too many eyes | P3 hides the wing eyes; P2 has the moth's two plus the two wing eyes only |
| Too many colours | one main colour and one accent per phase (section 7) |
| Small in the box | section 6; P1 full width |
| Swarm Queen (amber, red eyes, striped abdomen) | sepia, grey, oxblood, bone; no stripes; no honey |

## 12. The independent attack and how each finding was settled
A fresh sub-agent saw only the draft of this sheet, the r6 and r7 reviews, the CLAUDE.md raid rules and
`docs/raid-art-lessons.md`. Its verdict: "as written, the construction can't reach the bar ... With items 1 to 4
fixed, the decoy-head idea is strong enough to get there."

| # | Finding (severity) | Settled |
|---|---|---|
| 1 | BLOCKER: P1 "tall narrow column with a pointed top", the wings rising behind the head, makes a hood outline | **Accepted.** P1 is now a low wide delta with nothing above the shoulders but the head and antennae; the rule "no pointed or arched outline round the head, from silk or wings" is in section 2 and in the risk table |
| 2 | BLOCKER: P3 (Lich cranium, book, cloak wings, falling cloth, a lump over the shoulder) reads as the Lich or the Reaper taking his hood off: a costume reveal | **Accepted.** The skull is now an insect skull of chitin plates. The cover is the moth's own silk casing, which SPLITS. The P3 wings are a flat pinned spread. The garment words are banned in the brief. The "split vs falls off" contradiction is resolved: it splits. |
| 3 | BLOCKER: the P3 skull sat where the P1 head was, so it read as "its face turned into a skull" | **Accepted.** There is one fixed neck root (60, 36); the P1 head is at y 0 to 34; the skull crown is at y 38, sockets y 58; the P3 head drops off the same root |
| 4 | MAJOR: the dead head was darkened to wing value and turned underside-on, so it reads as a second creature and the anchor breaks | **Accepted.** Three-quarter view, one step below the skull, frons and antennae readable, the last green bead in its proboscis, the neck shown in P1 and P2 |
| 5 | MAJOR: the P3 value plan contradicted itself (a blank open book and a page as bright masses; a page in the jaw can read as a tongue or comic) | **Accepted.** The book falls shut in shadow and the page in the jaw is dropped |
| 6 | MAJOR: mourning cloth on an insect is a costume, and "wound / wrapped" invites a mummy | **Accepted.** The cover is the moth's own grey silk casing in broad diagonal sheets; those words are banned in the brief |
| 7 | MAJOR: whether the cloth covers the wings was under-specified | **Accepted.** Chest only, in every phase |
| 8 | MAJOR: P1 had no way to "watch you" with lateral eyes | **Accepted.** Pseudopupils ringed in ember: aimed in P1, wide in P2, gone in P3 |
| 9 | MAJOR: P1 small in frame again | **Accepted.** Full-width delta base (fix 1); the silhouette re-check note is in section 2 |
| 10 | MINOR: a 10 degree head tilt does not read; the strike direction was ambiguous | **Accepted.** 25 to 30 degrees with the frons underside showing; a forward-sideways lunge with a foreshortened claw crossing the frame edge |
| 11 | MINOR: the P3 leg roots were unspecified | **Accepted.** Under the skull's cheekbones, in visible fur |
| 12 | MINOR: too many accent colours in P2 | **Accepted.** P2 accents are only ember and violet with gilt; the book is shut and there is no green bead |
| 13 | MINOR: "distinct shapes at least 266" is a meaningless bar | **Accepted.** The bar is now the kitsune and the r6 file side by side on the render; counts are reported only. Noted: there is no owner-chosen version. |
| 14 | MINOR: the knockout added nothing in P3 and the numbers were assumed | **Accepted.** The green bead drains as the sockets go dark; the held jaw tip is y 98 or above against a tag from about y 102; proved at the fight step |

Nothing was rejected. **Two follow-ups stay open for the artist and the reviewer:**
- **The silhouette pair.** The wider P1 may push the body-only P1-P3 pair toward the limit. Section 2 says what to
  move if it does.
- **The dead head at panel size.** Whether it reads as "the same head, dead" can only be judged on the render. If it
  reads as a second creature, enlarge it and lighten its frons before anything else.
