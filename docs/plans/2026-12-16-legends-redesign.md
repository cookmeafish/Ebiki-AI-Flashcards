# Legends and Career mode redesign (plan, 2026-12-16)

status: open - waiting for the owner's verdict on the mockups and the two decisions below
**Goal:** Legends and Career mode read as one clear game: one word set, one progress unit, every island previewed on the course home, the bosses' art in front.
**Approach:** redesign the course home, island page and lesson from the mockups below with the app's own look (docs/ui-overhaul.md), keeping every saved progress field as it is.
**Spec:** the review files named below plus this plan's Design, MUST KEEP and User journey sections.
**How to resume:** read "Owner decisions", then build task by task from "Tasks"; mockups in the scratch folder named in "Mockups".
**Confidence:** 6/10 that a newcomer finishes it in one pass; the main risk is the renaming across CareerMap.jsx, LegendsScreen.jsx and NodeRun.jsx without changing stored data.

The owner finds Career mode / Legends "confusing" and "very ugly". A desktop session's review (part 1: 14 findings,
part 2: a redesign brief, plus a MUST KEEP) is in `/tmp/legends-ui-review-2026-12-15.md` and `-part2.md` (outside
the repo). This plan replaces piecemeal fixes with one redesign. **Nothing is built until the owner has seen the
mockups and answered the decisions.**

## MUST KEEP (the owner, 2026-12-15)
The course home shows a preview of EVERY domain (island): its picture, name, what it covers and its boss, the
locked ones too, visible without opening anything. A path that only shows the current island fails. The island page
repeats it as an "All islands" strip.
**Updated by the owner, 2026-12-16** (after the mockups): no boss ART on the course home, in any theme or width ("get rid of the bosses ... to dedicate more of the space to what the user will be studying"). The hero and the island rows show study content instead: what the next lesson teaches, the island's topics, cards and progress. The boss stays as one small text line ("Boss: <name>"), and bosses still appear inside the fights. This replaces item 25's "every row keeps a small boss face".

## Part 1 findings, checked in the real app (dev server, desktop 1570 px, dark)
| # | Finding | Holds? | Where it goes |
|---|---|---|---|
| 1 | Locked buttons look clickable | Only with cheats on (`fightLook` ghost + `disabled={locked && !cheat}`) | Task 4: locked = always dimmed + lock icon + why |
| 2 | "SY0 701" loses its hyphen on the start tile | Not checked yet | Task 2 |
| 3 | "Add to deck" disabled with no reason | Not checked yet | Task 5: reason line under the button |
| 4 | Final raid tile tiny and empty | Holds (locked branch is a 40 px row) | Task 2: full tile in the island grid |
| 5 | Lesson cards have no "read" state | Holds | Task 5 |
| 6 | Start-choice mascot cramped | Not checked yet | Task 6 |
| 7 | Narrow column | Holds (about 840 of 1300 px) | Tasks 2 and 3: max width 1240 px, two columns |
| 8 | Too much red | Holds | Task 1: one accent per island, brand red only for "you are here" |
| 9 | Hairline progress bars | Holds | Task 1: 10 px bars |
| 10 | Small dark boss portraits | Holds partly | Tasks 2 and 3: boss big in the hero and the island rail |
| 11 | Islands below the fold | Holds partly (start at about 790 px) | Task 2: hero + route stepper, islands start at about 600 px |
| 12 | Long region titles | Holds | Task 3: "Part N · objective title" only |
| 13 | Bullet capitalisation | Not checked yet | Task 5 |
| 14 | Cheat pills scattered | Holds | Task 7: one "Test tools" pill in the header |

## Design
- **One word set everywhere**: Course > Island > Part > Lesson; a Part ends with its **Guardian**; an island ends
  with its **Island boss**; the course ends with the **Final exam**. "Region", "objective", "domain", "step",
  "area", "raid" (for course bosses), "checkpoint", "Codex" and "Briefing" leave the course screens ("raid" stays
  only for the Practice tab's daily raid). The objective number stays as small text under a Part ("Objective 1.2").
- **One progress unit, lessons**, plus one **Exam ready** bar on the course home (lessons done and guardians beaten,
  weighted by each island's share of the exam). Each island tile: lessons, guardians, its share of the exam, and
  about how many hours it takes.
- **Course home**: the title, Exam ready, a hero with the current island's boss BIG on its lair, the next lesson and
  one green Continue; a route stepper (Island 1 to 5, then Final); a grid with EVERY island plus the Final exam
  (picture, name, what it covers, boss, progress, action: Continue / Continue island / Open any time; locked:
  what opens it); "More for this course": Exam practice (last and best score), Acronyms (core learned), Cards learned
  (and how many are in your own deck), Passport, Your own adventure (its own progress, switch without loss).
- **Island page**: banner on the lair; left, the island's Parts, the current one opened as a winding path of lesson
  bubbles (done, up next, locked) ending at its Guardian, the others folded with their guardian portrait; right, a
  sticky rail with the island boss big (what opens it), lessons and cards learned, Acronyms, Practice your misses
  (was "Weak spots"), About this island (was "Briefing"); below, the All islands strip.
- **Lesson**: a focused screen: ✕, a 4-segment bar (read, then quiz), Ebi's one-line intro, numbered cards that
  open one at a time and tick "Read" (meaning, example box, key points with capitals), Ask Ebi / Memory hook / Add to
  my deck with a one-line reason; a sticky footer "2 of 3 read" and Start the quiz (enabled once all are read).
- **Look**: the app's own system (docs/ui-overhaul.md): depth instead of lines, sentence case (only the 3D CTA is
  capitals), drawn line icons instead of emoji, `.duo-cta` for the single main action per screen, both themes.

## User journey
Three fresh agents, none shown the code, each judged the first mockup from one angle: **A** first-time user and
phone, **B** returning user with saved progress and a power user, **C** what can go wrong plus keyboard and screen
reader. Merged and deduped:
1. What this is and where it ends, first: "5 islands, then the final exam" (A). In the mockup.
2. One word per level, used everywhere (A). Design above.
3. A 3-step first-run intro (learn, quiz, beat the boss), dismissible, shown once (A, C).
4. Plain words for every number: what Exam ready counts, that "12% of the exam" is the exam's weighting (A, C).
5. One big main action; "About 6 minutes" (A, B). In the mockup.
6. A visible reward when a lesson or guardian is done (A).
7. Phone: 44 px targets, nothing hover-only, Continue above the art, one-column rows (A, C). Mockup revised: the
   phone hero puts Continue first.
8. Every island shows its own state: started-but-not-current islands say "Continue island" (B). Mockup revised.
9. Saved progress survives untouched: the new names are display only; no data rewrite, re-lock or re-sort; layout-1
   courses (objectives + checkpoints) still draw, with their own totals (B).
10. Old features stay one click away: Exam practice with its scores, Acronyms with core progress, Cards learned,
    Passport, Legendary, chests, helpers, nemesis, Practice your misses, Retake placement / set level (under "More")
    (B). Mockup revised; Legendary, chest and helpers become small badges on the island tile.
11. Guardians beaten per island on every tile (B). Mockup revised.
12. Your own adventure shows its progress and switches without loss (B). Mockup revised.
13. A one-time "same progress, new names" note for returning users (B).
14. A language deck shows its own map, never the course (B; see decision 1).
15. The course boss and the daily raid never share a name (B). Design above.
16. Each island tile is one real button: Tab, Enter, visible focus; its screen-reader name says island, name,
    lessons, share of the exam, boss and state; aria-current on the current one; a locked one stays focusable and
    says what opens it (C).
17. Progress bars are progressbars with a text value; nothing by colour alone (check, dot, lock shapes) (C).
18. Small text at least AA (4.5:1) in both themes; long titles in German or Japanese clamp without breaking the grid;
    at 200% app zoom the tiles fall to one column (C).
19. Boss art slow or failing: a fixed-size placeholder with the boss name; Continue works without it (C).
20. Brand-new course: "Start here: lesson 1"; all islands done: "The final exam is open"; unlocking it is announced
    (C).
21. No AI key: the home stays usable; Continue says a key is needed for the quiz (or self-grades) before the click
    fails (C).
22. Anki closed or offline: "Cards learned" says adding waits for Anki; the home draws from saved data (C).
23. Mistaken clicks: Back and Esc return to the tile you came from; a boss fight asks before starting (C).
24. Landmarks: h1 title, h2 "Your journey" with the islands as a list, extras as their own group (C).
25. From the owner's retest on his own app (2026-12-15, phone 390 and 360 px): the islands start about two screens
    down on a phone (L2), so they come right after the hero; the final row is cut to "Final rai..." (L2); phone rows
    drop the boss face (L3, breaks the MUST KEEP), so every row keeps a small boss face; Ebi's picture takes 45% of the
    lesson's first screen (L4), so it sits small beside the bubble; a locked island boss must read as a lock, not only
    faded art (L5). Cheat buttons look clearly different from real ones (a correction: the active-looking locked boss
    buttons were cheat buttons, meant to work).

## Owner decisions (DECIDED 2026-12-16, relayed by the coordinator)
- **Mockups approved.** The course home has no boss art (MUST KEEP note above). The island and lesson pages stay as
  mocked, bosses included ("island-dark and lesson-dark look good").
- **1: YES**, a deck the course doesn't fit shows its own adventure map first, with the course as a small "Also
  available" tile. PLUS (new, Task 10): "for legends mode on a custom deck i want options to generate new cards with
  settings like discover or to just solely use the deck and whatever the user adds to the deck."
- **2: YES**, course cards stay a library, and "Add to my deck" is one tap per card or per lesson ("in case its
  something that the user already knows that doesn't want to study for later").

## Owner decisions as first raised
1. **Offer the course in a deck it doesn't fit?** The project notes say the course tile shows first in ANY mode with
   one step ("Open it in" a fitting mode); the brief says offer it only in a deck it fits. Recommendation: a fitting deck
   opens the course; any other deck shows its own map first, with the course as one small "Also available" tile.
2. **Course study and the deck.** The owner's rule (2026-11-15) is "the course is a library, the deck is yours"; the
   brief suggests course study should count in the deck. Recommendation: keep the rule, but say it plainly on the
   home ("41 of 1141 learned here · 12 in your own deck for Study") and make "Add to my deck" one tap per card or
   per lesson.

## Context
- Files: src/features/legends/CareerMap.jsx (course map, island page), LegendsScreen.jsx (start choice, header), NodeRun.jsx (lessons, ItemCard), career.js (course data, regions), src/features/ui.jsx (ChunkyButton), src/config/tokens.js, docs/ui-overhaul.md.
- Traps: a renamed word is display only (stored keys like `stage: 'region'` stay); layout-1 courses must still draw; raid art is never redrawn (generation paused).

## Checks for this project
`npx vitest run`, `npx vite build`, the run-ebiki drive script on port 3001, Playwright bundled Chromium screenshots at 1570 and 400 px in both themes.

## Constraints for every task
Both themes, phone and desktop, every label through t() in four locales with no em dashes, no stored data rewritten, QA triple check per CLAUDE.md.

## Watch for
The Hydra and other raid drawings depend on ability state classes; locked states with cheats on; long titles in other languages.

## Tasks
### Task 1: Shared look
**Files:** change `src/features/legends/CareerMap.jsx`, `src/features/legends/LegendsScreen.jsx`, `src/features/legends/NodeRun.jsx`; test `src/features/legends/careerLook.test.js`
**Uses / provides:** none
- [x] Shared look: island accents (one per island, from the course package), 10 px bars, drawn icons for every
  emoji in the course screens, sentence case. Check: `npx vitest run` green; screenshot sweep of every Legends
  screen in both themes shows no emoji icon and no all-caps label except the CTA.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 2: Course home
**Files:** change `src/features/legends/CareerMap.jsx` (CourseOverview, IslandCard, FinalRaidCard); create `src/features/legends/careerProgress.js`; test `src/features/legends/careerProgress.test.js`
**Uses / provides:** provides `examReady(map)` and `islandProgress(area)` in careerProgress.js
- [x] Course home (hero, Exam ready, route stepper, every island + Final, More for this course), each state from
  the journey list (new, mid, all done, no key, Anki closed). Check: drive script screenshots at 1570 and 400 px, both
  themes, 100% and 200% zoom; a test that every island of the package renders a tile with name, summary and boss.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 3: Island page
**Files:** change `src/features/legends/CareerMap.jsx` (IslandPage, RegionCard, RegionBossRow); test `src/features/legends/careerProgress.test.js`
**Uses / provides:** uses `islandProgress(area)` from task 2
- [x] Island page (parts, winding path, guardians, sticky boss rail, All islands strip). Check: screenshots as
  task 2; a test that a layout-1 course still renders.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 4: Locked states everywhere
**Files:** change `src/features/legends/CareerMap.jsx` (fightLook), `src/features/ui.jsx`; test `src/features/legends/careerLook.test.js`
**Uses / provides:** none
- [x] Locked states everywhere: dimmed, lock shape, what opens it, focusable. Check: screenshots with cheats off
  and on; a test that a locked action is `aria-disabled` with a reason.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 5: Lesson screen
**Files:** change `src/features/legends/NodeRun.jsx` (ItemCard, lesson view); test `src/features/legends/lessonRead.test.js`
**Uses / provides:** none
- [x] Lesson screen (read states, sections, add-to-deck reason, sticky footer). Check: screenshots; a test that
  Start the quiz enables only when every card is read. Built as `LessonScreen.jsx` + pure `lessonRead.js` (tested);
  read marks live for the page life only; a done lesson is never gated; drove "open every card" in the real app:
  disabled before, enabled after.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 6: First-run intro and the "new names" note
**Files:** change `src/features/legends/CareerMap.jsx`; test `src/features/legends/careerProgress.test.js`
**Uses / provides:** uses `islandProgress(area)` from task 2
- [x] First-run intro and the "new names" note (shown once each). Check: a test on the once-only flags;
  screenshots. `courseNotice` / `noticeSeenPatch` in careerProgress.js (tested); flags `courseIntroSeen` /
  `courseNamesSeen` in Legends' feature settings; a new course gets the intro, a course with progress the names note,
  dismissing either marks both. Drove "Got it" in the real app: the note goes.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 7: One "Test tools" pill for cheats. Check
**Files:** change `src/features/legends/CheatUI.jsx`, `src/features/legends/CareerMap.jsx`
**Uses / provides:** none
- [x] One "Test tools" pill for cheats. Check: screenshot with cheats on shows one pill and no scattered ones.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 8: Names
**Files:** change `src/i18n/locales/en.js`, `es.js`, `zh.js`, `ja.js`
**Uses / provides:** none
- [x] Names: the new word set in all four locales, old keys retired. Check: `locales.test.js` and
  `i18n-coverage.test.js` green; grep shows no "region"/"objective"/"domain" text on the course screens.
  Done: result titles ("Part N cleared!", "Cleared!"), "Back to Island N" (its place, `islandNumber`, not the package's
  "1.0"), the course pick text, the mock exam's island words, the old checkpoint label; `lg_careerStart`/`lg_careerOwnMap`
  retired. The rendered text of home, island and lesson (fresh and mid) names none of the old words except the names
  note (it explains the change), the plan's small "Objectives 1.1" line and the course package's own island blurb.
- [x] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 9: Journey walk and quality verdict
**Files:** create `docs/reviews/2026-12-16-legends-journey-walk.md`
**Uses / provides:** none
- [ ] Journey walk and quality verdict: a fresh agent walks the built screens against every journey item
  (`docs/reviews/` "# Journey walk") and an independent judge gives the verdict; fails fixed. Check: the report
  exists with every item passed.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green, build ok.

### Task 10: Where a custom deck's adventure gets its cards (owner decision 1, 2026-12-16)
**Files:** `src/features/legends/` (the adventure start and its settings), `src/i18n/locales/*.js`, a pure module + test
**Uses / provides:** a per-deck setting `cardSource`: `'generate'` | `'deck'`
- [x] Design first, from user angles (first-time user, returning user with a map, no AI key, a deck with very few
  cards, phone): one clear choice when the adventure starts AND in its settings: "Generate new cards" (Ebi plans
  new material, with Discover-style settings: kinds of cards, level, how many) or "Only my deck's cards (plus what I
  add)" (no generated items; the map is built from the deck's own notes and grows as cards are added). Say what each
  means in plain words, what happens to an existing map when switching, and what "only my deck" does with too few
  cards. Write the design into this plan before building. Check: the design section exists with its angles.
  **Design (written 2026-12-16, before building).** Angles: first-time user (F), returning user with a map (R), no AI
  key (K), a deck with very few cards (S), phone (P).
  - Where it is asked (F, P): one screen at the adventure's start, before the questionnaire, with two big tiles (the
    `choiceProps` radio pattern, Tab + Enter/Space, stacked on a phone), nothing preselected, a Continue button that
    stays off until one is picked. The same two tiles live under the map's settings row ("Where cards come from") and
    in Settings > General > Legends, one shared component (CLAUDE.md "Onboarding": same words and choices).
  - The words (F): "Generate new cards: Ebi plans new topics and writes the lessons. Good for learning something new."
    and "Only my deck's cards: the map is built from the cards already in this deck, and grows as you add more. Ebi
    writes nothing new to learn." A one-line "You can change this later" under them.
  - Generate (today's behaviour) gains the Discover-style settings (kinds of cards, level, how many per lesson), folded
    under "More options", defaults equal to today's so nothing changes for anyone who skips them.
  - Only my deck: the map's areas come from the deck's notes with NO AI call for content (K): grouped by the deck's
    own tags (a tag with 6+ notes makes an area, in the order the cards were added), the rest in chunks of
    `ITEMS.max`; each item is a note's front and back with `cardNoteId` set, so "Add to deck" never offers it again.
    Area titles come from the tag name, or "Cards 1 to 12". Questions still need a key (K): without one the map and
    lessons show, and the quiz button carries the usual NeedKey note.
  - Too few cards (S): under `ITEMS.min` x 2 notes the tile still shows but says "This deck has N cards. Add at least
    M to build a map from it", and Continue is off for it (never a map of one empty area). A deck with enough cards
    for one area gets one area plus the boss; new cards (CARD added events, checked at map open) append areas.
  - Switching on an existing map (R): the choice is per deck (`cardSource` on the deck's record, read through one
    pure helper). Switching never deletes progress: the current map is parked like a course (`park-<mode>-adventure`
    slot per source), and switching back restores it. The settings tile says so: "Your current map is kept and comes
    back if you switch again."
  - Phone (P): tiles full width, text 14 px, the too-few note under its tile, never beside it.
  - Pure module `cardSource.js`: `cardSourceOf(record)` ('generate' default for every existing deck, so no data
    conversion is needed: an absent field reads as today's behaviour), `deckSourceReady(noteCount)` → `{ ok, need }`,
    `deckAreas(notes, { tags })` → areas with items (tested on invented decks: tagged, untagged, mixed, 0, 1, exactly
    the minimum, duplicates by front, HTML fronts).
- [x] Build it, with a pure, tested module for the choice and the map's card source, and an onboarding moment where the
  adventure first starts (CLAUDE.md "Onboarding"). Check: `npx vitest run src/features/legends` green; screenshots
  of both choices at 1570 and 390, dark and light.
  Built (2026-12-16): `cardSource.js` (+ test), `CardSourceChoice.jsx`, wired in LegendsScreen (first start), MapView
  (More > Where cards come from) and Settings > General > Legends. One change from the design: the setting is stored
  ON THE MAP (`map.source: 'deck'`, absent = generate; Generate's options in `map.start.gen`), not on the deck record:
  a deck's map is already per deck, features have no generic mode-field writer, and an absent field needs no data
  conversion. Each choice keeps its own map (park slots `adventure` and `deck`), so switching never loses progress.
  Generate's "More options" (kinds, level, new cards per lesson) are prompt lines only; at their defaults the prompts
  are byte-identical (tested).

### Task 11: Mid-part bosses (mini guardians) (owner request 2026-12-16; built 1.106.0, review open)
**Why:** a Part teaches 22 to 37 new cards, then one 15-question guardian. The owner judges by new cards: "basically
all of them need it". **Files:** `career.js`, `careerProgress.js`, `CareerMap.jsx`/`IslandScreen.jsx`, `CourseHome.jsx`,
`map.js` (version read), `src/server/dataConversions.js`, `src/i18n/locales/*.js`, tests.

**1. Measured** (the shipped package built with `buildCareerMap`; cards = taught items, never briefings or acronyms;
script `/tmp/claude-1000/s/787807346055/scratchpad/split2.mjs 18`). Rule, from the data: a stretch holds at most `CAREER.stretchMax` = **18** new
cards; a Part of more than `CAREER.splitFrom` = **22** cards is cut at lesson boundaries into the FEWEST stretches of
at most 18, as even by cards as possible (the exact search `cutRegions` already runs, with k fixed). Why 22 and 18: the
owner's band is 12 to 18; a 22-card Part split would make stretches of 10 to 11 (under 12), and 23 to 24 never occurs
(the data jumps from 22 to 25). Result: **26 mini guardians** (two Parts get two), longest stretch **37 → 18** cards
(the three unsplit Parts stay at 22), shortest 10.

| Isl | Part | Lessons | Cards before | Cards per stretch after | Minis |
|---|---|---|---|---|---|
| 1 | 1 | 11 | 30 | 14 + 16 | 1 |
| 1 | 2 | 9 | 27 | 13 + 14 | 1 |
| 1 | 3 | 9 | 30 | 16 + 14 | 1 |
| 1 | 4 | 14 | 29 | 14 + 15 | 1 |
| 2 | 1 | 6 | 22 | 22 (short: no split) | 0 |
| 2 | 2 | 15 | 33 | 16 + 17 | 1 |
| 2 | 3 | 12 | 29 | 15 + 14 | 1 |
| 2 | 4 | 11 | 37 | 10 + 13 + 14 | 2 |
| 2 | 5 | 17 | 35 | 13 + 11 + 11 | 2 |
| 3 | 1 | 10 | 35 | 18 + 17 | 1 |
| 3 | 2 | 10 | 34 | 18 + 16 | 1 |
| 3 | 3 | 9 | 30 | 14 + 16 | 1 |
| 3 | 4 | 13 | 32 | 17 + 15 | 1 |
| 4 | 1 | 7 | 26 | 11 + 15 | 1 |
| 4 | 2 | 14 | 29 | 14 + 15 | 1 |
| 4 | 3 | 8 | 30 | 15 + 15 | 1 |
| 4 | 4 | 11 | 32 | 16 + 16 | 1 |
| 4 | 5 | 16 | 35 | 18 + 17 | 1 |
| 4 | 6 | 14 | 34 | 18 + 16 | 1 |
| 4 | 7 | 11 | 34 | 16 + 18 | 1 |
| 4 | 8 | 12 | 34 | 18 + 16 | 1 |
| 5 | 1 | 13 | 36 | 18 + 18 | 1 |
| 5 | 2 | 10 | 29 | 13 + 16 | 1 |
| 5 | 3 | 13 | 31 | 14 + 17 | 1 |
| 5 | 4 | 9 | 25 | 12 + 13 | 1 |
| 5 | 5 | 8 | 22 | 22 (short: no split) | 0 |
| 5 | 6 | 8 | 22 | 22 (short: no split) | 0 |

**2. Question counts** (c = new cards in a stretch; `count` stored on the node, sample via `careerQuizItems`):
- Mini guardian: `clamp(round(0.7 × c), 8, 12)` over ITS stretch only (10 cards → 8, 14 → 10, 18 → 12).
- Guardian: `clamp(round(0.7 × cLast) + mix, 12, 20)`, mix = `round(0.2 × cBefore)` (at least 2 when split) drawn
  shakiest-first from the earlier stretches (`mixIds` beside `itemIds`). 14 + 16 → 11 + 3 = 14; 18 + 18 → 13 + 4 = 17;
  10 + 13 + 14 → 10 + 5 = 15; an unsplit 22 → 15. The guardian's minimum (12) equals the mini's maximum, so a mini is
  never the longer fight. Pass rules unchanged (`PASS.boss`, lives from `bossOdds`). Raids and the final: unchanged.

**3. Art verdict: NOT enough distinct drawings.** 40 Legends motifs; the course already uses 32 (27 guardians in
`CAREER_REGION_BOSSES` + 5 island motifs castle, swamp, clockwork, lab, library). Unused: forest, ocean, sky, desert,
carnival, arcade, sweets, primeval = **8 for 26 minis**. Raid drawings (21 unused) are NOT a fit: a raid boss reads
bigger than a guardian, they are the Daily raid's roster, and the Legends fight would need a second art path.
Recommended fallback (default unless the owner picks another): **motifs repeat across islands, never within one**: a
mini never shares a drawing with any guardian, mini or the motif of ITS island; the 8 unused go first; no drawing
appears more than twice in the course. Checked assignment (`/tmp/claude-1000/s/787807346055/scratchpad/art.mjs`): 1.1 forest, 1.2 ocean, 1.3 sky,
1.4 desert, 2.2 carnival, 2.3 arcade, 2.4 sweets + primeval, 2.5 city + mountains, 3.1 lab, 3.2 stage, 3.3 volcano,
3.4 swamp, 4.1 ice, 4.2 castle, 4.3 graveyard, 4.4 space, 4.5 clockwork, 4.6 underworld, 4.7 moonlit, 4.8 pirate,
5.1 jungle, 5.2 fungal, 5.3 dojo, 5.4 crystal. Each mini has its OWN name (table `CAREER_MID_BOSSES`, topic-named like
the guardians, e.g. "The Phishing Scout"), so no two minis share a name. Alternative B: the Part guardian's own drawing
in a small "mini" frame (clearly its scout, but not distinct). No new art either way (boss drawing is paused).

**4. Saved progress (the hard part). Chosen: a pure, convergent re-layout on open + a listed data conversion.**
- `addMidBosses(map, pkg)` (pure): never moves or renames a lesson, region or guardian id. It adds nodes
  `${area}-${region}-m${k}` (`kind: 'boss', stage: 'mid'`, `region`, `itemIds` of its stretch, `count`, `motif`,
  `bossName`) after the last lesson of each stretch, and `leg` (1, 2, 3) on lessons. State at insertion: the Part's
  guardian done (or the island done) → the mini is `done` with `passed: 'guardian'`, 0 stars, no XP, no reward, no
  day logged; a lesson AFTER it already done → `optional: true` ("catch-up": open, never blocks, counts only once
  beaten); else required. A guardian not yet beaten gets its new `count`/`itemIds`/`mixIds`; a beaten one is left
  byte-identical (stars, bestScore, attempts). Marker `career.mids: 1`; a second run changes nothing (tested on every
  subset of done lessons, guardians and islands). Runs in the existing course check (LegendsScreen, beside
  `addAcronymTrack`) through `updateMap` (fresh re-read, serialized). A course with no progress is simply rebuilt.
- `normalizeCareerNodes`: the climb key becomes region + leg; a leg's lessons open after the previous leg's required
  mini; a mini opens when its leg's lessons are done; the guardian needs its required minis too. `clearsIsland` and
  `raidLook` exclude `stage: 'mid'` (explicit, tested). Done always stays done.
- **Older builds on a shared folder:** a build reading version 2 would see a `stage: 'mid'` boss as the island RAID
  (`isRaid` = any boss not 'region'), and beating it would clear the island. So `CAREER_MAP_VERSION` becomes **3**:
  older builds read the course as "from a newer build" (failed read, never written; existing contract) until updated.
- **Conversion** (`dataConversions.js` entry `career-mid-bosses`, `olderBuild: 'refuses'`): before the first write
  the map is copied to `map-<mode>.pre-mids` in the Legends store (kept, reused after a crash); a write that fails
  (offline, read-only) is retried at the next open and says so once (`lgc_midsNotSaved`). **Undo** (Settings > Data &
  updates + command) runs pure `removeMidBosses`: drops the mini nodes and `leg`, restores the unbeaten guardians'
  fields from the backup, KEEPS every lesson and guardian done since, and sets `career.midsOff` so they are not
  re-added. Fixture-proven on invented maps (fresh, mid-Part, past the split, guardian beaten, island cleared,
  final open, parked course, corrupt) through the real app (`dev/data-fixtures/` model).
- Exam ready: a mini weighs `MID_WEIGHT` 2 (guardian 3); `passed` minis count as beaten, so a learner's percent never
  drops for work already done (it may dip by under 2 points inside an unfinished Part: new required work).

**5. UI** (screenshot loop, 1570 and 390, both themes):
- Island page: inside its Part, after its leg's lessons, a mini row: a 44 px still portrait (guardian 64 px), a "Mini"
  pill, its name, "{q} questions on lessons {a} to {b}". Passed: muted, "Passed with the guardian". Catch-up: "Optional".
- Course home: hero kind `mid` ("Mini guardian of part {n}: {name}" + "{q} quick questions on your last {l} lessons");
  the "Next guardian" line names the next boss of either kind ("Next: mini guardian {name}, {k} lessons away").
- Keys (4 locales, no dashes): `lgc_midLabel` Mini guardian / Miniguardián / ミニガーディアン / 小守卫;
  `lgc_midReady`, `lgc_midLine`, `lgc_midNext`, `lgc_midPassed`, `lgc_midOptional`, `lgc_midsNotSaved`.

**6. Failing-first tests** (`career.test.js`, `careerProgress.test.js`, `store-park.test.js`, `dataConversions.test.js`):
- [x] On the shipped package: every stretch ≤ 18 cards, Parts ≤ 22 unsplit, exactly 26 minis, cuts at lesson edges.
- [x] Counts: mini in 8..12, guardian in 12..20, guardian ≥ every mini of its Part, mix drawn only from earlier legs.
- [x] Art: no mini shares a motif with anything on its island; unused motifs first; no motif over twice; names unique.
- [x] `addMidBosses` keeps every done lesson, star, bestScore, beaten guardian and island status byte-identical;
  idempotent; convergent over every subset; catch-up and passed states as above; `removeMidBosses` round-trips.
- [x] Climb: leg 2 locked until the required mini; guardian waits for required minis; a mini never clears an island.
- [x] `CAREER_MAP_VERSION` 3; a version-2 reader (MAP_VERSION_READ 2) returns null for it.
- [x] Exam ready never lower for a map whose done Parts gained passed minis; `courseHero` returns kind `mid`.
- [x] i18n: the `lgc_mid*` keys in all four locales (`locales.test.js`).
- [ ] Then `npx vitest run`, `npx vite build`, screenshots looked at, an independent review. (Built 1.106.0: tests,
  build and screenshots done; the conversion proven by `dev/data-fixtures/career-mids-check.mjs`, 11 invented
  folders PASS; the independent review is still open.)

**Open for the owner:** (a) art fallback: repeats across islands (recommended) or the guardian's drawing in a mini
frame; (b) the three 22-card Parts: leave them (recommended) or split them into 11 + 11.

## Mockups
Static HTML in the app's palette and fonts with the real drawings, rendered in the bundled Chromium (desktop dark,
desktop light, phone): `/tmp/claude-1000/s/787807346055/scratchpad/legui/mock/shots/` (`home-*`, `island-*`,
`lesson-*`); before shots in `/tmp/claude-1000/s/787807346055/scratchpad/legui/before/`. Known mockup limits: two
raid drawings (the Hydra, the Night Shift) show only their backdrop in some small static frames; the app draws them
through its own art loader.
