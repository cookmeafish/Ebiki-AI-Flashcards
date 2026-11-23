# Legends walk: the returning user

Angle: someone with saved progress who opens Legends to pick up where they left off. Judged only from what is on
screen. Walked 2026-11-23 on the agent server (port 3001) in Playwright's bundled Chromium by a fresh agent that had
not seen the code. Saved by the coordinator from the agent's report (the agent could not write files). Related:
[first-time walk](../first-time/findings.md).

## How the walk was set up
- Real data from the data folder: modes, the Security+ course map, an adventure map (a language mode), a language
  mode with a parked course and a raid siege.
- The real maps have NO progress (every step 0 stars, 0 attempts). To see a returning user, the walk served, in
  memory only, a copy with progress: the first 9 lessons of Region 1 of the course done, the first 3 adventure steps
  done, a few journey days. Nothing on disk changed; every write was stubbed or kept in memory.
- AI replies were stubbed: judge the layout, not the wording of questions, notes and hooks.
- Anki was not running (the real situation).
- The config has cheat mode ON: screens `01` and `03-map-desk-*` show the cheat buttons; the rest were taken with
  cheats off.
- Desktop 1440x900, phone 390x844, zoom 148%.

## Can you tell at a glance where you left off and what to do next?
- **Course, desktop: yes.** The "UP NEXT · Lesson ... · CONTINUE" card is above the fold (`01`, `13-zoom-map`) and
  moves on after a lesson (`08-quiz-phone-6-backmap`).
- **Course, phone: mostly.** The Up next card is on the first screen, but the step list is about 6 screens down
  (`04-map-phone-a` to `-g`).
- **Own adventure: no.** No Up next card, no Continue. On desktop a header pinned over a third of the screen covers
  the path, which runs bottom to top; the current step is a plain circle among others (`11-mode-amer-0`). On phone
  the page opens mid-path with the title off screen (`15-phone-amer-0`).
- **After finishing a step: no direct next.** Only "Back to the map" and "New questions" (`07-quiz-desk-5-end-b`).

## Findings per screen (severity 5 = blocks or misleads, 1 = polish)

### 1. Opening Legends, course map (`01`, `03-map-desk-a..g`, `04-map-phone-a..n`, `13-zoom-map*`)
About 5.5 screens on desktop, 13 on phone: title, three buttons, Up next, two info tiles, 5 islands + final raid, then
the open island again with a second banner, story, briefings, regions, acronyms, raid.
- 1.1 (4) Two levels on one page: a returning user scrolls past the other islands, the final raid and the same banner
  twice before their lessons. Fix: an overview page and a separate island page, or collapse the grid to a strip and
  drop the second banner.
- 1.2 (3) "Start over" sits in the top row styled like Passport, one tap from Continue. Fix: a "…" menu with confirm.
- 1.3 (2) The two info tiles take the space under Up next on every visit. Fix: first visits only, then a small link.
- 1.4 (2) The story box stays open 9 lessons in. Fix: hide it once a step on the island is done.
- 1.5 (3) Lesson tile titles break mid-word ("Confidentialit y") in the 3-column grid (`03-map-desk-d`) and in the
  phone result list. Fix: 2 columns at that width, hyphenated wrapping or a smaller title.
- 1.6 (2) Region headers are run-on titles; the R chip wastes a column on phone. Fix: first objective as title.
- 1.7 (2) Three dashed red "BRIEFING ... Not quizzed." boxes look like warnings. Fix: one quiet link per objective.
- 1.8 (4) The codex count disagrees: island "Codex 0/181", codex "Bronze 23" (`03-map-desk-c` vs
  `09-extras-desk-1-codex`). Fix: the same number in both.
- 1.9 (3, cheat mode only) A cheat pill under every step and locked boss buttons restyled bright red. Fix: one toggle;
  never restyle locked buttons.
- 1.10 (2) A bright WEAK SPOTS button beside the locked raid fight: open or not? Fix: say "optional practice, open now".
- 1.11 (ok) 148% zoom: no clipping.

### 2. Continue to the lesson screen (`05-lesson-desk-0-open`, `06-card-desk-*`, `13-zoom-lesson*`)
- 2.1 (3) No lesson title or position, only "Here are 3 new things". Fix: a header with lesson, region, domain.
- 2.2 (3) Learn it and Memory hook are hidden inside collapsed cards (`06-card-desk-0-expanded`). Fix: show both on
  the collapsed row, or open the first card.
- 2.3 (2) Start questions enabled with no card opened. Fix: keep it, add "2 of 3 not opened yet".
- 2.4 (3) With Anki closed, "Open Anki and pick a deck for this mode" shows while the mode has a deck and the button
  names it (`06-card-desk-3-adddeck`). Fix: "Anki is closed. Open it to add cards", buttons disabled.
- 2.5 (ok) The expanded card and the Learn it modal are clean.

### 3. Quiz (`07-quiz-desk-*`, `08-quiz-phone-0..4`)
- 3.1 (3) The count grows while answering ("1 of 10", then "4 of 12"). Fix: keep "of 10", label retries separately.
- 3.2 (4) On phone the feedback (right or wrong, the answer, Continue) opens below the fold
  (`08-quiz-phone-4-feedback-wrong`). Fix: pin it to the bottom or scroll it into view.
- 3.3 (1) The "New · Meet it" chip means nothing to a learner. Fix: a tooltip or drop it in lessons.
- 3.4 (2) "New questions" top right of a running quiz, as visible as close. Fix: a menu.
- 3.5 (ok) Desktop controls are clear.

### 4. Result (`07-quiz-desk-5-end*`, `08-quiz-phone-5-end*`)
- 4.1 (4) No "Next lesson", only Back to the map / New questions. Fix: a primary "Next: <lesson>".
- 4.2 (2) XP earned is not shown on the result. Fix: "+15 XP" and what each star needs.
- 4.3 (2) The add-missed-items box repeats 2.4 and pushes the buttons below the fold.

### 5. Codex, passport, acronyms, briefing (`09-extras-desk-*`)
- 5.1 (3) Codex tiles are dot diagrams with no legend.
- 5.2 (3) A huge "+ ADD 181 TO MY DECK" at the top, right after the map said the library is not your deck. Fix:
  bottom, smaller, confirm.
- 5.3 (2) "Gold blitz (0)" looks clickable while locked.
- 5.4 (1) The passport shows no earned stamps.
- 5.5 (2) Acronyms card: 3 big full-width buttons. Fix: one primary, drills as links.
- 5.6 (2) The briefing expands inline into a long block mid-map.

### 6. Bosses and raids (`03-map-desk-e/g`, `12-raid-*`)
- 6.1 (3) The map's RAID button with Anki closed opens a bare "Open Anki ..." screen (`12-raid-1-hall`), while
  Practice shows the same boss with a disabled fight (`12-raid-2-practice`). Fix: the raid hall with the reason.
- 6.2 (2) Clicking a locked boss circle on the adventure map does nothing (`12-raid-3-bossnode`). Fix: say what opens it.
- 6.3 (2) Region boss, domain raid, final raid and Weak spots: a lot of vocabulary for one island.

### 7. Course vs own adventure, modes (`10-switch-desk-*`, `11-mode-*`, `15-phone-*`)
- 7.1 (2) "My own adventure" leaves the course with no confirm; "Resume the course" doesn't say where you were.
- 7.2 (5) The adventure map has no Up next / Continue. Fix: reuse the course card.
- 7.3 (4) The adventure header (title, level, journey grid, 4 buttons) is pinned on desktop over a third of the
  screen; nodes slide under it (`11-mode-amer-0`). Fix: unpin it or pin one line.
- 7.4 (2) The journey heatmap and the level bar are unlabeled.
- 7.5 (3) The path runs bottom to top; on phone the page opens mid-path without a title (`15-phone-amer-0`).
- 7.6 (2) In a mode the course doesn't fit, the first green tile is "Open it in <course mode>" (`11-mode-latam-0`).
  Fix: lead with the adventure there.

### 8. Settings (`14-settings-legends`)
- 8.1 (2) Legends options are about 3 screens deep in Settings > General with no link from Legends.
- 8.2 (ok) The options are clearly worded.

## Ranking, worst to best
1. Own-adventure map (7.2, 7.3, 7.5)
2. Course map page (1.1, 1.8, 1.5)
3. Quiz on phone (3.2, 3.1)
4. Result screen (4.1)
5. Raid entry with Anki closed (6.1)
6. Codex (5.1, 5.2)
7. Lesson screen (2.1, 2.2, 2.4)
8. Course vs adventure choice (7.1, 7.6)
9. Settings (8.1)
10. Acronyms, briefing, passport
11. Learn it modal and the expanded card: the best screens.

## Not verified
Real AI wording (stubbed); a real boss or raid fight (all locked; raids need Anki); real saved progress (simulated in
memory); the light theme.
