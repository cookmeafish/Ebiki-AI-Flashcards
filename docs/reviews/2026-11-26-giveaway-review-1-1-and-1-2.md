# Giveaway rewrites 1.1 and 1.2: review passes 1, 3 and 4

Date: 2026-11-26. Reviewer: an agent that did not write or earlier review these rewrites. Scope: the 52 ids rewritten in
[the fixes](2026-11-26-giveaway-fixes-1-1-and-1-2.md) after [the re-judge](2026-11-26-giveaway-rejudge-1-1-and-1-2.md),
in `dev/careers/sources/security-plus-sy0-701/bank/1-1.json` and `1-2.json`. Brief:
`dev/careers/briefs/bank-review-brief.md` applied to 1.1 and 1.2, pass 4 as in [1.3 pass 4](bank-1-3-pass4.md).
Related: [calibration](2026-11-26-giveaway-calibration.md), [1.2 pass 4](bank-1-2-pass4.md),
[1.2 round 4 fixes](bank-1-2-fixes-round4.md), [final pass 4](bank-final-pass4.md).

No question and no stamp was edited; the stamp script was not run.

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 52 at the start and at the end: identical.
- Pass 3 first, the oversight check: could a reader who knows no security pick the key from wording, option shapes or
  the stem? Each lean is ruled FIXABLE (with an exact fix that keeps the deciding detail) or INHERENT (the key is the
  plain meaning of the concept or everyday object tested). Then one defensible answer, roles, artifacts and marks, and
  near scenes or the same decision elsewhere in 1.1 and 1.2 (every sibling question on the same cards, plus the sensor,
  lighting and vestibule cards, was listed and compared).
- Pass 1: key, every why, explain and edge against the card, `d1.md` 1.1 and 1.2, and the sources below.
- Pass 4: the same facts against primary sources read this session; CONTESTED or a contradicted absolute = FAIL; any
  absolute or second answer that an earlier log removed and that came back = FAIL.

## Sources read this session
- NIST SP 800-207 (https://doi.org/10.6028/NIST.SP.800-207), full text extracted: 2.1 tenets 1 to 7 (network location
  grants no trust; per-session, per-resource access; policy varies with resource sensitivity; attributes assigned to the
  account; unmanaged devices treated differently), the note that many definitions stress removing perimeter firewalls
  while NIST defines ZT by tenets, 2.2 assumption 3 (enterprise-owned devices may carry artifacts giving higher
  confidence; subject credentials alone are not device authentication), 3 (PE decides and logs, PA executes and issues
  session tokens, PEP enables, monitors, terminates; PE inputs: CDM, compliance, threat intelligence, activity logs, data
  access policies, PKI, ID management, SIEM), 3.1.2 (NGFWs and gateways as PEPs in micro-segmentation), hybrid
  ZT/perimeter operation for an indefinite period.
- NIST SP 800-53 Rev. 5 (https://doi.org/10.6028/NIST.SP.800-53r5), full text extracted: PE-3 with (3) continuous guards
  ("more rapid response capability"), (7) physical barriers (bollards), (8) access control vestibules; PE-6 with (1)
  intrusion alarms alert personnel, (2) automated responses, (3) video surveillance (monitoring the video is not
  required); SC-26 decoys (detect, deflect, analyze; isolation so deflected code does not infect systems; counsel may be
  needed); SC-30; AC-3(2) dual authorization (two-person control reduces insider risk); glossary "compensating controls".
- CSRC glossary: honeypot (CNSSI 4009 from RFC 4949), non-repudiation (FIPS 186-5, SP 800-57, SP 800-53), compensating
  controls (SP 800-37, 800-53, 800-53B), gap analysis (SP 800-50r1).
- Canarytokens documentation (vendor docs for honeytokens): introduction, unique email address token, MS Word token,
  credit card token.
- The cards for every id, and `d1.md` 1.1 Compensating controls and 1.2 from Non-repudiation to the deception
  comparison, in full.
- Tried and not used: MITRE Engage (engage.mitre.org refused every fetch with 403; search-result summaries were not
  counted as read). SP 800-63B was not needed: device authentication rests on SP 800-207 2.2 and the chapter.
- Resting on the card and chapter only (no primary source read, none contradicting found): bollards channeling foot
  traffic, pressure mats must be hidden, drafts disturb ultrasonic detectors, glare, motion-activated lights.

## Totals
- Checked: 52. Hashes unchanged.
- Pass 1: PASS 50, FAIL 2. Pass 3: PASS 35, FAIL 17. Pass 4: PASS 50, FAIL 2 (the same two as pass 1). CONTESTED: 1.
- Blind solver tells: 11f54fd8.7 FIXABLE (fail), b7e50561.7 FIXABLE (fail), b241c9e1.4 INHERENT on the tell but a new
  distractor is contestable (fail), 1227072e.6 FIXABLE (fail), bbe3e8cc.5 FIXABLE (fail).
- Writer doubts: 1d176e79.4 fails on a same decision (with .7), not on the lean; 16c4c6d2.3 INHERENT; 1227072e.6 fail;
  84be52e0.6 fails on a near scene (with bbe3e8cc.5); 36635eb8.8 INHERENT (its twin f7da1d02.5 is the one changed);
  4810105c.2 INHERENT; 1d27ddab.2 fails pass 1 and 4; 4464ac34.5 INHERENT ("a chain" read plainly holds).
- Patterns in the fails: wrong options that are all the same kind as the thing being replaced (479731d1.7) or plainly
  unrelated (d12236b3.1); the key the only balanced option (11f54fd8.7); a distinctive stem word answered by the key
  (1227072e.6, bbe3e8cc.5, 218c54fb.5); the same decision twice on neighbouring cards (f7da1d02.2 with 16c4c6d2.2,
  f7da1d02.5 with 36635eb8.8, 1d176e79.4 with 1d176e79.7, 84be52e0.6 with bbe3e8cc.5); one artifact mark on the
  answer's line; and a closed defect reopened by a new distractor (1d27ddab.2).

## Questions

| id | p1 | p3 | p4 | lean | problem | exact fix |
|---|---|---|---|---|---|---|
| i1-1-e28fd41b.9 | PASS | PASS | PASS | INHERENT | B is the plain meaning of "compensating"; D and E are both hedged now. Card: "often temporary"; NIST: equivalent or comparable protection. | none |
| i1-2-b6050128.1 | PASS | PASS | PASS | none | All options start "Symmetric"; HMAC detects changes (true). | none |
| i1-2-bcae1bd8.3 | PASS | PASS | PASS | INHERENT | "Is this device ours" is the concept; SP 800-207 2.2 assumption 3. | none |
| i1-2-218c54fb.5 | PASS | FAIL | PASS | FIXABLE | Key "to roles, not to people" answers the stem's "granted one by one" in its own words. | Key text: "Grant rights to job roles" (why unchanged). |
| i1-2-ffabbe55.9 | PASS | PASS | PASS | none | All five hedged; facts per chapter and CSF. | none |
| i1-2-11f54fd8.7 | PASS | FAIL | PASS | FIXABLE | Blind solver tell confirmed: the key is the only moderate option among "phased out", "trusted zone", "take the place of". | Options: A "They stay, and traffic inside them is trusted" (why: "Zero Trust grants no trust for being inside the network."); B "They stay, but only until identity checks replace them" (why: "Zero Trust does not require removing firewalls; they stay as one layer beside the checks."); C "They stay, and stand in for identity checks" (why: "Identity checks on every request are central to Zero Trust; firewalls do not replace them."); key unchanged "They stay, alongside checks on each request". |
| i1-2-b7e50561.7 | PASS | FAIL | PASS | FIXABLE | Blind solver tell confirmed: the stem rules out the workstation and the password, and the kind of show is plainly irrelevant. | Stem: "At a streaming service, a full-time editor signs in to the editing app at 10:00 from her managed laptop at home. At 10:05 a visiting contract editor signs in to the same app from a managed workstation in the newsroom. Only the contractor is asked for an extra MFA prompt." Options: A "The location each sign-in came from" (why: "The employee signed in from home and was not prompted, so location does not explain why the office sign-in was."); B "The time each person signed in" (why: "The sign-ins were five minutes apart in working hours, so time cannot explain the difference."); D "The kind of device each person used" (why: "Both used managed company devices, so the device does not explain the difference."); key unchanged. Explain: "Adaptive identity sets how much verification to ask from context: device, location, time, behavior and the user's relationship to the organization. Here location pointed the other way and time and device type matched, so the contract relationship made the difference." Detail: "a visiting contract editor". |
| i1-2-479731d1.5 | PASS | PASS | PASS | INHERENT | Consistency is the benefit tested; wrongs are real neighbouring centralizations. | none |
| i1-2-479731d1.7 | PASS | FAIL | PASS | FIXABLE | All three wrongs are the same kind of grant as the one being replaced (network location), so a reader with no knowledge picks the only different kind. Near scene with .3 noted, accepted (earlier oversight passed it). | Options: A "Access for anyone on the VPN" (why unchanged); B "A shared password for the app" (why: "A shared password proves no single identity and weighs no device or context."); C "A list of approved staff kept inside the app" (why: "A list kept in one app is an ad hoc exception, not a central rule that also weighs device posture."); key unchanged. |
| i1-2-d12236b3.1 | PASS | FAIL | PASS | FIXABLE | Backup schedules and uptime figures are plainly unrelated to an access decision. | Options: B "Commands the administrator sends to each PEP" (why: "The Policy Administrator sends commands to carry out a decision already made; they are an output, not an input."); C "Approvals from the change advisory board" (why: "The change board approves changes to systems; it does not feed per-request access decisions."); A and key unchanged. |
| i1-2-b241c9e1.4 | FAIL | FAIL | FAIL | INHERENT (tell) | CONTESTED, new distractor: on the laptop she opens "the quoting app", on the phone "a quote she drafted the day before", so the resource differs too; SP 800-207 tenets 3 and 4 make access per resource and let policy vary with the resource, so C is defensible. The why line's "Access was set for the app as a whole" is not in the stem. The device lean itself is inherent. | Stem: "A sales engineer at a solar installer opens a quote in the quoting app from her managed company laptop and gets full access. Minutes later, from her personal phone, the same account opens that same quote and gets read-only access." Option C: "Which of the two requests came first" (why: "Each request is judged on its own, so the order does not explain the difference."). Others unchanged. |
| i1-2-2dbfd6d2.3 | PASS | PASS | PASS | none | SP 800-207 3: PE decides, PA issues tokens, PEP terminates. | none |
| i1-2-2dbfd6d2.5 | PASS | PASS | PASS | INHERENT | In the path is the plain meaning of an enforcement point. | none |
| i1-2-4810105c.1 | PASS | PASS | PASS | INHERENT | Plain meaning of layers. | none |
| i1-2-4810105c.2 | PASS | PASS | PASS | INHERENT | Writer doubt: everyday sense puts a guard at the door; ring placement is the concept. | none |
| i1-2-4810105c.3 | PASS | PASS | PASS | INHERENT | The term tested; SP 800-53 SA-8/PL-8 defense in depth. | none |
| i1-2-4810105c.8 | PASS | PASS | PASS | INHERENT | Requirement reasoning is the concept (two independent controls). | none |
| i1-2-4464ac34.3 | PASS | PASS | PASS | none | Channeling foot traffic rests on the card key points. | none |
| i1-2-4464ac34.5 | PASS | PASS | PASS | INHERENT | Writer doubt: "a chain" read plainly; chapter (retractable bollards). | none |
| i1-2-4464ac34.8 | PASS | PASS | PASS | INHERENT | "Test rating" means tested strength; chapter crash-rated; spacing why is the round-2 fix, kept. | none |
| i1-2-bbe3e8cc.5 | PASS | FAIL | PASS | FIXABLE | Blind solver tell confirmed: only the key sends anything off site, matching "no one on site". | Option B: "Cameras recording to a server at head office" (why: "The footage is stored off site, but no one reviews it until Monday."). Others unchanged. |
| i1-2-bbe3e8cc.8 | PASS | PASS | PASS | INHERENT | Channeling to the gate is the plain meaning of one gate in a fence. | none |
| i1-2-0b16de98.3 | PASS | PASS | PASS | INHERENT | Chapter analytics; PE-6(3). | none |
| i1-2-0b16de98.4 | PASS | PASS | PASS | INHERENT | Plate reading named in the chapter. | none |
| i1-2-0b16de98.8 | PASS | PASS | PASS | INHERENT | Central storage per chapter. | none |
| i1-2-84be52e0.3 | PASS | PASS | PASS | INHERENT | AC-3(2): two-person control reduces insider risk. | none |
| i1-2-84be52e0.6 | PASS | FAIL | PASS | INHERENT (lean) | Near scene and same decision as bbe3e8cc.5: nobody on site at night, alerts seen too late, with the same "cameras that record" and "motion lights" decoys. | Stem: "The facilities manager of a medical device maker learns that door alarms at its warehouse reach a monitoring center at once, but the center can only call the police, who take about 40 minutes to arrive. Intruders in past break-ins were gone within 10 minutes." Ask unchanged. Options: A "A second monitoring center as backup" (why: "A backup center sees the same alarm and still has no one to send in time."); key "A guard on the overnight shift" (why: "A guard on site can respond within minutes, before the intruders leave."); C "Cameras that record each alarm" (why: "Recordings help identify intruders later but do not stop them within the 10 minutes."); D "Louder sirens on each door" (why: "A siren may scare an intruder off, but no one reaches the scene in time to respond."). Explain: "Alarms and monitoring report an event, but someone has to respond in time. A guard on site responds faster than a responder far away." Detail: "who take about 40 minutes to arrive". (SP 800-53 PE-3(3).) |
| i1-2-84be52e0.8 | PASS | PASS | PASS | INHERENT | Chapter: badges authenticate the card; the photo is for a person. | none |
| i1-2-7daeebda.2 | PASS | PASS | PASS | INHERENT | PE-3b logs; chapter. | none |
| i1-2-7daeebda.3 | PASS | PASS | PASS | INHERENT | Chapter: disabled centrally. | none |
| i1-2-7daeebda.5 | PASS | PASS | PASS | INHERENT | Chapter: sensitive doors add a PIN. | none |
| i1-2-1d27ddab.2 | FAIL | FAIL | FAIL | INHERENT (lean) | Reopens the defect closed in round 4 ([pass 4](bank-1-2-pass4.md), [round 4 fixes](bank-1-2-fixes-round4.md)): "Higher-resolution cameras" are new cameras, and new cameras may see in low light or infrared (this bank's own 1d27ddab.4 key), so C is a second fix. | Option C: "Higher recording resolution on the same cameras" (why: "Recording more pixels of a dark scene still leaves it too dark to identify anyone."). Others unchanged. |
| i1-2-1d27ddab.5 | PASS | PASS | PASS | INHERENT | Glare is the concept. | none |
| i1-2-1d27ddab.6 | PASS | PASS | PASS | INHERENT | Chapter step 4. | none |
| i1-2-1227072e.6 | PASS | FAIL | PASS | FIXABLE | Blind solver tell confirmed: stem "saw where it was", key "where it cannot be seen". | Stem: "During a test at a gold refinery, a penetration tester steps over the floor mat at the vault door without setting it off. She tells the manager that the rug laid over the mat was the only rug in the corridor." Key text: "Hide it so nothing gives away its position" (why: "A mat works only if intruders do not know where it is; under flooring that gives no clue, it cannot be stepped over on purpose."). Detail: "the only rug in the corridor". Wrongs unchanged. |
| i1-2-3fd5834e.6 | PASS | FAIL | PASS | FIXABLE | "Raise the sensitivity" and "add a pressure mat" are plainly no fix for false alarms, so the key wins by elimination. | Option B: "Arm the system later in the night" (why: "Wind can blow at any hour, and arming later leaves the store unwatched."); option D: "Add a camera to check each alarm" (why: "A camera can confirm the alarms are false, but they keep coming."). A and key unchanged. |
| i1-2-16c4c6d2.1 | PASS | PASS | PASS | none | Definition; .7 applies it to an artifact (definition plus application, accepted). | none |
| i1-2-16c4c6d2.2 | PASS | PASS | PASS | INHERENT | Card: used to learn attacker techniques. Twin of f7da1d02.2, which is the one changed. | none |
| i1-2-16c4c6d2.3 | PASS | PASS | PASS | INHERENT | Writer doubt: two days lost reads as wasted time, which is the disruption the card names. | none |
| i1-2-16c4c6d2.7 | PASS | FAIL | PASS | FIXABLE | Artifact mark highlights only line 0, the line the key rests on. | Artifact `"mark": []` (lines unchanged). |
| i1-2-f7da1d02.2 | PASS | FAIL | PASS | INHERENT (lean) | Same decision as 16c4c6d2.2 (goal of a decoy: learn or study attackers) and close to f7da1d02.7 (what logs teach). | Stem: "A network engineer at a regional bank sets up one fake server that looks like an old payment gateway and makes it the easiest target an outside scan would find. It holds no real data." Ask: "Which of the following is the engineer's main goal in making it the easiest target?" Key: "Drawing attacks away from the real gateway" (why: "A decoy that attracts attackers deflects their effort from real systems."). Wrongs unchanged. Explain: "A honeypot attracts attackers and deflects attacks away from real systems while their activity is recorded; it holds nothing real." Detail: "the easiest target an outside scan would find". (SP 800-53 SC-26.) |
| i1-2-f7da1d02.4 | PASS | PASS | PASS | INHERENT | Chapter: a poor honeypot is recognized. | none |
| i1-2-f7da1d02.5 | PASS | FAIL | PASS | INHERENT (lean) | Same decision as 36635eb8.8 (isolation keeps an attacker off real systems), mirrored. | Stem: "A junior administrator at a game publisher plans an internet-facing honeypot that keeps full copies of everything visitors send. In a trial run, that included people's names and email addresses." Ask: "Which of the following should happen before it goes live?" Key: "Legal counsel reviews how it will be used" (why: "Collecting what outsiders send, personal data included, can raise legal questions, so counsel should review a honeypot's use before it is deployed."). Wrongs: "It is joined to the company domain so it looks real" (why: "Joining the domain links the decoy to real systems, which breaks the isolation a honeypot needs."); "It is loaded with a copy of real customer records" (why: "A honeypot holds fake data; real records on it would be exposed to attackers."); "It is set to block the visitors it records" (why: "A honeypot watches and records; blocking would stop the activity it is there to capture."). Explain: "A honeypot is isolated, holds only fake data and records what attackers do. Because of what it collects, legal counsel may need to review its use before deployment." Detail: "people's names and email addresses". (SC-26: counsel may be needed.) |
| i1-2-36635eb8.3 | PASS | PASS | PASS | INHERENT | Card: more convincing. | none |
| i1-2-36635eb8.6 | PASS | PASS | PASS | none | BEST with a real runner (blocking also uses the findings) and an edge. | none |
| i1-2-36635eb8.8 | PASS | PASS | PASS | INHERENT | Writer doubt: isolation's purpose is the concept; SC-26. Passes once f7da1d02.5 is changed. | none |
| i1-2-2b388cf0.3 | PASS | PASS | PASS | INHERENT | Chapter: curious insider. | none |
| i1-2-2b388cf0.6 | PASS | FAIL | PASS | FIXABLE | Only the key acts at the moment of opening; the wrongs are all scheduled. | Option C: "A warning shown to whoever opens it" (why: "A warning reaches the person who opened the file, not the security team."). Others unchanged. |
| i1-2-2b388cf0.8 | PASS | PASS | PASS | INHERENT | Chapter step 2; Canarytokens: shares nobody should open. | none |
| i1-2-1d176e79.2 | PASS | PASS | PASS | INHERENT | Canarytokens unique email token. | none |
| i1-2-1d176e79.4 | PASS | FAIL | PASS | INHERENT (lean) | Same decision as 1d176e79.7 (a planted item turns up elsewhere, so the place it was planted leaked). | Stem: add at the end "No system inside the issuer raised any alert." Ask: "Which of the following explains how the issuer still learned of the leak?" Key: "The planted data is watched for wherever it turns up" (why: "A honeytoken is detected by its use or appearance, which can happen outside the network."). Wrongs: "The fake number was encrypted where it was stored" (why: "Encryption protects data; it does not report where data appears."); "A decoy server logged the theft" (why: "No decoy server was involved; the planted data itself turned up outside."); "The card system blocked the number when it was copied" (why: "Nothing blocked the copy; the number was found later on a forum."). Explain: "Honeytokens detect theft even after data leaves the network: the planted item is watched for wherever it is used or seen." Detail: "No system inside the issuer raised any alert". (Canarytokens credit card token.) |
| i1-2-1d176e79.8 | PASS | FAIL | PASS | FIXABLE | "Three weeks before anyone noticed" leads straight to the only monitoring option. | Option D: "A log entry for each attempt" (why: "The review found the try in the logs, so it was logged; nothing raised an alert when it happened."). Others unchanged. |

## PASS on all three passes (35)
i1-1-e28fd41b.9, i1-2-b6050128.1, i1-2-bcae1bd8.3, i1-2-ffabbe55.9, i1-2-479731d1.5, i1-2-2dbfd6d2.3, i1-2-2dbfd6d2.5,
i1-2-4810105c.1, i1-2-4810105c.2, i1-2-4810105c.3, i1-2-4810105c.8, i1-2-4464ac34.3, i1-2-4464ac34.5,
i1-2-4464ac34.8, i1-2-bbe3e8cc.8, i1-2-0b16de98.3, i1-2-0b16de98.4, i1-2-0b16de98.8, i1-2-84be52e0.3,
i1-2-84be52e0.8, i1-2-7daeebda.2, i1-2-7daeebda.3, i1-2-7daeebda.5, i1-2-1d27ddab.5, i1-2-1d27ddab.6,
i1-2-16c4c6d2.1, i1-2-16c4c6d2.2, i1-2-16c4c6d2.3, i1-2-f7da1d02.4, i1-2-36635eb8.3, i1-2-36635eb8.6,
i1-2-36635eb8.8, i1-2-2b388cf0.3, i1-2-2b388cf0.8, i1-2-1d176e79.2.

## Still weak
- Most physical and deception items keep an INHERENT lean: the key is what an everyday reader expects a guard, light,
  camera or decoy to do. That is the concept tested, not wording, and no fix was asked for.
- After the fixes, b7e50561.7, b241c9e1.4 and 1227072e.6 still lean on their deciding detail (a contractor, a personal
  phone, a giveaway rug); they need a fresh blind solve.
- No MITRE Engage text could be read; the deception facts rest on SP 800-53 SC-26, the CSRC glossary, vendor docs and
  the chapter.
