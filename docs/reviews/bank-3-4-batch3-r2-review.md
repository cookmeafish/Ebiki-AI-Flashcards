# Bank 3.4 batch 3, round 2: fresh review of the 47 rewritten questions

Reviewer: fresh, did not write the questions and did not do round 1. Scope: the 47 ids rewritten at commit 9ae79f108
in `dev/careers/sources/security-plus-sy0-701/bank/3-4.json`, judged by `dev/careers/briefs/bank-review-brief.md`
(FIRST CHECK, passes 1 and 3) and `dev/careers/briefs/bank-clarity-rubric.md` (with the three T7 SHOULD lines of
2026-12-16). Each id was compared with every question on its card, the 43 untouched batch 3 questions and the other
3.4 cards (8f93d34f, 33c884d9, cd363a96, 1b23bdb2, 4d012c0f, a631748a and the rest), and with banks 1-1 to 3-3 by
keyword. Only this file was written.

Related: [round 1 review](bank-3-4-batch3-review.md), [batch 3 decisions](bank-3-4-batch3-decisions.md).

## Summary

- **MUST fails: 13 of 47 (27.7%).** Over the 10% bar. Counted over the whole batch (the 43 untouched questions as
  judged in round 1), that is 13 of 90 (14.4%). Types: T7 11 (627a7b0d.4 among them, drop advised), T5 1, T8 1.
  - 61e60577.3 (T7), 09c1e446.2 (T7), 09c1e446.3 (T7), 381665e2.1 (T7), 379545dc.4 (T7), 51b563e0.4 (T7),
    4a34f17a.1 (T8), 627a7b0d.4 (T7), 627a7b0d.5 (T7), f4565630.1 (T7), adfa5a90.5 (T7), 0c39a8dc.3 (T5),
    0c39a8dc.5 (T7).
- SHOULD-only fails (fix before stamping, not counted): 61e60577.5, 09c1e446.4, 4a34f17a.3, f4565630.4, 0dbb5d2d.4,
  and T1 on 61e60577.3.
- **Fact pass: 0 FAIL.** One pass 1 WEAK: 48d966c0.1 (a why line says the change "is applied right away"; in
  write-ahead databases the data pages are often written later). **WEAK (true, but no NIST text read this run states
  it; the chapter is the support, and it does support it):** 61e60577.3, .5; 381665e2.4, .5; 95d90355.4, .5;
  f4565630.4; 48d966c0.1, .4; 627a7b0d.4, .5; 0dbb5d2d.3, .4; adfa5a90.4, .5.
- **Taught nowhere in the course:** 09c1e446.2 (media readers), 09c1e446.5 (cost offset by noncritical use),
  379545dc.5 (retention), f4565630.1 (replica gets the primary's protection), f4565630.5 (obsolete replicas). All
  are true (NIST quotes below), but neither the card nor chapter d3-knowledge.r12 says them. See Rubric gaps.
- **Earlier fails:** gone on 34 of the 47. Still present, or replaced by a new MUST: 61e60577.3 (D still ruled out
  by the stem), 09c1e446.2 and .3 (new T7), 381665e2.1 (new T7), 379545dc.4 (the old D fix is in, but the key is
  still the only option about the program), 51b563e0.4 (new T7), 4a34f17a.1 (old T8 gone, new T8 with .0),
  627a7b0d.4 (T9 gone, new T7), 627a7b0d.5 (still points at the key), f4565630.1 (new T7), adfa5a90.5 (stem
  negation gone, new duplicate decoy), 0c39a8dc.3 (A fixed, new odd-one-out), 0c39a8dc.5 (still only the key
  touches the hardware). The round 1 fact FAIL (b37aeb7c.4, fire safe) is gone: the ask is now "only offsite copy",
  and line 2's why says a fire safe protects the tape but is still onsite.

### The writers' specific checks
| pair | verdict |
|---|---|
| 09c1e446.1 vs cd363a96.1 | **PASS T2.** cd363a96.1 decides that a hot site costs the most; 09c1e446.1 decides the warm site's middle place on two axes (cost against hot, speed against cold). Knowing cd363a96.1 rules out one of four options only. |
| 381665e2.2 vs b37aeb7c.3 | **PASS T2.** b37aeb7c.3: a copy in the same building burns with it (onsite vs offsite). 381665e2.2: a copy already offsite still shares the main site's regional hazard (dispersion). Different deciding facts. |
| C28 on 379545dc.1 / .2 | **PASS T8.** .1 recalls the rule's three parts against non-backup decoys; .2 applies it to a scene and must count copies and spot the offsite box. Different decision, different decoys. |
| C28 on af0a7705.0 / .1 | **PASS T8, by the rubric's "a decoy may be another question's deciding point" rule.** Each is a definition whose decoy is the other's key. Two definitions is the card's limit; no third may be added. |

## Sources read this run
Text extracted this run with pdfjs from `nist/800-34r1.pdf`, `dl209/sp800-209.pdf`, `dl53/sp800-53r5.pdf` (session
scratchpad). Page numbers are the PDF page, with the printed page in brackets.

- **800-34 Rev. 1, 3.2.3** (p. 33 [19]): "Recovery priorities can be effectively established taking into
  consideration mission/business process criticality, outage impacts, tolerable downtime, and system resources."
- **800-34, 3.3** (pp. 33-34 [19-20]): "Heat-resistant and waterproof containers for backup media"; "Offsite storage
  of backup media".
- **800-34, 3.4.2** (p. 35 [21]): "Geographic area: distance from the organization and the probability of the
  storage site being affected by the same disaster as the organization's primary site".
- **800-34, 3.4.3** (p. 36 [22]): "Partially equipped sites, such as warm sites, fall in the middle of the
  spectrum."; "the fixed site should be in a geographic area that is unlikely to be negatively affected by the same
  hazard as the organization's primary site."
- **800-34, 5.1.2** (pp. 58-59 [44-45]): "These keys should be stored separate from, but accessible to, the primary
  encrypted backup data."; "Encryption is most effective when applied to both the primary data storage device and on
  backup media going to an offsite location."; incremental "captures files that were created or changed since the
  last backup, regardless of backup type"; differential restore needs "only the full backup media and the last
  differential media"; "differential backups take longer to complete than incremental backups because the amount of
  data since the last full backup increases each day until the next full backup is executed"; "How long will the
  backup media be retained?"; "What is the media-labeling scheme?"; "Equipment interoperability ... should be easy to
  install onto different models or types of systems."
- **800-34, 5.1.3** (p. 60 [46]): "The two power supplies should be used simultaneously so that if the main power
  supply becomes overheated or unusable, the second unit will become the main power source, resulting in no system
  disruption."; "The second power supply will protect against hardware failure, but not power failure."; "A UPS usually
  provides 30 to 60 minutes of temporary backup power to permit a graceful shutdown. A UPS can also protect against
  power fluctuations by filtering incoming power"; "The generator can be wired directly into the site's power system
  and configured to start automatically when a power interruption is detected."; "Fuel availability should be
  considered"; "Organizations should store software and software licenses in an alternate location. This includes
  original installation media, license terms and conditions, and license keys"; "Image loads ... should also be
  backed up".
- **800-34, 5.1.5** (pp. 60-61 [46-47]): "Each backup tape, cartridge, or disk should be uniquely labeled to ensure
  that the required data can be identified quickly in an emergency."; "Warm sites should have backup media readers
  that are compatible with the system's backup strategy. Warm sites may not have equipment to run all systems or all
  components of a system, but rather only enough to operate critical mission/business processes."; the test site
  example "would require reverting to the current production level of the software, loading the data from backup
  media"; "A warm site is more expensive than a cold site ... Some costs may be offset by using equipment for
  noncritical functions or for testing."
- **800-34, 5.2.1** (p. 64): "System recovery may be expedited if hardware, software, and peripherals are
  standardized throughout the client/server system."
- **800-209, 2.11.5** (p. 25): "Synchronous replication involves the real-time copying of data ... Asynchronous
  replication involves time delay".
- **800-209, 4.2.2** (p. 42 [32]): DP-SS-R5 "the same level of data protection (e.g., encryption of data at rest,
  access restrictions) that is used in the primary storage should be carried over to the secondary storage."; DP-SS-R9
  "Obsolete replicas should be removed to reduce the attack surface."
- **800-209, 4.2.3** (pp. 42-43): DP-SS-R10(a) "if ... no more than five minutes of committed data could be lost in
  recovery, then the snapshot interval should be five minutes or less."; DP-SS-R11 "Obsolete snapshots and clones
  should be removed".
- **800-209, 4.7** (p. 59), IS-SS-R5: "incremental copies cannot be used during recovery without the baseline copy.
  For certain types of backup schemes, such as snapshots, only incremental copies are used (i.e., the baseline copy is
  the production data itself)."
- **800-53 Rev. 5, CP-9(2)** (p. 153): "Use a sample of backup information in the restoration of selected system
  functions as part of contingency plan testing."
- **800-53, IR-4** (p. 179): incident handling "includes preparation, detection and analysis, containment,
  eradication, and recovery".
- **800-53, PE-11** (p. 214): "Provide an uninterruptible power supply to facilitate ... an orderly shutdown of the
  system; transition of the system to long-term alternate power".
- Not found in any of the three: cluster quorum and active/active, sync latency against distance, cloud zones and
  regions, generator load testing, the full-chain test, UPS designs and battery ageing, write-ahead order,
  metadata-only journaling, replication lag monitoring, FTP sending plain text, encryption not stopping deletion,
  fuel delivery contracts. The chapter covers each of these.

## Rows
Columns: id | p1 | p3 (type, tier) | p4 | fix (exact wording). "Earlier" names what round 1 failed and whether it is gone.

| id | p1 | p3 | p4 | fix |
|---|---|---|---|---|
| i3-4-61e60577.3 | PASS | **FAIL T7 (MUST)**: a reader who knows no security drops C ("one larger server" against "if its server fails") and D ("started by hand" against "must keep running"), and A says "each with its own copy" against "exactly one current version". Also T1 (SHOULD): the chapter's "Why it matters" (a database needs clustering because two independent copies would disagree), kept with its decision. Earlier: A=C gone; D still ruled out | WEAK (chapter only) | Stem: "A logistics firm's order database is updated by many clerks at once, and it must carry on by itself if a server fails." Keep key and A. Replace C with "Two servers behind a load balancer, writing to one shared file" (item i3-4-61e60577; why: "Independent servers writing to one file without coordinating overwrite each other's changes; that coordination is what a cluster adds."). Replace D with "Asynchronous replication to a second server" (item i3-4-f4565630; why: "The second server lags behind, so a takeover can start from an older version of an order."). |
| i3-4-61e60577.5 | PASS | PASS; T7 (SHOULD): D "Moving the standby to another site" does not answer a cost concern. Earlier T7 gone | WEAK (chapter only) | Replace D with "Shrinking the standby to a cheaper, smaller server" (item i3-4-61e60577; why: "A smaller node may not carry the full load after a takeover, so the cluster no longer covers a failure safely."). |
| i3-4-09c1e446.1 | PASS | PASS (T2 vs cd363a96.1: see table). Earlier T8 gone | PASS (800-34 3.4.3, 5.1.5) | none |
| i3-4-09c1e446.2 | PASS | **FAIL T7 (MUST)**: the stem's plan ("rebuild there from its own nightly copies") is touched only by the key; the three decoys are not about restoring copies, so the plan alone points at media readers. Earlier T8 gone | PASS (800-34 5.1.5); not in card or chapter | Stem: "A shipping firm is choosing a provider for a warm site and drafts the list of what the provider must have in place." Ask: "Which item belongs on that list?" Options unchanged. |
| i3-4-09c1e446.3 | PASS | **FAIL T7 (MUST)**: B "a warm site holds no systems until needed" is contradicted by the stem ("has servers"), so it is dead for any reader. Earlier T7/T2 gone | PASS (800-34 5.1.5) | Replace B with "Acceptable: a warm site needs only the systems staff use daily" (item i3-4-09c1e446; why: "Daily use is not the test; the business impact analysis decides which processes are critical, and those are what the site must run."). |
| i3-4-09c1e446.4 | PASS | PASS; T7 (SHOULD): the stem stresses software versions and only the key touches them. Earlier T5 gone | PASS (800-34 5.1.5 test-site example; 5.2.1) | Replace C with "Reinstall the site's software from its original media at each drill" (item i3-4-379545dc; why: "The original media hold the versions the site already has, not the ones production runs now."). |
| i3-4-09c1e446.5 | PASS | PASS. Earlier T2 gone | PASS (800-34 5.1.5); not in card or chapter | none (see Rubric gaps) |
| i3-4-381665e2.1 | PASS | **FAIL T7 (MUST)**: the key is the only "it depends" option among three fixed rules (a set figure, a border, the budget's maximum); a test-wise reader picks it unread. Earlier T2 gone | PASS (800-34 3.4.3 "unlikely to be negatively affected by the same hazard") | Ask: "What decides how far apart dispersed sites need to be?" Options: key "How far the main site's hazards can reach" (item i3-4-381665e2; why: "The alternate site and backups go where the hazards that could strike the main site are unlikely to reach."); "How much data the main site stores" (item i3-4-381665e2; why: "Data volume sizes the link and storage, not the distance a disaster reaches."); "How many users the main site serves" (item null; why: "User numbers size the site, not how far it must be from danger."); "How old the main site's equipment is" (item null; why: "Equipment age affects failures inside the site, not a regional event."). |
| i3-4-381665e2.2 | PASS | PASS (T2 vs b37aeb7c.3: see table). Earlier T2/T1 gone | PASS (800-34 3.4.2) | Optional: change "3 km" to "5 km" so the number does not echo the chapter's scenario. |
| i3-4-381665e2.4 | PASS | PASS | WEAK (latency not in sources read; 800-209 2.11.5 defines the modes) | none |
| i3-4-381665e2.5 | PASS | PASS | WEAK (chapter only) | none |
| i3-4-379545dc.3 | PASS | PASS. Earlier T2/T1 gone | PASS (800-34 5.1.5 "uniquely labeled"; 5.1.2) | none |
| i3-4-379545dc.4 | PASS | **FAIL T7 (MUST)**: the stem's problem is getting "the booking application running", and the key is the only option about the program; data, logs and an offsite data copy are plainly beside it. Earlier T9 gone, T5 gone, giveaway remains | PASS (800-34 5.1.3) | Options, all about the application: key "The application's installers and licenses" (keep why); "The application's error logs" (item null; why: "Logs show what happened; they cannot reinstall the program."); "The application's older data versions" (item i3-4-379545dc; why: "The data was already restored; what was missing was the software to run it."); "The application's usage reports" (item null; why: "Reports describe how it was used; they install nothing."). |
| i3-4-379545dc.5 | PASS | PASS. Earlier T7 gone | PASS for the policy item (800-34 5.1.2 "How long will the backup media be retained?"); the reasoning is not in card or chapter | none (see Rubric gaps) |
| i3-4-b37aeb7c.3 | PASS | PASS. T8 vs .2 considered: opposite needs (.2 has only offsite and slow restores, .3 only onsite and a fire risk), the rubric's token example passes that. Earlier T7 gone | PASS (800-34 3.4.2) | none |
| i3-4-b37aeb7c.5 | PASS | PASS. Earlier T7 gone | PASS (800-34 3.3, 3.4.2) | none |
| i3-4-51b563e0.2 | PASS | PASS. Earlier T7 gone | PASS (800-209 DP-SS-R10(a)) | none |
| i3-4-51b563e0.3 | PASS | PASS (different confusion from .2: data volume, not which target). Earlier T8 gone | PASS (DP-SS-R10(a)); window: chapter | none |
| i3-4-51b563e0.4 | PASS | **FAIL T7 (MUST)**: B "It meets the limit: it is judged by each full backup" contradicts itself with weekly fulls, so any reader drops it. Earlier T7/T2 gone | PASS (800-34 5.1.2; 800-209 IS-SS-R5) | Replace B with "It meets the limit: incrementals restore without the full" (item i3-4-af0a7705; why: "The verdict is right but the reason is wrong: each incremental is applied on top of Sunday's full."). |
| i3-4-95d90355.2 | PASS | PASS (a chapter confusion applied to a new scene; T2 vs 1-4 415b3a42.3 differs: transit, not backup copies). Earlier T2 gone | PASS (800-34 5.1.2, partial); decrypted read: chapter | none |
| i3-4-95d90355.3 | PASS | PASS. Earlier T7 gone | PASS (800-34 5.1.2 "stored separate from, but accessible to") | none |
| i3-4-95d90355.4 | PASS | PASS. Earlier T5 gone | WEAK (chapter only) | none |
| i3-4-95d90355.5 | PASS | PASS. Earlier T5 gone | WEAK (FTP plain text not in sources read; chapter step 1 covers encrypting in transit) | none |
| i3-4-4a34f17a.1 | PASS | **FAIL T8 (MUST)**: the same sibling decoys as .0 (journaling log, replication live copy, full separate copy), and the key restates .0's explain ("usually stores only changes since it was taken"). Earlier T8 with .3 gone | PASS (800-209 IS-SS-R5) | Decoys that are storage forms, not sibling terms: "It keeps a full copy of every block at that moment" (item i3-4-4a34f17a; why: "A full copy of every block is a clone or a backup; a snapshot usually keeps only what changed."); "It keeps each changed file as a separate dated file" (item null; why: "Dated file copies are file versioning; a snapshot works on the whole volume."); "It keeps a compressed archive on separate media" (item i3-4-379545dc; why: "A separate archive is a backup; a snapshot usually stays on the original's storage."). |
| i3-4-4a34f17a.3 | PASS | PASS; T7 (SHOULD): the failed array is touched only by the key. Earlier T7 gone | PASS (800-209 IS-SS-R5) | Replace C with "The snapshots needed the array's controller repaired first" (item i3-4-4a34f17a; why: "A repaired controller still finds unreadable disks; the data the snapshots built on was gone."). |
| i3-4-0c39a8dc.2 | PASS | PASS (chapter confusion on a new scene; vs a631748a.5 a different decision). Earlier T5/T1 gone | PASS (800-53 CP-9(2)) | none |
| i3-4-0c39a8dc.3 | PASS | **FAIL T5 (MUST)**: odd-one-out shape. Three options open "First restore", the key alone "First close". Earlier T7 gone | PASS (800-53 IR-4 "containment, eradication, and recovery") | Replace D with "First wipe and reinstall the servers, then restore" (item i3-4-0c39a8dc; why: "A fresh install removes the encryption but not the weakness the attackers used, which is still unknown."). |
| i3-4-0c39a8dc.4 | PASS | PASS. Earlier T7 gone | PASS (800-34 3.2.3) | none |
| i3-4-0c39a8dc.5 | PASS | **FAIL T7 (MUST)**: the stem's fault is new machines, and "compatible equipment" in the key is the only option about hardware; a reader who knows no security matches them. Earlier T7 remains | PASS (800-34 5.1.2 equipment interoperability; 5.1.3 image loads) | Options: key "Golden images built to run on the replacement models" (why: "Images prepared for the hardware that will be available start on it, so systems can be rebuilt."); "A spare of each server model kept in the server room" (item null; why: "The spares burned with the servers they sat beside."); "A contract to deliver new servers within a day" (item null; why: "New servers arrive sooner, but the old disk copies still do not start on them."); keep "Disk images taken with the servers shut down". |
| i3-4-f4565630.1 | PASS | **FAIL T7 (MUST)**: beside the key "the same protection", the decoys say "less protection", "only once a failover happens", "only on the link": a reader who knows nothing keeps the even-handed one. Earlier T2 gone | PASS (800-209 DP-SS-R5); not in card or chapter | Make it a scene. Stem: "An auditor at a payments firm finds that four named administrators may open the primary database, while the whole IT team may open its replica at the recovery site." Ask: "Which assessment of the finding is accurate?" Options: key "A gap: the replica needs the primary's access limits" (why: "A replica holds the same data, so the primary's access limits and encryption carry over to it."); "No gap: the replica is safe while replication is encrypted" (why: "Link encryption protects data on the way; the stored copy is reached through its own access rules."); "No gap: the replica is only read until a failover" (why: "Reading is all it takes to expose the data."); "A gap: the replica should be removed until a failover" (why: "A removed replica cannot take over; the fix is the same limits, not no copy."). Set kind to scenario. |
| i3-4-f4565630.3 | PASS | PASS (T8 vs .2: opposite modes). Earlier T7 gone | PASS (800-209 2.11.5) | none |
| i3-4-f4565630.4 | PASS | PASS; T7 (SHOULD): "nine hours out of date" is touched only by the key. Earlier T7 MUST gone | WEAK (chapter "Monitor the lag") | Replace A with "Alerts on the primary's write rate" (item i3-4-f4565630; why: "A rising write rate can explain a lag but does not show how far behind the replica is."). |
| i3-4-f4565630.5 | PASS | PASS (vs 4a34f17a.5: speed there, data exposure here). Earlier T2 gone | PASS (800-209 DP-SS-R9 "Obsolete replicas should be removed to reduce the attack surface."); not in card or chapter | none (see Rubric gaps) |
| i3-4-48d966c0.1 | WEAK: C's why "The change is applied right away" overstates; databases using write-ahead logging often write data pages later | PASS. Earlier T5/T7 gone | WEAK (chapter only) | C's why: "The change is applied in normal running; the journal is read at restart only to finish or undo interrupted changes." |
| i3-4-48d966c0.4 | PASS | PASS. Earlier T2 gone | WEAK (chapter only) | none |
| i3-4-627a7b0d.2 | PASS | PASS (vs 4d012c0f.6: the strongest decoy here is a UPS, a different confusion). Earlier T7 gone | PASS (800-34 5.1.3 "becomes overheated or unusable") | none |
| i3-4-627a7b0d.4 | PASS | **FAIL T7 (MUST)**: B and D have something feeding the generator, which anyone knows makes power, so the choice is A vs C without security knowledge. Earlier T9 gone | WEAK (chapter only; PE-11 consistent) | Drop; card short with reason "the wiring order rests on the generator's start-up gap, which 0dbb5d2d.1 asks". In-place fixes (a "which layer sits in front of the servers" ask) restate 0dbb5d2d.1. |
| i3-4-627a7b0d.5 | PASS | **FAIL T7 (MUST)**: the ask names a hand-off between two parts; two decoys say "alone" and one is an inspection, so only the key involves both. Earlier T7 remains | WEAK (chapter only) | Replace B with "Moving the load to the generator by hand at a quiet hour" (item i3-4-0dbb5d2d; why: "A manual transfer skips the automatic detection and switch-over a real outage sets off.") and D with "Running the transfer switch's own self-test" (item i3-4-627a7b0d; why: "A self-test checks the switch without moving a live load from the UPS."). |
| i3-4-0dbb5d2d.3 | PASS | PASS. Earlier T7 gone | WEAK (800-34 5.1.3 "Fuel availability should be considered"; contracts: chapter) | none |
| i3-4-0dbb5d2d.4 | PASS | PASS; T7 (SHOULD): the load is touched only by the key. Earlier T7 MUST gone | WEAK (chapter only) | Replace C with "Run it for an hour powering only the lights" (item i3-4-0dbb5d2d; why: "A small part of the load does not show whether it holds the servers' full draw."). |
| i3-4-0dbb5d2d.5 | PASS | PASS (option A also touches the manual start). Earlier T7/T2 gone | PASS (800-34 5.1.3 "configured to start automatically") | none |
| i3-4-adfa5a90.1 | PASS | PASS. Earlier T7 gone | PASS (800-34 5.1.3 "filtering incoming power") | none |
| i3-4-adfa5a90.3 | PASS | PASS. Earlier T9 gone | PASS (800-34 5.1.3 "graceful shutdown"; PE-11) | none |
| i3-4-adfa5a90.4 | PASS | PASS (battery ageing is the plain meaning of the object). Earlier T5 gone | WEAK (chapter only) | none |
| i3-4-adfa5a90.5 | PASS | **FAIL T7 (MUST)**: "A standby UPS" and "A larger standby UPS" stand or fall together, so any reader drops both. Earlier stem negation gone | WEAK (chapter only) | Replace D with "A UPS sized for an hour of runtime" (item i3-4-adfa5a90; why: "Runtime is battery size; only the online design feeds the load without a switch."). |
| i3-4-af0a7705.4 | PASS | PASS. Earlier T2 gone | PASS (800-34 5.1.2 "only the full backup media and the last differential media") | none |
| i3-4-af0a7705.5 | PASS | PASS. Earlier T7 gone | PASS (800-34 5.1.2) | none |

## Rubric gaps (not counted)
1. **Facts the course never teaches.** 09c1e446.2, 09c1e446.5, 379545dc.5, f4565630.1 and f4565630.5 rest on true
   NIST sentences (quoted above) that neither the card nor chapter d3-knowledge.r12 contains, so a learner who studied
   only the course cannot know them. No rubric type covers this. Suggest one sentence each in the chapter's warm site,
   backups and replication sections before these are stamped, or drop the questions.
2. **One comparison three times.** b37aeb7c.1, .2 and .3 all turn on "onsite is fast, offsite survives the site";
   each passes T8 by the opposite-requirements example, but half the card is one trade-off.
3. **NIST in the explain.** 09c1e446.5's ask says "contingency guidance suggest" and its explain says "Contingency
   guidance notes". That is source framing in the ask, which the rubric allows only for "SY0-701 lists"; no rule
   covers a NIST reference.
