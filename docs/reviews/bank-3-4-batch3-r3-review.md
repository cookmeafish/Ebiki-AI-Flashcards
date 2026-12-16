# Bank 3.4 batch 3, round 3: fresh review of the 17 rewritten questions

Reviewer: fresh, did not write the questions and did not do rounds 1 or 2. Scope: the 17 ids rewritten at commit
f433a18af in `dev/careers/sources/security-plus-sy0-701/bank/3-4.json`, judged by `dev/careers/briefs/bank-review-brief.md`
(FIRST CHECK, passes 1 and 3) and `dev/careers/briefs/bank-clarity-rubric.md`, including the 2026-12-16 lines (three T7
SHOULD, the T8 two-per-card SHOULD, T10 MUST). Each id was compared with every question on its card, the other 73 batch 3
questions (all 15 cards read whole), the 3.4 sibling cards cd363a96 and 1b23bdb2, and bank 2-4 for b37aeb7c.2. Teaching
lines come from the cards in `public/careers/security-plus-sy0-701.json` and chapter
`dev/careers/sources/security-plus-sy0-701/knowledge/d3-knowledge.r12.md`. Only this file was written.

Related: [round 2 review](bank-3-4-batch3-r2-review.md), [round 1 review](bank-3-4-batch3-review.md),
[batch 3 decisions](bank-3-4-batch3-decisions.md).

## Summary

- **MUST fails: 8 of 17 questions** (9 findings): 09c1e446.2 (T8), 09c1e446.5 (T2), 381665e2.1 (T8 and T7),
  379545dc.4 (T7), 627a7b0d.4 (T2), f4565630.5 (T2), 0c39a8dc.3 (T7), 0c39a8dc.5 (T5).
- **Over all 90 batch 3 questions: 8 of 90 (8.9%).** No new MUST found among the other 73 while reading the cards
  (SHOULD notes only: af0a7705.2 and 0dbb5d2d.2 keep chapter scenarios (T1); 51b563e0 has three questions on
  frequency against RPO (.1, .2, .3; T8 SHOULD); 61e60577.5, 09c1e446.4, 4a34f17a.3, f4565630.4, 0dbb5d2d.4 keep their
  round 2 SHOULD notes).
- **Fact pass: 0 FAIL.** WEAK (true, chapter is the only support read): 61e60577.3, 627a7b0d.5, adfa5a90.5,
  f4565630.1 (in part). Outside the 17, round 2's WEAK on 48d966c0.1 is still there: C's why still says "The change is
  applied right away"; apply round 2's wording.
- **T10:** every key and deciding fact among the 17 is taught by the card or the chapter (quotes in the rows). Round
  2's five "taught nowhere" items are all gone: those questions were rewritten.
- **Round 2 fails (13 MUST ids in this round):** fully gone on 7 (61e60577.3, 09c1e446.3, 51b563e0.4, 4a34f17a.1,
  627a7b0d.5, f4565630.1, adfa5a90.5). The old fault is gone but a NEW MUST appeared on 5 (09c1e446.2, 381665e2.1,
  627a7b0d.4, 0c39a8dc.3, 0c39a8dc.5). Still present in kind on 1 (379545dc.4: decoys dismissable without knowledge).
  The other four ids (09c1e446.5, 379545dc.5, f4565630.5, b37aeb7c.2) were rewritten; 09c1e446.5 and f4565630.5 picked
  up new T2 fails.
- Five of the fixes below are drops. Each leaves its card at 4 or 5 with a reason, which the rubric allows.

### The writer's specific checks
| pair | verdict |
|---|---|
| 379545dc.5 vs 0c39a8dc.2 | **PASS T2.** 0c39a8dc.2 decides that a completed job is not a working restore. 379545dc.5 decides that each copy must be test-restored, offsite tapes included; 0c39a8dc.2's deciding fact appears only as its decoy A, which the rubric allows. Taught: "test restores from both copies" (chapter, 3-2-1 section). |
| b37aeb7c.2 vs 2-4 i2-4-cf13f8ad.3 | **PASS T2.** cf13f8ad.3 decides that tested offline backups are the best ransomware recovery, against a reachable share. b37aeb7c.2 decides that being offsite does not make a reachable copy safe (offsite is not offline). The shared fact (reachable copies get hit) is background; the deciding confusion differs. |
| C28 on 379545dc.1 / .2 | **PASS T8.** .1 recalls the rule's three parts against non-backup decoys; .2 applies it and must spot the missing media type, with the rule's other parts as decoys. Different decision, different decoys. |
| C28 on af0a7705.0 / .1 | **PASS T8.** Two definitions, each using the other's key as a decoy (allowed); two is the card's definition limit. |

## Sources read this run
Text extracted this run with pdfjs from the scratchpad copies `nist/800-34r1.pdf`, `dl209/sp800-209.pdf`,
`dl53/sp800-53r5.pdf`. Page = PDF page.

- **SP 800-34 Rev. 1, 3.4.3 Alternate Sites** (p. 36): "Partially equipped sites, such as warm sites, fall in the middle
  of the spectrum."; "the fixed site should be in a geographic area that is unlikely to be negatively affected by the
  same hazard as the organization's primary site."
- **800-34, 5.1.2** (p. 59): "Equipment interoperability. To facilitate recovery, the backup device must be compatible
  with the platform operating system and applications and should be easy to install onto different models or types of
  systems."
- **800-34, 5.1.3** (p. 60): "The second power supply will protect against hardware failure, but not power failure.
  However, a UPS can protect the system if power is lost."; "Organizations should store software and software licenses
  in an alternate location. This includes original installation media, license terms and conditions, and license keys,
  if required. Image loads for client systems ... should also be backed up".
- **800-34, 5.1.5** (p. 61): warm sites have equipment "installed and available to operate the system at the site.
  However, the equipment is not loaded with the software or data required to operate the system."; "Warm sites may not
  have equipment to run all systems or all components of a system, but rather only enough to operate critical
  mission/business processes."; "Recovery to a warm site can take several hours to several days, depending on system
  complexity and the amount of data to be restored."
- **SP 800-209, 2.11.5** (p. 25): "Synchronous replication involves the real-time copying of data from site A ... to
  site B"; "Asynchronous replication involves time delay".
- **800-209, 4.7 Isolation** (p. 58): IS-SS-R1 "In public clouds, this implies separate accounts (or equivalent)."
  (p. 59): IS-SS-R5 "These incremental copies cannot be used during recovery without the baseline copy. For certain
  types of backup schemes, such as snapshots, only incremental copies are used (i.e., the baseline copy is the
  production data itself)."; IS-SS-R8 "Organizations should consider setting up an air gap around the cyber-attack
  recovery copies".
- **SP 800-53 Rev. 5, CP-9(1)** (p. 153): "Test backup information [Assignment: organization-defined frequency] to
  verify media reliability and information integrity."
- **800-53, IR-4** (p. 179): "Implement an incident handling capability ... that includes preparation, detection and
  analysis, containment, eradication, and recovery".
- Not found in the three and not looked for further: cluster shared storage, UPS designs, the whole-chain power test,
  replication as protection against site loss in those words. The chapter covers each.

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | fix (exact wording).

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-4-61e60577.3 | PASS | PASS. FIRST CHECK: a no-security reader cannot split the cluster from "load-balanced servers writing to one shared file"; D needs knowing that VMs share the host's fate. T1: the database-needs-a-cluster line is a generic "why it matters", not a concrete chapter scene, so it passes the ruling. T8: .2 (stateless, LB) and .3 (shared state, cluster) are opposite requirements; .5 uses the fact only as a decoy. Round 2 fail gone. | PASS, WEAK (chapter only). T10: chapter "a database needs clustering because two independent copies would disagree"; card "a database runs as a failover cluster sharing the same storage". | none |
| i3-4-09c1e446.2 | PASS | **FAIL T8 (MUST)**: a definition restaged as a scene. The scene only asks for the warm site's trait (data still to restore), with .0's sibling decoys (cold: servers brought in; hot: running, replicated). Also T8 SHOULD: "data not current, restored from backups" decides .0, .2 and half of .5. Round 2 T7 gone. | PASS (800-34 5.1.5 "not loaded with the software or data"). T10: card "staff restore last night's backups to bring it online". | Drop. Card left at 4 (.0, .1, .3, .4) with reason: "its data-to-restore decision is asked by .0 and 1b23bdb2.2, its resume time by cd363a96.2 and 1b23bdb2.1". |
| i3-4-09c1e446.3 | PASS | PASS; T7 (SHOULD): "which can wait until the main site is rebuilt" maps to "urgent" in the key alone, and B's daily-use trap has nothing in the stem to bite on. Round 2 T7 (B contradicted by "has servers") gone. | PASS (800-34 5.1.5 "only enough to operate critical mission/business processes"). T10: chapter table "Some or all hardware and connectivity"; chapter "Restore in priority order set by the business impact analysis". | Stem: "A retailer's business impact analysis ranks its order and payment systems as critical. Its warm site has servers for those two but none for its staff training portal, which staff open every day, or its archive search." Options unchanged. |
| i3-4-09c1e446.5 | PASS | **FAIL T2 (MUST, same objective)**: cd363a96.2 decides "back within minutes needs a hot site"; this decides "a minutes target is missed by a warm site, which takes hours". Same deciding fact, asked from the other side (the rubric's cause/fix rule); the explain even names the hot site. | PASS (800-34 5.1.5 "several hours to several days"). T10: card "Recovery takes hours to days." | Drop (see .2's card reason). No in-place fix found: a warm-site choice by RTO overlaps the cold and hot bands (warm "hours to days", cold "days to weeks"), so it would have two fits. |
| i3-4-381665e2.1 | PASS | **FAIL T8 (MUST)**: the key ("the area the main site's hazards could reach") is .2's deciding fact (the vault shares the hurricane area; .2's explain says the copy goes "outside the area the main site's hazards could affect"), in definition form. **Also FAIL T7 (MUST)**: the ask's "minimum" rules out B and C for any reader (a link delay and a border can only cap distance, and their own whys say so), and D is the test-wise "fixed figure", so elimination reaches the key. Round 2 T7 (only "it depends" option) replaced by these. | PASS (800-34 3.4.3 "unlikely to be negatively affected by the same hazard"). T10: chapter "Place the alternate site and at least one backup copy outside the area those hazards could affect." | Drop. Card left at 5 with reason: "the hazard-area decision is asked by .2; latency by .4, sovereignty by .3, zones and regions by .5". |
| i3-4-379545dc.4 | PASS | **FAIL T7 (MUST)**: the stem says the stall was getting "the booking application running"; error logs and usage reports cannot install anything (their whys say so in everyday words), and "older data versions" is beside a restore that already worked. A reader who knows no security picks installers. Round 2 fail remains in kind. Also near T2 with 0c39a8dc.5 (images and installers for a rebuild on new hardware: the chapter's one line "images and installers are kept"). | PASS (800-34 5.1.3 "store software and software licenses in an alternate location"). T10: card "Copies of data and systems"; chapter "images and installers are kept". | Drop. Card left at 5 with reason: "the systems-as-well-as-data decision is asked by 0c39a8dc.5; every data-side decoy makes the key the only option about software". |
| i3-4-379545dc.5 | PASS | PASS. T8: .3's labeling is only a decoy here. FIRST CHECK: A (job reports) is the knowing trap; a no-security reader cannot reject it. Round 2's retention gap gone. | PASS (800-53 CP-9(1) "Test backup information ... to verify media reliability"). T10: chapter 3-2-1 section "label and track media, and test restores from both copies". | none |
| i3-4-51b563e0.4 | PASS | PASS. Key and B share a verdict and differ on knowledge only; D cannot be rejected without knowing incrementals. Round 2 T7 gone. | PASS (800-209 4.7 IS-SS-R5 "cannot be used during recovery without the baseline copy"). T10: chapter table, incremental restore needs "The last full plus every incremental since, in order". | none |
| i3-4-4a34f17a.1 | PASS | PASS. T8 vs .0: .0 picks the point-in-time rollback copy among sibling techniques; .1 picks the storage form among storage forms. vs .3: .3 explains a failure from dependence, a different decision. Round 2 T8 gone. | PASS (800-209 4.7 IS-SS-R5 "such as snapshots, only incremental copies are used"). T10: chapter "usually captured as the differences between that moment and now rather than as a full copy". | none |
| i3-4-627a7b0d.4 | PASS | **FAIL T2 (MUST, same objective)** vs 0dbb5d2d.2: same deciding fact (only a generator covers a long loss of utility power; UPS lasts minutes, dual supplies and a second feed make no power without the grid) with the same three alternatives, asked as "assess dropping it" instead of "which source". Round 2 T7 (wiring order) gone with the rewrite. | PASS (800-34 5.1.3 "The second power supply will protect against hardware failure, but not power failure"). T10: chapter comparison row "Does nothing if all utility power is lost". | Drop (as round 2 also advised). Card left at 5 with reason: "the layer-by-failure decision is asked by 627a7b0d.2 and 0dbb5d2d.2". |
| i3-4-627a7b0d.5 | PASS | PASS. B (manual transfer) and D (switch self-test) now both touch the hand-off; A is 0dbb5d2d.4's key used as a decoy (allowed). Round 2 T7 gone. | PASS, WEAK (chapter only). T10: chapter "test the whole chain together"; generator "Test it under real load". | none |
| i3-4-f4565630.1 | PASS | PASS. No other 3.4 question keys "replication covers server or site loss, not deletion"; 4a34f17a.2 and 48d966c0.3 use it as a decoy only. Round 2 T7 gone. | PASS, WEAK in part (800-209 2.11.5 describes the modes, not this verdict). T10: chapter comparison row "Hardware or site failure, with near-zero RPO"; card "replicates corruption and deletions too". | none |
| i3-4-f4565630.5 | PASS | **FAIL T2 (MUST, same objective)** vs 381665e2.4: that question decides "synchronous at 3,000 km slows every write"; this decides "at 2,500 km with no slowdown allowed, choose asynchronous", the same deciding fact from the other side (its decoy C's why is 381665e2.4's key). The "accepts in-flight loss" half is .3's deciding fact. Also T8 (SHOULD): third question on the card turning on the synchronous/asynchronous trade-off (.2, .3, .5). | PASS (800-209 2.11.5). T10: chapter "Asynchronous: ... works over long distances ... but changes still in flight are lost". | Drop. Card left at 5 with reason: "the distance-against-mode decision is asked by 381665e2.4 and the in-flight loss by .3". |
| i3-4-adfa5a90.5 | PASS | PASS. The duplicate standby decoy is gone; D (runtime) is a real neighbor a knowing reader dismisses. "Online" as the always-on design is the term's plain meaning (not a tell). Round 2 T7 gone. | PASS, WEAK (chapter only). T10: chapter "Online (double conversion): the load always runs through the rectifier and inverter, so when power fails nothing has to switch". | none |
| i3-4-0c39a8dc.3 | PASS | **FAIL T7 (MUST)**: B "First restore, then close the way in" and C "First restore onto new hardware, then close the way in" stand or fall together: if restoring first were right, both would be right, so a test-wise reader drops both and chooses between the key and D. Round 2 odd-one-out gone. | PASS (800-53 IR-4 "containment, eradication, and recovery"). T10: chapter "Confirm the cause is contained, so restored systems are not reinfected." | Replace C with "First restore the most critical systems, then the rest" (item i3-4-0c39a8dc; why: "Priority order is right for the restores, but with the way in still open each restored system can be hit again."). |
| i3-4-0c39a8dc.5 | PASS | **FAIL T5 (MUST)**: the key "Golden images built to start on the new models" restates the stem's fault ("would not start on the new machines"); "start" (5 letters) is in the key alone among the options. Round 2 T7 gone; C now touches hardware too. | PASS (800-34 5.1.2 "easy to install onto different models or types of systems"; 5.1.3 "Image loads"). T10: chapter "golden images (preconfigured operating system and application templates)"; "Restoring onto different hardware can fail, which is why images and installers are kept and spare or compatible hardware is planned." | Key text: "Golden images tested on the models a supplier stocks"; why: "Images checked against the hardware that can be bought after a disaster run on it, so the servers can be rebuilt." |
| i3-4-b37aeb7c.2 | PASS | PASS; T7 (SHOULD): the stem's account detail ("the administrator account that also runs its servers") is touched only by the key. T2 vs 2-4: see table. T1: the chapter's offsite-is-not-offline confusion on a new scene passes the ruling. | PASS (800-209 4.7 IS-SS-R1 "In public clouds, this implies separate accounts"). T10: chapter "Offsite is not the same as offline: a cloud copy that production credentials can delete is offsite but reachable by ransomware." | Replace D with "Wrong: the account needs a new password each month" (item null; why: "A changed password still lets ransomware use the account while it holds it, so the copies stay reachable."). |

## Rubric gaps (not counted)
1. **Definition restaged as an identify scene with the same decoys.** 48d966c0.0/.2, 4a34f17a.0/.2 and f4565630.0 use
   the same sibling decoys (snapshot, replication, journaling, offsite backup) in a definition and in a scene that names
   the technique from its effect. I passed them: the scene applies the term (crash, risky update) rather than restating
   its traits. 09c1e446.2 failed because its scene only asks for the trait. Oversight may want one ruling on where
   "applies" ends.
2. **One card short by drops.** Five drops this round leave 09c1e446 at 4 and four cards at 5. The rubric's short-card
   reason is written for decisions asked by another objective's bank; these reasons cite sibling cards of the same
   objective.
