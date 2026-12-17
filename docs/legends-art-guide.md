# Legends art: how the assets are made

Read this BEFORE drawing any Legends art (a new motif, a redraw, "make more bosses"): the owner's art direction and
the technical rules the app enforces. Files: `public/assets/legends/` (`areas/<motif>.svg` banners,
`bosses/<motif>.svg`, `raids/<motif>.svg`); `public/assets/legends/README.md` is the short version for hand edits.
Raid bosses: the RAID BOSSES section first. Past mistakes: `docs/raid-art-lessons.md`.

## ⭐⭐ RAID BOSSES (read before ANY raid boss work, even a one-line edit)

> **⭐⭐⭐ THE BIGGEST RULE: EVERY PHASE IS INTERESTING.** Something HAPPENS in every phase (an action caught mid-way),
> and P2 and P3 each are a "WTF IS THAT THING" moment (a reveal or transformation nobody saw coming). A phase where
> nothing happens, or that only adds fire, colour, horns, a crown, a halo or size, FAILS however good it looks. Write
> each phase's moment in one sentence before drawing; judge it first, before every other check.

### The vision
A raid boss is **a dangerous foe**, bigger than the player, **detailed yet beautiful**, and **easy to see what is going
on**, and **every phase feels unique and amazing**: three moments of one character, "unique yet elegant and yet the
user can easily tell its the same character but evolved", every animation "very unique and animated to give it a
certain feeling". **"Go all out" means QUALITY and IMPACT, never MORE STUFF**; "make sure that its all quality". No time
limit; "good enough" is a failure; even a one-line edit gets the full process ("EVEN EDITS TO A RAID BOSS SHOULD FOLLOW
THE BEST QA").

### What the owner picks (his verdicts in the version picker, 2026-10-13)
- **Something HAPPENS in every phase** ("BORING. NOTHING HAPPENS" otherwise): an ACTION caught mid-way that the eye
  can follow. The model he praised: the Showman's P2 masks rotating off his face.
- **P2 and P3 are "WTF IS THAT THING" moments** (his words, Seraph and Showman): a reveal the player has to look at
  twice: the mask splits open and there is no face inside, he peels off his own face, the true form is wrong in a way
  that unsettles. More fire, a new colour, horns, a crown or a halo is what he calls boring.
- **Busy and badass beats clean and plain.** Given a menacing, busy version and a simpler, cleaner one, he keeps the
  busy one (Gorgon, Chimera) and asks for it ORGANISED: a value hierarchy (the character's face and body brightest and
  sharpest, the lair and props darker and lower in contrast, parts grouped into masses), never fewer parts. Simpler
  versions he rejects as soft and tame.
- **Soft reads as weak.** Pastel, rounded, smooth, cute or friendly faces and thin limp poses lose him. Menace comes from
  hard edges, teeth, weight (muscle, never fat), dark values and a face that wants to hurt you.
- **"More refined"** (Titan) means POLISH of the picked design: even line weights, metal shaded as metal, crisp small
  detail (rivets, chains, spikes), every part reading as what it is. Not a new concept.
- **His pick is the base.** Start from the version he named, edit it, keep everything he liked about it.

### The kitsune: the gold standard
`raids/kitsune.svg` is the standard to match. "There is detail on kitsune but its all very intentional. the beauty is
in its simplicity and beauty without compromising on detail." She is the picture: one bust, face centered, the same
framing every phase, no scenery, only her own aura (tails, a gold ring, foxfire, petals). A fixed anchor (face,
markings, bell, purple kimono) makes every phase obviously her, while each phase is a different MOMENT:
- **P1** sly and composed: fan at her lips, one eye winking, soft pink tails folded; idle a fan flick and a blink.
- **P2** snarling: both arms up summoning violet foxfire out of her hands, mask cracked, hair wild, crimson tails flung.
- **P3** serene and divine: eyes of light, a golden corona of flame-tails, a halo, a third eye.
Her silhouette changes through her own aura, one palette per phase, menace through expression and power (never by
uglifying her), clean ink and few-value cel shading, a calm idle with presence. The photo ophanim is the standard for
quality and presence (its photo realism is its own approved exception).

### The checkmarks (written out PASS/FAIL, any FAIL = not done)
Judged on the real asset view "Phase drawings" panel (all phases side by side, colour AND greyscale) by the artist,
the reviewer and the coordinator, as the owner would, never as the maker; every item every time.
1. **PHASE FEEL**: each phase a different MOMENT of the same character: different pose and gesture, expression, action
   or story beat, and idle animation (P1 composed with its power held but visible, P2 its true nature breaks out, P3
   ascended or true form). Holds in GREYSCALE; one sentence per phase whose VERB and MOOD differ ("dozes chained at the
   gate" / "breaks the chains and lunges" / "rises crowned in hellfire and howls"); idle frames side by side show three
   motions. Colour, aura, fire, size, a crown, accessories, new scenery or a halo behind an unchanged body alone FAIL.
   P1 and P3 differ at least as much as any pair.
2. **INTERESTING**: each phase worth looking at, not merely different; exciting ("go all out" met); a bold concept
   nameable at a glance and unique in the set (silhouette, palette, face, entrance).
3. **CLARITY**: a one-second read at panel size and blurred 6 to 8 px. One big centered figure, the brightest and
   highest-contrast thing, its core (face, eye or heads) dominant, never a small full figure. A background only if it
   makes sense for the boss: simple, muted, subordinate, alike in every phase (none is a fine default; the boss's own
   aura counts as the character; the Rat King's vault and casino are approved). Every element not on the character is
   listed with its reason. P3 the most impactful AND the clearest: spectacle through transformation, never
   piling on; face and key gesture never cropped.
4. **DETAILED AND BEAUTIFUL, BETTER THAN THE CHOSEN VERSION**: beside the version the owner picked in the asset view's
   version picker it wins on character, menace, detail and beauty. Detail is intentional and ON the character (simple
   is not plain); path count and visible detail per phase at least the chosen version's unless the owner asked for
   less, and far past the kitsune's (787 paths, 138 animations at the pinned commit e7328b3) must be justified.
   Clutter is fixed by ORGANISING detail (focal figure, value contrast, grouping), never by deleting
   armour, fangs, spikes, texture or the rich palette. One small palette per phase, one accent. Elegant: clean silhouette, graceful shapes.
5. **THREAT**: a dangerous foe bigger than the player in every phase: big in the box, imposing build and pose, a
   confident menacing face (a sly smile counts), never a slim smiling bust; at least as threatening as its previous
   version. Bulk is muscle (V-taper, angular plates), never fat. Personality constant: escalate power, never temper.
6. **POWER**: a raid boss, not a person in a costume: its power ON it every phase (eyes, fire, horns, wings), escalating,
   and coming visibly OUT of what casts it. Its ability visible in the art.
7. **SAME CHARACTER**: fixed in every phase: face construction, head shape, proportions, build, the face VIEW, signature
   features (shared markup alone is not identity). Faces covered, the build matches; heads only, the face matches.
   One framing; a camera change is optional and never costs size or clarity.
8. **SILHOUETTES**: three clearly different shapes through the boss's own body and aura, told apart at 120 px, measured with the silhouette
   tool: each pair no more alike than the kitsune's same pair; the BODY-ONLY run within 0.05 of hers per pair and its
   P1-P3 pair no higher than hers (no margin).
9. **NOTHING BROKEN OR STRAY**: every phase looked at, zoomed 4x (faces and hands first): each feature once and where it
   belongs, limbs attached, anatomy connected (shoulder, upper arm, elbow, forearm, a hand gripping what it holds; necks
   from shoulders), no stray lines, holes, doubled, floating or cut parts. Every element nameable in one word; anything
   the owner would ask "what is that?" about goes. HOLES map (page-background pixels painted magenta) and ARM check
   (each arm's parts named in order; a part you cannot point to does not exist). A render nobody looked at is broken.
10. **SMOOTH MOTION**: every moving part plays smoothly at the display's rate, nothing steps or judders. Measured as the
    owner sees it: the real asset view with every drawing animating, GPU raster, CPU throttled, PRESENTED frames per
    part (held frames = stutter), plus per-frame positions over a second at 1x and 2x density, baked AND
    `__ebikiNoBake`.
11. **MOTION SENSE**: per moving part, should it move at all? Objects and constructs (metal, stone, wood, clockwork)
    never breathe, and NO boss's whole figure drifts, bobs or breathes in idle; a big part (30%+) moves 3+ px or not
    at all, and never breathes or bobs slower than 12 px/s (why: "Motion" below). Idle is calm presence in the PARTS
    (a blink, slow layered sway, small flicker; big motion is for the entrance and fight). Every animation (entrance, nine impact
    moments, attack, knockout, each ability "crazy distinct") has its own feeling and moves the boss's own parts, never
    burying the figure or face; nothing detaches, slides or pops.
12. **EQUAL TO THE KITSUNE**: would it hang beside her as her equal?

### How raid art is made
- Start from the owner's CHOSEN version (version picker; `node dev/legends-gallery/restore-version.mjs <motif>
  <sha> [--dry-run]`) and EDIT it; never regenerate a boss from primitives by script; a full redesign only when the owner asks.
- One boss at a time, no parallel art waves; the owner sees it (panel + previous version) BEFORE it is committed.
1. Read this section, `src/features/legends/impact/bosses/README.md`, CLAUDE.md's raid notes and the fight vision in
   `docs/raid-bosses-plan.md`; back up the file.
2. Plan in writing: what the owner liked (it stays), the concept in one line, the anchor, per phase the sentence, pose,
   expression, idle, palette and silhouette change, the background.
3. Draw; then at least three rounds of the checkmarks on the panel, joins zoomed 2 to 4x, fix. Frames across idle,
   entrance, moments, attack and every ability.
4. The tools below pass; tests green.
5. Independent review by a fresh agent with the owner's words and this section, asking first "better than the chosen
   version, equal to the kitsune?"; repeat until nothing must be fixed. Every brief carries the checkmarks.
6. The coordinator takes its OWN panel screenshot (colour and greyscale) and idle frames, writes the checkmarks out
   PASS/FAIL and reports honestly what is still weaker.
7. Interrupted work, before resuming AND reporting: NOT BROKEN (complete, well-formed, ends with `</svg>`, phase layers
   and hook classes present, partial edits redone from the backup, checks pass, a fresh screenshot looked at) and THE
   VISION STILL THERE (re-read the plan, run the checkmarks again).

### Tools and thresholds (dev server on 3001)
- Owner view: `node dev/legends-gallery/phasepanel.mjs <motif> <out.png>` (cheat mode on).
- Silhouettes, the ONE measure: `node dev/legends-gallery/silhouettes.mjs <motif>` (frame 0, solid black at 60 px,
  entrances stripped, IoU per pair against the kitsune pinned at e7328b3), then again with `--hide=<every aura, halo,
  fan, backdrop selector>` for the body-only run (it hides her tails and foxfire too).
- Paths: `grep -o '<path' file | wc -l`.
- `node dev/legends-gallery/check-art.mjs` (`EBIKI_ONLY=raids/<motif>`), 0 failures. It runs the clip check (nothing
  past frame + 20% headroom, whole loop), `check-joints.mjs` (head on its neck at the CHIN SEAM in every fight
  animation, over 2.5 units fails `STRICT` bosses: pivot heads at the chin, give every head a `lg-<motif>-head`/`face`
  wrapper (`-mask` only for `MASK_FACE`), add the boss to `STRICT` once it passes, look at `--sheet`),
  `check-moment-clip.mjs` (over 0.5 units past the arena box fails), `check-ko-hold.mjs` (held pose moves under 1 unit,
  boss under 55% lost), `check-idle-breath.mjs` (any whole-figure idle, a big part moving under 3 px or breathing or
  bobbing under 12 px/s, a one-frame speed jump all fail), `check-smooth.mjs` (every part composited, same look).

**Phase layers** (the arena's `data-phase`): `lg-p1` phase 1 only, `lg-p2` / `lg-p3` from that phase on (start
`style="display:none"`), `lg-p12` gone in phase 3; a shared layer hidden in some phases is copied into `lg-p1` and
`lg-p3` groups, never painted over. Pivots, motion and headroom: "Motion" below. The fight half: "The owner's vision
for the FIGHT" in `docs/raid-bosses-plan.md`.

## ⭐ NOTHING BROKEN, AT FULL SIZE (every drawing: bosses, banners, raid art, Ebi mascots; owner 2026-12-17)
The owner, after a knight reached him with no arms, two box hands floating on the chest, a loose crossguard, the blade
coming out of the groin and a cut-out wolf head (every judge had scored it only at panel and tile size): "DO YOU EVEN
HAVE THE AI AGENTS CHECK HOW IT ACTUALLY LOOKS LIKE?"
1. Every drawing is looked at at FULL size and a 2x zoom, not only at tile sizes: arms join shoulders, hands hold
   things believably (fingers round a grip, never boxes in front of the body), props attach where they belong (a
   crossguard centred on the grip, a blade continuing from the hilt), heads join necks, nothing floats, clips through,
   is cut by the frame, or reads as accidental or rude.
2. Every judge prompt says: "List EVERY visible flaw first, at full size and 2x, before any score. Any flaw = FAIL,
   whatever the other scores." The judge gets the full-size and 2x renders, not only the sheets.
3. Any flaw fails the piece. A broken piece is never shown to the owner, not even as "the best version so far".

## Rules for every boss and banner (Legends and raid)

Raid bosses: the RAID BOSSES section above wins where they differ.

1. **Quality bar: `raids/kitsune.svg`.** Clear, elegant, intentional detail; layered cel shading (3 to 4 values per
   material), rim light, materials that read (gold, steel, fur, feathers, cloth). Never flat shapes, cute blobs or
   crammed detail. Legends bosses meet the same bar.
2. **Concept first.** The owner can NAME it at a glance; one silhouette idea; reads at 120 px (64 on the map).
3. **BIG in frame.** Head and torso fill most of it; variety never comes from zooming out to a full body.
4. **Personality constant across phases**: escalate status and power, never turn a smug character into a screaming
   maw. Approved exceptions: the rat king and showman phase 3 moods. Ask before another.
5. **Repeated parts** (heads, minions, wings) share the creature's features, each with its own character. Clones read
   lazy. Minions are few and posed, standing on something, never a mass.
6. **The background is subordinate**: muted, dark, simple; the boss is the brightest, most saturated thing. No rainbow
   bursts, flat semi-transparent colour blobs or auras (they read as stains) or fake glows: a glow is only the bright
   copy of one shape (an eye, a flame core).
7. **Faces**: no mouth where eyes go, no circular spinning ring maws (each boss gets its own mouth), no unibrows or
   eyelash brows; teeth only where they fit (a smirk with a gold tooth beats a wall of teeth); mouths few, big and
   unmistakable. No nose rings or piercings. Raid bosses imposing from phase 1; Legends bosses vary in mood.
8. **Raid variants of loved Legends bosses** keep the DNA (theme, signature props, palette, personality) and are clearly
   their own design.
9. **Fire only where it belongs** (the arena knight has none); fire out of the eyes is rare, and only rooted IN a visor
   slit. All-ages, except the Sugarplum Heiress's phase 3 V neckline the owner asked for (never explicit). Don't raise it.
10. **Photo layers and gradients are opt-in**: only the ophanim.
11. **Anatomy survives a glance**: a limb bends at one clear joint and ends on something (a planted foot with a contact
    shadow); no stick arms, peg shins, double knees, blob legs, box fists or legless bodies. Held objects read at once
    and are GRIPPED (fingers wrap in front), or are removed. No sword in a raid boss's hands (it boxes the pose in). A
    hand doing something specific beats a hand flung out.
12. **Shapes sleek**: bold readable shapes with a strong outline, a darker depth edge and a highlight; graceful, never
    chunky. Heads and necks taper and curve; parallel sides read blocky, round and puffy read rubbery.
13. **Necklines read in every phase**; nothing hides them.
14. **Abilities animate the boss itself** (the ophanim's lids, the hydra's heads), richly, never covering it; the parts
    an ability is about get hook classes in the SVG.
15. **Light files**: economical shapes, fewer points; a reshape that bloats a file is redone.
16. **Voices are part of the design**: a redesign updates its lore and voice ("Raid boss voices").
17. **"Badass"** = a meaner face, a bigger silhouette, sharper materials. Through the design, never through clutter.
    **Handsome means HANDSOME**: a chiseled face, good proportions, layered armour. A fierce boss never reads soft or
    flowery; "mutant" is not "creepy" (no horror shorthand on a noble boss).
18. **Every change gets a backup, a before/after render and an honest critique.**
19. **Labels never sit over a boss** (the PHASE tag sits under it); nothing hides the transformation.
20. **Owner reference images are the brief**: match their palette, materials, structure and mood in the flat cel style.
21. **Rejected concepts stay rejected.** Liked concept, disliked character = redesign the character, keep the concept.
    "Redesign completely" = a new silhouette, pose and face. Rejected twice: offer a sheet of distinct concepts. Ebi
    drafts stay polished and only a little different from the current Ebi.

> **Retired raid boss: the Glutton (the Bottomless Maw).** Never draw, recreate or propose it again. It stays in
> `RAID_ROSTER` only as a `RAID_RETIRED` index; it has no art file.

## What the owner wants from Legends bosses and banners

- **Real bosses, finely made** (intentional detail on the creature, never crammed): glowing eyes, a maw, claws, spikes,
  scars, armor, cracks of light; never a smiley blob with teeth. Reads at 64 px on the map and rewards a close look at
  190 px on its intro card.
- **Mood: RAID bosses are all threatening (power and a villain's confidence; a sly smile counts); Legends bosses VARY.**
  "Raid bosses should look super threatening but normal Legends bosses don't all need to be mean looking. Some mean
  looking ones, but also variety." Pick the mood from the area (mean, smug, playful, proud, eerie, sleepy, regal, sad,
  comic-menacing), then check the set for a spread. Mean stays where the design calls for it (dread knight, lava wyrm,
  three-headed hound). Not every one gets the angry V brow.
- **Every boss and banner truly unique**, not a recolor: silhouette and pose (bust, full body, winged, profile, rising
  out of something), what is behind a Legends boss (spotlight cone, storm cloud, turning sun, smoke, crystal halo, never
  the same round glow), number and kind of eyes, mouth type (maw, beak, mandibles, carved grin, jaw of rock), the
  entrance.
- **Detail stays readable when small**: layered shading, highlights, texture strokes (bark, scales, fur, rivets,
  stitches), strong ink outline, clear shapes first.
- **Each banner is its boss's LAIR, with the boss present** and recognizable as the same creature (eyes in the dark,
  its silhouette on the ridge, a tentacle holding a wreck, its face in the cliff). As detailed and alive as the boss:
  layered depth (far silhouettes, mid scenery, a framing foreground), moving weather and light, a small story (a path,
  a bridge, ruins, a warning sign). Same rules as bosses (no blob atmosphere, effects attached to their source,
  contrast in both themes and every palette, the important things inside y 28 to 112). A banner and its boss are
  designed TOGETHER: a redrawn boss updates its banner.

**Legends moods** (the full current designs are in `dev/legends-gallery/catalog.js`; rejected designs per motif:
`docs/raid-art-lessons.md`):
- **mountains**: stern, ancient, a MOUNTAIN not a man: the Wandering Peak, a colossal tortoise whose shell IS the summit.
- **forest**: PROUD and NOBLE, never horror: the Elder Hart, a whole winged stag looking at you, a furred face with a
  closed mouth, BROWN feathered bird wings (coverts, secondaries, separated primaries, not a bat membrane), moss and a
  glowing spirit leaf (the tinted part).
- **garden**: gleefully, greedily hungry: a towering plant with a BODY (a hinged trap head on a thorny stem from a
  cracked planter). Never a round head.
- **arena**: cold, silent, menacing shadow knight with a crown of thorns biting in, blood running. NO FIRE on him or his
  lair; runes glow cold blue. Greatsword planted point-down, never held across the body.
- **arcade**: evil but OVERLY happy, giddy to destroy you (manic grin, crazed crescent eyes, cackling); never cute.
- **sewer**: smug show-off flashing gold grillz, two rat courtiers.
- **sweets**: the Sugarplum Queen, sickly sweet and scheming.
- **junkyard**: a cold, arrogant robot WARLORD of junked vehicles (the vibe of a tyrant transforming robot without
  copying any character), HUGE, from far below, backlit by a blast furnace.
- **mine**: "cute in a dangerous way": a chubby crystal-crowned axolotl with slit pupils, a sly smug grin, small fangs,
  a lit stick of dynamite; no scars, no jagged rows of teeth; no dwarf, miner-person, mole or drill.
- **ocean**: eerily polite octopus gentleman ("a walking human like octopus thing"), monocle, tentacle beard, lantern
  lure.
- **savanna**: proud, regal, a little smug: the WHOLE lion at ease on Pride Rock, everything soft and round.
- **swamp**: royally BORED toad king slumped on a sunken throne; no teeth.
- **stage**: smug, theatrical, sinister but charming: two separate brows (painted mask brow, demon brow where the mask
  cracked). Kept apart from the puppeteer raid boss: no marionettes, no square curtain box, no row of footlights.
- **space**: the Roost Moon, a great horned owl perched in a crescent moon, sharing the Lunar Strix's owl face.
- Others: sakura enigmatic, sky playful, ice haughty, jungle smug, graveyard melancholy, crystal insufferably smug
  (three conceited heads), fungal drowsy and dreamy.

## The boss recipe

A BIG figure with presence, not a fuller backdrop. Every boss, Legends and raid, is held to this. Worked example:
`docs/raid-bosses-plan.md`.

**Plan before drawing**: per boss, the idea in one line, the backdrop, the face, what each phase (or the intro) breaks,
grows or opens, the idle motion, the SVG entrance beats and the card entrance. Every boss's answers differ.

**Size and presence**
- **Fill the frame and bleed past it** (horns, fins, wings, fists run off the edge into the 20% headroom). A figure
  floating small in its box reads weak whatever its detail.
- **Shoulders wider than the frame, seen from below** (Legends bosses): low horizon, big upper body.
- **At most one simple shape behind the boss that is part of it** (a halo, a ring, its own tails or wings as an aura),
  quiet and clearly behind it. Never a scene.
- **Bosses look AT the player.** Bodies may be side or three-quarter for action, but HEADS turn to the camera.

**Faces sell menace** (raids and mean Legends bosses; check at 420 px first)
- **Angry brows**: ONE solid bone or armor ridge in a V angled down to the middle, or a V visor slit. Round or browless
  eyes read friendly; brows sit above the eyes.
- **Slit or burning eyes** with a glow halo (same shape bigger, 0.4 to 0.5), a slit pupil, a tiny white hot spot. A
  few big eyes over a sea of dots.
- **Angular skulls**: faceted cel-shaded planes (a `#000` shadow plane at 0.2 to 0.3, a lit plane at 0.3), cheek
  spikes, swept ridged horns, plate or scale texture. Pointy beats rounded for teeth, claws, spikes, but a design made
  only of spikes reads "too pointy": show a body when the creature has one.
- **Mouths**: one bold jagged opening, a dark inside, a glowing throat, a few BIG fangs, a jaw that moves. A scream
  reads from lips, teeth and a stretched face. Never a thin slot with tiny teeth, pink squiggles, a ring line across
  it, or a small round mouth (it reads as an eye at game size).

**Materials read as materials**
- Metal: rims, rivets, a lit edge line. Fists are gauntlets with knuckle plates and curled fingers, not boxes. A chain
  is interlocking LINKS (a ring and an edge-on bar alternating), never stacked ellipses (springs).
- Scales, fur, bone and robes get texture strokes kept inside their shape (the overdraw rule).
- Wings: lit panels between struts with a light edge; a wing of something real is built like it (feathers: coverts,
  secondaries, primaries).
- **Contrast against the backdrop in BOTH palettes**: a dark part on a dark sky, or a pale or translucent figure on a
  busy one, gets a lit rim, a brighter mid-tone or a glow copy behind.

**Every phase is a transformation with a story** (a Legends boss's rage; raid bosses follow the RAID BOSSES section)
- Phase 1 controlled (sealed armor, one power). Phase 2 hurt and WORSE (armor cracks on molten veins, a cut neck grows
  two heads, more eyes open, the face rages). Phase 3 the true form (a skull under the split helm, a jaw unhinged, a
  crown shattering into orbiting shards, bony legs where the robe burned away; Legends only: waterspouts rising from a
  whirlpool, a bolt striking the crowned head).
- **The face changes every phase** (the owner's idea). Lich: calm eyes, then a V brow ridge narrowing them, then
  blazing wide eyes over a dropped jaw. Titan: sealed visor, then the grille torn off a snarling molten mouth, then a
  split helm on a molten skull.
- Damage and menace only ESCALATE for Legends bosses (never fewer teeth or cracks in a later phase); raid bosses
  escalate POWER (an ascended, serene P3 like the kitsune's is right). Nothing only "added": something breaks, grows,
  opens or turns on.
- A new element READS at 120 px: big, bright, framed. Pick the two or three changes that tell the story and make them
  big.
- Effects are ATTACHED to their source and move with it (flames rooted in the eyes they pour from, drips from the
  gash, sparks from the core), never floating loose.

**Motion with character**: every head, limb, flame on its own rhythm; idle is slow and small, big motion belongs to
the entrance; teeth hold still unless the whole jaw moves. Own SVG entrance beats and own card entrance (see Motion).

**No hard edges from the frame**: bands spanning the width (cloud layer, floor) end in organic shapes inside the
headroom, or they show as a rectangle when the boss scales in. Nothing cut off: measure every animated part's outline
over the idle loop (widest moment) and keep it inside x and y -22 to 142.

**Parts join organically**: no seam where a beard meets the face, no loose decorations on a forehead; accessories read
as what they are.

## Raid boss voices (what the owner wants when a boss talks)

Voices live in `src/features/legends/raidVoices.js` (persona per boss + `RAID_VOICE_RULES`), lore in
`lg_raidLore_<motif>`. They drive the taunts a boss says when the learner misses.
- **Every boss is its own character**: its own register (deadpan, comic, petty, quiet, formal, loud...), sentence
  shape, nickname for the learner (or none), word for a mistake, signature habit. No shared templates, openers,
  nicknames or distinctive phrases across bosses ("all must be unique"). If two personas could swap names unnoticed,
  rewrite one.
- **Not cheesy.** No stock villain talk ("delicious", "how sweet", "foolish mortal", gloating about eating or owning the
  learner, a pet name in every line).
- **Easy to understand.** Short (1 to 2 sentences), complete plain sentences: no fragments ("Eighty. The open door.
  Wrong." made no sense), riddles or archaic wording.
- **Never technical.** The joke is about the mistake, told with one everyday image; the neutral feedback note does the
  correcting.
- **Any subject.** A line works for a CompTIA, pilot license or language miss alike.
- **Mock the mistake, never the person.** PG; the missed question may be mentioned, an upcoming one never.
- **Matches the art.** A redesign updates persona and lore (the hydra has six named heads, the seraph wears a porcelain
  hood, not a mask). Live taunts never repeat a boss's recent lines.

## Process and checks (before the owner sees anything)

Raid bosses: the RAID BOSSES process replaces this section.

1. Plan per boss (see the boss recipe).
2. Draw, render ALL phases side by side at 300 and 120 px on dark AND light, and look. Does each phase read as a
   different moment? Does the face change? Anything floating, flat or weird? Fix, render again.
3. `npx vitest run src/features/legends` and `node dev/legends-gallery/check-art.mjs` (0 failures, no new warnings).
4. **Triple check** (asked for on every boss, raid boss and banner):
   - **Check 1, the drawing:** each asset alone at 420, 190, 120 and 64 px, dark and light, at rest and at a few
     entrance moments. Face right for its mood? Anything floating, flat, cut off, invisible on one theme, or moving for
     no reason? The second pass (sharper heads, real chains, a readable wraith, lit wings) is where "good" became
     "great".
   - **Check 2, the set:** a contact sheet of the WHOLE set (all bosses, or all raid bosses with their phases). Does
     any look like another (silhouette, backdrop, face)? Any weaker than the raid bosses? Do several share a habit
     (the same rectangular frame, glow or pose)?
   - **Check 3, in the app:** the intro card with its entrance, the fight arena, the map icon, the asset viewer, plus
     the tests and `check-art.mjs` after the last fix. Fix what any check finds, then run all three again.

## The current set (40 motifs)

The one list, a line per motif (boss, idea, entrance, lair), is `dev/legends-gallery/catalog.js` (a test keeps it
equal to `MOTIFS` in `src/features/legends/map.js`). Read it before adding a motif and add the new entry there. Raid
bosses: 27 active in `RAID_ORDER` (`src/features/legends/raid.js`), one file each in `raids/`.

**Every entrance is completely different**: no two bosses share a MOVEMENT, not only a keyframe name. A new entrance
tells the boss's own story (a kitsune blinks left, right, then appears; a poltergeist billows up like a sheet; a rex
leans in head first and roars). Set a pivot with `origin` when it matters. A new motif gets an idea none of the forty
uses.

## Technical rules (enforced by `src/features/legends/art.test.js`)

- **Sizes**: boss `viewBox="0 0 120 120"` (square; shown 64 to 190 px). Banner `viewBox="0 0 400 140"`, shown on the
  map at 620 x 132 and cropped (`slice`): only about **y 28 to y 112** is visible, so the boss's presence, focal point
  and story props go in that band. (The gallery shows both the map crop and the whole drawing.)
- **Plain drawing only**: shapes, paths, groups. No `<script>`, `<style>`, `<image>`, `<use>`, `<a>`, `href`, event
  attributes, and **no `url(...)`**: no gradients, patterns, filters, masks or clip paths. Depth comes from LAYERS: a
  shape, a `#000` shape at 0.15 to 0.3 for the shadow side, a `#fff` or light shape at 0.15 to 0.4 for the lit side, a
  glow halo (the same shape bigger, bright, 0.3 to 0.45).
- **No `id` attributes**: a file is inlined many times on one page.
- **Realistic opt-in** (only `raids/ophanim.svg`, "make this guy hyperrealistic"): files in `REALISTIC_ART` (art.jsx)
  may use local gradients (`<defs>`, `id`s, `url(#id)`; no filters, the sanitizer strips them); art.jsx renames the ids
  per mounted copy and art.test.js checks every reference stays local. Never add a file unless the owner asks.
- **Photo ophanim (an experiment)**: eye, wings, wheels, cloud bed and holy light are real photographs. The SVG only
  marks the places (empty `lg-photo-*` groups carrying their own transform; painted parts they replace tagged
  `lg-photo-hide`), each inside the painted part's motion group so flaps, wheel spins, cloud drift and the gaze still
  play (each wheel split into back and front halves to pass behind and in front of the eye). The eye is masked to an
  almond with thin lid rims, framed by the wings (no bezel plate). How art.jsx fills it, the
  light layers and the revert: CLAUDE.md "Photo ophanim". Never put `<image>` or a URL in a file.
- **Colors** (a boss stays recognizable in every palette): paint every boss, banner and raid boss in its
  OWN ideal FIXED colors (palette `original`). A palette recolors exactly ONE part per boss: the least intrusive part
  still clearly noticed (fire, ice, a gem or orb, an aura, runes, a cape, crystals; never skin, face or body), using
  `var(--lg-tint, #orig)` (mid), `var(--lg-tint-hi, #orig)` (lit), `var(--lg-tint-lo, #orig)` (shade), in the boss
  AND the same part of its banner (raid bosses: every phase layer). Check every palette, dull sand and steel included.
  Outlines use `var(--lg-ink, #1d2230)`. The old `--lg-sky/far/near/deep/accent/light` fail the test.
- **Outline style**: ink strokes 1.5 to 2.2 on big shapes, 0.6 to 1.2 on details, `stroke-linejoin="round"`.

## Motion

Motion is SVG animation inside the file. The sanitizer keeps only `<animateTransform>` and `<animateMotion>`
(`<animate>` and `<set>` are dropped) and drops `calcMode`. **The app eases every animateTransform itself**
(`easeMotion.js`, run by `art.jsx` after sanitizing): the speed comes to rest at every turn (a bob's top and bottom, a
sway's ends, a hold) and carries through a keyframe where the motion goes on, so never hand-sample a sine into many
keyframes to fake easing, and never write `calcMode` in a file. Linear playback looks choppy (`__ebikiNoEase = true` in
the console shows it). No fade: hide by scaling to 0.02, or move far off the canvas (`translate 0 -200`).

**The app plays the SMIL COMPOSITED** (`src/features/legends/motion/plan.js` + `web.js`, run by `art.jsx` on every
live drawing): each animation becomes a Web Animation on the same element (same values, keyTimes, eased keySplines,
begin, dur, freeze; a motion path sampled along its length) that the GPU compositor plays at the display's rate with no
main-thread work (SMIL on the main thread dropped frames on a busy page). So in a file: only `translate`, `scale`,
`rotate`, `skewX`, `skewY` with plain `values`, `keyTimes`, seconds and `repeatCount="indefinite"` (anything else stays
SMIL and brings the stutter back: check-smooth fails it). Never rely on page CSS overriding an element's own idle
animation (an element the page's CSS reaches, `lg-<motif>-*`, keeps its transform for that CSS and its idle moves on a
wrapper inside it). `node dev/legends-gallery/check-smooth.mjs <motif>` (also run by check-art) proves every part
composited and the look identical to the SMIL; `__ebikiNoComposite = true` in the console plays the old SMIL.

- **`keyTimes` must have exactly as many entries as `values`, start at 0 and END AT 1**, or the browser silently drops
  the animation. Tested.
- `class="lg-in"`: the ENTRANCE, played once on the intro card. `fill="freeze"`, start at `0s` so the hidden first
  frame shows at once, finish on the resting pose. Typical beats: eyes open (scale Y 0.05 to 1.3 to 1), jaw opens
  (scale Y 0.2 to 1.25 to 1), limbs, wings or tail swing in (rotate from far out, overshoot, settle), horns grow, fire
  bursts. Main beats around 55 to 70% of a 1.4 to 1.6 s run, so they land after the card's own motion.
- `class="lg-loop"`: IDLE life, `repeatCount="indefinite"`: breathing, blinking, swaying, flames, drips, sparks,
  falling snow, drifting fog, sweeping lights. Bosses AND banners have it; banners have no `lg-in`.
- **The whole figure never moves in idle** (no float, bob, sway or breath of the whole drawing, on any boss: the owner,
  2026-10-13, in capitals, "THE SLOW STUTTERING BOBBING/WEIRD BREATHING ... ITS LOW FRAMERATE AND CHOPPY"). A whole
  figure drifting 2 to 5 px over 2 to 3 s moves under 0.03 px a frame: its outlines step one pixel about every half
  second, which reads as a low frame rate however smooth the playback (measured on the presented frames). Idle life
  goes in the PARTS: hair, cloth, hands, fire, eyes, a blink; a machine gets a mechanical idle (hands tick, a gear
  turns, a lens glints). A BIG part (30% or more of the figure) moves clearly, 3+ screen px at panel size (the
  kitsune's hair sways 4 to 7), or not at all, and never breathes or bobs (scale, translate) slower than 12 px/s at
  its peak (the Berserker's chest at 4.5 px/s read as the same stutter). `check-idle-breath.mjs` (run by check-art)
  FAILS any whole-figure idle (drift), a big part under 3 px (creep) or under 12 px/s (breathe), and any idle loop
  whose speed jumps in one frame as the app plays it (judder).
- **The file's own attributes are the resting pose.** The app strips animation where motion is not wanted; what remains
  must be the finished boss. Never rely on an animation to put a part in its place.
- **Scaling around a point**: `scale` scales around (0,0). Wrap:
  `<g transform="translate(cx cy)"><g><animateTransform .../><g transform="translate(-cx -cy)">...</g></g></g>`,
  or draw the part around (0,0) inside `translate(cx cy)`. `rotate` takes its center in the values: `"20 60 64"`.
- **Pivots**: scale, rotate and skew pivot on local (0,0); a part drawn elsewhere needs
  `style="transform-box:fill-box;transform-origin:center"` (the sanitizer keeps it) or it slides. Flames pivot
  `center bottom`, drips `center top`, flags, capes, sails and hanging banners at the top or pole side, plants at the
  base. Check with measured centre drift, not a pivot-distance threshold.
- **One animation per target.** An entrance and a loop on the same element fight; nest a `<g>` for the loop. Two
  NON-additive animateTransforms on one element override each other: the loop gets `additive="sum"`. A part copying
  another's idle loop copies its entrance too.
- **Loops return to their start**: a looping translate ending elsewhere snaps back, so particles get a sibling additive
  scale `0;1;1;0` and drifters go there and back. "Hide" by an off-canvas jump is instant (step keyTimes), never a
  slide.
- **An entrance ENDS at the file's own pose** (the arena strips `lg-in`): wrap a part ending elsewhere in
  `<g transform="<end pose>">` with its values shifted.
- Reduced motion and focus mode never force `opacity` on SVG (shadows turned solid).
- **The card motion** (the whole boss moving in) is CSS in `BossArena.jsx`: `ENTRANCES[motif]` names a keyframe in its
  `CSS` block (optional pivot `origin`). It starts at `ENTRANCE.slam` and lands at `ENTRANCE.impact`, where the quake
  and shockwave hit. Every motif and raid boss gets its own keyframe (tested).

Where each mode plays (`art.jsx`, `animated` prop): boss intro card = `'intro'` (entrance + loops); fight arena =
`'idle'` (loops; still once knocked out); map boss icons and a won raid's result = still; a lost raid's result and
area banners on the map = `'idle'`. Reduced motion or a locked area = still.

## How to make and check a new asset

1. Pick the idea (make it different from the catalog), sketch the layers back to front: backdrop, back limbs, body,
   front armor and details, face, mouth, front limbs, particles.
2. Write the SVG by hand (the Write tool; never a shell heredoc, which mangles backslashes).
3. Add the motif to `MOTIFS` in `src/features/legends/map.js` and the catalog, and its entrance to `ENTRANCES` in
   `BossArena.jsx` (with a new `@keyframes` in the `CSS` block).
4. Render in Playwright's bundled Chromium at a few moments (e.g. 300 ms, 1100 ms, 3000 ms) on a light and a dark palette. Look for
   parts hidden behind others, anything invisible in dark mode, empty areas in a banner, anything off-mood. Fix, look
   again.
5. Run the checks in "Process and checks", then check the intro card in the app. Bump the version.

## Review gallery (where the owner looks at the set)

All Legends art is reviewed in ONE place: `npm run dev`, then `http://localhost:3000/dev/legends-gallery/` (agents:
`npm run dev:agent`, port 3001; `dev/legends-gallery/`, not part of the build). Every motif shows its real intro entrance (Replay), the idle boss, the
map icon, the locked icon, the banner at its true map size and the whole drawing, in light or dark and any palette.
Each card has Good / Change / Bad plus a note (kept in that browser); "Copy my feedback" copies the notes to paste
back. When the owner pastes feedback, fix exactly what it names, then re-check in the gallery.
