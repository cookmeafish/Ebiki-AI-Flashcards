# Concept sheet v2: the Final Curtain (`finalcurtain`) (2026-12-08)

This replaces [v1](apex-finalcurtain-concept-v1.md) after its independent review (at the end of v1). The verdict was
"not ready for the artist". Its two main faults:
1. v1's P3 had one central eye over a huge grin between curtains, which is already the Puppeteer's P3.
2. A face under stretched cloth with a box (the cornice) on top reads as a shroud, or a ghost wearing a hat.

This version redraws the construction so neither can happen, and applies the reviewer's other fixes (section 13).
Sections not restated here are unchanged from v1: palette hexes for P1 and P2, menace, idle for P1, entrance and lore.
Each such reference is named where it applies.

Nothing is drawn yet; the ability is a proposal (section 11), no code. The blockout below is a flat test shape in
`.scratch/finalcurtain/blockout-v2.svg`, not art.

## 0. The construction in one paragraph
**A velvet skin over a gilt skeleton.** The boss is a rigid gilt CORNICE (straight, carved, its shoulders) with two
heavy plum velvet PANELS hanging from it. The velvet is its SKIN. Under the skin is a SKELETON of carved theatre gilt:
scrolls, acanthus leaves and a long carved neck leading to a carved gilt HEAD. In P1 and P2 only the skeleton's TIPS
show through the skin: the teeth and the claws.

**The figure, phase by phase:**
- **P1 and P2:** the head is high and hidden. Its one living amber eye looks out at the fixed point (60, 36): through
  the gap (P1), or from the roof of the throat (P2).
- **P3:** the head BOWS. It swings down and out to the lower left on its long gilt neck, tearing the velvet open along a
  diagonal rip from the cornice. It bursts out three-quarter, past the left panel edge, its jaw breaking past the hem
  toward you.

**Hands:** two long white opera gloves. Each cuff vanishes into a fold that visibly belongs to a panel. Gilt claw tips
(skeleton fingers) poke through the torn glove fingertips.

**The anchor:**
- **Fixed shapes:** the cornice (x 16 to 104, y 0 to 16) and the panel roots under it, in every phase.
- **The same face parts in every phase:** the same amber almond eye with its keyhole pupil, and the same uneven carved
  gilt teeth. P3 shows the head they always belonged to.
- The eye moves in P3 because the head bows. It is the same eye, never a second one.

**Why it cannot read as a ghost or a hat:**
- The P3 face is HARD GOLD, never cloth over a shape.
- The velvet is ripped open round it, its hems curling back.
- The head hangs low-left on a neck longer than it is wide, about 40 units of carved gilt running diagonally up the rip
  to the cornice. So the cornice is the shoulders it bows from, never something on its head.

**Brief vocabulary:**
- Use: velvet, panel, pleat, skin, rip, torn hem, cornice, carved gilt, scroll, acanthus, neck, head, socket, jaw,
  claw, glove, cuff, fold, throat, tongue.
- Never use: arch, proscenium, hood, cowl, cloak, cape, robe, shroud, veil, sheet, ghost, wraith, mask, strings,
  puppet, footlights, spotlight, stage, statue (a statue read made the Rat King "a gold cat statue").

## 1. The three moments
| Phase | Moment (verb, mood) | What happens, caught mid-way | WTF |
|---|---|---|---|
| **P1** | It **PEEKS** and beckons (sly, patient). | The curtain hangs shut. The left glove pinches the gap closed except one slit, where the amber eye peers out, narrowed, over a clear ROW of six uneven gilt teeth. The right glove comes out of a fold of the right panel and beckons, gilt claws poking through its fingertips. | (Action.) A curtain with teeth and claws is watching you, and it wants you closer. |
| **P2** | It **THROWS ITSELF OPEN** to eat (manic, hungry). | Both gloves fling the panels up and out. Behind them is a red velvet THROAT: the eye wild in its roof, gilt teeth hanging from the cornice and rising from the throat floor, faint gilt ribs showing through the throat walls, and a wet red TONGUE, edged in gold like a red carpet, lashing out at you over the lower teeth. | The curtain opened on a mouth. |
| **P3** | It **BOWS**, and its skin tears (grand, terrible). | In a deep curtain-call bow the head comes DOWN: a carved gilt head on a long gilt neck rips out through the velvet low on the left, three-quarter, leaning at you. One socket holds the living amber eye, the other a blank gold eye. Its broken jaw of the same gilt teeth juts past the hem. The right glove sweeps its panel out wide and the left glove tears the rip open. | The curtain was only skin: under it is a gold skeleton, and its head just bowed out of it at you. |

**Verbs:** peeks, throws open, bows. **Moods:** sly, hungry, grand and terrible.

**The face changes every phase:**

| | P1 | P2 | P3 |
|---|---|---|---|
| Eye | lid low, sly, aimed at you | round, wild, pupil pinched | heavy-lidded triumph in a carved socket, beside a blank gold eye |
| Teeth | a closed row of six, clearly teeth | wide apart, top and bottom | in a real jaw, the lower jaw broken loose and jutting |
| Face mass | none (dark gap) | none (a throat) | a gold three-quarter head, low-left |

**P1 against P3:** a shut central column, against a torn asymmetric shape with a gold head low-left. A hidden face,
against a revealed head. One glove holding shut, against one glove tearing open.

## 2. Silhouettes (viewBox 0 to 120, headroom 20% each side)
- **P1, tall closed column (I):**
  - the cornice;
  - panels hanging straight, x about 28 to 92, from y 16 past the bottom;
  - the beckoning right glove out to x about 108 at y 70 to 86.
- **P2, wide V:**
  - the panels flung from the cornice ends to the gloves at about (-8, -4) and (128, -2), inside x -10 to 130 (the
    reviewer's limit);
  - swags falling to about (-6, 70) and (126, 72), then narrowing to x 20 to 100 at y 102;
  - the tongue below, from y 100 to past the bottom.
- **P3, narrow top, heavy low-left mass:**
  - the panels close together under the cornice (x 36 to 84 down to y about 42), then the right panel flares out to the
    right glove at about (130, 112);
  - the gilt head centred about (30, 86), roughly 68 by 60, tilted about 25 degrees toward the lower left;
  - the jaw reaching to about (4, 128), past the left panel edge and the hem.

**Blockout measured before any detail** (the reviewer's fix 6, done now on flat shapes). Command:
`silhouettes.mjs finalcurtain --file=.scratch/finalcurtain/blockout-v2.svg`. The pictures are in
`.scratch/finalcurtain/sil/`.

| Pair | Full | Kitsune | Body-only (hide tongue, tassels) | Kitsune body-only |
|---|---|---|---|---|
| P1-P2 | 0.596 | 0.671 | 0.505 | 0.626 |
| P2-P3 | 0.547 | 0.863 | **0.512** | **0.591** |
| P1-P3 | 0.679 | 0.699 | **0.675** | **0.700, no margin** |

- **Body-only P2-P3** (the reviewer's worry) passes with room. It comes from P3's narrow top against P2's wide top.
- **The tight pair is body-only P1-P3:** 0.675 against 0.700, with no margin allowed. Both phases are centred and tall.
- **What to move if detail pushes it up:** narrow the P3 panels further under the cornice, and push the gilt head
  further left and down. Never widen P1, never move the cornice.
- **Rerun at every round:** both runs.

**A tool note for the artist:** in `silhouettes.mjs`, a part shown only in P2 must be `<g class="lg-p2"><g
class="lg-p12">`. One element carrying both classes shows in P1 too (the first blockout run measured that by mistake).

## 3. Value plan (greyscale, blurred)
| Phase | 1st | 2nd | 3rd | Dark |
|---|---|---|---|---|
| P1 | the eye in the slit | the row of gilt teeth under it; the glove's gilt claws | the glove (ivory, one step below the eye); the cornice | gap black, panels dark plum with braid edges |
| P2 | the eye and both rows of teeth (lit from below) | the throat glow; the tongue's sheen and gold edging | the gloves high at the corners; the gilt ribs in the throat (faint) | the panels' undersides |
| P3 | the gilt HEAD: the biggest, brightest mass in the set, with the amber eye its hottest point | the carved neck running up the rip | the torn velvet hems (lit edges); the right glove | the panels, a step darker than P1 |

**P3 is the clearest phase:** one big gold head on dark plum, nothing else close to its value.

## 4. Keeping P3 hidden in P1 and P2
- Before P3 only the skeleton's TIPS show: teeth (P1, P2), claws (P1 to P3), faint gilt ribs in the throat walls (P2).
  These tips foreshadow the gold. They never show a head, a neck, sockets or a rip line.
- The velvet hangs in vertical pleats with no bulge.
- The head, neck and rip are drawn only in `lg-p3`.

## 5. The P3 head, the claws, the gloves and the tongue
**The head:**
- Carved gilt, three-quarter, turned toward the lower left, built like theatre ornament: a heavy scrolled brow, acanthus
  leaves as cheeks and as the hair sweeping back, a long hooked chin, a nose ridge as one carved scroll.
- It has a BACK: the crown and an ear scroll show past the far cheek. Never a flat front plate (that reads as a mask).
- **Sockets:** the near one holds the living amber eye (almond, keyhole pupil, a gold lid). The far one holds a blank
  gold eyeball with no pupil, the carving's own.
- **The jaw:** the same uneven teeth as P1 and P2 in a real hinged jaw. The lower jaw is broken loose at one hinge and
  juts down and out past the hem, toward you. A crack runs across one cheek, with dark showing in it.
- **The face reads as a living leer, never a serene statue:** the brow carved down, the near cheek pulled up into the
  grin.

**The neck:** a column of stacked carved scrolls, wider at the cornice end, running from under the cornice's left third
diagonally down the rip to the back of the head. It is longer than it is wide, and it is part of the head's carving
(the Cerberus neck rule).

**The rip:**
- A ragged diagonal tear from the cornice's left end down to the head.
- Its velvet hems curl back and show the darker lining.
- Small torn threads at the edges. No cloth over the gold anywhere.

**The claws:** gilt hooked tips, one per finger, poking through split glove fingertips in every phase. They are the
skeleton's fingers.

**The gloves:**
- P1: the left cuff tucked into the gap's fold, the right cuff into a fold of the right panel.
- P2: each cuff into the leading edge fold of its own panel.
- P3: the right cuff into the right panel's hem fold; the left cuff into the left panel's fold at the rip's top edge.
- Never a free-floating glove. A cuff always disappears behind velvet that runs back to the cornice.

**The tongue (P2):**
- A tongue first: a wet dark root under the upper teeth with a highlight sheen, a muscular curve, the tip lifting and
  curling at you.
- A red carpet second: a gold border stripe down both edges, and the faint woven nap.
- No roll at the end, nothing cylindrical.

## 6. Framing
| Phase | Focal | Against the kitsune |
|---|---|---|
| P1 | the eye 26 wide and the teeth row, y 30 to 50 | full height; the eye drawn big |
| P2 | the throat x 26 to 94, y 18 to 100 | wider than her |
| P3 | the head about 68 by 60, low-left, the jaw past the hem | a bigger face than her 44, and off-centre unlike any family P3 |

Headroom limits as in v1. Watch the P3 jaw at the bottom left (about (4, 128), inside -24 to 144) and the P2 gloves.

## 7. Palette
- **P1 and P2:** as v1, except that the P2 tongue gets a wet sheen `#e2566a` at the root.
- **P3:** the main colour is carved gilt: base `#b8892b`, lit `#e6c35c`, deep shadow `#6e4a14`, crack dark `#2a0f24`.
  The supporting colours are plum velvet a step darker than in P1, and the lining `#2a0f24`. The accent is the amber eye
  `#ffb22e` with its core `#fff1c2`. No fire, no green, no blue.

## 8. P3 collision check (family and beyond)
Each raid boss's P3, read from the ledger (concepts §1) and the family panels:

| Boss | Its P3 | Collision? |
|---|---|---|
| Puppeteer | a white skull mask with a central red ringed eye over a fanged grin, red curtains, strings, fire | **No.** Gold, three-quarter, off-centre low-left, a neck, no strings, no ringed eye, no flame, the curtain torn. |
| Showman | a red horned demon, his own human face pulled off by his gloved hand | **No.** Nothing is pulled off; skin tears and a gold head bows out. |
| Void | one eye over a jagged maw, centred, black and pink | **No.** Not centred, gold, two sockets. |
| Seraph, Ophanim, Moonmaw | one great eye, centred, gold or white | **No.** The eye is one socket of a head, low-left. |
| Titan | a burning skull in iron | **No.** No skull, no fire. |
| Chronos | white-gold armour with a pocket-watch head | **Gold shared, shape not.** Chronos is an upright armoured bust. Keep the gilt warm and antique (`#b8892b`), never white gold, and carved with leaves and scrolls, never plates or rivets. |
| Rat King | gold and ermine | **No.** A rat with coins; no carving. |
| Gorgon | jade, the eye in the mouth | **No.** |
| Others (kitsune, vampire, lich, reaper, hydra, inferno, kaleido, cerberus, berserker, swarmqueen, sugarqueen, leviathan, banshee, dreamer, horseman, tempest, chimera) | all | none share a gold head bursting out of cloth |

**Apex drafts to watch:**
- **The Chandelier's P3** (a wax face breaks out of its globe, huge): a face breaking out. Here it is a gold head bowing
  OUT of a torn skin on a neck: a skeleton revealed, not a face growing.
- **The Mosaic Serpent's P3** ("turns into its own carving"): a carving. Here the carving was always INSIDE; nothing
  turns into anything.
- **Surprise type:** A ("hollow: something else inside the shell"), its 3rd use, which is the cap. Type X stays at one
  use (the Chandelier) and L drops to 2. Update that row of the concepts variety table when this sheet is adopted (not
  changed here).

## 9. What it must not look like
v1's table holds, with these rows changed or added:

| Rejected look | How v2 avoids it |
|---|---|
| A shroud, or a ghost under a sheet | no cloth over the face; the face is hard gold, ripped free |
| A hat (a box on a face) | the head hangs low-left on a long neck; the cornice is the shoulders it bows from |
| The Puppeteer's P3 layout | off-centre, three-quarter, gold, a neck; the eye is not centred over the grin |
| A gold statue (the Rat King lesson) | a living leer, a cracked cheek, a broken jaw moving, the burning eye; the velvet is still its skin |
| Window drapes in P1 | a clear row of teeth in the slit, gilt claws on the beckoning hand |
| A comic carpet roll | the tongue is wet and muscular, with no roll |

## 10. Idle
- **P1, P2:** as v1. The P2 "carpet unrolls" becomes "the tongue tip curls and lashes 3+ px".
- **P3:**
  - the loose jaw works on its one hinge, with an uneven beat (it is speaking);
  - the living eye's lid lowers and lifts, and the pupil tracks you;
  - the torn hems along the rip flutter;
  - the crack in the cheek glows faintly amber and dims;
  - the right glove tugs its hem.
- The head and neck never bob or breathe (a big part).

## 11. Typecast (`typecast`), proposal, revised
- **An act is a phase.** It ends at the phase line, or when the run ends (it pays before the siege write).
- **It pays only with at least 3 answers in it.** Under 3 answers it pays nothing (the pill says "too short for an
  ovation").
- **Paying acts:** no "Show choices" used = standing ovation, +3. Exactly one used = curtain call, +1.
- **Powers do NOT count as choices.** The Hint power and 50:50 never cost an ovation, so powers are never quietly
  punished. A question where "Show choices" was pressed counts once, however a power was used on it.
- **Unchanged from v1:**
  - misses are allowed and nothing is taken away;
  - attacks and inserted questions count as answers;
  - Fury never multiplies the bonus;
  - a refund never brings back a used choice;
  - a pill always shows the act's state;
  - choices stay offered on every question.
- The fairness rule holds: no timer, nothing hidden, a right answer never marked wrong.

## 12. Knockout and hooks
**Knockout** (fight step):
- the gloves let go;
- the head sags on its neck and its living eye closes;
- the loose jaw drops one more tooth;
- the right panel falls shut.

**Held pose:** the head hanging low-left, inside the frame and above the DEFEATED tag where it matters. The head's
centre is at y about 86 and the tag starts about y 102, so the held jaw must lift into the frame: tilt it UP by about
10 degrees, never translate it down. No whole-figure translate over 3 units, opacity never under 0.25. Proved with
`check-ko-hold.mjs`, not assumed.

**Hooks:** as v1, plus `neck` (pivot under the cornice's left third, about (34, 16)), `head` (the P3 head, pivot at
the neck join), `jaw` (its hinge), `rip`, `claws`. In P3, `check-joints.mjs` has a real seam to follow: the neck join
at the back of the head.

## 13. Review v2: the hostile attack on this draft
Each reviewer fix from v1 first, then my own attack on v2.

| # | Fault | Settled |
|---|---|---|
| R1 | P3 face under cloth reads as shroud or ghost; no material of its own | **Accepted.** A carved gilt head ripped free; no cloth over it. |
| R2 | P3 repeats the Puppeteer's central eye over grin; "bigger than the curtain" not drawn | **Accepted.** Off-centre low-left, three-quarter, two sockets (one alive), the jaw past the left edge and the hem. |
| R3 | P1 reads as window drapes | **Accepted.** A clear six-tooth row in the slit; gilt claws through the beckoning glove. |
| R4 | Gloves may read as detached; P2 gloves past the frame | **Accepted.** Every cuff goes into a named panel fold (section 5); P2 gloves inside x -10 to 130. |
| R5 | The carpet reads as a comic prop | **Accepted.** A wet muscular tongue with a gold border, no roll. |
| R6 | Silhouettes need a blockout first; P2-P3 at risk | **Done.** Blockout measured (section 2): body-only P2-P3 0.512 against 0.591 passes; the tight pair is body-only P1-P3, 0.675 against 0.700. |
| R7 | Typecast pays short acts; powers cost the ovation | **Accepted.** 3+ answers to pay; powers never count as choices. |
| A1 | MAJOR: a gold head bursting out could read as the Chandelier's P3 or the Serpent's "turns into carving" | **Settled.** A skeleton inside the skin, bowing out on a neck (type A), not a face growing or turning to stone; section 8. |
| A2 | MAJOR: the eye moves from (60, 36) to the head, so the anchor may break | **Settled.** The fixed anchor is the cornice and panel roots; the eye and teeth are the same parts, and the bow explains the move. If the reviewer reads two different eyes, add the gold lid edge of P1 and P2 to the P3 eye unchanged. |
| A3 | MAJOR: a gold carved head reads as a statue (the Rat King lesson) or as Chronos | **Settled.** A living leer, crack, broken working jaw, burning eye; warm antique gilt with leaves and scrolls, never white-gold plates. |
| A4 | MAJOR: a three-quarter head with a back and a carved neck reads as a mask on a stick | **Settled.** The crown and ear scroll show; the neck is carved from the head's own scrolls and runs into the cornice through the rip. The joint check follows the neck seam. |
| A5 | MINOR: claws in P1 spoil the P3 gold | **Kept.** They show the material, not the head; the reveal is the head and its bow. |
| A6 | MINOR: the knockout head sits near the tag | **Accepted.** The jaw tilts up in the held pose; proved at the fight step. |
| A7 | MINOR: P2 still has one eye over a maw (the Void) | **Kept** (v1's reviewer passed P2): a red velvet throat with a tongue and gilt ribs, in a curtain's V, not a black sphere. |
| A8 | MINOR: type A goes to its cap of 3 | **Noted.** Allowed; the variety table needs the line when adopted. |

**Open for the artist and the reviewer:**
- **P3 one-second read:** "a gold head bowing out of a torn curtain", blurred. If it reads as a gold blob, deepen the
  eye's heat and the jaw's dark gap before adding carving.
- **Body-only P1-P3:** at 0.675 it has the least room; rerun it every round.
- **The gloves:** judge them beside the Showman on the render (v1 fault 4).

## Independent review of v2 (2026-12-08)
The same reviewer as v1 (did not write either sheet). Read against the v1 review, the checkmarks, the lessons, the
family panels and the blockout silhouettes in `.scratch/finalcurtain/sil/`.

| # | Item | Verdict | Reason |
|---|---|---|---|
| 1 | Something happens; P2 and P3 each a WTF | PASS | P3 is now a real reveal: the curtain was skin, and a gold skeleton's head bows out of it. That is new information, not P2 with more added. |
| 2 | Distinct from Puppeteer, Showman, Chronos | PASS | Off-centre, three-quarter, gold, on a neck, torn cloth: none of the Puppeteer's centred white skull, eye and grin, and nothing pulled off as with the Showman. Chronos holds only while the gilt stays warm carved ornament (leaves, scrolls), never plates. Section 8 says so. |
| 3 | Anchor and silhouettes | PASS (tight) | The cornice and the same eye and teeth carry the anchor. The blockout beats the kitsune on every pair, but body-only P1-P3 sits at 0.675 against 0.700: rerun every round. |
| 4 | Ghost, hat, statue, mask on a stick | PASS on ghost and hat; RISK on stick and statue | No cloth over the gold, and the cornice is the shoulders. But a lone carved head on a long thin neck from a curtain reads as a head on a rod (a puppet: the family). The blank gold eye pushes it toward a statue. |
| 5 | Threat | PASS | P1 now has teeth and claws. The P3 head is the biggest face in the set, leaning at you. |
| 6 | Typecast | PASS | The 3-answer minimum and the "powers are not choices" rule close both holes. Still nothing timed, hidden or taken. |

**Verdict: ready for the artist,** with these two changes written into the brief:
1. **The neck is thick and part of a body:** at least half the head's width, carved like vertebrae or scrolled
   muscle. Through the rip, show more of the gold skeleton: a collarbone or shoulder scroll under the cornice, two or
   three rib scrolls, and the gilt arm running to the left glove. It must read as a skeleton under skin, never a head
   on a pole.
2. **Keep it alive, not a statue:** the blank eye gets a deep carved lid pulled into the leer. The crack glows. The
   living eye stays the hottest point.

**First render gate:** the panel and its greyscale version, judged on "head on a stick?", "Chronos?" and "statue?"
before any detail pass.
