# Apex raid bosses: the PLAYER angle

One of several independent design angles for the owner's request (2026-12-06): one new "apex" raid boss per monster
family tree (24, one per entry of `FAMILY_TREES` in `src/features/legends/families.js`; the Misfits group has no top
and gets none), each above its whole tree and fusing its members, shipped in batches of 3 to 4. This angle is the
player: a first-time raider and a daily power user who has beaten many raid bosses. Art is out of scope here.

Read for this: CLAUDE.md "Raids" and "Raid abilities", `docs/raid-bosses-plan.md` ("The owner's vision for the
FIGHT"), `raid.js` (`RAID_ROSTER`, `RAID_ORDER`, `nextBossIndex`, retired and newer-build handling), `powers.js`
(unlocks, `PAST_UNLOCKS`, the stored high-water mark), `raidProfiles.js`, `heroState.js`, `bestiaryHelp.js`.

## The core call: a separate APEX track, unlocked per tree, never a longer main ladder

Two obvious placements fail a player:
- **Interleaved in `RAID_ORDER`** (each apex right after its tree's top): the first-timer's ladder doubles to 51
  bosses, the later main bosses arrive months later, and every early apex must out-rank the NEXT main boss under
  "later bosses take longer", which wrecks the tuned curve.
- **Appended after the Void**: a daily user who has beaten all 27 is mid-wrap and still fights up to 26 old sieges
  before the first apex; a newer player never sees an apex for months, and the Chronos apex lands far from Chronos.

So: apexes live on their OWN track beside the daily siege, each one opened by beating its tree's top.

## Requirements

### Progression and unlock
1. **An apex unlocks when its tree's TOP raid boss has been beaten at least once** (a trophy with that motif, ever).
   Why: the link "you beat the Lich, now meet what the whole Crypt became" is the story, and it reuses data every
   build already keeps.
2. **The main `RAID_ROSTER` / `RAID_ORDER` stay exactly as they are.** Why: no player's current siege, boss index or
   wrap changes; the tuned main curve and `profiles.test.js` ordering stay valid; older builds on a shared folder see
   nothing new in the main state.
3. **Apexes have their own append-only roster (`APEX_ROSTER`) and their own stored state in a SEPARATE store key**
   (for example `apex-<modeId>`: `{ siege: { apex, hp, damage, hearts, date, ... } | null, beaten: [...] }`), never
   new fields on the raid state. Why: `shapeRaid` rebuilds the state from known fields, so an older build writing the
   raid state would silently drop an `apex` field and erase the player's apex wounds.
4. **An apex index past `APEX_ROSTER`'s end is a NEWER build's apex**: kept as stored, no fight, "update Ebiki"
   (same rule as `isNewerRaidBoss`). Why: batches ship over time and computers on a share run different builds.
5. **One apex siege at a time, chosen by the player** from the unlocked ones; switching to another apex keeps the
   old one's wounds only if cheap to store, else asks first ("you will lose N damage on X"). Why: a power user
   unlocking many at once wants choice, never a forced order, and never a silent loss.
6. **Nothing is forced after a run** (`raidRunChoices`): beating a tree's top adds an OPTIONAL choice "The apex of
   <tree> has awoken" beside Next boss / Victory lap / Done. Why: the owner's rule that a forced aftermath is
   "insulting unless it's a choice".
7. **Ship batches in the order of their tops in `RAID_ORDER`** (Sands of Time, Haunting, Forge, Blood Moon first;
   Heavens and Deep Dream last). Why: first-timers reach early tops first, so early batches give them something new
   soonest, while a power user (all tops beaten) gets every batch at once anyway.

### Discovery
8. **Locked apexes are visible as dark silhouettes with "?" names** in the raid hall and bestiary, each saying
   "Beat <top> to awaken it". Why: a goal you can see is a reason to come back; a hidden one is never chased.
9. **The moment of unlock is a beat of its own**: on the result screen after the top's knockout, a short "something
   stirs" card naming the tree. Why: the reveal is the payoff of the family idea; a quiet new row in a list wastes it.
10. **The Practice raid hero shows the main siege first**, with an "Apex awake" chip when one is open and unfought.
    Tapping it switches the hero to the apex. Why: the daily habit stays one tap; the apex is an invitation.
11. **On release day a power user with every top beaten sees ALL shipped apexes unlock at once**, with one summary
    card ("3 apexes awoke"), not three stacked popups. Why: a flood of modals is noise.

### The family link in the fight
12. **The intro card names the tree and the members** (one line, `lg_famTree_<id>` + member names), with the tree
    reachable in one tap (the same tree drawing as the Boss families tab, read-only). Why: the player must know
    WHY this thing looks like three bosses they already beat.
13. **Lore (2 to 4 sentences) and a voice per apex, as for every raid boss**, and the taunts may name the members
    ("the Lich taught me this one"), checked like every taunt. Why: lore and taunts are where the fusion is felt
    during the fight, not only on the card.
14. **The bestiary card shows "Apex of <tree> · fuses <members>"**, its own ability rows (`lg_fxWhen/Does_<apex>_*`),
    and which member each twist comes from. Why: a power user reads the card to plan a loadout.
15. **Help knows the apex track**: which apexes are open, how to unlock a locked one (names the top), the current
    apex siege, and the family line (`familyLine` in `bestiaryHelp.js` gains an apex branch). Why: "how do I get the
    thing with the question mark?" is the first question a player asks Ebi.

### Difficulty and fairness
16. **An apex is harder than its own top, never the hardest thing a newer player can reach by accident.** Profile
    starting point: `hp` about 1.3 to 1.5 times the top's, `hearts` the top's plus 1 or 2, or a protective ability
    instead of extra hearts; `heal` no more than the top's plus 1. Why: the owner's fairness rule (a bigger boss
    gets more hearts or protection) and "no boss needs near perfect play".
17. **`profiles.test.js` gets an apex block with the same bar**: a 65% learner beats each apex in a handful of runs
    (12 when unlucky, maybe 14 for the last tier), a 60% learner beats every apex, and each apex takes MORE runs than
    its own top (not more than the next main boss). Why: tuned, never by feel; the main ordering test stays as is.
18. **An apex's ability is ONE new module that recombines its members, never two old abilities stacked.** At most
    one punishing mechanic (a punishing apex gets more hearts, as the Hydra and Berserker do), inside `DECISION_MAX`,
    `MAX_INSERTED`, the fairness test's hint and chip limits, and reachable in 25% of typical raids. Why: stacked
    punishments compound into "near perfect play needed"; and a fusion of the Lich's minions plus the library's
    grimoire should feel like a new game, not two at once.
19. **Variety across the 24**: no two apexes reuse a mechanic id, and at most one third of them add buttons
    (decision abilities). Why: the daily user tires of the same decision every fight; the first-timer is overwhelmed
    by buttons.
20. **Choices stay always offered, no timers, nothing hidden, a right answer never marked wrong** (the ability rules).
    Why: the owner's rules for every raid ability apply to apexes unchanged.

### Powers
21. **Apex trophies go into the MAIN raid state's `trophies` list and count toward `bossesBeaten`; no threshold
    moves, so no `PAST_UNLOCKS` entry is needed.** Why: more ways to progress only ever unlock earlier; the high-water
    `powers` list only grows; older builds already keep any well-formed trophy (shown as a plain cup).
22. **Update the wording "the last unlock needs the whole roster"** (powers.js header, CLAUDE.md, raid-powers guide)
    to "27 different raid bosses". Why: with apexes counted it no longer means the whole roster, and a future
    threshold change must still append to `PAST_UNLOCKS`.
23. **No new powers in this project.** Why: 24 new fights is the content; a new power changes every boss's balance
    and has its own guide and process.
24. **Apexes are balanced without powers, like every boss** (the profile test runs without them). Why: a power
    only ever makes a fight easier.

### Daily user: what is tiring, what is great
25. **The due cards are ONE pool shared by both tracks**: one `day.asked` set across main and apex runs, so a note
    is never raided twice in a day, and only the first answer is a review. Why: a second review of the same card
    would corrupt Anki's schedule; a player choosing the apex today simply feeds it the due cards instead.
26. **Rewards do not double per day**: the streak freeze and XP caps that apply to raid wins apply across both
    tracks (an apex win pays the same `BOSS_BEATEN {raid: true}` path, capped by `MAX_FREEZES`). Why: two sieges a
    day must be a choice of content, not a farm.
27. **Great: something new is never more than one top away.** A first-timer meets the Sands of Time apex after the
    very first raid boss; a power user has a fresh choice the day each batch lands. Tiring would be any design where
    a player must re-beat old bosses to reach new ones; this one has none.
28. **A beaten apex is replayable as a rematch** (fresh siege, normal profile), never forced back into a rotation.
    Why: power users like a favorite fight; nobody wants a compulsory wrap.

### Phone
29. **The hearts row fits 360 px with the most hearts possible** (apex hearts plus Steadfast's extra gold hearts):
    cap apex hearts at 10, and past a fit width show one heart icon with a count. Why: today's max is 9; an apex
    plus Steadfast could reach 12 or more icons and wrap into the boss box.
30. **The intro's family line wraps cleanly and the tree view is a sheet, not a wide canvas**: members as a
    vertical list of small still snapshots (at most `SNAP_MAX_PX`) with names, one column under 440 px. Why: the
    asset view's tree is laid out for desktop width.
31. **Apex buttons (decision abilities) meet the 44 px touch target and never cover the answer box or the power
    stage.** Why: a fight is played with a thumb on the phone bottom bar's side of the screen.
32. **The unlock card, hall silhouettes and "Apex awake" chip work by keyboard and screen reader** (names read out,
    a locked apex announced as locked with its condition). Why: the same reveal must reach every player.

### Checks per batch
33. **Each batch passes the full raid boss checklist per apex** (profile + balance run, ability module + triggers +
    bestiary text, fx per key, impact folder with nine unique moments and a themed knockout, entrance, lore, voice,
    art QA) plus apex-only tests: unlock-by-top, separate store never dropped by an older-shaped write, shared
    `day.asked`, newer-apex index kept, trophies counted. Why: the apex track is new state, and new state is where
    the clobber bugs in this project came from.

## Open questions for the merge
- Should an apex also require its tree's mid raid bosses (the Showman for the Theater, the Seraph for the Heavens,
  the Dreamer for the Deep Dream)? This angle says no: tops come later in `RAID_ORDER` than their mid bosses, so
  beating the top nearly always means the others were beaten too, and the extra rule only confuses.
- Switching apexes mid-siege: keep each apex's wounds (one small record per apex) or one active apex siege only?
  This angle prefers keeping wounds per apex if the store stays small.
