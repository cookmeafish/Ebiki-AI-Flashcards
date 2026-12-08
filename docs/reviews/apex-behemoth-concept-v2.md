# Concept sheet v2: the Arena Mammoth (`behemoth`) (2026-12-08)

This replaces [v1](apex-behemoth-concept-v1.md) after its independent review (at the end of v1). The verdict was "not
ready for the artist": P1 and P2 passed, but P3 was a pincushion (more stuff on an unchanged body), five known failures
were unguarded, and Stampede was flat. Sections not restated here are unchanged from v1: section 0 (why the seed's
lion-maw P3 was dropped), the construction and vocabulary (section 1) except the guards below, P1 and P2, value plan for
P1 and P2, framing, the P1 and P2 palette, idle for P1 and P2, knockout, hooks, entrance.

Nothing is drawn yet; no code. The blockout is `.scratch/behemoth/blockout-v2.svg` (flat test shapes, not art).

## 1. The new P3: it grew them into itself
**Moment:** It **REARS and RAISES ITS QUILLS** (unbroken fury, and wrong).

**Caught mid-way:**
- It rears high, bellowing, the left foreleg up and bent with its sole toward you, the right foreleg stamping DOWN at
  you.
- The weapons are not stuck in it: they are its ANATOMY. Every spear shaft is sheathed in its own hide up to the blade,
  with a ridge of muscle under each root. As it rears, the shafts LIFT and fan out from the shoulders like quills it
  raises at will.
- The stamping foot has no sole of its own: a champion's round shield is FUSED into it as the sole, hide grown over its
  rim, the boss of the shield where the pad should be. It stamps down at you with a shield for a foot.
- A sword has grown out of the raised knee as a spur, blade outward.
- The woolly coat is being SHED, not torn: as the quills rise underneath, the strands are pushed up and outward and fall
  away from the flanks in clumps. Half the coat is still on; the shed hair is mid-air.

**WTF:** it did not survive its enemies' weapons; it GREW them into its body. Its quills are spears, its foot is a
shield.

**Beside the Final Curtain:** nothing tears open and nothing is revealed under a skin. The covering falls away BECAUSE
the body changes under it; the change is the point, not what was hidden.

**The face in P3** (changed from v1): round eyes wide open in fury, bloodshot whites all round an amber iris; the brow
crushed down at the inner corners; mouth open in a bellow under the arched serpent-trunk (lower jaw dropped, ridged
molars, tongue, dark throat).

## 2. The weapons as anatomy
- **6 in all**, thick and few: four spear quills (two from each shoulder), the sword spur on the raised knee, the
  shield sole. No arrows, no loose bits.
- **Thickness:** each quill shaft sits in a hide SLEEVE as thick as a tusk at its root, tapering to the bare iron or
  bronze blade (the last fifth). At 120 px none may read as a thin line (blockout: each quill polygon 8 to 10 units at
  the root).
- **Angle:** out and back along the body's curve, from the shoulders. No quill tip rises above the top of the head, none
  points straight up, none sits behind the head (that is a crown or a halo). Two fans, left and right, uneven in length.
- **Joined to the body:** a muscle ridge under each quill root; folds of hide where the sleeve meets the shoulder; old
  scars grown smooth. They lift with the rear (the quill idle, section 6), so they read as parts that move, not sticks.
- **The shield sole:** a round bronze-rimmed shield, its face toward you, foreshortened; hide grown over its rim into
  the ankle; the toenails set round its edge. Its boss in the centre catches the light.
- **The sword spur:** grown out of the knee's hide, the blade curving outward-down, the hilt buried.

## 3. Guards (the reviewer's failures, written into the brief)
| Risk | Guard |
|---|---|
| **The Titan's visor:** a wide slate block with two small orange slits under a V line | Round eyes in every phase with a visible bloodshot white and an amber iris, never an orange slit glow. The brow ridge is a heavy curved shelf casting shadow, never a straight V line. The outline is curved (dome, hump, shaggy edge), never square shoulders. Judge P1 beside the Titan in greyscale at the first render. |
| **Cute or plush** (woolly, trunk, small eyes) | Heavy brow shadow over the eyes, a scarred split lip, ragged torn ears, no round soft cheeks, coat strands coarse and matted (never fluffy curls), trunk wrinkled and veined. Proud in P1 means steady and measuring, never smiling. |
| **The Berserker's horns** | The tusks root in the lip and sweep down, then out and forward. Their tips stay BELOW the eye line in every phase, the raised P3 head included (blockout: tips at y 84 to 88, eyes at about y 22). |
| **A floating sole** | The stamping leg is drawn whole: shoulder, upper leg, knee, lower leg, a visible ankle, then the shield sole. Same for the raised leg. |
| **Hedgehog or crown** | Six weapons, thick, in two side fans, none above the head top; one value step below the face. |
| **The geode's flare** (apex concept 21, P3 every scale flares into a spiked disc) | Not a disc and not every scale: six named champions' weapons, uneven, from two places, plus a shield foot. |

## 4. Silhouette and blockout
P3, tall and lopsided: torso x 28 to 94, head high at (60, 26), the left foreleg up to about (22, 0), the stamping leg
from the shoulder (78, 50) through the knee to the shield sole at about (96, 110), the quills fanning out from both
shoulders to about x -6 and 126, none above y 0.

Commands as v1, file `.scratch/behemoth/blockout-v2.svg`. Pictures: `.scratch/behemoth/sil-v2/` (60 px),
`.scratch/behemoth/sil-v2-120/` (120 px; no quill reads as a thin line), `.scratch/behemoth/sil-v2-noquills/`.

| Pair | Full | Kitsune | Body-only (hide sand, dust) | Kitsune body-only | Body-only, quills and shed hair hidden |
|---|---|---|---|---|---|
| P1-P2 | 0.515 | 0.671 | 0.434 | 0.626 | 0.434 |
| P2-P3 | 0.591 | 0.863 | 0.490 | 0.591 | 0.420 |
| P1-P3 | 0.641 | 0.699 | **0.569** | **0.700, no margin** | 0.587 |

All pass. Body-only P1-P3 is 0.569, under 0.700. Without the quills it is still 0.587, so the pose carries the change.
Rerun both runs at every round.

## 5. Value and palette (P3)
- **Value:** 1st the face (bloodshot whites, amber irises, the open bellow) and the tusks; 2nd the blades at the quill
  tips and the shield sole's bronze rim and boss; 3rd the hide sleeves and the bared hide; dark: the shed coat clumps and
  the shadow between the legs.
- **Palette:** as v1 section 8, with these changes:
  - eyes now bloodshot white `#e9ddd0` with red veins `#b2423a` and an amber iris `#ffab2e` (no ember slit);
  - quill sleeves the hide colour `#6e7b8c`; blades iron `#7d838a` with lit edges `#c3c8cc`; the shield bronze
    `#b07a38` / `#e0a75a`;
  - one saffron banner rag on the longest quill.

## 6. Idle (P3; parts only)
- The quills lift and settle together a few degrees on their muscle ridges, at least 3 px at the tips, in a slow
  uneven beat.
- The bellowing jaw works and the serpent hisses.
- Shed coat clumps drift down and the banner rag flutters.
- A dust ring pulses under the shield sole.
- The whole figure never moves (`check-idle-breath.mjs`).

## 7. Stampede (`stampede`), revised
- A pill shows the mammoth on a line of 5 steps between the centre and the arena wall.
- **Driving it back:**
  - clean answer: 2 steps;
  - glancing answer or a choice: 1 step;
  - blocked attack: 2 steps;
  - miss: it holds where it is (it digs in). Nothing is ever taken back.
- **At 5 or more it hits the wall:** +3 damage on that strike, then it returns to the centre. The extra step is not
  carried over.
- **Unchanged from v1:**
  - Fury never multiplies the +3;
  - a refund that turns a miss right adds its steps when it lands;
  - a rally or a new run starts at the centre;
  - attack and inserted answers count;
  - no timer, nothing hidden, a right answer never marked wrong.
- **Why it is not flat:** the best answer moves it twice as far, so the slam comes on the 3rd answer of a clean streak or
  the 5th of choices. Blocks matter. It never pays a choice more than the plain fight.
- **Fight-step checks:** `reachability.test.js` (now likely more than once a raid: watch that it is not too frequent),
  `profiles.test.js`, `furycap.test.js`.
- **Pairs to watch:** the ghost train and the geode also pay on blocks. Here a block is just 2 steps, not a stored burst.
- **Clean typed play is rewarded:** that matches mantis, finalcurtain, gatewalker and crowshogun. The concepts table's
  "never rewards switching to choices" still holds.

## 8. P3 collision and surprise type
- **Every raid boss's P3:** as in v1 section 9. No current P3 has weapons as body parts. The Berserker's weapons lie on
  the ground or are held, never grown in.
- **Apex P3s:**

| Boss | Its P3 | Collision? |
|---|---|---|
| Final Curtain | a gold head bursts out of torn velvet | **No.** Nothing tears; the coat is shed because the body changes. |
| Death's-Head Moth | its skull pattern becomes the real face | **No.** |
| Geode (BB) | the whole body becomes one weapon: a blade wheel of flared scales | **Close in family, not in idea.** Here the parts are separate, named champions' weapons, grown in. There is no disc and no rolling. The mammoth stays a mammoth. |
| Sphinx (EE) | pulls its spine out as a sword and holds it | **No.** Nothing is pulled out or held; the weapons stay in the body as quills and a foot. |
| Briar Wolf | rears, roses open into mouths, thorns | **Shape class only.** Six thick weapons from two places, against many thorns. |
| Mantis | rears, booms extend | **Shape class only.** |

- **Surprise type:** a new type, "FF: it grew its enemies' weapons into its body", 1 use.
  - This is not BB: the whole body does not become one weapon.
  - This is not EE: nothing is drawn out of the body.
  - G stays at 2 and D at 3, as in v1. Update the concepts variety table when this is adopted (not changed here).

## 9. Lore (revised)
"The old colosseum built its walls around one beast, and the Chimera's three champions were only the warm-up act. Every
champion left a weapon in it, and it kept them. Now it fights with them."

## 10. Review v2: the hostile attack on this draft
| # | Fault | Settled |
|---|---|---|
| R1 | P3 a pincushion, more stuff on an unchanged body | **Accepted.** The weapons are anatomy: sleeved in hide, raised as quills, a shield for a foot, a sword spur. |
| R2 | Torn covering repeats the Final Curtain beat | **Accepted.** The coat is SHED mid-way as the quills rise. |
| R3 | Titan visor in greyscale | **Accepted.** Round bloodshot eyes, curved brow shelf, curved outline (section 3). |
| R4 | Hedgehog sticks | **Accepted.** Six thick weapons in two fans; the 120 px blockout shows bars, not lines. |
| R5 | Plush or cute | **Accepted.** Guards in section 3. |
| R6 | Floating sole | **Accepted.** The leg is whole, with an ankle. |
| R7 | Tusk tips to horn height | **Accepted.** Tips below the eye line in every phase. |
| R8 | Stampede flat | **Accepted.** 2 for clean, 1 for glancing or a choice, 2 for a block; a miss holds. |
| B1 | MAJOR: quills fanning from the shoulders still read as the geode's flare or a spiky aura | **Settled, watch it.** They are few and uneven, each a recognisable spear in a hide sleeve, with no disc. First render gate: name each weapon in one word on the blurred panel. |
| B2 | MAJOR: is "grew them into itself" readable in one second? The sleeves could read as tentacles, or as spears held in the hide. | **Open, the biggest risk.** The blades (bare metal at the tips) and the shield sole carry the read. If the panel reads "tentacles", shorten the sleeves so more shaft shows. If it reads "stuck in", add the muscle ridges and make them lift in the idle. |
| B3 | MAJOR: P3 now changes the eyes (round, bloodshot) where P1 and P2 had narrowed or wide eyes; is the face the same? | **Settled.** Round bloodshot eyes are the anchor in EVERY phase (this sheet changes P1 and P2 too). P1 narrows them under the brow shadow; P2 opens them wide; P3 bulges them. |
| B4 | MINOR: the shield sole could read as a disc or a gong | **Brief:** the toenails round its rim and hide grown over the rim into the ankle; the leg whole above it. |
| B5 | MINOR: Stampede may now slam too often | **Noted.** Check against `reachability.test.js` and the fairness tests at the fight step; 5 steps is a placeholder. |
| B6 | MINOR: four "tall rearing" P3s in the apex set | **Kept** (v1 A12); this one stamps down at you with a shield foot. |

**Open for the artist and the reviewer:**
- **First render gate,** colour and greyscale, judged on four questions before any detail:
  - "WTF? (grew them in)";
  - "hedgehog or geode?";
  - "Titan in P1?";
  - "tentacles?".
- **Body-only P1-P3:** 0.569; rerun every round.
- **Depth:** as v1 A9. Hide and coat get 2 to 3 value steps; ivory, bronze and iron get dark recesses and bright edges.

## Independent review of v2 (2026-12-08)
Same reviewer as v1, same six items, judged against v2, `blockout-v2.svg` and the `sil-v2*` pictures.

| # | Item | Verdict | Reason |
|---|---|---|---|
| 1 | Moments / WTF | **PASS** | The body itself changes now. "Its foot is a shield" is a one-second WTF and the strongest read; spears in hide sleeves on muscle ridges belong to the creature, not stuck in it. P1 and P2 unchanged and passing. |
| 2 | Distinct | **PASS** | Two uneven side fans of named weapons are not the geode's radial disc. Nothing is drawn out or held (not the sphinx). The coat is shed by the change, not a curtain reveal (not the Final Curtain). |
| 3 | Silhouettes | **PASS** | Body-only 0.434 / 0.490 / 0.569 against 0.626 / 0.591 / 0.700; 0.587 with no quills, so the pose carries it. In the 120 px blockout the quills mostly cross the torso and barely break the outline: the artist must let the tips clear the body. |
| 4 | Drawable | **PASS, with changes** | Titan, cute, horns and floating-sole guards are now in the brief. Two risks are left. (a) Tentacles: four tapering hide tubes plus a flexible serpent-trunk. (b) The word "quills" invites a porcupine and a hedgehog read. |
| 5 | Threat | **PASS** | A shield foot coming down at you, weapons raised. |
| 6 | Stampede | **Fair PASS, frequency not yet** | It has texture now (clean 2, block 2, choice 1, a miss holds, nothing taken). But a slam on every 3rd clean answer is likely 3+ slams a run: too frequent. |

**Verdict: ready for the artist**, with these changes in the brief:
1. The hide sleeve covers only the root HALF of each shaft (not to the last fifth). Shafts are dead straight and rigid, with the wood and the binding visible. A spear never bends, so it can never read as a tentacle.
2. In the brief, call them "spears" (raised like quills), never "quills" alone.
3. The spear tips clear the body outline on both sides at 60 px. Rerun the silhouettes once that is done.
4. Stampede: set the wall at 7 steps (4 clean answers, or 7 with choices; at 5 or 6 it still slams on every 3rd clean answer). Accept it only if reachability shows 1 to 2 slams in a typical run.
