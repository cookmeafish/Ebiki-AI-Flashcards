# Course island page: second independent judge (2026-11-24)

Judge: a fresh agent that neither built the page nor wrote the first judge's report. Checks the fix commit 0746c00
(1.78.2) against the first judge's 8 fails ([2026-11-24-island-page-judge.md](2026-11-24-island-page-judge.md)) and
looks for regressions. Plan: [2026-11-24-course-island-page.md](../plans/2026-11-24-course-island-page.md).

How: the agent server (localhost:3001), Playwright's bundled Chromium, muted, every AI host and every data write stubbed
(the first judge's harness, copied). Every number below is my own measure; the builder's were not reused. "Cheats off"
is the real learner view; cheat mode is the owner's hidden testing tool. Returning = the plan's seed (Domain 1 region 1
cleared, 3 lessons of region 2; Domain 2 started). Newcomer = the saved course map, no progress. Phone = 390x844, app
zoom 100% (1.35); "148%" = app zoom 2.0, the app's max.

Scripts, raw output and screenshots:
`/tmp/claude-1000/-data-projects-Ebiki-AI-Flashcards/2d7bf460-8086-4e63-a8c3-d3b69b98ae0f/scratchpad/judge-isl2/`
(`matrix.mjs`, `flows.mjs`, `misc.mjs`, `kb.mjs`, `mode.mjs`, `toggle.mjs`, new: `f6.mjs`, `z148.mjs`, `parts.mjs`;
output `r-*.txt`, `f-*.txt`, `t*.txt`, `f6-*.txt`, `z148.txt`, `parts-*.txt`; shots in `shots/`, sheets `m-*.png`).

## The 8 fails

| # | Fail | Verdict | Evidence |
|---|---|---|---|
| 1 | Phone overview length (target 2.5 newcomer, 2.0 returning) | FAIL against the target, much better | Returning 2.32 cheats off / 2.51 cheats on; newcomer 2.71 / 2.90; es 2.39, ja 2.33, zh 2.26 (returning, cheats off). Was 3.03 to 3.49. Island rows 94 to 117 px (was 110 to 182). Continue at 0.68 of the first screen in every case. My numbers are about 0.25 lower than the builder's (2.78 / 3.17 with cheats); same harness, so likely a later tweak or theme; the verdict is the same. Sheets m-ph-ret-nc.png, m-ph-new-nc.png, m-ph-ret-ch.png |
| 2 | Phone at 148% | PARTLY FIXED, still FAIL | PASS: the focused h1 is brought into the box (scrollTop 195, focus in view, all 5 islands); back row is "‹ ALL ISLANDS" only, no "1...". FAIL: island titles still split mid-word in the h1: "Architectur / e" (Domain 3), "Manageme / nt" (Domain 5) (m-z148.png, m-ph150-isl.png); the builder's "no split words" holds only for Domain 1. Continue still 2.1 screens down; first lesson 3.37 to 3.93 screens. The app shell takes 48% of the screen at this zoom (header 288 px of 844, bottom bar 115 px, which also shows only 4 of the 6 tabs); the course box is 440 px tall and 195 CSS px wide |
| 3 | Closed region names cut on the phone | PASS | "Change management (part 2 of 2)", "Cryptographic solutions (part 2 of 2)" whole, two lines (m-ph-isl2.png); es/ja/zh fit (m-loc2.png) |
| 4 | Desktop overview over 1.5 with cheats | PASS | 1.48 returning cheats on, 1.47 newcomer cheats off; locked final raid is a compact cell with a small "⚡👑" bypass; cards 258 to 284 px (m-dt-ov.png) |
| 5 | Locked raid shows a solid button in cheat mode | PASS | grey "⚡ FIGHT THE BOSS" under "Region bosses left to beat: 3"; final raid "⚡👑" chip (m-ph-isl-ch.png, m-dt-ov.png) |
| 6 | Back moved the desktop overview | PASS | place kept on all 6 tries, desktop and phone, button and device Back: start 0 → 0, 150 → 150, 120 → 120, 292 → 292 (f6-dt.txt, f6-ph.txt). Edge: a row clicked while only 2% of it showed keeps scrollTop 0, so the focused row is nearly off screen (low) |
| 7 | Stray "📜 1" | PASS | "Helpers: 📜 1" in the button row after a flawless first lesson (shots/mi-back-840ms.png) |
| 8 | es / ja phone first lesson at 1.51 | PASS | es 1.45, ja 1.45, zh 1.38 |
| Plan row 32 | Cross-island Next then Back | NOT RE-RUN | builder's pass only; same-island Next then device Back lands right (f-dt.txt / f-ph.txt F) |

## Regression check (nothing regressed)

| Item | Result | Evidence |
|---|---|---|
| Back from every path: device Back from a step (asks first), step Quit, result Back, Next then device Back, second Back to the overview, Forward | PASS | lands on the island with the played tile focused and in view, then the overview with the row focused (f-dt.txt, f-ph.txt) |
| Focus: island h1 on open, row on Back | PASS | every island, every locale, desktop and phone |
| Keyboard pick of Legends: Continue is the first Tab stop | PASS | kb.txt "Continue: Lesson: Physical security (4/4)" |
| Lesson cards collapsed | PASS | 3 of 3 aria-expanded=false (mi.txt) |
| Course/adventure switch only in the overview header | PASS | 0 on the island page, 1 on the overview; mode switch with an island open and back: overview, no stale island (mo.txt) |
| Banners: topic picture + raid boss | PASS | `[data-banner-boss]` on all 5 islands in every run |
| Region toggle keeps the tapped header still, no Back entry | PASS | header moved 0 px on r3/r1/r4/r2, desktop, phone and after Show on Domain (t1 to t3.txt); history +0 |
| Reduced motion | PASS | Show on Domain scroll final at once (mi.txt) |
| No horizontal scroll | PASS | scrollWidth = clientWidth in every run (en/es/ja/zh, desktop/phone, 100% and 148%) |
| Console errors | PASS | none in any run |
| No data writes while browsing | PASS | only the app's usual stubbed posts; feature-data writes only after a won step or the kind switch (in memory) |
| Four locales at phone width | PASS with a note | fit; ja region header still splits "（2 / 部中 1）" over two lines (m-loc2.png) |
| Island page under 150 ms | PASS | 48 to 116 ms |
| Tests | PASS | legends, i18n, i18n-coverage, nav: 1821 of 1821. Full suite and build not run |

Small things seen, none new to this commit: the Up next meta line on the phone ends in a dangling " ·" when "Show on
Domain" wraps to its own line; at 148% the link itself splits "Show on Domain / 1.0"; a cheat tooltip stays up after a
tap on the phone; one region header showed a square hover tint behind its rounded card in a phone shot.

## Fails 1 and 2 as the owner would use them

### Fail 1: phone overview length
What a real learner (cheats off) sees on the first screen: the course title, Up next with Continue (bottom at 0.68),
the "My own adventure" row and the library line. Continue, the one thing a returning learner usually wants, never
needs a scroll. What they scroll past to reach another island: the Up next card and the library line; the first island
row starts at 1.37 screens, Domain 5 ends at about 2.5. One swipe on a phone. That is not a real problem for a learner.

Where the height goes (returning, cheats off, share of one screen): title 0.25, Up next 0.60, buttons 0.10, library
0.12, rows 1.06, locked final raid 0.30, trademark notice 0.13, padding 0.07. Newcomer adds 0.62 for the two library
tiles.

| Option | Gain | Cost |
|---|---|---|
| A. Accept; restate the target as "Continue on the first screen, every island within 2.5 screens" | none needed; already true for every real learner case (2.26 to 2.39 returning, 2.71 newcomer, only the newcomer's own once-seen tiles over) | the 2.0 / 2.5 numbers stay unmet on paper |
| B. Compact Up next on the phone (meta on one line with "Show on Domain", the objective name cut at a word; Continue right under the title) | about 0.2 screen; the first island row moves onto the first screen; the dangling " ·" goes | the objective name is shortened there (it is whole on the island page) |
| C. Locked final raid as the one-line cell on the phone too (desktop already does this) | about 0.17 screen | the raid boss art leaves the overview until it unlocks (it still shows on unlock) |
| D. Collapse the library tiles for a returning learner | none: already one line once a step is done | n/a |
| E. Move the trademark notice to the bottom of each island page | about 0.13 screen | the notice is already last on the overview, so it costs no scrolling to anything; moving it only adds it to five pages |
| F. Shrink island rows further (drop the picture) | about 0.25 screen | loses the domain pictures the owner asked for; no |

Recommendation: B + C. Together returning ≈ 1.95, newcomer ≈ 2.35, both under target, and the first island row
reaches the first screen, which is the one real gain for a learner. Both are small, local to the overview, and C
matches what desktop already does. If the owner prefers no more changes, A is honest: the page already meets its
purpose; I would not do E or F.

### Fail 2: phone at the app's max zoom
This is a 390 px phone with the app at 148%, so the page is 195 CSS px wide and the app header and bottom bar alone
take 48% of the screen (the header stacks the mode/deck switch to three rows; the bottom bar loses 2 of its 6 tabs).
The course title alone takes about half of what is left, so no change to this page can bring Continue onto the first
screen: even a minimal Up next card leaves it near 1.3 screens. The real cause is the shell, not the island page.

| Option | Gain | Cost |
|---|---|---|
| A. Accept Continue at 2.1 for this page; fix the split titles (smaller h1 under about 260 CSS px, or `hyphens: auto` with the text's language so a break gets a hyphen instead of "Manageme / nt") | the only page-level defect left at 148% is gone | a little CSS on the island h1 (and the overview title) |
| B. A + compact Up next on narrow widths (shared with fail 1 option B) | Continue near 1.3 screens | same as fail 1 B |
| C. Shell work (separate task): on phone widths keep the header to one row at high zoom (mode/deck as one compact control) and keep all 6 bottom tabs | gives back about a quarter of the screen to every screen of the app, not only Legends | outside this change; needs its own design and QA |
| D. Cap the app zoom on narrow screens | everything fits | takes away zoom a low-vision learner chose; no |

Recommendation: A now (with B if fail 1's B is done anyway), and open C as its own task. Count fail 2 as closed for the
island page once the titles stop splitting; the 2.1 belongs to the shell.

## Verdict
6 of 8 fails pass (3 to 8), no regressions. Fail 1 is still over its numbers but is not a learner problem: Continue is
on the first screen everywhere at 100%, and B + C would close it cheaply. Fail 2 is half fixed: focus and the back row
pass, but island titles still break mid-word at 148% (Domain 3 and 5), which should be fixed; Continue at 2.1 screens
is the app shell's cost at that zoom and should go to a shell task.
