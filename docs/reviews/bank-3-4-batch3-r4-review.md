# Bank 3.4 batch 3, round 4: fresh review of 3 new questions, 3 exact fixes and 3 short reasons

Reviewer: fresh; did not write these questions and did not do rounds 1 to 3. Scope: commit 95298921e, file
`dev/careers/sources/security-plus-sy0-701/bank/3-4.json`, ids 09c1e446.2, 381665e2.1, 379545dc.4 (new decisions),
0c39a8dc.3, 0c39a8dc.5, 48d966c0.1 (exact fixes), plus the `bank/short.json` reasons for 09c1e446, 627a7b0d and
f4565630. Judged by `dev/careers/briefs/bank-review-brief.md` (FIRST CHECK, passes 1 and 3) and
`dev/careers/briefs/bank-clarity-rubric.md` (all of it, including the 2026-12-16 T7 SHOULD lines, the T8 two-per-card
SHOULD and T10 MUST). Each id was read against every question on its card (T8) and every question of the 3.4 bank,
with a key-word sweep of banks 1-1 to 3-3 (T2). Teaching lines: cards in `public/careers/security-plus-sy0-701.json`
and chapter `dev/careers/sources/security-plus-sy0-701/knowledge/d3-knowledge.r12.md`. Only this file was written.

Related: [round 3 review](bank-3-4-batch3-r3-review.md), [round 2 review](bank-3-4-batch3-r2-review.md).

## Summary
- **MUST fails (pass 3): 0 of 6.** Every round 3 MUST is gone.
- **Pass 1: 1 FAIL** (379545dc.4: a why and the explain state as always true what holds only for some lock modes).
  1 WEAK (09c1e446.2 explain names data volume as the only cause of the hours-to-days range).
- **SHOULD notes: 1** (0c39a8dc.5, T7: decoy D is plainly beside a boot failure, and the key alone says "tested").
- **T10: all 6 PASS**, quotes in the rows.
- **Short reasons: f4565630 true; 09c1e446 and 627a7b0d true in effect but their wording should change** (below).
- Heads-up, records only: `bank/t2/3-4.json` entry `i3-4-48d966c0.1` is now malformed (its `t2` field is an object
  holding the old note, with empty `facts`/`decoys` beside it). It is reviewer-only (never shipped:
  `bankNoLeak.test.js` passes), but should be flattened back to a string note. Also stale, outside the asked three:
  the short reasons for 381665e2 (still lists "how far is far enough", now replaced by the zone definition) and
  379545dc (still lists "backing up installers and licenses", now replaced by the immutable lock, and says offline
  or immutable copies are asked only elsewhere).

## Sources read this run
- **SP 800-34 Rev. 1, 5.1.5** (text extracted this run from the scratchpad PDF): warm site equipment "is not loaded
  with the software or data required to operate the system"; "Recovery to a warm site can take several hours to
  several days, depending on system complexity and the amount of data to be restored."
- **SP 800-209, 2.11** (p. 25): "Immutability involves the ability to lock data after it has been created, thereby
  preventing it from alteration or deletion." 4.7 IS-SS-R10: "Consider the use of immutable storage ... (e.g.,
  retention locking, vault locking, immutability policies)." IS-SS-R1: "In public clouds, this implies separate
  accounts (or equivalent)."
- **AWS S3 User Guide, "Locking objects with Object Lock"** (read this run): compliance mode: "a protected object
  version can't be overwritten or deleted by any user, including the root user"; governance mode: "users can't
  overwrite or delete an object version or alter its lock settings unless they have special permissions"
  (`s3:BypassGovernanceRetention`).
- Not read: a provider's own definition of an availability zone (381665e2.1 rests on card and chapter only: WEAK).

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | fix (exact wording).

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-4-09c1e446.2 | PASS, WEAK: the explain's "which is why a warm site is quoted at hours to days" names data volume as the cause; 800-34 5.1.5 names "system complexity and the amount of data". | PASS. FIRST CHECK: all four options are "How ..." recovery measures; a no-security reader can tie lost orders, replica lag or backup frequency to a bigger database as easily as restore time. T8: .0 identifies the site among sibling sites; this asks what data volume changes, with RTO/RPO/replication/frequency decoys: a different confusion (T8 ruling PASS). .1 cost/speed, .3 partial cover, .4 change process: no repeat. T2: 51b563e0.1/.5 decide that FREQUENCY sets loss, not restore time; here the variable is DATA VOLUME at a warm site. 37be8c67.5 (growth slows the offsite copy: bandwidth) decides another thing. D's why is 51b563e0.3's point used as a decoy only. T7: every decoy from the key's area, same form. | PASS. T10: card "needing data restoration and setup before use. Recovery takes hours to days."; chapter "(and, for a warm site, how much data must be restored)". | Explain: replace "which is why a warm site is quoted at hours to days" with "which is one reason a warm site is quoted at hours to days". |
| i3-4-381665e2.1 | PASS, WEAK (card and chapter only; no provider text read). | PASS. FIRST CHECK: B (an area of several groups) is the natural reading of "zone" for a layperson; "power" appears in the key and C, "region" in the key and D, so no word marks the key. T8: .5 decides that zones of one region do not survive a region-wide event (key: second region); this decides what a zone is, with the region as a decoy: different deciding fact. Card now holds 2 definitions (.0, .1): at the limit. T2: no other bank defines an availability zone (sweep of 1-1 to 3-4). T4: C carries the tested card's id (allowed: a wrong claim about the term); D null (hybrid has no card). | PASS. T10: chapter "availability zones are separate data center groups within a region, each with independent power, cooling and networking, protecting against a local failure"; card "cloud regions and availability zones support it". | none |
| i3-4-379545dc.4 | **FAIL (pass 1)**: key's why "cannot be changed or erased, even with an administrator login" and the explain's "survives it" hold for a lock no account can lift (compliance mode), not for every lock: AWS governance mode lets an account with special permission delete. | PASS. FIRST CHECK: "30 days" sits in the key and B, so the number marks nothing; B (versioning) is the strong knowing trap; "erase" (stem) is not in the key. T2: b37aeb7c.2 decides offsite is not offline (here decoy D only); 95d90355.4 decides encryption cannot stop deletion (here decoy C only); i2-4-cf13f8ad.3 decides tested offline backups beat a reachable share. None keys immutability against versioning, so the deciding fact is new. T8: .0 to .3 and .5 ask the backup definition, 3-2-1, the missing media type, labeling and testing every copy: no repeat. T1: the chapter's ransomware Scenario (an always-connected backup server, same admin account, answer "offline or immutable") is close, but the scene here (cloud copies, a stolen login, a choice among cloud settings) applies the "offsite is not offline" confusion to a new case: passes the T1 ruling; noted, not failed. | PASS. T10: card "keep an offline or immutable copy against ransomware"; chapter "keep at least one copy offline or immutable (unchangeable for a set time), because ransomware looks for reachable backups and deletes or encrypts them first". | Key why: "A copy locked so that no account can lift the lock cannot be changed or erased for the set time, so the stolen login cannot remove it." Explain, second sentence: "An immutable copy, locked so that no account can change or delete it for a set time, survives it." |
| i3-4-0c39a8dc.3 | PASS. C's new why is accurate. | PASS. The round 3 T7 pair (B and C standing or falling together) is gone: C now has no containment step at all, a different wrong order. Openings split 2/2 ("close the way in" in A and B, not in C and D): no odd one out. T7 SHOULD: the stressed fact ("has not yet found how the attackers got in") bears on A and B. T8: C is .4's deciding point (BIA priority order) used as a decoy, clearly wrong here because containment comes first: allowed. | PASS. T10: chapter "Confirm the cause is contained, so restored systems are not reinfected." and "Restore in priority order set by the business impact analysis". | none |
| i3-4-0c39a8dc.5 | PASS. Key why accurate (800-34 5.1.2 "easy to install onto different models or types of systems", read in round 3; chapter teaches it). | PASS on MUST: "start" is gone from the key; no distinctive stem word is in the key alone; "images" also in B and D. **T7 (SHOULD)**: D (a second offsite copy) is plainly beside a boot failure, and the key alone says "tested", the only make-sure word: a test-wise reader narrows to key vs B. | PASS. T10: chapter "golden images (preconfigured operating system and application templates)"; "Restoring onto different hardware can fail, which is why images and installers are kept and spare or compatible hardware is planned." | Replace D with "Disk images checked by checksum after each backup" (item null; why: "A checksum proves the copy matches the disk, not that it starts on different hardware."). |
| i3-4-48d966c0.1 | PASS. C's why now matches round 2's exact wording; "applied in normal running" is true also where data pages reach disk later. | PASS (unchanged question; earlier T5/T7 fixes hold). | PASS, WEAK (chapter only, as before). T10: chapter "A change is first written to the journal (write-ahead logging). The change is then applied to the main data." | none to the question. Records: flatten the malformed `bank/t2/3-4.json` entry (see Summary). |

## Short reasons (bank/short.json)
| card | verdict | evidence | fix |
|---|---|---|---|
| i3-4-09c1e446 | **True in effect, wording off.** Every key point is asked: definition (.0), cost and speed (.1), data still to restore and its time (.2), partial cover (.3), kept matched (.4); the minutes target by cd363a96.2; the "middle ground when hot costs too much and cold is too slow" by 33c884d9.5 (two days, no money for hot: the warm-site line). But the reason says choosing a warm site by recovery time "overlaps the cold and hot bands", while 33c884d9.5 asks exactly that choice. | card Key Points; 33c884d9.5 key why "Installed servers restored from backups meet a two-day deadline at a mid cost". | Replace "and choosing a warm site by recovery time overlaps the cold and hot bands, so a fifth sound question would repeat one" with "and choosing it as the middle ground by deadline and budget is 33c884d9.5's, so another question would repeat one". |
| i3-4-627a7b0d | **True in effect, wording off.** Asked: what it is (.0), PDU (.1), second supply (.2), separate circuits (.3), hand-off test (.5); UPS bridges the gap (0dbb5d2d.1), generator for long loss (0dbb5d2d.2). Not asked as a key anywhere: a second utility feed for loss of one feed (card "multiple feeds add redundancy"; chapter row "Failure of one supply, circuit or feed"). It would be the card's third "add a second path for one failure" question after .2 and .3, which the T8 two-per-card SHOULD advises against, so leaving it out is right; the reason should say so. | card Key Points; chapter comparison table; 0dbb5d2d.2 has "A second utility feed" as a decoy only. | Append: "A second utility feed would be the third question on adding a second path for one failure (.2, .3), so it is left out." |
| i3-4-f4565630 | **True.** Asked: definition (.0), the failure it guards (.1), synchronous for zero loss (.2), what asynchronous loses (.3), lag alerts (.4); distance against mode by 381665e2.4; replication copying deletions by 8f93d34f.4 (key "A point-in-time backup made each night"); link encryption sits on the backup encryption card. | card Key Points; the questions named. | none |

## Rubric gaps (not counted)
1. A why that is true only for one configuration of a product feature (an immutability lock's mode) is judged here
   under the brief's 2026-12-14 Pass 1 line; the rubric has no worked example for vendor-mode conditions.
2. A short reason whose conclusion holds but whose stated reason is wrong or incomplete (09c1e446, 627a7b0d): the
   rubric says a reason must be given, not how to judge one that is right for the wrong reason.
