# Bank 2.5 review, round 1, reviewer a (passes 1, 3 and fact pass 4)

## Scope
54 questions on 10 cards in `dev/careers/sources/security-plus-sy0-701/bank/2-5.json`: i2-5-a7bcfccc (6),
i2-5-b8a28279 (3), i2-5-683f8625 (6), i2-5-05529a99 (5), i2-5-c3f3ba2e (6), i2-5-14e52b8f (6), i2-5-c983ca0e (7),
i2-5-cd941dca (4), i2-5-62e91e64 (6), i2-5-7397fe38 (5). Judged by `bank-review-brief.md` (first check and tell rules),
`bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD), `bank-writer-brief-2-5.md`, `decisions-for-2-5.md`, a key word
grep of `bank/1-*.json`, `2-*.json`, `3-*.json` and the other 2.5 cards, the chapter `d2b.md` "## 2.5", the course
cards, and the short lines in `bank/short.json`. Nothing in the bank, stamps or t2 notes was opened or changed.

## Sources read this run (passages relied on)
- Cisco, "Configure Commonly Used IP ACLs" (cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html):
  "Traffic that comes into the router is compared to ACL entries based on the order that the entries occur in the
  router." "The router continues to look until it has a match." "Every ACL has an implicit deny at the end for any
  traffic that is not explicitly permitted." "After the ACL is defined, it must be applied to the interface (inbound or
  outbound)." Reflexive ACLs "allow IP packets to be filtered based on upper-layer session information" (state is an
  added feature, not a plain ACL's).
- Microsoft Learn, "Understanding the publisher rule condition in AppLocker": File version "*" "represents any file
  version"; options "Exactly", "And above. The rule applies to this version and all later versions", "And Below";
  "Publisher, product name, and file name: Any version of the named file". "Rules that are specified to the version
  level might have to be updated when a new version of the file is released."
- Microsoft Learn, "Understanding the path rule condition in AppLocker": "you should ensure that there are no
  subdirectories that are writable by nonadministrators. For example, if you create a path rule using the allow action
  for C:\, any file under that location can run, including file within users' profiles."
- Microsoft Learn, "Take response actions on a device in Microsoft Defender for Endpoint": "The device isolation
  feature disconnects the compromised device from the network while retaining connectivity to the Defender for
  Endpoint service, which continues to monitor the device." Collect investigation package and Run antivirus scan are
  listed response actions.
- Microsoft Learn, "ACE Inheritance Rules": "The system automatically propagates inheritable access control entries
  (ACEs) to child objects according to a set of inheritance rules."
- Microsoft Learn, "Local accounts": "use a standard account to browse the internet, send email, or use a word
  processor" and sign in with a standard account rather than the Administrator account.
- Tried and NOT read: CSRC glossary (503 twice), NIST SP 800-41r1 PDF (no PDF text tool on this machine). So patching
  (c983ca0e) and monitoring (62e91e64) facts rest on the chapter and card only: WEAK, not FAIL.

## Summary
- PASS on every pass: 17 of 54.
- MUST fails: 25 of 54 (46%). Types: T5 11, T7 8, T2 6, T8 1, plus one fact FAIL (cd941dca.3). Several questions carry
  two types.
- SHOULD only: 12 (T4 nulled card decoys 8, T1 1, T7 1, rubric gaps 2).
- Fact FAILs (pass 1/4): 1, i2-5-cd941dca.3 (absolute "exposes nothing" for a lost laptop; the chapter itself says full
  disk encryption protects a powered off device and files are readable once unlocked).
- WEAK (chapter only, no primary source read): all of c983ca0e and 62e91e64; c3f3ba2e.5 explain's "minimum version"
  is true per AppLocker but taught nowhere in the course (T10 on the explain only).
- Intra 2.5 T2 found: i2-5-a7bcfccc.4 repeats i2-5-a9fb6900.3 (same subnet, so filter on the database workload);
  i2-5-cd941dca.2 repeats i2-5-4942a7f7.2 (laptops never encrypted at setup found in a check).
- Cross bank T2 found: a7bcfccc.1 = i3-3-a3ea2955.1; c983ca0e.1 = i2-2-4037b670.4; c983ca0e.4 = i2-2-0ea4ef17.2 and
  i2-3-ad6a05c1.4; 62e91e64.1 = i2-4-00db4edb.8.
- T4 note: many definition decoys name a 2.5 card with `item: null`. Lesson order inside 2.5 is the package order
  (segmentation, access control, ACL, permissions, allow list, isolation, patching, encryption, monitoring, least
  privilege, ...). Fixes below set the id where the card comes earlier and replace the decoy where it comes later.

## Blind solve flags on my cards
- i2-5-cd941dca.2 (line 5 also needs follow up; header counted as line 1): UPHELD. A device not reporting for 2 days has
  an unknown state, so a knowing reader can defend it; option "Line 2" naming the first data row is confusing. The
  question also prints its verdict ("not encrypted") and repeats i2-5-4942a7f7.2. Drop.
- i2-5-62e91e64.2 (B, C, D absurd): UPHELD, T7 MUST. Fix below.
- i2-5-05529a99.2 ("subfolder" and "without anyone setting them" point at inheritance): UPHELD, T5 MUST: the key
  restates "same groups, same rights as Contracts". Rewrite below.
- i2-5-05529a99.1 (mild, "run a program" points at Execute): UPHELD, T5 MUST: "run" is a synonym of the key "Execute".
- i2-5-b8a28279.1 (mild, "ACLs" echoes "access control"): NOT a tell. A reader who knows no security cannot expand
  ACL; writing it out would create the tell. Its explain fails a different rule (cites "the 2.5 list").
- i2-5-14e52b8f.3 (segmentation a plausible runner): NOT a second fit. The stem is about one host keeping guests apart
  ("cannot read other customers' files"), not network zones; the chapter lists process and virtual machine isolation
  under isolation. PASS.

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 | exact fix.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i2-5-683f8625.0 | PASS | PASS | PASS (Cisco: order, first match). T10: chapter "Entries are checked from top to bottom" | none |
| i2-5-683f8625.1 | PASS | PASS | PASS (Cisco implicit deny). T10: chapter step 3 | none |
| i2-5-683f8625.2 | PASS | PASS (applies first match to a fix; not a T8 repeat of .0, different decision and decoys) | PASS. T10: "a broad permit above a specific deny makes the deny unreachable" | none |
| i2-5-683f8625.3 | PASS | FAIL T4 (SHOULD): option D is the allow list card with item null, and that card comes after ACL | PASS. T10: "on file systems ... lists which users or groups get which rights on an object" | Option D: "In the file server's audit log settings", item null, why "Audit settings decide which access gets recorded, not who may open the folder." |
| i2-5-683f8625.4 | PASS | FAIL T5 (MUST): `mark` [3,4,5,6] highlights only the interface lines where the answer sits; decoys B, C, D are about lines 1 and 2 | PASS (Cisco: applied to an interface in a direction). T10: chapter step 4 | Set `mark` to [0,1,2,3,4,5,6] (or no mark). Nothing else changes. |
| i2-5-683f8625.5 | PASS | PASS (note: D is a weak decoy, not a fail) | PASS (Cisco: state needs reflexive ACLs). T10: "A stateless router ACL checks each packet alone" | none |
| i2-5-a7bcfccc.0 | PASS | FAIL T4 (SHOULD): A (isolation), B (encryption), D (least privilege) are card fronts with item null; isolation and least privilege come later | PASS. T10: chapter definition | A: "An area where every device trusts every other device", item i1-2-0b9395bf, why "That is an implicit trust zone, which segmentation removes by filtering between zones." B: keep text, item i1-4-e6e8fe7f. D: "Fewer entry points and the least access for each identity", item i1-2-380bde66, why "That is threat scope reduction, which limits identities and entry points, not the paths between zones." |
| i2-5-a7bcfccc.1 | PASS | FAIL T2 (MUST): same ask frame and deciding fact as i3-3-a3ea2955.1 ("What does data segmentation mainly reduce?", key how much one breach exposes), with the same monitoring and encryption decoys | PASS | Drop. Short line text below. |
| i2-5-a7bcfccc.2 | PASS | FAIL T5 (MUST): "since every VLAN can reach every other" states the diagnosis the key repeats | PASS. T10: "creating VLANs but allowing all traffic between them ... stops nothing" (generic, new scene: T1 passes) | Stem: "A network administrator at a seed company puts office PCs, lab instruments and guest wireless on three separate VLANs. A test then shows a guest laptop can still open the lab instruments' web pages." Option A why: "A fourth VLAN joined by the same unfiltered router is reached just as easily." |
| i2-5-a7bcfccc.3 | PASS | FAIL T1 (SHOULD): keeps the chapter's "Why it matters" example (card systems kept apart so fewer systems are in scope for the payment card standard) with the same decision | PASS | Drop (no new situation decides scope without retelling the example). |
| i2-5-a7bcfccc.4 | PASS | FAIL T2 (MUST): same deciding fact as i2-5-a9fb6900.3 (servers on one subnet, database must accept only the app or web servers, so filtering happens on the database workload) | PASS | Drop here and keep i2-5-a9fb6900.3 (the host firewall card owns it). If the other half's reviewer drops a9fb6900.3 instead, keep this one. |
| i2-5-a7bcfccc.5 | PASS | FAIL T7 (MUST): C (zones stop phishing) is absurd to any reader; key A says "cannot reach" while D says the records can still be attacked | PASS. T10: chapter "Segmentation allows controlled traffic" | A: "Direct connections from the guest network are filtered out", why unchanged. C: "Traffic from the scheduling app into the zone is now encrypted", item null, why "Zones decide which flows cross; they do not encrypt the flows they allow." |
| i2-5-b8a28279.0 | PASS | FAIL T4 (SHOULD): A (allow list), B (patching), C (monitoring) name later cards with item null | PASS | A: "Which changes to production need approval first", item null, why "That is change management's approval process." B: "Which data must stay unreadable if stolen", item i1-4-e6e8fe7f, why "That is what encryption decides." C keep text, item null (not a card front). |
| i2-5-b8a28279.1 | PASS | FAIL rubric gap: explain cites the exam ("The 2.5 list names two tools"), which the review brief bans in a why or explain | PASS. T10: card "Listed: ACL, permissions" | Explain: "Access control works through two tools: access control lists, which say who or what may reach a network path or object, and permissions, the specific rights such as read or write in those entries." |
| i2-5-b8a28279.2 | PASS | PASS | PASS. T10: decision row 8 | none |
| i2-5-05529a99.0 | PASS | FAIL T4 (SHOULD): B is the ACL card with item null (ACL comes earlier); C is the allow list card (later) | PASS | B: item i2-5-683f8625. C: "Rules on which zones may send traffic to each other", item i2-5-a7bcfccc, why "That is segmentation, which filters traffic between zones, not what a user may do with a file." |
| i2-5-05529a99.1 | PASS (note: "Execute allows running the file and nothing more" is too absolute for NTFS, where running needs Read and Execute) | FAIL T5 (MUST): "run a program" is a synonym of the key "Execute" | PASS. T10: rights list in chapter | Ask: "A payroll clerk must update the figures in a shared workbook but must never be able to change who may open it. Which is the least right that allows this?" Options: "Read" (why "Read lets her open the workbook but not save changes"), "Modify" KEY (why "Modify allows changing the contents without changing the file's permissions"), "Full control" (why "Full control also lets her change who may open the file, more than the task needs"), "Execute" (why "Execute is for running programs, not editing a workbook"). Explain: "Give the minimum right the task needs: modify instead of full control, which also allows changing permissions." |
| i2-5-05529a99.2 | PASS | FAIL T5 (MUST): key restates the stem ("same groups, with the same rights, as Contracts" = parent's permissions) | PASS (Microsoft ACE inheritance). T10: "Watch for inherited rights that give more access than intended" | Stem: "A file administrator at a law office creates a folder for merger drafts inside the Contracts folder, which every staff member may read, and saves the drafts there. The next day a paralegal opens them." Ask: "Which step should the administrator have taken?" Options: KEY "Set the drafts folder's own rights in place of those it took from Contracts", item i2-5-05529a99, why "A new folder takes on its parent's inheritable rights, so it opened to all staff until its own rights replaced them." / "Encrypt the drafts folder with the server's key", item i1-4-e6e8fe7f, why "The paralegal is signed in and allowed to read, so encryption at rest does not stop her." / "Log every opening of files in the drafts folder", item null, why "A log shows the opening afterward; it does not stop it." / "Move the paralegal into a group of her own", item null, why "Her group membership is not the problem; every staff member can read the new folder." Explain: "Objects in a folder inherit the folder's inheritable permissions. A sensitive subfolder needs its own rights, or it is as open as its parent." |
| i2-5-05529a99.3 | PASS | FAIL T4 and T7 (SHOULD): A (longer password) is off scene; C names the encryption card with item null | PASS. T10: step 4 "permission creep" | A: "Granting only billing rights when the account was made", item null, why "It started with only billing rights; the extra rights came with later moves and were never removed." C: item i1-4-e6e8fe7f. |
| i2-5-05529a99.4 | PASS | PASS (BEST with runner and edge; T1 passes, the scene is a network ACL already in place that cannot tell users apart) | PASS. T10: decision row 8 | none |
| i2-5-c3f3ba2e.0 | PASS (AppLocker path rule doc) | FAIL T5 (MUST): the ask says the folder is one "ordinary users can save files to", and the key is its plain consequence | PASS. T10: chapter item 3 | Ask: "An allow list approves every program in the folder C:\Tools with one path rule. Which condition makes this rule weak?" Options: KEY "Ordinary users can save files into that folder", why "Anything placed in the folder is approved, so a user can add a program and run it." / "The programs in the folder are updated monthly", why "A path rule keeps approving updated files; updates break hash rules." / "The folder holds programs from several vendors", why "A path rule ignores the vendor; the risk is who can write to the folder." / "The folder sits on the system drive", why "Location alone is not the weakness; write access by ordinary users is." |
| i2-5-c3f3ba2e.1 | PASS | PASS | PASS. T10: rollout steps | none |
| i2-5-c3f3ba2e.2 | PASS | FAIL rubric gap (SHOULD level): BEST with no runner and no edge | PASS. T10: "does not stop malicious use of approved tools (PowerShell)" | Ask: "Which change closes this gap?" (drop BEST). |
| i2-5-c3f3ba2e.3 | PASS (AppLocker: version level rules need updates) | PASS | PASS. T10: chapter items 1 and 2 | none |
| i2-5-c3f3ba2e.4 | PASS | PASS (note: borderline common sense; the build server decoy needs knowledge) | PASS. T10: fixed purpose systems benefit most | none |
| i2-5-c3f3ba2e.5 | PASS (AppLocker "any file version") | FAIL T5 (MUST): "for every version" hands over the key; FAIL T7 (MUST): option C contradicts that phrase | PASS; explain's "Setting a minimum version" is untaught (WEAK, T10 on explain) | Stem: "An attacker copied an old signed version of a PDF reader, with a known flaw, onto a teller PC at a credit union, and the allow list let it run. The list approves the reader by its publisher's signature for any version." Ask: "Which change keeps flawed old copies from running?" Options: KEY "Pair the publisher rule with the current version's hash", why "The hash matches only the approved build, so an older signed copy no longer passes." / "Approve the reader by its folder path instead", why "Any file placed in that folder would run, old copies included." / "Approve the reader by its file name instead", why "Anyone can give an old copy the same name." / "Move the teller PCs to a deny list", why "A deny list lets the old reader run unless someone lists it." Explain: "A publisher rule for any version trusts everything the vendor signed, old flawed versions included. Combining publisher and hash narrows it to the approved build." |
| i2-5-14e52b8f.0 | PASS | FAIL T4 (SHOULD): A segmentation and D allow list (both earlier) have item null; B least privilege comes later | PASS | A: item i2-5-a7bcfccc. D: item i2-5-c3f3ba2e. B: "Granting each account the rights its role needs", item i1-2-218c54fb if that card is earlier, else "Hiding a system's name from network lists", item null, why "Hiding a name leaves every connection open; isolation removes them." |
| i2-5-14e52b8f.1 | PASS | FAIL T4 (SHOULD): C describes encryption with item null | PASS. T10: chapter form 3 | C: item i1-4-e6e8fe7f. |
| i2-5-14e52b8f.2 | PASS | FAIL T5 (MUST): the stem's USB event is restated by the key ("not infected media") | PASS. T10: "removable media and insiders can still carry malware across" (generic confusion, new scene) | Stem: "An elections office keeps its ballot tallying computers with no network connection at all. Updates reach them on USB sticks a technician brings in." Ask: "Which control does this setup still need?" Options: KEY "Checking every piece of media on a scanning station first", why "With no network link, removable media is the path malware can still use." / "A host-based firewall on each computer", why "With no network connection there is no traffic for it to filter." / "Full disk encryption on each computer", why "It protects data if a computer is stolen, not against malware brought in." / "A separate VLAN for the tallying computers", why "They have no network connection to place on a VLAN." Explain unchanged. |
| i2-5-14e52b8f.3 | PASS | PASS (flag ruled above) | PASS. T10: chapter form 5 | none |
| i2-5-14e52b8f.4 | PASS | FAIL T8 (MUST): restages the .0 definition as examples with the same sibling decoys (segmentation, permissions, allow list) | PASS | Drop. |
| i2-5-14e52b8f.5 | PASS (Defender: isolation keeps connectivity to the service) | FAIL T5 (MUST): the key alone mentions the tool the stem names twice ("EDR console", "from the console") | PASS. T10: chapter form 2 | D: "The console reaches it over the analyst's VPN, which isolation skips", item null, why "Isolation cuts every path but the EDR agent's own link to its console; a VPN is not exempt." |
| i2-5-c983ca0e.0 | PASS | PASS | WEAK (chapter only). T10: "Patching does not protect against zero-days" | none |
| i2-5-c983ca0e.1 | PASS | FAIL T2 (MUST): same deciding fact as i2-2-4037b670.4 (an inventory of software and versions shows what to patch) | WEAK | Ask: "A patch manager at a hospital has learned of a routine patch for its database servers and ranked it. Which step comes next?" Options: KEY "Install it on a test copy of a database server", why "Testing comes before deployment so a patch does not break production." / "Install it on every database server tonight", why "Routine patches go out in planned waves after testing; only exploited flaws take the emergency path." / "Scan the servers to confirm the patch took effect", why "Verifying is the last step, after deployment." / "Add the servers to the asset inventory", why "The inventory comes first; the servers were already known when the patch was ranked." |
| i2-5-c983ca0e.2 | PASS | FAIL T7 (SHOULD): the decoys (printer driver, a tool two analysts use monthly) are ruled out without security knowledge | WEAK | Bullets: "A flaw rated high in an internal reporting tool, with no known attacks", "A flaw rated medium in the internet facing mail server that attackers are exploiting now", "A flaw rated high in a printer driver on staff PCs, with no known attacks". Whys keep their meaning: exposure and active exploitation outrank the rating. |
| i2-5-c983ca0e.3 | PASS | FAIL T5 (MUST): "installed but waiting for a restart" leads straight to "Reboot" | WEAK | Stem: "A week after a patch went out to 300 servers at a freight broker, the patch tool reports it installed on all 300. A scan still finds 40 of them running the flawed version." Ask: "What is the most likely cause?" Options: KEY "The 40 have not restarted since the install", why "Many patches take effect only at a restart; until then the old code runs." / "The patch is faulty on those 40", why "The same patch works on 260 servers; nothing points at a fault." / "The scan tool is out of date", why "It still finds the flaw only on 40 servers, so it reads the versions correctly." / "The 40 need the patch installed again", why "It is already installed; a second copy would wait for the same restart." Explain: "A patch is done only when verified: an update waiting for a restart leaves the flawed code running." |
| i2-5-c983ca0e.4 | PASS | FAIL T2 (MUST): deciding fact "an unused feature with a flaw: turn it off" is i2-2-0ea4ef17.2 (unused service: disable) and i2-3-ad6a05c1.4 (do not wait for a patch: disable the feature); also T5, "never uses" points at the key | WEAK | Drop. |
| i2-5-c983ca0e.5 | PASS | FAIL T7 (MUST): A ("a missed patch must still be the cause") is contradicted by "Every server ... is fully patched" | WEAK | A: "Endpoint protection should have closed the share", item null, why "Endpoint protection looks for malicious code; a share an administrator opened is a setting." |
| i2-5-c983ca0e.6 | PASS | FAIL T5 (MUST): "the fix requires them" restates the key; FAIL T7 (MUST): B and D are contradicted by the stem | WEAK. T10: "new patches may need old ones installed first" | Stem: "An emergency fix for an actively exploited server flaw installs on most servers at a shipping firm but fails on twelve. Those twelve skipped the last six monthly updates." Ask: "Which step lets the fix install?" Options: KEY "Install the skipped monthly updates, then the fix", why "Patches often build on earlier ones, so the missing updates come first." / "Run the fix again with administrator rights", why "Rights are not the problem; the fix needs earlier updates." / "Restart the twelve and run the fix again", why "A restart does not add the updates the fix depends on." / "Turn off endpoint protection during the install", why "Endpoint protection is not what blocks the fix." |
| i2-5-cd941dca.0 | PASS | PASS | PASS. T10: chapter step 1 | none |
| i2-5-cd941dca.1 | PASS | FAIL T7 (MUST): D (turn off encryption) is absurd; A's "change nothing else" marks it wrong without knowledge | PASS. T10: "Encryption is only as strong as the protection of its keys" | A: "Disable his account and remove his building access", why "That stops him signing in, but the key he knows still opens the archive if he gets a copy." D: "Move the archive to a new server", why "The data stays encrypted under the key he knows, wherever it is stored." |
| i2-5-cd941dca.2 | PASS (note: D's why "a report two days old is not a coverage gap" is arguable) | FAIL T5 (MUST): the artifact prints the verdict ("not encrypted"); FAIL T2 (MUST): repeats i2-5-4942a7f7.2; line numbers count the header as line 1 | PASS | Drop. |
| i2-5-cd941dca.3 | FAIL: option A's why "A lost laptop exposes nothing if its data is encrypted" is absolute; the chapter says full disk encryption protects a powered off device and files are readable once unlocked | PASS | FAIL (fact). T10: decision row 5 | Option A why: "A laptop lost while powered off exposes nothing readable if its disk is encrypted and the key is not with it." Explain: "Encryption keeps lost or stolen data confidential while the key stays safe. It is not a defense against a signed in account that is allowed to read the data, and it does nothing for availability." |
| i2-5-62e91e64.0 | PASS | FAIL T7 (MUST): B (vendor plans) and D (staff plans to leave) are ruled out without knowledge | WEAK. T10: "Continuous monitoring also shows whether other controls still work" | B: "Which data each system must encrypt", why "That is decided by classifying data, not by watching activity." D: "Which rights each account should hold", why "That is set by least privilege and access reviews; monitoring watches how rights are used." |
| i2-5-62e91e64.1 | PASS | FAIL T2 (MUST): same deciding fact as i2-4-00db4edb.8 (logs must survive an attacker with admin rights clearing the local log: forward them off the host) | WEAK | Drop. |
| i2-5-62e91e64.2 | PASS | FAIL T7 (MUST): A, C, D absurd (blind flag) | WEAK | A: "Lower that rule's severity to low", why "The 900 alerts still arrive; only their rank changes." C: "Have analysts clear the backup alerts first each morning", why "That spends hours on known normal work and still buries real alerts." D: "Route that rule's alerts to an archive mailbox", why "That hides every alert of the rule, including one a real attack would raise." |
| i2-5-62e91e64.3 | PASS | PASS (note: D is weak) | WEAK. T10: "a detective control" | none |
| i2-5-62e91e64.4 | PASS | FAIL T7 (MUST): every decoy only detects, so the ask ("stop such processes") has one answer for any reader; T4: key item i4-5-cde29d68 is a 4.5 card taught later | WEAK. T10: "EDR in blocking mode also prevents" | Key item: i2-5-b497771e where C16 allows, else i2-5-62e91e64. A: "Turn on outbound rules in the PC's host-based firewall", why "A host firewall filters traffic; it does not stop a local process encrypting files." B: "Mark the alert critical so the SIEM blocks the process", why "A SIEM collects and alerts; it does not stop a process on the PC." C: "Forward the PC's logs to the SIEM in real time", why "Faster logs still only detect." |
| i2-5-62e91e64.5 | PASS | FAIL T5 (MUST): "(unread)" in line 3 prints the verdict | WEAK. T10: "Route alerts to people and playbooks that act on them" | Stem: "A security analyst at a solar installer reviews how alerts are routed after a missed incident. The SOC works from its queue and its pager around the clock." Artifact line 3: "rule: log_source_silent       severity: high     route: archive_mailbox". Option C why: "High alerts sent to an archive mailbox reach nobody who acts, so a silent log source goes unnoticed." |
| i2-5-7397fe38.0 | PASS | FAIL T4 (SHOULD): B (zero trust), C (allow list, earlier), D (segmentation, earlier) have item null | PASS | B: item i1-2-11f54fd8. C: item i2-5-c3f3ba2e. D: item i2-5-a7bcfccc. |
| i2-5-7397fe38.1 | PASS | PASS | PASS. T10: "Least privilege is the principle; permissions and ACLs are the mechanisms" | none |
| i2-5-7397fe38.2 | PASS (Microsoft "Local accounts": standard account to browse and send email) | PASS | PASS. T10: chapter step 2 | none |
| i2-5-7397fe38.3 | PASS | PASS | PASS. T10: decision row 7 | none |
| i2-5-7397fe38.4 | PASS | PASS | PASS. T10: "Least functionality ... applied through hardening" | none |

## Rubric gaps
- A why or explain that cites the exam list (i2-5-b8a28279.1): the review brief bans it, the rubric has no type for it.
- BEST without runner and edge (i2-5-c3f3ba2e.2): a pass 3 format rule with no rubric type.

## Short reason verdicts (bank/short.json)
- i2-5-b8a28279: TRUE. All four ids exist, sit on its child cards (ACL, permissions) and ask those decisions.
- i2-5-683f8625: TRUE. i1-3-e75812c9.3 (permit any rule) and .6 (stale entry) exist and ask those decisions.
- i2-5-05529a99: TRUE. i3-3-00111565.2, .8, i1-2-218c54fb.2, i1-2-0a8d33e2.3 exist and ask read versus change, separation of
  duties, rights through a role, authorization. Must stay true after the .1 and .2 rewrites (it does).
- i2-5-c3f3ba2e: TRUE. i1-3-e75812c9.0, .4, .5, i2-4-018cc75e.1, i2-4-c38bb400.8 exist and ask those decisions. Update the
  "old signed versions" wording to "pairing publisher and hash rules" after the .5 rewrite.
- i2-5-cd941dca: TRUE as written. After dropping .2, add "verifying devices were encrypted at setup is asked by
  i2-5-4942a7f7.2".
- i2-5-7397fe38: TRUE. All six ids exist and ask least privilege for those accounts.
- i2-5-62e91e64: TRUE for the named ids, but after dropping .1 it must say "forwarding logs off the host is asked by
  i2-4-00db4edb.8" and stop listing it as its own.
- i2-5-c983ca0e: TRUE for the named ids; after dropping .4 add "turning off an unused flawed feature is asked by
  i2-2-0ea4ef17.2 and i2-3-ad6a05c1.4".
- i2-5-a7bcfccc: needs a new line after the drops: "Asks what segmentation is, VLANs with no filtering and what zones
  leave open (i2-5-a7bcfccc.0, .2, .5); what segmentation limits is asked by i3-3-a3ea2955.1, filtering between servers
  on one subnet by i2-5-a9fb6900.3, limiting a worm's spread and vendor equipment on a flat network by
  i2-4-2b3c7b1d.3 and i2-2-7ed0784b.4."
- i2-5-14e52b8f: FALSE. It says "choosing to isolate a compromised host ... asked by i2-4-82e4104a.3", but that question
  asks horizontal privilege escalation (key "Horizontal privilege escalation"). Replace that id with i2-4-3a55667f.9
  (key "Isolate the server from the network"). After dropping .4, drop "forms of isolation" from the list; .0 asks it.
