# Question bank 1.3, round 3: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format) on the 3 round 2 failures

Reviewer: an agent that wrote none of these questions and did no earlier review. Date: 2026-11-23. File
`dev/careers/sources/security-plus-sy0-701/bank/1-3.json` (rev 3 of each), read against every question in
`bank/1-1.json`, `bank/1-2.json`, `bank/1-3.json` for shared scenes and decisions. No question was edited. Related:
[round 2](bank-1-3-round2.md), [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

Build (`node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`): exit 0, "no problems". C10
warnings on these ids: e75812c9.6 ("server", "database" only in wrong options) and c5ebe818.9 ("streaming", "settings"
only in wrong options). All four are stem words on wrong options (lures), none on a key.

## Sources read this turn
- Course cards `i1-3-c5ebe818`, `i1-3-b51cf78e`, `i1-3-e75812c9`, `i1-3-32194154` in `public/careers/security-plus-sy0-701.json`.
- `public/careers/security-plus-sy0-701/knowledge/d1.md`: "Service restart (change management)" (common confusions: "A
  service restart is not a full system reboot, though a reboot restarts all services"), "Allow lists and deny lists in
  change management" (step 3: remove entries the change makes obsolete "so lists do not grow into permanent holes"),
  "Restricted activities (change scope)" (common confusions: not about forbidden activities in general "like an
  acceptable use policy").
- NIST SP 800-41 Rev. 1, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf, sec. 5.5
  Manage (p. 5-8): "It is important to review the firewall policy often. Such a review can uncover rules that are no
  longer needed".
- NIST SP 800-53 Rev. 5 CM-5, https://csf.tools/reference/nist-sp-800-53/r5/cm/cm-5/: "Define, document, approve, and
  enforce physical and logical access restrictions associated with changes to the system."
- NIST SP 800-53 Rev. 5 PL-4, https://csf.tools/reference/nist-sp-800-53/r5/pl/pl-4/: rules of behavior for system
  users; discussion names "acceptable use agreements (see PS-6)" as a related access agreement, i.e. everyday use rules,
  not change scope.

## Results
| id | P1 | P3 |
|---|---|---|
| i1-3-c5ebe818.9 | PASS | FAIL |
| i1-3-e75812c9.6 | PASS | PASS |
| i1-3-32194154.8 | PASS | FAIL |

### i1-3-c5ebe818.9
- P1 PASS. Key (a reboot stops every other service too) matches the chapter's "a reboot restarts all services";
  wrong options are false for both a reboot and a service restart. Not contested.
- P3 FAIL. Round 2 failed it for sharing its decision with i1-3-b51cf78e.9 ("a technician proposes rebooting every
  laptop ... the drawback is it disrupts users more than needed"). The new ask and key follow round 2's fix, but the
  stem kept "A colleague proposes rebooting the whole server", the same scene (a person proposes a wider reboot than
  needed) round 2 asked to replace with a change plan line. With that scene, b51cf78e.9's key ("disrupts more than
  needed") answers this one. Second, smaller: a radio station with a scheduling system is also the scene of
  i1-3-33e7c006.3 (radio station, program scheduling software).
- Fix (stem only; ask, options, explain unchanged):
  - stem: "A broadcast engineer at a podcast network changes the listener limit in the streaming software's settings file. The software runs as a background service on a server that also hosts the episode archive and the ad scheduler. The change plan lists a full reboot of the server to apply the change."
  - key why: "A reboot stops and starts every service on the server, the episode archive and ad scheduler included; a service restart touches only the streaming software."
  - detail: "also hosts the episode archive and the ad scheduler"

### i1-3-e75812c9.6
- P1 PASS. Stale allow list entries that outlive the server become openings: chapter step 3; SP 800-41 sec. 5.5 (review
  to find rules "no longer needed"). Not contested.
- P3 PASS. The round 2 tell is gone: all four options now "The X will Y", key 35 characters (others 39, 42, 32), key at
  A within the file's spread. Role named, one defensible answer, no dashes. Note only: "stranger" is a little informal
  (the later holder of the address could be internal); "an unknown system" would be more exact, not required.
  Shares the fact with e75812c9.9 in another form, accepted in round 2.

### i1-3-32194154.8
- P1 PASS. Rule 2 is restricted activities (card definition, chapter, SP 800-53 CM-5 access restrictions for change);
  rule 1 is acceptable use (SP 800-53 PL-4 and PS-6, everyday use rules). The chapter names exactly this confusion.
  Not contested.
- P3 FAIL. The order tell is fixed (A and C both start "Rule 1 is", equal length). New problem: rule 1, "staff may not
  install games on work laptops", reuses the scene of i1-1-55fcb3b6.5 ("the studio's acceptable use policy forbids
  installing unapproved apps"), which hands a learner half of this decision (an install ban is acceptable use).
- Fix (options text unchanged):
  - stem: "An auditor at a hotel chain reads two rules in the IT handbook. Rule 1 says staff may not use work email accounts for personal sign-ups. Rule 2 says that while carrying out a change, technicians touch only the systems and settings named in the approved request."
  - A why: "Rule 1 governs everyday use of work email, which is acceptable use. Restricted activities limit work during a change."
  - B why: "Only rule 2 is about change work. Rule 1 covers everyday use of work email."
  - C why (key): "Keeping change work to what the approval names is restricted activities. A limit on personal use of work email is acceptable use."
  - D why unchanged.

Both fixes go back through every pass.
