# Question bank 1.3: round 6 review (2026-11-23)

Reviewer: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format). I did not write or review these questions
before. Scope: the two questions whose why lines changed in df6e779 (see `bank-1-3-round5.md`). I judged the full
current text of each, not only the changed line.

## Sources read this session
- Course cards (`public/careers/security-plus-sy0-701.json`): `i1-3-734d6e30` (Legacy applications),
  `i1-3-73536b57` (Ownership), `i1-3-14ab29d1` (Downtime).
- Chapter `public/careers/security-plus-sy0-701/knowledge/d1.md`: "Ownership (change owner)", "Stakeholders",
  "Downtime (planned outage)", "Legacy applications (change management)", "Dependencies".
- NIST SP 800-53 Rev. 5 CM-3 (incl. CM-3(2), CM-3(4)) and CM-4 (incl. CM-4(1), CM-4(2)), via csf.tools.
- NIST SP 800-128 (PDF, nvlpubs.nist.gov): section 2 roles (System Owner, System User, SA, developer) and the
  "Test Configurations" passage on legacy applications.
- Style guide and B3 in `docs/plans/2026-11-16-exam-format-questions.md`.

## Verdicts
| id | P1 | P3 |
|---|---|---|
| i1-3-734d6e30.5 | PASS | PASS |
| i1-3-73536b57.9 | PASS | PASS |

### i1-3-734d6e30.5
- P1 PASS. Key Legacy applications fits the card ("older ... unsupported ... fragile") and the chapter's legacy
  scenario, which is the same pattern (something around an old system modernized, the old system stops working).
  SP 800-128 "Test Configurations" names this case: "legacy applications with special operating requirements that do
  not function correctly after a common secure configuration has been applied". Dependencies, the one real rival in
  round 4, is not an option. Downtime: the chapter defines it as a system or service unavailable, planned or
  unplanned; the new why says the new print server is running and no service is down, which matches the stem (the
  server works, one old program cannot use its protocol) and no longer implies downtime is only planned. No source
  contradicts it. Service restart and Restricted activities whys are true. Explain is true ("often" is hedged).
  Not CONTESTED.
- P3 PASS. Role named (network engineer); options are real neighboring 1.3 implications, all taught (B3 not
  triggered); one defensible answer; no length tell (key is short); the Downtime why now gives the real reason. No
  dashes, plain words. Minor: "only the old program cannot use it" reads fine; no change needed.

### i1-3-73536b57.9
- P1 PASS. Keys A (answer for the outcome) and D (stay informed) are the card's key points ("Owner is accountable and
  is kept informed") and chapter steps 4 and 5. New E why: "Testing is work others can do; ownership means answering
  for the change and being kept informed, not running its tests." It no longer claims the stem says who tests. It
  says ownership does not mean running the tests, which is a definition claim, not "the owner never tests". Checked
  against SP 800-128: the System User "assists with functional testing" and the SA/developer assist with impact
  analysis; CM-3(2) and CM-4(1) require testing but name no role. Nothing makes staging lab testing an owner duty, and
  nothing contradicts the why. B and C whys are true (chapter: "Owner is not the approver; the approval body signs
  off"). Explain is true. Not CONTESTED.
- P3 PASS. Role named; select TWO with five options; wrong options are real neighboring duties (implementer, board,
  tester). Keys are the two longest by a small margin (36, 34 vs 32/29/28), noted in round 5 and not a tell on its
  own. No dashes, plain words.

## Result
Both questions pass p1 and p3. No fix text needed.
