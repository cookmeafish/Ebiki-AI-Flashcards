# Course island page: independent judge (2026-11-24)

Judge: an agent that did not build it. Walked the real app on the agent server (localhost:3001), Playwright's bundled
Chromium, muted, every AI host and data write stubbed (harness copied from the builder's, extended with `UILANG`,
`THEME`, `ZOOMKV`). The builder's numbers were not reused; every number below is my own measure.
Plan: [2026-11-24-course-island-page.md](../plans/2026-11-24-course-island-page.md). Walk it answers:
[2026-11-23-legends-walk/](2026-11-23-legends-walk/).

Learners: newcomer = the real saved course map (no progress), read only. Returning = the plan's seed (Domain 1 region 1
cleared, 3 lessons of region 2 done; Domain 2 started), in memory. Cheat mode on unless noted (as in the owner's
config). Zoom: 100% = 1.35, "150%" = 2.0 (the app's max, 148%), set through the real `ebiki-ui-zoom` key.

Scripts and shots: `/tmp/claude-1000/-data-projects-Ebiki-AI-Flashcards/2d7bf460-8086-4e63-a8c3-d3b69b98ae0f/scratchpad/judge-isl/`
(`matrix.mjs`, `flows.mjs`, `toggle.mjs`, `kb.mjs`, `misc.mjs`, `mode.mjs`, `bottom.mjs`, raw output `r-*.txt`,
`f-*.txt`, `t*.txt`; screenshots in `shots/`, side-by-side sheets `m-*.png`). Below, "shots/" means that folder.

## Judge table

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Overview has title, header buttons, Up next, library note, island list, final raid; nothing else | PASS | shots/dt-new-light-ov-top.png, -ov-1.png |
| 2 | Continue visible without scrolling, 8 cases | FAIL (7 of 8) | Desktop 100% new/ret light/dark: bottom at 0.29 to 0.30 of the box; phone 100%: 0.65 to 0.68; desktop 148%: 0.44. Phone 390x844 at 148%: Continue at 2.1 screens (shots/ph150-ret-ov-top.png) |
| 3 | Overview length: desktop at most 1.5, phone 2.5 new / 2.0 returning | FAIL | Desktop new 1.71 (cheats on) / 1.49 (cheats off); desktop returning 1.66 (cheats on). Phone new 3.49 (cheats) / 3.03 (no cheats); phone returning 3.13. es 3.27, ja 3.23, zh 3.35. Island rows on the phone are 110 to 182 px tall, not the planned 64 |
| 4 | Island rows look tappable and open the island page | PASS | whole card/row is a button, "›" on both; every row opens its page (all 5, desktop and phone) |
| 5 | Island page opens at its top with banner (topic picture + raid boss) | PASS | scrollTop 0 on every fresh open; `[data-banner-boss]` on all 5 islands in every run |
| 6 | First open lesson within 1.5 screens | PASS at 100%, borderline in es | Desktop 1.29 to 1.41; phone en 1.17 to 1.48 (new), 1.24 to 1.44 (ret); phone es and ja returning 1.51; desktop 148% 1.99 to 2.18; phone 148% 3.9 to 4.3 |
| 7 | Exactly one region open; the one in progress | PASS | new: r1; returning: Domain 1 r2, Domain 2 r1 |
| 8 | Remembered region kept across a lesson | PASS (unit + builder's app run) | not re-run by me beyond toggles |
| 9 | Region toggles create no Back entries | PASS | history.length +0 after 3 toggles (f-dt.txt, f-ph.txt) |
| 10 | Result Back says "Back to Domain N", lands on that island | PASS | "BACK TO DOMAIN 1.0", lands on security-d1 with the played tile focused (desktop and phone; shots/fdt-E-result.png) |
| 11 | Quit from a running step lands on the island page | PASS | step button "← Back to Domain 1.0"; lands on island, tile focused, in view |
| 12 | Continue → device Back → Back: island page, then overview | PASS | history.back() asks "Leave now?" first, then island page (played tile focused), then overview (row focused); desktop and phone (shots/fdt-A2-island.png, fdt-B-overview.png) |
| 13 | Show on map opens the island at the step, focused | PASS | link "Show on Domain 1.0"; tile focused and inside the box, desktop and phone; reduced motion: final scroll position already set at once (583 immediately and later) |
| 14 | "Up next here" only on the island holding the next step | PASS | on Domain 1 only; absent on Domain 2 to 5 |
| 15 | Bottom "All islands" on phone above the bottom bar | PASS | button bottom 701 px, bar top 766 px (shots/ph-bottom.png) |
| 16 | No sticky bars, no horizontal scroll, no mid-word breaks | PASS at 100%, FAIL at phone 148% | scrollWidth = clientWidth in every case (en/es/ja/zh, both themes, both zooms). Phone 148%: words split in region and tile titles, back row reads "1..." (shots/ph150-ret-isl-security-d1.png). Phone 100%: closed region headers cut with an ellipsis ("Security controls ·...", "Cryptographi...") |
| 17 | Headings and row names | PASS | overview h1 course, h2 islands; island h1, h2 Regions, h3 per region wrapping a button with aria-expanded + aria-controls (target exists); row name "Domain 1.0: General Security Concepts, 15 of 48 steps done. In progress, region 2 of 4"; newcomer "Start here" |
| 18 | Focus to island heading on open, back to the row on Back | PASS at 100%, FAIL at phone 148% | h1 focused on every open, row focused and in view on every Back. Phone 148%: the focused h1 is below the first screen (focus not visible, `preventScroll`) |
| 19 | Reduced motion: no smooth scroll | PASS | Show on Domain with reducedMotion=reduce: scrollTop final at once |
| 20 | Legends from the sidebar opens the overview | PASS | Study → Legends: overview, desktop and phone |
| 21 | Island page under 150 ms, no network | PASS | 51 to 102 ms tap to page in the DOM (Playwright, includes its own overhead); no data or AI request on open; no pop-in of the overview pictures 40 ms after Back (shots/mi-back-40ms.png) |
| 22 | Switch only in the overview header; switches with an island open | PASS | `[data-kind-switch]` 0 on island page, 1 on overview; mode switch with Domain 1 open → other mode's map, switch back → course overview, no stale island; no console error |
| 23 | Library note unchanged | PASS | tiles for a newcomer, one line after a step |
| 24 | Lesson cards collapsed by default | PASS | lesson 1: all 3 item cards aria-expanded=false (shots/mi-lesson.png) |
| 25 | Region bosses distinct, raid after region bosses, final raid | PASS (no change seen) | raid card "Region bosses left to beat: 3" |
| 26 | Layout-1 course | PASS (simulated only) | objective cards with one open; the simulated seed has no checkpoint nodes, so checkpoints could not be judged |
| 27 | Help names the place | PASS (unit only) | helpContext.test.js green; not read back from a real Help prompt |
| 28 | Cheat rows where they were | PASS | ⚡ under tiles, on the raid card |
| 29 | No data writes while browsing | PASS | browsing runs: no feature-data write; only the app's usual stubbed posts (config, keys, players, launchmode hello, course knowledge). Writes happen only when a step is won |
| 30 | Tests green | PASS (subset) | courseNav, nav, helpContext, i18n, i18n-coverage: 118 of 118. Full suite and build not re-run |
| 31 | Device Back from a Continue step lands on its island | PASS | see 12; Electron Alt+Left not run (agents never run Electron); a synthetic Alt+Left in a headless tab does nothing (browser shortcut, not the page) |
| 32 | Result Next across islands, then Back: the NEW island | NOT RUN | not reachable in the seed; same-island Next then Back lands right (f-dt.txt F) |
| 33 | Raid / Weak spots / Legendary / acronyms from an island, then Back | NOT RUN by me | |
| 34 | Return from a step: played tile centred and focused, never body | PASS | every return in f-dt.txt / f-ph.txt |
| 35 | Island page h1, headings in order | PASS | see 17 |
| 36 | Keyboard pick of Legends: Continue first Tab stop | PASS | Tab to Legends, Enter: focus on main, first Tab = "Continue: Lesson: Physical security (4/4)" |
| 37 | focusStep survives StrictMode | PASS | dev server (StrictMode): every Show on Domain landed focus on the tile |
| 38 | Newcomer: Continue, lesson 1, Back: intro still there | PASS | `[data-regions-how]` present, story open (shots/mi-after-lesson1-top.png) |
| 39 | Region toggle keeps the tapped header in place | PASS | 0 to 1 px moved, r3/r1/r4/r2, desktop and phone (t1 to t3.txt) |
| 40 | Phone 148%: Continue on the first screen | FAIL | 2.1 screens down |
| L | Text fits in es / ja / zh at phone width | PASS with notes | no overflow; es "Todas las islas", ja "すべての島" fit; the CJK "breaks" my scan flagged are normal CJK wrapping; ja region header splits "（2 部中 1）" over two lines |
| K | Keyboard: Tab, Enter, Esc | PASS with notes | rows and region headers by Enter/Space; "All islands" by Shift+Tab; Esc does nothing on the island page (not asked for); entering a lesson by keyboard leaves focus on body (lesson screen, not this change) |

## Fails and weak spots, worst first

1. **Phone overview is still about 3 to 3.5 screens** (target 2.5 newcomer, 2.0 returning). Repro: 390x844, RET or
   NOSEED, Legends: box scrollHeight / clientHeight = 3.13 / 3.49 (3.03 with cheats off). Cause: island rows are 110 to
   182 px tall (a small picture floating in an empty left gutter, the badge on its own line, the title wrapping, steps on
   its own line), not the planned 64 px. Shots: shots/m-ph-new-ov.png, shots/m-ph-ret.png (panel 2). Fix: one compact
   row per island: picture at the row's full height on the left, domain + title on line 1, steps and the badge inline on
   line 2, about 72 px; that alone saves about 0.8 screen.
2. **Phone at the app's max zoom (148%) is hard to use and focus is lost.** Repro: ZOOMKV=2.0, 390x844: Continue at 2.1
   screens; the island page's focused h1 is below the first screen (focus invisible); back row shows "1..."; first
   lesson 3.9 to 4.3 screens; words split. Shot: shots/m-ph150.png. Fix: when the focused heading is not inside the box,
   bring it in (scroll the box, not the page root) instead of `preventScroll`; at narrow CSS widths drop the steps text
   from the back row and let the banner shrink further. The app shell itself takes most of the first screen at this
   zoom, which is outside this change, but the focus part is in it.
3. **Closed region headers on the phone are cut with an ellipsis**, so a returning learner cannot tell regions apart:
   "Security controls ·...", "Cryptographi...", at 148% "Secu...". Shots: shots/m-ph-ret.png (panel 4),
   shots/m-ph-new-isl.png (panel 4). Fix: show only the region's first objective name (drop the "· second name" part)
   and allow two full lines before cutting at a word.
4. **Desktop overview over target with cheat mode on** (1.71 newcomer, 1.66 returning; 1.49 without cheats). The
   cheat pill row and the stretched grid (the final raid card with a button makes Domain 4 and 5 cards 418 px tall with
   empty space) cost it. Shot: shots/dt-new-light-ov-1.png. Fix: keep the final raid card's height from stretching the
   row (align-items: start) or give it its own row.
5. **Locked raids show a solid "FIGHT THE BOSS" under "🔒 Beat every domain raid boss to unlock it"** while cheat mode
   is on (final raid on the desktop overview, island raid card). Cheat-only, but it reads as a contradiction. Shots:
   shots/dt-new-light-ov-1.png, shots/ph-bottom.png. Fix: grey outline look plus a ⚡ label on the cheat bypass.
6. **Back can move the desktop overview** when the opened card was only partly visible: start at scrollTop 0 (cheats
   on, Domain 1 card cut by the fold), open Domain 1, All islands: overview lands at 233, not 0. The row is centred
   instead of the place restored. Low. Fix: restore the remembered scrollTop when any part of the row is visible.
7. **A stray "📜 1" line** (the hint-scroll helper count) sits alone between Up next and the header buttons after a
   first flawless lesson, with no label. Shot: shots/mi-back-840ms.png. Fix: a label or tooltip ("1 hint scroll"), or
   move it into the button row.
8. es and ja phone returning: first lesson at 1.51 screens, a hair over 1.5. Low.

Not run: cross-island Next then Back (row 32), raid / Legendary from an island page (33), Electron Alt+Left, Help prompt
read back, a real layout-1 save with checkpoints, full test suite and build.

## Overall verdict
Yes, this is what a learner wants, and the course is clearly easier to use than before. The first screen now says what
to do (Continue near the top on every size at 100%), the desktop course map went from about 4.8 screens to 1.5, the
first lesson of an island is about 1.3 to 1.5 screens from its top instead of 3.3 to 6.5, and Back is consistent: from
any step (device Back, Quit, result Back) the learner lands on that island with the step they played focused, and a
second Back on the overview with the row focused. Keyboard and screen reader structure is right. Nothing wrote data
while browsing and there were no console errors in any run.
Not done yet: the phone overview is still a third longer than its target (fail 1), closed region names are cut on the
phone (fail 3), and at the max zoom on a phone the focus lands off screen (fail 2). Fix 1 to 3 before calling it
finished; 4 to 8 are polish.
