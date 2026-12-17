# Bank 3.1 batch A: round 5 read of the 5 round 4 fixes

Reviewer: independent; wrote none of these questions and none of the earlier reviews. Read: the 5 changed questions in
`wA/src/bank/3-1.json` whole (stem, ask, artifact and mark, every option, item and why, runner, edge, explain), their t2
notes (`wA/src/bank/t2/3-1.json`), the fix table in [the round 4 read](bank-3-1-batchA-r4-review.md), every other
question of the same cards (and i3-1-c5b49b60.0 to .6) for T8, the cards i3-1-4b64ee9c, d4d98b74, c5b49b60, d0a513de,
12406f1e, 19342eec, i2-5-cd941dca (encryption), i2-5-62e91e64 (monitoring), chapter 3.1 (`knowledge/d3.md`: service
and deployment models, common confusions, responsibility matrix, third-party vendors, IaC, virtualization risks).
Judged by `bank-review-brief.md` (FIRST CHECK, passes 1 and 3) and `bank-clarity-rubric.md` (T1 to T10). T2 grep:
`decisions-for-3-1.md` and `bank/*.json` for golden images, audit reports, service model order. No question was edited.

## Summary
- **3 PASS, 2 FAIL.** MUST fails: 1 (4b64ee9c.0, T5). Pass 1 fails: 1 (19342eec.4, a why line).
- Every round 4 fix landed exactly as written: d4d98b74.4 stem sentence 2 and t2 fact; d0a513de.2 mark `[]`;
  12406f1e.1 edge; 4b64ee9c.0 stem order and key why; 19342eec.4 both new decoys with items, whys, t2 decoy notes and
  the t2 closest row (i3-3-d363f9b9.3 exists in `bank/3-3.json`).
- New problems: 4b64ee9c.0 (the option set itself points at the key), 19342eec.4 (the new logging why misstates what a
  log does).

## Per question
| id | verdict | tier and type | problem | exact fix |
|---|---|---|---|---|
| i3-1-d4d98b74.4 | PASS | | "break through the shared hardware" now names hypervisor isolation, so A ("her team's job, set in its own settings") no longer fits through the customer's IaaS network controls (800-145 IaaS: the consumer controls "select networking components (e.g., host firewalls)", which is why the round 4 change was needed). Key taught: chapter common confusion "isolation between tenants is a provider duty you cannot inspect directly" plus third-party vendors step 1 "independent audit reports" (T10 PASS). T1: a common confusion applied to a new scene passes by the ruling. T5: no stem word in the key. Options split two and two (her team / provider), so no odd one out; both evidence options (B, D) remain for a lay reader. | none |
| i3-1-4b64ee9c.0 | FAIL | T5 (MUST), option shape | The stem order (software, infrastructure, platform) matches no option: landed. But the four options are permutations whose shape gives the key away. Take the most common model in each position: first Infrastructure (2 of 4), second Platform (2 of 4), third Software (2 of 4) = the key. And B (Software, platform, infrastructure) is the key reversed, the only reverse pair in the set. A reader who knows no cloud gets the key by either test-wise strategy. | Replace option B with "Platform, software, infrastructure" (item i3-1-4b64ee9c, ok false), why: "Infrastructure as a service leaves the firm the operating system to patch, so it carries the most, not the least." t2 decoy note: "a learner who thinks renting raw machines leaves the provider all the patching picks this". Keep A, C (key), D, stem, ask, explain. With the new set every option shares exactly two position matches with the others and the only reverse pair is two decoys (D and the new B). |
| i3-1-d0a513de.2 | PASS | | Mark is `[]`: landed. No line highlighted, so Rule 2 is back in play (its VPN-only source is a reading point only a knowing reader weighs). Rules 3 and 4 both say "any source", so a lay reader cannot split them without knowing port 22 against 443 and test against production. Runner 3 is Rule 4 (partly true), edge and MOST fit. Explain matches the d0a513de card ("consistency: same ... policies everywhere"). | none |
| i3-1-19342eec.4 | FAIL | pass 1 (Logging why) | Encrypting and Logging landed with items i2-5-cd941dca (encryption) and i2-5-62e91e64 (monitoring, key point "Detective, not preventive"), both taught in 2.5 before 3.1 (C16 fine). T7 SHOULD now passes: the stressed fact (all staff can write) is touched by Logging ("who changed") and Encrypting (the share) as well as the key. T5 passes ("change" is in the ask, the key and the Logging decoy). But the Logging why says a log shows who changed the image "only after the change is in every server built from it": a log records the change when it is made, before any server is built; what it lacks is prevention. Stated as always true, it is false (brief pass 1, 2026-12-14). | Logging why: "A log records who changed the image, but it does not stop the change from reaching every new server." Nothing else changes. |
| i3-1-12406f1e.1 | PASS | | Edge landed: "still finds the port only once it is live; scanning the change keeps it out of every environment" matches the chapter (IaC step 3: "Scanning after deployment is the common wrong order: the flaw is already live"; worked example: the change is blocked before any data is exposed). No absolute the chapter contradicts. D (blocking manual changes) stays a taught neighbor (chapter: a manual hotfix breaks IaC). See rubric gap 1. | none |

## Sources read this session
- NIST SP 800-145 (`wA/nist/nistspecialpublication800-145.txt`): resource pooling "using a multi-tenant model"; PaaS:
  the consumer does "not manage or control the underlying cloud infrastructure including network, servers, operating
  systems, or storage, but has control over the deployed applications"; IaaS: control over "operating systems,
  storage, and deployed applications; and possibly limited control of select networking components (e.g., host
  firewalls)".
- NIST SP 800-125 (`wA/nist/nistspecialpublication800-125.txt`) 3.3: images "need to be carefully protected against
  unauthorized access, modification, and replacement".
- Course: cards named at the top; chapter d3.md lines 12, 15, 19, 36, 66, 84, 90, 94, 265.
- NIST SP 800-190 not needed for these five (no container question among them).

## Rubric gaps (not counted)
1. Convergence (the key is the option that combines parts of the others). 4b64ee9c.0 is failed under T5 because its
   decoys are pure permutations and the per-position majority is exactly the key; the rubric names echoed words and
   odd-one-out openings, not this. 12406f1e.1 shows a milder form (key = B's "Scanning" + C's "before"), common for
   right-action-wrong-time decoys; passed here. Optional polish if oversight wants it: C "Snapshotting each environment
   after deployments" (why unchanged).
2. A reverse pair (one decoy is the key reversed) in an ordering question: a known test-wise cue with no rubric line.
