# Mock exam screen: journey walk against plan D7 to D7.9 (2026-12-14)

Walked by an agent that did not build it. Real app on the agent server (port 3001), `dev/legends-walk/walk.mjs`
(Playwright's bundled Chromium, AI hosts blocked, data writes stubbed), Security+ career course, desktop 1400x900 and
phone 390x844, light and dark. 13 walk runs; every screenshot looked at. Screenshots:
`/tmp/claude-1000/s/787807346055/scratchpad/walk/o1` to `o13b` (scratch, not kept). Code read:
`src/features/legends/exam/ExamScreen.jsx` (it was being edited while I walked: the result screen gained "Time ran
out" and "Study these next", and "Submit exam" became "Submit answers"; findings below are on what ran).

Bank today: the full exam is not offered; the screen offers an 18-question practice set (Domain 1: 11, Domain 2: 7
of 20, Domains 3 to 5: 0).

## Verdict table

| Item | Verdict | Reason (screenshot for each fail) |
|---|---|---|
| Entry: "Exam practice" card on the course overview, one tap to the card, one to Start | Pass | Card under Up next, Open goes to the start screen (o1/01, o1/02). |
| Partial-set rule: full exam only when every domain is ready, else a practice set | Pass | Title "Practice set", intro names the 90-question exam as not offered, Start reads "Start the practice set (18 questions)". |
| Every domain listed before Confirm as plain text (G-K8, G-P2) | Pass | Table with "Ready: 11", "Not ready yet: 0 of 16" as words, readable on phone with no sideways scroll (o13/01). |
| D7.1 start facts: count and time, domain split with weight, time choice remembered, pause rule, "this window", no map/deck changes, bank source, honesty line | Pass | All present (o1/03). |
| D7.1 under-20%-of-lessons warning and "Practice an island instead" | Fail | Not built; a learner with 0 lessons done gets no warning (o1/02). |
| D7.1 assembled-whole progress, Retry after 30 s | Pass (partial) | Loading text plus a Retry/Back screen when the bank is missing (code); no 30 s Retry while loading, not needed with a local bank. |
| G-R5 one notice when the full exam first becomes available | Not testable | The full exam cannot be reached with today's bank; no code for the notice was found. |
| D7.3 bar: time, "Question N of M", Flag, Grid, More | Pass | o1/05. Phone: "17:59 1/18" plus three icon buttons with names (o3/02). |
| D7.3 bar height at most 56 real px | Fail (minor) | 76 real px on phone at the default zoom (44 px buttons x 1.35 + padding). |
| D7.3 no feedback during the exam | Pass | No verdict, hint or animation until submit. |
| D7.3 free movement, Clear answer, picking never moves on | Pass | Previous/Skip/Next, Clear answer, key picks stay on the question. |
| D7.3 / G-K1 keys: 1 to 7 and A to G pick, Shift+digit strikes, by physical key | Pass | `2` picked B, `KeyA` picked A, `Shift+Digit3` struck C (o1/05). Keys are ignored while paused and while a layer is open. |
| Strike-out toggle: own Tab stop, "struck out" word, still choosable, saved (G-P3 gap + divider) | Pass | o1/05, o7/02 (dark); divider and gap present. |
| Select-N "1 of 2 chosen", answered only with exactly N | Not verified | The composed sets put the select-N question at a random index; my key presses landed on single-answer questions. Code shows the live count line and checkboxes. |
| D7.3 grid: marks by shape and text, summary, filters with counts, one Tab stop, arrows, Home/End, Enter opens | Pass | o2/04. Tab reaches one cell; Right, Down (one row of 10), End, Home and Enter all worked; Enter put focus on the question heading. |
| G-K3 Up/Down announce "row of N" | Fail (minor) | Cell names read "Question 13 of 18, not answered", no row information. |
| Grid opens with focus on the current cell | Fail (minor) | Focus lands on the "All (18)" filter; Home/End do nothing until the learner Tabs three times. |
| Grid is a layer: Esc and Back close only the grid, focus back on the grid button | Pass | o4: Esc closed it, focus on "All questions"; `history.back()` closed only the grid (w12). |
| Clock keeps running while the grid is open (agreed rule, G-K4) | Pass | 17:20 then 17:16 three seconds later with the grid open (w2). |
| G-K4 named Pause, clock stops, question hidden | Pass | o3/04: "Paused", time held at 17:51 for 3 s, key `1` ignored. |
| G-K30 hide the timer | Fail | On phone "Timer hidden" is drawn over "1/18" (o3/05-p-hidden.png). Works on desktop. |
| K29 / G-P1 "Time left" on demand from a named button | Fail (minor) | No such button or More item. |
| D7.4 warnings visible and announced, "Behind pace" as text | Pass | "1 minute left." and "Behind pace" shown in flow (w12); half-time and 30/10/5 from the same code path, not waited for. |
| G-P5 time up closes every layer, then grades; result says so | Pass | Grid open at time up: grid gone, result shown, focus on the result heading, "Time ran out. Questions not answered count as wrong." (o9/01). |
| G-P6 Submit in the grid and in More, never where Next sits; Next on the last question opens the grid | Pass | o2/03 (last question: "All questions" in Next's place), o2/04, o3/03. |
| Submit always asks and names unanswered and flagged counts | Pass | "Submit the exam now? 17 questions are not answered. 0 are flagged." (o2/06). |
| Cancel on the Submit confirm returns to where it was | Fail (minor) | Submit from the grid closes the grid before asking; Cancel lands on the question, not back in the grid (w2). |
| Leaving asks once (exit button, Back) | Pass | More > Leave asks; `history.back()` asks with the same words; Cancel stays on the same question (w12). |
| Leaving asks on Esc (D7.3) | Fail | Esc on the question screen does nothing (o2/01-after-esc.png); no dialog, no exit. |
| Esc closes the More menu, focus returns to More (K11) | Fail (minor) | The menu closes but focus drops to the page body (w3). |
| G-K2 arriving on a question announces its state | Pass | Live region "Question 1 of 18, answered A" (w12); heading takes focus on each move. |
| D7.5 / resume: "Resume (n of M answered, time left)" or Discard; same question, picks, flag and time back | Pass | o3/08: "2 of 18 answered, 17:40 left"; resumed on Q2, flagged, 17:38 (o3/09). |
| A running exam stays on screen until the learner leaves or submits | **Fail** | About 25 s into a run the exam is thrown back to the start screen with no question asked (w8: run on screen at 17:53 to 17:35, then the start screen; the same happened in o7/05-newer.png with the Leave dialog still open). Cause: `load` in `ExamScreen` depends on `map` (`useCallback(..., [courseId, map])`, line 108), and any map write (the course check, a level or tally write) gives a new map object, so the effect re-runs `load`, sets phase `loading`, and unmounts the run. Answers survive (the resume offer comes back) but the learner is kicked out mid-exam; a result screen can be wiped the same way. |
| G-R3 stale run: shows its start date; after 14 days "Discard or finish", never discarded by itself | Pass (partial) | Faked 16 days: "Started 16 days ago: finish it or discard it." with Resume and Discard; nothing removed (w6). A run under 14 days shows no start date. |
| G-R7 run from a newer version: kept, "Update Ebiki", Discard | Pass | o7/05: "saved by a newer version of Ebiki. Update Ebiki to resume it." with Discard. |
| D7.5 / G-R9 a run from another copy of the course: kept, each cause named | Fail (minor) | One shared sentence ("another data folder, or the course was started over"), not each cause on its own; parking not named. Not shown in the walk because the kick above interfered; read from the strings. |
| G-R8 keyed by course id plus `mapCreatedAt` | Pass | Key `ebiki-exam-run-security-plus-sy0-701`, checked against `mapCreatedAt`. |
| G-R10 a failed run write shows a quiet note | Pass (code) | `lgx_examSaveFailed` in flow; not forced in the walk. |
| G-P4 per-tap saves only the changed state | Pass | Separate `-state` key with answers, struck, flags, current, clock; the full record only at start. |
| D7.6 result: score, time and mode, wrong / unanswered / flagged counts on one phone screen | Pass | o13b/02. |
| D7.6 per domain weakest first, weight shown, band words plus the honesty line | Pass | o9/01, o13b/03. |
| G-K6 result table stacks on a phone | Pass (partial) | A plain table, but it fits at 390 px with no sideways scroll (o13b/03); not stacked. |
| D7.6 objective drill-down, "too few questions to judge" | Fail (minor) | No per-domain opening; "Study these next" lists objectives with counts as text. |
| D7.6 next steps as working links, acronyms behind misses, "Add the cards behind your misses" | Fail | Next steps are plain text ("Open these objectives on the course map"), no acronyms list, no add-cards action (o9/02). |
| Nothing changes the map or records reviews | Pass (code) | No map or srs writes in the exam path. |
| Help gets a `quiz` entry while running | Pass (code) | `useHelpEntry(ctx, 'quiz', ...)`. |
| G-K7 forced colors | Not verified | The walk tool has no forced-colors switch. |
| Dark mode states | Pass | Chosen, struck, flagged and dialog all readable (o7/02, o7/04). |
| Sticky bar on scroll | Fail (minor) | A strip of the question scrolls visibly above the sticky bar, under the app header (o10/03-ph-scrolled.png, o3/02-p-run.png). Once (o3/02) a new run opened scrolled to option D instead of the stem; not reproduced in a second phone run. |
| D7.8 history and trend | Not in slice | |
| D7.7 Review screen | Not in slice | |
| G-R1 / G-R2 cross-window marker | Not in slice | |
| D7.2 used-slot rotation | Not in slice | |
| Task items | Not in slice | |

## Fails, ranked by how much a learner would notice

1. **Kicked out of a running exam** after about 25 s, back to the start screen, unasked (w8; `o7/05-newer.png`).
   Root cause: `ExamScreen`'s `load` depends on the `map` object, so any map write restarts the screen. Answers are
   kept, but the exam is interrupted and a result screen can vanish the same way.
2. **Phone: "Timer hidden" overlaps the question counter** (`o3/05-p-hidden.png`).
3. **Esc on the question screen does nothing**; D7.3 says it asks to leave (`o2/01-after-esc.png`).
4. **Result next steps are text, not links; no acronyms or "add the cards behind your misses"** (`o9/02-res2.png`).
5. **No under-20%-of-lessons warning** on the start screen (`o1/02-start.png`).
6. **Sticky bar shows a strip of scrolled content above it** (`o10/03-ph-scrolled.png`).
7. **Grid opens with focus on a filter, not the current cell**; Up/Down say nothing about rows (w5).
8. **Cancel on Submit from the grid drops the learner out of the grid** (w2).
9. **No "Time left" on demand** button.
10. **Esc on the More menu loses focus** to the page body (w3).
11. **The "another copy" notice names two causes in one line** instead of the actual one; parking not named.
12. **Bar is 76 real px tall** on phone at default zoom, above D7.3's 56.
13. **Result has no per-objective drill-down** inside each domain.

Not verified: select-N counting by keys (random position), forced colors, half-time and 30/10/5 warnings (same code
path as the 1-minute one that was seen), the save-failed note.
