# Apex raid bosses: what can go wrong (risk angle)

One of several independent design angles for the owner's request: a new "apex" raid boss on top of each of the 24
monster family trees (`src/features/legends/families.js`), delivered in batches of 3 to 4. This angle covers
engineering, data, performance and process risks, and ends with the checklist every batch must pass. It does not
cover what the bosses look like or how they fight (other angles). Read with CLAUDE.md "Raids (", "Raid abilities",
"Raid art", the RAID BOSS CHECKMARKS, and `docs/legends-art-guide.md` "RAID BOSSES".

Facts below were read from the code on 2026-12-06 (branch app-expansion). Line references drift; the names do not.

## 1. The biggest risks, first

1. **Uncommitted is NOT hidden.** Port 3000 (the owner's own app) reads the SAME working tree as the agent's 3001
   server (CLAUDE.md "Testing"). An apex appended to `RAID_ORDER` in the working tree, committed or not, can come out
   in the owner's real siege after a reload, before he approved it. "Keep it uncommitted until approved" does not keep
   it out of real fights. A staging list is needed (section 3).
2. **`RAID_ROSTER` is append-only and its indices are permanent.** The moment any build writes an apex's roster
   index into a raid state on the shared data folder, that index can never move or be reused. Appending a boss to the
   roster before the owner approved it, then dropping or reordering it, would turn stored sieges into the wrong boss.
   Rule: an apex joins `RAID_ROSTER` only in the commit where the owner approved it, and in the order approved.
3. **The power unlock table cannot follow the roster to 51.** `powers.test.js` asserts the last unlock equals
   `RAID_ORDER.length` and that consecutive unlocks are at most 3 apart. With 12 powers, at most 3 apart, the last can
   be at most about 34, so 51 is impossible: the moment apexes enter `RAID_ORDER` that test fails. This needs an owner
   decision (section 5), and any threshold that moves needs a new `PAST_UNLOCKS` row in the same commit.
4. **Ability uniqueness budgets run out.** `DECISION_MAX` is 5 with 4 used (chimera, inferno, berserker, ratking): at
   most ONE apex may show buttons, unless the owner raises the attention budget. `impact.test.js` demands a unique
   glyph, strike and knockout per boss; the glyph set (`impact/glyphs.jsx`) has roughly 30 entries today, so about 20
   new glyphs must be drawn. Ability ids, entrance names and assault travel + impact pairs must all stay unique.
5. **Older builds on a shared folder.** A computer on an older build reads an apex's index as "a newer build's boss"
   (`isNewerRaidBoss`): the raid stops there with "update Ebiki" until it updates. Correct, but the more apexes sit
   EARLY in `RAID_ORDER`, the sooner a mixed household hits it. Its trophies show as a plain cup there and still count
   toward power unlocks (`bossesBeaten` counts any motif string), which is fine.
6. **The "one boss at a time, owner sees it before commit" rule vs batches.** The CLAUDE.md raid process says ONE
   boss at a time and the owner sees each panel before it is committed. A batch of 3 to 4 must therefore be a batch
   of DELIVERY, not of review: each apex is made, checked and shown on its own; the batch commit carries only the
   ones the owner approved.

## 2. Every file and registry a new raid boss touches

Grouped in the order a boss can land safely. "Fails" names the test that goes red if the step is missing once the
motif is in the list the tests enumerate (today `RAID_ORDER`; with staging, also `RAID_DRAFTS`, section 3).

### A. Identity and progression (`src/features/legends/`)
| Step | Where | Fails if missing or wrong |
|---|---|---|
| Append to `RAID_ROSTER` (only after approval, never reorder, never reuse an index) | `raid.js` | `raid.test.js`, `raidNewerBoss.test.js`, `siege.test.js` |
| Place in `RAID_ORDER` (the ONE progression list; `RAID_MOTIFS` = it) | `raid.js` | `raid.test.js` (every active boss once, none retired) |
| Profile `{hp, hearts, heal}` and optional `rules`/`k`/`powers`/`variants` | `raidProfiles.js` `RAID_PROFILES` | `profiles.test.js` (every boss has one; bigger boss more hearts or a protecting ability; 65% learner wins in a handful, 60% beats all, LATER BOSSES TAKE LONGER), `tuning.test.js` |
| `MAX_HEARTS` grows if an apex has more than 9 hearts (stored hearts clamp to it) | `raidProfiles.js` (derived) | `siege.test.js` |
| Hero tint `RAID_TINT[motif]` | `heroState.js` | `heroState.test.js` (hex per boss; `total` = `RAID_ORDER.length`) |
| Family link: the apex becomes the tree's `top`, the old top its parent | `families.js` `FAMILY_TREES` | `families.test.js` (every raid boss has parents, motif once across trees, no cycles, 1 to 3 parents), `bestiaryHelp.test.js` |
| `lg_famTree_*` / `lg_famWhy_*` text may need rewording for the new top | 4 locales | `families.test.js` |
| Career raids only if the owner wants an apex there | `career.js` `CAREER_RAID_MOTIFS` | `career.test.js` |

### B. The ability (`abilities/`)
| Step | Where | Fails |
|---|---|---|
| ONE module `abilities/<motif>.js`, header = spec, numbers in `K`, hooks read `tuned(K, ctx)` | new file, picked up by `abilities/index.js` | `hooks.test.js`, `tuning.test.js`, own `<motif>.test.js` |
| Unique `id`, `icon`, `fxKeys`; `decision: true` only within `DECISION_MAX` | the module | `hooks.test.js`, `fairness.test.js` (hint 8 words, tag 3; no `knownUnfair` for a new ability) |
| Trigger numbers and button flags per fx | `abilities/_triggers.js` | `triggers.test.js` (each trigger fires its effect), `reachability.test.js` (25%, buttons 40%) |
| Balance in the simulator | `abilities/_sim.js` (no change, it reads the module) | `balance.test.js`, `furycap.test.js` (Fury cap with every ability), `powers.test.js` |
| State saved across a rally, if it splits damage | `onRally` | `_contract.js` contract, own test |
| Inserted questions share `MAX_INSERTED` (4) | the module | `hooks.test.js` |

### C. Ability effects (`fx/`)
| Step | Where | Fails |
|---|---|---|
| `fx/<motif>.jsx`: `effects`, `floaters`, `juice`, `css` (also `[data-down]` hold, `data-assault-on`, `data-fx` reactions) | new file, registered in `fx/index.js` | `abilityfx.test.js` (every fired fx has an effect, floater, asset-view button), `impact/floaterFit.test.js` |

### D. Plain strike moments (`impact/bosses/`, README there)
| Step | Where | Fails |
|---|---|---|
| `<motif>.js`: `style` (2 fixed colors, glyph, parts for the 9 moments, body), `assault` (unique travel + impact), own `body` moves, ko spec + `koTiming` | new file, `impact/bosses/index.js` `BOSS_DATA` | `impact.test.js` (unique glyph, strike, knockout; fixed hex; known parts; ko 1.6 to 2.6 s, opacity >= 0.25, css done by `koMs`), `impact/assault.test.js`, `impact/koHandover.test.js`, `impact/windFace.test.js`, `strikeFx.test.js` |
| `<motif>.parts.jsx` (drawers + `css`, keyframes prefixed `lg<motif>`) | new file, `impact/bosses/allParts.js` | `impact.test.js` |
| New glyphs | `impact/glyphs.jsx` | `impact.test.js` (no two bosses share one) |

### E. Entrance, words, voice
| Step | Where | Fails |
|---|---|---|
| Card entrance, unique name, optional pivot `origin` | `BossArena.jsx` `ENTRANCES` | entrance-name uniqueness test (Legends + raid) |
| Lore `lg_raidLore_<motif>` (2 to 4 sentences) | `src/i18n/locales/en.js`, `es.js`, `zh.js`, `ja.js` | `raidLore.test.js` (every language, no dashes), `locales.test.js` |
| Ability texts `lg_ability_<id>`, `lg_abilityDesc_<id>`, hint, banner, hud and action keys, `lg_fxWhen_<motif>_<fx>`, `lg_fxDoes_<motif>_<fx>` | 4 locales | `templateKeys.test.js`, `i18n-coverage.test.js`, `bestiaryHelp.test.js` (bestiary rows) |
| Voice `RAID_VOICES[motif]` with opener, signature, sample | `raidVoices.js` | `raidVoices.test.js`, `raidLore.test.js`, `raidTaunts.test.js` (a line built in every persona's structure) |
| Help prompt still inside its budget | none if Help text does not list every boss | `src/components/helpPromptBudget.test.js` |
| File and import case | new file names | `src/pathCase.test.js` (never a `.js` and `.jsx` equal ignoring case) |

### F. Art (`public/assets/legends/raids/<motif>.svg`)
| Step | Fails or checked by |
|---|---|
| Phase layers `lg-p1`, `lg-p12`, `lg-p2`/`lg-p3` (`style="display:none"`), ability face layers `lg-fx-*` inside a phase group | `art.test.js` |
| Own fixed colors, ONE tinted part (`--lg-tint` with fallbacks), no `url()`, no scripts, no `<animate>`/`<set>`/`calcMode`, `keyTimes` matching `values` and ending at 1, well-formed XML (no attribute twice) | `art.test.js`, `easeMotion.test.js`, `bakeGuard.test.js` |
| `lg-<motif>-<part>` wrapper groups (head, body, arms, weapon...) never on an element with its own `transform` or SMIL | `check-joints.mjs`, `check-moment-clip.mjs`, `check-ko-hold.mjs` |
| Classes the page targets match `PAGE_CLASS` (`lg-*`) so the bake keeps them live | `dev/bake-sweep/compare.mjs` |
| Nothing past frame + headroom, idle rules (no whole-figure drift, creep, slow breathe) | `check-art.mjs` (runs `check-joints`, `check-moment-clip`, `check-ko-hold`, `check-idle-breath`, `check-smooth`) |
| Decide per apex: `STRICT` in `check-joints.mjs` (recommend: every apex STRICT, since they are new and the head seam is checkable from day one), `MASK_FACE` if its face is a mask; `CLIP_REVIEWED` only for an owner-approved background | the check scripts |
| History for the version picker | `node dev/legends-gallery/raid-history.mjs` after each art change (gitignored output) |
| Dev gallery list | `dev/legends-gallery/catalog.js` lists only Legends `MOTIFS` (no raid entries found on 2026-12-06); check how the gallery and `phasepanel.mjs` find raid files and whether they read `RAID_MOTIFS` (a draft would then be missing) |

## 3. Keeping an unfinished apex out of real fights

Because the owner's app reads the working tree (risk 1), the safe shape is a STAGING list, never "it is in
`RAID_ORDER` but uncommitted":

- `raid.js` gets `RAID_DRAFTS = [...]`: apexes being built or waiting for the owner. NOT in `RAID_ROSTER`, NOT in
  `RAID_ORDER`, so no siege, hero card, unlock count or older build ever sees them, and nothing is stored with their
  index.
- They are reachable ONLY where nothing is stored: the asset view (cheat mode) and its test fight (`RaidRun test={{
  motif }}`, which never reads or writes the raid state). The asset view's Raid bosses tab lists `RAID_ORDER` then the
  drafts under a "Draft" label; the version picker and Phase drawings panel work for them.
- Anything that today asks `isRaidMotif` / `RAID_MOTIFS` for ART or CONTENT (art loading, `familyKind`, `RAID_ABILITY`,
  fx and impact lookups, bestiary rows) needs a second helper, for example `RAID_ART = [...RAID_ORDER, ...RAID_DRAFTS]`
  and `isRaidArt(m)`. Progression code (`nextBossIndex`, `activeBossIndex`, `raidBossNumber`, `newRaidState`, the hero,
  unlock thresholds) keeps reading `RAID_ORDER` only. A draft has `raidBossNumber` 0 (shown as "Draft", never "#0").
- Content tests (art, lore, voice, impact, fx, triggers, reachability, fairness, profiles' "sane numbers") enumerate
  `RAID_ART`, so a draft is held to every rule from its first commit. Progression tests (`raid.test.js` order,
  `powers.test.js`, `heroState.test.js` totals, `profiles.test.js` "later bosses take longer") stay on `RAID_ORDER`.
  A draft's profile is still simulated (a separate assertion: a 65% learner beats it).
- Promotion (owner approved a draft) is ONE commit: remove from `RAID_DRAFTS`, append to `RAID_ROSTER`, insert into
  `RAID_ORDER` at the approved place, `PAST_UNLOCKS` row if thresholds moved, version bump. Nothing else changes in
  that commit, so it is easy to review and revert before anyone fights it.
- With staging in place, drafts MAY be committed on app-expansion before approval (the owner can see them in the asset
  view from his own app), which keeps the work safe across sessions. Whether that is acceptable or whether the owner
  wants nothing committed before he looks is a question for him (section 7).
- A `families.js` link to a draft would make `familyKind` return `null` unless it reads `RAID_ART`; the family tree
  may show a draft apex (asset view only), which is how the owner sees it in context.

## 4. Data and older builds

- Indices: today 28 roster entries (0 to 27, glutton retired). Apexes take 28 onward, append-only, in approval order.
  Never fill a gap, never reuse glutton's slot.
- `isNewerRaidBoss` handles an older build reading index 28+: no fight, "update Ebiki". Verify on a fixture: an
  older-build state file with `boss: 28` loads untouched by every writer (`raidNewerBoss.test.js` already pins this
  for `length`; it moves with the roster automatically).
- Placement in `RAID_ORDER`: inserting apexes in the MIDDLE changes who comes next for players already past that
  point (they meet the apex only after the wrap). Appending all apexes after the Void (an end-game tier) keeps every
  current player's next boss the same and fits "apex" as the top of a tree. Whatever is chosen, `profiles.test.js`'s
  "later bosses take longer" means apex profiles sit above the boss before them; at the end that means bigger than
  the Void (hp 120, 9 hearts), so `MAX_HEARTS` rises and fairness (more hearts or a protecting ability) must hold.
- `shapeRaid` clamps siege hp at `max(RAID.maxHp * 4, bossHp)`, so a bigger apex is safe; hearts clamp at
  `max(MAX_HEARTS, bossHearts)`.
- Trophies: the 200-trophy trim does not affect unlocks (computed before the trim). With 51 bosses and repeat wins
  the list fills faster; harmless.
- Retired list: never retire an apex by deleting; use `RAID_RETIRED` like the Glutton.

## 5. Power unlocks with 51 bosses

Today: unlocks at 1, 3, 5, 8, 11, 13, 15, 17, 19, 21, 24, 27; `powers.test.js` requires the last = `RAID_ORDER.length`
and gaps of at most 3. Options, for the owner to choose:

- **A (recommended): keep the table, decouple it from the roster.** Change the test to "the last unlock is at most
  `RAID_ORDER.length`" (or pinned at 27). No threshold moves, no `PAST_UNLOCKS` row, nobody's progress changes. Apexes
  are the end game for players who already have every power. Cost: the doc line "the last needs the whole roster"
  in `powers.js` and CLAUDE.md must be reworded.
- **B: spread the 12 powers over 51.** Every threshold above 1 moves up, the gap rule must be relaxed, and a
  `PAST_UNLOCKS` row `{ fifty: 3, wind: 5, ..., fury: 24, steadfast: 27 }` (the full old table) must be appended in
  the SAME commit, or players who had a power by the old table but have no stored `powers` field (older builds drop
  it) lose it. The high-water mark protects everyone else. `powerUnlocks.test.js` "a stored unlock beats a threshold
  that moved up" must be extended to the new row.
- **C: new powers for apexes.** Out of scope for this angle; follows `docs/raid-powers-guide.md`, and every new power
  is another `PowerFx` animation, icon and balance cap (`powers.test.js` window damage, `furycap.test.js`).

## 6. Performance and run time

Measured 2026-12-06: `profiles`, `furycap`, `reachability`, `balance`, `abilityfx`, `impact` tests together run in
about 1.8 s of test time for 27 bosses. Even at 51 the unit suite stays fast; the simulators scale linearly. Not a
risk, but re-measure after the first batch.

The browser-side costs are the real ones:
- **Asset view and dev gallery with 51 drawings.** Art loads near the screen and pauses off it (`useArtInView`,
  `ART_NEAR` 1, `ART_FAR` 3), `sanitizeQueue` one file per task; small still tiles are snapshots (Cache Storage
  `ebiki-art-snap-v3`, `warmSnaps` 20 s after start). 24 more files means more snapshot warming at idle moments and a
  longer first visit. Check: open the Raid bosses tab cold (snapshots cleared) and warm, measure main-thread long tasks
  and time to all tiles drawn, before and after a batch (CLAUDE.md "Measure, don't guess").
- **Bake cache limits.** Memory LRU holds 48 bakes, Cache Storage 160 entries. With 51 raid bosses in the asset view
  plus banners, scrolling the whole list can evict and re-bake; check `__ebikiBakeStats` after scrolling the tab twice.
  If evictions thrash, raise the limits on evidence, not by feel. `BAKE_FORMAT` changes only if the bake OUTPUT
  changes; new art alone needs no bump (keys hash the markup).
- **The family trees view** draws several bosses per tree; a tree with a raid apex on top adds one more live drawing
  per tree. Check it scrolls smoothly at phone width.
- **Check scripts run time.** `check-moment-clip.mjs` takes about 100 s for 27 bosses, so about 190 s for 51;
  `check-joints` and `check-ko-hold` grow alike. During a batch run them with `EBIKI_ONLY=raids/<motif>` per new boss,
  and the full set once before the batch commit (in the background so nothing waits).
- **Raid history** (`dev/raid-history/`, gitignored, about 50 MB now) grows with every redraw; fine, but the
  version picker's dropdown gets long for apexes with many drafts.
- **Idle cost per drawing** matters only for the one boss on screen in a real fight; apexes must still pass
  `check-smooth.mjs` (no leftover SMIL, composited, 0 main-thread ms) and `check-idle-breath.mjs`.

## 7. Process: batches vs the one-at-a-time rule

- Each apex is designed, drawn, given its ability and effects, checked and SHOWN to the owner on its own (the RAID
  BOSS CHECKMARKS, the art guide's TRIPLE CHECK, the coordinator's own Phase drawings panel screenshot in colour and
  greyscale, an independent reviewer answering "equal to the kitsune?"). A batch is 3 to 4 of those, delivered
  together.
- Interrupted work (usage limit) on one apex gets the CLAUDE.md "interrupted work" check before it resumes; an apex
  whose SVG does not end in `</svg>` blocks the batch.
- Apexes are new designs, not edits of a chosen version, so "better than the chosen version" has no baseline for the
  first draft. The baseline is the kitsune and the tree's current top (the apex must out-threaten the boss it sits
  above). Once the owner picks a draft, every later change edits THAT version.
- Commit only owner-approved apexes as promoted (section 3); unapproved ones stay drafts. Bump `package.json` version
  per behaviour-changing commit; no AI attribution; never commit to master.

Open questions for the owner (the coordinator asks, not this angle):
1. Where do apexes go in the progression: all after the Void (recommended), or each right after its tree's top?
2. Power table: A (keep at 27, recommended), B (spread over 51) or C (new powers)?
3. May unapproved apexes be committed as drafts (visible only in the cheat-mode asset view), or nothing until he
   approves?
4. Does one apex get a decision button (only one slot is left under `DECISION_MAX`), or none?

## 8. The checklist a batch must pass

Per apex (every box, before it is shown to the owner):
- [ ] Listed in `RAID_DRAFTS` (not in `RAID_ROSTER` or `RAID_ORDER`); a reload of the 3000 app shows no change outside
      the asset view (raid hero, siege and Help unchanged on a real state).
- [ ] Ability module with a header spec, unique id and icon, `K` named, hooks read `tuned`; its own test; no
      `knownUnfair`; `decision` only if the owner granted the last slot.
- [ ] `_triggers.js` entry; `triggers.test.js`, `reachability.test.js` (REACH=1 table looked at), `fairness.test.js`,
      `balance.test.js`, `furycap.test.js`, `hooks.test.js`, `tuning.test.js` green.
- [ ] Profile in `RAID_PROFILES`; simulated (65% learner beats it in a handful; PROFILES=1 table looked at); fairness
      rule stated in one line (more hearts or which protecting ability).
- [ ] `fx/<motif>.jsx` with effect, floater and juice per fx key; `[data-down]` hold; `abilityfx.test.js`,
      `floaterFit.test.js` green.
- [ ] `impact/bosses/<motif>.js` + `.parts.jsx` registered in `index.js` and `allParts.js`; new glyph; unique strike,
      assault pair and knockout; `impact.test.js`, `assault.test.js`, `koHandover.test.js`, `windFace.test.js` green.
- [ ] Entrance in `ENTRANCES` with a unique name.
- [ ] Lore and every ability, fx and bestiary key in en, es, zh, ja; no dashes; `raidLore`, `locales`,
      `templateKeys`, `i18n-coverage`, `bestiaryHelp` tests green.
- [ ] `RAID_VOICES` entry; `raidVoices.test.js`, `raidTaunts.test.js` green.
- [ ] `RAID_TINT` entry; `families.js` link with the apex as the tree top; `families.test.js` green.
- [ ] SVG: phase layers, one tinted part, `lg-<motif>-*` wrappers (head, body at least), well-formed, ends `</svg>`;
      `art.test.js` green; `check-art.mjs`, `check-joints.mjs` (added to `STRICT`), `check-moment-clip.mjs`,
      `check-ko-hold.mjs`, `check-idle-breath.mjs`, `check-smooth.mjs` 0 failures with `EBIKI_ONLY=raids/<motif>`.
- [ ] Bake sweep for the motif (`dev/bake-sweep/compare.mjs`): every phase, entrance, ability fx under 0.3% pixel
      difference baked vs `__ebikiNoBake`.
- [ ] `raid-history.mjs` rerun; the apex shows in the version picker.
- [ ] RAID BOSS CHECKMARKS 1 to 8 written out pass/fail on the coordinator's own Phase drawings panel (colour and
      greyscale), idle frames and a test fight at desktop and phone width, both themes.
- [ ] Independent review (did not build it) read the diff and screenshots; findings fixed and re-checked.

Per batch (before the commit that promotes approved apexes):
- [ ] Owner approved each promoted apex by name; the rest stay in `RAID_DRAFTS`.
- [ ] Promotion commit: roster appended in approval order (indices 28 onward, never reused), `RAID_ORDER` placed as
      the owner chose, `PAST_UNLOCKS` row if any threshold moved, `powers.test.js` and `powerUnlocks.test.js` green.
- [ ] `profiles.test.js` "later bosses take longer" green with the new order.
- [ ] Older-build fixture: a state with `boss` = an apex index loaded by the previous roster length stays untouched
      and shows "update Ebiki" (`raidNewerBoss.test.js`).
- [ ] `npx vitest run` green, `npx vite build` ok.
- [ ] Full `check-art.mjs` run (all bosses) 0 failures; run time noted.
- [ ] Asset view Raid bosses tab cold and warm: time to all tiles and long tasks measured before and after; bake
      evictions checked with `__ebikiBakeStats`; family trees tab scrolled at phone width.
- [ ] `package.json` version bumped; commit message grepped for attribution; branch app-expansion, never master.
