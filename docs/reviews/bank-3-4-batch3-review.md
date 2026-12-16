# Bank 3.4 batch 3: fresh review (passes 1, 3 and the fact pass)

Reviewer: fresh, did not write the questions. Scope: the 90 batch 3 ids in `bank/3-4.json` (15 cards: 61e60577,
09c1e446, 381665e2, 379545dc, b37aeb7c, 51b563e0, 95d90355, 4a34f17a, 0c39a8dc, f4565630, 48d966c0, 627a7b0d,
0dbb5d2d, adfa5a90, af0a7705). Judged by `bank-review-brief.md` (FIRST CHECK) and `bank-clarity-rubric.md`. No file
but this one was changed.

Related: [batch 3 decisions](bank-3-4-batch3-decisions.md), [batch 1 review](bank-3-4-batch1-review.md),
`dev/careers/briefs/bank-clarity-rubric.md`.

## Summary

- **MUST fails: 51 of 90 (56.7%)**, far over the 10% bar. Batch 4 should not start; this batch needs a rewrite round.
- SHOULD-only fails (fixed before stamping, not counted): 6 (61e60577.1, 4a34f17a.2, 48d966c0.2, 0dbb5d2d.2,
  adfa5a90.2, af0a7705.2).
- Types named in the 51 MUST rows (a row can name several): T7 33, T2 12, T5 10, T9 6, T8 4.
  T1 (SHOULD) on 12 questions: they retell a chapter **Scenario:** or "Why it matters" example with the same decision.
- Recommended drops (no distinct decision left; each card then gets a `short.json` reason): 09c1e446.3, 09c1e446.5,
  381665e2.1, 381665e2.2, 379545dc.3, 51b563e0.3, 51b563e0.4, 95d90355.2, f4565630.5, 48d966c0.4, 0dbb5d2d.5 (11).
- **Fact pass: 1 FAIL** (b37aeb7c.4: a fire safe is a recognized way for backup media to survive a fire, so line 2 is
  defensible and its why is contested by NIST SP 800-34 Rev. 1 section 3.3). **WEAK** (true as far as I know, but no
  source I read this run states it; the chapter is the only support): 61e60577.1, .4, .5; 379545dc.1, .2 (the 3-2-1
  rule); 381665e2.3, .5; 51b563e0.5 (absolute, see row); 4a34f17a.5 (why's reason); 0c39a8dc.3; 48d966c0.1;
  627a7b0d.1, .4, .5; 0dbb5d2d.4; adfa5a90.4, .5. No power item rests on a figure: none states a runtime or start time.
- **Citation errors in the writer's notes** (not shown to learners, but the decisions doc and t2 `src` lines repeat
  them): the passages cited as "SP 800-34 Rev. 1 3.4.2" for keys stored apart from backups (95d90355.3), retention
  (379545dc.5) and incremental/differential definitions (af0a7705.0, .1, .2, .5) are in section **5.1.2 Maintenance
  of Data Security, Integrity, and Backup** (pp. 44-45). 3.4.2 covers offsite storage criteria only.

### The pattern behind most fails
Two habits produce 43 of the 51:
1. **The stem names the remedy's own problem** ("ran dry", "from heat", "sent in plain text", "without anyone
   knowing", "kept for seven days", "no one has ever restored", "the one part that feeds it electricity"), and the
   decoys are from OTHER problem spaces (frequency, encryption, offsite). A reader who knows no security matches the
   stem's problem to the only option about it. Fix: keep the scene, but make all four options answer the SAME problem
   (four fuel options, four monitoring metrics, four retention settings), so knowing which one works is the skill.
2. **The same deciding fact asked twice**, inside the batch or against a stamped sibling: backups kept where the
   disaster strikes (09c1e446.5, b37aeb7c.3), loss since the last backup (09c1e446.3, 51b563e0.4, b37aeb7c.5),
   copies spread corruption (381665e2.1, f4565630.1 vs 8f93d34f.4), copy on the failed storage (4a34f17a.3,
   48d966c0.4), a broken chain (48d966c0.5, af0a7705.4), plain data in transit (95d90355.5, f4565630.5).

### Flag verdicts (blind solvers)
| id | flag | verdict |
|---|---|---|
| 09c1e446.4 | gerund key among commands; D or B also fit | **FAIL T5 MUST.** The form tell is real, and "Patching" restates the stem's "missed ... updates". B and D are not defensible (the servers could not run the system), so not T9. Fix in row. |
| b37aeb7c.4 | line 2's fire safe may survive the fire | **FAIL T9 MUST and fact FAIL.** SP 800-34 Rev. 1 3.3 lists "Heat-resistant and waterproof containers for backup media" as a preventive control, so a copy in a fire safe can survive. Change the ask to offsite, not survival. |
| 627a7b0d.2 | the stem gives away A | **FAIL T7 MUST.** "the one part inside it that feeds it electricity, which burned out" plus three decoys about outages: only the key is about that part. |
| 627a7b0d.4 | A or B by reading order | **FAIL T9 MUST.** "path ... during a long outage, from the utility" can be read as which layer acts first (UPS, then generator). Rewrite as who feeds whom. |
| 4a34f17a.4 | B longer; one solver unsure | **PASS.** The long option is a decoy, so length points away from the key; the decision (patch a rolled-back machine) needs knowledge. Optional polish: shorten B to "Snapshot it and return it to service". |
| 61e60577.5 | one solver unsure | **FAIL T7 MUST**, for a different reason than the solver's: the ask's "while keeping the cluster" rules out C, and A adds the idle hardware the stem objects to. |

## Sources read this run (fact pass)
Text extracted this run from the PDFs with pdfjs (files in the session scratchpad: `nist/800-34r1.pdf`,
`dl209/sp800-209.pdf`, `dl53/sp800-53r5.pdf`).
- NIST SP 800-34 Rev. 1: 3.3 Identify Preventive Controls ("Appropriately sized uninterruptible power supplies (UPS)
  to provide short-term backup power to all system components (including environmental and safety controls);
  Gasoline- or diesel-powered generators to provide long-term backup power"; "Heat-resistant and waterproof containers
  for backup media"); 3.2.3 ("Priority levels can be established for sequencing recovery activities"); 3.4.2 (offsite
  storage criteria: "the probability of the storage site being affected by the same disaster"); 3.4.3 / 5.1.5 site
  types ("Warm sites are locations that have the basic infrastructure of cold sites, but also have sufficient computer
  and telecommunications equipment installed ... However, the equipment is not loaded with the software or data";
  "An example of a warm site is a test or development site ... would require reverting to the current production level
  of the software, loading the data from backup media"; "Partially equipped sites, such as warm sites, fall in the
  middle of the spectrum"); 5.1.2 (incremental: "files that were created or changed since the last backup, regardless
  of backup type"; differential: "since the last full backup"; "differential backups take longer to complete than
  incremental backups because the amount of data since the last full backup increases each day"; keys "should be
  stored separate from, but accessible to, the primary encrypted backup data"; "How long will the backup media be
  retained?"); 5.1.3 ("The second power supply will protect against hardware failure, but not power failure";
  "temporary backup power to permit a graceful shutdown"; "A UPS can also protect against power fluctuations by
  filtering incoming power"; "Fuel availability should be considered"; "back up system software and drivers ...
  original installation media, license terms and conditions, and license keys"; "Image loads ... should also be backed
  up and stored at an alternate location"); 5.2.1 ("Standardize hardware, software, and peripherals. System recovery is
  faster if hardware, software, and peripherals are standardized"; backup media "located far enough away from the
  original site to reduce the likelihood that both sites would be affected by the same event"); 3.4.1 area on high
  availability ("a corruption of data on a system may propagate through an HA system").
- NIST SP 800-209: 4.2.2 (synchronous "real-time copying"; asynchronous "involves time delay"; DP-SS-R5 same data
  protection on the secondary; DP-SS-R8); 4.2.3 DP-SS-R10, DP-SS-R11 ("Obsolete snapshots and clones should be removed
  to reduce the attack surface"); IS-SS-R5 ("incremental copies cannot be used during recovery without the baseline
  copy. For certain types of backup schemes, such as snapshots, only incremental copies are used (i.e., the baseline
  copy is the production data itself)"); IS-SS-R7, IS-SS-R8 (air gap), IS-SS-R10 (immutable storage); data in transit
  encrypted when "replicated between storage devices".
- NIST SP 800-53 Rev. 5: CP-9 ("frequency consistent with recovery time and recovery point objectives"; b. system-level
  information); CP-9(1), CP-9(2) ("Use a sample of backup information in the restoration of selected system functions");
  CP-9(5); CP-10(2) ("transaction rollback and transaction journaling"); PE-9(1) ("redundant power cabling paths that
  are physically separated"); PE-11 ("Provide an uninterruptible power supply to facilitate ... an orderly shutdown of
  the system; transition of the system to long-term alternate power").
- Not found in any of the three: load balancer health checks vs cluster heartbeats, quorum, active/active, the 3-2-1
  rule, data sovereignty, cloud zones and regions, write-ahead order, PDUs, online vs standby UPS, battery ageing,
  generator load testing, the generator-behind-UPS order, testing the chain as a whole. Those items are WEAK below.

## Rows
Columns: id | blind | p1 | p3 (type, tier) | p4 | fix. "blind" = both solvers matched the key unless noted.

| id | blind | p1 | p3 | p4 | fix (exact wording) |
|---|---|---|---|---|---|
| i3-4-61e60577.0 | ok | PASS | PASS | WEAK (chapter only) | none |
| i3-4-61e60577.1 | ok | PASS | FAIL T7 (SHOULD): "User reports" and "Manual checks" are dead for any reader, leaving A vs B | WEAK | Replace C with "Heartbeats for both, with no separate health checks" (why: "A load balancer does not join the cluster's heartbeat network; it probes each server with health checks.") and D with "Health checks for both, sent by a monitoring server" (why: "Cluster nodes watch each other directly by heartbeat; an outside monitor is not how a node learns its partner failed.") |
| i3-4-61e60577.2 | ok | PASS | PASS | WEAK | none |
| i3-4-61e60577.3 | ok | PASS | FAIL T7 (MUST): A and C are the same design (a load balancer over both servers); D is ruled out by "at once". Also T1 (SHOULD): the chapter's clustering Scenario (two servers on one array, second takes over) kept with its decision | WEAK | Rewrite stem: "A logistics firm's order database must keep running if its server fails, and every order must have exactly one current version." Options: key "A failover cluster on shared storage"; "Two servers behind a load balancer, each with its own copy" (why kept); "Asynchronous replication to a second server" (why: "The second server lags behind, so a failover could start from an older version of an order."); "Snapshots of the database every few minutes" (why: "Snapshots allow a rollback; no second server carries on when the first fails."). |
| i3-4-61e60577.4 | ok | PASS | PASS | WEAK (quorum not in sources read) | none |
| i3-4-61e60577.5 | 1 unsure | PASS | FAIL T7 (MUST): ask "while keeping the cluster" rules out C; A adds the idle node the director objects to | WEAK | Ask: "Which change answers that concern and still covers a server failure?" Replace A with "Powering the standby off until the active node fails" (why: "The hardware still does no work, and takeover now waits for a cold server to start.") and C with "Two load-balanced servers, each with its own database copy" (why: "Both work, but two independent copies of a database soon disagree."). Keep B (key) and D. |
| i3-4-09c1e446.0 | ok | PASS | PASS | PASS (800-34 3.4.3) | none |
| i3-4-09c1e446.1 | ok | PASS | FAIL T8 (MUST): same deciding fact as .0 (equipment there, data restored first) | PASS | Ask: "Which statement places a warm site correctly among recovery sites?" Key "It costs less than a hot site and is ready sooner than a cold one" (why: "Partly equipped sites sit in the middle: cheaper than hot, faster than cold."). Decoys: "It costs more than a hot site and is ready sooner" (item cd363a96); "It costs less than a cold site and is ready later" (item 1b23bdb2); "It costs the same as a cold site and is ready as fast as a hot one" (item 09c1e446). Source: SP 800-34 Rev. 1 3.4.3 ("fall in the middle of the spectrum"). |
| i3-4-09c1e446.2 | ok | PASS | FAIL T8 (MUST): the definition restaged as a scene with the same hot, cold and mobile decoys; T7 (SHOULD): "a rented room" rules out mobile | PASS | Drop, or replace with a decision no sibling asks: stem "A university uses its test lab in another city as its recovery site: the servers are there, but they run older software and hold test data." Ask "What must its plan include for this site to take over?" Key "Bringing the software to production level and loading current backups" (SP 800-34 Rev. 1 5.1.5, the test-site example). Decoys "A replication link that keeps the lab's data current" (item f4565630), "Leasing servers to be delivered to the lab" (item 1b23bdb2), "A load balancer splitting users between the sites" (item 61e60577). Check against 1b23bdb2.2 before use. |
| i3-4-09c1e446.3 | ok | PASS | FAIL T7 (MUST): "nightly backup" plus "afternoon" gives the answer by arithmetic; T2 (MUST): loss since the last backup is 51b563e0.4's and b37aeb7c.5's decision | PASS | Drop. |
| i3-4-09c1e446.4 | flag | PASS | FAIL T5 (MUST): key alone is a gerund among commands, and "Patching" restates the stem's "missed ... updates" | PASS (800-34 5.1.5 test-site example) | Stem: "At a yearly drill, a retailer restored its sales system at its warm site, but the application would not start on the site's servers, whose operating system and database versions differed from production's." Options, all commands: key "Bring the site into the production change process" (why: "Every change made in production is then made at the site, so restored systems run there."); "Replicate the sales data to the site as it changes"; "Move the site farther from the main office"; "Restore the backups at the site more often". |
| i3-4-09c1e446.5 | ok | PASS | FAIL T2 (MUST): backups kept where the disaster strikes is b37aeb7c.3's deciding fact (fixed there) | PASS | Drop. |
| i3-4-381665e2.0 | ok | PASS | PASS | PASS (800-34 5.2.1) | none |
| i3-4-381665e2.1 | ok | PASS | FAIL T2 (MUST): "corruption is copied everywhere" is 8f93d34f.4's deciding fact (and f4565630.1's) | PASS (800-34 HA passage) | Drop. |
| i3-4-381665e2.2 | ok | PASS | FAIL T2 (MUST): a shared regional hazard is a deciding filter of 33c884d9.5; T1 (SHOULD): the chapter's Scenario (two centers 3 km apart on one river) with names and hazard changed | PASS | Drop. |
| i3-4-381665e2.3 | ok | PASS | FAIL T7 (MUST): the stem states a national law; only the key is a legal limit | WEAK (sovereignty not in sources read) | Keep stem. Replace decoys with legal neighbors: "Data retention rules" (why: "Retention rules say how long records are kept, not where."), "Breach notification rules" (why: "Notification rules apply after a breach, wherever the data sits."), "Consent rules for processing" (why: "Consent governs whether data may be used, not which country may hold it."). Use card ids where these terms have cards. |
| i3-4-381665e2.4 | ok | PASS | FAIL T7 (MUST): B is ruled out by "to escape regional disasters" and 3,000 km; C by "every write must be confirmed" | WEAK | Stem: "A trading firm must lose no committed trades if its main site fails, so it replicates every write synchronously. To escape regional disasters it proposes a second site 3,000 km away." Replace B with "Staff will need hours to reach the far site" (why: "Staff travel affects a manual failover, not how each write is copied."). Keep C (now needs knowing what synchronous means) and replace D with "The link will need more bandwidth than a nearby one" (why: "The same writes cross the link at any distance; distance adds delay, not volume."). |
| i3-4-381665e2.5 | ok | PASS | FAIL T7 (MUST): "takes down that whole region" makes "a second region" the only option a lay reader keeps (T5: "region") | WEAK (zones and regions: vendor docs not read) | Stem: "An online learning platform runs in three availability zones of one cloud region. Its new contract requires it to survive a hurricane that cuts power across the provider's whole metro area." Options: key "Running a copy in a second region"; "Adding a fourth availability zone"; "Spreading traffic across the zones with a load balancer"; "Keeping a standby in a different availability zone". |
| i3-4-379545dc.0 | ok | PASS | PASS | PASS (chapter, 800-34 3.4.1) | none |
| i3-4-379545dc.1 | ok | PASS | PASS | WEAK (3-2-1 not in sources read) | none |
| i3-4-379545dc.2 | ok | PASS | PASS | WEAK | none |
| i3-4-379545dc.3 | ok | PASS | FAIL T2 (MUST): an offline copy for ransomware is 2.4's i2-4-cf13f8ad.3; T1 (SHOULD): the chapter's backup Scenario retold, frequency decoy included | PASS (800-209 IS-SS-R8, R10) | Drop. |
| i3-4-379545dc.4 | ok | PASS | FAIL T5 (MUST): key restates "installation media" and "activation codes"; T9 (MUST): D, a disk image, would have held the software and licenses | PASS (800-34 5.1.3) | Stem: "... onto a new server. The rebuild then stalled for two days while staff tried to get the booking application running on it." Replace D with "A second copy of the booking data kept offsite" (why: "The data was already restored; a second copy of it adds nothing to the rebuild."). |
| i3-4-379545dc.5 | ok | PASS | FAIL T7 (MUST): "kept for seven days" against "three weeks" leaves only "longer retention" | PASS (800-34 5.1.2) | Options, all about keeping copies: key "Keeping copies for several months"; "Locking each copy against change for seven days" (why: "Locked copies made after the infection still hold the malware."); "Taking a full backup every night for seven days" (why: "Full copies inside the same seven days all hold the malware."); "Keeping a weekly copy offsite for seven days" (why: "An offsite copy from inside the infected period is infected too."). |
| i3-4-b37aeb7c.0 | ok | PASS | PASS | PASS (800-34 3.4.2) | none |
| i3-4-b37aeb7c.1 | ok | PASS | PASS | PASS | none |
| i3-4-b37aeb7c.2 | ok | PASS | PASS | PASS | none |
| i3-4-b37aeb7c.3 | ok | PASS | FAIL T7 (MUST): only the key is about location; T1 (SHOULD): the chapter's "lose data and backups in the same fire" example | PASS | Options, all places: key "A copy kept at another site"; "A second appliance in another rack of that room"; "Removable disks kept in the office down the hall"; "A second disk inside the file server". Whys: each is in the same building and burned with it. |
| i3-4-b37aeb7c.4 | flag | PASS | FAIL T9 (MUST): a fire safe can survive the fire, so line 2 is defensible | **FAIL**: line 2's why ("however protected the room is" it is lost) is contested by 800-34 3.3 (heat-resistant containers for backup media) | Ask: "Which line describes the firm's only offsite copy?" Line 2 why: "A fire safe in the same building protects the tape, but it is still onsite." Explain: "Offsite means another location. A fire safe or another floor in the same building is still onsite, however well it protects the media." |
| i3-4-b37aeb7c.5 | ok | PASS | FAIL T7 (MUST): D "Every record the clinic holds" is an absurd claim | PASS (CP-9(5)) | Replace D with "About one month of work" (why: "The vault's tape is from last Friday, not from a monthly run."). |
| i3-4-51b563e0.0 | ok | PASS | PASS | PASS (CP-9) | none |
| i3-4-51b563e0.1 | ok | PASS | PASS | PASS (CP-9) | none |
| i3-4-51b563e0.2 | ok | PASS | FAIL T7 (MUST): "at most one hour" against nightly, weekly and twice-daily copies is arithmetic | PASS | Options, all naming an hour: key "A copy made at least every hour"; "A restore that finishes within one hour" (why: "Restore speed is the recovery time; the limit here is on lost data."); "Backups kept for at least one hour" (why: "How long copies are kept does not shrink the gap since the last one."); "An offsite store within one hour's drive" (why: "Distance to the copies does not change how old the newest one is."). |
| i3-4-51b563e0.3 | ok | PASS | FAIL T8 (MUST): matching frequency to a loss limit is .2's decision; T7: "seven days" points to weekly | PASS | Drop. |
| i3-4-51b563e0.4 | ok | PASS | FAIL T7 (MUST): read from the clock, no knowledge needed; T2 with b37aeb7c.5 | PASS | Drop. |
| i3-4-51b563e0.5 | ok | WEAK: key "frequency sets loss, not restore time" is absolute, while CP-9 ties frequency to both RTO and RPO and option B's own why says more pieces can lengthen a restore | PASS | WEAK | Key: "It misses the gap, since frequency mainly sets loss, not restore speed". |
| i3-4-95d90355.0 | ok | PASS | PASS | PASS | none |
| i3-4-95d90355.1 | ok | PASS | PASS | PASS (800-34 5.1.2) | none |
| i3-4-95d90355.2 | ok | PASS | FAIL T2 (MUST): 1.4 database encryption .9 already asks that encryption guards stolen backup copies; T1 (SHOULD): the chapter's courier Scenario with the same offsite decoy; T7: only one confidentiality option | PASS | Drop. |
| i3-4-95d90355.3 | ok | PASS | FAIL T7 (MUST): only the key moves the key off the tape | PASS (800-34 5.1.2, not 3.4.2) | Key: "Holding the keys in a separate key management system". Decoys: "Writing the keys to a second tape in the same box" (why: "The second tape travels with the first, so a thief gets both."); "Printing the keys on each tape's case label" (why: "The label goes wherever the tape goes."); keep "Encrypting the tapes with a longer key". |
| i3-4-95d90355.4 | ok | PASS | FAIL T5 (MUST): three decoys open "Encryption works only", the key alone does not | PASS | Options: key "Encryption hides data but does not stop deletion"; "Encryption stops deletion but only for offsite copies"; "Encryption hides data but only with keys on the backup server"; "Encryption stops deletion but only when backups run hourly". |
| i3-4-95d90355.5 | ok | PASS | FAIL T5 (MUST): "leave the clinic as plain data" states the key, and three decoys open "The backups are not" | PASS (800-209 data in transit) | Stem: "A clinic's backup job uploads its nightly backups to a cloud provider over plain FTP. The provider encrypts each file once it is stored." Options: key "The backups can be read on the way there"; "The backups sit at only one provider"; "The backups run only once a night"; "The backups exist only in the cloud". |
| i3-4-4a34f17a.0 | ok | PASS | PASS | PASS | none |
| i3-4-4a34f17a.1 | ok | WEAK: "on the same storage" unhedged; the chapter says "normally" | FAIL T8 (MUST): dependence on the same storage is .3's decision; T5: key alone two-part and longest | PASS (800-209 IS-SS-R5) | Key: "It keeps the changes made since it was taken". Decoys: "It keeps a full copy made when it was taken", "It keeps a log of each change before it is made", "It keeps nothing until the system is shut down" (keep whys). |
| i3-4-4a34f17a.2 | ok | PASS | FAIL T1 (SHOULD): the chapter's snapshot Scenario (major upgrade, back within minutes) | PASS | New situation with the same decision is still T1; use a different trigger: "A help desk tech is about to let a vendor run an untested cleanup script on a file server, and wants to undo it within minutes if it deletes the wrong folders." Rest unchanged. |
| i3-4-4a34f17a.3 | ok | PASS | FAIL T7 (MUST): B "taken too rarely" is ruled out by "hourly" | PASS (800-209 IS-SS-R5) | Replace B with "The snapshots had expired under their retention setting", C with "The snapshots needed the backup software to restore", D with "The snapshots were taken while files were open" (whys: "The snapshots existed; they could not be read because the array holding them failed."). |
| i3-4-4a34f17a.4 | flag, 1 unsure | PASS | PASS (long B points away from the key) | PASS | Optional: B "Snapshot it and return it to service". |
| i3-4-4a34f17a.5 | ok | WEAK: why says old snapshots slow the machine; 800-209 DP-SS-R11 gives attack surface as the reason | PASS | WEAK | Key why: "Old snapshots that nobody needs use storage, can slow the machine and widen what an attacker could reach; obsolete ones are removed." |
| i3-4-0c39a8dc.0 | ok | PASS | PASS | PASS | none |
| i3-4-0c39a8dc.1 | ok | PASS | PASS | PASS (CP-9) | none |
| i3-4-0c39a8dc.2 | ok | PASS | FAIL T5 (MUST): stem "restored" and key "restore" alone; T1 (SHOULD): the chapter's green-reports Scenario; near a631748a.5 | PASS (CP-9(1), (2)) | Stem: "... has reported every job as successful for three years, and the IT manager treats those reports as proof." Options, all checks: key "Run a test restore and check the result"; "Compare each job's size with the day before"; "Read the job logs for warnings"; "Confirm each backup file's checksum". Whys: none of them shows the data can be brought back and used. |
| i3-4-0c39a8dc.3 | ok | PASS | FAIL T7 (MUST): ask "before restoring" rules out A "Restore ... at once" | WEAK (incident guidance not read) | Replace A with "Copy the Sunday backups onto new disks" (why: "New disks hold the same clean data; the attackers' way in stays open."). |
| i3-4-0c39a8dc.4 | ok | PASS | FAIL T7 (MUST): installed order and backup order are not real practices; only the key sounds like a plan | PASS (800-34 3.2.3) | Replace B with "The order set by each system's vulnerability scan score" and D with "The order listed in the asset inventory" (whys: "That list ranks something else; criticality to the business comes from the BIA."). |
| i3-4-0c39a8dc.5 | ok | PASS | FAIL T7 (MUST): only the key is about machines; D is ruled out by the fire | PASS (800-34 5.1.3, 5.2.1) | Options: key "Standard images and compatible equipment"; "Disk copies taken with the servers shut down"; "A second copy of each disk image offsite"; "The old servers' firmware settings backed up". Whys: each still holds images that do not start on different hardware. |
| i3-4-f4565630.0 | ok | PASS | PASS | PASS (800-209 4.2.2) | none |
| i3-4-f4565630.1 | ok | PASS | FAIL T2 (MUST): copies deletions to the replica = 8f93d34f.4's deciding fact | PASS | Replace with: ask "Which statement about protecting a replica is accurate?" Key "It needs the same access limits and encryption as the primary" (800-209 DP-SS-R5). Decoys: "It needs weaker controls, since it is only a copy"; "It needs no controls while replication is running"; "It needs only the controls of the network it sits on". |
| i3-4-f4565630.2 | ok | PASS | FAIL T7 (MUST): "may not lose a single confirmed transaction" rules out nightly and weekly copies | PASS (800-209 4.2.2) | Replace C with "Snapshots copied to the second site every minute" and D with "Transaction logs shipped to the second site every five minutes" (whys: "Anything confirmed since the last copy is lost."). |
| i3-4-f4565630.3 | ok | PASS | FAIL T7 (MUST): D "the replica holds none" is absurd | PASS | Replace D with "Changes since the last snapshot of the replica" (why: "Snapshots are not how the replica is fed; it receives changes continuously."). |
| i3-4-f4565630.4 | ok | PASS | FAIL T7 (MUST): "without anyone knowing" makes monitoring the only fit | PASS (800-209 DP-SS-R8 context) | Stem second sentence: "Logs show the gap had grown slowly over several weeks." Options, all alerts: key "Alerts on replication lag"; "Alerts on the primary's CPU use"; "Alerts on failed logins to the replica"; "A weekly report of backup job results". |
| i3-4-f4565630.5 | ok | PASS | FAIL T2 (MUST): plain data on the way to the cloud is 95d90355.5's decision; T7: "plain text" points to encryption | PASS | Drop. |
| i3-4-48d966c0.0 | ok | PASS | PASS | PASS (CP-10(2)) | none |
| i3-4-48d966c0.1 | ok | PASS | FAIL T5 (MUST): "write-ahead" in the ask gives "logged first"; T7: D "logged only if the system crashes" is absurd | WEAK | Ask: "In which order does a journaling file system handle a change?" Options: key "It logs the change, then applies it"; "It applies the change, then logs it"; "It applies the change and logs only errors"; "It applies changes and logs them at each checkpoint". |
| i3-4-48d966c0.2 | ok | PASS | FAIL T1 (SHOULD): the chapter's journaling Scenario (power lost mid-write, consistent at restart, snapshot decoy) | WEAK | Keep the decision on a different trigger, e.g. a hypervisor host that is reset by a watchdog, and swap the snapshot decoy for "A RAID mirror" (why: "A mirror copies the half-written data to both disks."). |
| i3-4-48d966c0.3 | ok | PASS | PASS | PASS (CP-10(2)) | none |
| i3-4-48d966c0.4 | ok | PASS | FAIL T2 (MUST): copy on the failed storage is 4a34f17a.3's deciding fact; T5: three "should have been" decoys | PASS | Drop. |
| i3-4-48d966c0.5 | ok | PASS | PASS | WEAK | none (af0a7705.4 changes instead) |
| i3-4-627a7b0d.0 | ok | PASS | PASS | PASS (800-34 3.3) | none |
| i3-4-627a7b0d.1 | ok | PASS | PASS | WEAK (PDU not in sources read) | none |
| i3-4-627a7b0d.2 | flag | PASS | FAIL T7 (MUST): stem points at "the one part" and decoys are all outage layers | PASS (800-34 5.1.3) | Stem: "A travel agency's web server shut off at midday. Other servers on the same rack and circuit kept running, and a technician found its power supply burned out." Options: key "A second power supply in the server"; "A UPS in front of the server"; "A surge protector on its outlet" (why: "A surge protector guards against spikes; the server still had one supply, and it failed."); "A spare power supply kept on the shelf" (why: "A spare speeds the repair, but the server still stops until it is fitted."). |
| i3-4-627a7b0d.3 | ok | PASS | FAIL T7 (MUST): D "third supply on the same circuit" is ruled out by the stem; T9: a UPS (A) would carry the system through a breaker trip | PASS (PE-9(1)) | Replace A with "A surge protector on that circuit" and D with "Both supplies on one circuit with a higher-rated breaker" (why: "One circuit is still a single point of failure, whatever its breaker."). |
| i3-4-627a7b0d.4 | flag, 1 unsure | PASS | FAIL T9 (MUST): read as power flow or as which acts first, A and B both fit | WEAK (order not stated in sources read; PE-11 says the UPS facilitates transition to long-term power) | Ask: "Which statement describes how the layers feed each other?" Options: key "The generator feeds the UPS, which feeds the dual supplies"; "The UPS feeds the generator, which feeds the dual supplies"; "The generator feeds the dual supplies, which feed the UPS"; "The dual supplies feed the UPS, which feeds the generator". |
| i3-4-627a7b0d.5 | ok | PASS | FAIL T7 (MUST): "each on its own" points to "together", and D is ruled out by it; T9: with no cause given, a larger battery could have bridged a slow generator start | WEAK | Ask: "Which test would have found this before the outage?" Options: key "Cutting utility power and watching the whole chain take the load"; "A load test of the generator alone"; "A full-load runtime test of the UPS alone"; "Inspecting the transfer switch twice a year". Drop "each on its own" from the stem. |
| i3-4-0dbb5d2d.0 | ok | PASS | PASS | PASS (800-34 3.3) | none |
| i3-4-0dbb5d2d.1 | ok | PASS | PASS | PASS (800-34 5.1.3, PE-11) | none |
| i3-4-0dbb5d2d.2 | ok | PASS | FAIL T1 (SHOULD): the chapter's generator Scenario (storm, days, generator with fuel, larger UPS decoy) | PASS | New trigger: a county fair's field hospital with no grid hookup for a week; key "A generator"; keep the other options. |
| i3-4-0dbb5d2d.3 | ok | PASS | FAIL T7 (MUST): "ran dry" leaves only the fuel option | PASS (800-34 5.1.3) | Options, all fuel: key "Agreed fuel deliveries for long outages"; "A second generator on the same tank" (why: "Both draw from one tank and run dry together."); "A stabilizer to keep stored diesel fresh" (why: "Fresh fuel still runs out on the first day."); "A fuel gauge alarm in the control room" (why: "An alarm warns of the empty tank but brings no fuel."). |
| i3-4-0dbb5d2d.4 | ok | PASS | FAIL T7 (MUST): idle tests against a failure under load leaves one option | WEAK (load testing not in sources read) | Options: key "Test it while it powers the equipment"; "Start it every week instead of monthly"; "Replace its starter battery each year"; "Add a second transfer switch". |
| i3-4-0dbb5d2d.5 | ok | PASS | FAIL T7 (MUST): "from heat" leaves "cooling"; T2 (MUST): overheating when cooling loses power is 2.4's environmental question (.3) | PASS (800-34 3.3, partial) | Drop. |
| i3-4-adfa5a90.0 | ok | PASS | PASS | PASS (PE-11) | none |
| i3-4-adfa5a90.1 | ok | PASS | FAIL T7 (MUST): "spreads requests" and "copy of the data" are off topic for a power device | PASS (800-34 5.1.3) | Replace A with "It feeds each rack through switched outlets" (item 627a7b0d, why: "That is a PDU.") and C with "It starts the generator when utility power fails" (why: "Starting the generator is the transfer switch's job."). |
| i3-4-adfa5a90.2 | ok | PASS | FAIL T7 (SHOULD): "Nightly backups" is off scene; T1 (SHOULD): the chapter's "Why it matters" flicker example | PASS | Replace D with "A surge protector on each server" (why: "A surge protector stores no energy, so a dip still reaches the servers."). |
| i3-4-adfa5a90.3 | ok | PASS | FAIL T9 (MUST): hourly snapshots also "protect the data" (lose at most an hour) | PASS (PE-11, 800-34 5.1.3) | Ask: "Which change would have kept the databases from being damaged?" |
| i3-4-adfa5a90.4 | ok | PASS | FAIL T5 (MUST): key alone two actions and longest | WEAK | Key "Replace its batteries"; decoys "Add a generator in place of it", "Put the servers on a surge protector", "Switch it to an online design". |
| i3-4-adfa5a90.5 | ok | PASS | FAIL T7 (MUST): the stem itself rules out "Standby UPS" | WEAK (UPS designs not in sources read) | Stem: "A laboratory instrument restarts its run whenever its power is interrupted, even for a few milliseconds." |
| i3-4-af0a7705.0 | ok | PASS | PASS | PASS (800-34 5.1.2) | none |
| i3-4-af0a7705.1 | ok | PASS | PASS | PASS (800-34 5.1.2) | none |
| i3-4-af0a7705.2 | ok | PASS | FAIL T1 (SHOULD): the chapter's own Scenario (Sunday full, Monday to Wednesday incrementals, Thursday loss, "Wednesday only" decoy) | PASS | Stem: "A charity's backup tool holds a full backup from the 1st and an incremental from each of the 2nd, 3rd and 4th. An admin proposes restoring only the 4th's incremental to save time." Ask: "Which assessment is accurate?" Key "It needs the full and all three incrementals, in order". |
| i3-4-af0a7705.3 | ok | PASS | PASS | PASS (800-34 5.1.2) | none |
| i3-4-af0a7705.4 | ok | PASS | FAIL T2 (MUST): a broken chain ends the restore = 48d966c0.5's deciding fact | PASS (IS-SS-R5) | Make it about differentials, a new decision: lines "set 1, full: OK", "set 2, differential: OK", "set 3, differential: unreadable", "set 4, differential: OK"; key "Set 4" (why: "Each differential builds only on the full, so the unreadable set 3 does not block set 4."). Decoys Set 1, Set 2, Set 3. |
| i3-4-af0a7705.5 | ok | PASS | FAIL T7 (MUST): retention and encryption plainly do not change a backup's size | PASS (800-34 5.1.2) | Replace C with "Running the differentials twice a night" (why: "Each one still holds everything since the monthly full."), D with "Moving the monthly full to the last day of the month" (why: "The first weeks after it would then grow as large instead."). |

## Rubric gaps (not counted)
- Arithmetic scenes (loss = time since the last copy) pass every type literally but are answerable by anyone who reads
  a clock. I counted them under T7 ("only the key meets the stem's need"); oversight may want a named rule.
- A decoy that is a recognized control but weaker than the key (a fire safe, hourly snapshots, a larger UPS) turned
  into T9 three times. A rule for writers: before using a real control as a decoy, check it fails the ask's exact verb
  (survive, protect, prevent), not only that it is the less usual answer.
