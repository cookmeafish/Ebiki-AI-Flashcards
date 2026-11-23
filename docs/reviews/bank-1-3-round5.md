# Question bank 1.3, round 5: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format) on 8 changed questions

Reviewer: an agent that wrote none of these questions and did no earlier review. Date: 2026-11-23. File
`dev/careers/sources/security-plus-sy0-701/bank/1-3.json` as of commit fe7f432. The current full text was judged, not
only the diff. Each question was read against every question in `bank/1-1.json`, `bank/1-2.json` and `bank/1-3.json`
for shared scenes and decisions, and against the other nine questions on its card for length and position tells. No
question was edited. Related: [round 4](bank-1-3-round4.md), [round 3](bank-1-3-round3.md),
[pass 4](bank-1-3-pass4.md), [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

Why these eight changed: the first five answer the oversight fact check. Two of them (734d6e30.5, abc0c1a4.4) were
CONTESTED because a Dependencies distractor was also defensible. Three (73536b57.9, 33e7c006.6, ad3cfe62.8) had
imprecise why or explain lines. The last three apply the fixes from round 4.

Build (`node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`): exit 0, "no problems". The
only C10 warning on these ids is on ad3cfe62.8: "address" appears only in the wrong option "Changing the address only
on the network map". It is a lure and does not decide the answer.

## Sources read this session
- Course cards in `public/careers/security-plus-sy0-701.json`: `i1-3-734d6e30`, `i1-3-abc0c1a4`, `i1-3-73536b57`,
  `i1-3-33e7c006`, `i1-3-ad3cfe62`, `i1-3-18150c04`, `i1-3-d3624c41`. Also the cards the options name:
  `i1-3-14ab29d1` (Downtime), `i1-3-c5ebe818`, `i1-3-32194154`, `i1-3-f9c862ac`, `i5-2-a4307a80`, `i1-3-8e31ede5`,
  `i4-3-7ffb78c9`, `i1-3-1ff9c96c`.
- Chapter `public/careers/security-plus-sy0-701/knowledge/d1.md`: "Change management process", "Approval process",
  "Ownership", "Stakeholders", "Impact analysis", "Test results", "Impact analysis vs test results vs backout plan vs
  maintenance window", "Legacy applications", "Dependencies", "Technical implications of a change compared".
- NIST SP 800-128, https://doi.org/10.6028/NIST.SP.800-128 (the PDF, extracted to text this session):
  - sec. 3.3.2 steps i to viii. Step iii: some changes are exempt or pre-approved. Step v: testing "confirms the
    impacts identified during analysis", and the results are presented to the CCB. Step vi: approval is "usually
    performed by the CCB". Step vii: "authorized staff makes the change", and stakeholders are notified, "especially if
    the change implementation requires a service interruption".
  - sec. 2.3: rollback requirements; preapproved or exempt types of change.
  - The System Owner role (sec. 2.4). No section says who runs change tests.
- NIST SP 800-53 Rev. 5 CM-3, https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-3/: "Configuration Control Boards or
  Change Advisory Boards ... that review and approve proposed changes". CM-3(2): "Test, validate, and document changes
  ... before finalizing the implementation".
- NIST SP 800-53 Rev. 5 CM-4, https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-4/: analyze changes "to determine
  potential security and privacy impacts prior to change implementation". Impact analyses "include risk assessments".
  Supply chain partners are among what they consider. CM-4(1): a separate test environment. CM-4(2): verify the
  affected controls after the change.

## Results
| id | P1 | P3 |
|---|---|---|
| i1-3-734d6e30.5 | PASS | FAIL |
| i1-3-abc0c1a4.4 | PASS | PASS |
| i1-3-73536b57.9 | FAIL | PASS |
| i1-3-33e7c006.6 | PASS | PASS |
| i1-3-ad3cfe62.8 | PASS | PASS |
| i1-3-18150c04.9 | PASS | PASS |
| i1-3-d3624c41.1 | PASS | PASS |
| i1-3-d3624c41.9 | PASS | PASS |

### i1-3-734d6e30.5
- P1 PASS. The CONTESTED problem is gone: Dependencies is out, BEST is out, and the runner and edge are gone. The key
  fits the course table's decisive clue for Legacy applications ("old, unsupported") and the chapter's own legacy
  scenario. Service restart: nothing is restarted. Restricted activities: the engineer stayed in scope. The explain is
  true ("often" is background, not the deciding point).
- P3 FAIL. The Downtime why, "No planned outage caused this", gives a reason that suggests downtime only means planned
  outages. The Downtime card says downtime "should be planned", which does not mean it always is, and an unplanned
  failure to print could look like downtime to a learner. The real reasons it is wrong: the new print server is up, and
  the stem points at the old program. Everything else passes. There is one answer. Lengths are 19 / 8 / 15 / 21; the
  key is not the longest. The key is at A, and the card's keys spread B C D A C A AD D B B. No dashes.
- Scenes: ad3cfe62.3 also has a server change that breaks a consumer, but there the key is Dependencies and nothing is
  old. The decision differs, so this is accepted.
- Fix (everything else unchanged):
  - Downtime why: "The new print server is running; only the old program cannot use it, so no service is down."

### i1-3-abc0c1a4.4
- P1 PASS. The CONTESTED Dependencies option has been replaced by Backout plan, and BEST and the edge have been
  removed. The stem now adds "rates how serious each break would be". That matches the card ("rated high, medium or
  low; identifies side effects before approval") and CM-4 (impact analyses include risk assessments). Test results:
  nothing has been installed. Backout plan: that is undoing a change, not predicting what it will do. BIA: continuity
  planning (the chapter makes this exact contrast). The explain is true.
- P3 PASS. The scenario names a role, has one answer, and every wrong option is a neighboring term. The BIA option
  carries its card id. Lengths are 12 / 12 / 15 / 24; the key is not the longest. The key is at C, and the card spreads
  D A C D C A D B B BD. abc0c1a4.2 asks for the same step with a different scene and contrast (it is also about the
  risk of doing nothing), so this is accepted.

### i1-3-73536b57.9
- P1 FAIL. The new option E why says "The stem says IT carries out the upgrade, so the staging tests fall to IT here".
  The stem does not say who tests. "Carry out the upgrade" does not clearly include staging tests, and no source read
  here (card, chapter, SP 800-128, CM-3, CM-4) says who runs change tests. The chapter has the owner confirm the result
  is acceptable (Ownership, step 5). So this why claims something nobody has proven. The keys are right: the owner is
  accountable and is kept informed (card, chapter). The A to D whys and the explain are true.
- P3 PASS. Role named; select-TWO with five options; the wrong options are neighboring duties (implementer, board,
  tester). The keys are the two longest options (36 and 34, against 32 / 29 / 28). The margin is 2 characters and
  this does not happen across the card, so it is noted but not failed. The card spreads A B D C B A D C A AD.
- Fix (everything else unchanged):
  - E why: "Testing is work others can do; ownership means answering for the change and being kept informed, not running its tests."

### i1-3-33e7c006.6
- P1 PASS. The imprecise "before testing" is gone: the Impact analysis why now reads "predicts the effects of a
  change". "The board" in the explain is now "the panel". SP 800-128 steps v and vi: test results are presented to the
  CCB, and the CCB approves. Test results why: the quality lead produced them. Maintenance window why: no time slot is
  being chosen. All true.
- P3 PASS. Roles named; one answer. Lengths are 12 / 15 / 18 / 16; the key is the longest by 2 characters, but the
  card's keys are not systematically the longest. Key at D; the card spreads C A D B C A D B C BD. 33e7c006.3 also asks
  about the board's role, but it sets the board against the owner, not against testing, so this is accepted.

### i1-3-ad3cfe62.8
- P1 PASS. The new explain ("Dependencies can reach outside the company ... so the partner is told and the transfer
  tested") matches the chapter's Dependencies confusions (operational dependencies on a partner's nightly file) and
  step 3 (include the dependent systems' owners and test the whole chain). It also matches SP 800-128 step vii
  (stakeholders notified) and CM-4 (supply chain partners). The whys are true.
- P3 PASS. Role named (IT lead); one answer; the action options share the same grammar. Key 46 characters, B 51, so
  the key is not the longest. Key at A; the card spreads D A C D C B A AD A B.
- Notes, not failing: the decision is close to ad3cfe62.7 (notify the owners of systems that read from a server). Here
  the deciding detail is an OUTSIDE partner and the address move, which is the chapter's operational dependency case.
  B's "since only internal staff use it" is a weak lure.

### i1-3-18150c04.9
- P1 PASS. The round 4 fix is in. B: "It is the same as patching" (card `i4-3-7ffb78c9` Patching). D: "It is the same
  as version control" (card `i1-3-1ff9c96c`). Both whys match the chapter's common confusions. E why: routine changes
  are pre-approved, and approval after the work is for emergencies and for changes made outside the process (SP
  800-128 step iii and "Unscheduled or Unauthorized Changes"). Key A: CM-3, CAB that reviews and approves. Key C:
  card "every change needs a way back"; SP 800-128 sec. 2.3 lists rollback requirements. The "always" absolute is gone.
- P3 PASS. Lengths are 43 / 26 / 36 / 33 / 45; E is the longest, so the keys are not. Keys are A and C. B and D are
  parallel "same as" claims built from real neighboring terms. A learner can drop both by testing the claim, and that
  still leaves three options for two answers. Accepted. Key C repeats the fact in 18150c04.1's key; this is the same
  overlap accepted in round 4.

### i1-3-d3624c41.1
- P1 PASS. The round 4 fix is in. The B why and the explain now say "normally ... sandbox or staging copy", which is
  consistent with CM-3(2) allowing operational systems to be taken offline for testing. B as written ("They come from
  the production system") is still not an accurate general description (card, chapter, CM-4(1)). Key A: SP 800-128
  step v, card "results support approval". The C and D whys are true.
- P3 PASS. A plain definition question, the card's second (the limit is 2). Lengths are 34 / 36 / 33 / 45; key at A.

### i1-3-d3624c41.9
- P1 PASS. The round 4 fix is in. E: "Users were warned about the outage". Its why says that is stakeholder
  communication, not something a test confirms (SP 800-128 step vii; chapter, Stakeholders step 3). The absolute about
  the live portal is gone. Keys A and C: functional and security effects (SP 800-128 step v; chapter, Test results step
  3; CM-4(1)). The B and D whys and the explain are true; the explain has no "only".
- P3 PASS. Every wrong option is now a neighboring step (approval, ownership, stakeholders) that a test does not
  confirm. Lengths are 32 / 31 / 33 / 23 / 34; the keys are not the longest. Keys A and C. The earlier C10 warnings
  are gone.

## What goes back through the passes
734d6e30.5 and 73536b57.9, once their fix lines are applied. Each change is a single why line.
