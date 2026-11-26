# Giveaway rewrites 1.3: round 2 review (passes 1, 3 and 4)

Date: 2026-11-26. Scope: the 29 ids under "Review fixes" in [fixes](2026-11-26-giveaway-fixes-1-3.md), bank
`dev/careers/sources/security-plus-sy0-701/bank/1-3.json`. Reviewer: an agent that did not write or earlier review
them. Related: [review A](2026-11-26-giveaway-review-1-3-a.md), [review B](2026-11-26-giveaway-review-1-3-b.md),
[calibration](2026-11-26-giveaway-calibration.md), [1.3 pass 4](bank-1-3-pass4.md),
[brief](../../dev/careers/briefs/bank-review-brief.md). Nothing in the bank or the stamps was edited; bank-stamp.mjs
was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` for all 29 at the start, after the owner's pause, and at the end: identical.

## Sources read this session
- NIST SP 800-128 (text extract): change control procedure contents (testing before release into the operational
  environment, rollback requirements, unscheduled changes, retroactive approval), footnote 15 (preapproved changes
  still tested and documented), CCB vetting "by at least one authorized individual who is independent of the
  requestor ... excluding changes identified in procedures as being exempt", step vi (CCB may require additional
  controls), step vii (updating documentation; stakeholders notified, training when functionality changes),
  configuration test environment "isolated from the production environment", unscheduled changes reviewed by the CCB
  after, CIs include network diagrams, dependencies recorded.
- NIST SP 800-53 Rev. 5: CM-3 a to g and discussion (CCBs or CABs review and approve); SA-22 (replace unsupported
  components or provide in-house or external support; unsupported = no vendor patches).
- NIST SP 800-40 Rev. 4: "The vendor may no longer support the vulnerable software"; restarting patched software,
  rebooting the platform.
- NIST SP 800-41 Rev. 1: deny by default, "block all inbound and outbound traffic that has not been expressly
  permitted".
- NIST SP 800-34 Rev. 1: RPO definition.
- git-scm.com `git clone` (`--depth` = shallow clone with truncated history) and Pro Git "About Version Control"
  (DVCS clients "fully mirror the repository, including its full history ... any of the client repositories can be
  copied back up to the server to restore it").
- d1.md section 1.3 in full (as of today, including the softened Dependencies line on authentication restarts).

## Totals
- 29 checked. Pass 1: 24 PASS, 5 FAIL. Pass 3: 25 PASS, 4 FAIL. Pass 4: 24 PASS, 5 FAIL.
- Fails on all-pass: 9 ids fail at least one pass; 20 pass all three.
- Pattern: three why lines or explains state an absolute the course chapter or NIST contradicts; one option is now
  defensible (d1b328e1.9 "brief once live"); one wrong option is supported by the chapter (32194154.9 backout); one
  same decision (ba3703a5.6 vs ba3703a5.3); one key alone engages the stem (d1b328e1.7).

## Rulings on the writer's still weak list and the blind solver's flags
- b51cf78e.5: inherent. The stem has to state the unsaved forms, or the 3 a.m. forced close becomes right; closing a
  browser loses unsaved forms is the everyday object tested. PASS.
- d3624c41.3: inherent. The key is the plain meaning of testing outside production; overnight, switch back and owner
  watching are all still live tests, and B (a switch-off) is a backout, not a replacement for the live test. PASS.
- 827980ed.4 (solver flag): inherent. Any stem must show the steps describe the replaced system, and the key is the
  card's term (procedures not revised); A and C engage the help desk and the new service, so the key is not the only
  option touching the stem. Optional polish only: drop "still" from the stem ("which describe the old imaging
  server"). PASS.
- 33e7c006.7: weak. The stem confirms downtime and the listed restart in plain words, but ownership stays a live lure
  (requester doing his own work), so it narrows to two. PASS.
- 14ab29d1.5: weak. "Only ever checked by pinging" hints at untested, but backups at the second site are a live lure;
  knowing ping shows reachability, not capacity, is the knowledge. PASS.
- 18150c04.2: inherent on pass 3 (the key is the plain meaning of a formal change process; version control and a
  backup each close part of the gap). Fails pass 1 on a why line, below.
- d1b328e1.7 (solver flag): FIXABLE tell. Every decoy is a process action that ignores the three teams, and the key
  alone paraphrases the stem's list. Fix below makes a second option name the teams.
- ba3703a5.6 (solver: C a weak second): C is a fair lure, but the question repeats the decision of ba3703a5.3 (before
  approval, check what relies on it and the list, name it a technical side effects review). FAIL, rewrite below.

## Questions

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-3-18150c04.2 | FAIL | PASS | FAIL | Version control why "it adds no review before an edit is made" is absolute; d1.md Version control step 4: reviews (a second person approves before a change merges) are part of version control setups. | Version control why: "Version control records edits and keeps old copies, but on its own it puts no review in front of an edit made straight on a server." |
| i1-3-33e7c006.7 | PASS | PASS | PASS | Weak (see rulings). SP 800-128 independent vetting supports the key. Optional: ownership why "Nothing shows the change lacked an owner, and an owner may also do the work; the gap is the sign-off." | none |
| i1-3-d1b328e1.7 | PASS | FAIL | PASS | Key alone engages the three dependent teams; decoys ignore them (solver flag upheld). | Ask: "Which of the following should the administrator do?" Replace B "Have his own mail team review it" with "Send billing, marketing and support a notice once it is live" (item null), why: "Told only after the switch, billing, marketing and support cannot adjust their tools in time; stakeholders are consulted before the change." Key D t: "Ask billing, marketing and support about timing and effects first", why: "Billing, marketing and support all rely on the address, so they are stakeholders to consult before the change." Keep A, C, detail, explain. |
| i1-3-d1b328e1.9 | FAIL | FAIL | FAIL | B "Brief them once the new system is live" is a real stakeholder practice: SP 800-128 step vii (notify; training when functionality changes) and d1.md Stakeholders steps 3 and 4. Three options defensible for select TWO; the why argues "not only", which the option does not say. | B t: "Brief them only once the new system is live", why: "Stakeholders are consulted while planning and warned before interruptions; briefing them only after the switch is too late to shape the change." Keep the rest. |
| i1-3-d3624c41.3 | PASS | PASS | PASS | Inherent (see rulings). SP 800-128 test environment isolated from production; testing before release. | none |
| i1-3-f9c862ac.5 | FAIL | PASS | FAIL | Explain "is always required": SP 800-128 exempts changes identified in procedures as exempt, and d1.md says "required before approval". | Explain: "A backout plan is a documented way back, required before a change is approved. It usually depends on backups, but having backups is not the same as having the plan." |
| i1-3-388470f9.1 | PASS | PASS | PASS | Fixed vs updated narrows to two; d1.md SOP step 5. | none |
| i1-3-ba3703a5.1 | PASS | PASS | PASS | Weak: "only for major changes" stays a live lure beside the key. | none |
| i1-3-ba3703a5.6 | PASS | FAIL | PASS | Same decision as ba3703a5.3 (before approval, check what relies on it and the list: technical side effects). Also near e75812c9.2 (moved address behind a listed firewall); the fix keeps it a classification. | Pick 2. Ask: "Which technical implications should the board ask the request to cover before approving the move? (Select TWO)" Options: "Allow lists" (ok, item i1-3-e75812c9), why "The firewall admits only listed addresses, so the new servers' addresses must be added as part of the move."; "Dependencies" (ok, item i1-3-ad3cfe62), why "Three internal systems pull client files from the portal, so each must still reach it on the new servers."; "Legacy applications" (item i1-3-734d6e30), why "Nothing in the request names an old or unsupported program."; "Application restart" (item i1-3-b51cf78e), why "The portal runs on servers; nothing says users must close and reopen a program they have open."; "Restricted activities" (item i1-3-32194154), why "The move has not been carried out yet, so nobody has gone beyond its scope." Explain: "Every change can have hidden effects. A firewall that admits only listed addresses and systems that rely on the moved one are technical implications to cover before approval." Keep stem and detail. Writer: confirm the build accepts keys whose item is another card (other banks have them, e.g. i1-2-dddf60a9.7). |
| i1-3-e75812c9.2 | PASS | PASS | PASS | SP 800-41 deny by default. "deny" in the stem pulls toward the deny list decoy, the opposite of a tell. Watch: near e75812c9.9 (new gateway address may need adding), kept because this one turns on reading deny by default. | none |
| i1-3-e75812c9.5 | PASS | PASS | PASS | Inherent (plain meaning of deny list); A and B are mirror lures. | none |
| i1-3-32194154.4 | PASS | PASS | PASS | Weak: logging beats not logging on common sense, but "stop there" is a live cautious lure. d1.md Restricted activities step 4. | none |
| i1-3-32194154.9 | FAIL | FAIL | FAIL | A "The change can no longer be backed out" is supported by d1.md Restricted activities ("the backout plan may not undo it"): the backout covers only the recorded printer setting. Two defensible answers. | Replace A with t "The server's payment logs were erased", why: "Editing the gateway address changes where payments go; it erases no logs. The record's gap sends the team to the printer setting first." Keep the rest. |
| i1-3-14ab29d1.5 | PASS | PASS | PASS | Weak (see rulings). d1.md Downtime: failover must itself be tested. | none |
| i1-3-c5ebe818.3 | FAIL | PASS | FAIL | B why "not from a background service restarting" is absolute; d1.md Dependencies: restarting an authentication server can sign users out of the applications that rely on it, which can lose unsaved work. Key unaffected (a sole directory server surely stops sign-ins). | B why: "Losing unsaved work comes with closing a program people have open; what a sole directory server's restart is sure to stop is new sign-ins." |
| i1-3-c5ebe818.9 | PASS | PASS | PASS | Key and D both name the archive and scheduler; B is a live lure. SP 800-40 reboot vs restart. | none |
| i1-3-b51cf78e.4 | PASS | PASS | PASS | Inherent (typing during calls = unsaved notes). | none |
| i1-3-b51cf78e.5 | PASS | PASS | PASS | Inherent (see rulings). | none |
| i1-3-734d6e30.1 | PASS | PASS | PASS | All four "It often"; key is the plain meaning of legacy. | none |
| i1-3-734d6e30.3 | PASS | PASS | PASS | Weak: a disk image is a live backup instinct lure. | none |
| i1-3-734d6e30.4 | PASS | PASS | PASS | Key why matches SA-22 and SP 800-40 (no vendor fixes). | none |
| i1-3-734d6e30.6 | PASS | PASS | PASS | Weak: the keys are the protective options, "because of the program" is the knowledge. | none |
| i1-3-734d6e30.9 | PASS | PASS | PASS | Weak: replace first and vendor sign-off are live lures. SA-22 critical systems exception. | none |
| i1-3-ad3cfe62.1 | PASS | PASS | PASS | Weak timing: "after approval, when the steps are ordered" is a live lure; d1.md Dependencies (mapping is part of impact analysis). | none |
| i1-3-ad3cfe62.8 | PASS | PASS | PASS | Weak: restarting the partner's job is a live lure. No near scene left in ad3cfe62. | none |
| i1-3-49f9d06c.8 | PASS | PASS | PASS | SP 800-128 step vii (documentation updated with the change). | none |
| i1-3-a44608df.5 | PASS | PASS | PASS | Weak: asset list lure live. Note: C why "An asset list holds the company's own assets" is not contradicted by a source read, but many inventories list outside services; optional "The partner's storage is not the reseller's to list; the gap named is in the data flow drawings." | none |
| i1-3-827980ed.4 | PASS | PASS | PASS | Inherent (see rulings); optional: drop "still". | none |
| i1-3-1ff9c96c.8 | PASS | PASS | PASS | Pro Git and git clone docs: a default clone mirrors full history, `--depth` makes a shallow one. "not a shallow one" hints completeness but is needed for accuracy. | none |

## What is still weak
- Many PASS rows are weak or inherent by the calibrated line (narrow to two, or the key is the plain meaning).
- The ba3703a5.6 rewrite is a new question: it needs a blind solve and the build preview (item rules on keys).
- Every fixed id needs a blind solve and re-review before stamping.
- Not read this session: SP 800-167; no verdict rests on it.
