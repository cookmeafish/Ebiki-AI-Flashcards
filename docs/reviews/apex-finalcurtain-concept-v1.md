# Concept sheet v1: the Final Curtain (`finalcurtain`) (2026-12-08)

Draft apex of the Theater tree (top: the Grand Marionettist, `puppeteer`; members: the Showman, `showman`; the Phantom
Maestro, Legends `stage`; the Box King, Legends `carnival`). Seed: [concepts §9](../plans/2026-12-06-apex-raid-bosses-concepts.md)
and the [apex plan](../plans/2026-12-06-apex-raid-bosses.md). Format and depth follow the
[Death's-Head Moth sheet v2](apex-deathmoth-concept-v2.md); its drawing faults (reviews
[v2](apex-deathmoth-review-v2.md) to [v5](apex-deathmoth-review-v5.md), [art log](apex-deathmoth-art-v2.md)) are designed
out in section 11.

Nothing is drawn yet. The ability is a proposal (section 12), no code.

**What I looked at first** (agent server on 3001, Playwright's bundled Chromium, `phasepanel.mjs <motif> <png> 2`;
renders in `.scratch/finalcurtain/`):
- **Puppeteer** (`puppeteer.png`): RED curtains as a full background in every phase, a stage floor with a row of dome
  footlights, a white skull mask with a huge white fanged grin and orange eyes, strings everywhere, and in P3 one huge
  red ringed eye in the forehead.
- **Showman** (`showman.png`): short white gloves, masks held in the hand, and in P3 his human face pulled off by his own
  gloved hand to show the red demon under it.
- **Kitsune** (`kitsune.png`): the bar. One big face a third of the frame, an expression that changes every phase.
- **Phantom Maestro** (`bosses/stage.svg`): a gilded proscenium ARCH round him, two crossing spotlight beams, a cape.
- **Box King** (`bosses/carnival.svg`): a jack-in-the-box with the show's wheel behind it.

**Two changes from the seed, both forced by that look** (details in section 13):
1. **P3 is a new moment.** The seed's "its face lifts off on strings, a mask" is the Showman's P3 (a face taken off by
   its owner) done with the Puppeteer's strings. It also sat at the cap of surprise type L (3 uses). The new P3: the
   curtain bows, pulls itself taut, and a colossal face presses THROUGH the velvet at you.
2. **No arch, no footlights, no spotlight beam.** The seed's "proscenium arch for shoulders and brow" is the Maestro's
   frame and, round a face, the hood outline that failed the Seraph and the moth. The top is a straight gilt CORNICE.
   The P2 lower teeth are gilt teeth lit from below, never lamp domes (the Puppeteer's footlight row).

## 0. The construction in one paragraph
**A curtain with no one behind it, until there is.** The boss is a rigid gilt CORNICE (a straight, carved pelmet box
with a short velvet swag and gold fringe under it) from which two heavy plum velvet PANELS hang to below the frame. The
cornice is its shoulders and never moves. Its face lives in the dark GAP between the panels: ONE amber eye at a fixed
point, and a row of carved gilt teeth below it. There is no head, no skull and no mask anywhere: the eye and teeth are
set in the dark (P1), in the roof and floor of a red velvet throat (P2), and in a colossal face pushing through the
cloth (P3). Its hands are two long white opera GLOVES that come out from between velvet folds, their cuffs always
tucked into a fold (the arm is inside the curtain): two hands, no arms, never a tube.

**The fixed anchor, every phase:** the cornice at x 16 to 104, y 0 to 16, and the eye's centre at (60, 36). The teeth
are always the same carved gilt teeth, below the eye.

**Artist brief vocabulary** (words in a brief produce the look).
- Use: curtain, panel, velvet, pleat, fold, cornice, swag, fringe, tie-back, tassel, hem, gap, glove, cuff, throat,
  carpet, tear, taut, creases.
- Never use: arch, proscenium, hood, cowl, cloak, cape, robe, shroud, veil, sheet, ghost, wraith, phantom, mask,
  strings, puppet, footlights, spotlight, stage. ("Cape" is how the bow is EXPLAINED here; the brief says "panels
  swept out wide".)

## 1. The three moments (each one sentence: what HAPPENS, the WTF)
| Phase | Moment (verb, mood) | What happens, caught mid-way | WTF |
|---|---|---|---|
| **P1** | It **PEEKS** at you (sly, playful, patient). | The curtain hangs shut. The left glove holds the two panels together at chest height, pinching the gap closed except for one slit where the amber eye peers out at you, narrowed, with a strip of gilt grin showing below it. The right glove comes out of a fold low on the right and beckons, one long finger curling. | (P1 needs an action, not a WTF.) A theatre curtain is looking at you, and it wants you to come closer. |
| **P2** | It **THROWS ITSELF OPEN** to eat (manic, hungry). | Both gloves have flung the panels up and out to the top corners. There is no body behind them: the whole opening is a red velvet THROAT, the eye wide and wild in its roof, gilt teeth hanging from the cornice above and rising from the throat floor below, and a red carpet TONGUE rolling out of it toward you, mid-unroll. | The curtain opened on a mouth. |
| **P3** | It **TAKES ITS BOW**, and its face comes through (grand, terrible, close). | In a deep curtain-call bow the gloves sweep the panels out wide and low to the bottom corners, pulling the velvet taut across the middle, and a colossal face presses out THROUGH the cloth at you: brow, nose ridge and cheekbones stretched in plum velvet, the amber eye burning through a ragged tear, the gilt teeth ripping through the cloth in a grin from cheek to cheek. | There was a face behind the curtain all along, bigger than the curtain, and it is coming through. |

Verbs: peeks / throws open / bows. Moods: sly / hungry / grand and terrible.

**The face changes every phase** (the moth's P1 and P2 face stayed the same):

| | P1 | P2 | P3 |
|---|---|---|---|
| Eye | lid low, sly, half shut, aimed at you | lid gone, round and wild, pupil pinched | heavy-lidded triumph, burning through a tear |
| Teeth | a closed strip, a sliver of grin | wide apart, top and bottom rows, mouth agape | a cheek-to-cheek grin torn through cloth |
| Face mass | none (dark gap) | none (a throat) | a huge sculpted face in stretched velvet |

**P1 and P3 differ the most:** a narrow shut column with a slit, against a wide low bell with a face filling the
middle; one glove holding shut and one beckoning, against both gloves sweeping out low; no face against a face.

## 2. Silhouette per phase (viewBox 0 to 120, headroom 20% each side)
**P1: a tall closed column (I).**
- Cornice x 16 to 104, y 0 to 16 (wider than the panels: the column has square shoulders).
- Panels hang straight, x about 28 to 92, from y 16 past the bottom edge (y 130, cropped). The hem breaks into
  slow folds at the bottom; nothing bells out.
- Left glove at the gap, about (54, 52), fingers wrapped over both panel edges. Right glove out of a fold at about
  (94, 78), beckoning past the column edge to x about 104.
- The tassel of the right tie-back hangs at about (96, 60).

**P2: a wide V (widest at the top).**
- Panels flung up and out: their leading edges sweep from the cornice ends to the gloves at about (-14, -8) and
  (134, -8), then fall in swags down the outer sides to about x -6 and 126 at y 70, narrowing below.
- The throat fills the middle: x about 26 to 94, y 18 to 100. The carpet tongue leaves its floor at y about 98 and rolls
  toward you, widening (foreshortened) to x 34 to 86 at the bottom edge.
- Not mirrored: the left panel is flung higher than the right.

**P3: a low wide bell (A).**
- Panels swept out wide and low: from the cornice the cloth runs taut, diagonally down to the gloves at about (-12, 116)
  and (132, 112), so the outline widens all the way down.
- The face bulge fills the middle: brow y about 22, eye (60, 36), cheekbones y about 54, grin y about 58 to 76, chin
  y about 90. Face x about 22 to 98 (76 wide).
- The top stays the cornice line and nothing rises above it. The bow reads as the face leaning OUT (forward) and the
  panels sweeping down and out, never as the top dipping.

The I / V / A triad gives each pair an opposite shape: P1 narrow everywhere, P2 wide at the top, P3 wide at the bottom.

**Body-only run.** `--hide=.lg-finalcurtain-carpet,.lg-finalcurtain-tassels,.lg-finalcurtain-fringe`. Gloves and panels
count as body.

**Targets.** `silhouettes.mjs finalcurtain`, full and body-only, each pair at or under the kitsune's same pair:
- full: P1-P2 0.671, P2-P3 0.863, P1-P3 0.699;
- body-only: P1-P2 0.626, P2-P3 0.591, P1-P3 0.700, with no margin.

The fixed cornice is shared by all three; it is a band at the top, small against the panels. If a pair comes out high,
move the panels (P1 narrower, P3 lower and wider), never the cornice or the eye.

## 3. Value plan (greyscale, blurred 6 to 8 px at panel size)
| Phase | 1st (brightest) | 2nd | 3rd | Dark |
|---|---|---|---|---|
| **P1** | the EYE: amber core and its glow in the slit | the gilt strip of grin; the beckoning glove (ivory, one step below the eye core) | the cornice gilt; the lit crests of the pleats | the gap black; the panels dark plum |
| **P2** | the EYE and the TEETH round the throat (gilt lit from below) | the throat's glow, warm red at the floor; the carpet's gold edging | the two gloves at the top corners | the panels' undersides; the throat deep at the back |
| **P3** | the EYE through the tear and the TEETH through the cloth | the FACE: stretched velvet lit rose on brow, nose ridge and cheekbones, the largest light mass in the set | the gloves at the bottom corners; the cornice | the creases' shadows; the outer panels |

Rules held in every phase:
- **Dark lead on a dark arena:** every panel edge carries a gold braid trim and every pleat a lit crest, so the outline
  never melts into the background (the "dark membrane on a dark sky" lesson).
- **The gloves never win:** ivory `#e9e1d2`, never pure white, and smaller than the eye mass. Blurred, the eye or the
  face is the first thing.
- **No face shapes before P3** (section 4).

## 4. How the P3 face stays hidden in P1 and P2
- The panels' folds are VERTICAL pleats, evenly weighted, in P1 and P2. No bulge, no brow ridge, no nose line, no
  rounded mass anywhere on the velvet.
- In P1 and P2 the eye and teeth float in the DARK, framed by the gap or the throat, so the viewer reads "a mouth and an
  eye", never "a face under a cloth".
- The face is drawn ONLY inside the `lg-p3` layer.
- **The one foreshadow** (allowed): in P2 the throat's back is not flat. Its far wall shows two faint diagonal ridges
  like cheekbones in shadow, below the eye. It says "there is more to this" without saying what.

## 5. The eye, the teeth and the gloves: built so nothing floats, reads cute or reads as the family
**The eye** (one only, all phases):
- An almond, about 26 units wide and 14 high, with a heavy upper lid of plum velvet edged in gold braid. No lashes,
  no round sphere, no ringed iris (the Puppeteer's P3 eye is ringed and red).
- Amber iris `#ffb22e` with a lighter core, and a dark KEYHOLE-shaped pupil (a theatre door's keyhole): the boss's own
  small signature.
- Never floating: in P1 both panel edges overlap the eye's ends (it is BEHIND the gap); in P2 it is set in a fold of
  red velvet in the throat's roof, with the lid as part of that fold; in P3 it sits in the tear, with the torn velvet
  overlapping its rim.

**The teeth:**
- Carved gilt, uneven: long tusk-like ones at the corners, some with a scroll carving at the root, a gap and one cracked
  tooth. Never a neat even row (comic), never white (the Puppeteer's).
- Rooted: the upper row grows from the cornice's underside moulding (P2) or from the face's upper lip line under the
  cloth (P3); the lower row from a gilt rail along the throat floor (P2) or the lower lip line (P3). In P1 the strip of
  grin sits in the gap below the eye, its ends hidden behind the panel edges.
- The grin's corners go UP and out, wide and hard. No round smiling lips anywhere.

**The gloves** (not the Showman's):
- Long opera gloves, the cuff reaching past the wrist into a fold of velvet, so no arm is ever drawn. Fingers about
  1.5 times a normal hand's length, four joints showing as creases, a gold button at the wrist, gilt-capped fingertips.
- Every glove does something: P1 one pinches the gap shut, one beckons; P2 both grip the panels' leading edges, flung
  high; P3 both grip the hems at the bottom corners, sweeping them out.
- Showman check: his gloves are short, plain, held up by a coat arm. These have no arm, long cuffs and gilt tips.

**The carpet tongue (P2 only):** a red runner with gold edging, rooted at the throat floor behind the lower teeth, its
end still rolled (a cylinder) and unrolling toward you. One piece, nameable ("carpet").

## 6. Figure size and framing (120 x 120 box, 20% headroom)
Kitsune: head y 40 to 81, face about 44 wide, the figure filling the width.

| Phase | Focal box | Figure extent | Against the kitsune |
|---|---|---|---|
| P1 | eye x 47 to 73 at y 36, grin strip y 44 to 48 | cornice x 16 to 104 from y 0; panels to y 130 | full height; narrower on purpose (the I), so the eye is drawn BIG (26 wide) |
| P2 | throat x 26 to 94, y 18 to 100 with the eye and both rows of teeth | panels to x -14 and 134, y -8 | wider than her, into the headroom like her P2 foxfire |
| P3 | face x 22 to 98, y 22 to 90 | panels to x -12 and 132 at the bottom | the face is 76 wide against her 44: the biggest face in the set |

Headroom: every part inside x and y -24 to 144 over every loop (`clip`). Watch the P2 glove fingertips and the P3
glove at the bottom left.

## 7. Palette (one main colour and one accent per phase)
| Phase | Main | Supporting | Accent |
|---|---|---|---|
| P1 | plum velvet `#4a1d3f` (crest `#7a3a66`, shade `#2a0f24`) | antique gold `#b8892b` (light `#e6c35c`) on the cornice, braid, tassel and teeth; ivory gloves `#e9e1d2` | amber eye `#ffb22e`, core `#fff1c2` |
| P2 | throat crimson `#8e1028` (deep `#4c0714`, floor glow `#d8432f`) | plum panels, gold teeth and carpet edging, ivory gloves | amber eye, and the warm gold uplight on the teeth `#ffd36b` |
| P3 | stretched plum lit rose `#9c5a86` on the face's planes | the outer panels darker plum; gold teeth; ivory gloves | amber eye light spilling out of the tear onto the cloth round it |

Off the family: plum (red-violet, dark) against the Puppeteer's bright red curtains and the Showman's navy and purple
coat; gold teeth against the Puppeteer's white fangs; one almond amber eye against the Puppeteer's red ringed eye.
Family accent: theatre gold trim. No green, no blue, no fire.

## 8. Menace
- **The grin and the gloves carry it every phase**, as the seed says; the eye watches you every phase.
- P1: patient menace. A beckoning finger from something that hides its body.
- P2: the most direct threat in the set's frame: the whole boss is a mouth with its tongue coming at you.
- P3: horror at close range. The face is bigger than anything in the frame and is coming through the cloth toward you.
- **The velvet never reads soft:** heavy, sharp-edged pleats with braid on every edge; in P3 the cloth is TAUT, with
  hard radial creases from the brow, cheekbones and teeth, and ragged torn edges where the teeth come through.

## 9. What it must not look like
| Rejected look | How this design avoids it |
|---|---|
| The Puppeteer (red curtains, stage, footlights, a white skull grin, strings, a ringed eye) | plum, no stage floor, no lamp domes, gilt teeth, no strings, an almond keyhole eye |
| The Showman (white gloves, masks, a face taken off) | long cuffed gloves with no arms; no mask anywhere; P3 is a face pushing IN through cloth, never one removed |
| The Phantom Maestro (gilded arch, spotlight beams, cape) | a straight cornice; no beam; the brief never says cape |
| The Box King (a box with something springing out) | nothing springs; no box; P2 opens sideways and up, not up from a lid |
| A hooded ghost or wraith | nothing arched round the eye; the top is a straight cornice; no head shape inside the gap |
| A bedsheet ghost (cute) | no eye holes, no round dome head; one ragged tear, teeth tearing through, taut creases, a cheek-to-cheek gilt grin |
| A cyclops cartoon | almond eye under a heavy lid, keyhole pupil, no lashes, no round sphere |
| Window drapes (decor, no threat) | the eye and teeth are in every phase; the gloves act in every phase |
| Too many colours | one main and one accent per phase |

## 10. Idle per phase (in the parts only; no whole-figure motion)
| Phase | Part | Motion | Feel |
|---|---|---|---|
| P1 | eye lid | narrows and widens, about every 3 s | sly |
| P1 | beckoning finger | curls and uncurls, fast, then a rest | come here |
| P1 | tassel | swings on its cord, offset | the curtain stirring |
| P1 | hem | the bottom folds ripple left to right (small part) | patience |
| P2 | carpet tongue | the rolled end unrolls a little and pulls back, 3+ px | tasting |
| P2 | throat glow | the floor glow flickers | hunger |
| P2 | eye | pupil darts | wild |
| P2 | gloves | fingers flex on the panel edges | gripping |
| P3 | grin | the teeth grind sideways a few px, uneven beat | it is speaking through the cloth |
| P3 | eye light | glow pulses through the tear; the torn edge flutters | burning |
| P3 | creases | the crease lines round the teeth tighten and ease (lines, not the face mass) | pushing |
| P3 | gloves | a small tug on the hems | the bow held |

Big parts (panels, cornice, the P3 face mass) never breathe, bob or drift. A big part moves 3+ px at 12+ px/s or not at
all (`check-idle-breath.mjs`).

## 11. Built against the Death's-Head Moth's drawing faults
| Moth fault (review) | What in this construction prevents it |
|---|---|
| Detached parts: antennae floating, claws apart from legs (v4, v3) | every part has a named root: eye behind the panel edges or in a fold, teeth on a moulding or rail, gloves' cuffs in a fold, tassel on its tie-back cord, carpet on the throat floor |
| A phase reading as headwear (hood, fur hat, beetle) | there is no head; nothing sits on top of anything; the top is a straight cornice |
| The reveal spoiled early | the P3 face is drawn only in `lg-p3`; vertical pleats with no bulge before it (section 4) |
| Soft or cute reads (round eyes, smiles, tusk grins) | almond keyhole eye, no lashes, uneven carved teeth, taut velvet; no round mouth |
| The face not changing between phases (v4) | section 1's table: lid, teeth and face mass change every phase |
| A stick or tube limb (v5) | no arms are drawn; hands come out of folds |
| Stamped, repeated detail (v3) | pleats differ in width and drop; each crease drawn by hand; the braid follows each edge |
| A second light mass rivalling the reveal (v4) | the gloves are ivory, smaller and at the corners in P3 |

## 12. The ability: Typecast (`typecast`), proposal
**Every phase is an act.** An act ends when the boss crosses a phase line, or when the run ends.
- An act answered without "Show choices" at all earns a **STANDING OVATION**: +3 damage, dealt as the act ends.
- An act with exactly one choice used earns a **curtain call**: +1.
- Misses are allowed. Nothing is ever taken away.

**Rules that keep it fair:**
- Choices stay offered on every question (the owner's rule); the ability only rewards not needing them.
- A 50:50 or Hint power counts as a choice (they are already struck like one, `aided`).
- Attacks and inserted questions count like any other answer.
- An act that ends because the run ends still pays, before the siege write.
- The bonus is an ability burst: Fury never multiplies it.
- Nothing hidden: the act's state shows as a pill ("Act I: no choices yet", "one choice", "no ovation").
- A refund never brings back a choice already used.

Nearest existing: none grades a whole phase; the gorgon marks single questions; the Storm Whale's clear-sky rule counts
misses, this counts choices.

**Fight-step ideas, not decided** (noted for later): the assault is the carpet tongue unrolling to the heart and rolling
it back in; the knockout is the curtain coming down on itself.

## 13. Lore, entrance, knockout
- **Lore** (2 to 4 sentences): the curtain of the old theatre has watched every show the Illusionist, the Impresario
  and the Marionettist ever put on. It has finally decided it would rather be the show, and for its last act it wants
  an audience of one.
- **Entrance `lgCurtainRise`** (ledger): rises from the floor like a curtain lifting, the cornice edge first, the eye
  opening last.
- **Knockout** (fight step, `fx/finalcurtain.jsx`): the gloves let go, the panels drop shut, the eye closes, a gilt
  tooth falls. Held pose in `[data-down]`: panels shut, eye lid closed, one tassel hanging, no translate over 3 units,
  opacity never under 0.25, everything above y 102 that matters (the P3 grin ends at y 76). Proved with
  `check-ko-hold.mjs` at the fight step, not assumed.

## 14. Hook wrappers the fight CSS will need
All `lg-finalcurtain-*`, pivots in viewBox units:
- `cornice` (60, 8): fixed; shakes on hits.
- `panelL` (20, 16), `panelR` (100, 16): whip on hits and strikes.
- `gap` (60, 50): P1's slit, opens on a strike.
- `head` = the eye and teeth group, pivot at the eye (60, 36): the joint check's head; the body is the panels.
  (`check-joints.mjs` has no chin seam here: the head never moves off a neck because there is none. List it as not
  checked, never skipped.)
- `eye`, `lid` (60, 36); `teethTop`, `teethBottom` (60, 46 in P1, 30 and 94 in P2, 58 and 76 in P3).
- `gloveL`, `gloveR`, pivot at the cuff root in each phase.
- `tassels`, `fringe`: idle only.
- `throat`, `carpet` (60, 98): P2 only.
- `face`, `tear` (60, 40): P3 only.

## 15. Review: the hostile attack and how each fault was settled
I re-read the draft as a hostile reviewer against every checkmark and the moth lessons.

| # | Fault (severity) | Settled |
|---|---|---|
| 1 | BLOCKER: the seed's P3 (face lifted off on strings, a mask) is the Showman's face removal plus the Puppeteer's strings; the owner would say "this is the Showman again". It also put type L at its cap. | **Accepted.** New P3: the bow and a face pressing THROUGH the cloth. Surprise type X ("the face breaks out of its container, huge") goes to 2 uses, L drops to 2; the variety table in the concepts file needs that one line changed when this sheet is adopted (not changed here: this task changes no other file). |
| 2 | BLOCKER: a "proscenium arch for shoulders and brow" puts an arched outline round the face: the hood read that failed the Seraph and the moth, and the Phantom Maestro's frame. | **Accepted.** A straight cornice; "arch" and "proscenium" are banned brief words. |
| 3 | MAJOR: "footlight teeth" are the Puppeteer's footlight row as a mouth. | **Accepted.** Gilt teeth lit from below; no lamp domes. |
| 4 | MAJOR: white gloves are the Showman's signature. | **Partly accepted.** Kept (the ledger's signature, and hands need value against plum: the Seraph's hands vanished), but long cuffed opera gloves with no arm, long fingers and gilt tips. If the owner reads them as the Showman's, swap to tassel hands (the tie-back tassel's fringe as fingers) before anything else. |
| 5 | MAJOR: a face under a cloth can read as a bedsheet ghost: cute. | **Accepted.** No eye holes or dome; one ragged tear, teeth tearing through, hard taut creases, the widest grin in the set (sections 5, 8, 9). |
| 6 | MAJOR: the eye floats in the dark in P1 and P2 (the moth's detached antennae). | **Accepted.** The panel edges overlap it in P1; it is set in a velvet fold in P2; the tear's edge overlaps it in P3. |
| 7 | MAJOR: P2 "no body behind it" contradicts a face appearing in P3. | **Settled.** The throat is the face's mouth seen from inside; P2's far wall carries the one cheekbone foreshadow, and the eye and teeth are the same parts in P3. |
| 8 | MAJOR: P1 is narrow, so it is "small in frame" (the first raid bosses' fault). | **Settled.** Full height, square cornice shoulders, an eye drawn 26 wide, a glove reaching past the column. The I shape is what makes the silhouettes differ; widen only if the panel reads small. |
| 9 | MAJOR: a dark plum lead vanishes on the dark arena. | **Accepted.** Gold braid on every edge and lit pleat crests (section 3); check the greyscale contact sheet first. |
| 10 | MINOR: the gloves could outshine the eye in P1. | **Accepted.** Ivory, smaller, one step below the eye core. |
| 11 | MINOR: Typecast might push players off choices, against the owner's "choices always offered". | **Settled.** Choices stay on every question; the ability only adds; nothing is taken. Fairness rule kept: no timer, nothing hidden (the pill), a right answer never marked wrong. |
| 12 | MINOR: the last act has no phase line after it, so its ovation could never pay. | **Accepted.** An act also ends with the run; it pays before the siege write. |
| 13 | MINOR: no head wrapper means the joint check cannot run. | **Accepted.** `head` is the eye and teeth group; reported as not checked for a chin seam, never skipped. |
| 14 | MINOR: "every phase interesting": P1 has no WTF. | **Kept.** P1 needs an action, and it has two (peeking and beckoning), like the kitsune's wink. |

**Open for the artist and the reviewer:**
- **P3 at panel size:** the face must read as a face pushing through cloth in one second, blurred. If it reads as a
  lumpy curtain, deepen the eye-tear's light and the teeth before adding creases.
- **The gloves:** judged beside the Showman on the render (fault 4).
- **Silhouettes:** the shared cornice band may raise the pairs a little; section 2 says what to move.

## Independent review (2026-12-08)
Reviewer did not write the sheet. Judged against THE BIGGEST RAID ART RULE, the RAID BOSS CHECKMARKS,
`docs/raid-art-lessons.md`, concepts §9 and the surprise table, and the Puppeteer, Showman and Kitsune panels in
`.scratch/finalcurtain/`.

| # | Item | Verdict | Reason |
|---|---|---|---|
| 1 | Something happens; P2 and P3 each a WTF | PASS (watch P3) | Peek and beckon, throw open on a throat, bow with a face tearing through: three actions caught mid-way. But P3 keeps P2's eye and teeth and adds a face mass; the WTF ("bigger than the curtain") is not drawn: the face sits inside the panels and nothing passes the cornice or the hem. |
| 2 | New P3 vs seed; distinct from Showman and Puppeteer | PASS on Showman, FAIL on Puppeteer | Better than the seed (no strings, no face removal, type L relieved). But the Puppeteer's P3 is ALREADY one big central eye over a huge cheek-to-cheek grin filling the middle, framed by red curtains. The same layout in cloth will read as "the Puppeteer's P3 again". |
| 3 | One anchor, three silhouettes | PASS (conditional) | Cornice and eye are a clean anchor; I / V / A are real opposites. P2 and P3 both fill the middle and spread to the edges: the P2-P3 body-only pair (target 0.591) is at risk. Measure a blockout before any detail. |
| 4 | Drawable without known failures | FAIL | A face under stretched cloth with a box on top IS the bedsheet-ghost/shroud read, and the cornice over a face reads as headwear. The face has no material of its own. Gloves with no arms, gripping panel edges outside the frame in P2, may read as detached. The red carpet roll may read as comic. |
| 5 | Threat every phase | PASS (weak P1) | P2 and P3 are strong. P1 is a closed drape with one glove beckoning: close to "window drapes" unless the grin and the claws show clearly. |
| 6 | Typecast fair | PASS (fix needed) | No timer, nothing hidden, nothing taken, right answers untouched. But an act with zero or one answers (a phase line crossed early, a short run) pays +3 for nothing, and the Hint power and 50:50 cost the ovation, which quietly punishes using powers. |

**Verdict: not ready for the artist.** Ready after these changes:
1. **Give the P3 face a hard material:** carved gilt (like the teeth), so a gold brow, cheekbone and jaw break out through big torn openings. The velvet is stretched and splitting round it, never draped over it. This kills the ghost and shroud reads.
2. **Move P3 away from the Puppeteer's layout:** put the face off-centre and leaning (a three-quarter face bursting out low-left, or the lower jaw breaking past the hem), with the eye NOT centred over the grin. Make "bigger than the curtain" true: the face or its jaw must break past the panel edges or the hem.
3. **P1 threat:** a visible row of gilt teeth in the slit, and long gilt-tipped claws on the beckoning finger.
4. **Gloves:** in every phase the cuff disappears into a fold that visibly belongs to a panel. Keep the P2 gloves inside x -10 to 130.
5. **Carpet:** draw it as a tongue (a wet sheen at the root, the teeth over it), never as a neat rolled prop.
6. **Silhouettes:** a flat blockout run of `silhouettes.mjs` (full and body-only) before detail.
7. **Typecast:** an act pays only with at least 3 answers in it. Decide and state whether powers count as choices (recommended: they do not).
