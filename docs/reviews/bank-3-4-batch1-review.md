# Bank 3.4, batch 1: independent review (71 questions)

Reviewer: a fresh agent that did not write the questions. Judged by `dev/careers/briefs/bank-clarity-rubric.md`.
Inputs: `bank/3-4.json` (writer's scratch copy), the 3.4 cards in `dev/careers/out/next/security-plus-sy0-701.json`,
the 3.4 section of `dev/careers/out/next/knowledge/d3.md`, the T2 lookup `dev/careers/briefs/decisions-for-3-4.md`.
Machine-readable copy: the scratchpad `p34/review.json`.

## Summary

| Measure | Result |
|---|---|
| Blind solve matches the key | 71 of 71 |
| Questions with any MUST fail | 14 of 71 (19.7%), above the 10% target |
| MUST types | T5 odd-one-out shape 5, T7 decoys ruled out by the ask or stem 8, T8 repeat 1 |
| Fact FAIL | 3 (09c1e446.5, 381665e2.6, 61e60577.4); no key is wrong |
| SHOULD fails | 16 (T1 retellings 7, T7 weak decoys 7, T4 missing ids 2) |
| T2 against earlier banks | no collisions found in the lookup list; 381665e2.4 differs from 3.3's e4630a19.3 (there encryption does not lift a location duty; here distance raises the sovereignty question) |

Writer's three flags:
- **09c1e446.5 (warm site, loading current software): FAIL.** NIST SP 800-34 Rev. 1 section 3.4.3 says warm sites
  "contain some or all of the system hardware, software, telecommunications, and power sources", so the scene does not
  make loading software a remaining task; A wins only by elimination and its why overstates. Fix in the row below.
- **381665e2.4 (sovereignty for a site abroad): key PASS**, but decoy C is not a concern (MUST T7) and B is weak.
- **381665e2.6 (zone vs region, BEST): key PASS**, no second option defensibly best (AWS EC2 "Regions and Zones":
  zones are isolated locations within a Region, protecting from one location's failure). The why's "lowest cost of these
  options" is false (C and D cost less): fact FAIL, wording fix only.

Sources read this turn: NIST SP 800-34 Rev. 1 section 3.4.3 (site types, mobile and mirrored variants); AWS EC2 User
Guide, "Regions and Zones". No exam-prep sites.

## Rubric gaps (not counted)
- cd363a96.3: options run Line 1, Line 3, Line 4, Line 2, so the key is the one out of order. Put them in order.
- 61e60577.3: key "Clustering them over shared storage" has no plural antecedent in the ask; say "the servers".
- 381665e2.0: key "far enough apart for one disaster" is clumsy; "too far apart for one disaster to reach all".
- 9f5839a4.4 uses 5.1 cards (disaster recovery, incident response) as decoys at level 2; the build's C16 decides.
- Writer's T2 notes all name a real difference; none dropped.

## One row per question

| id | blind pick (confidence) | matches key | MUST fails | SHOULD fails | fact verdict and fix |
|---|---|---|---|---|---|
| i3-4-8f93d34f.0 | C (high) | yes | - | - | PASS |
| i3-4-8f93d34f.1 | A (high) | yes | - | T7 (SHOULD): decoy D ("needs fewer spare parts") is ruled out by everyday logic, so the choice is among three. Fix D: "A higher uptime target usually needs only power redundancy". | PASS |
| i3-4-8f93d34f.2 | D (high) | yes | - | - | PASS |
| i3-4-8f93d34f.3 | C (medium) | yes | - | - | PASS . Fact PASS. Note: one storage array is sometimes taught as a single point of failure; its dual controllers make line 3 the only clear answer. Keep "dual controllers" in line 2. |
| i3-4-8f93d34f.4 | B (high) | yes | - | - | PASS |
| i3-4-8f93d34f.5 | C (high) | yes | T5: odd-one-out shape: decoys A, B, D all name "appointment(s)"; the key alone says "Bookings". Fix key: "Appointment booking halting after a hardware fault". | - | PASS |
| i3-4-61e60577.0 | D (high) | yes | T5: odd-one-out shape: three decoys open with a verb in -ing (Spreading, Adding, Dividing); the key alone is a noun phrase ("Servers acting ..."). Fix key: "Linking servers into one system that takes over work". | - | PASS |
| i3-4-61e60577.1 | D (high) | yes | T5: odd-one-out shape: all three decoys are about what "the servers" do; the key alone is what the load balancer ("it") does, which matches the ask's subject. Fix C: "Error counts it reads from each server's logs". | - | PASS |
| i3-4-61e60577.2 | B (high) | yes | - | - | PASS |
| i3-4-61e60577.3 | D (high) | yes | - | - | PASS |
| i3-4-61e60577.4 | D (high) | yes | - | - | FAIL: minor): why B "the other web servers simply keep answering their share" is misleading: once 192.0.2.11 leaves the rotation, its requests go to the others, so their share grows. Fix why B: "Removing a server from rotation spreads its requests over the rest of the pool; no single server takes over its role." |
| i3-4-61e60577.5 | D (high) | yes | T7: decoy B ("heartbeats the nodes send on that link") is ruled out by the stem itself, which says that link failed. Fix B: "Active/passive mode on each pair of nodes". | - | PASS . Fact PASS (note): with a 2 and 2 split and no witness, neither half has a majority; the why's "only one side can run" reads as "at most one", acceptable. |
| i3-4-61e60577.6 | C (high) | yes | - | - | PASS |
| i3-4-33c884d9.0 | A (high) | yes | - | T7 (SHOULD): the ask's "in recovery planning" leaves the key as the only option about disasters. Fix ask: "Which of the following describes site considerations?" | PASS |
| i3-4-33c884d9.1 | A (high) | yes | - | - | PASS |
| i3-4-33c884d9.2 | A (high) | yes | - | - | PASS |
| i3-4-33c884d9.3 | C (high) | yes | - | - | PASS |
| i3-4-33c884d9.4 | D (high) | yes | - | - | PASS . Fact PASS: NIST SP 800-34 Rev. 1 sec. 3.4.3: "Mobile Sites are self-contained, transportable shells custom-fitted with specific telecommunications and system equipment". |
| i3-4-33c884d9.5 | C (high) | yes | - | - | PASS |
| i3-4-cd363a96.0 | B (high) | yes | - | - | PASS |
| i3-4-cd363a96.1 | A (high) | yes | T5: odd-one-out shape: decoys B, C, D all open "It needs"; the key alone opens "It costs". Fix C: "It costs less to keep than a warm site" (wrong, breaks the pattern). | - | PASS |
| i3-4-cd363a96.2 | D (high) | yes | - | - | PASS |
| i3-4-cd363a96.3 | D (high) | yes | - | - | PASS |
| i3-4-cd363a96.4 | D (high) | yes | - | - | PASS |
| i3-4-cd363a96.5 | D (high) | yes | - | T7 (SHOULD): decoy A ("Adding a third node") does not say where the node goes; a stretched cluster in another building would address the finding. Fix A: "Adding a third node beside the other two". | PASS |
| i3-4-1b23bdb2.0 | C (high) | yes | - | - | PASS |
| i3-4-1b23bdb2.1 | C (high) | yes | - | - | PASS |
| i3-4-1b23bdb2.2 | B (high) | yes | - | T1 (SHOULD): keeps the card example (rents empty space, then installs servers and restores backups) with the same decision. Fix: ask a different need of the plan, e.g. which time frame it must promise the business. | PASS |
| i3-4-1b23bdb2.3 | B (high) | yes | - | T1 (SHOULD): keeps the chapter scenario (long tolerable outage plus a small budget, so a cold site) with only names changed. | PASS |
| i3-4-1b23bdb2.4 | D (high) | yes | - | - | PASS . Fact PASS: NIST mirrored site "fully redundant facilities with automated real-time information mirroring" supports decoy C's why. |
| i3-4-1b23bdb2.5 | D (high) | yes | - | - | PASS |
| i3-4-09c1e446.0 | A (high) | yes | - | - | PASS |
| i3-4-09c1e446.1 | D (high) | yes | T5: odd-one-out shape: decoys A, B, C all open "It costs"; the key alone opens "It falls". Fix key: "It costs and recovers between the other two". | - | PASS |
| i3-4-09c1e446.2 | C (high) | yes | - | - | PASS |
| i3-4-09c1e446.3 | B (high) | yes | - | T7 (SHOULD): decoy D "Geographic dispersion" is not a type of site, and alone breaks the "A ... site" form. Fix D: "A mirrored site". | PASS |
| i3-4-09c1e446.4 | C (medium-high) | yes | - | - | PASS |
| i3-4-09c1e446.5 | A,C (medium) | yes | - | - | FAIL: why A "Warm site servers are not kept at the production level, so the current software must be loaded" overstates. NIST SP 800-34 Rev. 1 sec. 3.4.3: "Warm Sites are partially equipped office spaces that contain some or all of the system hardware, software, telecommunications, and power sources", so a warm site may already hold current software, and the scene does not settle A (it wins only by elimination). Fix: add to the stem "Its servers still run the software release from three months ago." and why A: "The site's servers run an old release, so the current production versions must be loaded first." |
| i3-4-381665e2.0 | A (high) | yes | - | - | PASS |
| i3-4-381665e2.1 | D (high) | yes | - | T4 (SHOULD): option B "Ransomware that encrypts the files" paraphrases the ransomware card; set item i2-4-cf13f8ad. | PASS |
| i3-4-381665e2.2 | D (high) | yes | - | - | PASS |
| i3-4-381665e2.3 | A (high) | yes | - | - | PASS |
| i3-4-381665e2.4 | D (high) | yes | T7: decoy C ("An end to the need for other backup copies") is not a concern at all, so the ask rules it out without any security knowledge. Fix C: "Higher latency for users served from the far site". | T7 (SHOULD): decoy B ("A need for a hot site before the copy can be used") is weak. Fix B: "A need to ship the nightly copy on tape". | PASS . Writer flag checked: key PASS. The why ("may require claims data to stay in the country or region") is hedged correctly. Optional wording: "Rules on which countries may hold the data" (transfer rules restrict where data may go; not every law makes data stay home). |
| i3-4-381665e2.5 | A,B (high) | yes | - | - | PASS |
| i3-4-381665e2.6 | A (high) | yes | - | T7 (SHOULD): B is overdrawn ("on a distant continent, far away", said twice). Fix B: "A second region in a nearby country". | FAIL: why A says a second zone comes "at the lowest cost of these options", but C (second server) and D (larger server) cost less. Fix why A: "A separate zone survives a data center loss with low delay, at the lowest cost of the options that survive it." Key itself verified: AWS EC2 docs, "Regions and Zones": Availability Zones are "multiple, isolated locations within each Region" and spreading over them protects "from the failure of a single location in the Region"; Regions are isolated from each other. |
| i3-4-fe0bb8ca.0 | B (high) | yes | - | - | PASS |
| i3-4-fe0bb8ca.1 | D (high) | yes | - | - | PASS |
| i3-4-fe0bb8ca.2 | B (high) | yes | - | T1 (SHOULD): keeps the chapter scenario (one product flaw crashes every identical server; diversity; "more servers of the same kind" as closest wrong) with DNS in place of an endpoint agent. | PASS |
| i3-4-fe0bb8ca.3 | A (high) | yes | - | - | PASS |
| i3-4-fe0bb8ca.4 | A (high) | yes | T7: the ask wants a "correction", but B and C agree with the architect ("They are diverse ..."), and C ("each one has its own name") is an absurd claim. Fix B: "They become diverse only once they sit in three different rooms"; C: "They become diverse only once each has its own support contract". | - | PASS |
| i3-4-fe0bb8ca.5 | D (high) | yes | - | T1 (SHOULD): keeps the chapter's concrete example "backup servers on a different architecture from production" with the same decision. | PASS |
| i3-4-08d9118e.0 | A (high) | yes | - | - | PASS |
| i3-4-08d9118e.1 | D (high) | yes | - | - | PASS |
| i3-4-08d9118e.2 | C (high) | yes | - | T1 (SHOULD): keeps the chapter scenario (sole provider unreachable, apps and backups lost together; multi-cloud; second region of the same provider as closest wrong), with a billing suspension in place of an identity outage. | PASS |
| i3-4-08d9118e.3 | A (high) | yes | - | T7 (SHOULD): decoys C ("a third provider") and D ("a larger storage tier") are off scene; the choice is between A and B. Fix C: "A separate security team at each provider"; D: "Default settings at the second provider left as shipped". | PASS |
| i3-4-08d9118e.4 | A (high) | yes | T7: the ask can only be answered by the key: a second region, more administrators and a load balancer have nothing to do with removing accounts (C is absurd). Fix decoys: "Multifactor authentication on each provider account", "Role-based permissions at each provider", "Admin passwords for each provider kept in one vault". | - | PASS |
| i3-4-08d9118e.5 | B (high) | yes | - | - | PASS |
| i3-4-08d9118e.6 | A,B (high) | yes | T7: decoys C (deleting backups), D (one provider's permission model at both, which cannot be done) and E (both copies in one availability zone, impossible across two providers) are absurd or ruled out by the stem. Fix: C "Separate administrator accounts at each provider", D "Each provider's default settings left as shipped", E "A second region at the first provider". | - | PASS |
| i3-4-9f5839a4.0 | A (high) | yes | - | - | PASS |
| i3-4-9f5839a4.1 | C (high) | yes | T7: the ask ("rather than in the IT restoration work alone") rules out every decoy, since A, B and D are all IT restoration. Fix decoys to non-IT items that belong elsewhere: "Steps to undo a failed change", "A list of who approves change requests", "A review of lessons learned after an incident". | T4 (SHOULD): A paraphrases the Recovery (backup) card (i3-4-0c39a8dc) and B the Replication card (i3-4-f4565630); set their ids. | PASS |
| i3-4-9f5839a4.2 | B (high) | yes | T7: all three decoys (backout plan, geographic dispersion, hot site) are plainly irrelevant to who approves spending, so only the key answers. Fix decoys with other plan parts: "The communications plan", "An alternate facility", "The return to normal operations". | - | PASS |
| i3-4-9f5839a4.3 | A (high) | yes | T7: all three decoys (load balancing, platform diversity, backout planning) are plainly irrelevant to staff working from home, so only the key answers. Fix decoys: "A hot site", "Geographic dispersion", "Disaster recovery". | - | PASS |
| i3-4-9f5839a4.4 | C (high) | yes | - | T1 (SHOULD): keeps the chapter scenario (staff run rehearsed paper forms while IT restores; continuity of operations, disaster recovery as closest wrong), down to "they rehearsed with". | PASS |
| i3-4-9f5839a4.5 | C (high) | yes | - | - | PASS |
| i3-4-9f5839a4.6 | A (high) | yes | - | - | PASS |
| i3-4-4d012c0f.0 | B (high) | yes | - | - | PASS |
| i3-4-4d012c0f.1 | C (high) | yes | - | - | PASS |
| i3-4-4d012c0f.2 | B (high) | yes | T8: same decision as .4 (and .0): no interruption at all when a part fails = fault tolerance, first as a scene, then in .4 as a log (rubric T8 oversight FAIL "a scene, then an artifact showing the same thing"); it also retells the chapter scenario (T1). Fix: re-aim to the chapter confusion "fault tolerance is not immunity to attack": a vendor says the redundant controller is therefore safe from a malicious change; key "A malicious change reaches every redundant part". Or drop it (card keeps 6). | T1 (SHOULD): keeps the chapter scenario (must not pause even a second when a part fails; fault tolerance) with a safety controller in place of an air traffic display. | PASS |
| i3-4-4d012c0f.3 | D (high) | yes | - | - | PASS |
| i3-4-4d012c0f.4 | A (high) | yes | - | - | PASS |
| i3-4-4d012c0f.5 | A (high) | yes | - | - | PASS |
| i3-4-4d012c0f.6 | A,B (high) | yes | - | - | PASS |