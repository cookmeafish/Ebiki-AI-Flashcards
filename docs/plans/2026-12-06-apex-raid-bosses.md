# Plan: an apex raid boss for every monster family tree (2026-12-06)

The owner: "for each monster family tree, please create a raid boss that would perfectly encapsulate each them";
chose a NEW apex per tree (24, each above its whole tree, fusing its members), and then: "just keep making raid bosses
until each one has its own raidboss ... without waiting for me to approve. i will do it when i have time."

## Angles (separate agents, none saw the others)
- Player (first-time and daily raider, phone): `2026-12-06-apex-raid-bosses-angle-player.md`.
- The owner's art vision: `2026-12-06-apex-raid-bosses-angle-art.md`.
- What can go wrong (engineering, data, process): `2026-12-06-apex-raid-bosses-angle-risks.md`.
Each item below names its angle: [player], [art], [risk].

## Decisions (the owner is away by his own wish; each is recorded so he can overturn it)
- Assumed: apexes are DRAFTS until the owner approves each one: a `RAID_DRAFTS` staging list, never in `RAID_ROSTER`
  or `RAID_ORDER`, shown only in the cheat-mode asset view and its test fight (which never touches stored raid state).
  Why: the owner's app on port 3000 reads the same working tree, so anything in the order reaches his real sieges on a
  reload [risk]; the art rule says he sees a raid boss before it is live. Committing drafts is allowed (he said do not
  wait); going live is not. Cost if wrong: one small commit per boss to move it.
- Assumed: where apexes go in progression is decided WITH the owner at approval time. Recommended: their own apex track
  beside the daily siege, an apex unlocked when its tree's top is first beaten [player]; separate store key and its own
  append-only roster so older builds never drop apex fields [player, risk]. Not built in this project slice.
- Assumed: power unlock thresholds do not move (option A: no `PAST_UNLOCKS` row needed) [risk, player]; decided again
  when apexes go live.
- Assumed: no apex takes the last decision (button) slot for now (`DECISION_MAX` 5, 4 used) [risk].
- Assumed: order of making = order of the trees' tops in `RAID_ORDER` [player], so an approved batch can go live in the
  order players meet them.
- Decided (2026-12-06): the Death's-Head Moth is REDESIGNED as a bust after four rounds. Two independent reviews (r3,
  r4) found the full-insect-on-a-plinth framing and the script-assembled rod legs the cause (small face, mechanical
  look), not fixable by patches. No version was chosen by the owner, so a redesign is allowed. Lesson for every apex:
  plan the framing like the kitsune (a bust, the face about a third of the frame) in the concept sheet, and hand-draw
  organic parts; never build limbs from scripted primitives. Cost if wrong: the earlier rounds are in git history.

## What every apex must be [art]
- ONE new creature that carries the tree's main idea, nameable in three words; never a collage, never the top boss
  "with more fire, crown or size". Its own species/build/material and main colour, one shared family accent; a bigger
  threat than its tree's top. Each member lends at most one signature feature, redrawn in the apex's own material.
- P1 a complete character with something happening; P2 reveals a family member, changed; P3 one new shape, the clearest.
  The kind of surprise varies across the 24 (no type more than 3 times).
- Every RAID BOSS CHECKMARK in CLAUDE.md and `docs/legends-art-guide.md` (kitsune standard, 12 items, PASS/FAIL).
- A LEDGER of all 51 raid bosses (outline type, face type, main colour per phase, signature prop, entrance movement,
  idle motion) is written BEFORE drawing, and a contact sheet of the whole set plus a silhouette check after each boss.

## What every apex must have to fight [risk, player]
Its own ability module (one new mechanic that recombines its members, at most one punishing mechanic, no two apexes
share a mechanic), profile (about 1.3 to 1.5x its top's health, +1 or 2 hearts or a protective ability, hearts at most
10 for phones), fx and floaters, triggers and bestiary rows, impact style/glyph/parts/body/assault/ko (all unique),
an entrance, lore and voice in four locales, family link (bestiary "Apex of <tree> · fuses <members>", Help). Every
file is listed with the test that guards it in the risks angle; draft-aware tests check `RAID_ART = [...RAID_ORDER,
...RAID_DRAFTS]` while progression code and its tests keep `RAID_ORDER`.

## Process per apex (one at a time; batches only bundle what the owner reviews)
1. Concept sheet (from the ledger): one-line concept, anchor, P1/P2/P3 sentences with different verbs and moods, the
   WTF of P2 and P3, palette per phase, silhouette plan, entrance, ability idea. Judged first on "every phase is
   interesting".
2. Art by one artist agent: hand-drawn SVG with phase layers and `lg-<motif>-*` wrappers; three rounds of checkmarks
   on the real Phase drawings panel (colour and greyscale), zoomed joins; check-art for the boss (`EBIKI_ONLY`),
   joints, moment clip, ko hold, idle breath, smooth; silhouettes against the kitsune.
3. Fight content (may run beside the NEXT apex's concept, never beside another apex's art).
4. Independent review (fresh agent, owner's words + checkmarks): "equal to the kitsune? encapsulates the tree?" Fixes
   until nothing must be fixed.
5. The coordinator's own panel screenshot and idle frames, checkmarks written PASS/FAIL, honest weak list; commit the
   draft locally. The owner reviews drafts in the asset view when he has time.

## Judge (per apex, after building)
An independent agent walks the real asset view (Phase drawings panel, live arena, test fight with stubbed AI and Anki,
desktop and phone) and fills a pass/fail table per checkmark; fails are fixed and judged again. Tables go in
`docs/reviews/apex-<motif>-judge.md`.

## Order
Infrastructure first (RAID_DRAFTS staging and draft-aware tests, the ledger and all 24 concepts), then apexes in the
order of `RAID_ORDER` tops: chronos (Sands of Time), banshee, seraph/ophanim (Heavens), titan, vampire, gorgon, chimera,
ratking, showman/puppeteer (Theater), reaper, leviathan, lich, horseman, cerberus, tempest, dreamer/void (Deep Dream),
berserker, inferno, swarmqueen, moonmaw, hydra, kaleido, sugarqueen, kitsune.
