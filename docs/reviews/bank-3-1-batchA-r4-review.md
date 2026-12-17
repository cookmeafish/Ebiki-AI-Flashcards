# Bank 3.1 batch A: round 4 read of the 9 oversight fixes

Reviewer: independent; wrote none of these questions and none of the earlier reviews. Read: the 8 changed questions in
`wA/src/bank/3-1.json` whole (stem, ask, artifact, every option and why, runner, edge, explain), their t2 notes
(`wA/src/bank/t2/3-1.json`), the short reasons (`wA/short31.json`), the fix table in
[the oversight read](bank-3-1-batchA-oversight.md), the cards (`public/careers/security-plus-sy0-701.json`: i3-1-4b64ee9c,
d4d98b74, 12406f1e, c20a9533, 19342eec, i3-4-4a34f17a, the 2.5 access control, encryption and monitoring cards) and
chapter 3.1 (`knowledge/d3.md`: service models, responsibility matrix, hybrid, third-party vendors, IaC, on-premises,
containerization, virtualization). Judged by `bank-review-brief.md` (FIRST CHECK, passes 1 and 3) and
`bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD). T2 grep over `bank/*.json` (all objectives, 2.5 included) for
audit reports, golden images, "who can change", least privilege and the topics below. The preview build log
(`wA/build.log`) shows no error for any of these ids (only C10 warnings, judged below). No question was edited.

## Summary
- **3 PASS, 5 FAIL.** MUST fails: 2 (d4d98b74.4 T9, 4b64ee9c.0 T5). SHOULD fails: 2 (d0a513de.2 T7, 19342eec.4 T7).
  Pass 1 only: 1 (12406f1e.1 edge).
- Fix landed as asked: 12406f1e.1, c20a9533.6, 73745bd6.1, 4b64ee9c.0, 19342eec.4, c20a9533.4; d4d98b74.4 landed with
  "seen in" for the asked "checked in" (acceptable). Not fully landed: d0a513de.2 (the artifact `mark` stayed `[0, 2, 3]`,
  the fix asked `[]`). 75118be2.4 is dropped (card ids .0, .1, .2, .3, .6 remain).
- New problems found: 4b64ee9c.0 (the stem now lists the three models in the key's order), d4d98b74.4 (a knowing reader
  can read "reach" as network reach, which the customer's own rules control), 19342eec.4 (the stressed stem fact is
  touched by the key alone).

## Per question
| id | verdict | type and tier | problem | exact fix |
|---|---|---|---|---|
| i3-1-d4d98b74.4 | FAIL | T9 (MUST) | The fixes landed (key text, key why, C why, explain). But the stem's "prove that no other customer can reach its servers" lets a knowing reader defend option A: in IaaS the customer's own network rules (security groups, host firewalls; chapter IaaS line and matrix row "Network controls, IaaS: Customer") decide whether other customers can reach its servers over the network. The hardware context points at hypervisor isolation, but "reach" does not say so. | Stem sentence 2: "She asks her team to prove that those other workloads cannot break through the shared hardware into its servers." Nothing else changes. t2 facts line 2: "she asks her team to prove the shared hardware keeps other workloads out". |
| i3-1-d0a513de.2 | FAIL | T7 (SHOULD) | Line 2, its why and the t2 note landed, but `mark` is still `[0, 2, 3]`: the highlight leaves out only the new Rule 2, so a reader who knows nothing drops it as unmarked, and the choice is again among three (the problem the fix was for). | Artifact `mark`: `[]`. Nothing else changes. |
| i3-1-12406f1e.1 | FAIL | pass 1 | The new D landed and passes T7: blocking manual changes is a taught IaC control (chapter IaC common confusions: a manual hotfix breaks IaC), and to a lay reader "manual" can read as the engineer's own merge, so it is not ruled out by the stem. Giveaway check passes ("change" is in the ask and in D too). The edge's "only scanning the change keeps it out" is an absolute the chapter contradicts: IaC templates are also reviewed ("known, reviewed configuration"), and a review of the change would catch the port too. | Edge: "Scanning after deployment still finds the port only once it is live; scanning the change keeps it out of every environment." |
| i3-1-c20a9533.6 | PASS | | Stem sentence dropped, C why, edge, detail and t2 facts landed. The deciding fact rests on the chapter line "a minimal, container-specific host operating system, which has far less to attack than a general-purpose one" (T10 PASS); 800-190 3.5.2 agrees. "containers" is in D too, so the key is not the only option naming them. A why's "libraries and tools" is a decoy's why, not the deciding fact. | none |
| i3-1-73745bd6.1 | PASS | | A text and why, D why and the t2 note landed. Two options now open "More controllable" and two open with other wording, so no odd one out (T5). Every option carries a condition or reason (B "unless", D "as long as", A "and so"), so the hedge line passes. D why now limits the physical handover to "a provider's cloud", true per 800-145 (a private cloud may be on premises). | none |
| i3-1-4b64ee9c.0 | FAIL | T5 (MUST); pass 1 | The rewritten stem lists the models "infrastructure as a service, platform as a service and software as a service", and the key is that same order ("Infrastructure, platform, software"); B is that order reversed. A reader who knows no cloud picks the stem's own order, or at worst guesses between two. Pass 1: the key why's "nothing below user settings in software as a service" is unclear (the customer still keeps data, access and shares client devices, chapter matrix). | Stem: "A chief technology officer at a freight broker compares three cloud service models for a new dispatch tool: software as a service, infrastructure as a service and platform as a service." (an order no option uses). Key why: "The firm patches the operating system and apps in infrastructure as a service, only its own code on a platform, and no part of the software in software as a service." Options, ask, explain and t2 unchanged. |
| i3-1-19342eec.4 | FAIL | T7 (SHOULD); t2 note | The rewrite landed as written, is accurate (chapter virtualization risk 4: images "need patching, access control and inventory"; 800-125 3.3: images "need to be carefully protected against unauthorized access, modification, and replacement") and taught (T10 PASS). But the stem stresses one fact, "a file share that all 400 staff can write to", and only the key touches it ("Restricting who can change the image"); patching, a scan after the build and a snapshot do not, so a lay reader maps "anyone can write" to "restrict who can change" (rubric T7 SHOULD, 2026-12-16: a stem fact only the key touches points at the key). The t2 note names i3-4-0c39a8dc.5, but the closest shipped row is i3-3-d363f9b9.3 (key "Limit who can change the files"); the deciding facts differ (that one: a public label still needs integrity), so T2 passes, but the note must name it. | Replace "Scanning each server after it is built" with "Encrypting the share that holds the image" (item i2-5-cd941dca, ok false), why: "Encryption keeps the files from outsiders, but every staff account that opens the share still reads and changes them." Replace "Taking a weekly snapshot of the image" with "Logging every change made to the image" (item i2-5-62e91e64, ok false), why: "A log shows who changed the image, but only after the change is in every server built from it." Keep key and "Patching the image before each build". t2 decoy notes: encrypting: "a learner who treats encryption as control over who may write picks this"; logging: "a learner who mixes up recording a change with preventing it picks this". t2 note: "closest: i3-3-d363f9b9.3 (public files still limited in who may change them); differs: that asks which control a public label calls for, this asks what fixes a golden image any staff member can alter, which every new server copies." |
| i3-1-c20a9533.4 | PASS | | Line 3 why landed: "its settings give it no special path to the host" no longer contradicts c20a9533.2 (a kernel flaw reaches the host from any container). Key why matches 800-190 3.4.3 (privileged mode "has access to all the devices on the host"). | none |

## Short reasons
| card | verdict | note |
|---|---|---|
| i3-1-75118be2 | TRUE | .4 is gone (bank holds .0, .1, .2, .3, .6). Each named question exists and asks what the reason says: .0 meaning, .6 short-lived environment, .1 who can trigger via the event source, .2 validating input, .3 the provider's monitoring record. i2-5-7397fe38.4 asks read-only rights for a backup service (least privilege for a service identity); i2-5-05529a99.1 asks the least right for a clerk (least privilege, a person rather than a service, true in substance). The cost card exists (i3-1-8d1baaea). |
| i3-1-c20a9533 | TRUE IN SUBSTANCE | .0 to .7 topics match the list. The chapter's worked scenario does group containers by sensitivity (separate hosts for a public web front end and a payroll engine). i2-3-01cada93.7 asks keys kept out of a code repository, not out of images; optional wording: "secrets kept out of code are asked by i2-3-01cada93.7". |
| i3-1-19342eec | TRUE | .0 Type 1, .1 Type 2, .2 a snapshot from after a breach, .3 VMs versus containers, .4 who may change a golden image, .5 what a snapshot holds: all match. Every named id exists with the topic named (i2-3-751d05b0.0 and .3 escape, i2-3-f980ec9a.0 and .1 resource reuse, i2-3-d7ef2ed9.3 sprawl and hypervisor patching, i3-4-4a34f17a.4 patching a five-week-old snapshot before service). Still true after the .4 fix above. |

## Sources read this session
- NIST SP 800-190 (`wA/nist/NIST.SP.800-190.txt`): 3.5.2 "Container-specific OSs have a much smaller attack surface than
  that of general-purpose OSs. For example, they do not contain libraries and package managers"; 3.4.3 a privileged
  container "has access to all the devices on the host, thus allowing it to essentially act as part of the host OS".
- NIST SP 800-125 (`wA/nist/nistspecialpublication800-125.txt`) 3.3: images "need to be carefully protected against
  unauthorized access, modification, and replacement"; snapshots can hold "the contents of RAM memory".
- NIST SP 800-145 (`wA/nist/nistspecialpublication800-145.txt`): resource pooling "using a multi-tenant model"; private
  cloud "may exist on or off premises"; public cloud "exists on the premises of the cloud provider".
- Course: the cards and chapter 3.1 sections named at the top.

## Rubric gaps (not counted)
1. A stem that lists the options' items in the key's order (4b64ee9c.0): judged as T5 here; the rubric names echoed
   words, not an echoed order.
2. An artifact `mark` that leaves out one decoy's line (d0a513de.2): the brief names a mark on the answer's line only;
   judged as T7 (SHOULD) because it makes one decoy dead weight.
3. A key that paraphrases another card's front ("Restricting who can change the image" is the access control idea,
   i2-5-b8a28279) while carrying the tested card's id: T4's ruling covers wrong options, not the key.
