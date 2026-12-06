# Apex raid bosses: the ledger and 24 concepts (2026-12-06)

Step 1 of the process in [[2026-12-06-apex-raid-bosses]]: the distinctness ledger and one concept sheet per apex, judged
before any SVG is drawn. Built from the three angle files, CLAUDE.md's three starred raid art sections,
[[legends-art-guide]] (RAID BOSSES, The boss recipe, Raid boss voices), [[raid-art-lessons]], [[raid-bosses-plan]] ("The
owner's vision for the FIGHT"), `src/features/legends/families.js`, the `lg_famTree_` / `lg_famWhy_` / `lg_raidLore_`
strings, the 27 ability module headers, `src/features/legends/powers.js`, and the art itself: every current raid boss
rendered on the real asset view "Phase drawings" panel (`phasepanel.mjs`, port 3001) and the 40 Legends bosses rendered
in Playwright's bundled Chromium, all looked at.

**Revised after the independent review** [[2026-12-06-apex-concepts-review]]: every concept now carries that review's
fix or a stronger one meeting the same objection (each concept ends with a "Review fix" line saying which). The
self-judgement in section 4 is redone with THREAT and CLARITY columns and is no longer all PASS.

These are concepts, not final designs. Each one still goes through the full RAID BOSSES process (artist, three rounds
of checkmarks, independent review, the coordinator's own panel) before the owner sees it.

**⭐⭐⭐ THE BIGGEST RULE, first in every brief that uses this sheet: EVERY PHASE IS INTERESTING.** Something HAPPENS in
every phase, P1 included (no basking, lurking, idling, standing watch or lying dead), and P2 and P3 each make the
player think "WTF IS THAT THING". A phase that only adds fire, colour, horns, a crown, a halo or size fails however
clean it is. P3 is the clearest phase: one big figure, the face kept, nothing card-wide, faint, faceless or
see-through.

## 0. Draw order and status

**Being drawn now: the Death's-Head Moth (`deathmoth`).** Every other concept waits its turn; one boss at a time.

The first four set the bar (creature, object, beast, the tree beside the gold standard); the rest follow the review's
ranking. This order overrides the plan's `RAID_ORDER` drawing order only; the game order is unchanged.

| Draw | Apex | Motif | Status |
|---|---|---|---|
| 1 | The Death's-Head Moth | `deathmoth` | **being drawn** |
| 2 | The Final Curtain | `finalcurtain` | waiting |
| 3 | The Arena Mammoth | `behemoth` | waiting |
| 4 | The Shrine Fox | `shrinefox` | waiting |
| 5 | The Moon-Swallower | `moonswallower` | waiting |
| 6 | The Briar Wolf | `briarwolf` | waiting |
| 7 | The Last Train | `ghosttrain` | waiting |
| 8 | The Cinder Phoenix | `phoenix` | waiting |
| 9 | The Sleepwalker | `sleepwalker` | waiting |
| 10 | The Wicker Hart | `wickerhart` | waiting |
| 11 | The Noon Sphinx | `sphinx` | waiting |
| 12 | The Weeping Chandelier | `chandelier` | waiting |
| 13 | The Sewer Gator | `sewergator` | waiting |
| 14 | The Swarm Keeper | `swarmkeeper` | waiting |
| 15 | The Silver Mime | `silvermime` | waiting |
| 16 | The Crow Shogun | `crowshogun` | waiting |
| 17 | The Gingerbread Cottage | `gingerhouse` | waiting |
| 18 | The Storm Whale | `stormwhale` | waiting |
| 19 | The Girder Mantis | `mantis` | waiting |
| 20 | The Window Saint | `vitrail` | waiting |
| 21 | The Hermit Wreck | `wreckcrab` | waiting |
| 22 | The Mosaic Serpent | `quetzal` | waiting |
| 23 | The Geode Pangolin | `geode` | waiting |
| 24 | The Walking Gate | `gatewalker` | waiting |

The Moon-Swallower's motif id is the neutral `moonswallower` (the first draft's id named a figure from a living
religion); every text a player sees calls it "The Moon-Swallower".

## 1. The ledger: the 27 current raid bosses

Read from the live files on the owner-view panel (dark theme). "Outline" is the silhouette class at panel size; "idle"
names the parts that move (from the art's `lg-<motif>-*` wrappers and what plays on the panel).

| # | Boss | Outline | Face | Main colour P1 / P2 / P3 | Signature prop | Entrance movement | Idle motion (parts) |
|---|---|---|---|---|---|---|---|
| 1 | chronos (Hourglass Colossus) | armoured humanoid bust in a ring | pocket-watch head, clock-hand brows, two teal eyes, no mouth | brass gold on navy / verdigris teal / white gold | the winding key | rewinds into place in stuttering steps | key and clock hands tick, ring turns |
| 2 | banshee (Drowned Organist) | humanoid bust over a keyboard, organ pipes behind | pale woman, veil, fanged scream | violet indigo / violet with acid green eyes / ice blue | organ and cracked bells | fades in on swelling waves of a scream | arms on the keys, bells sway, head tilt |
| 3 | seraph (Thousand-Eyed Judge) | hooded humanoid bust, halo, wings | porcelain hood, ONE red eye | white and crimson / crimson / gold | the Scales of Judgment | a point of light spins open and descends | eye flame, arms, wings |
| 4 | titan (Forge Titan) | wide armoured bust, chained | visor slit, then a chest eye, then a skull | iron grey and orange / iron with molten chest eye / iron with burning skull | chains bolted to the floor | rises in three hydraulic jerks | gear halo turns, heat glow |
| 5 | vampire (Crimson Matriarch) | humanoid bust on a throne, cape | pale queen, red eyes, fangs | crimson and black / crimson, wings / red bat demon | chalice, thorn crown | a cloud of bats pulls together | jaw, cape, head |
| 6 | gorgon (Stone Gorgon) | humanoid bust in serpent coils, ruins | snake hair, jade gaze beams, fangs | jade green and gold / jade, face torn open / jade, eye in the mouth | the gaze beams | slithers in on an S curve, rears | snakes sway, gaze |
| 7 | chimera | three-headed beast bust in a colosseum | lion centre head roaring, goat and serpent heads | tan and orange / red / bone and fire | arena, skulls on the paws | three roars, each a bigger lunge | jaw, heads |
| 8 | ratking (Sewer Kingpin) | rat bust on a coin heap | rat wedge, shades, gold grillz | grey with red and gold / casino green and black / gold and ermine red | coins and cane | tossed up like a coin, lands with a squash | head, coin spray |
| 9 | showman (Infernal Impresario) | humanoid bust, top hat | demon man, then crimson horned demon | navy coat / purple / crimson | Comedy and Tragedy masks | curtains part on a silhouette, a bow | masks float, fingertip fire |
| 10 | reaper (Soul Harvester) | hooded skeleton bust over a wheat field | hood, then skull with ice eyes | navy and bone / bone and ice blue / bone and ice blue | vertebra scythe, soul lantern | swoops from the corner on a scythe arc | lantern swing, jaw |
| 11 | leviathan (Waking Isle) | wide low island-creature, face on | two slit eyes, jaw of teeth, then a spiral throat | sea teal / teal with red eyes / crimson spiral | the town on its back | breaches from the deep, lurches | fins, tentacles |
| 12 | lich (Lich Sovereign) | skeleton king bust on a throne | skull, green eyes, crown | purple and green fire / same, brighter / green hood blaze | book and phylactery gem | drifts up swaying, then snaps up | flames, hood, gem |
| 13 | horseman (Headless Horseman) | full rider on a horse in profile | none (headless), pumpkin lantern | purple coat on a blue horse / same rearing / green skeletal horse | the pumpkin lantern | a speck grows in four galloping strides | legs, cloak, collar flame |
| 14 | cerberus (Hound of the Last Gate) | three-headed hound crouched | three hound heads, fire, iron brow | black and ember / black, fire / black with chest gate | chains, the gate | paces behind the gate, rams through | heads, tail |
| 15 | tempest (Storm King Zeus) | muscular humanoid bust plus a dragon | bearded man, gold laurel | navy and tan / blue dragon / blue dragon ridden | the thunderbolt | a lightning strike, then billows | arm and fist, the beast |
| 16 | dreamer (the Sleeper) | squid-faced bust with claws | tentacle beard, closed then many eyes | green / green with eyes / green and violet brain | bubbles of nightmares | one eye opens, then a jelly unfold | head halves, tentacles |
| 17 | berserker (Last Warlord) | armoured warlord bust in a camp | helm, then bull skull, then four arms | black and red / red giant / bone and fire | axe and broken chain | charges in from the side, skids, stomps | arms, jaw, axe |
| 18 | inferno (Cinder Monarch) | dragon on a throne of melted swords | dragon head, burning eyes | black and orange / black, molten / orange firestorm, black bone | the sword throne | bursts out of a flare far too big | flame skull, jaw, kindling |
| 19 | swarmqueen (Hive Empress) | wasp queen in a comb arch | red compound eyes, mandibles | amber and black / amber, fire / comb face | the egg sac, scythe arms | the comb shivers, she pushes up | scythes, maw, stinger |
| 20 | moonmaw (Lunar Strix) | owl with spread wings | moon disc, two amber eyes, beak | navy and silver / blood red / eclipse black and gold | moon rock spire | swings a full orbit in eclipse, waxes | wings, tufts, beak, talons |
| 21 | hydra (Tide Hydra) | many-necked serpent in the sea | six heads, king crowned | slate blue / maroon storm / violet | the king's crown | crushed at the waterline, necks whip up | heads sway |
| 22 | kaleido (Mirror Knight) | armoured knight bust | helm with a face, chest prism | navy and gold / crimson and pink crystal / lavender white | the chest prism | a kaleidoscope clicking into focus | reflections lag, crest |
| 23 | puppeteer (Grand Marionettist) | skull-spider above a stage | grinning skull mask, then a red eye | red curtains and black / same / same, fire | the knight-jester puppet | dropped on strings, jerked upright | hands, mask |
| 24 | sugarqueen (Sugarplum Heiress) | woman bust | pink hair, wink | pink and red / red tantrum / pink with crystal wings | heart scepter, sugar jar | dropped onto a platter, bounces like jelly | arms, head, jar |
| 25 | kitsune (Nine-Tailed Empress) | fox woman bust, tails as aura | fox face, wink | white and pink, purple kimono / violet foxfire / gold corona | red fan, bell | drifts down like a petal | tails, fan, blink |
| 26 | ophanim (Wheel of Eyes) | wheels of rings and wings on clouds | one great photo eye | white and gold / white and blue / gold | the rings | tumbles like a gyroscope, locks upright | rings turn |
| 27 | void (Eye of the Void) | spiky black sphere with tendrils | ONE eye over a jagged maw | black and violet with pink / pink cracks / pink eye, black hole | the accretion ring | a slit in reality tears open | tendrils, spikes |

### Crowded slots (an apex choosing one of these needs a strong reason)
- **Humanoid bust**: 14 of 27 (chronos, banshee, seraph, titan, vampire, gorgon, showman, reaper, lich, tempest,
  berserker, kaleido, sugarqueen, kitsune).
- **Crimson lead**: vampire, seraph P2, showman P3, puppeteer, berserker P2.
- **Gold divine P3**: chronos, seraph, kitsune, ophanim, ratking.
- **One great eye**: void, seraph, ophanim, titan P2 (chest), gorgon P3 (mouth), puppeteer P3.
- **Skeleton or ribcage true form**: titan P3 skull, chimera P3, reaper, berserker P3, horseman P3, lich, cerberus P3
  (chest gate), void.
- **Hellfire horns**: showman, berserker, inferno, chimera.
- **Crowned**: ratking, lich, hydra, sugarqueen, inferno.
- **Throne behind the figure**: vampire, lich, inferno (a throne of melted swords).
- **Green glow**: lich, dreamer, horseman P3, gorgon.
- **Entrance verbs taken** (raid and Legends): rewind, scream fade, descend, power-up jerks, bat assemble, serpent rear,
  triple roar, coin toss, curtain part (left and right), scythe swoop, breach, levitate, gallop from a speck, pace and
  ram, lightning drop, eye-open unfold, side charge, flare burst, comb push, orbit, waterline whip, kaleidoscope focus,
  string drop, jelly drop, petal fall, gyroscope, reality tear; plus the 40 Legends entrances (ground burst, glitch,
  wave, sky slam, warp, spin, swoop, burrow, erupt, freeze, croak swell, march, phase in, side strike, black hole,
  ratchet, spring, charge, leap, spore burst, pendulum swing, blade slash, refract, pixelate, book flip, drain scurry,
  drawbridge tip-up, zigzag buzz, bloom, curtsy, pounce, mirror flip, sheet billow, side heave, drip melt, trickster
  blink, shaft lunge, side gallop, head-first roar, blaze descend).


## 2. The 24 concepts

Listed in the plan's order (tops as they come in `RAID_ORDER`); the draw order is in section 0. Surprise types are named
by letter; the key and tally are in section 3. Every apex is bigger than its tree's top on the panel, faces the
player, keeps one anchor in every phase, and never takes the tree top's own signature as its own (the few echoes kept on
purpose are named in section 4). Four-legged apexes are framed big (three-quarter or head-on, the head large and
forward), never a small full figure. Objects and places carry a face that wants to hurt you in every phase.

---

### 1. The Noon Sphinx · `sphinx`
- **Tree**: The Sands of Time (top chronos; members clockwork the Brass Minotaur, desert the Sand Emperor).
- **Relationship**: the RULE made flesh: the Colossus keeps the hours, the Sphinx decides them.
- **Concept**: a sundial sphinx.
- **Anchor**: a colossal crouched sphinx of glazed turquoise faience and sandstone, lion body, a stern bored human face
  in a striped headdress with short bull horns curling from it (the Minotaur's, carved in faience), a tail ending in a
  gold scorpion stinger (the Sand Emperor's), a brass gnomon blade rising from its spine; slit eyes with hourglass
  pupils. Personality: bored, superior, unhurried.
- **Framing**: crouched three-quarter, forelegs toward the player, the head big and forward; never a long reclining
  side view.
- **P1, drags its shadow** (bored superiority): it lazily hooks one claw into its own long shadow and drags it across the
  floor like a clock hand, eyes on you. Idle: tail tip flicks, sand trickles off the shoulders, the lids half close.
- **P2, its headdress bites** (menace): it rises onto its forelegs and the two striped lappets of its headdress lift off
  its shoulders and open: they were a scorpion's pincers all along, snapping either side of its face. **WTF (D)**: its
  headdress is a pair of claws.
- **P3, draws its spine** (absolute, cold): it rears and pulls the brass gnomon out of its own back like a sword, and the
  gnomon is its spine, brass vertebrae dripping sand, the noon sun blazing on the edge, the stern face calm above it.
  **WTF (EE)**: it pulls a weapon out of its own body.
- **Palette**: P1 turquoise faience, sandstone, lapis stripes, accent hourglass sand; P2 the same, the pincers' inner
  lapis and gold as the accent; P3 bleached sandstone and turquoise, the brass spine-blade and a white sun glint, no
  gold glow. Family accent: hourglass sand gold `#E8B04A` (small: pupils, stinger).
- **Silhouette**: P1 a crouched wedge with the long shadow trailing; P2 the wedge raised with two pincers opening wide
  at head height; P3 a tall rearing shape with a long blade held across it.
- **Not Chronos**: a beast, not an armoured bust; faience turquoise, not brass; no clock face, no dial, no hourglass
  body. The hourglass stays in its pupils only.
- **Ledger row**: crouched beast, three-quarter · human face, two slit eyes, a closed straight mouth · turquoise /
  turquoise and lapis pincers / white sandstone and brass · the gnomon spine-blade · entrance `lgShadowSweep`: a shadow
  sweeps around the card like a clock hand and the sphinx is crouched where it passed · idle in tail, sand and lids.
- **Ability idea `riddle`** (Riddle of the Ages): a raid question on an OLDER card is a riddle: a right answer deals
  +1 for each ladder tier above 2 (Use +1, Produce +2, Master +3). The tier chip already shows the card's tier; with the
  ladder off, a tag chip names the age band from the card's interval. Nothing hidden, no punishment, no counter.
  Nearest existing: none (no boss reads the card's age).
- **Lore**: Long before the Colossus wound its first hour, the Noon Sphinx lay across the desert and decided when the sun
  could move. It has grown bored of deciding, and it has started to decide who still gets to.
- **Review fix**: adopted the crouched three-quarter framing and the tier ability. The shadow minotaur P2 is dropped (the
  Briar Wolf keeps the set's one "shadow is alive" reveal). The review's sundial-face P3 is NOT adopted: a face that is
  a dial repeats the tree top's own pocket-watch head; the spine drawn as a blade meets the same objection (a real
  moment, the face kept) without it.

### 2. The Weeping Chandelier · `chandelier`
- **Tree**: The Haunting (top banshee; member manor the Poltergeist).
- **Relationship**: the PLACE come alive: the great hall chandelier that hung over every drowned concert.
- **Concept**: a chandelier that mourns.
- **Anchor**: a huge tarnished pewter chandelier on a chain from the top of the card: six curled candle arms ending in
  hooked iron drip pans like talons, a crown draped with the Organist's black lace veil, crystal drops, and in its
  central glass globe a pale face, heavy lids, a downturned mouth over small even teeth. The chain ends in the
  Poltergeist's iron shackle. Personality: mournful, patient, then frantic.
- **Menace**: the face is big in the globe (a third of the figure), the talon pans and teeth read at panel size; it is
  never a lamp with a small face.
- **P1, breathes on the glass** (mournful, watching): it swings toward you and the face presses forward to the inside of
  the globe, the glass fogging where it breathes, wax running down like tears. Idle: crystal drops swing and chime,
  flames flicker, the fog patch grows and fades.
- **P2, drops and stands** (frantic): the chain snaps, it plunges and catches itself on its six candle arms like a
  spider, the globe face snarling up at you, wax dripping from the arms like claws. **WTF (K)**: it was never a lamp;
  it was waiting to walk.
- **P3, bursts its globe** (grief turned monstrous): the globe shatters and the face inside swells out of it as a huge
  melting wax head, candle flames guttering in its eye sockets, the six candle arms closing round it like fingers.
  **WTF (X)**: the mourner was locked inside, and it is far bigger than its glass.
- **Palette**: P1 pewter and candle amber on midnight navy; P2 pewter, wax white, accent hot candle orange; P3 wax ivory
  head, pewter arms, guttering orange flames in the sockets. Family accent: the Organist's teal-violet in the veil.
- **Silhouette**: P1 hanging from the top (a downward chandelier); P2 low and wide on six arched arms (a spider); P3 one
  big round head held in a cage of six arms.
- **Not the Banshee**: an object, then a wax head; pewter and amber, not violet; no organ, no veil on a woman's face, no
  scream bust.
- **Ledger row**: hanging construct, then six-legged, then a caged head · one face in a glass globe, two eyes, teeth,
  then flame sockets · pewter / pewter and wax / wax ivory and flame · the chain and shackle · entrance `lgChainLower`:
  lowered from the top in jerks on its chain, spins once, candles light one by one · idle in drops, flames, fog.
- **Ability idea `oldtears`** (Old Tears): a raid question on a card you have lapsed before (a tag chip says
  "haunted") holds an old tear: a right answer on it deals +2. Rewards conquering cards you once forgot; nothing
  punished. Nearest existing: none reads lapses; the Sphinx reads the card's age, this one its history of forgetting.
- **Lore**: The chandelier of Blackwood Manor hung over every concert the Organist ever played and caught every tear that
  rose from the hall. On the night of the flood it kept them all, and now it weeps them back.
- **Review fix**: adopted the fogging-glass P1, the wax-head P3 (no cloud of tears) and Old Tears; the face made big
  and toothed so the object threatens.

### 3. The Window Saint · `vitrail`
- **Tree**: The Heavens (top ophanim; members seraph the Thousand-Eyed Judge, celestial the Fallen Seraph).
- **Relationship**: the THING they serve: the saint in the window every angel turns toward.
- **Concept**: a stained-glass saint.
- **Anchor**: a tall saint drawn as stained glass in a pointed arch window: cobalt robes, amber hands, a long face of
  pale glass with half-shut eyes and a thin unkind smile, black lead lines tracing every shape, a rose window behind its
  head (the Fallen Seraph's cracked halo, now leaded glass). Personality: serene, condescending.
- **Menace**: the condescending face and, from P2, the talons; the arch is its frame, never the subject.
- **P1, blesses** (serene, cruel): it raises a glass hand in blessing and the coloured shafts it pours down scorch the
  floor where they land. Idle: the light shafts drift, the rose window turns a notch, glints run along the lead.
- **P2, its lead grows claws** (cold, uncanny): the lead lines peel off the glass and curl round its body as black iron
  talons from every finger and barbed lead whips from its sleeves: the outlines of the drawing were its claws. The face
  stays front-on. **WTF (Z)**: its outlines are its claws.
- **P3, shatters and holds** (terrible, radiant): it shatters outward and every shard hangs in the air exactly where it
  was, a saint of coloured glass knives a hand apart (about 30 to 40 big shards), its calm face whole in the middle and
  white light blazing through the gaps. No wings, no gold. **WTF (Y)**: it exploded and stayed standing.
- **Palette**: P1 cobalt glass, amber, ruby panes, lead black; P2 the same with black iron talons as the accent; P3
  cobalt, ruby and amber shards on white light. Family accent: a thin halo gold in the rose window only.
- **Silhouette**: P1 a tall pointed arch; P2 the arch with a spiky outline of talons and whips; P3 a broad star of
  separated shards around a whole face.
- **Not the Ophanim or the Seraph**: a figure with a face, not wheels; glass and lead, not photo realism; no great eye,
  no wings, no gold divine P3.
- **Ledger row**: framed glass figure · a calm glass face, two half-shut eyes, a thin smile · cobalt / cobalt and iron /
  shards on white · the rose window · entrance `lgLeadDraw`: its lead lines draw themselves in, the panes fill pane by
  pane, then light pours through · idle in light shafts, rose window, glints.
- **Ability idea `lastlight`** (Last Light): when you are down to your last heart the saint's light falls through
  every gap onto you: every right raid answer deals +2 until you get a heart back or the fight ends. Shown on the
  hearts row. Nearest existing: none reads how few hearts you have; the Ophanim gives hearts back, this pays the
  faithful who hold on.
- **Lore**: The Window Saint was set in the highest window of heaven so the angels would always have light to judge by.
  Once it learned that the light was its own, it stopped staying in the window.
- **Review fix**: adopted the lead-talon P2 (front-on, no glass sliver) and the shattered-and-held P3. The review's
  Sanctuary Light ability is NOT adopted: it made a choice answer strike as clean after a miss, which rewards switching
  to choices (Anki then caps the grade at Good); Last Light gives a comeback without touching answer style.

### 4. The Girder Mantis · `mantis`
- **Tree**: The Forge (top titan; members junkyard the Scrap Titan, city the Neon Tyrant).
- **Relationship**: the SOURCE: the machine that built the Titan.
- **Concept**: a construction-crane mantis.
- **Anchor**: a towering praying mantis built of verdigris copper girders and lattice, hazard stripes on its forelimbs,
  crane hooks for claws, a crane cab for a head with two cold headlight eyes and welding mandibles, radio-mast antennae
  (the Neon Tyrant's), a car-hood shield on its thorax (the Scrap Titan's). Personality: patient, methodical,
  merciless.
- **P1, welds** (patient): it holds a half-built helm in its hook claws and welds the seam with its mandibles, sparks
  spraying. Idle: the welding sparks, antennae twitch, a forelimb flexes.
- **P2, swaps its head** (cold menace): it tears its own cab head off with a hook claw and bolts the finished helm on in
  its place, sparks pouring from the neck, the old cab still hanging from the hook with its headlights dying. The helm
  is its own design: riveted verdigris plate, hazard stripes, its headlight eyes in a narrow slit, mandibles below; never
  the Titan's iron helm. **WTF (L)**: its head was a part, and it just replaced it.
- **P3, extends its booms** (vast, triumphant): it rears to full height and its two forelimbs keep extending as crane
  booms that cross over the player like a guillotine, hooks swinging down, the helmed head big at the crossing. An X
  inside the art box. **WTF (O)**: its arms were far longer than they looked.
- **Palette**: P1 verdigris copper, hazard yellow, weld white; P2 the same with the dying cab's amber lights and a
  spark-orange neck as the accent; P3 verdigris booms against night, hazard lights. Family accent: molten forge orange.
- **Silhouette**: P1 a tall S of an insect with raised forelimbs; P2 the same with a square helm and a dangling cab; P3 a
  big X of booms with the head at the crossing.
- **Not the Titan**: an insect of lattice, not a plated humanoid; verdigris, not iron and orange; the helm it wears is
  its own, never the Titan's face.
- **Ledger row**: insect construct · cab head, two headlight eyes, mandibles, then a slit helm · verdigris / verdigris
  and spark orange / verdigris booms · the half-built helm, the hanging cab · entrance `lgCraneSwing`: swings in on a
  crane hook arc from the top corner, unfolds one joint at a time, plants · idle in sparks, antennae, forelimb.
- **Ability idea `loadlimit`** (Load Limit): its crane has three cables. Every CRIT you land (the third clean strike in
  a row) overloads one: the cable snaps and drops its load on it for +2. Three cables per attempt. Nothing lost on a
  miss. Nearest existing: none builds on crits; the Momentum power doubles a crit's own bonus, so `furycap.test.js` must
  hold the cap with both.
- **Lore**: Nobody built the Girder Mantis; it built the Forge Titan, the scrap heap and half the neon city, one weld at a
  time. Lately it has started building something for itself.
- **Review fix**: adopted the head-tearing P2 and the guillotine booms P3 (no card-wide scaffolding). The review's
  Blueprint ability is NOT adopted: girders kept across today's attempts and cashed at a number is the Horseman's road;
  Load Limit uses a lever no boss uses.

### 5. The Briar Wolf · `briarwolf`
- **Tree**: Blood Moon (top vampire; member moonlit Moonfang).
- **Relationship**: the DEVOURER: the hunger both of them answer to, grown out of the thorns at the Matriarch's gate.
- **Concept**: a wolf of thorns.
- **Anchor**: a huge wolf woven of black-green rose briar, thorns as fur, roses closed as buds along its spine, one pale
  silver eye and one blood-red eye (Moonfang's rage, the Matriarch's thirst), a crown of thorns twined round its brow.
  Personality: hungry, patient, elegant.
- **Framing**: three-quarter and low toward the player, the head and grin big and forward; never a small wolf in profile.
- **P1, prowls** (hungry, patient): it stalks low toward you under a blood moon, head lowered, a thorn-lined grin, one
  forepaw lifted mid-step. Idle: buds sway on the spine, the briar tail coils and uncoils, the ears flick.
- **P2, casts the wrong shadow** (menace): it rears and its moonlit shadow on the ground is a tall winged woman's shape,
  turning her head toward you before the wolf does. A flat black silhouette only, never a drawing of her. **WTF (C)**:
  its shadow is someone else. (The set's ONE "shadow is alive" reveal.)
- **P3, blooms into mouths** (savage, terrible): every rose along its body opens at once and each is a mouth baring
  thorn teeth; it rears onto its hind legs, arms of briar spread, howling at the blood moon caught in its thorn crown.
  No gown. **WTF (DD)**: every flower on it is a mouth.
- **Palette**: P1 briar black-green, moonlit silver rims, blood rose accent; P2 the same with a jet-black shadow and the
  red eye as accent; P3 black briar with blood-red open roses and pale thorn teeth. Family accent: blood moon red.
- **Silhouette**: P1 a low wedge pointing at you; P2 the wedge raised with a tall winged shape behind; P3 a tall rearing
  figure, arms spread, head thrown back but still facing out.
- **Not the Vampire**: a beast, not a queen bust; briar black-green, not crimson; never a bat demon.
- **Ledger row**: crouched quadruped, then rearing · wolf head, two mismatched eyes, a thorn-toothed grin · black-green
  / black-green and jet / black and blood rose · the thorn crown · entrance `lgBriarGrow`: briars crawl in from both
  lower corners and knot into the wolf's shape, then the eyes open · idle in buds, briar tail, ears.
- **Ability idea `fullmoon`** (Full Moon): the moon waxes one step per raid answer, five steps shown on the HUD (new to
  full). On the FULL MOON question a right answer deals +3 typed, +1 by choice; a miss of either kind costs one extra
  heart, never the last. This is the set's ONE punishing mechanic, announced four answers ahead; the profile gives +1
  heart for it. Nearest existing: gorgon's gaze (a marked question); here the marked question cuts both ways.
- **Lore**: Thorns grew around the Matriarch's gate for nine centuries, fed on everything that came to her door. Under the
  last blood moon they took a wolf's shape and went hunting on their own.
- **Review fix**: adopted the rose-mouths P3 (no gown) and kept the shadow reveal here. The review's tweak (a choice
  never costs the extra heart) is NOT adopted: it would make choices the shelter on the full moon question and pull
  learners off typed recall; the miss costs the same either way, never the last heart.

### 6. The Mosaic Serpent · `quetzal`
- **Tree**: The Serpent Temple (top gorgon; member jungle Vinecoil).
- **Relationship**: the SOURCE: the temple's god, the serpent every carving was copied from.
- **Concept**: a mosaic plumed serpent.
- **Anchor**: a colossal serpent whose scales are cinnabar vermilion and obsidian mosaic tiles, a ruff of long quetzal
  plumes round its head, a broad wedge head with one cocked brow and a hypnotic spiral eye (Vinecoil's), long curved
  fangs. Personality: proud, slow, ancient.
- **P1, hypnotises** (proud, sly): it rears and fans its plume ruff wide, swaying, the spiral eye catching yours
  mid-hypnosis, fangs half bared. Idle: the ruff ripples, the tongue flicks, the spiral eye turns.
- **P2, slides out of its skin** (cold, wet menace): the mosaic skin splits and stays BEHIND and above it as a hollow
  tiled hood it has just slid out of, its empty eye holes still glaring, while the raw new serpent of glossy obsidian
  lunges forward under it. One figure, the hood its backdrop. **WTF (I)**: the tiles were a skin it wore, and the skin
  still looks at you.
- **P3, becomes its own carving** (relentless): the body hardens into carved temple stone from the tail up, coil by
  coil, and the head, the last part alive, lunges out of the stone at you jaws wide. One rearing head, big. **WTF
  (V)**: it is turning into the temple's carving and keeps biting.
- **Palette**: P1 cinnabar vermilion and obsidian, turquoise inlay; P2 glossy black serpent under the pale tile hood,
  accent turquoise; P3 weathered red temple stone up the body to a living vermilion and obsidian head. Family accent:
  temple turquoise (never the Gorgon's jade).
- **Silhouette**: P1 an S rearing with a wide fan ruff; P2 a lunging S under a big hood shape; P3 a stone column of coils
  with one huge open-jawed head bursting forward.
- **Not the Gorgon**: an animal, not a woman with snake hair; vermilion and obsidian, not jade; no gaze beams: the stone
  creeps up from the tail, not from a stare.
- **Ledger row**: rearing serpent · wedge head, one spiral eye, long fangs · vermilion / obsidian and tile / red stone
  and vermilion · the plume ruff · entrance `lgCoilUnwind`: spins in as a tight disc, uncoils in one sweep, rears ·
  idle in ruff, tongue, eye.
- **Ability idea `headtail`** (Head and Tail): the first and the last raid question of each run are marked (head and
  tail); a right answer on one deals +1, right on both and it bites its own tail for +4 more. Position in the run is a
  lever no boss uses. Nearest existing: none.
- **Lore**: Every snake in the jungle temple, Vinecoil and the Stone Gorgon among them, was carved from the memory of one
  serpent. It sheds a temple every thousand years, and the old one is still watching.
- **Review fix**: adopted the hypnotising P1, the hood P2, the turning-to-stone P3 (no ring) and Head and Tail. The stone
  comes from the tail, not "its own jade stare", so the P3 does not borrow the tree top's gaze.

### 7. The Arena Mammoth · `behemoth`
- **Tree**: The Beast Pit (top chimera; member savanna the Pride Tyrant).
- **Relationship**: the THING they feared: the war beast every champion of the old colosseum was thrown against.
- **Concept**: a colosseum war mammoth.
- **Anchor**: a colossal slate-grey war mammoth seen head-on, low brow plates, two huge ivory tusks capped in bronze,
  small furious eyes under one heavy V brow ridge, a lion's mane collar around its neck (the Pride Tyrant's), white war
  paint in a lion-face pattern on its brow, saffron cloth. Personality: proud, furious, unstoppable.
- **Framing**: head-on and filling the box, tusks toward the player; the whole body never shown small.
- **P1, paws the sand** (impatient pride): head lowered, tusks forward, one forefoot scraping the arena floor, mane
  bristling. Idle: ears flap, the foot scrapes, breath puffs of dust from the trunk.
- **P2, uncoils its trunk** (vicious): the trunk lifts and it is a serpent with its own head and fangs, hissing at you
  from between the tusks. **WTF (D)**: its trunk is a snake.
- **P3, its war paint wakes** (roaring): it rears and the white lion face painted on its brow splits into a real roaring
  lion maw, the small mammoth eyes squeezing shut below it. No colosseum, no crowd. **WTF (G)**: the markings were a
  face, and it is awake.
- **Palette**: P1 slate blue-grey hide, ivory, saffron cloth, white war paint; P2 the same with the serpent's venom green
  as the accent; P3 slate, the white lion maw with a red throat. Family accent: arena sand.
- **Silhouette**: P1 a wide low wedge with tusks; P2 the wedge with a tall S rising from its centre; P3 a tall rearing
  mass with a huge open maw at the top.
- **Not the Chimera**: one beast, one body, slate not tan; no goat, no fire, no ribs. Risk named in section 4: a serpent
  and a lion are two of the Chimera's three heads; they must read as the mammoth's trunk and war paint, never as heads
  on necks.
- **Ledger row**: head-on heavy quadruped · two small eyes under a V ridge, tusks, a hidden mouth, then a lion maw on
  the brow · slate / slate and venom green / slate and white maw · the bronze-capped tusks · entrance `lgArenaTurn`:
  backs in from the left side-on, then wheels round to face you in one ground-shaking turn · idle in ears, foot, trunk
  dust.
- **Ability idea `stampede`** (Stampede): a line of 5 steps between it and the arena wall; each right raid answer drives
  it back one step, a miss lets it advance one (never past the start); at the wall it slams for +3 and comes back to the
  centre. Nearest existing: swarmqueen's comb (fill with a drain); here it is a tug against a wall. One of the set's two
  climbing counters (with the gingerhouse).
- **Lore**: The old colosseum built its walls around one beast, and the Chimera's three champions were only the warm-up
  act. When the crowd went home, the face painted on its brow was still roaring.
- **Review fix**: adopted the war-paint P3 (no colosseum, no crowd) and kept the climbing counter here.

### 8. The Sewer Gator · `sewergator`
- **Tree**: The Sewers (top ratking; member sewer the Rat King).
- **Relationship**: the DEVOURER: the thing in the drains even the Kingpin pays.
- **Concept**: an albino sewer alligator.
- **Anchor**: a vast albino alligator, bone-white hide with chartreuse sewer slime, heavy brow plates, two pale gold
  slit eyes, a long jaw of yellowed teeth, coins stuck in its back scales like barnacles, one gold tooth.
  Personality: lazy, greedy, smug.
- **Framing**: head big and high, three-quarter toward the player; never a flat line at the waterline.
- **P1, surfaces with a chest** (greedy): it heaves up out of the black water with a treasure chest crunched in its jaws,
  coins and water pouring from its teeth, the Rat King on its snout scrambling for balance. Idle: coins drip, the rat's
  tail flicks, the eye rolls toward you.
- **P2, opens for the toll** (smug menace): its jaws swing wide and on its tongue, on a heap of coins, sits the Kingpin
  counting out a toll, small and busy; the gold tooth row glints round him. **WTF (N)**: the boss of the sewers lives in
  its mouth.
- **P3, death roll on a vault** (devouring): caught mid-spin in a death roll, jaws clamped on a vault door torn off the
  wall, head and eye toward you, and the splash it throws is all coins: the black water it lay in was money. **WTF
  (CC)**: the sewer was a hoard.
- **Palette**: P1 albino bone, chartreuse slime, black water; P2 bone and the gold heap as the accent; P3 bone and steel
  vault door in a gold coin splash. Family accent: coin gold.
- **Silhouette**: P1 a raised head with a box in its jaws; P2 a huge V of open jaws; P3 a twisted spiral body round a
  round door.
- **Not the Ratking**: a reptile, not a rat; albino white, not grey; the Kingpin appears only as its small guest, never
  in its clothes.
- **Ledger row**: crocodilian head and shoulders · reptile face, two slit eyes, a long toothed jaw · bone / bone and gold
  / bone, steel and gold · the gold tooth, the coin ridge · entrance `lgSurfaceRipple`: only its eyes rise out of a
  ripple, a held beat, then the whole head lunges up and splashes down · idle in coins, rat tail, eye.
- **Ability idea `deathroll`** (Death Roll): when a run's questions run out with it still alive, it rolls over its
  hoard: +1 for every heart you still hold (once per fight, shown on the HUD as coins under it). Rewards finishing a run
  in good shape. Nearest existing: none reads the hearts you keep; the Void and Moonmaw settle at the end, but on their
  own stored damage.
- **Lore**: Every rat in the city knows who the Kingpin pays his rent to. It sleeps under the drains on a bed of
  everything that ever fell down a grate, and every coin the Kingpin ever counted ends up in its jaws.
- **Review fix**: adopted the chest P1, the toll P2 and the death roll P3 (no coat, no cane). The `jawking` ability is
  replaced: it made choices strike the Rat King, which rewards switching to choices.

### 9. The Final Curtain · `finalcurtain`
- **Tree**: The Theater (top puppeteer; members showman, stage the Grand Illusionist, carnival the Box King).
- **Relationship**: the PLACE come alive: the curtain every act was performed for; it has watched every show and wants
  one.
- **Concept**: the curtain that eats.
- **Anchor**: a towering wraith whose body is heavy plum velvet curtain folds, gold tassel cords, a gilded proscenium
  arch for shoulders and brow, ONE huge amber eye, a wide grin of gilt teeth, two white gloves with long fingers (the
  Impresario's). Personality: amused, patient, grand.
- **Menace**: the grin and the grasping gloves carry it every phase; the velvet never reads soft.
- **P1, peeks** (sly, playful): it holds itself shut with one glove and peers through the gap with its eye, a strip of
  grin below, the other glove beckoning. Idle: the hem sways, the eye narrows and widens, a tassel swings.
- **P2, opens its throat** (manic, hungry): it throws itself open and there is no body behind it: its chest is a red
  velvet THROAT lined with footlight teeth, the red carpet its tongue rolling out at you. No stage floor, no puppet, no
  jack-in-the-box. **WTF (H)**: the curtain opens on a mouth.
- **P3, takes its bow** (grand, terrible): it bows deep, velvet spread into a cape, and its face lifts off on strings to
  hang a hand above its shoulders, still grinning and looking at you, while one blinding spotlight burns where the face
  was. The face stays big and drawn. **WTF (L)**: its face was a mask on strings, and it is still smiling at you.
- **Palette**: P1 plum velvet, antique gold, amber eye; P2 plum, the red throat, footlight yellow teeth; P3 plum and
  gold with a white spotlight core. Family accent: theater gold trim.
- **Silhouette**: P1 a tall closed column; P2 a wide open V with a red centre; P3 a low wide bowing fan with the face
  floating above.
- **Not the Puppeteer**: cloth, not a skull spider; plum, not red curtains with black; no stage, no footlights on a
  floor; the strings lift its OWN face, never a puppet. Off the Showman's crimson.
- **Ledger row**: cloth wraith · one amber eye, a gilt grin, then the face on strings · plum / plum and red throat / plum
  and white light · the white gloves · entrance `lgCurtainRise`: rises from the floor like a theater curtain lifting (top
  edge first), the eye opening last · idle in hem, eye, tassel. (One-great-eye slot: the eye is velvet and amber, never
  an iris on a sphere.)
- **Ability idea `typecast`** (Typecast): every phase is an act. An act answered with no "Show choices" used at all
  (misses allowed) earns a STANDING OVATION at the phase line: +3; one choice used: +1. Rewards staying with typed
  recall; nothing is ever taken away. Nearest existing: none grades a whole phase; the gorgon marks single questions.
- **Lore**: The curtain of the old theater has watched every show the Illusionist, the Impresario and the Marionettist
  ever put on. It has finally decided it would rather be the show.
- **Review fix**: adopted the throat P2 (no stage, no jack-in-the-box). The suggested act review is adopted in spirit,
  graded on typed recall instead of misses, so it does not overlap the Storm Whale's clear-sky rule; the face is kept
  in P3.

### 10. The Last Train · `ghosttrain`
- **Tree**: The Pale Ride (top reaper; member frontier the Revenant Rider).
- **Relationship**: the THING they serve: the train every soul rides out on; the Rider was its first passenger.
- **Concept**: a ghost locomotive.
- **Anchor**: a soot-black steam locomotive seen head-on, its smokebox front a skull face with ONE round headlight eye
  and a cowcatcher of ribs like teeth, a tall stack venting mint ghost steam, the Rider's flat hat brim as the cab roof,
  the Reaper's soul lantern hanging from the front. Personality: patient, punctual, final.
- **Menace**: the skull smokebox and the cowcatcher teeth; always head-on, always coming at you.
- **P1, bursts from the tunnel** (ominous, coming): it bursts out of a tunnel toward you, cowcatcher teeth first,
  lantern swinging wildly, steam tearing off the stack. Idle: steam tears off, the lantern swings, the pistons pump.
- **P2, rears up its carriages** (rising dread): the carriages behind it lift off the rails and coil up over the engine
  like a centipede's body, every window lit with a soul. **WTF (O)**: the train was far longer than it looked, and it
  bends like a living thing.
- **P3, opens its firebox** (serene, terrible): the firebox door under the skull swings open as a jaw and the fire inside
  is passengers' faces, burning and riding. Solid, bright, the engine never fades. **WTF (J)**: its fire is made of
  souls.
- **Palette**: P1 soot black, brass rims, mint ghost steam; P2 the same, window yellow as the accent; P3 soot black,
  the firebox blazing white-orange with mint faces. Family accent: soul lantern ice blue.
- **Silhouette**: P1 a squat square head-on block with a tall stack; P2 a tall arch of carriages over the block; P3 the
  block with a wide-open glowing jaw.
- **Not the Reaper**: a machine, not a robed skeleton; black and mint, not navy and bone; no scythe; the smokebox is a
  smokebox shaped like a skull, never a skeleton true form.
- **Ledger row**: vehicle head-on, then a coiled vehicle · skull smokebox, one headlight eye, a rib cowcatcher, then a
  firebox jaw · black / black and lit windows / black and white fire · the soul lantern · entrance `lgTrainArrive`:
  approaches head-on with a rhythmic chug shake, brakes with a forward lurch and a recoil · idle in steam, lantern,
  pistons.
- **Ability idea `souls`** (Passengers): every missed raid answer boards a soul (max 4, shown); every attack you BLOCK
  frees every boarded soul, each dealing +1. Misses become fuel for the comeback the fight already brings back.
  Nearest existing: vampire's wards (a streak bursts on a hit); here misses load and a blocked attack fires.
- **Lore**: Every soul the Reaper harvests has to get somewhere, and the Revenant Rider was the first to buy a ticket.
  The Last Train has never once been late.
- **Review fix**: adopted the tunnel P1 and the firebox P3 (no translucent engine).

### 11. The Hermit Wreck · `wreckcrab`
- **Tree**: The Living Isle (top leviathan; members mountains the Wandering Peak, pirate Captain Dreadtide).
- **Relationship**: the SCAVENGER: it lives in what the island sank.
- **Concept**: a shipwreck hermit crab.
- **Anchor**: a colossal hermit crab of coral salmon and barnacle grey, two huge mismatched claws (one crushing, one
  slicing), stalk eyes with a tortoise's heavy stone lids (the Wandering Peak's), mouthparts like a beard of barnacles, a
  rusted anchor chain hanging from one claw (Dreadtide's). Personality: shy, then furious.
- **Framing**: head-on, claws raised toward the player, the eyes and claws big.
- **P1, drags its wreck** (wary, angry): it is out of the galleon hull to the waist, both claws up, dragging the wreck
  behind it across the reef. Idle: the eyes swivel, a claw snaps, bubbles rise.
- **P2, shows what it hides** (shocking, raw): it wrenches out of the wreck and shows what a hermit crab never shows: its
  soft, pale, coiled abdomen, spiralled to fit a shell it has outgrown, claws raised to guard it. **WTF (U)**: the
  armoured thing was soft and naked inside.
- **P3, its claw is a mouth** (furious): it rears with nothing to hide in and its crushing claw opens wide like a jaw,
  lined with teeth, a drowned captain's lantern burning in the joint, the stone lids of its eyes slammed open. **WTF
  (H)**: its claw is a mouth with a light in it.
- **Palette**: P1 coral salmon, barnacle grey, dark sea, ship timber; P2 coral and the pale pink-white coil as the
  accent; P3 coral with the lantern's green-gold glow in the claw. Family accent: drowned sea teal.
- **Silhouette**: P1 a crab with raised claws over a long hull; P2 a crab with a tall pale spiral behind it; P3 a rearing
  crab with one huge open claw.
- **Not the Leviathan**: an animal with claws, not a face-on island; coral, not teal; nothing built on its back.
- **Ledger row**: crab · stalk eyes, barnacle mouth, then a toothed claw · coral / coral and pale coil / coral and
  lantern glow · the anchor chain · entrance `lgSideScuttle`: scuttles in sideways from the right in short jerky steps,
  stops, raises both claws · idle in eyes, claw snap, bubbles.
- **Ability idea `lowtide`** (Low Tide): the tide turns every 3 raid answers (shown ahead). At LOW tide it is out of its
  shell: any right answer deals +1. At HIGH tide it hides: only a clean typed answer pries it out, for +2. Nearest
  existing: seraph's verdicts (a visible cycle); here each tide rewards a different quality of answer, never a choice.
- **Lore**: When the Waking Isle sank Captain Dreadtide's fleet, something small moved into the biggest wreck. It is not
  small any more, and nothing it finds is big enough to hide in.
- **Review fix**: adopted the dragging P1 and the soft-coil P2; for P3 the review's second option (the lantern in the
  claw), sharpened into a toothed claw-mouth; no ship on its back, no flight. The high-tide reward no longer pays a
  blocked attack (the Last Train owns that).

### 12. The Death's-Head Moth · `deathmoth` (being drawn)
- **Tree**: The Crypt (top lich; members graveyard the Mourning King, library the Ink Grimoire).
- **Relationship**: the DEVOURER: it eats what is forgotten, pages and memories alike.
- **Concept**: a book-eating moth.
- **Anchor**: a colossal moth seen from the front, wings of parchment printed with a few lines of ink text and one drop
  cap, furred thorax with a pale skull pattern, feathered antennae, small dark real eyes kept small, a coiled proboscis.
  No crown. Personality: quiet, hungry, scholarly.
- **P1, drinks a page** (still, hungry): perched on a stack of books with its wings folded back, the skull on its
  thorax facing you, its proboscis uncoiled into an open book, the ink draining off the page into it. Idle: antennae
  sway, the proboscis pulses, dust falls from a wing.
- **P2, opens its eyespots** (alarming): it spreads its wings and the two big eyespots printed on them blink open as real
  eyes, the Grimoire's slit eye in each. **WTF (G)**: the markings on its wings were eyes.
- **P3, speaks with its back** (serene, final): the skull pattern on its thorax opens its jaw and speaks, its sockets
  lighting; the moth bows its small head and the skull rises: the pattern is the real face and the moth is its crown.
  **WTF (G)**: its markings are its real face.
- **Palette**: P1 parchment sepia, ink black, bone; P2 the same, accent the slit eyes' violet; P3 sepia with soul-blue
  light in the skull. Family accent: phylactery green, small.
- **Silhouette**: P1 a narrow triangle of folded wings; P2 a wide spread of two wings; P3 the spread with the head
  dropped and a skull shape rising above centre.
- **Not the Lich**: an insect, not a robed skeleton; sepia, not purple and green; no throne, no crown. The skull is a
  pattern, not a ribcage true form.
- **Ledger row**: winged insect frontal · small real eyes, then wing eyes, then a skull pattern face · sepia / sepia and
  violet / sepia and soul blue · the book stack · entrance `lgFlutterLand`: flutters in on an erratic zigzag of short
  wingbeats, lands, folds its wings · idle in antennae, proboscis, dust.
- **Ability idea `bookworm`** (Bookworm): once per phase, an honest "I don't know" costs no heart: the moth eats the
  page instead, and heals 1 from it. The skip is still an Again in Anki. A kind trade tied to forgetting. Nearest
  existing: seraph's Mercy (a marked question's miss costs no heart) and the Lich (an escaped minion heals him); here
  the learner chooses honesty, once a phase. Replace at the fight step if it plays as the Lich's heal.
- **Lore**: The Lich sealed everything he forgot inside his phylactery, and the Ink Grimoire kept everything he wrote. The
  moth has been eating both, page by page, and it remembers all of it.
- **Review fix**: adopted in full: crown dropped, the real eyes small so P2 reads as two eyespots, Bookworm in place of
  `eyespots` (which was the Titan's plates). P1 shows the page draining so it is an action, not a rest.

### 13. The Wicker Hart · `wickerhart`
- **Tree**: The Hollow Road (top horseman; members garden the Flytrap Queen, forest the Elder Hart).
- **Relationship**: the THING they fed: the harvest effigy the hollow raised every autumn.
- **Concept**: a harvest effigy stag.
- **Anchor**: a towering stag woven of bleached wicker and straw, huge antlers of bound branches hung with moss (the
  Elder Hart's), flytrap leaves woven into its chest like a breastplate (the Flytrap Queen's), a long carved stag face
  with two knot-hole eyes. Personality: silent, patient, two-faced.
- **Framing**: three-quarter, the long neck bent toward the player so the face is big and close; never a small standing
  stag in profile.
- **P1, sniffs at you** (silent, curious): it lowers its long neck to sniff at you, knot-hole eyes widening, straw lips
  parting on a mouthful of seeds. Idle: straw tufts flutter, the antler moss sways, the nostrils flare.
- **P2, turns its head round** (sly, horrible): its head swivels all the way round and on the back of its head is a
  carved grinning face lit from within. **WTF (T)**: it has a second face on the back of its head.
- **P3, opens its cage** (predatory): it rears and its wicker chest unweaves into an open cage, the flytrap leaves lining
  it like jaws, the stag face turned back to you above it: the effigy is a trap, and it is for you. **WTF (H)**: its
  chest is a mouth built to hold you.
- **Palette**: P1 bleached straw, moss green, dusk violet; P2 straw with the lit face's orange as the accent; P3 straw
  with the red-lined flytrap jaws and a dark open cage. Family accent: lantern orange.
- **Silhouette**: P1 a long neck reaching forward under wide antlers; P2 the same with the head reversed and lit; P3 a
  tall rearing shape with an open hollow chest.
- **Not the Horseman**: no rider, no horse; straw, not purple and blue; the second face is carved into its own head, not
  a lantern in a hand. Risk named in section 4: a grinning lit face echoes the Horseman's pumpkin; it is carved straw and
  wood, never a pumpkin.
- **Ledger row**: stag head and neck, then rearing · stag face with knot eyes, then a carved grin behind · straw / straw
  and orange / straw and flytrap red · the antlers · entrance `lgAntlerPeek`: slides in half hidden behind its own
  antlers, holds with only the antlers showing, then steps fully in · idle in straw, moss, nostrils.
- **Ability idea `crossroads`** (Crossroads): the first raid question of each phase is the crossroads (marked). Answer it
  right and you take the open road: every right answer for the rest of that phase deals +1. Miss it and nothing is
  lost. Nearest existing: none rewards the opening of a phase.
- **Lore**: Every autumn the hollow wove a stag of straw to stand at the crossroads and keep the hungry things fed. One
  year nobody burned it, and it has been standing there ever since, facing both ways.
- **Review fix**: adopted the sniffing P1 and the cage P3 (no tree). The answer-style crossroads ability is replaced
  (a choice road with no heart lost rewards switching to choices); the review's phase-opening "toll" moves here, where
  a crossroads is the natural place for it. The second face is no longer called a pumpkin.

### 14. The Walking Gate · `gatewalker`
- **Tree**: The Last Gate (top cerberus; member underworld the hound of the Ashen Gate).
- **Relationship**: the THING they guard: the gate itself, which never needed a dog.
- **Concept**: a gate that walks.
- **Anchor**: an iron gate-golem whose PORTCULLIS IS ITS JAW (the bars are its teeth), gate towers for shoulders, the
  keystone its heavy brow ridge, ember eyes burning in two arrow slits, the hounds' spiked collars as its hinges, a
  chain across it ending in the key Cerberus wore. A face, never a carved stone mask. Personality: stern, absolute,
  slow.
- **Menace**: the portcullis teeth and the ember eyes in every phase.
- **P1, strains at its chains** (stern, furious): it grinds its portcullis teeth and strains against its chains toward
  you, embers dripping through the bars. Idle: embers drip, the chain shudders, the eyes flare.
- **P2, steps out of the wall** (shocking, heavy): its gateposts tear out of the rock as two legs and it takes a step
  toward you, dust pouring off it. **WTF (K)**: the gate was a creature all along.
- **P3, its tongue is the stair** (final): the portcullis jaw drops open and the burning stair down to the underworld
  climbs up out of it like a tongue, steps uncoiling toward you, the ember eyes above. One face, the jaw inside the box.
  **WTF (D)**: its tongue is the way down.
- **Palette**: P1 rust iron, stone grey, ember orange; P2 the same with dust brown as the accent; P3 rust iron with the
  stair's white-orange glow. Family accent: hellfire ember.
- **Silhouette**: P1 a tall arch with a toothed lower edge; P2 the arch on two legs, one forward; P3 the arch with the
  jaw dropped and a long stepped tongue curling out.
- **Not Cerberus**: architecture, not a hound; rust, not black; one face, not three heads; no ribcage gate.
- **Ledger row**: architecture golem, then two-legged · ember eyes in arrow slits, a portcullis jaw · rust / rust and
  dust / rust and stair glow · the key on the chain · entrance `lgGateSlam`: two halves slide together from left and
  right and slam shut, dust bursting, the eyes light · idle in embers, chain, eyes.
- **Ability idea `ironcracks`** (Iron Cracks): the damage your clean typed answers deal is drawn on its bar as cracked
  iron, and cracked iron never mends: the night's heal and a rally take back only the rest. Rewards typed recall over
  the whole siege, nothing hidden (the HUD shows the cracked share). Nearest existing: none touches the siege heal.
- **Lore**: Cerberus guarded the Last Gate for an age before anyone noticed the gate was guarding him. It has decided it
  does not need a dog.
- **Review fix**: adopted the new anchor (portcullis jaw, ember eyes), the straining P1 and the stair-tongue P3 (no
  hands on the card's edges). The review's Toll ability is moved to the Wicker Hart; the gate gets Iron Cracks (the
  three-bar pair streak was the Kitsune's rally).

### 15. The Storm Whale · `stormwhale`
- **Tree**: The Thunderhead (top tempest; member sky the Storm Wyvern).
- **Relationship**: the SOURCE: the storm itself, which the Storm King only borrows.
- **Concept**: a whale of storm cloud.
- **Anchor**: a colossal sky whale, bruise violet-grey hide scarred with old lightning, rain streaming off its fins,
  baleen of crackling white lightning, one heavy-lidded eye with a white hot spot, the Storm Wyvern's lit cloud wings as
  its pectoral fins. Personality: vast, cold, a storm that eats what flies in it.
- **Framing**: head-on or three-quarter, diving toward the player, the eye and baleen big; never a long body side-on.
- **P1, dives at you singing** (vast, ominous): it dives out of the clouds toward you, jaws half open, singing, rain
  sheeting off its fins, lightning flickering in the baleen. Idle: the fins stroke, the baleen flickers, the eye turns
  to you.
- **P2, shows its catch** (cruel): it opens its jaws and the baleen is a cage of lightning with the Storm Wyvern trapped
  and thrashing inside. **WTF (N)**: something is caught alive in its mouth.
- **P3, peels open** (blinding): its storm-grey hide peels back like a fruit and inside is clear blue sky and sunlight,
  but the whale's eye and jaw stay drawn, open and lit, lightning running as veins, still diving at you. **WTF (B)**:
  inside the storm is calm sky, and it is still coming.
- **Palette**: P1 bruise violet-grey, rain silver, electric white; P2 the same, accent the trapped wyvern's lit wings; P3
  clear sky blue core, violet-grey hide edges, lightning yellow veins. Family accent: thunder yellow.
- **Silhouette**: P1 a huge head-on wedge with fins out; P2 the wedge with jaws wide and a bright cage inside; P3 a split
  shape with a bright core and the open jaw kept.
- **Not Tempest**: an animal, not a muscular man; violet-grey, not navy and gold; the wyvern is its prey, not its mount.
- **Ledger row**: sky whale, head-on or three-quarter · one big eye, a lightning baleen mouth · violet-grey /
  violet-grey and wyvern light / sky blue · the lightning baleen · entrance `lgSkySwim`: glides in from the top left on a
  long S curve like swimming, turning to face you, the tail sweeping last · idle in fins, baleen light, eye.
- **Ability idea `clearsky`** (Clear Sky): while you have lost no heart this phase the sky inside it stays clear: every
  right raid answer deals +1. The first heart lost clouds it over until the next phase line, when it clears again.
  Losing the bonus is the only cost. Nearest existing: none reads hearts kept; the Final Curtain grades typed recall at
  the phase line, this one rewards staying unhurt.
- **Lore**: Zeus calls the thunder his, but it was singing over Olympus long before he climbed it. The Storm Wyvern
  learned to fly by following it, and the whale has never let it fly far.
- **Review fix**: adopted the head-on framing, the caged-wyvern P2 (no rain falling up) and the P3 with eye and jaw
  kept. The barometer ability is replaced: right one way, miss the other, cash at the end is the Arena Mammoth's tug.

### 16. The Sleepwalker · `sleepwalker`
- **Tree**: The Deep Dream (top void; members dreamer, ocean the Tidewalker, dream the Nightmare Weaver, fungal the
  Sporelord).
- **Relationship**: the DEVOURER: everything asleep in the drowned city is dreaming it, and it has started to walk.
- **Concept**: the dream, walking.
- **Anchor**: a vast jellyfish bell for a head in bruised indigo-lilac, a human face pressed into its surface with
  closed eyes and lips parted on small teeth, gill pleats under the bell (the Sporelord's), a fringe of long tentacles
  ending in grasping gentleman's gloves (the Tidewalker's). No silver threads. Personality: dreamy, relentless.
- **Menace**: scale, the grasping gloves and the teeth; never a pretty face.
- **P1, sleepwalks toward you** (eerie): eyes shut, it drifts toward you with two gloved tentacles reaching forward,
  fingers closing on the air. Idle: the gill pleats pulse in light, the fringe trails, the lips murmur.
- **P2, its eyes drain it** (horror, pulling): its eyes snap open and they are two whirlpool drains, pulling its own
  tentacles spiralling into them. **WTF (P)**: its eyes are swallowing its own body.
- **P3, gets up and walks** (relentless): the fringe knots into two long legs and it steps out of the water upright, arms
  straight out in front like a sleepwalker, eyes open and blank white, the face whole. **WTF (Q)**: the dream stands up.
- **Palette**: P1 bruised indigo-lilac bell, mint bioluminescence, deep navy sea; P2 the same darkened, accent the
  drains' acid lime light; P3 indigo-lilac with blank white eyes and pale walking legs. Family accent: void pink, small.
- **Silhouette**: P1 a dome over long trailing lines with two reaching arms; P2 the dome with two spirals pulling the
  lines inward; P3 a tall upright figure, arms straight out.
- **Not the Void or the Dreamer**: a bell with a human face, not one great eye or a squid face; lilac-indigo, not black
  and pink or green; whirlpools, never black holes; no doorway, no stars.
- **Ledger row**: floating bell with a fringe, then upright · a human face, closed eyes, then drains, then blank white
  eyes · indigo-lilac / dark indigo and lime / indigo and white · the gloves · entrance `lgDriftIn`: drifts in from far
  away small and blurred, sharpening as it reaches you, the bell pulsing twice · idle in pleats, fringe, lips.
- **Ability idea `lucid`** (Lucid): stay awake against the dream: while your right raid answers this attempt are at
  least three times your misses (and at least 3), you are lucid and every clean typed answer deals +1. A lucidity
  meter shows the ratio. Nearest existing: none reads accuracy over the attempt; the Kitsune's rally needs answers in a
  row, this forgives a miss you make up for.
- **Lore**: The Sleeper dreams, and its dreams dream too, all the way down. At the bottom of the drowned city one of them
  got up and started walking toward whoever is still awake.
- **Review fix**: adopted the upright P3 with the face kept (no doorway, no stars), the indigo bell with gloves and
  teeth, and dropped the threads. The P2 holes are drains, not black holes (the Void's). The `drift` ability is
  replaced: a marked question on a clock was the Briar Wolf's full moon again.

### 17. The Crow Shogun · `crowshogun`
- **Tree**: The Warlords (top berserker; members dojo the Oni Warlord, castle the Dread Knight).
- **Relationship**: the THING that follows every army: what eats the battlefield after.
- **Concept**: a warlord of crows.
- **Anchor**: a tall crow-headed warlord seen as a bust, iridescent blue-black feathers, a long hooked beak, bone-white
  war paint round sharp red eyes under a black V crest, the Oni's o-yoroi plates laced with red cord on its shoulders,
  the Dread Knight's torn cape as its folded wings. Personality: cold, patient, scavenging. (A bust on purpose: the
  warlords are all busts; the bird head keeps it off the human-bust slot.)
- **P1, savages a banner** (cold cruelty): it tears a war banner off a spear with its beak and shakes it like prey,
  wings half open. Idle: head jerks, feathers ruffle, the banner flaps from the beak.
- **P2, half of it bursts into crows** (chaos): its right shoulder and wing burst into about 25 crows streaming at you
  while the face and left half stay armour. One figure kept. **WTF (J)**: it was a flock pretending to be a warlord.
- **P3, lifts its helm** (dread, still): whole again in the Dread Knight's black plate, it lifts its kabuto and there is
  no head underneath, only a hole full of beating wings and two red eyes looking out under the bone-white paint line.
  **WTF (E)**: nothing is inside the helm but the flock.
- **Palette**: P1 blue-black with bone-white paint and war red cord; P2 the same with the streaming crows edged in
  bone-white so they read on a dark card; P3 black plate, blue-black wings, two red eyes. Family accent: war red.
- **Silhouette**: P1 a bust with a banner flung sideways; P2 the bust with one side exploding into a stream; P3 a broad
  armoured bust with a raised helm.
- **Not the Berserker**: a bird, not a horned man; blue-black, not red and fire; it never rages, it waits.
- **Ledger row**: armoured bird bust · crow head, two red eyes in white paint, a hooked beak · blue-black / blue-black
  and white-edged crows / black plate and red · the torn banner · entrance `lgThreeHops`: hops in from the side in three
  heavy hops, ruffles, turns its head to you · idle in head, feathers, banner.
- **Ability idea `scavenge`** (Scavenge): a glancing answer's slip does not come back as an attack; the crows take it
  (max 3 held, shown), and the next clean typed answer deals +1 for each slip taken. Glancing answers are a lever no
  boss uses. The Focus power already turns a slip clean inside its window, so the two never apply to the same answer.
  Nearest existing: none; the measure-of-four idea (the Tempest's drums with a filter) is dropped.
- **Lore**: Every army the Last Warlord led left a field behind, and something was always waiting to eat it. The Crow
  Shogun has followed the Oni and the Dread Knight to every war and never once lost one.
- **Review fix**: adopted the banner P1, the half-burst P2, two red eyes, bone-white paint and Scavenge.

### 18. The Cinder Phoenix · `phoenix`
- **Tree**: The Ember Throne (top inferno; member volcano Pyrewyrm).
- **Relationship**: the SOURCE: the fire bird whose ash the volcano was built on.
- **Concept**: a dead phoenix of swords.
- **Anchor**: a huge bird slumped on a nest of melted swords, ash-grey plumage, a long hooked beak, heavy lids, a crest
  of three long ash plumes, the Pyrewyrm's swept obsidian horns. Personality: weary, proud, ancient.
- **P1, one eye opens** (eerie, waking): it lies slumped and grey over the nest, but one eye opens in the ash while the
  rest of it is still dead, and the beak lifts an inch, ash sliding off it. Idle: ash slides, an ember pulses, the eye
  tracks you.
- **P2, opens its sword wings** (sudden menace): it lurches up and spreads its wings and they are the nest's swords,
  melted blades as feathers, the nest rising WITH it as its wings. **WTF (M)**: what it was lying on is its body.
- **P3, hatches out of itself** (rebirth, terrible): its ash body cracks like an eggshell and a newborn head bursts out,
  forged, not a chick: a beak like a fresh blade still orange from the forge, eyes huge and pitiless, the sword wings
  still spread. **WTF (S)**: the bird was its own egg.
- **Palette**: P1 ash grey, ember orange, black; P2 ash grey and sword steel, accent white-hot edges; P3 forge orange
  head and beak, ash shell, sword steel. Family accent: ember orange.
- **Silhouette**: P1 a low slumped mound with one lifted beak; P2 a huge wide V of blade wings; P3 the V with a tall
  bright head rising from a cracked centre.
- **Not the Inferno**: a bird, not a dragon; ash grey and steel, not black and orange; it starts nearly dead and cold;
  no throne behind it. Risk named in section 4: the swords echo the Inferno's throne; they must read as feathers.
- **Ledger row**: slumped bird, then winged · hooked beak, one opening eye, then a forged newborn head · ash / ash and
  steel / forge orange and steel · the sword nest · entrance `lgAshSettle`: falls as a cloud of ash that settles onto
  the nest and hardens into the bird · idle in ash, ember, eye.
- **Ability idea `rebirth`** (Rebirth): the blow that crosses a phase line is reborn: its damage strikes again as the
  first hit of the new phase. Nothing to build, nothing lost. Nearest existing: the Banshee screams at a phase line and
  the next right answer shatters it; here your own crossing blow returns. Reachability to check (a run must cross a
  phase line often enough).
- **Lore**: The volcano is a pile of ash, and the ash was once a bird. Every knight the Cinder Monarch melted went into its
  nest, and the bird has been waiting for enough of them to hatch.
- **Review fix**: adopted the opening-eye P1 and the forged head P3 (no chick). The Sword Feathers counter is replaced so
  the set keeps at most two climbing counters.

### 19. The Swarm Keeper · `swarmkeeper`
- **Tree**: The Hive (top swarmqueen; member hive the Hive Queen).
- **Relationship**: the THING they serve: the keeper of every hive.
- **Concept**: a beekeeper made of bees.
- **Anchor**: a tall broad-shouldered beekeeper in a smoke-grey canvas suit and a wide-brimmed veiled hat, gloves
  ending in fat wasps for fingertips, a brass smoker in one hand, honeycomb frames slung at the belt, a jewelled
  carapace brooch (the Hive Queen's crown). Personality: calm, careful, utterly cold. (A humanoid framed to the waist,
  never the bust slot.)
- **P1, works the swarm** (calm, its power on it): it lifts a dripping frame and bees pour out of its sleeves into the
  frame, the wasp fingertips crawling. Idle: bees stream from the cuffs, smoke drifts, the veil sways.
- **P2, lifts the veil** (dread): it raises the veil and there is no face, only a dark hollow humming with bees and two
  amber points of light. **WTF (E)**: there is no beekeeper inside.
- **P3, the swarm fills the suit** (terrible): the swarm pours back into the suit until the canvas bulges into a huge
  wasp-built body, the veil stretched tight over a face of packed bees with two amber eyes, long barbed stingers
  sliding out of the sleeves. Face kept, no smoke serpent, no scythe arms. **WTF (J)**: its body and face are the swarm.
- **Palette**: P1 smoke grey, canvas cream, honey amber; P2 grey with the dark hollow and amber lights as the accent; P3
  strained cream canvas, amber and black bee texture, brass. Family accent: honey amber.
- **Silhouette**: P1 a tall figure with a wide hat brim and a raised frame; P2 the same with the veil raised into a dark
  oval; P3 a swollen hulking shape under the hat, stingers out.
- **Not the Swarmqueen**: a keeper, not a wasp queen; grey and cream, not amber and black; no comb arch, no scythe
  arms, no red compound eyes.
- **Ledger row**: tall figure, then swollen · veiled, then no face with two lights, then a bee face · grey / grey and
  amber / cream and amber · the brass smoker · entrance `lgSmokeClear`: a puff of grey smoke fills the card and clears
  from the centre outward, it already standing there · idle in bees, smoke, veil.
- **Ability idea `smoker`** (The Smoker) [DECISION]: once per phase, between questions, you may puff the smoker: for
  the next 2 raid answers the swarm sleeps: a miss sends no attack back, but right answers in those two deal only 1. A
  stance you choose for a hard stretch; never pressing it is a fine way to play. Nearest existing: the four decision
  bosses gamble (berserker), aim (chimera), vent (inferno) or buy (ratking); this one trades damage for safety. It is
  the fifth and last decision the cap allows; no button on attacks or inserted questions.
- **Lore**: Somebody has to look after the Hive Empress, and nobody remembers who the keeper was before the bees moved
  in. It still does its rounds every morning.
- **Review fix**: adopted the power-on-him P1 and the swollen bee-suit P3 with the face kept; the Empress's scythe arms
  from the review's text are NOT adopted (they are the tree top's own). The calm counter is replaced (a counter plus an
  attack rule that sat on the Rat King's Lucky Tail).

### 20. The Moon-Swallower · `moonswallower`
- **Tree**: The Eclipse (top moonmaw; member space the Roost Moon).
- **Relationship**: the DEVOURER: what every eclipse is; the Strix only wears the moon, this one eats it.
- **Concept**: a head that eats moons.
- **Anchor**: a huge demon head with no body, copper skin, a heavy carved brow, a crown of black feathered horns curving
  back (the Roost Moon's ear tufts, carved in bronze), wide amber eyes, a fanged grin. Personality: gleeful, greedy,
  enormous.
- **P1, bites the moon** (gleeful): its fangs crack into a silver moon held in its teeth, light spilling from the bite,
  its eyes on you. Idle: silver light leaks from the cracks, the brow lifts, the horn feathers stir.
- **P2, swallows it** (shocking): it gulps the moon down and the moon rolls out from under its chin: it has no body, only
  a cut neck the light falls straight through. **WTF (A)**: there is nothing below the head.
- **P3, its hands come for the moon** (devouring): two copper hands with no arms rise out of the dark beside the head and
  crush the moon to silver dust that pours into its mouth and straight out of the cut neck. Inside the box, the face
  whole and grinning. **WTF (AA)**: it has hands but no arms.
- **Palette**: P1 copper skin, silver moon, deep blue-black sky; P2 copper with the falling moon's silver as the accent;
  P3 copper head and hands, a stream of silver dust. Family accent: eclipse silver.
- **Silhouette**: P1 a round head with a disc in its jaws; P2 a head with a disc falling below; P3 a head flanked by two
  big hands meeting in front of it.
- **Not the Moonmaw**: a demon head, not an owl; copper, not navy; it eats the moon, it is not the moon.
- **Ledger row**: floating head (P3 with two hands) · two eyes, carved brow, a fanged grin · copper / copper and silver /
  copper and silver dust · the silver moon · entrance `lgMoonBite`: a full moon slides across the card, is bitten away
  in arcs, and the head is revealed behind the bite · idle in moon light, brow, horn feathers.
- **Ability idea `swallowed`** (Swallowed): the first missed raid card of each phase is swallowed: it costs its heart as
  usual, then falls out of the cut neck and never comes back as an attack. A small mercy that fits a thing with nowhere
  to keep what it eats. Nearest existing: chronos's loop also takes a miss's attack away, but asks the card again; here
  it is simply gone.
- **Lore**: The Roost Moon raised a strix to wear the moon as a face; this one only wanted to eat it. It has swallowed the
  moon a thousand times and never kept it down, because it has nowhere to keep it.
- **Review fix**: adopted the hands P3 inside the box (no jaws wider than the card) and the neutral motif id with "The
  Moon-Swallower" as the shown name. The plain counter is replaced rather than given a drain: with a drain it was the
  Arena Mammoth's tug, and the set keeps at most two climbing counters. P1 now bites (an action).

### 21. The Geode Pangolin · `geode`
- **Tree**: The Prism Brood (top hydra; member crystal the Prism Hydra).
- **Relationship**: the SOURCE: the mother the brood hatched from.
- **Concept**: a pangolin full of crystal.
- **Anchor**: a huge pangolin armoured in rough basalt-grey scale plates, a long armoured tail, heavy claws, a narrow
  snout with a smug half-lidded eye and a cocked brow ridge (the Prism Hydra's insufferable look), the underside of every
  plate cut smoky deep-violet amethyst. Personality: smug, protective, slow to anger.
- **Framing**: three-quarter, head and front claw toward the player, big; never a small ball in the middle of the box.
- **P1, scrapes the ground** (smug threat): it is half unrolled, raking the ground with one huge claw, the smug eye on
  you over its raised tail. Idle: the claw rakes, the eye narrows, the tail tip taps.
- **P2, its brood bites** (protective fury): it rears and its belly pouch is a cracked geode full of hatching crystal
  hydra heads, snapping and spiteful, crystal teeth bared. **WTF (N)**: the brood lives inside it.
- **P3, becomes a blade wheel** (all-out attack): every scale flares out at once like a pangolin's defence, each plate a
  crystal blade, and the whole body coils into a spiked wheel rolling at you, the jaws and smug eye at the front.
  **WTF (BB)**: its whole body turns into a weapon.
- **Palette**: P1 basalt grey with violet at the plate edges; P2 basalt and the violet geode as the accent; P3 basalt
  wheel with violet blade edges and white glints. Family accent: amethyst (deep, smoky; never the Kaleido's pink and
  blue).
- **Silhouette**: P1 a low wedge with a raised claw and tail; P2 an upright S with an open belly; P3 a spiked disc with a
  face at the front.
- **Not the Hydra**: one head, a mammal, not a sea serpent; grey and violet, not slate blue; the heads are its babies,
  not its necks.
- **Ledger row**: quadruped, then a wheel · narrow snout, one smug eye · basalt / basalt and violet / basalt and violet
  blades · the geode pouch · entrance `lgRollIn`: rolls in as a stone ball from the left, bounces once, unrolls · idle in
  claw, eye, tail tip.
- **Ability idea `brood`** (Brood): each phase line hatches one brood head (shown, max 3). A right answer on a card you
  missed earlier in this fight (its returning attack) crushes one head for +2. Nothing hidden, no punishment. Nearest
  existing: the Last Train also pays on a blocked attack, but for every boarded soul at once; here the heads come from
  phase lines and one falls per block. Watch the pair at the fight step.
- **Lore**: The Prism Hydra's three heads hatched from one geode, and the geode had a mother. She carries the rest of the
  brood in her belly and she does not like you looking.
- **Review fix**: adopted the raking P1, the spiteful brood P2, the blade-wheel P3 (not a material swap) and Brood.

### 22. The Silver Mime · `silvermime`
- **Tree**: The Mirror Court (top kaleido; members mirror the Shattered Doppel, arena the Shadow Champion).
- **Relationship**: the THING behind every reflection: the one that copies.
- **Concept**: a mime behind the glass.
- **Anchor**: a towering, broad-shouldered mime, long-limbed, hands like spiders in black gloves, a chalk-white face
  with black diamond eye paint, a silver mirrored skullcap, a striped jet and white body, the Doppel's crescent grin of
  glass teeth, the Shadow Champion's thorn-spiked pauldron on one shoulder. Personality: silent, playful, cruel.
- **Menace**: size, the spider hands and the glass grin; never thin and pretty.
- **P1, presses on the glass** (playful menace): it presses both spider hands flat on the inside of the card as if it
  were glass, grinning, breath fogging, fingers flexing. Idle: fingers drum, the head tilts, the fog patch grows and
  fades.
- **P2, punches through** (shock): it punches and cracks spread from ITS fist only, a spiderweb inside the art box, the
  mime leaning through the hole. **WTF (R)**: it breaks the glass you are looking through.
- **P3, peels off its face** (cold, uncanny): it peels its painted face off like a mask and its head underneath is a
  mirror, and in the mirror its painted grin is still there, wider, from the inside. One head, silver. **WTF (L)**: the
  copier has no face of its own.
- **Palette**: P1 chalk white and jet black, silver glints; P2 the same with the cracks' white flash as the accent; P3
  white and jet with a mirror-silver head. Family accent: mirror silver.
- **Silhouette**: P1 a big figure with two spread hands at the top edge; P2 a figure leaning forward through a local
  starburst; P3 a figure holding a face-shaped mask out beside a smooth oval head.
- **Not the Kaleido**: an unarmoured performer, not a helmed knight; white and jet, not navy and gold; no lagging
  reflections, no second copy of itself.
- **Ledger row**: tall broad figure · painted face, two eyes in diamonds, a glass grin, then a mirror head · white and
  jet / the same, cracked / white, jet and mirror · the hands on the glass · entrance `lgGlassPress`: appears pressed
  flat against the card from behind, palms first, then leans back into place · idle in fingers, head tilt, fog.
- **Ability idea `mirrorimage`** (Mirror Image): phase 1 leaves a row of marks (right or miss for each raid answer, in
  order). In phases 2 and 3 each raid answer faces the mark at the same place in that row: right where phase 1 was right
  deals +1 (you match yourself), right where phase 1 missed deals +2 (you beat your reflection). Nothing lost. Nearest
  existing: none compares phases; the Kaleido collects colours.
- **Lore**: Every mirror in the Hall has a back, and something lives there copying whoever looks in. The Shadow Champion
  swore to guard the glass; nobody told him it was to keep the mime in.
- **Review fix**: adopted the threat build, cracks from its fist only, and the mirror-head P3 (the painted grin kept in
  the mirror so the face survives). The review's Mirror Strike is NOT adopted: two clean typed answers in a row sits
  beside the Mantis's crit rule and the Kitsune's rally; Mirror Image uses its own lever and never rewards choices.

### 23. The Gingerbread Cottage · `gingerhouse`
- **Tree**: Candy Land (top sugarqueen; member sweets the Sugarplum Queen).
- **Relationship**: the PLACE come alive: the cottage at the edge of Candy Land that lures children in.
- **Concept**: a house that eats.
- **Anchor**: a gingerbread cottage, white icing trim dripping into fangs along the door lintel, gumdrop roof tiles, two
  shuttered windows for glaring eyes, a door for a mouth, a candy-cane fence and a chimney of rock candy; the Sugarplum
  Queen's piped frosting as its roof ridge. Never a gingerbread MAN (the owner hated one). Personality: sweet,
  scheming, greedy.
- **Menace**: the window eyes and the icing fangs show in every phase; never only a sweet cottage.
- **P1, rolls out its tongue** (luring, hungry): it leans off its foundation toward you, door ajar, and a long icing
  tongue rolls out across the path as a welcome mat, the window eyes narrowing. Idle: the tongue curls at its tip, the
  shutters creak, smoke curls from the chimney.
- **P2, stands up** (gleeful hunger): it lifts itself on two huge candy-cane legs, shutters snap open on glaring eyes and
  the door gapes into a mouth of icing fangs. **WTF (Q)**: the house gets up.
- **P3, goes stale** (rotten, terrible): in one moment the candy ages a hundred years: the gingerbread greys and cracks,
  the icing hardens into long yellow fangs, the roof ridge splits into a gingerbread jaw over the glowing oven in its
  chest; still two eyes only. **WTF (F)**: time rushes and it rots in front of you.
- **Palette**: P1 gingerbread brown, icing white, candy pink accents; P2 the same with peppermint red as the accent; P3
  stale grey-brown, yellowed icing, the oven's orange glow. Family accent: candy pink.
- **Silhouette**: P1 a house leaning forward with a long tongue out; P2 the house raised on two long legs; P3 the raised
  house sagged, the roof split open into a jaw.
- **Not the Sugarqueen**: a building, not a woman; brown and white, not pink; no tantrum, it schemes.
- **Ledger row**: building, then a walking building · window eyes, a door mouth with icing fangs, then a roof jaw · brown
  / brown and peppermint / stale grey and oven orange · the icing tongue · entrance `lgBakeRise`: rises like dough in an
  oven, swelling from flat in two puffs, then crisping with a small shrink · idle in tongue, shutters, smoke.
- **Ability idea `candytrail`** (Candy Trail): every right raid answer drops a candy on the path (3 shown); a miss lets
  it eat the nearest one. Three candies lure it out of its yard: the next right answer shoves it into its own oven for
  +3, and the trail starts over. The set's second climbing counter (it shares the shape with the Arena Mammoth's tug;
  no third may). Nearest existing: sugarqueen's jar (a window of bonus, no drain); here one lured strike, and misses
  eat the trail.
- **Lore**: Before the Sugarplum Queen built her palace of cake, there was a cottage at the edge of the wood that smelled
  of cinnamon. She learned everything from it, and it has never stopped being hungry.
- **Review fix**: adopted the tongue P1 and the two-eyed roof-jaw P3 (no dozens of eyes). The Oven Door ability is NOT
  adopted: a marked question every 4th is the Gorgon's gaze; the counter stays, as one of the two allowed.

### 24. The Shrine Fox · `shrinefox`
- **Tree**: Foxfire (top kitsune; member sakura the Foxfire Spirit).
- **Relationship**: the SOURCE: the stone guardian of the shrine every fox spirit was born in.
- **Concept**: a stone guardian fox.
- **Anchor**: a seated guardian fox statue seen slightly from below, weathered lichen-grey stone, a vermilion shrine rope
  with paper streamers across its chest, moss in the cracks, a carved stern face with a short muzzle and one sacred
  jewel held in its jaws, the Foxfire Spirit's porcelain mask carved on its brow. A whole animal, never a woman.
  Personality: silent, stern, ancient.
- **Framing**: three-quarter from below, the head big at the top of the box; never a small statue on a plinth.
- **P1, wakes** (stern): moss falls as the statue turns its stone head toward you and one eye opens gold. Idle: moss
  falls, the streamers flutter, the eye slowly blinks.
- **P2, cracks and spills** (fury): the stone splits along its seams and the statue is hollow: stone-grey smoke tails
  shot with vermilion burst out through every crack and lash, the jaws open and the jewel blazes white. **WTF (A)**: the
  guardian was a shell with the tails inside.
- **P3, the statue's negative** (dark, divine): the last of the stone falls away and what stands is the statue's
  negative: a fox carved out of night, solid deep indigo-black with crisp edges, the vermilion rope burning on it, the
  stern stone face held on like a mask, eyes of light. A few petals drift only. **WTF (B)**: the statue was the outside
  of a fox made of night.
- **Palette**: P1 lichen stone grey, vermilion rope, moss green, a gold eye; P2 stone with grey-vermilion smoke tails
  and a white jewel; P3 deep indigo-black body, vermilion rope, the pale stone face, white eyes. Family accent:
  vermilion. No gold corona, no violet foxfire, no petal pink (all the Empress's).
- **Silhouette**: P1 a seated statue triangle; P2 the triangle split with lashing tails out of it; P3 a dark seated
  triangle with a burning rope and a pale face at the top.
- **Not the Kitsune**: an animal statue, not a fox woman bust; stone grey and night, not white, pink and purple; silent,
  not sly. Risk named in section 4: tails bursting out is close to her P2 by idea; the colour and the stone keep it
  apart.
- **Ledger row**: seated animal statue · carved fox face, one gold eye, jewel in the jaws · stone / stone and grey smoke
  / indigo-black and vermilion · the vermilion rope · entrance `lgShroudLift`: a shrine cloth over it is pulled upward
  off it, revealing the statue as it settles · idle in moss, streamers, a blink.
- **Ability idea `offering`** (Offerings): three bowls filled in order: rice (any right answer), sake (a typed right
  answer), the jewel (a clean typed answer); a full shrine grants a blessing: your next miss costs no heart (once per
  phase), and the bowls empty. Nearest existing: cerberus's locks (three deeds, any order, damage); here the order
  matters and the reward protects. It stacks with the Shield power rather than copying it (earned, once per phase).
- **Lore**: Every fox spirit of the sakura court was born under the gaze of one stone fox at the shrine gate. The Empress
  was only one of the spirits it kept, and it has noticed what she became.
- **Review fix**: adopted the grey-vermilion tails with a white jewel and the night-fox P3 (no petal cloud, not pastel,
  not gold), made solid, not faint.

## 3. Variety check

### Surprise types (each P2 and P3 WTF, 48 in all; no type more than 3)
The keys are new in this revision (the review's letters referred to the first draft).

| Key | Type | Uses | Where |
|---|---|---|---|
| A | hollow: something else inside the shell | 2 | moonswallower P2, shrinefox P2 |
| B | turns inside out, or is its own negative | 2 | stormwhale P3, shrinefox P3 |
| C | its shadow is alive | 1 | briarwolf P2 |
| D | a body part is something else | 3 | sphinx P2, behemoth P2, gatewalker P3 |
| E | nothing behind the veil or helm | 2 | swarmkeeper P2, crowshogun P3 |
| F | time breaks (rushes) | 1 | gingerhouse P3 |
| G | its markings are alive | 3 | deathmoth P2, deathmoth P3, behemoth P3 |
| H | a hidden mouth opens | 3 | finalcurtain P2, wreckcrab P3, wickerhart P3 |
| I | it wears a skin not its own | 1 | quetzal P2 |
| J | made of many small things | 3 | crowshogun P2, ghosttrain P3, swarmkeeper P3 |
| K | an object was a creature | 2 | chandelier P2, gatewalker P2 |
| L | it takes off its own face or head | 3 | mantis P2, finalcurtain P3, silvermime P3 |
| M | the thing it lay on is its body | 1 | phoenix P2 |
| N | something lives inside it | 3 | sewergator P2, stormwhale P2, geode P2 |
| O | far longer than it looked | 2 | ghosttrain P2, mantis P3 |
| P | eats itself | 1 | sleepwalker P2 |
| Q | it stands up: a new posture | 2 | gingerhouse P2, sleepwalker P3 |
| R | it breaks the glass you look through | 1 | silvermime P2 |
| S | it hatches out of itself | 1 | phoenix P3 |
| T | a second face on the back of its head | 1 | wickerhart P2 |
| U | shows the soft body it always hid | 1 | wreckcrab P2 |
| V | turns into its own carving | 1 | quetzal P3 |
| X | the face breaks out of its container, huge | 1 | chandelier P3 |
| Y | frozen mid-shatter | 1 | vitrail P3 |
| Z | its outlines are its claws | 1 | vitrail P2 |
| AA | hands with no arms | 1 | moonswallower P3 |
| BB | its whole body turns into a weapon | 1 | geode P3 |
| CC | the place it lives in was something else | 1 | sewergator P3 |
| DD | covered in mouths | 1 | briarwolf P3 |
| EE | pulls a weapon out of its own body | 1 | sphinx P3 |
| | **total** | **48** | 30 types, highest 3 |

One "shadow is alive" reveal in the set (briarwolf). The Death's-Head Moth uses G twice by design (its eyespots, then
its skull pattern): two different markings, two different moments.

### Body plans (not all busts)
Busts: 1 (crowshogun, a bird). Upright figures framed to the waist: 2 (swarmkeeper, silvermime). Beasts, all framed big
three-quarter or head-on: sphinx (crouched), briarwolf (low, then rearing), behemoth (head-on), sewergator (head and
shoulders), wickerhart (head and neck), geode (quadruped, then a wheel), shrinefox (seated statue from below). Serpent:
quetzal. Arthropods: mantis, wreckcrab, deathmoth. Birds: phoenix, crowshogun. Sea and sky: stormwhale (head-on),
sleepwalker. A floating head: moonswallower. Objects and places, each with a face that wants to hurt you: chandelier
(globe face with teeth, then a wax head), vitrail (unkind glass face, then talons), finalcurtain (eye, gilt grin,
gloves), ghosttrain (skull smokebox, rib teeth), gatewalker (portcullis jaw, ember eyes), gingerhouse (window eyes,
icing fangs).

### Main colours (P1 lead), against each other and the 27
turquoise faience (sphinx), pewter and candle amber (chandelier), cobalt glass (vitrail), verdigris (mantis), briar
black-green (briarwolf), cinnabar vermilion (quetzal), slate blue-grey (behemoth), albino bone and chartreuse
(sewergator), plum velvet (finalcurtain), soot black and mint (ghosttrain), coral salmon (wreckcrab), parchment sepia
(deathmoth), bleached straw (wickerhart), rust iron (gatewalker), bruise violet-grey (stormwhale), bruised indigo-lilac
(sleepwalker), blue-black with bone-white paint (crowshogun), ash grey (phoenix), smoke grey and canvas cream
(swarmkeeper), copper (moonswallower), basalt grey (geode), chalk white and jet (silvermime), gingerbread brown
(gingerhouse), lichen stone grey (shrinefox). None leads with crimson, gold divine, jade or pink. Six dark or grey
leads (phoenix ash, swarmkeeper smoke, geode basalt, shrinefox lichen, ghosttrain soot, crowshogun blue-black) must be
told apart on a greyscale contact sheet against each other and the Titan's iron; each pairs with a different second
colour (ember, cream, violet, vermilion, mint, bone-white).

### Entrances (24 new movements, none in the raid or Legends lists)
shadow sweep (clock-hand wipe), chain lower, lead draw, crane swing, briar grow, coil unwind, arena turn, surface
ripple, curtain rise (vertical, not parting), train arrive, side scuttle, flutter land, antler peek, gate slam, sky swim,
drift in (blur to sharp), three hops, ash settle, smoke clear, moon bite, roll in, glass press, bake rise, shroud lift.

### Abilities
24 ids, none a reuse of the 27 (`heads`, `plates`, `minions`, `threeheads`, `horizon`, `verdicts`, `current`, `vent`,
`loop`, `wards`, `drums`, `prism`, `puppets`, `allin`, `wildfire`, `mirror`, `scream`, `execute`, `sleep`, `moons`,
`rally`, `grace`, `hoard`, `sugarrush`, `encore`, `shackles`, `ride`).

| Lever | Apex (`id`) |
|---|---|
| the card's age (ladder tier) | sphinx `riddle` |
| the card's lapses | chandelier `oldtears` |
| your last heart | vitrail `lastlight` |
| crits (the third clean strike in a row) | mantis `loadlimit` |
| a marked question on a clock, cuts both ways | briarwolf `fullmoon` |
| the run's first and last question | quetzal `headtail` |
| a tug counter to a wall | behemoth `stampede` |
| hearts still held when a run's questions run out | sewergator `deathroll` |
| a whole phase answered typed | finalcurtain `typecast` |
| misses load, a blocked attack fires | ghosttrain `souls` |
| a visible tide, each tide a different answer quality | wreckcrab `lowtide` |
| an honest "I don't know" | deathmoth `bookworm` |
| the phase's first question | wickerhart `crossroads` |
| the siege heal (clean typed damage never mends) | gatewalker `ironcracks` |
| no heart lost this phase | stormwhale `clearsky` |
| accuracy over the attempt | sleepwalker `lucid` |
| glancing answers | crowshogun `scavenge` |
| the blow that crosses a phase line | phoenix `rebirth` |
| a stance you choose: safety for damage [DECISION] | swarmkeeper `smoker` |
| the first miss of a phase loses its attack | moonswallower `swallowed` |
| brood heads from phase lines, crushed by blocks | geode `brood` |
| phase 1's answers mirrored in phases 2 and 3 | silvermime `mirrorimage` |
| a lure counter with a drain | gingerhouse `candytrail` |
| three ordered deeds, a protective blessing | shrinefox `offering` |

- **Climbing counters: two** (behemoth, gingerhouse), sharing one shape; no third.
- **Punishing: one** (briarwolf `fullmoon`, announced four answers ahead, never the last heart, +1 heart in the
  profile).
- **Protective**: vitrail, deathmoth, swarmkeeper, moonswallower, shrinefox.
- **Decisions**: one (swarmkeeper), the fifth and last the `DECISION_MAX` cap allows; no button on attacks or inserted
  questions.
- **Never rewards switching to choices**: no ability pays a choice more than the plain fight does, and four pay typed
  recall (mantis, finalcurtain, gatewalker, crowshogun) because a choice caps the Anki grade at Good.
- **Player powers**: none copies a power. Interactions to test: mantis with Momentum and Fury (crit bonuses stack:
  `furycap.test.js`), crowshogun with Focus (never the same answer), shrinefox with Shield (both can save a heart),
  stormwhale with Shield and Steadfast (they keep the sky clear).
- **Pairs to watch at the fight step**: ghosttrain and geode both pay on blocked attacks (all souls at once vs one head
  per block); sphinx and chandelier both read the card (age vs lapses); stormwhale and finalcurtain both look at a
  whole phase (hearts kept vs typed only).
- No timers, nothing hidden, no right answer ever marked wrong. Each is an IDEA for the fight-content step: numbers are
  placeholders until `profiles.test.js`, `reachability.test.js` and the fairness tests have run on it (phoenix's phase
  line rule and gatewalker's siege rule need the reachability check most).

## 4. Self-judgement as the owner would

Judged against his words: "NOTHING HAPPENS. ITS BORING", "WTF IS THAT THING", never a collage, never the top with more
fire, crown or size, every boss unique in the set, a dangerous foe, a one-second read with P3 the clearest. Still the
writer's own judgement after the independent review; PASS means "meets it on paper", RISK means "meets it only if the
drawing does the named thing", FAIL means not ready. The next independent review per concept decides.

| # | Apex | Every phase interesting (P1 happens, P2 and P3 a WTF) | Not a collage | Not the top with more stuff | Distinct in the set | THREAT | CLARITY (P3 clearest, face kept) |
|---|---|---|---|---|---|---|---|
| 1 | sphinx | PASS: drags its shadow / headdress pincers / draws its spine | PASS | PASS: no dial, no hourglass body | PASS | PASS: crouched, pincers, a blade | RISK: P3 blade across the body must not hide the face |
| 2 | chandelier | PASS: fogs the glass / walks on its arms / wax head bursts out | PASS | PASS | PASS | RISK: an object; the P1 face must be big and toothed | PASS: one big head in P3 |
| 3 | vitrail | PASS: scorching blessing / lead talons / frozen shatter | PASS | PASS: no wings, no gold | PASS | RISK: serene glass reads soft unless the talons and smile land | RISK: 30 to 40 shards must group around the face, not scatter |
| 4 | mantis | PASS: welds / swaps its head / booms extend | PASS | PASS: its own helm | RISK: any helm can read as the Titan's at a glance | PASS | RISK: the X of booms must stay inside the box with the head central |
| 5 | briarwolf | PASS: prowls / wrong shadow / roses are mouths | PASS: the Matriarch only as a flat shadow | PASS | PASS: the set's one shadow reveal | PASS | PASS: one rearing figure |
| 6 | quetzal | PASS: hypnotises / skin hood / turns to stone and bites | PASS | PASS: stone from the tail, no gaze | PASS | PASS | PASS: one head, big |
| 7 | behemoth | PASS: paws / trunk serpent / war paint roars | PASS | RISK: a serpent and a lion are two of the Chimera's heads | RISK: same | PASS: head-on war mammoth | PASS: one head-on mass |
| 8 | sewergator | PASS: surfaces with a chest / toll on its tongue / death roll | PASS: the Kingpin small, inside it | PASS | PASS | PASS | RISK: a mid-spin roll must keep the head and eye toward the player |
| 9 | finalcurtain | PASS: peeks / throat / bows with its face on strings | PASS | RISK: the strings are the Marionettist's tool | PASS | RISK: velvet reads soft unless grin and gloves lead | RISK: the lifted face must stay big and drawn |
| 10 | ghosttrain | PASS: bursts out / carriages rear / firebox of faces | PASS | PASS | PASS | PASS | RISK: P2 coiled carriages are a busy shape; P3 must stay solid |
| 11 | wreckcrab | PASS: drags the wreck / soft coil / claw mouth | PASS | PASS | PASS | PASS | PASS: one rearing crab |
| 12 | deathmoth | PASS: drinks a page / eyespots open / the skull speaks | PASS | PASS | PASS | PASS | PASS: two wing shapes, one skull |
| 13 | wickerhart | PASS: sniffs / second face / cage chest | PASS | RISK: a lit grin echoes the Horseman's pumpkin | PASS | PASS: the trap is for you | PASS |
| 14 | gatewalker | PASS: strains at its chains / steps out / stair tongue | PASS | PASS | PASS | PASS: a jaw of bars and ember eyes | PASS: one face, jaw in the box |
| 15 | stormwhale | PASS: dives singing / caged wyvern / peels open | PASS | PASS | PASS | RISK: a whale reads gentle unless the dive and the catch land | RISK: P3 sky core must not swallow the eye and jaw |
| 16 | sleepwalker | PASS: reaches / drains / stands up | PASS: no threads | PASS: whirlpools, not black holes | PASS | RISK: still the softest material in the set | PASS: one upright figure |
| 17 | crowshogun | PASS: savages a banner / half bursts / empty helm | PASS | PASS | PASS | PASS | RISK: the P3 face is two eyes in a hole; P2's crows must read as one figure |
| 18 | phoenix | PASS: one eye opens / sword wings / forged hatchling | PASS | RISK: sword feathers echo the Inferno's throne | PASS | PASS | PASS |
| 19 | swarmkeeper | PASS: bees pour out / no face / swollen bee suit | PASS | PASS: no scythes | PASS | RISK: a beekeeper reads ordinary unless the wasp fingers lead | PASS: one swollen figure, face kept |
| 20 | moonswallower | PASS: bites the moon / no body / armless hands | PASS | PASS | PASS | PASS | PASS: hands inside the box, face whole |
| 21 | geode | PASS: rakes / brood bites / blade wheel | PASS | PASS | PASS: deep violet, off the Kaleido | PASS | RISK: the wheel must keep the face at the front |
| 22 | silvermime | PASS: presses / punches through / mirror head | PASS | PASS | PASS | RISK: a mime reads weak unless size and spider hands lead | RISK: a mirror head must still read as a face |
| 23 | gingerhouse | PASS: tongue out / stands up / rots | PASS | PASS | PASS | RISK: the weakest threat in the set; fangs and eyes must lead | PASS: one house shape, two eyes |
| 24 | shrinefox | PASS: wakes / tails spill / night fox | PASS | RISK: bursting tails are close to the Kitsune's P2 by idea | PASS | PASS | PASS: dark, solid, the face kept |

No FAIL is left on paper; 25 RISK cells remain, most of them THREAT on the objects and soft materials and CLARITY on
the busiest P3s. Those are exactly where the review found the first draft broke, so each is a named check for that
boss's artist and reviewer, not a pass.

### Rewritten in round 1 (each was a FAIL before)
- **Ember Throne**: a living throne of melted swords FAILED "not the top with more stuff": the Inferno already sits on
  that throne. Replaced by the Cinder Phoenix.
- **Blood Moon P3**: a briar wolf cage around a beating heart FAILED "distinct in the set": a ribcage with something
  inside is a crowded true form (cerberus, reaper, chimera, titan).
- **Hollow Road P2**: a pumpkin lit inside its wicker ribs FAILED the same crowded ribcage slot. Now its head turns
  round to a second face.
- **Last Train P3 and Storm Whale P3**: both were skeleton reveals (lightning X-ray, a bone train), the most crowded true
  form in the set.
- **Sands of Time P3**: white gold FAILED "distinct": gold divine P3 is crowded.
- **Surprise tally**: the first pass used "a body part is something else" six times and "many small things" four times.
- **Abilities**: an ordered build (mantis) duplicated the shrine fox's ordered offerings; two "count typed answers per
  block" ideas (train, crow) collided.

### Rewritten in round 2 (after the independent review, 2026-12-06)
- **Eight P1s where nothing happened** now act: quetzal hypnotises, sewergator surfaces with a chest, ghosttrain bursts
  from a tunnel, wickerhart sniffs at you, gatewalker strains at its chains, phoenix opens one eye, wreckcrab drags its
  wreck, geode rakes the ground; deathmoth drinks, chandelier fogs its glass, moonswallower bites.
- **P3s that went wide, faint or faceless** are now one big figure with the face kept: no scaffolding (mantis), arena
  (behemoth), jaws wider than the card (moonswallower), hands on the card's edges (gatewalker), cloud of tears
  (chandelier), petals (shrinefox), translucent engine (ghosttrain), smoke serpent (swarmkeeper), doorway (sleepwalker),
  tree (wickerhart), ring (quetzal), costume (sewergator), wings and gold (vitrail), second copy (silvermime), material
  swap (geode), dozens of eyes (gingerhouse).
- **Tree tops not repeated**: the sphinx's dial face, the swarmkeeper's scythe arms and the sleepwalker's black holes
  were dropped; the quetzal's stone no longer comes from a gaze.
- **One shadow reveal** (briarwolf); the sphinx's moved to its headdress.
- **Abilities**: six shared counters cut to two; near copies of live bosses replaced (sphinx scream, chandelier
  cycle, vitrail eyes and drums, mantis comb and the Horseman's road, deathmoth plates, gatewalker rally, crowshogun
  drums, gingerhouse gaze, sleepwalker clock, stormwhale tug); three answer-style abilities that rewarded choices
  replaced (sewergator, wickerhart, silvermime; and the review's own vitrail idea).
- **Name**: the Moon-Swallower's motif id is now `moonswallower`.

### Still weak (honest, for the artist and reviewer to watch)
- **Objects and soft materials** (chandelier, vitrail, curtain, gingerhouse, sleepwalker, silvermime, stormwhale): THREAT
  rests on faces, teeth and claws reading at panel size. The gingerhouse is the weakest; if its panel does not
  threaten, rethink it before drawing the rest of the objects (the review's test for the curtain applies to all).
- **Six dark leads** must pass the greyscale contact sheet.
- **Echoes of a tree top** kept on purpose and named: behemoth (lion and serpent), finalcurtain (strings), wickerhart
  (lit grin), phoenix (swords), shrinefox (bursting tails), sewergator (the Kingpin as a guest), briarwolf (the
  Matriarch as a shadow). Each must read as the apex's own thing on its panel, or change.
- **Busy P3s** (vitrail shards, mantis booms, geode wheel, sewergator roll, crowshogun P2 crows): organise into one
  mass with the face brightest, never simplify.
- **Abilities** are untested ideas; the pairs named in section 3 must feel like different games in the fight step, or
  one of each pair is replaced.
- This self-judgement is still the writer's own. Every concept gets its own independent review before its art starts.
