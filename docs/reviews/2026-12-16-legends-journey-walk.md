# Journey walk: Legends course redesign (2026-12-16)

Skeleton for plan Task 9 (`docs/plans/2026-12-16-legends-redesign.md`). To be walked by an agent that did NOT build
the screens, then judged by another independent agent. Walked 2026-12-16 by an agent that did not build it; the judge's verdict below is still open.

How to walk: the agent server on 3001 (`npm run dev:agent`), Playwright's bundled Chromium, muted, every data write
and AI host stubbed. The real Security+ course from the owner's setup, at three states: fresh (no progress), mid (some
lessons and one guardian done), done. Widths 1570, 390 and 360; dark and light; app zoom 100% and 200%. Look at every
screenshot.

Screens: course home (`CourseHome.jsx`), island page (`IslandScreen.jsx`), lesson (`LessonScreen.jsx`), the start
choice (`LegendsScreen.jsx`), a result screen, the mock exam's island words (`exam/ExamScreen.jsx`).

## Pass/fail

Walked 2026-12-16 on port 3001, Playwright's bundled Chromium (muted), the owner's real Security+ course read from disk, every data write held in memory, every AI host refused. Progress states fresh, mid, final open, done (injected in memory). Screenshots: `/tmp/claude-1000/s/787807346055/scratchpad/walk/` (scratchpad, not kept in git).

| # | Item | Verdict | Reason | Shot |
|---|------|---------|--------|------|
| 1 | One word set: Course > Island > Part > Lesson, Guardian, Island boss, Final exam; no old words in the UI | FAIL | Home, island and lesson text is clean (scan of every home text dump). But the Passport dialog opened from the course home says "Each area stamps its page when you beat its boss". The island blurb's "domain" is course package text (known exception). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/extras-mid-dark-1570-03-Passport.png |
| 2 | First visit: the "How a course works" intro shows once; "Got it" hides it for good | PASS | Fresh progress shows the 3-step intro; "Got it" removes it (count 0 after). Persistence across a reload NOT verified: every write is stubbed. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-fresh-dark-1570-01-top.png |
| 3 | Returning learner: the "new names" note shows once instead of the intro | PASS | Mid progress shows only the names note; "Got it" removes it. Reload persistence not verified (writes stubbed). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-light-390-01-top.png |
| 4 | Up next hero: Continue first on a phone, content top-aligned, nothing empty | PASS | Phone: title, Continue, then "In this lesson". Desktop: hero with Continue, minutes, next guardian and island boss line. Note: on phone the guardian and island boss line is hidden (see failures). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-light-390-02-y438.png |
| 5 | Island tiles: picture band 2:1, one accent per island, chips never orphan "+N" | PASS | Every island has its picture, name, topic chips, boss line, accent colour; "+N" stays on the line of the last chip at 1570, 390 and 360. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-fresh-dark-1570-02-y606.png |
| 6 | Final exam tile: full size, locked reads as a lock and says what opens it; open state lit with its picture | PASS | Locked: greyed picture, "Locked" tag, lock row "Opens when all 5 island bosses are beaten (0 of 5)". All islands done: lit picture, red border, Fight. Beaten: trophy, Fight again. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-final-dark-1570-02-y606.png |
| 7 | Island page: parts, lessons, guardian per part, island boss; locked rows focusable and say what opens them | PASS | Parts fold and unfold, winding path of lessons, guardian portrait at each part's end, island boss big in the rail with a lock and "Opens when you beat all 4 guardians (1 of 4 beaten)". Bosses kept on the island page. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/island-mid-dark-1570-02-y606.png |
| 8 | Phone lesson rows: titles at most two lines, the "(2/3)" counter kept on the line under | PASS | "Business processes impacting security..." clamps to two lines; "2/3 · Lesson 19 · 3 cards" on the line under. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/island-mid-light-390-03-y876.png |
| 9 | Lesson: cards open one at a time, each marked read; Start quiz off until every card is read | PASS | Start disabled before (true), enabled after all 3 opened; footer "3 of 3 read". Start leads to the quiz (here the stubbed AI refusal shows a clear error with Back to Island 1 / Try again). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/lessonfull-fresh-dark-1570-04-card3.png |
| 10 | Lesson: "Add to my deck" one tap, with a reason when it cannot add | PASS | Anki closed: buttons disabled with "Anki isn't connected. Open Anki to add cards." Anki open (stubbed): one tap made one addNote and the card shows "In your deck"; "Add all 2 to my deck" added the rest and then disappeared. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/lessonfull-fresh-light-1570-anki-06-addedall.png |
| 11 | Lesson: no key shows the NeedKey note, never a dead button | PASS | Footer: "The questions need an AI key. The lesson above works without one." plus "Add an AI key"; Start disabled. Minor: the line under still says "All read. Ready for the quiz." | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/lessonfull-mid-light-1570-nokey-04-card3.png |
| 12 | Result screen: "Part N cleared!" / "Cleared!", "Back to Island N" with the island's place number | PASS | Lesson won via the test tool: "Cleared!", stars, "Back to Island 1" returns to the island page. "Part N cleared!" (guardian win) not walked. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/win-mid-dark-390-01-result.png |
| 13 | Test tools: one pill, only with cheats on | PASS | Cheats on (owner's config): one "Test tools on" pill on home and island. Cheats off: no pill. The quiz screen still shows its own "Win now / Fail now" pills (distinct dashed style). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-dark-1570-nokey-01-top.png |
| 14 | Keyboard: every tile and row reachable, aria-current on the current one, focus visible | FAIL | Tab order makes sense (notice, Continue, 5 island tiles, final, extras, More); Enter opens an island; Back returns focus to the tile; lesson card heads open with Space; card-source tiles pick with Enter; focus ring visible. But the home's current island tile has no aria-current (only the island page's All islands strip has it). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/keys-mid-dark-1570-01-focus6.png |
| 15 | Highest app zoom / 200%: tiles fall to one column, nothing cut | PASS | App zoom 2.0 (the max, 148% shown) at 1570: two columns, nothing cut. 785 px (same CSS width as 200%): one-column rows, nothing cut. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-light-785-z200eq-02-y610.png |
| 16 | Older course (layout 1, objectives + checkpoints) still draws with its own totals | NOT WALKED | No layout-1 course in the owner's data; only the unit test covers it. | - |
| 17 | Dark and light: every text readable, no hardcoded colour | PASS | Home, island, lesson, card source at 1570/390/360 in both themes: all text readable. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-done-light-1570-02-y606.png |
| 18 | No console or page errors on any screen | PASS | No page errors and no console errors except the 503s from the AI hosts this walk refuses on purpose. | (console log per run) |
| J1 | Course home has NO boss art; every island previewed (picture, name, covers, boss, locked too) | PASS | Home shows island pictures only; boss names as text; final tile previewed locked. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-fresh-dark-1570-03-y1212.png |
| J2 | Island and lesson pages keep their bosses | PASS | Island page: boss rail, guardian portraits, All islands strip with boss art. (The lesson page itself shows Ebi, no boss: same as the approved mockup.) | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/island-mid-dark-1570-03-y1212.png |
| J3 | Every island tile shows guardians beaten (journey item 11) | FAIL | Tiles show lessons, cards, share of the exam, hours; guardians only in the screen-reader label. Only the header shows "1 of 27 guardians beaten". | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-dark-1570-02-y606.png |
| J4 | Mid course: Up next / Continue, guardian and island boss line | PASS (desktop) | "Next guardian: The Trust Mirror · 7 lessons away. Island boss: The Warden of Controls." Hidden on phone. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-dark-1570-nokey-01-top.png |
| J5 | Exam practice card | PASS | Opens the practice set with per-island readiness, timer choices. Last/best score not seen (none recorded in the data). | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/extras-mid-dark-1570-02-Startapracticeexam.png |
| J6 | Acronyms card | PASS (minor) | Shows "Core first. 0 of 227 core learned · 0 of 321 in all". Clicking it opens Island 1's page, not the acronym sets. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/extras-mid-dark-1570-01-Acronyms.png |
| J7 | All done: final open and lit, then beaten | PASS | Exam ready 99% until the final is beaten (by design), then 100% and "Course complete". Stale: "Your journey" still says "The final exam opens when all 5 island bosses are beaten." | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-done-light-1570-02-y606.png |
| J8 | Custom deck: card-source choice at the first start, nothing preselected, Continue off until a pick | PASS | Both tiles, "You can change this later"; Generate shows More options (kinds, level, cards per lesson); a 3-card deck says "Add at least 5 more" and keeps Continue off. | /tmp/claude-1000/s/787807346055/scratchpad/walk/t10/garden-dark-1570-02-source-none.png |
| J9 | Only my deck with no AI key | PASS | Map built from the deck (Herbs 8, Veg 22, each item linked to its note) with no key. | /tmp/claude-1000/s/787807346055/scratchpad/walk/t10/garden-light-390-nokey-06-map.png |
| J10 | Switch in settings and back, progress kept; failed generate falls back | PASS | Map More > Where cards come from and Settings > General > Legends show the same tiles. Switching to Generate with the AI refused shows the error with "Use my deck's cards instead", which brings the parked deck map back (same areas). Kept progress only checked on a map with no progress. | /tmp/claude-1000/s/787807346055/scratchpad/walk/t10/garden-dark-1570-10-after-switch.png |
| J11 | Phone: every screen good at 390 and 360 | PASS | Home, island, lesson, card source fit at 390; home at 360. Islands come right after the hero. | /tmp/claude-1000/s/787807346055/scratchpad/walk/out/home-mid-dark-360-03-y876.png |

## Failures by severity

Medium
1. Island tiles never show guardians beaten (journey item 11); only the header total and the screen-reader label have it.
2. The Passport dialog, opened from the course home, still says "Each area stamps its page" (old word).
3. The home's current island tile has no `aria-current` (journey item 16).

Minor
4. Phone hero hides the "Next guardian / Island boss" line.
5. Esc does nothing on the island page or the lesson (journey item 23 says Back and Esc); Back works and returns focus to the tile.
6. The Acronyms card opens the island page, not the acronym sets.
7. After all islands are done, "Your journey" still says the final exam opens when all 5 bosses are beaten.
8. No key: the lesson footer says "All read. Ready for the quiz." beside the disabled Start.
9. Adding a card pops the streak celebration over the lesson mid-read.
10. The AI error toast stays on screen after "Use my deck's cards instead" and on the result screen.
11. Final-exam-open state has two main buttons (hero Fight and tile Fight); the result screen still uses emoji (stars, scroll, sparkles).

Not walked: a layout-1 course, a guardian win's "Part N cleared!", reload persistence of the notices, exam practice scores.

## Quality verdict (independent judge)

Open. The judge reads real screens in the owner's setup and answers "is this what a learner would want?", listing
each failure. Failures are fixed and walked again before Task 9 is ticked.
