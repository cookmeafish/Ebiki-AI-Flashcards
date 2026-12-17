# Bank 3.1 batch A (cloud and hosting): oversight read before the stamps

Reviewer: oversight; wrote none of these questions and did none of the earlier reviews. Read: all 70 questions in
`wA/src/bank/3-1.json`, their t2 notes (`wA/src/bank/t2/3-1.json`), the short reasons (`wA/short31.json`), both blind
solves, batch B (`wB/src/bank/3-1.json`), the shipped banks 1.x, 2.x, 3.3 and 3.4 (grep of keys, asks and options on
the batch's topics), the cards of the 12 batch A ids, and chapter 3.1 (`knowledge/d3.md`). Judged by
`bank-review-brief.md` (FIRST CHECK), `bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD) and
`bank-writer-brief-3-1.md`. Earlier logs: [round 1](bank-3-1-batchA-review.md), [round 2](bank-3-1-batchA-r2-review.md),
[round 3](bank-3-1-batchA-r3-review.md). No question was edited.

## Verdict summary
- **61 PASS, 9 FAIL.** MUST fails: **7 of 70 (10.0%)**, at the 10% target. The batch is not ready for the six stamps
  until the 9 fixes below are applied and the 9 changed questions are read once more.
- Added after a mid-review note: the worktree was rebased onto the shipped 2.5 bank, and the fresh blind solvers flagged
  d4d98b74.4. Both are judged below (T2 against 2.5: one fail, 75118be2.4; d4d98b74.4 changed from PASS to FAIL).
- The five post-solver rewrites: **5 of 5 FAIL** (d0a513de.2 SHOULD only; 12406f1e.1, c20a9533.6, 73745bd6.1 and
  d4d98b74.4 MUST).
- Round 3's unseen fixes: c20a9533.6 FAIL (new problem, see table); 73745bd6.1 FAIL (new odd one out); 73745bd6.3,
  d0a513de.4, c5b49b60.6, 59565207.5 and 75118be2.3 PASS (each fix landed as round 3 asked; c5b49b60.6 keeps round 3's
  SHOULD note as a rubric gap, no fix asked).
- Found in the whole-batch read: 4b64ee9c.0 (MUST, stem encodes the order), 19342eec.4 (MUST, T2 against 3.4),
  75118be2.4 (MUST, T2 against 2.5), c20a9533.4 (pass 1, a why contradicted by the batch's own kernel question).
- Short reasons: 12 of 12 true in substance; two need small edits (19342eec after the .4 fix, c20a9533 wording).

## Sources read this session
- NIST SP 800-190 (extracted text in `wA/nist`): container-specific OSs "are minimalistic OSs explicitly designed to only
  run containers. They typically do not come with package managers"; "Container-specific OSs have a much smaller attack
  surface than that of general-purpose OSs. For example, they do not contain libraries and package managers"; a
  privileged container "has access to all the devices on the host". Also: containers share the host kernel (3.5.2).
- NIST SP 800-125 (extracted text): 2.2 bare metal "the hypervisor runs directly on the underlying hardware, without a
  host OS"; 3.3 "Creating guest machine images and snapshots does not affect the vulnerabilities within them"; images
  and snapshots "contain sensitive data"; snapshots "contain the contents of RAM memory at the time"; images "need to be
  carefully protected against unauthorized access, modification, and replacement".
- NIST SP 800-145 (extracted text): private cloud "may be owned, managed, and operated by the organization, a third
  party, or some combination of them, and it may exist on or off premises"; public cloud "exists on the premises of the
  cloud provider"; resource pooling "using a multi-tenant model".
- Not re-read this session: provider shared responsibility pages, the Microsoft maintenance page, the AWS Lambda
  lifecycle page and the OWASP IaC cheat sheet. Rows that rest on them (c5b49b60.1, .2, .5, .6; 73745bd6.3;
  75118be2.3, .6; 12406f1e.4) carry round 3's quotes, which I did not re-verify; they are marked WEAK there, not FAIL.
- Primary sources I did not find for: centralized versus decentralized trade-offs and SaaS add-on vendor risk (card and
  chapter only, as in round 3).

## The five rewrites (passes 1, 3, 4 and T10)
- **i3-1-d4d98b74.4 FAIL T7 (MUST), T9.** First read: PASS (2x2 option grid, no odd shape). Changed after the fresh
  solvers' flag, which holds: the key text "beyond her team's view" drops the word "directly" that the chapter and the
  key's own why carry ("cannot inspect directly"), so it reads as "nothing can be checked", which is option C ("with
  nothing to verify"). Two options then mean nearly the same thing (T7 MUST), and C's why (the customer checks audit
  reports) contradicts the key as written, so a knowing reader can argue against the key (T9). p1 otherwise PASS
  (chapter 3.1; 800-145 multi-tenant pooling). T10: the fix rests on taught text (chapter cloud confusions: "a
  provider duty you cannot inspect directly"; third-party vendors step 1: "independent audit reports").
- **i3-1-d0a513de.2 FAIL T7 (SHOULD).** The new ask settles the old twoFit on rule 1 (first foothold versus the pivot),
  and rule 4 is now a fair runner. But rule 2 is a deny rule: no reader, knowing or not, takes a deny line as the rule
  that let the attacker in, so the choice is really among three. p1 PASS (port 22 is taught: chapter d0 and the 2.5
  hardening card). T10 PASS ("An attacker who finds a cloud workload with weaker rules than the on-premises network can
  pivot back through the trusted link").
- **i3-1-12406f1e.1 FAIL T7 (MUST).** The new decoy "Rebuilding every environment from the template nightly" is ruled
  out by the stem itself: the stem says every environment built from that template got the open port. With "after
  deployment" failing "prevents" on plain timing and a snapshot plainly not inspecting anything, a reader who knows no
  IaC lands on the key. p1 PASS, T10 PASS (chapter IaC step 3).
- **i3-1-c20a9533.6 FAIL T6 (MUST) and T10 (MUST).** The new stem sentence "The host must carry no package manager and
  no libraries the containers do not use" restates the key in other words (an OS carrying nothing the containers do not
  use is a container-specific OS), which is the NEGATION family's "restates the key" tell. It also makes the deciding fact
  between the key and the runner (a trimmed general-purpose install keeps its package manager: C why and edge) a fact the
  course never teaches: card and chapter say only "Prefer a minimal, container-specific host operating system, which has
  far less to attack than a general-purpose one"; "package manager" appears nowhere in the 3.1 card or chapter (it is
  true per 800-190, but sources never stand in for the course). The chapter line alone already decides key over runner
  under BEST, so the sentence is not needed.
- **i3-1-73745bd6.1 FAIL T5 (MUST), plus p1.** The rewrite gave the decoys conditions (the hedge line now passes), but
  all three decoys open "<More/Less/Equally> secure," and the key alone opens "More controllable,": an odd-one-out shape
  a lay reader picks without knowing why (rubric T5 MUST, fails even when the odd word is the decision). p1: D why "a
  cloud hands the physical layers to the provider" is false for a private cloud the organization runs itself (800-145),
  and the board member's "any cloud option" includes that.

## T2 against the shipped 2.5 bank (checked after the rebase)
Read `bank/2-5.json` and the 2.5 section of `decisions-for-3-1.md` against all 70 questions.
- FAIL: i3-1-75118be2.4 (least privilege for a service identity; i2-5-7397fe38.4, i2-5-05529a99.1). Fix in the table.
- Close, PASS: i3-1-12406f1e.2 vs i2-5-426252aa.1 (2.5 asks the approval path for a baseline change, change control;
  this asks where an IaC change must live after a redeploy overwrote a hand fix). i3-1-59565207.1 vs i2-5-a9fb6900.6
  (2.5: staff switching off local firewalls, so rules are set centrally with an allowance; this: 60 sites with no
  visibility or consistency). i3-1-19342eec.3 vs i2-5-14e52b8f.3 (2.5 names the mitigation for a VM per customer; this
  ranks VMs over containers and processes). i3-1-c20a9533.6 vs i2-5-af93322a.1 (2.5: a minimal hardened image over
  removal by hand; this: a container-specific host over a trimmed general-purpose one; with the fix above, the
  runner stays a minimal general-purpose install, which the 2.5 answer does not make the best choice here).
- No other batch A question shares a 2.5 deciding fact (segmentation, ACLs, patching, decommissioning, monitoring,
  default passwords and endpoint protection rows have no batch A counterpart).

## FAIL table
| id | type tier | exact fix |
|---|---|---|
| i3-1-d0a513de.2 | T7 (SHOULD) | Artifact line 2: `cloud-sg web-prod: allow 203.0.113.0/24 (office VPN) tcp 22`. Mark: `[]`. Rule 2 why: "Remote login on the production host is open only to the office VPN range, so hosts on the internet cannot reach it." t2 facts: replace "internet access to on-premises is denied" with "remote login on web-prod is limited to the office VPN"; t2 decoy note for Rule 2: "a learner who sees port 22 and stops reading the source range picks this". Stem, ask, other options, runner, edge and explain unchanged. |
| i3-1-12406f1e.1 | T7 (MUST) | Replace option D with "Blocking manual changes on the live environments" (item i3-1-12406f1e, ok false), why: "Blocking hand edits keeps the template the truth, but the open port came from the template itself, so it would still deploy." t2 decoy note: "a learner who confuses preventing drift with preventing a bad template picks this". Everything else unchanged. |
| i3-1-c20a9533.6 | T6 (MUST), T10 (MUST) | Stem: "An operations lead at a ride-hailing firm picks the host operating system for a new container cluster." (drop the second sentence). Option C why: "A trimmed general-purpose install is smaller, but it is still built to run any software, so it keeps more to attack than a host made only for containers." Edge: "Trimming a general-purpose system helps, but a container-specific host has far less to attack." detail: "picks the host operating system for a new container cluster". t2 facts: drop the two package manager and library facts. Ask, key, A, D, runner 2 and explain unchanged (D keeps "containers" in its text, so the key is not the only option naming them). |
| i3-1-73745bd6.1 | T5 (MUST); p1 | Option A text: "More controllable, and so more secure behind locked doors"; A why: "Control is real, but physical custody is one layer; unpatched systems and weak monitoring stay open whoever holds the hardware." t2 decoy note for A: "a learner who equates control and physical custody with security picks this". D why: "An audit shows a point in time, and the duties differ: on-premises keeps every layer, while a provider's cloud hands the physical layers to the provider." Key, B, stem, ask and explain unchanged. |
| i3-1-4b64ee9c.0 | T5 (MUST) | The stem's descriptions spell out the answer ("that the firm builds itself", "a managed platform the developers deploy their code onto", "the firm only signs in to"), so a reader who knows no security orders them by effort. Stem: "A chief technology officer at a freight broker compares three cloud service models for a new dispatch tool: infrastructure as a service, platform as a service and software as a service." Options: A "Platform, infrastructure, software" (why: "On a platform the provider patches the operating system, so it carries less patching work than infrastructure as a service."); B "Software, platform, infrastructure" (why: "This is the order reversed: software as a service leaves the firm the least to patch, not the most."); C key "Infrastructure, platform, software" (why: "The firm patches the operating system and apps in infrastructure as a service, only its code in platform as a service, and nothing below user settings in software as a service."); D "Infrastructure, software, platform" (why: "Software as a service leaves the firm less to patch than a platform, where it still maintains its own code."). Ask and explain unchanged; t2 facts: the three model names. |
| i3-1-19342eec.4 | T2 (MUST) | Same deciding fact as shipped i3-4-4a34f17a.4 (an old saved copy has missed the fixes released since it was made, so patch it before it goes into service); the t2 note names only i2-3-d7ef2ed9.3. Rewrite to the chapter's other image duty (access control; chapter: images "need patching, access control and inventory"; 800-125 3.3). Stem: "A systems engineer at a city water department finds that the golden virtual machine image every new server is built from sits on a file share that all 400 staff can write to." Ask: "Which change addresses the risk this setup creates?" word "". Options: key "Restricting who can change the image" (item i3-1-19342eec, why: "Anyone who can write to the image can plant code that every new server then carries, so changes to it are limited to the few who maintain it."); "Patching the image before each build" (i3-1-19342eec, why: "Patching keeps the image current, but anyone on the share could still alter it after the patch."); "Scanning each server after it is built" (i3-1-19342eec, why: "A scan after the build finds a planted change only once it is on every new server."); "Taking a weekly snapshot of the image" (i3-4-4a34f17a, why: "A snapshot keeps an older copy, but each build still uses whatever the share holds that day."). Explain: "Images carry what is in them into every machine built from them, so they need access control and inventory as well as patching." New t2 note: "closest: i3-4-0c39a8dc.5 (golden images tested on stocked models); differs: the deciding fact is who may change the image, not its contents or testing." Alternative if a rewrite is not wanted: drop .4 and change the 19342eec short reason (below). |
| i3-1-d4d98b74.4 | T7 (MUST), T9 | Key text: "Separation is the provider's job, checked in its audit reports"; key why: "Resource pooling puts tenants on shared hardware; isolating them is a provider duty the customer cannot inspect directly, so it relies on the provider's independent audit reports." C why: "The provider owns tenant isolation, but a customer does not take it on trust; it reviews the evidence the provider publishes." Explain: "Cloud resources are pooled across many tenants. Keeping tenants apart is the provider's job, which the customer cannot inspect directly, so it checks the provider's independent audit reports." Stem, ask, A, C text and D unchanged. |
| i3-1-75118be2.4 | T2 (MUST) | Same deciding fact as shipped i2-5-7397fe38.4 (a service identity gets only the rights its task needs, so the backup service gets read access only) and close to i2-5-05529a99.1 (the least right that still does the job): spotting the one permission the function's job does not need is that decision with a function in place of a service account. Drop i3-1-75118be2.4 (the card goes to 5) and change the 75118be2 short reason as shown below. Least privilege for functions stays taught in the chapter and as a decoy point elsewhere. |
| i3-1-c20a9533.4 | p1 | Line 3 why "as an unprivileged user it gains no control of the host" is an absolute the batch's own i3-1-c20a9533.2 contradicts (a kernel flaw lets any container reach the host; 800-190 3.5.2). Line 3 why: "With no memory limit it could starve its neighbors, but it runs unprivileged, so its settings give it no special path to the host." |

## PASS ids (61)
i3-1-4b64ee9c.1, i3-1-4b64ee9c.2, i3-1-d4d98b74.0, i3-1-d4d98b74.1, i3-1-d4d98b74.2, i3-1-d4d98b74.3,
i3-1-d4d98b74.5, i3-1-d4d98b74.6, i3-1-c5b49b60.0, i3-1-c5b49b60.1, i3-1-c5b49b60.2,
i3-1-c5b49b60.3, i3-1-c5b49b60.5, i3-1-c5b49b60.6, i3-1-d0a513de.0, i3-1-d0a513de.1, i3-1-d0a513de.3,
i3-1-d0a513de.4, i3-1-d0a513de.5, i3-1-bc669c02.0, i3-1-bc669c02.1, i3-1-bc669c02.2, i3-1-bc669c02.3,
i3-1-bc669c02.4, i3-1-12406f1e.0, i3-1-12406f1e.2, i3-1-12406f1e.3, i3-1-12406f1e.4, i3-1-12406f1e.5,
i3-1-75118be2.0, i3-1-75118be2.1, i3-1-75118be2.2, i3-1-75118be2.3, i3-1-75118be2.6,
i3-1-228f9bbd.0, i3-1-228f9bbd.2, i3-1-228f9bbd.3, i3-1-228f9bbd.4, i3-1-228f9bbd.5, i3-1-228f9bbd.6,
i3-1-73745bd6.0, i3-1-73745bd6.2, i3-1-73745bd6.3, i3-1-73745bd6.4, i3-1-59565207.0, i3-1-59565207.1,
i3-1-59565207.2, i3-1-59565207.3, i3-1-59565207.4, i3-1-59565207.5, i3-1-c20a9533.0, i3-1-c20a9533.1,
i3-1-c20a9533.2, i3-1-c20a9533.3, i3-1-c20a9533.5, i3-1-c20a9533.7, i3-1-19342eec.0, i3-1-19342eec.1,
i3-1-19342eec.2, i3-1-19342eec.3, i3-1-19342eec.5.

Notes on passes that were close (no fix required):
- i3-1-12406f1e.4 sits near the chapter's worked example (a risky template setting blocked at pull request time). It
  passes T1 because the chapter's case is an automated scanner flag and this asks which setting is risky; worth a
  ruling (rubric gap 3).
- i3-1-d0a513de.3, .4, i3-1-59565207.1, .5, i3-1-75118be2.1: the key is the plain answer to a problem the stem states
  (separate tools, a server in the building, 60 rule sets, one rich target, a public upload link). Each is the plain
  meaning of the concept tested, which the rubric does not fail.
- T2 inside 3.1: no batch B question repeats a batch A deciding fact. T8: no card has more than two questions on one
  deciding fact (c20a9533.0 and .1 are opposite requirements; 73745bd6.2 and .4 both rest on on-premises owning every
  layer, at the limit).

## Short reasons (`wA/short31.json`)
| card | verdict | fix |
|---|---|---|
| i3-1-4b64ee9c | True; every named id is on a card under the overview. | none |
| i3-1-d4d98b74 | True in substance (i2-3-01cada93.6 asks finding a misconfiguration rather than ranking it, but the decision is covered). | none |
| i3-1-c5b49b60 | True. | none |
| i3-1-d0a513de | True. | none |
| i3-1-bc669c02 | True. | none |
| i3-1-12406f1e | True. | none |
| i3-1-75118be2 | True for the bank as it stands; must change with the .4 drop. | "Meaning (.0), the short-lived run (.6), the event source (.1), input checks (.2) and invocation logs (.3) are asked; least privilege for a service identity is asked by i2-5-7397fe38.4 and i2-5-05529a99.1, an event-run choice repeats .0, and pay-per-use cost belongs to the cost card, so none is asked again." |
| i3-1-228f9bbd | True. | none |
| i3-1-73745bd6 | True. | none |
| i3-1-59565207 | True. | none |
| i3-1-c20a9533 | True in substance; i2-3-01cada93.7 asks secrets in a code repository, not in an image. | "secrets kept out of code and images are asked by i2-3-01cada93.7" |
| i3-1-19342eec | True for the bank as it stands; after the .4 fix the "(.4)" item changes. | With the rewrite: "a stale image (.4)" becomes "who may change a golden image (.4)", and add "patching an old saved copy before service is asked by i3-4-4a34f17a.4". If .4 is dropped instead: remove "a stale image (.4)" and add the same i3-4-4a34f17a.4 clause. |

## Rubric gaps (not counted)
1. Stem descriptions that encode the answer's ranking (4b64ee9c.0): the rubric covers a key echoing the stem but not a
   stem whose descriptive words ("builds itself", "only signs in") order the options. Judged here under T5 by the
   FIRST CHECK.
2. A requirement sentence whose wording is the key's defining trait (c20a9533.6): the "requirement is not a tell" rule
   and the NEGATION "restates the key" rule pull opposite ways; here it also rested on an untaught fact (T10).
3. Chapter worked examples that are automated (a scanner flag) versus a human reading the same artifact (12406f1e.4):
   whether that counts as the same situation for T1.
4. Carried from round 3: phrase echo built from exempt words; find-the-bad-line artifacts; plain-meaning definitions
   with single-owner decoys (c5b49b60.6); the chapter's serverless line "then disappears".
