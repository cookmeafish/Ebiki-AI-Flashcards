# Giveaway review fixes 1.2, round 2: passes 1, 3 and 4

Date: 2026-11-27. Reviewer: an agent that did not write or earlier review these questions. Scope: the 17 ids under
"Review fixes" in [the fixes](2026-11-26-giveaway-fixes-1-1-and-1-2.md), which applied the exact fixes of
[the review](2026-11-26-giveaway-review-1-1-and-1-2.md), in `dev/careers/sources/security-plus-sy0-701/bank/1-2.json`.
Brief: `dev/careers/briefs/bank-review-brief.md` applied to 1.2, pass 4 as in [1.3 pass 4](bank-1-3-pass4.md).
Related: [calibration](2026-11-26-giveaway-calibration.md), [1.2 pass 4](bank-1-2-pass4.md).

No question and no stamp was edited; the stamp script was not run.

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js)
  for all 17 at the start and at the end: identical.
- Standing line for this round (several rounds already): an INHERENT lean (the key is the plain meaning of the concept
  or everyday object tested, or the tell only narrows to two) passes; a fail needs a real problem: a second defensible
  answer, a why or explain that states something false about the scene or a source, or a named tell pattern.
- Pass 3: the oversight check first, then one defensible answer, roles, artifacts and marks, and near scenes or the
  same decision elsewhere in 1.2 (every sibling on the same cards was listed and compared, plus the fence, guard,
  lighting, pressure and deception cards).
- Pass 1 and 4: key, every why, explain and detail against the card, `d1.md` 1.2 and the sources below.

## Sources read this session
- NIST SP 800-207 (https://doi.org/10.6028/NIST.SP.800-207), extracted text: 2 (implicit trust zone), 2.1 note
  (many definitions stress removing perimeter firewalls; NIST defines ZT by tenets, micro-segmentation kept) and
  tenets 1 to 7 (tenet 2 location grants no trust; 3 per-session, per-resource; 4 dynamic policy with identity, asset
  state, time, location; 5 personally owned devices may reach some resources but not others), 2.2 assumptions 2 and 3
  (contracted services; enterprise devices give higher confidence; credentials alone do not authenticate a device),
  3 components (PE decides with policy plus CDM, threat intelligence, ID management and other inputs; PA generates
  session tokens and sends commands to PEPs; PEP enables, monitors, terminates, may be a gateway in front of a
  resource), 7 and 7.2 (hybrid ZT and perimeter operation for an indefinite period).
- NIST SP 800-53 Rev. 5 (https://doi.org/10.6028/NIST.SP.800-53r5), extracted text: PE-3 and PE-3(3) continuous guards
  ("more rapid response capability"), PE-3(7), PE-3(8); PE-6, PE-6(1) intrusion alarms alert personnel, PE-6(2)
  automated responses, PE-6(3) video surveillance (recording for later review; monitoring not required); SC-26 decoys
  (attract adversaries, deflect attacks from operational systems, isolation, General Counsel before deployment may be
  needed).
- CSRC glossary: honeypot (CNSSI 4009-2022 from RFC 4949), role-based access control (SP 800-95, SP 800-53 Rev. 5).
  The glossary has no honeytoken entry (404).
- The cards of every id (`public/careers/security-plus-sy0-701.json`) and `d1.md` 1.2: Zero Trust (firewalls and
  segmentation kept), Adaptive identity, Policy-driven access control, Policy Engine, Subject and system, Fencing,
  Video surveillance, Security guards, Security lighting, Pressure sensors, Ultrasonic sensors, Honeypot, Honeyfile,
  Honeytoken.
- Resting on the card and chapter only (no primary source read, none contradicting found): drafts disturbing
  ultrasonic detectors, pressure mats must be hidden, honeyfile callbacks, honeytoken sightings outside the network.

## Totals
- Checked: 17. Hashes unchanged.
- Pass 1: PASS 16, FAIL 1. Pass 3: PASS 13, FAIL 4. Pass 4: PASS 16, FAIL 1 (the same as pass 1). CONTESTED: 0.
- Blind solver tell b241c9e1.4: the previous ruling is CONFIRMED, INHERENT. The question tests that the device (the
  system) is judged beside the account (the subject); a fair scene must hold the account and the resource fixed and
  vary only the device. The tell also only narrows to two: a non-knower cannot rule out the gateway without knowing it
  only enforces.
- Writer's still-weak list: 1227072e.6 INHERENT; 1d176e79.4 INHERENT; 84be52e0.6 INHERENT; f7da1d02.5 INHERENT on the
  legal-review lean, but FIXABLE on one timing word in the key (fail); b7e50561.7 INHERENT on the contractor detail, but
  its explain states something false about the scene (fail); b241c9e1.4 INHERENT. The 1d176e79.8 D why: FIXABLE (fail):
  the stem must say the try was found in the logs, or "a log entry" is a second missing piece.
- Patterns in the fails: a key why that states an absolute the chapter contradicts (16c4c6d2.7); feedback that states
  a scene fact the stem contradicts or does not give, where it matters for the answer (b7e50561.7, 1d176e79.8,
  2b388cf0.6); a timing word only the key carries (f7da1d02.5).

## Questions

| id | p1 | p3 | p4 | lean | problem | exact fix |
|---|---|---|---|---|---|---|
| i1-2-218c54fb.5 | PASS | PASS | PASS | INHERENT | Key no longer restates "one by one"; roles are the plain meaning of an authorization model. Wrongs are real per-user process changes. CSRC RBAC; card. | none |
| i1-2-11f54fd8.7 | PASS | PASS | PASS | narrows to two | All four start "They stay"; a non-knower can drop A (trusted inside) and C (replace identity checks) but not choose between B and D. B why true: SP 800-207 2.1, 7.2 (hybrid indefinitely), d1.md "still uses firewalls, VPNs and segmentation". | none |
| i1-2-b7e50561.7 | PASS | FAIL | PASS | INHERENT (contractor detail) | A "which signal" question must hold the other signals equal or contrary, so the lean on the contract tie is inherent. But the explain says "time and device type matched", while the stem gives a laptop and a workstation (different device types); D's why rests only on "managed". | D why: "Both were managed company devices, and the laptop user was the one not prompted, so the device does not explain the difference." Explain: "Adaptive identity sets how much verification to ask from context: device, location, time, behavior and the user's relationship to the organization. Here location pointed the other way, the times were five minutes apart and both devices were managed, so the contract relationship made the difference." Others unchanged. |
| i1-2-479731d1.7 | PASS | PASS | PASS | INHERENT | Wrongs now mixed kinds (VPN, shared password, app-local list). D is identity based but lacks posture and a central rule: tenet 4 requires asset state, so it is wrong, not partly right. Near .3 accepted earlier (different ask). | none |
| i1-2-d12236b3.1 | PASS | PASS | PASS | none | B and C now plausible; tokens and commands are PA outputs (SP 800-207 3); threat intelligence and ID management are PE inputs. | none |
| i1-2-b241c9e1.4 | PASS | PASS | PASS | INHERENT (confirmed) | Same quote on both devices closes the per-resource reading; C (order) answered by tenet 3; D gateway is a PEP (SP 800-207 3). Personal devices may get limited access: tenet 5, 2.2 assumption 3. | none |
| i1-2-bbe3e8cc.5 | PASS | PASS | PASS | narrows to two | B now also sends something off site. Its why ("no one reviews it until Monday") is implied by "no one knew until Monday" and by PE-6(3) (recording is for later review). Near bbe3e8cc.9 (cameras and sensors notice crossings) noted: .5 adds the no-one-on-site, remote-alert decision, accepted. | none |
| i1-2-84be52e0.6 | PASS | PASS | PASS | INHERENT | The gap is response time; a guard on site is the plain meaning tested (PE-3(3) "more rapid response"). Optional polish, not a fail: the stem never says the break-ins were at night while the key names the overnight shift ("past night-time break-ins" would close it). | none |
| i1-2-1d27ddab.2 | PASS | PASS | PASS | INHERENT | "Same cameras" closes the low-light-camera second answer; card: lighting improves image quality. Near 1d27ddab.8 (light helps guards and cameras, BEST) noted, accepted: .2 contrasts camera upgrades with light. | none |
| i1-2-1227072e.6 | PASS | PASS | PASS | INHERENT | A tester who saw the mat steps over it; hiding it is the everyday logic of a hidden trap and the chapter's own limit ("must be well hidden"). The weight and arming settings are real settings of the same device. Another placement decoy would still be marked by the lone rug, so no rewrite helps. | none |
| i1-2-3fd5834e.6 | PASS | PASS | PASS | INHERENT | Wind and an outside door point to drafts by everyday sense; B and D are now real responses that fail. Chapter: drafts disturb motion detectors. | none |
| i1-2-16c4c6d2.7 | FAIL | PASS | FAIL | none | Mark now empty. Key "No legitimate user ever contacts the decoy" and its why "any login attempt on it comes from an intruder" are absolutes the chapter contradicts: honeypots give "few false positives" (Honeypot), and a honeyfile flags "an intruder or a curious insider" (Honeyfile). The card says "suspicious by definition", not "always an intruder". | Key text: "No legitimate user has a reason to contact the decoy". Key why: "The decoy has no business users, so a login attempt on it is a strong sign of an intruder." Others, artifact and explain unchanged. |
| i1-2-f7da1d02.2 | PASS | PASS | PASS | INHERENT | Being the easiest target means drawing attacks: SC-26 "deflect attacks away from the operational systems". C (blocking) cannot be ruled out without knowing a decoy does not block. Different decision from 16c4c6d2.2 (learn) and 16c4c6d2.5 (does not block). | none |
| i1-2-f7da1d02.5 | PASS | FAIL | PASS | INHERENT (legal lean), FIXABLE (timing) | Personal data pointing to legal review is the concept (SC-26: counsel before deployment). But only the key carries a timing word ("first"), which echoes the ask's "before the honeypot is deployed". Consistent with f7da1d02.4, where legal review is a real weakness the stem does not show. | Key text: "It is reviewed by legal counsel" (why unchanged). Others unchanged. |
| i1-2-2b388cf0.6 | PASS | FAIL | PASS | none | C "A warning shown to whoever opens it" literally raises an alert when the file is opened, which is all the stem asks; its why rejects it for not reaching "the security team", whom the stem never names. | Stem: "A security engineer at a city council must make a decoy file alert the security team when it is opened. The file server it sits on runs no monitoring agent, and file auditing is turned off on it." Others unchanged. Near 2b388cf0.7 (an audit record) noted, accepted: different decision. |
| i1-2-1d176e79.4 | PASS | PASS | PASS | INHERENT | A planted number seen outside is found only by watching for it: the plain meaning of a honeytoken (d1.md Honeytoken). C (a decoy server logged it) is not strictly ruled out by "no system raised any alert", so the tell narrows to two. Optional polish: C's why "No decoy server was involved" is not in the stem; "A log that alerts no one tells no one; the issuer learned from the forum sighting" would avoid that. Near 1d176e79.5 (choose a honeytoken for data that turns up elsewhere) noted, accepted: tool choice vs mechanism. | none |
| i1-2-1d176e79.8 | PASS | FAIL | PASS | FIXABLE | D's why says the try was found in the logs; the stem says only "an incident review". If no log existed, a log entry was missing too and D becomes a second answer. | Stem: "During an incident review at a ticketing platform, the security engineer finds in the database logs that an intruder tried a planted fake database password, kept in a deployment script, three weeks before anyone noticed." D why: "The try is in the database logs, so it was logged; nothing raised an alert when it happened." Others and detail unchanged. |

## PASS on all three passes (12)
i1-2-218c54fb.5, i1-2-11f54fd8.7, i1-2-479731d1.7, i1-2-d12236b3.1, i1-2-b241c9e1.4, i1-2-bbe3e8cc.5,
i1-2-84be52e0.6, i1-2-1d27ddab.2, i1-2-1227072e.6, i1-2-3fd5834e.6, i1-2-f7da1d02.2, i1-2-1d176e79.4.

## Still weak
- The physical and deception items keep an INHERENT lean: the key is what an everyday reader expects a guard, light,
  hidden mat or decoy to do. That is the concept, and no rewrite was asked.
- Two optional polishes (84be52e0.6 night-time, 1d176e79.4 C why) are noted, not failed.
- Near decisions accepted, not failed: bbe3e8cc.5 with .9, 1d27ddab.2 with .8, 1d176e79.4 with .5, 2b388cf0.6 with .7,
  16c4c6d2.7 with .1 (definition plus application).
- No honeytoken entry exists in the CSRC glossary; the honeytoken and honeyfile facts rest on the card and chapter.
