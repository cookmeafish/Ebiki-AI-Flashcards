# Question bank 1.3, round 4: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format) on 6 changed questions

Reviewer: an agent that wrote none of these questions and did no earlier review. Date: 2026-11-23. File
`dev/careers/sources/security-plus-sy0-701/bank/1-3.json` as of commit 3d1876c (current text judged, not the diff).
Read against every question in `bank/1-1.json`, `bank/1-2.json`, `bank/1-3.json` for shared scenes and decisions, and
against the other nine questions of each card for length and position tells. No question was edited. Related:
[round 3](bank-1-3-round3.md), [p2b round 2](bank-1-3-p2b-round2.md), [pass 4](bank-1-3-pass4.md),
[plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

Build (`node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`): exit 0, "no problems". C10
warnings on these ids: c5ebe818.9 ("streaming", "settings"), d1b328e1.6 ("process"), 18150c04.9 ("security"),
d3624c41.9 ("portal", "tests"). All are stem words on wrong options (lures); none decides the answer by itself.

## Sources read this turn
- Course cards `i1-3-c5ebe818`, `i1-3-32194154`, `i1-3-d1b328e1`, `i1-3-18150c04`, `i1-3-d3624c41` in
  `public/careers/security-plus-sy0-701.json`.
- `public/careers/security-plus-sy0-701/knowledge/d1.md`: "Service restart (change management)", "Restricted
  activities (change scope)", "Stakeholders (change management)", "Change management process (change control)",
  "Approval process", "Test results (change testing)", "Backout plan".
- NIST SP 800-128 (https://doi.org/10.6028/NIST.SP.800-128, PDF read in full text): sec. 2.3 procedure contents
  (preapproved or exempt changes; rollback requirements; retroactive analysis, testing and approval of changes made
  outside the process), sec. 3.3.1 access restrictions for change, sec. 3.3.2 steps i to ix (iii some changes exempt or
  pre-approved; v test, results presented to the CCB; vi approve, usually the CCB; vii "authorized staff makes the
  change", stakeholders notified "especially if the change implementation requires a service interruption or alters the
  functionality", training; viii verify after implementation), "Unscheduled or Unauthorized Changes".
- NIST SP 800-53 Rev. 5 CM-3, https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-3/ ("Configuration Control Boards or
  Change Advisory Boards that review and approve proposed changes").
- NIST SP 800-53 Rev. 5 CM-3(2), https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-3/cm-3-2/ (discussion:
  "Operational systems may need to be taken offline, or replicated to the extent feasible, before testing can be
  conducted"; tests on systems taken offline are scheduled in planned outages).
- NIST SP 800-53 Rev. 5 CM-4, CM-4(1), CM-4(2), https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-4/ (separate test
  environment before implementation; verify impacted controls after changes).
- NIST SP 800-53 Rev. 5 PL-4 and PL-4(1), https://csf.tools/reference/nist-sp-800-53/r5/pl/pl-4/ (rules of behavior;
  acceptable use as an access agreement; PL-4(1) restricts "use of organization-provided identifiers (e.g., email
  addresses)" for creating accounts on external sites).

## Results
| id | P1 | P3 |
|---|---|---|
| i1-3-c5ebe818.9 | PASS | PASS |
| i1-3-32194154.8 | PASS | PASS |
| i1-3-d1b328e1.6 | PASS | PASS |
| i1-3-18150c04.9 | FAIL | FAIL |
| i1-3-d3624c41.1 | FAIL | PASS |
| i1-3-d3624c41.9 | FAIL | FAIL |

### i1-3-c5ebe818.9
- P1 PASS. Key: the chapter says "a reboot restarts all services", so the archive and ad scheduler stop too. B: a reboot
  also restarts the streaming service, which reads the file. C: neither action reverts a file. D: background service on
  a server, no desktop (application restart is the neighbor). Explain true. Not contested.
- P3 PASS. Role named, one defensible answer, round 3's scene fix applied (a change plan line, not a person proposing).
  Lengths 35 / 40 / 32 / 31, key not longest; key at A, card keys spread D A C A D B B D AC A. No dashes.
- Notes (not failing): the decision is close to i1-3-b51cf78e.9 (reboot wider than an application restart needs); here
  the contrast is reboot vs service restart, the chapter's own named confusion, so accepted. "on it" means the server;
  "Every other service on the server stops too" would read a little plainer.

### i1-3-32194154.8
- P1 PASS. Rule 2 is restricted activities (card, chapter, SP 800-128 3.3.1 access restrictions for change). Rule 1 is
  acceptable use: SP 800-53 PL-4(1) names exactly this, using organization-provided email addresses to create accounts
  on external sites, as a rules-of-behavior item, and PL-4 lists acceptable use agreements. The chapter names the
  confusion ("not about forbidden activities in general, like an acceptable use policy"). Not contested within the
  exam's terms: "restricted activities" is an objective term only under change management.
- P3 PASS. Role named; the round 3 scene fix removes the install-ban overlap with i1-1-55fcb3b6.5. Handbook scenes in
  1-1 ask control type (directive), a different decision. A and C both start "Rule 1 is", equal length (59); B 37, D 32.
  Key at C. Every why names what the option misses.

### i1-3-d1b328e1.6
- P1 PASS. SP 800-128 3.3.2 step vii: stakeholders (users, help desk) are notified, especially when a change interrupts
  service or alters functionality, with training or help where needed. Card: "involve them in planning and
  communication". Maintenance window why (the notice informs, it does not set the time) is true. Edge and explain true.
- P3 PASS. The outage time is gone from the notice; what remains ("the day before a planned outage") only dates the
  notice, and the notice's content (the new sign-in screen and where to get help) points only at stakeholders. Role
  named, partly true option's why names what it misses, lengths 12 / 18 / 16 / 12, key at A. Being a BEST question it
  still needs its two blind solves (B4) before stamping.

### i1-3-18150c04.9
- P1 FAIL. Option B why: "the process covers changes of every kind". SP 800-128 sec. 2.3 and step iii: some types of
  change are exempt from configuration control or pre-approved (vendor security patches, antivirus signatures, account
  creation, replacing defective parts). An absolute NIST contradicts, the same class pass 4 failed elsewhere. Keys A and C,
  D and E whys are true (CM-3 CABs; SP 800-128 rollback requirements; step vii "authorized staff makes the change";
  retroactive approval of unscheduled and unauthorized changes).
- P3 FAIL. Wording tell: both wrong options with absolutes ("Only security changes", "The owner always performs") sit
  beside a hedged key ("usually"); a test-wise learner drops them without knowing the card. Also E's why says
  "pre-approved in advance" (redundant). Replacing B and D with real neighboring terms from the chapter's common
  confusions fixes both passes.
- Fix (stem, ask, A, C, E text, explain unchanged):
  - B t: "It is the same as patch management"
  - B why: "Patching is one kind of change that goes through change management; the two are not the same."
  - D t: "It is the same as version control"
  - D why: "Version control tracks versions of files; change management decides whether a change may happen."
  - E why: "Routine changes are often pre-approved. Approval after the work is for emergencies or for changes found made outside the process, not routine work."
  - Lengths after the fix: A 43, B 34, C 36, D 33, E 45 (key not longest). Keys stay A and C.
  - Source for B and D: d1.md "Change management process (change control)", common confusions.
- Note (not failing): key C is the same fact as i1-3-18150c04.1's key ("Every change has a planned way back"); a
  select-TWO over the card's key points overlaps by nature, as accepted for e75812c9 in round 2.

### i1-3-d3624c41.1
- P1 FAIL. The option B why was softened by pass 4 ("normally"), but the explain still says "Test results come from a
  non-production environment", the same absolute: SP 800-53 CM-3(2) discussion says operational systems may be taken
  offline for testing during planned outages. B why's second clause ("checks in production come after the change is
  made") is also contradicted by that same text. Key (support the approval decision: SP 800-128 step v, card) is right;
  C and D whys are true.
- P3 PASS. Plain definition, the card's second of two (limit 2). Lengths 34 / 36 / 32 / 43, key at A, card keys spread
  C A B D A C B A C AC.
- Fix (stem, ask, options text and the A, C, D whys unchanged):
  - B why: "Test results that support approval normally come from a sandbox or staging copy, not from the system in daily use."
  - explain: "Test results normally come from a sandbox or staging copy and give the approvers evidence that the change works."

### i1-3-d3624c41.9
- P1 FAIL. Option E why: "Tests before rollout run in a sandbox or staging copy, not on the live portal; the live portal
  is only checked after the change." Still absolute: SP 800-53 CM-3(2) allows testing an operational system taken
  offline before the change is finalized. Keys (functional and security side effects: SP 800-128 step v, CM-4(1), d1.md
  Test results step 3), B and D whys and the explain are true.
- P3 FAIL. Option E does not answer the ask: "Which should the tests confirm?" "The live portal was used for tests" is
  not something a test confirms, so it is wrong for a reason the stem does not give. The other wrong options are
  neighbors (approval, ownership); E should be one too.
- Fix (stem, ask, A to D, explain unchanged):
  - E t: "Users were warned about the outage"
  - E why: "Warning users is stakeholder communication before the change, not something a test confirms."
  - Lengths after the fix: A 32, B 32, C 33, D 23, E 34 (keys not longest). Keys stay A and C. Removes both C10 warnings.
  - Source for E: SP 800-128 3.3.2 step vii; d1.md "Stakeholders (change management)".

All three fixes go back through every pass.
