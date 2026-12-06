# Apex raid bosses: the ledger and 24 concepts (2026-12-06)

Step 1 of the process in [[2026-12-06-apex-raid-bosses]]: the distinctness ledger and one concept sheet per apex, judged
before any SVG is drawn. Built from the three angle files, CLAUDE.md's three starred raid art sections,
[[legends-art-guide]] (RAID BOSSES, The boss recipe, Raid boss voices), [[raid-art-lessons]], [[raid-bosses-plan]] ("The
owner's vision for the FIGHT"), `src/features/legends/families.js`, the `lg_famTree_` / `lg_famWhy_` / `lg_raidLore_`
strings, the 27 ability module headers, and the art itself: every current raid boss rendered on the real asset view
"Phase drawings" panel (`phasepanel.mjs`, port 3001) and the 40 Legends bosses rendered in Playwright's bundled
Chromium, all looked at.

These are concepts, not final designs. Each one still goes through the full RAID BOSSES process (artist, three rounds
of checkmarks, independent review, the coordinator's own panel) before the owner sees it.

**⭐⭐⭐ THE BIGGEST RULE, first in every brief that uses this sheet: EVERY PHASE IS INTERESTING.** Something HAPPENS in
every phase, and P2 and P3 each make the player think "WTF IS THAT THING". A phase that only adds fire, colour, horns,
a crown, a halo or size fails however clean it is.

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

Order = the plan's order (tops as they come in `RAID_ORDER`). Surprise types are named by letter; the key and tally are
in section 3. Every apex is bigger than its tree's top on the panel, faces the player, and keeps one anchor in every
phase. No two share a body plan, a main colour, an entrance movement or a mechanic.

---

### 1. The Noon Sphinx · `sphinx`
- **Tree**: The Sands of Time (top chronos; members clockwork the Brass Minotaur, desert the Sand Emperor).
- **Relationship**: the RULE made flesh: the Colossus keeps the hours, the Sphinx decides them.
- **Concept**: a sundial sphinx.
- **Anchor**: a colossal reclining sphinx of glazed turquoise faience and sandstone, lion body, a stern bored human face
  in a striped headdress with short bull horns curling from it (the Minotaur's, carved in faience), a tail ending in a
  gold scorpion stinger (the Sand Emperor's), a brass gnomon blade rising from its spine; slit eyes with hourglass
  pupils (Chronos's). Personality: bored, superior, unhurried.
- **P1, drags its shadow** (bored superiority): paws crossed, it lazily hooks one claw and drags its own long shadow
  across the floor like a clock hand. Idle: tail tip flicks, sand trickles off the shoulders, the lids half close.
- **P2, its shadow stands up** (menace): it rises onto its forelegs and the shadow peels off the floor behind it as a
  black bull-headed minotaur of gears and darkness, gripping the gnomon. **WTF (C)**: its shadow is a different
  creature, and the shadow moves first.
- **P3, stops the sun** (absolute, serene): it sits bolt upright, the sun pinned on the gnomon's tip so it casts NO
  shadow, eyes shut, every grain of sand around it hanging frozen mid-fall. **WTF (F)**: noon has no shadow; time has
  stopped around it.
- **Palette**: P1 turquoise faience, sandstone, lapis stripes, accent hourglass sand; P2 the same dimmed, a pitch-black
  shadow with ember eyes as the accent; P3 bleached white sandstone and turquoise, black-blue sky, no gold. Family
  accent: hourglass sand gold `#E8B04A` (small: pupils, stinger).
- **Silhouette**: P1 a long low horizontal; P2 a T (body low, the shadow tall behind); P3 a tall narrow pyramid (seated
  upright, gnomon spike, sun disc).
- **Not Chronos**: a beast lying down, not an armoured bust; faience turquoise, not brass; bored, not dutiful; no clock
  face anywhere.
- **Ledger row**: reclining beast · human face, two slit eyes, a closed straight mouth · turquoise / turquoise and black
  / white sandstone · the gnomon · entrance `lgShadowSweep`: a shadow sweeps around the card like a clock hand and the
  sphinx is lying where it passed · idle in tail, sand and lids.
- **Ability idea `longshadow`** (Long Shadow): every missed raid answer stretches its shadow one length (max 3, shown on
  the HUD); the next clean typed answer pins the shadow and deals +length, a choice or glancing answer pins it for half
  (at least 1). Chronos's "a miss comes back" plus the Minotaur's charge; no punishment, a miss sets up a comeback.
  Nearest existing: showman's plot twist (a meter jump); here each miss is its own stored strike.
- **Lore**: Long before the Colossus wound its first hour, the Noon Sphinx lay across the desert and decided when the sun
  could move. It has grown bored of deciding, and its shadow has started to decide for it.

### 2. The Weeping Chandelier · `chandelier`
- **Tree**: The Haunting (top banshee; member manor the Poltergeist).
- **Relationship**: the PLACE come alive: the great hall chandelier that hung over every drowned concert.
- **Concept**: a chandelier that mourns.
- **Anchor**: a huge tarnished pewter chandelier hanging on a chain from the top of the card: six curled candle arms, a
  crown draped with the Organist's black lace veil, crystal drops, and in its central glass globe a pale weeping face
  with heavy lids and a downturned mouth. The chain ends in the Poltergeist's iron shackle. Personality: mournful,
  patient, then frantic.
- **P1, sways** (mournful, sly): it turns slowly on its chain, candles guttering, wax running down the globe like tears;
  the face watches you through the glass. Idle: crystal drops swing and chime, candle flames flicker, one slow blink.
- **P2, drops and stands** (frantic): the chain snaps, it plunges and catches itself on its six candle arms like a
  spider, the globe face snarling up at you, wax dripping from the arms like claws. **WTF (K)**: it was never a lamp;
  it was waiting to walk.
- **P3, goes dark** (eerie, calm): every candle snuffs at once and in the dark the crystal drops light themselves: they
  were never glass but hundreds of tears hanging in the air in a chandelier's shape, the calm face at their centre.
  **WTF (J)**: the whole thing is made of tears.
- **Palette**: P1 pewter and candle amber on midnight navy; P2 pewter, wax white, accent hot candle orange; P3 navy
  dark with glowing pale aqua tears. Family accent: the Organist's teal-violet in the veil.
- **Silhouette**: P1 hanging from the top (a downward chandelier); P2 low and wide, standing on six arched arms (a
  spider); P3 a radiant tear-drop crown floating free, no chain.
- **Not the Banshee**: an object, not a woman; pewter and amber, not violet; no organ. A face in glass, not a scream bust.
- **Ledger row**: hanging construct, then six-legged · one face in a glass globe, two eyes, a mouth · pewter / pewter
  and wax / navy and aqua tears · the chain and shackle · entrance `lgChainLower`: lowered from the top in jerks on its
  chain, spins once, candles light one by one · idle in drops, flames, a blink.
- **Ability idea `sway`** (The Swing): it swings one way per raid answer, TOWARD you and AWAY in turn (the HUD shows
  which comes next). A right answer on a Toward swing deals +1; right answers on both swings of one sway (two in a row)
  bring it CRASHING for +2 and the swing starts over. Banshee call-and-response plus the Poltergeist's throws. Nearest
  existing: seraph's three-step cycle; here the cycle is two steps and pays a pair.
- **Lore**: The chandelier of Blackwood Manor hung over every concert the Organist ever played and caught every tear that
  rose from the hall. On the night of the flood it kept them all, and now it weeps them back.

### 3. The Window Saint · `vitrail`
- **Tree**: The Heavens (top ophanim; members seraph the Thousand-Eyed Judge, celestial the Fallen Seraph).
- **Relationship**: the THING they serve: the saint in the window every angel turns toward.
- **Concept**: a stained-glass saint.
- **Anchor**: a tall saint drawn as stained glass inside a pointed arch window: cobalt robes, amber hands, a calm long
  face of pale glass with closed eyes, black lead lines tracing every shape, a rose window behind its head as a halo
  (the Fallen Seraph's cracked halo, now leaded glass), six folded wings in its lead tracery (the Judge's). Personality:
  serene, condescending.
- **P1, blesses** (serene): it raises a glass hand in blessing and coloured shafts of light pour through its panes onto
  the floor. Idle: the light shafts drift, the rose window turns a notch, the glass glints.
- **P2, steps out of its window** (cold, uncanny): it climbs out of the frame, leaving a black hole in the arch, and as
  it turns one shoulder toward you it is paper-thin, its whole body a razor edge of glass. **WTF (T)**: it was a
  picture, and the picture is flat and sharp.
- **P3, pours** (terrible, radiant): its glass softens and runs upward out of the lead lines into a new shape, a molten
  glass angel rising with the six wings unfolded, the leaded face still calm at its centre, the lead tracery left
  standing behind like its old cage. **WTF (S)**: the saint melts and flows UP into what it really is.
- **Palette**: P1 cobalt glass, amber, ruby panes, lead black; P2 cobalt on black, the empty arch as the accent; P3
  white-hot molten glass shading to cobalt, accent ruby. Family accent: a thin halo gold in the rose window only (kept
  small; gold divine P3 is a crowded slot).
- **Silhouette**: P1 a tall pointed arch; P2 a narrow diagonal blade beside an empty arch; P3 a wide six-winged fan.
- **Not the Ophanim**: a figure with a face, not wheels; glass and lead, not photo realism; no great eye.
- **Ledger row**: framed figure, then a blade, then winged · a calm glass face, two closed eyes, a still mouth · cobalt
  / cobalt and black / molten white · the rose window halo · entrance `lgLeadDraw`: its lead lines draw themselves in,
  then the panes fill with colour pane by pane, then light pours through · idle in light shafts, rose window, glints.
- **Ability idea `panes`** (Leaded Panes): a right raid answer opens a pane (max 6), a miss closes one. At every phase
  line, and when the questions run out, the light pours through: 1 damage per open pane, and the panes stay. The
  Judge's weighing plus the Wheel's lit eyes. Nearest existing: ophanim (lit eyes pay at once); here the payout comes at
  the phase line.
- **Lore**: The Window Saint was set in the highest window of heaven so the angels would always have light to judge by.
  Once it learned that the light was its own, it stopped staying in the window.

### 4. The Girder Mantis · `mantis`
- **Tree**: The Forge (top titan; members junkyard the Scrap Titan, city the Neon Tyrant).
- **Relationship**: the SOURCE: the machine that built the Titan.
- **Concept**: a construction-crane mantis.
- **Anchor**: a towering praying mantis built of verdigris copper girders and lattice, hazard stripes on its forelimbs,
  crane hooks for claws, a crane cab for a head with two cold headlight eyes and welding mandibles, radio-mast antennae
  (the Neon Tyrant's), a car-hood shield on its thorax (the Scrap Titan's). Personality: patient, methodical,
  merciless.
- **P1, welds** (patient): it holds a half-built Titan helm in its hook claws and welds the seam with its mandibles,
  sparks spraying. Idle: the welding sparks, antennae twitch, a forelimb flexes.
- **P2, puts on the helm** (cold menace): it lowers the finished helm onto its own head and the cab vanishes inside it;
  the visor slit ignites with ITS headlight eyes. **WTF (I)**: the thing it was building was a face for itself.
- **P3, unfolds** (vast, triumphant): its limbs unfold and keep unfolding into scaffolding, girders and cranes around the
  whole card, the helmed head at the top like a crane cab. **WTF (D)**: the mantis was a building site, and it has
  built itself around you.
- **Palette**: P1 verdigris copper, hazard yellow, weld white; P2 the same with the iron-grey helm and orange visor as the
  accent; P3 verdigris lattice against night, hazard lights blinking. Family accent: molten forge orange.
- **Silhouette**: P1 a tall S of an insect with raised forelimbs; P2 the same body with a heavy square helm (top-heavy);
  P3 a wide lattice frame spanning the card.
- **Not the Titan**: an insect of lattice, not a plated humanoid; verdigris, not iron and orange; it builds, it is not
  built.
- **Ledger row**: insect construct · cab head, two headlight eyes, mandibles · verdigris / verdigris and iron / verdigris
  lattice · the half-built helm · entrance `lgCraneSwing`: swings in on a crane hook arc from the top corner, unfolds
  one joint at a time, plants · idle in sparks, antennae, forelimb.
- **Ability idea `scaffold`** (Scaffold): each right raid answer raises a level of scaffold (4 levels), a miss knocks the
  top level off; the 4th level lets you climb to its cab: the next right answer is a CAB STRIKE, +4 typed, +2 by choice,
  then the scaffold comes down. The Titan's armour broken by recall plus the Scrap Titan's welding. Nearest existing:
  swarmqueen's comb (fill with a drain); here it ends in a single cashed strike, not a burst.
- **Lore**: Nobody built the Girder Mantis; it built the Forge Titan, the scrap heap and half the neon city, one weld at a
  time. Lately it has started building something for itself.

### 5. The Briar Wolf · `briarwolf`
- **Tree**: Blood Moon (top vampire; member moonlit Moonfang).
- **Relationship**: the DEVOURER: the hunger both of them answer to, grown out of the thorns at the Matriarch's gate.
- **Concept**: a wolf of thorns.
- **Anchor**: a huge low wolf woven of black-green rose briar, thorns as fur, roses closed as buds along its spine, one
  pale silver eye and one blood-red eye (Moonfang's rage, the Matriarch's thirst), a crown of thorns twined round its
  brow (the Matriarch's). Personality: hungry, patient, elegant.
- **P1, prowls** (hungry, patient): it stalks low toward you under a blood moon, head lowered, a thorn-lined grin.
  Idle: buds sway on the spine, the tail of briar coils and uncoils, the ears flick.
- **P2, casts the wrong shadow** (menace): it rears and its moonlit shadow on the ground is a tall woman with bat wings,
  turning her head toward you before the wolf does. **WTF (C)**: its shadow is the Matriarch.
- **P3, stands up in bloom** (grand, terrible): every rose opens at once and it rises onto its hind legs, the briars
  draping off it into a full court gown of roses, a wolf's head held high and calm like a queen's. **WTF (W)**: the beast
  stands up and it is a lady.
- **Palette**: P1 briar black-green, moonlit silver rims, blood rose accent; P2 the same with a jet-black shadow and
  the red eye as accent; P3 black briar gown with blood roses opened, silver moonlight. Family accent: blood moon red.
- **Silhouette**: P1 a low crouched quadruped; P2 a low beast with a tall winged shape behind; P3 a tall upright figure
  with a wide gown base.
- **Not the Vampire**: a beast, not a queen bust; briar black-green, not crimson; never a bat demon.
- **Ledger row**: crouched quadruped, then upright · wolf head, two mismatched eyes, a thorn-toothed grin · black-green /
  black-green and jet / black and blood rose · the thorn crown · entrance `lgBriarGrow`: briars crawl in from both lower
  corners and knot into the wolf's shape, then the eyes open · idle in buds, briar tail, ears.
- **Ability idea `fullmoon`** (Full Moon): the moon waxes one step per raid answer, five steps shown on the HUD (new to
  full). On the FULL MOON question a right answer deals +3 (silver); a miss costs one extra heart, never the last. This
  is its ONE punishing mechanic, announced four answers ahead; the profile gives +1 heart for it. Nearest existing:
  gorgon's gaze (a marked question); here the marked question cuts both ways.
- **Lore**: Thorns grew around the Matriarch's gate for nine centuries, fed on everything that came to her door. Under the
  last blood moon they took a wolf's shape and went hunting on their own.

### 6. The Mosaic Serpent · `quetzal`
- **Tree**: The Serpent Temple (top gorgon; member jungle Vinecoil).
- **Relationship**: the SOURCE: the temple's god, the serpent every carving and every gaze was copied from.
- **Concept**: a mosaic plumed serpent.
- **Anchor**: a colossal coiled serpent whose scales are cinnabar vermilion and obsidian mosaic tiles, a ruff of long
  quetzal plumes round its head, a broad wedge head with one cocked brow and a hypnotic spiral eye (Vinecoil's), a jade
  stare that greys what it touches (the Gorgon's). Personality: proud, slow, ancient.
- **P1, basks** (proud, lazy): coiled on a temple stair, head resting on its own coils, tongue tasting the air, one eye
  open. Idle: the plume ruff rises and falls, the tongue flicks, the spiral eye turns.
- **P2, sheds its skin** (cold, wet menace): the mosaic skin splits and slides off in one piece, and the empty tile skin
  keeps moving on its own beside the raw new serpent of glossy obsidian. **WTF (I)**: the tiles were a skin it wore, and
  the skin is still alive.
- **P3, bites its tail** (serene, total): it swallows its own tail and becomes a great ring, a sun disc of mosaic with
  its head at the centre staring out. **WTF (P)**: it ate itself and became the temple's calendar.
- **Palette**: P1 cinnabar vermilion and obsidian, turquoise inlay; P2 glossy black serpent beside the pale tile shell,
  accent the jade stare; P3 vermilion ring with a turquoise core. Family accent: temple jade.
- **Silhouette**: P1 a low pile of coils with the head on top; P2 two shapes, coiled body and rearing skin; P3 a perfect
  ring.
- **Not the Gorgon**: an animal, not a woman with snake hair; vermilion and obsidian, not jade; no torn face.
- **Ledger row**: coiled serpent, then a ring · wedge head, one spiral eye showing, closed jaws, a tongue · vermilion /
  obsidian and shell / vermilion ring · the plume ruff · entrance `lgCoilUnwind`: spins in as a tight disc, uncoils in
  one sweep, rears · idle in ruff, tongue, eye.
- **Ability idea `ouroboros`** (Head and Tail): a ring of 8 tiles; a right raid answer moves its HEAD one tile toward its
  tail, a miss moves the TAIL one tile away; when the head catches the tail it bites itself for +4 and the ring resets.
  Vinecoil's coil plus the Gorgon's gaze turned back. Nearest existing: horseman's road (a race to a goal); here both
  ends move.
- **Lore**: Every snake in the jungle temple, Vinecoil and the Stone Gorgon among them, was carved from the memory of one
  serpent. It sheds a temple every thousand years, and the old one is still crawling.

### 7. The Arena Mammoth · `behemoth`
- **Tree**: The Beast Pit (top chimera; member savanna the Pride Tyrant).
- **Relationship**: the THING they feared: the war beast every champion of the old colosseum was thrown against.
- **Concept**: a colosseum war mammoth.
- **Anchor**: a colossal slate-grey war mammoth seen head-on, low brow plates, two huge ivory tusks capped in bronze,
  small furious eyes under one heavy V brow ridge, a lion's mane collar around its neck (the Pride Tyrant's), white war
  paint, saffron cloth. Personality: proud, furious, unstoppable.
- **P1, paws the sand** (impatient pride): head lowered, tusks forward, one forefoot scraping the arena floor, mane
  bristling. Idle: ears flap, the foot scrapes, breath puffs of dust from the trunk.
- **P2, uncoils its trunk** (vicious): the trunk lifts and it is a serpent with its own head and fangs, hissing at you
  from between the tusks. **WTF (L)**: its trunk is a snake (the Chimera's serpent).
- **P3, brings the arena** (roaring, triumphant): it rears and its back is the colosseum itself, tiers of stone and a
  roaring crowd riding on it. **WTF (D)**: the arena was on its back the whole time.
- **Palette**: P1 slate blue-grey hide, ivory, saffron cloth, white war paint; P2 the same with the serpent's venom green
  as the accent; P3 slate and sandstone tiers, saffron banners. Family accent: arena sand.
- **Silhouette**: P1 a wide low wedge with tusks; P2 the wedge with a tall S rising from its centre; P3 a tall rearing
  mass with a crenellated top.
- **Not the Chimera**: one head, one species, slate not tan; no ribs, no fire.
- **Ledger row**: head-on heavy quadruped · two small eyes under a V ridge, tusks, a hidden mouth · slate / slate and
  venom green / slate and sandstone · the bronze-capped tusks · entrance `lgArenaTurn`: backs in from the left side-on,
  then wheels round to face you in one ground-shaking turn · idle in ears, foot, trunk dust.
- **Ability idea `stampede`** (Stampede): a line of 5 steps between it and the arena wall; each right raid answer drives
  it back one step, a miss lets it advance one (never past the start); at the wall it slams for +3 and comes back to the
  centre. The Pride Tyrant's pride plus the Chimera's lunges. Nearest existing: leviathan's current (a level); here it is
  a tug with a wall.
- **Lore**: The old colosseum built its walls around one beast, and the Chimera's three champions were only the warm-up
  act. When the crowd went home, it carried the arena away on its back.

### 8. The Sewer Gator · `sewergator`
- **Tree**: The Sewers (top ratking; member sewer the Rat King).
- **Relationship**: the DEVOURER: the thing in the drains even the Kingpin pays.
- **Concept**: an albino sewer alligator.
- **Anchor**: a vast albino alligator, bone-white hide with chartreuse sewer slime, heavy brow plates, two pale gold
  slit eyes, a long jaw of yellowed teeth, coins stuck in its back scales like barnacles, one gold tooth (the Kingpin's).
  Personality: lazy, greedy, smug.
- **P1, lurks** (smug, patient): only its eyes, snout and the coin ridge rise from black sewer water; a rat sits on its
  snout like it owns the place. Idle: the eyes slide left and right, the rat's tail flicks, ripples spread.
- **P2, yawns** (greedy menace): its jaws swing wide and inside its mouth, on a heap of coins, sits the Rat King,
  grinning and waving. **WTF (V)**: the old rat lives in its mouth.
- **P3, stands up like a man** (grand, absurd, dangerous): it climbs out of the water and rises onto its hind legs in the
  Kingpin's velvet coat and ermine mantle, cane in its claw, gold tooth flashing. **WTF (W)**: the gator walks out
  wearing the boss's clothes.
- **Palette**: P1 albino bone, chartreuse slime, black water; P2 bone and the gold heap as the accent; P3 bone with
  plum velvet and ermine. Family accent: coin gold.
- **Silhouette**: P1 a flat line at the waterline with two bumps; P2 a huge V of open jaws; P3 a tall upright figure.
- **Not the Ratking**: a reptile, not a rat; albino white, not grey; the Kingpin appears only as its guest and its coat.
- **Ledger row**: low crocodilian, then upright · reptile face, two slit eyes, a long toothed jaw · bone / bone and gold /
  bone and plum · the cane (P3), the coin ridge · entrance `lgSurfaceRipple`: only its eyes rise out of a ripple, a held
  beat, then the whole head lunges up and splashes down · idle in eyes, rat tail, ripples.
- **Ability idea `jawking`** (King in the Mouth): typed answers strike the gator, choices strike the Rat King in its mouth
  (a small second bar of 6). Felling the king locks the jaw open: every typed right answer deals +1 for the rest of the
  fight. Both answer styles have a job, nothing hidden. Nearest existing: chimera's heads (aimed by a tap); here the
  answer style aims.
- **Lore**: Every rat in the city knows who the Kingpin pays his rent to. It sleeps under the drains on a bed of
  everything that ever fell down a grate, and lately it has been trying on the Kingpin's clothes.

### 9. The Final Curtain · `finalcurtain`
- **Tree**: The Theater (top puppeteer; members showman, stage the Grand Illusionist, carnival the Box King).
- **Relationship**: the PLACE come alive: the curtain every act was performed for; it has watched every show and wants
  one.
- **Concept**: the curtain that eats.
- **Anchor**: a towering wraith whose body is heavy plum velvet curtain folds, gold tassel cords, a gilded proscenium
  arch for shoulders and brow, ONE huge amber eye, two white gloves (the Impresario's). Personality: amused, patient,
  grand. (Adapted from the art angle's sketch.)
- **P1, peeks** (sly, playful): it holds itself shut with one glove and peers through the gap with its eye, a strip of
  grin below. Idle: the hem sways, the eye narrows and widens, a tassel swings.
- **P2, opens wide** (manic, hungry): it throws itself open and there is no body behind it: its chest is a stage whose
  footlights are teeth, its red carpet a tongue rolling out at you, the Box King's spring bouncing a cracked comedy
  mask where a heart would be. **WTF (L)**: its chest is a stage and the stage is a mouth.
- **P3, takes its bow** (grand, terrible): it bows deep, velvet spread into a cape, and its face lifts off on the
  Marionettist's strings to show nothing beneath but one blinding spotlight. **WTF (E)**: the face was a mask on strings
  and under it is the light that made everyone perform.
- **Palette**: P1 plum velvet, antique gold, amber eye; P2 plum, black stage, footlight yellow, accent carpet red; P3
  plum and gold with a white spotlight core. Family accent: theater gold trim.
- **Silhouette**: P1 a tall closed column; P2 a wide open V with a dark centre; P3 a low wide bowing fan with a bright
  point above.
- **Not the Puppeteer**: cloth, not a skull spider; plum, not red curtains with black; one eye in velvet, not a mask over
  a stage. Off the Showman's crimson.
- **Ledger row**: cloth wraith · one amber eye, a grin strip, then a spotlight · plum / plum and black / plum and white
  light · the white gloves · entrance `lgCurtainRise`: rises from the floor like a theater curtain lifting (top edge
  first), the eye opening last · idle in hem, eye, tassel. (The one-great-eye slot is crowded: the eye is velvet and
  amber, never an iris on a sphere, and P3 replaces it with a light.)
- **Ability idea `acts`** (Three Acts): every phase is an act with three cue questions marked ahead on the HUD (every
  third raid question); a right answer on a cue earns a bow (+1); all three cues of one act right is a STANDING OVATION,
  +3 at the phase line. Nearest existing: gorgon's gaze (marked questions); here the reward is for the whole act.
- **Lore**: The curtain of the old theater has watched every show the Illusionist, the Impresario and the Marionettist
  ever put on. It has finally decided it would rather be the show.

### 10. The Last Train · `ghosttrain`
- **Tree**: The Pale Ride (top reaper; member frontier the Revenant Rider).
- **Relationship**: the THING they serve: the train every soul rides out on; the Rider was its first passenger.
- **Concept**: a ghost locomotive.
- **Anchor**: a soot-black steam locomotive seen head-on, its smokebox front a skull face with ONE round headlight eye
  and a cowcatcher of ribs like teeth, a tall stack venting mint ghost steam, the Rider's flat hat brim as the cab roof,
  the Reaper's soul lantern hanging from the front. Personality: patient, punctual, final.
- **P1, idles at the station** (ominous, patient): it stands at the platform hissing steam, the lantern swinging, the
  headlight dim. Idle: steam puffs from the stack, the lantern swings, the pistons twitch.
- **P2, rears up its carriages** (rising dread): the carriages behind it lift off the rails and coil up over the engine
  like a centipede's body, every window lit with a soul. **WTF (X)**: the train was far longer than it looked, and it
  bends like a living thing.
- **P3, goes through** (serene, terrible): it charges at you and turns translucent, a ghost of iron through which you
  see the lit carriages of passengers riding inside its boiler like a lantern. **WTF (Q)**: you can see the souls
  riding inside it.
- **Palette**: P1 soot black, brass rims, mint ghost steam; P2 the same, window yellow as the accent; P3 translucent
  black-green with mint light inside. Family accent: soul lantern ice blue.
- **Silhouette**: P1 a squat square head-on block with a tall stack; P2 a tall arch of carriages over the block; P3 the
  block bigger and glowing, see-through.
- **Not the Reaper**: a machine, not a robed skeleton; black and mint, not navy and bone; no scythe; its "true form" is
  passengers, not a skeleton (crowded slot avoided).
- **Ledger row**: vehicle head-on, then a coiled vehicle · skull smokebox, one headlight eye, a rib cowcatcher · black /
  black and lit windows / translucent mint · the soul lantern · entrance `lgTrainArrive`: approaches head-on with a
  rhythmic chug shake, brakes with a forward lurch and a recoil · idle in steam, lantern, pistons.
- **Ability idea `souls`** (Passengers): every missed raid answer boards a soul (max 4, shown); every attack you BLOCK
  frees every boarded soul, each dealing +1. Misses become fuel for the comeback that the fight already brings back.
  Nearest existing: vampire's wards (a streak bursts on a hit); here misses load and a blocked attack fires.
- **Lore**: Every soul the Reaper harvests has to get somewhere, and the Revenant Rider was the first to buy a ticket.
  The Last Train has never once been late.

### 11. The Hermit Wreck · `wreckcrab`
- **Tree**: The Living Isle (top leviathan; members mountains the Wandering Peak, pirate Captain Dreadtide).
- **Relationship**: the SCAVENGER: it lives in what the island sank.
- **Concept**: a shipwreck hermit crab.
- **Anchor**: a colossal hermit crab of coral salmon and barnacle grey, two huge mismatched claws (one crushing, one
  slicing), stalk eyes with a tortoise's heavy stone lids (the Wandering Peak's), mouthparts like a beard of barnacles, a
  rusted anchor chain hanging from one claw (Dreadtide's). Personality: shy, then furious.
- **P1, hides** (wary, sly): it sits inside a sunken galleon hull on the reef, only its claws and stalk eyes peeking out
  of the gun ports. Idle: the eyes swivel, a claw taps, bubbles rise.
- **P2, stands up in its ship** (bold, heavy): it rises and lifts the whole galleon on its back as its shell, the masts
  and torn ghost sail towering over it. **WTF (I)**: the wreck is the shell it wears.
- **P3, takes flight** (grand, impossible): the galleon splits down the keel and the two halves swing open like wings,
  and the crab lifts off the reef on them, claws raised. **WTF (O)**: its shell splits into wings.
- **Palette**: P1 coral salmon, barnacle grey, dark sea; P2 the same with the ghost sail's pale green as the accent; P3
  coral with the two wooden hull wings, sea glass glow. Family accent: drowned sea teal.
- **Silhouette**: P1 a low horizontal hull with claws; P2 a tall triangle of masts over the crab; P3 a wide spread of two
  hull wings.
- **Not the Leviathan**: an animal with claws, not a face-on island; coral, not teal; no throat.
- **Ledger row**: crab, then crab with wings · stalk eyes, barnacle mouth · coral / coral and sail green / coral and wood
  · the anchor chain · entrance `lgSideScuttle`: scuttles in sideways from the right in short jerky steps, stops, raises
  both claws · idle in eyes, claw tap, bubbles.
- **Ability idea `lowtide`** (Low Tide): the tide turns every 3 raid answers (shown ahead). At LOW tide it is out of its
  shell: right answers deal +1. At HIGH tide it hides: a blocked attack deals +2. Nearest existing: seraph's verdicts (a
  cycle of marks); here each tide favours a different kind of answer.
- **Lore**: When the Waking Isle sank Captain Dreadtide's fleet, something small moved into the biggest wreck. It is not
  small any more, and it is looking for a bigger shell.

### 12. The Death's-Head Moth · `deathmoth`
- **Tree**: The Crypt (top lich; members graveyard the Mourning King, library the Ink Grimoire).
- **Relationship**: the DEVOURER: it eats what is forgotten, pages and memories alike.
- **Concept**: a book-eating moth.
- **Anchor**: a colossal moth seen from the front, wings of parchment printed with lines of ink text and a drop cap,
  furred thorax with a pale skull pattern, feathered antennae, small dark real eyes, a coiled proboscis, the Mourning
  King's crooked crown resting on its head. Personality: quiet, hungry, scholarly.
- **P1, rests** (still, watchful): it rests on a stack of books with its wings folded back, the skull on its thorax
  facing you; the proboscis drinks from an open page. Idle: antennae sway, the proboscis curls, dust falls from a wing.
- **P2, opens its eyespots** (alarming): it spreads its wings and the two big eyespots printed on them blink open as real
  eyes, the Grimoire's slit eye in each. **WTF (L)**: the markings on its wings were eyes.
- **P3, speaks with its back** (serene, final): the skull pattern on its thorax opens its jaw and speaks, its sockets
  lighting; the moth bows its small head and the skull rises: the pattern is the real face and the moth is its crown.
  **WTF (Y)**: its markings are its real face.
- **Palette**: P1 parchment sepia, ink black, bone; P2 the same, accent the slit eyes' violet; P3 sepia with soul-blue
  light in the skull. Family accent: phylactery green, small.
- **Silhouette**: P1 a narrow triangle of folded wings; P2 a wide spread of two wings; P3 the spread with the head
  dropped and a skull shape rising above centre.
- **Not the Lich**: an insect, not a robed skeleton; sepia, not purple and green; no throne. The skull is a pattern, not
  a ribcage true form.
- **Ledger row**: winged insect frontal · small real eyes, then wing eyes, then a skull pattern face · sepia / sepia and
  violet / sepia and soul blue · the book stack, the crooked crown · entrance `lgFlutterLand`: flutters in on an erratic
  zigzag of short wingbeats, lands, folds its wings · idle in antennae, proboscis, dust.
- **Ability idea `eyespots`** (Eyespots): two eyespots; a clean typed answer closes one; both closed and it is BLIND for
  the next 2 raid answers: right answers deal +2 each, then the spots open. Choices never close a spot but are never
  punished. The Grimoire's eye plus the Mourning King's grief for what was forgotten. Nearest existing: titan's plates
  and opening; here it is two spots and a short blind window.
- **Lore**: The Lich sealed everything he forgot inside his phylactery, and the Ink Grimoire kept everything he wrote. The
  moth has been eating both, page by page, and it remembers all of it.

### 13. The Wicker Hart · `wickerhart`
- **Tree**: The Hollow Road (top horseman; members garden the Flytrap Queen, forest the Elder Hart).
- **Relationship**: the THING they fed: the harvest effigy the hollow raised every autumn.
- **Concept**: a harvest effigy stag.
- **Anchor**: a towering standing stag woven of bleached wicker and straw, huge antlers of bound branches hung with moss
  (the Elder Hart's), flytrap leaves woven into its chest like a breastplate (the Flytrap Queen's), a calm carved stag
  face with two knot-hole eyes. Personality: silent, patient, two-faced.
- **P1, stands watch** (silent): it stands at a crossroads under a harvest moon, head high, straw tufts stirring.
  Idle: straw tufts flutter, the antler moss sways, a slow head turn.
- **P2, turns its head round** (sly, horrible): its head swivels all the way round and on the back of its head is a
  carved pumpkin face grinning, lit from within. **WTF (BB)**: it has a second face on the back of its head.
- **P3, takes root** (vast, calm): its legs sink and split into roots, its body stretches up into a hollow tree with the
  antlers as branches and lit pumpkin lanterns hanging from them, the carved face in the trunk. **WTF (D)**: the stag
  becomes the hollow itself.
- **Palette**: P1 bleached straw, moss green, dusk violet; P2 straw with the pumpkin's orange as the accent; P3 straw and
  bark, lanterns orange in a violet dusk. Family accent: lantern orange.
- **Silhouette**: P1 a tall standing quadruped with wide antlers; P2 the same with the head reversed and lit; P3 a tall
  tree trunk with a broad canopy of antlers.
- **Not the Horseman**: no rider, no horse; straw, not purple and blue; the pumpkin is a second face, not a lantern in a
  hand.
- **Ledger row**: standing quadruped, then a tree · stag face with knot eyes, then a carved pumpkin face · straw / straw
  and orange / straw and bark · the antlers · entrance `lgAntlerPeek`: slides in half hidden behind its own antlers,
  holds with only the antlers showing, then steps fully in · idle in straw, moss, head turn.
- **Ability idea `crossroads`** (Crossroads): every 3rd raid question is a fork, marked ahead. The answer STYLE picks the
  road: typed takes the bridge (+2 if right), choices take the field (no bonus, but a miss there costs no heart). The
  learner chooses with the existing per-question toggle; no new button. Nearest existing: none use the answer style as a
  path choice.
- **Lore**: Every autumn the hollow wove a stag of straw to stand at the crossroads and keep the hungry things fed. One
  year nobody burned it, and it has been standing there ever since, facing both ways.

### 14. The Walking Gate · `gatewalker`
- **Tree**: The Last Gate (top cerberus; member underworld the hound of the Ashen Gate).
- **Relationship**: the THING they guard: the gate itself, which never needed a dog.
- **Concept**: a gate that walks.
- **Anchor**: a colossal iron portcullis gate in a rust-iron arch, ember light through the bars, a stern stone face
  carved on the keystone with one V brow ridge and a shut mouth, the hounds' spiked collars as the hinges, a chain
  across it ending in the key Cerberus wore. Personality: stern, absolute, slow.
- **P1, bars the way** (stern, immovable): it stands shut, chains drawn tight, the keystone face glaring down at you.
  Idle: embers drift through the bars, the chain sways, the keystone eyes narrow.
- **P2, steps out of the wall** (shocking, heavy): its gateposts tear out of the rock as two legs and it takes a step
  toward you, dust pouring off it. **WTF (K)**: the gate was a creature all along.
- **P3, splits open** (final, grand): its two doors split apart and swing out as huge iron hands gripping the card's
  edges, the keystone face pulled forward between them, a stair of embers falling away behind. **WTF (O)**: the gate
  splits into hands.
- **Palette**: P1 rust iron, stone grey, ember orange; P2 the same with dust brown as the accent; P3 rust iron hands,
  ember light. Family accent: hellfire ember.
- **Silhouette**: P1 a tall rectangle with an arched top; P2 an arch on two legs, one forward; P3 a wide shape with two
  hands at the edges and a face in the centre.
- **Not Cerberus**: architecture, not a hound; rust, not black; one face, not three heads; no ribcage gate (crowded slot
  avoided).
- **Ledger row**: architecture, then a two-legged arch, then hands · keystone face, two eyes, a shut mouth · rust / rust
  and dust / rust and ember · the key on the chain · entrance `lgGateSlam`: two halves slide together from left and
  right and slam shut, dust bursting · idle in embers, chain, eyes.
- **Ability idea `keystone`** (Three Bars): its gate has three bars; each bar breaks on TWO right raid answers in a row; a
  miss breaks nothing and only resets the pair; all three bars broken opens the gate for +4 and the bars reforge.
  Cerberus's three locks plus the Ashen Gate's chains. Nearest existing: cerberus (three different deeds); here every
  bar needs the same pair.
- **Lore**: Cerberus guarded the Last Gate for an age before anyone noticed the gate was guarding him. It has decided it
  does not need a dog.

### 15. The Storm Whale · `stormwhale`
- **Tree**: The Thunderhead (top tempest; member sky the Storm Wyvern).
- **Relationship**: the SOURCE: the storm itself, which the Storm King only borrows.
- **Concept**: a whale of storm cloud.
- **Anchor**: a colossal sky whale swimming through cloud, bruise violet-grey hide with rain streaming off its fins,
  baleen of crackling white lightning, one wise heavy-lidded eye with a white hot spot, the Storm Wyvern's lit cloud
  wings as its pectoral fins, Zeus's laurel of gold leaves caught in its barnacles. Personality: ancient, vast,
  indifferent.
- **P1, swims and sings** (vast calm): it glides through the clouds mouth half open, rain falling from it, singing.
  Idle: the fins stroke slowly, the lightning flickers in the baleen, the eye blinks.
- **P2, rolls over** (wrong, disorienting): it rolls belly-up and the rain falls UPWARD off its back, lightning striking
  up from its belly into the sky. **WTF (G)**: gravity around it turns over.
- **P3, peels open** (serene, blinding): its storm-grey hide peels back like a fruit and inside is clear blue sky and
  sunlight, the whale's shape drawn in daylight with lightning for veins. **WTF (B)**: inside the storm is calm sky; it
  turns inside out.
- **Palette**: P1 bruise violet-grey, rain silver, electric white; P2 the same, accent the upward lightning; P3 clear sky
  blue, white, lightning yellow veins. Family accent: thunder yellow.
- **Silhouette**: P1 a long horizontal body crossing the card; P2 the same upside down with spikes of lightning rising;
  P3 a split open shape with a bright core.
- **Not Tempest**: an animal, not a muscular man; violet-grey, not navy and gold; no dragon.
- **Ledger row**: flying whale side-on · one big eye showing, a baleen mouth · violet-grey / violet-grey, upside down /
  sky blue · the lightning baleen · entrance `lgSkySwim`: glides in from the top left on a long S curve like swimming,
  the tail sweeping last · idle in fins, baleen light, eye.
- **Ability idea `barometer`** (Barometer): a needle from 0 to 6, starting at 3; each right raid answer drops the pressure
  one notch, each miss raises it one. At 0 the storm breaks on it for +3; at 6 it sounds and hides you in rain: your
  next miss costs no heart. Then the needle returns to 3. Both ends help: no punishment. Nearest existing: leviathan's
  current (one direction pays); here both ends do something.
- **Lore**: Zeus calls the thunder his, but it was singing over Olympus long before he climbed it. The Storm Wyvern
  learned to fly by following it.

### 16. The Sleepwalker · `sleepwalker`
- **Tree**: The Deep Dream (top void; members dreamer, ocean the Tidewalker, dream the Nightmare Weaver, fungal the
  Sporelord).
- **Relationship**: the DEVOURER: everything asleep in the drowned city is dreaming it, and it has started to walk.
- **Concept**: the dream, walking. (Adapted from the art angle's sketch.)
- **Anchor**: a vast drifting jellyfish bell for a head with a calm, eyes-closed human face pressed into its surface,
  gill pleats under the bell (the Sporelord's), a fringe of long tentacles ending in gentleman's gloves (the
  Tidewalker's), thin silver threads trailing from them (the Weaver's). Personality: dreamy, gentle, unstoppable.
- **P1, sleepwalks** (eerie calm): eyes shut, it drifts toward you with two gloved tentacles reaching forward, feeling the
  air. Idle: the gill pleats pulse in light, the fringe trails, the lips murmur.
- **P2, drinks itself** (horror, pulling): its eyes snap open and they are two small black holes, pulling its own threads
  and tentacles spiralling into them. **WTF (P)**: its eyes are swallowing its own body.
- **P3, turns inside out** (serene, vast): the bell flips like an umbrella in a gale, the gills fan open into a radiant
  cap behind its head, and where its face was there is a calm lit doorway onto stars. **WTF (B)**: the creature is a
  door, and it has opened.
- **Palette**: P1 milky lilac bell, mint bioluminescence, deep navy sea; P2 the same darkened to indigo with acid lime
  spore light as the accent; P3 pearl and violet with a star-white core. Family accent: void pink, small.
- **Silhouette**: P1 a dome over long trailing lines; P2 the dome with two dark spirals pulling the lines inward; P3 an
  inverted cup fanned wide around a bright doorway.
- **Not the Void or the Dreamer**: a soft-looking bell that is still a threat by scale and by the reaching gloves; lilac,
  not black and pink or green; closed human eyes, not one great eye or many eyes.
- **Ledger row**: floating bell with a fringe · a human face, closed eyes, then two black holes · lilac / indigo / pearl
  and violet · the gloves · entrance `lgDriftIn`: drifts in from far away small and blurred, sharpening as it reaches you,
  the bell pulsing twice · idle in pleats, fringe, lips.
- **Ability idea `drift`** (Drift): it drifts one step closer with every raid answer (5 steps, shown); at arm's reach the
  next question is its GRASP, marked: a right answer deals +3 and pushes it back to the start; a miss pushes it back
  halfway, nothing more. Nearest existing: horseman's road (you ride toward a goal); here the boss comes to you whatever
  you do.
- **Lore**: The Sleeper dreams, and its dreams dream too, all the way down. At the bottom of the drowned city one of them
  got up and started walking toward whoever is still awake.

### 17. The Crow Shogun · `crowshogun`
- **Tree**: The Warlords (top berserker; members dojo the Oni Warlord, castle the Dread Knight).
- **Relationship**: the THING that follows every army: what eats the battlefield after.
- **Concept**: a warlord of crows.
- **Anchor**: a tall crow-headed warlord seen as a bust, iridescent blue-black feathers, a long hooked beak, sharp bone
  white eyes under a black V crest, the Oni's o-yoroi plates laced with red cord on its shoulders, the Dread Knight's
  torn cape as its folded wings. Personality: cold, patient, scavenging. (A bust, chosen on purpose: the warlords are
  all busts and their apex should loom at the same scale; the bird head and plumage keep it off the human-bust slot.)
- **P1, watches the field** (cold patience): perched on a broken spear standard, wings folded like a cloak, head cocked
  at you. Idle: head twitches, feathers ruffle, the beak clicks.
- **P2, bursts into crows** (chaos): it explodes into a flock that wheels round the card and reforms half-built, its body
  still made of flying birds. **WTF (J)**: it was a flock pretending to be a man.
- **P3, lifts its helm** (dread, still): whole again in the Dread Knight's black plate, it lifts its kabuto and there is
  no head underneath, only a hole full of beating wings and one red eye looking out. **WTF (E)**: nothing is inside the
  helm.
- **Palette**: P1 blue-black with bone white and war red cord; P2 the same scattered against a pale sky, accent red;
  P3 black plate, blue-black wings, one red eye. Family accent: war red.
- **Silhouette**: P1 a narrow vertical on a pole; P2 a wide ragged cloud; P3 a broad armoured bust with a raised helm.
- **Not the Berserker**: a bird, not a horned man; blue-black, not red and fire; it never rages, it waits.
- **Ledger row**: armoured bird bust · crow head, two white eyes, a hooked beak · blue-black / blue-black scattered /
  black plate · the spear standard · entrance `lgThreeHops`: hops in from the side in three heavy hops, ruffles, turns
  its head to you · idle in head, feathers, beak.
- **Ability idea `formation`** (Formation): raid answers march in blocks of four; at the end of each block the volley
  pays for the TYPED right answers in it: 2 = +1, 3 = +2, 4 = +4. Choices and misses cost nothing extra. Nearest
  existing: tempest's measure (pays per lit drum); here it pays only for typed recall and grows faster.
- **Lore**: Every army the Last Warlord led left a field behind, and something was always waiting to eat it. The Crow
  Shogun has followed the Oni and the Dread Knight to every war and never once lost one.

### 18. The Cinder Phoenix · `phoenix`
- **Tree**: The Ember Throne (top inferno; member volcano Pyrewyrm).
- **Relationship**: the SOURCE: the fire bird whose ash the volcano was built on.
- **Concept**: a dead phoenix of swords.
- **Anchor**: a huge bird slumped on the Cinder Monarch's nest of melted swords, ash-grey plumage, a long hooked beak,
  heavy lids, a crest of three long ash plumes, the Pyrewyrm's swept obsidian horns. Personality: weary, proud, ancient.
- **P1, lies dead** (eerie stillness): it lies slumped and grey over the nest, eyes shut, a few embers glowing in its
  ash. Idle: ash drifts off the plumes, one ember pulses, the crest stirs.
- **P2, opens its sword wings** (sudden menace): it lurches up and spreads its wings and they are the throne's swords,
  hundreds of melted blades as feathers, the nest rising WITH it as its wings. **WTF (M)**: what it was lying on is its
  body.
- **P3, hatches out of itself** (rebirth, terrible): its ash body cracks like an eggshell and a white-hot newborn head
  bursts out, naked and enormous-eyed, beak open, the sword wings still spread. **WTF (AA)**: the bird was its own egg.
- **Palette**: P1 ash grey, ember orange, black; P2 ash grey and sword steel, accent white-hot edges; P3 white-hot core,
  ash shell, sword steel. Family accent: ember orange.
- **Silhouette**: P1 a low slumped mound; P2 a huge wide V of blade wings; P3 the V with a tall bright head rising from a
  cracked centre.
- **Not the Inferno**: a bird, not a dragon; ash grey and steel, not black and orange; it starts DEAD and cold. Its P3 is
  a hatching, not "more fire".
- **Ledger row**: slumped bird, then winged · hooked beak, shut eyes, then huge newborn eyes · ash / ash and steel /
  white-hot and ash · the sword nest · entrance `lgAshSettle`: falls as a cloud of ash that settles onto the nest and
  hardens into the bird · idle in ash, ember, crest.
- **Ability idea `ashfall`** (Sword Feathers): every 3rd right raid answer melts a sword feather off its wing and it falls
  into YOUR hand: the next right answer deals +2. Feathers do not stack beyond one. Nearest existing: moonmaw's moons
  (a delayed impact that lands anyway); here the bonus needs a right answer.
- **Lore**: The volcano is a pile of ash, and the ash was once a bird. Every knight the Cinder Monarch melted went into its
  nest, and the bird has been waiting for enough of them to hatch.
- **Rewritten**: the first concept for this tree was a living throne of melted swords; the ledger showed the Inferno
  already sits on that throne, so it would have been "the top's prop with legs". Replaced.

### 19. The Swarm Keeper · `swarmkeeper`
- **Tree**: The Hive (top swarmqueen; member hive the Hive Queen).
- **Relationship**: the THING they serve: the keeper of every hive.
- **Concept**: a beekeeper made of bees.
- **Anchor**: a tall gaunt beekeeper in a smoke-grey canvas suit and a wide-brimmed veiled hat, long gloved hands, a
  brass smoker held in one, honeycomb frames slung at the belt, a jewelled carapace brooch (the Hive Queen's crown).
  Personality: calm, careful, utterly cold. (A humanoid figure, framed to the waist: tall and narrow, never the bust
  slot's head and shoulders.)
- **P1, tends the hive** (calm): it lifts a dripping frame out of the comb with one hand and puffs smoke from the
  smoker with the other, bees crawling calmly over its sleeves. Idle: the smoke drifts, bees crawl, the veil sways.
- **P2, lifts the veil** (dread): it raises the veil and there is no face, only a dark hollow humming with bees and
  two amber points of light. **WTF (E)**: there is no beekeeper inside.
- **P3, lets go of the smoker** (terrible, serene): the suit hangs empty as the smoke from the smoker coils into a vast
  smoke serpent with the Empress's scythe arms, the brass smoker its glowing heart. **WTF (M)**: the smoker was the
  real creature.
- **Palette**: P1 smoke grey, canvas cream, honey amber; P2 grey with the dark hollow and amber lights as the accent;
  P3 grey smoke with brass and honey glow. Family accent: honey amber.
- **Silhouette**: P1 a tall narrow figure with a wide hat brim; P2 the same with the veil raised into a dark oval; P3 a
  wide coiling smoke shape over a limp suit.
- **Not the Swarmqueen**: a keeper, not a wasp; grey and cream, not amber and black; no comb arch.
- **Ledger row**: tall figure, then a smoke serpent · veiled, then no face with two lights · grey / grey and amber / grey
  smoke and brass · the brass smoker · entrance `lgSmokeClear`: a puff of grey smoke fills the card and clears from the
  centre outward, it already standing there · idle in smoke, bees, veil.
- **Ability idea `smoke`** (Calm the Swarm): each right raid answer puffs smoke (calm 0 to 3); at 3 the swarm sleeps:
  the next attack that returns costs no heart if missed and deals +2 if blocked, then the calm starts over. Protective,
  for a big profile. Nearest existing: vampire's wards (take a heart and burst); here the calm only covers an attack.
- **Lore**: Somebody has to look after the Hive Empress, and nobody remembers who the keeper was before the bees moved
  in. It still does its rounds every morning.

### 20. The Moon-Swallower · `rahu`
- **Tree**: The Eclipse (top moonmaw; member space the Roost Moon).
- **Relationship**: the DEVOURER: what every eclipse is; the Strix only wears the moon, this one eats it.
- **Concept**: a head that eats moons.
- **Anchor**: a huge demon head with no body, copper skin, a heavy carved brow, a crown of black feathered horns curving
  back (the Roost Moon's ear tufts, carved in bronze), wide amber eyes, a fanged grin holding a silver moon in its teeth.
  Personality: gleeful, greedy, enormous.
- **P1, holds the moon in its teeth** (gleeful): it floats grinning with the moon between its fangs, eyes on you.
  Idle: the moon glints, the brow lifts, the horns' feathers stir.
- **P2, swallows it** (shocking): it gulps the moon down and the moon rolls out from under its chin: it has no body, only
  a cut neck the light falls straight through. **WTF (A)**: there is nothing below the head.
- **P3, opens its jaws over the sky** (vast, devouring): it opens its jaws wider than the card and the starry sky behind
  is the roof of its mouth, the stars its teeth, the moon on its tongue. **WTF (H)**: the night sky was inside its
  mouth.
- **Palette**: P1 copper skin, silver moon, deep blue-black sky; P2 copper with the falling moon's silver as the accent;
  P3 copper rim around a star-filled black mouth. Family accent: eclipse silver.
- **Silhouette**: P1 a round head with a disc in its mouth; P2 a head with a disc falling below; P3 a huge open jaw
  framing the card.
- **Not the Moonmaw**: a demon head, not an owl; copper, not navy; it eats the moon, it is not the moon.
- **Ledger row**: floating head · two eyes, carved brow, a fanged grin · copper / copper and silver / copper and starry
  black · the silver moon · entrance `lgMoonBite`: a full moon slides across the card, is bitten away in arcs, and the
  head is revealed behind the bite · idle in moon glint, brow, horn feathers.
- **Ability idea `swallow`** (Swallowed Moon): right raid answers push the moon down its throat, four steps shown; the
  4th pushes it out through the cut neck and it falls on its own head for +3. A miss moves nothing back. A charge with no
  drain, so a careful slow run still pays. Nearest existing: swarmqueen's comb (fills, a miss drains); here nothing
  drains.
- **Lore**: The Roost Moon raised a strix to wear the moon as a face; this one only wanted to eat it. It has swallowed the
  moon a thousand times and never kept it down, because it has nowhere to keep it.

### 21. The Geode Pangolin · `geode`
- **Tree**: The Prism Brood (top hydra; member crystal the Prism Hydra).
- **Relationship**: the SOURCE: the mother the brood hatched from.
- **Concept**: a pangolin full of crystal.
- **Anchor**: a huge pangolin armoured in rough basalt-grey scale plates, a long armoured tail, heavy claws, a narrow
  snout with a smug half-lidded eye and a cocked brow ridge (the Prism Hydra's insufferable look), the underside of every
  plate cut amethyst. Personality: smug, protective, slow to anger.
- **P1, curls up** (smug, guarded): it lies curled into a stone ball with only its snout and one eye peeking out over its
  tail. Idle: the eye opens and half closes, the tail tip taps, a pebble rolls off.
- **P2, unrolls** (protective fury): it unrolls and rears and its belly pouch is a cracked geode full of hatching crystal
  hydra heads, snapping at you. **WTF (V)**: the brood lives inside it.
- **P3, flips its plates** (radiant, proud): every plate turns over and it stands armoured in raw amethyst crystal
  throwing rainbow light, the old basalt now only the lining. **WTF (B)**: it turned itself inside out.
- **Palette**: P1 basalt grey with faint amethyst at the plate edges; P2 basalt and the amethyst geode as the accent;
  P3 amethyst and rose quartz with prism light. Family accent: amethyst.
- **Silhouette**: P1 a ball; P2 an upright S with an open belly; P3 a tall spiky crystal shape.
- **Not the Hydra**: one head, a mammal, not a sea serpent; grey then amethyst, not slate blue; the heads are its babies,
  not its necks.
- **Ledger row**: ball, then rearing quadruped · narrow snout, one smug eye showing · basalt / basalt and amethyst /
  amethyst · the geode pouch · entrance `lgRollIn`: rolls in as a stone ball from the left, bounces once, unrolls ·
  idle in eye, tail tip, pebble.
- **Ability idea `facets`** (Facets): each clean typed raid answer cuts a facet (max 3); a miss chips one off; at 3
  facets the next right answer of ANY kind refracts through them for +3 and the stone goes rough again. Nearest
  existing: titan's plates (typed recall breaks, then an opening); here typed answers build and any right answer cashes.
- **Lore**: The Prism Hydra's three heads hatched from one geode, and the geode had a mother. She carries the rest of the
  brood in her belly and she does not like you looking.

### 22. The Silver Mime · `silvermime`
- **Tree**: The Mirror Court (top kaleido; members mirror the Shattered Doppel, arena the Shadow Champion).
- **Relationship**: the THING behind every reflection: the one that copies.
- **Concept**: a mime behind the glass.
- **Anchor**: a tall gaunt mime with a chalk-white face and black diamond eye paint, a silver mirrored skullcap, long
  black-gloved fingers, a striped jet and white body, the Doppel's crescent grin of glass teeth, the Shadow Champion's
  thorn-spiked pauldron on one shoulder. Personality: silent, playful, cruel.
- **P1, is trapped behind the glass** (playful menace): it presses both palms flat on the inside of the card as if it
  were glass, grinning, breath fogging. Idle: fingers drum, the head tilts, the fog patch grows and fades.
- **P2, cracks the screen** (shock): it punches and the glass of the card itself cracks in a spiderweb over the whole
  picture, the mime leaning through the hole. **WTF (Z)**: it breaks the screen you are looking through.
- **P3, steps away from its reflection** (cold, uncanny): it steps half through and stands still, but its reflection in
  the broken shards keeps moving and grins at you. **WTF (N)**: the reflection acts on its own.
- **Palette**: P1 chalk white and jet black, silver glints; P2 the same with the crack lines' white flash as the accent;
  P3 white and jet with mirror silver shards. Family accent: mirror silver.
- **Silhouette**: P1 a tall figure with two hands flat at the top edge; P2 a figure leaning forward through a starburst;
  P3 a figure beside a jagged shard mass.
- **Not the Kaleido**: an unarmoured lanky performer, not a helmed knight; white and jet, not navy and gold; its trick
  is breaking through, not lagging reflections beside it. A humanoid figure framed tall, not a bust.
- **Ledger row**: tall lanky figure · painted face, two eyes in diamonds, a glass grin · white and jet / the same, cracked
  / white, jet and silver · the hands on the glass · entrance `lgGlassPress`: appears pressed flat against the card from
  behind, palms first, then leans back into place · idle in fingers, head tilt, fog.
- **Ability idea `copycat`** (Copycat): it copies your last answer style (typed or choice) as its stance, shown; a right
  answer in the OTHER style breaks its copy for +1; the same style twice in a row lets it mirror you (no bonus, no loss).
  Rewards variety without forcing it. Nearest existing: kaleido's colours (a set by card); here the learner's own choice
  is the set.
- **Lore**: Every mirror in the Hall has a back, and something lives there copying whoever looks in. The Shadow Champion
  swore to guard the glass; nobody told him it was to keep the mime in.

### 23. The Gingerbread Cottage · `gingerhouse`
- **Tree**: Candy Land (top sugarqueen; member sweets the Sugarplum Queen).
- **Relationship**: the PLACE come alive: the cottage at the edge of Candy Land that lures children in.
- **Concept**: a house that eats.
- **Anchor**: a gingerbread cottage with white icing trim, gumdrop roof tiles, two shuttered windows for eyes, a door
  with a peppermint knocker for a mouth, a candy-cane fence and a chimney of rock candy; the Sugarplum Queen's piped
  frosting as its roof ridge. Personality: sweet, scheming, greedy. Never a gingerbread MAN (the owner hated one).
- **P1, lures** (sweet, inviting): windows lit warm, the door ajar, smoke curling from the chimney in heart shapes, a trail
  of candy leading in. Idle: the smoke curls, the shutters creak, the door breathes open and closed.
- **P2, stands up** (gleeful hunger): it lifts itself on two huge candy-cane legs, shutters snap open on glaring eyes and
  the door gapes into a mouth of icing fangs. **WTF (W)**: the house gets up.
- **P3, goes stale** (rotten, terrible): in one moment the candy ages a hundred years: gingerbread greys and cracks,
  icing hardens into long fangs, gumdrops shrivel into dozens of tiny eyes, the sweet smoke turns black. **WTF (F)**:
  time rushes and it rots in front of you.
- **Palette**: P1 gingerbread brown, icing white, candy pink accents; P2 the same with peppermint red as the accent; P3
  stale grey-brown, yellowed icing, sick green smoke. Family accent: candy pink.
- **Silhouette**: P1 a house shape with a pointed roof; P2 the house raised on two long legs; P3 the raised house sagged
  and spiked.
- **Not the Sugarqueen**: a building, not a woman; brown and white, not pink; no tantrum, it schemes.
- **Ledger row**: building, then a walking building · window eyes, a door mouth · brown / brown and peppermint / stale
  grey · the candy trail · entrance `lgBakeRise`: rises like dough in an oven, swelling from flat in two puffs, then
  crisping with a small shrink · idle in smoke, shutters, door.
- **Ability idea `sweettooth`** (Candy Trail): every right raid answer drops a candy on the path (3 shown); a miss lets it
  eat the nearest one. Three candies lure it out of its yard: the next right answer, while it is out, shoves it in its
  own oven for +3. Nearest existing: sugarqueen's jar and rush (a window of bonus); here one lured strike, not a window.
- **Lore**: Before the Sugarplum Queen built her palace of cake, there was a cottage at the edge of the wood that smelled
  of cinnamon. She learned everything from it, and it has never stopped being hungry.

### 24. The Shrine Fox · `shrinefox`
- **Tree**: Foxfire (top kitsune; member sakura the Foxfire Spirit).
- **Relationship**: the SOURCE: the stone guardian of the shrine every fox spirit was born in. (Adapted from the art
  angle's sketch.)
- **Concept**: a stone guardian fox.
- **Anchor**: a full seated guardian fox statue seen slightly from below, weathered lichen-grey stone, a vermilion
  shrine rope with paper streamers across its chest, moss in the cracks, a carved stern face with a short muzzle and one
  sacred jewel held in its jaws, the Foxfire Spirit's porcelain mask carved on its brow. A whole animal, never a woman.
  Personality: silent, stern, ancient.
- **P1, wakes** (stern stillness): moss falls as the statue turns its stone head toward you and one eye opens gold.
  Idle: petals drift, the streamers flutter, the eye slowly blinks.
- **P2, cracks and spills** (fury): the stone splits along its seams and the statue is hollow: violet foxfire tails burst
  out through every crack and lash, the jaws open and the jewel blazes. **WTF (A)**: the guardian was a shell with the
  tails inside.
- **P3, scatters into petals** (divine, quiet): the stone falls away and the fox stands as a giant shape of sakura petals
  held together by wind, only the carved stone face kept, calm, eyes of light. **WTF (J)**: there was never a body, only
  the shrine's spring wearing a fox's face.
- **Palette**: P1 lichen stone grey, vermilion rope, moss green, a gold eye; P2 stone with violet foxfire as the accent;
  P3 pale petal pink on night blue with vermilion. Family accent: foxfire violet. No gold corona (the Empress's).
- **Silhouette**: P1 a seated statue triangle; P2 the triangle split with lashing tails out of it; P3 a soft wide petal
  shape with a stone face at the top.
- **Not the Kitsune**: an animal statue, not a fox woman bust; stone grey, not white and purple; silent, not sly.
- **Ledger row**: seated animal statue · carved fox face, one gold eye, jewel in the jaws · stone / stone and violet /
  petal pink · the vermilion rope · entrance `lgShroudLift`: a shrine cloth over it is pulled upward off it, revealing
  the statue as it settles · idle in petals, streamers, a blink.
- **Ability idea `offering`** (Offerings): three bowls filled in order: rice (any right answer), sake (a typed right
  answer), the jewel (a clean typed answer); a full shrine grants a blessing: your next miss costs no heart (once per
  phase), and the bowls empty. Nearest existing: cerberus's locks (three deeds, any order); here the order matters and
  the reward protects.
- **Lore**: Every fox spirit of the sakura court was born under the gaze of one stone fox at the shrine gate. The Empress
  was only one of the spirits it kept, and it has noticed what she became.

## 3. Variety check

### Surprise types (each P2 and P3 WTF, 48 in all; no type more than 3)
| Key | Type | Uses | Where |
|---|---|---|---|
| A | hollow: nothing, or something else, inside | 2 | rahu P2, shrinefox P2 |
| B | turns inside out | 3 | stormwhale P3, sleepwalker P3, geode P3 |
| C | its shadow is alive | 2 | sphinx P2, briarwolf P2 |
| D | a place is its body | 3 | mantis P3, behemoth P3, wickerhart P3 |
| E | nothing behind the mask or helm | 3 | finalcurtain P3, crowshogun P3, swarmkeeper P2 |
| F | time breaks (stops, rushes) | 2 | sphinx P3, gingerhouse P3 |
| G | gravity turns over | 1 | stormwhale P2 |
| H | scale: the sky is inside it | 1 | rahu P3 |
| I | it wears a skin or shell not its own | 3 | mantis P2, quetzal P2, wreckcrab P2 |
| J | made of many small things | 3 | chandelier P3, crowshogun P2, shrinefox P3 |
| K | an object was a creature | 2 | chandelier P2, gatewalker P2 |
| L | a body part is something else | 3 | behemoth P2, finalcurtain P2, deathmoth P2 |
| M | the thing it held or sat on is its body | 2 | phoenix P2, swarmkeeper P3 |
| N | its reflection acts alone | 1 | silvermime P3 |
| O | splits in two | 2 | wreckcrab P3, gatewalker P3 |
| P | eats itself | 2 | quetzal P3, sleepwalker P2 |
| Q | see-through: what rides inside | 1 | ghosttrain P3 |
| S | melts and flows into a new shape | 1 | vitrail P3 |
| T | a flat picture steps out | 1 | vitrail P2 |
| V | something lives inside it | 2 | sewergator P2, geode P2 |
| W | it stands up: a new posture | 3 | sewergator P3, briarwolf P3, gingerhouse P2 |
| X | far longer than it looked | 1 | ghosttrain P2 |
| Y | its markings are its real face | 1 | deathmoth P3 |
| Z | it breaks the screen | 1 | silvermime P2 |
| AA | it hatches out of itself | 1 | phoenix P3 |
| BB | a second face on the back of its head | 1 | wickerhart P2 |
| | **total** | **48** | 26 types, highest 3 |

### Body plans (not all busts)
Busts: 1 (crowshogun, a bird). Upright tall figures: 2 (swarmkeeper, silvermime). Beasts: sphinx (reclining), briarwolf
(crouched), behemoth (head-on), sewergator (crocodilian), wickerhart (standing stag), geode (ball then rearing),
shrinefox (seated statue). Serpent: quetzal. Arthropods: mantis, wreckcrab, deathmoth. Birds: phoenix, crowshogun.
Sea and sky: stormwhale, sleepwalker. A floating head: rahu. Objects and places: chandelier, vitrail, finalcurtain,
ghosttrain, gatewalker, gingerhouse. Six objects is the largest group, and each is a different kind of thing (lamp,
window, cloth, vehicle, architecture, house).

### Main colours (P1 lead), against each other and the 27
turquoise faience (sphinx), pewter and candle amber (chandelier), cobalt glass (vitrail), verdigris (mantis), briar
black-green (briarwolf), cinnabar vermilion (quetzal), slate blue-grey (behemoth), albino bone and chartreuse
(sewergator), plum velvet (finalcurtain), soot black and mint (ghosttrain), coral salmon (wreckcrab), parchment sepia
(deathmoth), bleached straw (wickerhart), rust iron (gatewalker), bruise violet-grey (stormwhale), milky lilac
(sleepwalker), blue-black (crowshogun), ash grey (phoenix), smoke grey and canvas cream (swarmkeeper), copper (rahu),
basalt grey (geode), chalk white and jet (silvermime), gingerbread brown (gingerhouse), lichen stone grey (shrinefox).
None leads with crimson, gold divine, jade or pink. The three greys differ in temperature and texture (ash, smoke,
lichen stone, basalt) and are each paired with a different second colour; a greyscale contact sheet after each batch
must confirm they read apart (named as a risk below).

### Entrances (24 new movements, none in the raid or Legends lists)
shadow sweep (clock-hand wipe), chain lower, lead draw, crane swing, briar grow, coil unwind, arena turn, surface
ripple, curtain rise (vertical, not parting), train arrive, side scuttle, flutter land, antler peek, gate slam, sky swim,
drift in (blur to sharp), three hops, ash settle, smoke clear, moon bite, roll in, glass press, bake rise, shroud lift.

### Abilities
24 different ids, none a reuse of the 27 (`heads`, `plates`, `minions`, `threeheads`, `horizon`, `verdicts`,
`current`, `vent`, `loop`, `wards`, `drums`, `prism`, `puppets`, `allin`, `wildfire`, `mirror`, `scream`, `execute`,
`sleep`, `moons`, `rally`, `grace`, `hoard`, `sugarrush`, `encore`, `shackles`, `ride`). No buttons anywhere. One
punishing mechanic in the set (briarwolf `fullmoon`, announced ahead, never the last heart, +1 heart). Three are
protective (stormwhale, swarmkeeper, shrinefox). No timers, nothing hidden, no right answer ever marked wrong. Each is an
IDEA for the fight-content step: numbers are placeholders until `profiles.test.js`, `reachability.test.js` and the
fairness tests have run on it.

## 4. Self-judgement as the owner would

Judged against his words: "NOTHING HAPPENS. ITS BORING", "WTF IS THAT THING", never a collage, never the top with more
fire, crown or size, every boss unique in the set. Round 1 found the FAILS listed under "Rewritten"; the table is round 2,
after the rewrites.

| # | Apex | Every phase interesting, P2 and P3 a WTF | Not a collage | Not the top with more stuff | Distinct in the set |
|---|---|---|---|---|---|
| 1 | sphinx | PASS: drags its shadow / the shadow is a minotaur / no shadow at noon | PASS: horns and stinger are carved into it | PASS: a beast, no clock | PASS |
| 2 | chandelier | PASS: sways / drops onto candle legs / made of tears | PASS | PASS | PASS |
| 3 | vitrail | PASS: blesses / steps out flat as a blade / melts upward | PASS: wings live in the lead lines | PASS: no wheels, no eye | PASS |
| 4 | mantis | PASS: welds / wears the helm it built / becomes the building site | PASS: the helm is a reveal, held in its claws | PASS | PASS |
| 5 | briarwolf | PASS: prowls / its shadow is the Matriarch / stands up in a gown | PASS: the Matriarch only as a shadow | PASS | PASS |
| 6 | quetzal | PASS: basks / the shed skin moves / eats its tail into a ring | PASS | PASS: an animal, not a woman | PASS |
| 7 | behemoth | PASS: paws / trunk is a snake / the arena rides on it | PASS: one serpent head, made from its trunk | PASS | PASS |
| 8 | sewergator | PASS: lurks / the Rat King lives in its mouth / walks out in his coat | PASS: the Rat King appears once, inside it | PASS | PASS |
| 9 | finalcurtain | PASS: peeks / chest is a stage-mouth / face on strings over a light | PASS | PASS | PASS |
| 10 | ghosttrain | PASS: idles / carriages rear up / see-through with souls | PASS | PASS: no skeleton, no scythe | PASS |
| 11 | wreckcrab | PASS: hides / wears the ship / the ship splits into wings | PASS | PASS | PASS |
| 12 | deathmoth | PASS: rests / wing eyes open / its pattern speaks | PASS | PASS | PASS |
| 13 | wickerhart | PASS: stands watch / second face behind / becomes the hollow tree | PASS | PASS | PASS |
| 14 | gatewalker | PASS: bars the way / steps out of the wall / doors become hands | PASS | PASS | PASS |
| 15 | stormwhale | PASS: swims / rain falls up / clear sky inside | PASS | PASS | PASS |
| 16 | sleepwalker | PASS: sleepwalks / eyes drink its body / turns into a door | PASS: three member signatures, each redrawn as its own part (pleats, gloves, threads) | PASS | PASS |
| 17 | crowshogun | PASS: watches / bursts into crows / nothing in the helm | PASS | PASS | PASS (the only bust, a bird) |
| 18 | phoenix | PASS: lies dead / its nest is its wings / hatches out of itself | PASS | PASS after the rewrite | PASS |
| 19 | swarmkeeper | PASS: tends / no face under the veil / the smoke was the creature | PASS | PASS | PASS |
| 20 | rahu | PASS: holds the moon / no body / the sky is its mouth | PASS | PASS: eats the moon, is not it | PASS |
| 21 | geode | PASS: curls / brood inside / flips its plates | PASS: the brood heads stay small and inside the pouch | PASS | PASS |
| 22 | silvermime | PASS: pressed on the glass / cracks the screen / reflection moves alone | PASS | PASS | PASS |
| 23 | gingerhouse | PASS: lures / stands up / rots in a moment | PASS | PASS | PASS |
| 24 | shrinefox | PASS: wakes / hollow, tails burst out / made of petals | PASS | PASS: no gold corona | PASS |

### Rewritten in round 1 (each was a FAIL before)
- **Ember Throne**: a living throne of melted swords FAILED "not the top with more stuff": the Inferno already sits on
  that throne. Replaced by the Cinder Phoenix.
- **Blood Moon P3**: a briar wolf cage around a beating heart FAILED "distinct in the set": a ribcage with something
  inside is a crowded true form (cerberus, reaper, chimera, titan). Now it stands up in a rose gown.
- **Hollow Road P2**: a pumpkin lit inside its wicker ribs FAILED the same crowded ribcage slot. Now its head turns
  round to a second face.
- **Last Train P3 and Storm Whale P3**: both were skeleton reveals (lightning X-ray, a bone train), the most crowded true
  form in the set. The train now shows its passengers through translucent iron; the whale turns inside out onto clear
  sky.
- **Sands of Time P3**: white gold FAILED "distinct": gold divine P3 is crowded. Now bleached sandstone and turquoise.
- **Surprise tally**: the first pass used "a body part is something else" six times and "many small things" four times;
  four phases were rewritten until no type passed three.
- **Abilities**: an ordered build (mantis) duplicated the shrine fox's ordered offerings; the mantis now climbs a
  scaffold. Two "count typed answers per block" ideas (train, crow) collided; the train now loads souls on misses.

### Still weak (honest, for the artist and reviewer to watch)
- **Six objects and places** (chandelier, vitrail, curtain, train, gate, cottage): each needs a face that reads as a
  threat at panel size, or it reads as scenery. The THREAT checkmark is the risk here, the gate and the cottage most.
- **Three greys** (phoenix ash, swarmkeeper smoke, geode basalt, plus the lichen fox): must be checked on a greyscale
  contact sheet against each other and against the Titan's iron.
- **Silvermime P2 and P3** depend on drawing cracks across the whole picture; the cracks must stay inside the figure's
  frame and never read as a broken render. The art test's clip rules apply.
- **Rahu P3** opens past the frame; the figure must stay big and the face uncropped (CLARITY), with the jaw edges inside
  the 20% headroom.
- **Sleepwalker** is the softest shape in the set; menace has to come from scale, the reaching gloves and P2's drains,
  never a pretty face.
- **The whale's P2** (upside down) must keep its head and eye toward the player.
- Abilities are untested ideas; several are close cousins of existing meters (scaffold, facets, sweettooth). The
  fight-content step must show each is felt as its own game, or replace it.
- This self-judgement is the writer's own. The plan requires an independent review of each concept before its art
  starts.
