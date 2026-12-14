# Judge: mock exam review, objective breakdown, Time left (2026-12-14)

Question: is this what a learner preparing for a certification exam would want after a practice exam?
Judged by an agent that did not build it, on the code (ExamReview.jsx, examReview.js, examBreakdown.js, the
ExamScreen.jsx diff, en.js), the spec (D2.5, D7.6, D7.7, D7.10) and real screens from the running app with the real
Security+ bank: the o22-a/o22-b/o21-p/o21-d shots plus a fresh desktop run that answered 8 questions
(scratchpad judge-rev/d). Unit tests for examReview and examBreakdown: 13 of 13 pass.

**Verdict: close, but not done. The core review is right and teaches well; one real bug (the "close" option shows a
raw number) and one gap (the review vanishes once you leave the result) must be fixed first.**

## Pass / fail

| # | Item | Result | Why |
|---|------|--------|-----|
| 1 | Letters match what the learner saw | PASS | Keys pressed B, C, B, A, B, C on six questions; the review marked exactly those letters "Your answer". Mapping goes through `order`, graded by code. |
| 2 | Right / wrong / unanswered | PASS | Result "0 of 18: 2 wrong, 16 not answered, 1 flagged" matches the filter counts; unanswered says "You did not answer this one." |
| 3 | Select-N | PASS (weak) | Grading needs the exact set; ask ends "(Select TWO)"; "The answers: A, x; C, y". D2.5 also wants a line saying which picks were right and which wrong; today only per-option colour plus "Your answer". 173 of 1671 bank questions are select-N. |
| 4 | Runner ("close, but not it") | **FAIL** | `e.runner` is the STORED option index from the bank, printed as is: the learner reads "Close, but not it: 0." followed by the edge text. 68 of 1671 bank questions have a runner. Spec D2.5: "Close: A, <term>. <edge>" with the display letter (map through `order`, as `exam.runner` does in examQuestion.js line 203). No test covers it. |
| 5 | Why the others are wrong | PASS | Every wrong option, letter and text first, a real reason each (seen on 6 real questions). Strong teaching value. |
| 6 | Explanation clarity | PASS | Short, plain, the deciding detail quoted in bold, exhibit key lines marked. |
| 7 | Acronyms expanded at first use (D2.5 item 4) | **FAIL** | Not built and not listed in D7.10 as later. Real stems show MFA, VPN, CHG with no expansion; for Security+ the acronyms are a big part of what a learner must take away. |
| 8 | Review still there later | **FAIL** | The finished run lives only in memory (`doneRun`); `resultKey` is written but never read back. Leave the result (Back, reload, another tab) and both the result and the review are gone with no way back. A learner often reviews later. Either keep the last run for review in `platform.kv` (as the plan's D7.8 detail file will) or warn before leaving. |
| 9 | Opens on the misses | PASS | Starts on "Missed" when there are misses; Back returns to the result (own nav entry). |
| 10 | Struck option that is the right answer | FAIL (minor) | The right answer's text is drawn with a line through it (o22-a/04: "File names and metadata stay visible"), the one line the learner most needs to read. Keep the "You struck this out" label, drop the strike on `ok` options. |
| 11 | Colour-only signals | PASS | Status has a mark and a word; each option says "Right answer" / "Your answer" in text. |
| 12 | Contrast | PASS | Only tested tokens (success, danger, warning, inkDim) on card and bg, both themes look readable in the shots. |
| 13 | Phone layout | PASS (weak) | No overflow; but the header card (title on two lines, 4 filter buttons in 3 rows, domain select) fills the whole first phone screen, so no question shows until you scroll. A compact filter row (or a select on phones) would put the first miss on screen. |
| 14 | Objective breakdown (D7.6) | PASS | Domain opens to objectives with name, right of asked, %; under 3 says "too few questions to judge". The toggle shows only the domain number ("Objectives in domain 2"), fine under the table. |
| 15 | Time left button (D7.10 item 3) | PASS | Desktop "Time left", phone ⏱; tap shows 17:54 for 5 s, announced to screen readers. |
| 16 | Wording | PASS | Plain English, no em dashes, not padded. "The letters are the ones you saw." is a useful line. |
| 17 | Result first screen | PASS | Score, time, three counts, band line with the honesty sentence, and the "Review your answers" button on one phone screen. |

## What a learner still misses (planned, D7.10 and D2.5/D2.6)
Per-question lesson link, Learn it, Add to deck and Report. Of these, the lesson link and "Add the cards behind your
misses" matter most: today the review explains, but gives no next step from a miss. Report matters for trust once
learners hit a doubtful key.

## Fix list, in order
1. Map `runner` through `order` and show "Close: <letter>, <text>. <edge>"; add a test.
2. Keep the finished run so the review survives leaving the result (or say plainly it will be lost).
3. No line-through on the right answer.
4. Acronym expansion in the review (D2.5 item 4), or move it into D7.10 explicitly.
5. Phone: shrink the filter header so the first question is visible.
