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
- [ ] Shared look: island accents (one per island, from the course package), 10 px bars, drawn icons for every
  emoji in the course screens, sentence case. Check: `npx vitest run` green; screenshot sweep of every Legends
  screen in both themes shows no emoji icon and no all-caps label except the CTA.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 2: Course home
**Files:** change `src/features/legends/CareerMap.jsx` (CourseOverview, IslandCard, FinalRaidCard); create `src/features/legends/careerProgress.js`; test `src/features/legends/careerProgress.test.js`
**Uses / provides:** provides `examReady(map)` and `islandProgress(area)` in careerProgress.js
- [ ] Course home (hero, Exam ready, route stepper, every island + Final, More for this course), each state from
  the journey list (new, mid, all done, no key, Anki closed). Check: drive script screenshots at 1570 and 400 px, both
  themes, 100% and 200% zoom; a test that every island of the package renders a tile with name, summary and boss.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 3: Island page
**Files:** change `src/features/legends/CareerMap.jsx` (IslandPage, RegionCard, RegionBossRow); test `src/features/legends/careerProgress.test.js`
**Uses / provides:** uses `islandProgress(area)` from task 2
- [ ] Island page (parts, winding path, guardians, sticky boss rail, All islands strip). Check: screenshots as
  task 2; a test that a layout-1 course still renders.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 4: Locked states everywhere
**Files:** change `src/features/legends/CareerMap.jsx` (fightLook), `src/features/ui.jsx`; test `src/features/legends/careerLook.test.js`
**Uses / provides:** none
- [ ] Locked states everywhere: dimmed, lock shape, what opens it, focusable. Check: screenshots with cheats off
  and on; a test that a locked action is `aria-disabled` with a reason.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 5: Lesson screen
**Files:** change `src/features/legends/NodeRun.jsx` (ItemCard, lesson view); test `src/features/legends/lessonRead.test.js`
**Uses / provides:** none
- [ ] Lesson screen (read states, sections, add-to-deck reason, sticky footer). Check: screenshots; a test that
  Start the quiz enables only when every card is read.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 6: First-run intro and the "new names" note
**Files:** change `src/features/legends/CareerMap.jsx`; test `src/features/legends/careerProgress.test.js`
**Uses / provides:** uses `islandProgress(area)` from task 2
- [ ] First-run intro and the "new names" note (shown once each). Check: a test on the once-only flags;
  screenshots.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 7: One "Test tools" pill for cheats. Check
**Files:** change `src/features/legends/CheatUI.jsx`, `src/features/legends/CareerMap.jsx`
**Uses / provides:** none
- [ ] One "Test tools" pill for cheats. Check: screenshot with cheats on shows one pill and no scattered ones.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

### Task 8: Names
**Files:** change `src/i18n/locales/en.js`, `es.js`, `zh.js`, `ja.js`
**Uses / provides:** none
- [ ] Names: the new word set in all four locales, old keys retired. Check: `locales.test.js` and
  `i18n-coverage.test.js` green; grep shows no "region"/"objective"/"domain" text on the course screens.
- [ ] Run `npx vitest run` and `npx vite build`. Expected: all green (the known bank-package C4 failure aside), build ok.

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
- [ ] Design first, from user angles (first-time user, returning user with a map, no AI key, a deck with very few
  cards, phone): one clear choice when the adventure starts AND in its settings: "Generate new cards" (Ebi plans
  new material, with Discover-style settings: kinds of cards, level, how many) or "Only my deck's cards (plus what I
  add)" (no generated items; the map is built from the deck's own notes and grows as cards are added). Say what each
  means in plain words, what happens to an existing map when switching, and what "only my deck" does with too few
  cards. Write the design into this plan before building. Check: the design section exists with its angles.
- [ ] Build it, with a pure, tested module for the choice and the map's card source, and an onboarding moment where the
  adventure first starts (CLAUDE.md "Onboarding"). Check: `npx vitest run src/features/legends` green; screenshots
  of both choices at 1570 and 390, dark and light.

## Mockups
Static HTML in the app's palette and fonts with the real drawings, rendered in the bundled Chromium (desktop dark,
desktop light, phone): `/tmp/claude-1000/s/787807346055/scratchpad/legui/mock/shots/` (`home-*`, `island-*`,
`lesson-*`); before shots in `/tmp/claude-1000/s/787807346055/scratchpad/legui/before/`. Known mockup limits: two
raid drawings (the Hydra, the Night Shift) show only their backdrop in some small static frames; the app draws them
through its own art loader.
