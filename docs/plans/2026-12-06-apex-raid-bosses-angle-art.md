# Apex raid bosses: the owner's art vision (design angle)

One of several independent angles for the 24 apex raid bosses (one per tree in `FAMILY_TREES`,
`src/features/legends/families.js`), each standing above its whole tree and fusing its members. This angle covers
only what the art must be for the owner to say yes. Sources read: CLAUDE.md (the three starred raid art sections),
`docs/legends-art-guide.md` (RAID BOSSES, The boss recipe), `docs/raid-art-lessons.md`, `raids/kitsune.svg`, the tree
names and reasons (`lg_famTree_*` / `lg_famWhy_*`) and the raid lore (`lg_raidLore_*`) in `src/i18n/locales/en.js`.

Related: [[legends-art-guide]], [[raid-art-lessons]], [[raid-bosses-plan]].

## 1. What "perfectly encapsulates the tree" means visually

1. **One new creature whose BODY is the tree's shared idea, never its members stapled together.** Why: the guide asks
   for "one big centered figure" and "a bold concept nameable at a glance"; a collage of five members is neither.
2. **Name it in three words before drawing** ("the stage that eats", "a sphinx of hours"). Why: "i don't understand
   what the boss is trying to be" was a rejection; if the concept needs the family tree to explain it, it fails.
3. **Write the tree's essence as one noun phrase first** (Theater = performance and the mask; Sands of Time = stopped
   time; Foxfire = the shrine and its spirit) and build the apex from that, not from the member list. Why: the apex
   must stand for what the tree is ABOUT, so a player who never saw the Legends bosses still gets it.
4. **Each member contributes at most ONE signature, redrawn in the apex's own material and attached to its body**
   (the octopus becomes the tentacle fringe, the spore sage becomes gill texture, the showman's glove becomes its
   hand). Why: "every element nameable in one word" and "effects attached to their source"; a member's whole face or
   figure pasted beside the apex is a second character and a clutter fail.
5. **A member may appear WHOLE only as a reveal, and only inside or out of the apex's body** (the shadow stands up and
   it is the minotaur; the cracked statue pours out the empress's tails). Never as a minion standing beside it, never
   two members side by side, never a row of heads. Why: the Cerberus "same heads in a row" and minion "mass" lessons;
   the Showman "never a second copy of him as a trick".
6. **Borrowed signatures are recognizable at panel size but transformed** (scale, material, role). Why: "recognizable
   DNA but clearly their own design" (guide rule 8 for raid variants of loved bosses).
7. **The kitsune bar holds unchanged**: one bust or big creature, face centered and dominant, same framing every
   phase, aura only its own, around 800 paths, detail intentional and ON the figure. Why: the checkmarks apply to
   every raid boss; an apex earns no exception for having more source material.

## 2. How an apex differs from its tree's existing raid boss

1. **A NEW CHARACTER, never an evolved form of the tree's raid boss.** Why: "same boss with more fire, crown or size"
   is the owner's named failure; an "Empress II" or "Ascended Chronos" is that failure by definition. The tree's raid
   boss is a member like the others.
2. **Write the relationship in one sentence, and vary it across the 24**: the SOURCE they all came from (the shrine
   statue the fox spirits were born in), the THING they served or feared (what the performers perform for), the
   PLACE come alive (the stage itself), the DEVOURER that took them in, the RULE made flesh (time that stopped). Why:
   if all 24 are "the fusion of A and B", the set becomes one trick repeated 24 times.
3. **Different species, build or material from the tree's raid boss** (a stone animal above a fox woman; a sphinx
   above a brass man; a velvet wraith above a puppeteer). Why: the silhouette and "unique in the set" checks; a
   viewer must never mistake the apex for its tree's boss in a thumbnail.
4. **Different lead hue from the tree's raid boss in every phase, keeping one shared family accent** (the theater's
   gold trim, the foxfire violet). Why: palette is the second thing a player reads; the accent says "family", the lead
   hue says "someone else".
5. **Bigger threat than the tree's raid boss**, judged side by side on the owner-view panel. Why: it stands ABOVE the
   tree; an apex that looks weaker than the boss it outranks breaks the fiction and fails THREAT.
6. **Proposed measure**: the apex P1 against its tree's raid boss P1 (silhouette tool, body-only) no more alike than
   the kitsune's own P1-P3 pair. Why: one number that stops "the same pose under a new head".
7. **Personality differs from the tree's raid boss** (a bored sphinx above a dutiful clockwork colossus; a silent stone
   guardian above a sly empress). Why: voices must never swap names unnoticed; the face and the voice are one design.

## 3. Three phases, each a WTF that draws on the family

1. **Write each phase's moment in one sentence with its own verb and mood before drawing** (the BIGGEST rule). Why:
   "NOTHING HAPPENS. ITS BORING"; it goes first in every brief and every PASS/FAIL list.
2. **P1 is the apex in its own identity, its family hidden in plain sight**: something happens (it peeks, blinks,
   moves its own shadow), power held but visible. Why: the reveal in P2 only lands if P1 is a complete character, not
   a teaser.
3. **P2 is a reveal a player did not see coming, ideally of a member transformed**: the shell cracks and the
   member's signature pours out, the shadow stands up and it is a member, the chest opens and the member's lair is
   inside. Why: the owner's model is the Showman's masks rotating off and "the mask splits and there is no face
   inside"; using a member makes the tree pay off.
4. **P3 is the true form: ONE new shape, the clearest and most impactful**, never "every member at once". Why: "P3 the
   most impactful AND the clearest"; a P3 fusion drawn as all members visible is the 2026-10-09 failure ("the most
   happening on screen", 2,000+ paths). The fusion shows as one silhouette that only this tree could make.
5. **Vary the WTF type across the 24, no type more than 3 times**: inside-out, hollow shell, the shadow is alive,
   the lair is its body, a face with nothing behind it, time or gravity breaking, scale reveal (the small thing was a
   fingertip), it is wearing something, it is many small things, it was never alive. Why: a set of 24 "P2 cracks open"
   bosses becomes boring as a set, the same way one boss with three same phases is boring.
6. **P1 and P3 differ at least as much as any pair, in GREYSCALE.** Why: checkmark 1; colour alone fails.
7. **Same anchor in all three** (face construction, head shape, proportions, build, face view, one signature prop).
   Why: the Rat King P3 "different character" failures; a reveal changes what the face DOES, not whose face it is.
8. **Each phase gets its own idle in the parts, never a whole-figure bob.** Why: "THE SLOW STUTTERING BOBBING ... LOW
   FRAMERATE"; `check-idle-breath.mjs` fails drift, creep and slow breathing.

## 4. Keeping 51 raid bosses distinct

1. **A distinctness ledger before any drawing**: for all 27 current raid bosses and the 24 apexes, one row each with
   silhouette class (bust, crouched beast, rearing, winged, rising from something, wheel, coiled), face type (eye
   count and kind, mouth kind), lead hue per phase, signature prop, card entrance MOVEMENT and idle signature. A new
   row may not repeat another's silhouette class AND lead hue AND face type. Why: "every boss and banner truly unique
   (silhouette, palette, face, entrance)", and 51 is too many to judge by memory.
2. **Watch the crowded slots**: crimson (showman, vampire, seraph), gold divine P3 (kitsune, ophanim, chronos),
   cyclopean eye (void, seraph, ophanim, moonmaw), hellfire horns (showman, berserker, inferno), crowned humanoid
   busts (many). An apex choosing one of these needs a strong reason. Why: the easy villain choices are already taken.
3. **Not every apex is a humanoid bust.** Plan a spread: some full creatures (a reclining sphinx, a stone fox), some
   constructs, some places come alive, some still busts. Why: guide "variety never comes from zooming out", but the
   same bust 51 times is its own sameness; framing stays BIG whatever the body.
4. **Contact sheet of all 51 at 120 px and greyscale, P1 to P3, after each batch.** Why: guide check 2 ("Does any look
   like another?"), now for a set twice as big.
5. **Silhouette tool across the set, not only within the boss**: each new P1 against every other raid boss P1. Why:
   two bosses can each pass their own phase check and still be twins.
6. **Every entrance a new MOVEMENT** (the `ENTRANCES` test already checks names, not movements: write the movement
   in one sentence and compare by hand). Why: "no two bosses share a MOVEMENT, not only a keyframe name".

## 5. What the owner would reject (say no before drawing)

- A collage: members' heads or figures arranged around a centre, a totem of member faces, a group portrait.
- The tree's raid boss again with more tails, a bigger crown, a halo, fire or a new colour.
- A phase that only adds (fire, aura, size, crown, eyes) or a P2 that is P1 angry.
- P3 as "everything at once": the busiest phase instead of the clearest.
- Scenery behind the boss that changes per phase, or a lair that competes with the figure.
- A small full figure in a big frame; soft, cute, pastel or friendly faces on a foe; fat for bulk.
- Power floating around a body instead of coming out of it; a sword in its hands.
- Too many eyes ("void has too many eyes"), ring maws, small round mouths, eyelash brows, unibrows.
- Horror shorthand on a noble apex; explicit content; the Glutton or anything like it.
- Whole-figure idle drift, bobbing or slow breathing; any part that steps or judders.
- Anything not nameable in one word; a member signature the owner cannot point to.
- A batch where the bosses resemble each other (same trick, same pose, same reveal).

## 6. Process consequences of this angle

1. **Batches of 3 to 4 are drawn ONE boss at a time and shown together**, each fully through the RAID BOSSES process
   before the next starts. Why: CLAUDE.md "ONE boss at a time"; parallel art waves produced a day of rejections.
2. **There is no "chosen version" for a new boss, so the comparison is the tree**: the apex beside its tree's raid boss
   and Legends bosses on one sheet must win on character, menace, detail and beauty, and beside the kitsune be her
   equal. Why: checkmark 4 needs a base; the tree is the natural one.
3. **A concept sheet first, per batch**: the three-word name, the relationship sentence, the WTF type and three phase
   sentences for each boss, judged against sections 1 to 5 before any SVG. Why: concept failures are the cheapest to
   catch and the owner rejects concepts at a glance.
4. **Every artist and reviewer brief opens with the BIGGEST rule and carries the 8 checkmarks plus sections 1 to 5
   here.** Why: CLAUDE.md requires the checkmarks in every brief.
5. **Lore and voice are part of each design** (`lg_raidLore_<motif>`, `RAID_VOICES`), and the lore states the
   relationship to the tree. Why: guide rule 16 and the family feature's "why" text.

## 7. Concept sketches (examples of the bar, not final designs)

### The Theater (puppeteer, showman, stage, carnival): "The Final Curtain"
- **Concept**: the theater's own curtain come alive, the thing every act is performed FOR. Relationship: the place
  come alive; it has watched every show and now wants one.
- **Anchor**: a towering wraith whose body is heavy plum velvet curtain folds, gold tassel cords and a gilded
  proscenium arch for shoulders and crown, one huge amber eye, two white-gloved hands (the Impresario's glove).
  Personality: amused, patient, grand.
- **P1, peeks** (sly, playful): it holds its own curtain shut with one glove and peers at you through the gap with
  its single eye, a strip of grin showing below; idle: the curtain hem sways, the eye narrows and widens, a tassel
  swings.
- **P2, swallows** (manic, hungry): it throws the curtain wide and there is no body behind it: the torso IS a stage
  whose footlights are teeth and whose red carpet rolls out toward you like a tongue, a jack-in-the-box spring
  (carnival) bouncing a cracked comedy mask up out of the stage floor where a heart would be. **WTF**: its chest is a
  stage and the stage is a mouth.
- **P3, takes its bow** (grand, serene, terrible): it bows deep toward the player, the curtain spread into a wide
  fan of velvet like a cape, its face lifting off on puppet strings (the Marionettist's) to show nothing under it but
  one blinding spotlight. **WTF**: the face was a mask on strings and the thing beneath is the light that made every
  performer perform.
- **Palette**: P1 plum velvet, antique gold, warm amber eye; P2 plum, black stage, footlight yellow, carpet red as the
  accent; P3 plum and gold with a white spotlight core. Kept off the Showman's crimson lead and the Puppeteer's look.

### The Deep Dream (void, dreamer, ocean, dream, fungal): "The Sleepwalker"
- **Concept**: the dream itself, walking. Relationship: the DEVOURER; everything that sleeps in the drowned city is
  dreaming it, and it has started to walk.
- **Anchor**: a vast drifting jellyfish bell for a head with a calm, eyes-closed human face pressed into its surface,
  gill-like mushroom pleats under the bell (the spore sage), a fringe of long tentacles ending in gentleman's gloves
  (the octopus), thin silver threads trailing from them (the nightmare weaver). Personality: dreamy, gentle, unstoppable.
- **P1, sleepwalks** (eerie calm): eyes shut, it drifts toward you with two gloved tentacles reaching forward like a
  sleepwalker's arms, feeling the air; idle: the gill pleats pulse in light, the fringe trails, the lips murmur.
- **P2, wakes and drains** (horror, pulling): its eyes snap open and they are two small black holes (the Void) pulling
  its own threads and tentacles spiralling into them. **WTF**: its eyes are drains swallowing its own body.
- **P3, turns inside out** (serene, vast): the bell flips like an umbrella in a gale, the gills fan open into a
  radiant cap behind its head, and where its face was there is a calm lit doorway onto stars. **WTF**: the creature is
  a door, and it has opened.
- **Palette**: P1 deep teal with mint bioluminescence; P2 indigo and black with acid lime spore light; P3 pearl and
  violet with a star white core. Kept off the Void's pink and the Dreamer's look.

### Foxfire (kitsune, sakura): "The Shrine Fox"
- **Concept**: the stone guardian fox of the shrine where every fox spirit was born. Relationship: the SOURCE; the
  Empress was only one of the spirits it kept.
- **Anchor**: a full, seated guardian fox statue seen from slightly below, weathered grey stone, a vermilion shrine
  rope with paper streamers across its chest, moss in the cracks, a carved stern face with a short muzzle and one
  sacred jewel held in its jaws. A whole animal, never a woman: the opposite of the Empress. Personality: silent, stern,
  ancient.
- **P1, wakes** (stern, still): moss falls as the statue turns its stone head toward you and one eye opens gold; idle:
  petals drift, the streamers flutter, the eye slowly blinks.
- **P2, cracks and spills** (fury): the stone splits along its seams and the statue is hollow: violet foxfire tails
  (the Empress's) burst out through every crack and lash, the jaws open and the jewel blazes. **WTF**: the guardian
  was a shell, and the tails were inside it all along.
- **P3, scatters into petals** (divine, quiet): the stone falls away and the fox stands as a giant shape of sakura
  petals held together by wind, only the carved stone face kept, calm, eyes of light. **WTF**: there was never a body,
  only the shrine's spring wearing a fox's face.
- **Palette**: P1 stone grey, vermilion, moss green, a gold eye; P2 stone with violet foxfire; P3 pale petal pink on
  night blue with vermilion. Kept off the Empress's gold divine P3.

### The Sands of Time (chronos, clockwork, desert): "The Noon Sphinx"
- **Concept**: a sphinx whose back is a sundial: time as a law, not a machine. Relationship: the RULE made flesh; the
  Colossus keeps the hours, the Sphinx decides them.
- **Anchor**: a colossal sandstone sphinx, lion body, short bull horns curling from a lapis and gold headdress (the
  minotaur), a stern bored human face, a brass gnomon blade rising from its spine that casts a long shadow across the
  floor. Personality: bored, superior, unhurried.
- **P1, moves its shadow** (bored superiority): it reclines, paws crossed, and lazily drags one claw so its shadow
  swings across the floor like a clock hand; idle: the tail tip flicks, sand trickles off the shoulders, the eyes
  half-close.
- **P2, its shadow stands up** (menace): it rises and its shadow peels off the floor behind it as a black bull-headed
  minotaur of gears and darkness, gripping the gnomon. **WTF**: its shadow was the minotaur, and the shadow moves
  before it does.
- **P3, stops the sun** (absolute, serene): it sits upright with the sun fixed on the tip of its gnomon, so it casts no
  shadow at all; every surface white gold, eyes closed, sand hanging frozen mid-fall all around it. **WTF**: noon has
  no shadow, and time has stopped.
- **Palette**: P1 sandstone ochre, lapis blue, brass; P2 the same with a black shadow and ember eyes; P3 white gold and
  pale sand with lapis as the accent. Kept off the Colossus's brass-and-glass lead.

## 8. Open for the coordinator
- Proposed thresholds (apex vs its tree's raid boss silhouette, no WTF type more than 3 times, the ledger rule) are
  this angle's suggestion, not the owner's words; confirm or drop.
- Not checked: whether any sketch above collides with a Legends boss in `dev/legends-gallery/catalog.js` beyond the
  ones named; the ledger in section 4 should settle it.
