# Giveaway rewrites 1.3: round 3 review (passes 1, 3 and 4)

Date: 2026-11-26. Scope: the 7 ids fixed after [round 2](2026-11-26-giveaway-review-1-3-round2.md), bank
`dev/careers/sources/security-plus-sy0-701/bank/1-3.json`. Reviewer: an agent that did not write or earlier review
them. Related: [calibration](2026-11-26-giveaway-calibration.md), [1.3 pass 4](bank-1-3-pass4.md),
[brief](../../dev/careers/briefs/bank-review-brief.md). Nothing in the bank or the stamps was edited; bank-stamp.mjs
was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` at the start and at the end, identical:

| id | hash |
|---|---|
| i1-3-18150c04.2 | a168cdd98d7d99c2e65e0f2f99d57cf3aa1860d031ad159d676ca037099df06f |
| i1-3-d1b328e1.7 | 9dbc14070c20ebe4a1a635ac1f382b30871a3d57cb944c3b1760c0a3e78f5f45 |
| i1-3-d1b328e1.9 | 6c49f85c5373a1ab3d27855080b2c3e4154e82b7ca1fb9016915390df419d918 |
| i1-3-f9c862ac.5 | 60751b8fb0059b13a5f0c9aa22ff6438d7a1ce5400cc285f36e2264312f81967 |
| i1-3-ba3703a5.6 | 6b4777604fc7a275905072c42daa149414ce35b7066f02da8cee36a81d89a620 |
| i1-3-32194154.9 | 41b7c5d33fa5b24d40d06a0a027d45442399b11c8991e13ecafe1ebf380e430e |
| i1-3-c5ebe818.3 | a03b985da317bc54d5a9e27b92359dbfe83d28559ac6cef0e1936f45a443f2c8 |

All 7 shape cleanly (`shapeExamQuestion` ok, no problems). The build preview (`build-bank.mjs --preview`) gives no
error on any of them; ba3703a5.6's keys carrying other cards' items are accepted. Its only notes are C10 warnings
on d1b328e1.9 and 32194154.9, where stem words appear only in WRONG options (decoys engage the stem, the opposite of
a tell). `bank-build.test.js` and `bank-giveaway.test.js`: 64 passed.

## Sources read this session
- NIST SP 800-128 (text extract): change control procedure contents (preapproved or exempt criteria, rollback
  requirements, unscheduled changes, retroactive approval); the CCB vetting by one person independent of the
  requestor, "excluding changes identified in procedures as being exempt"; the CCB member list (end users,
  customers, vendors considered; not all vote); 3.3.2 steps i to ix, especially iii (exempt or pre-approved) and vii
  (stakeholders such as users, management and the help desk are notified about the change, especially when it needs
  a service interruption; training when functionality changes).
- NIST SP 800-41 Rev. 1 (text extract): firewalls "should block all inbound and outbound traffic that has not been
  expressly permitted"; deny by default (glossary).
- d1.md section 1.3: Change management process, Stakeholders, Backout plan, Allow lists and deny lists, Restricted
  activities, Downtime, Service restart, Dependencies, Technical implications compared, Version control.
- All 210 stems, asks and keys of bank 1.3, for near scenes.

## Totals
- 7 checked. Pass 1: 7 PASS. Pass 3: 7 PASS. Pass 4: 7 PASS.
- Every round 2 fix landed as written (d1b328e1.7's key shortened to "Ask billing, marketing and support about the
  effects first", 57 characters; ba3703a5.6 now a select TWO of technical implications).

## Rulings on the blind solver's flags
- **ba3703a5.6 (strong flag): INHERENT, PASS.** The key for Dependencies is the plain meaning of the term: any stem
  that makes Dependencies defensible must say other systems rely on the portal. For Allow lists, the stem must say
  the firewall admits traffic by address, or the key is not defensible, and a firewall that admits only what it
  names IS an allow list by plain meaning. Rewording to a deny-by-default read would move the decision onto
  e75812c9.2 (reading deny by default as an allow list). The weak decoys (legacy, application restart, restricted
  activities) are real neighbors from the compared section, each with a correct why. Optional polish only, it does
  not change the read: stem "a firewall that admits only listed server addresses" to "a firewall that blocks every
  server address its rules do not name" (drops the shared word "listed"), allow list why to "The firewall blocks
  every address its rules do not name, so the new servers' addresses must be added as part of the move."
- **c5ebe818.3: INHERENT, PASS.** The card tested is that a service restart interrupts whatever uses the service.
  The stem has to say the service checks logins and that there is only one server, or redundancy would make the key
  arguable; "a brief break in signing in" is then the plain consequence. Option B is the real knowing-reader lure
  (unsaved work = application restart, d1.md compared table). Optional polish only: replace C "Their passwords
  needing a reset" with "Their own computers restarting", why "A service restart stops and starts one background
  service on the server; it does not reboot anyone's computer." (d1.md Service restart: not a full system reboot),
  so a second option touches the restart.
- **d1b328e1.7 (mild): narrows to two, PASS.** B and D both name the three teams; what separates them (consult
  before vs tell after) is exactly the knowledge tested (d1.md Stakeholders step 2, consult early). A and C stay live
  process lures. Considered and rejected: adding "only" to B. B is wrong as the course of action because the stem
  says the teams must adjust their tools, so an exam reader takes the options as alternatives; "only" would make B
  the lone absolute and turn a narrow-to-two into a giveaway.

## Questions

| id | p1 | p3 | p4 | note | exact fix |
|---|---|---|---|---|---|
| i1-3-18150c04.2 | PASS | PASS | PASS | Version control why now hedged ("on its own", "made straight on a server"); fits d1.md Version control step 4 (reviews at merge). Inherent on pass 3 (key is the plain meaning of a formal process). Watch, not a fail: same outcome as 18150c04.7 and .8 (unmanaged changes, outage, change management), but each asks a different decision (put in place / what it gives / what was bypassed). Nit: audit why "finds edits months after" is not true of an edit made just before an audit; optional "can find edits months after they are made". | none |
| i1-3-d1b328e1.7 | PASS | PASS | PASS | See rulings. SP 800-128 preapproved criteria support A's why; d1.md Stakeholders step 2 supports the key and B's why. No near scene: d1b328e1.2 names the step, .4 names the groups; this one is the action. | none |
| i1-3-d1b328e1.9 | PASS | PASS | PASS | B "only once live" is now clearly wrong; one defensible pair (A, D). SP 800-128 step vii supports D; d1.md Stakeholders (customers count) supports C's why; E's why fits d1.md (stakeholders are not the board) and SP 800-128 (CCB members may advise without a vote). Weak on pass 3: the stem's "and customers" rules out C and the keys are plain good practice, but the key is the plain meaning of stakeholder handling (inherent). | none |
| i1-3-f9c862ac.5 | PASS | PASS | PASS | Explain no longer absolute; "required before a change is approved" matches d1.md Backout plan. Key and C narrow to two (C is the disaster recovery lure, d1.md common confusion). Near f9c862ac.1 in fact (depends on backups) but that one is a plain statement, this a scenario rebuttal. | none |
| i1-3-ba3703a5.6 | PASS | PASS | PASS | See rulings. SP 800-41 deny by default and d1.md Allow lists step 2 (add the new server address) support the allow list key; d1.md Dependencies supports the other. Exactly two defensible (no downtime or service restart option offered). No longer the decision of ba3703a5.3 (that one names the activity). Watch, not a fail: "three internal systems pull client files from it" echoes ad3cfe62.7 ("Three other systems read data from that server"), which asks what goes in the plan, a different decision; optional "the billing and project systems pull client files from it" (why: "The billing and project systems pull client files from the portal, so each must still reach it on the new servers."). | none |
| i1-3-32194154.9 | PASS | PASS | PASS | The defensible backout option is gone; A (logs erased) has no support in the stem. Key fits d1.md Restricted activities ("the change record points investigators at the wrong cause"); C's why fits d1.md Change management (emergency path). C10 warnings are decoys sharing stem words, not a tell. | none |
| i1-3-c5ebe818.3 | PASS | PASS | PASS | See rulings. B's why fits d1.md Dependencies (an authentication server restart can sign users out or stop new sign-ins) and the application restart row; key why and explain fit d1.md Service restart. No near scene (b51cf78e.6 is a post-restart settings check). | none |

## What is still weak
- ba3703a5.6, c5ebe818.3 and d1b328e1.9 pass as INHERENT: a non-knower can still reach the key by plain meaning.
  Rewording would not change that without testing something else, and this objective has had several rounds.
- Optional polish lines above are improvements only; none is required to pass.
- Not read this session: SP 800-53 Rev. 5 and SP 800-40 Rev. 4 (cited in round 2); no verdict here rests on them.
