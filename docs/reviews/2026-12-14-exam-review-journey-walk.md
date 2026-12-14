# Journey walk: mock exam review, objective breakdown, Time left (2026-12-14)

Walked on the agent server (3001) with `dev/legends-walk/walk.mjs` (bundled Chromium, data writes stubbed), Security+
course, practice set of 18. Desktop 1400 px light and dark, phone 390 px. Spec: plan D7.6, D7.7, D2.5, D7.9, D7.10.
Angles: (1) a learner who just failed a set, (2) keyboard and screen reader, (3) phone. Screenshots in the session
scratchpad (`walk-rev/a`, `b`, `c`, `d2`, `e`). No page errors in any run.

## Pass/fail

| # | Item | Verdict | Reason |
|---|------|---------|--------|
| 1 | "Review your answers" on the result | PASS | Shown under the score; on a phone the score, counts and the button fit one screen. |
| 2 | Review opens on what was missed | PASS | Opens on Missed (2) when there are misses, on All when there are none. |
| 3 | Learner's answer, right answer, explanation per question | PASS | "Your answer" (red border), "Right answer" (green), "The answer: B, ...", explain, decisive detail, objective. |
| 4 | "Why the others are wrong" | PASS | A real list, one item per wrong option, letter and term first. |
| 5 | Letters are the ones the learner saw | PASS | Picks and strikes land on the same letters as in the run. |
| 6 | Filter All / Missed / Not answered / Flagged | PASS | Counts right (18/2/16/1, 18/5/12/1), aria-pressed, "Showing N of 18" updates in a status region. |
| 7 | Domain dropdown, alone and combined with a filter | PASS | Domain 2 + All = 7; Domain 2 + Missed = empty card "no questions"; label "Domain" is announced. |
| 8 | Unanswered question | PASS | "○ Not answered" in the heading, "You did not answer this one", right answer still shown. |
| 9 | Flagged question | PASS | "⚑ flagged" in the heading, listed under Flagged; flagged-and-right and flagged-and-missed both shown. |
| 10 | Struck-out option | PASS | Line-through plus the words "You struck this out" (not colour alone). |
| 11 | Select-two question | PARTIAL | Both answers listed ("The answers: C, ...; E, ..."), but with no right pick it reads "Your picks: right -; wrong A, B." A bare "-" is not words. |
| 12 | Exhibit with key line | PASS | Key line marked "← key line" and highlighted, readable in dark. |
| 13 | Acronyms expanded in the review (D2.5 item 4) | FAIL | "CRL" in a stem and option is shown bare, no expansion. |
| 14 | Lesson link, Learn it, Add to deck, Report per question (D7.7, D2.5 item 6) | FAIL | Not built (the file header says so). A learner who sees the miss has no one-tap way to the lesson. |
| 15 | Back to the result (button) | PASS | Returns to the result, filters reset on reopen. |
| 16 | Back to the result reachable | FAIL | Only at the bottom: after Not answered (16) on a phone that is 16 full explanation cards of scrolling. No Back near the top. |
| 17 | Mouse Back / Forward (button 3/4) and history.back | PASS | Back leaves review for the result, Forward reopens it, a second Back leaves the result for the map. |
| 18 | Alt+Left in a browser tab | NOT VERIFIED | Headless key press does not drive the browser's own Back; the app only handles Alt+Left in Electron by design. |
| 19 | Focus on open | PASS | Focus lands on the "Review your answers" h2. |
| 20 | Focus on Back | FAIL (minor) | Focus goes to the result's h2 at the top, not back to the "Review your answers" button the learner left from. |
| 21 | Headings and regions | PASS | h2 page, h3 per question; each question is a region named "Question 1 of 18 Missed flagged"; marks are aria-hidden. |
| 22 | Tab order | PASS | Filters, domain select, Back to the result, then the header. Questions hold no tab stops (read with the reader's cursor). |
| 23 | Result fits phone, no sideways scroll | PASS | scrollWidth 390 = viewport on result and review. |
| 24 | Objectives in domain N expanders | PASS | One per domain, opens to "1.4 Cryptographic solutions: 0 of 4, 0%". |
| 25 | "Too few questions to judge" under 3 | PASS | 2-question objectives say it and show no percentage; 3+ show one. |
| 26 | Expander summary names the domain | FAIL (minor) | "Objectives in domain 1" gives a number only; the domain title is in the table above, not in the toggle. |
| 27 | Time left button while the timer is hidden | PASS | "Time left" (desktop) / ⏱ (phone, 50 px), shows 17:52 for 5 s then hides; focus stays on the button. |
| 28 | Time left announced | PASS | aria-label becomes "Time left: 17:52" and a live line announces it. |
| 29 | Time left on phone layout | PASS (note) | The button widens to fit "17:53", pushing "1/18" against it for 5 s; nothing clips. |
| 30 | Dark theme review | PASS | Borders, struck text, key line and labels readable. |

## Fails ranked by how much they hurt a learner

1. #14 No lesson link / Learn it / Add to deck / Report from a reviewed question: the learner learns what they missed
   but has no path to study it from here (the core purpose of a review).
2. #16 Back to the result only at the bottom: on a phone, leaving a long Not answered list means scrolling the whole list.
3. #13 Acronyms not expanded in the review: a learner who missed because of an unknown acronym still does not see it.
4. #11 "Your picks: right -" on a select-two with no right pick: unclear words where a learner reads their mistake.
5. #20 Focus after Back goes to the page top, not the button the learner left from (keyboard and reader users lose place).
6. #26 Expander toggles say "domain 1" without the domain's name (reader users hear a bare number).
