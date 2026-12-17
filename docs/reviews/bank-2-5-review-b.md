# Bank 2.5 review b: round 1 (passes 1, 3 and fact pass 4)

## Scope
Reviewer b, fresh. Cards (52 questions): i2-5-426252aa (5), i2-5-decaf6ec (8), i2-5-b183af4f (3), i2-5-4942a7f7 (4),
i2-5-b497771e (5), i2-5-a9fb6900 (7), i2-5-3f5b5320 (6), i2-5-d4212de4 (5), i2-5-a552e057 (4), i2-5-af93322a (5).
Read: bank-review-brief.md, bank-clarity-rubric.md, bank-writer-brief-2-5.md, decisions-for-2-5.md (rows for 1.4, 2.2,
2.3, 2.4), the course cards, chapter d2b.md "## 2.5", the other 2.5 questions, and a key-word grep of bank/1-*, 2-*, 3-*.
Not opened: bank/t2/2-5.json, scratchpad, writer notes.

## Sources read this run (passages relied on)
- CSRC glossary, "purge" (SP 800-53r5 and SP 800-88r2): "A method of sanitization that applies physical or logical
  techniques that render Target Data recovery infeasible using state of the art laboratory techniques."
- CSRC glossary, "clear" (SP 800-88r2): "applies logical techniques to sanitize data in all user-addressable storage
  locations for protection against simple, non-invasive data recovery techniques".
- Microsoft Learn, BitLocker recovery overview: recovery is caused by "Upgrading the motherboard to a new one with a new
  TPM"; "The preferred backup methodology in an organization is to automatically store BitLocker recovery information in
  a central location"; recovery passwords should be "stored securely, separate from the devices they protect".
- Microsoft Learn, Windows Firewall: default is to "block all incoming traffic, unless solicited or matching a rule" and
  "allow all outgoing traffic, unless matching a rule"; the public profile "is designed with higher security in mind";
  the firewall filters "by many properties, such as IP addresses, ports, or program paths".
- Microsoft Learn, Defender for Endpoint EDR overview: "Defender for Endpoint detection is not intended to be an auditing
  or logging solution that records every operation or activity that happens on a given endpoint"; it collects "process
  information, network activities ... registry and file system changes".
- Tried and NOT read: NIST SP 800-94 (PDF not extractable here) and CSRC HIPS/anomaly pages (HTTP 503). Facts that rest
  on them are marked WEAK (chapter only).

Chapter 2.5 items listed for T1 (Scenario paragraphs and examples on these cards): enforcement (laptops with firewall
off and USB on, corrected automatically); posture mini-example; upkeep comparison (remote desktop re-enabled months
after hardening, detected and reversed by enforcement); decommissioning (200 laptops sold, payroll files recovered);
hardening (new web server with defaults before internet); encryption hardening (stolen BitLocker laptop); EDR (fileless
PowerShell attack, see process chains); host firewall (flat network, workstations must refuse file sharing from each
other; card example: laptop on public Wi-Fi blocks inbound file sharing); HIPS (stop a process modifying protected
binaries or loading an unsigned driver); host defense comparison (alert but no block on system folder changes);
disabling ports (Telnet, FTP, web admin on a file server); default passwords (warehouse cameras flooding a target);
removal of software (laptops with support tool, trials, game); decision path rows 1 to 11.

## Summary
- MUST fails: 18 of 52 (35%). Types: T2 x8, T7 x9, T5 x3, T8 x3, T6 x1 (several questions carry more than one).
- SHOULD-only fails: 3 (a9fb6900.2 T7, a9fb6900.6 T7, 3f5b5320.2 T1).
- Fact FAIL: 1 (decaf6ec.4, a why line states as always true what holds for some purge methods only).
- Fact WEAK (chapter only, primary source not read this run): 3f5b5320.4, 3f5b5320.5 (anomaly detection raises more false
  positives), 426252aa.3 (group policy reapplies settings on a schedule).
- Batch is well over the 10% MUST target. Main causes: five decisions already asked in 1.4, 2.2, 2.3 or elsewhere in 2.5
  (several of which the cards' own short reasons name), and decoys a reader rules out from the stem.

## Flag verdicts (my cards)
- i2-5-4942a7f7.0: upheld. B "instead of encryption" and C "without encryption" negate the topic; A is a policy. T7 MUST.
- i2-5-4942a7f7.3: upheld. Only the two keys say "encryption"; also repeats .0's decision (T8). Drop.
- i2-5-b497771e.4: upheld. Key is the one moderate claim beside "only"/"every" absolutes. T7 MUST.
- i2-5-a552e057.0: B upheld (the opposite of a change, ruled out by the ask: T7 MUST). "B echoes the card name": the
  key, not B, carries "password"; logged under Rubric gaps, not counted.
- i2-5-a9fb6900.3: upheld. "the company's network firewall sits between the subnet and the rest of the network" only
  rules out D. Worse: i2-5-a7bcfccc.4 asks the same scene and deciding fact (database on one subnet accepting only the
  web tier) with key "Microsegmentation rules on the database server". T2 MUST; drop.
- i2-5-a9fb6900.5: not upheld. Rule 3 (allow all outbound) is the Windows default ("allow all outgoing traffic, unless
  matching a rule") and the chapter's usual desktop default; only rule 1 exposes the laptop. One defensible answer.
- i2-5-decaf6ec.4: not upheld as a key problem. Purge is right: clear protects only "against simple, non-invasive data
  recovery", and drives leaving for resale with member data need protection against lab recovery; destroy is ruled out
  by the working-drive requirement, which only a knowing reader maps. The B why line has a fact fault (see row).

## Rows
id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix
---|---|---|---|---
i2-5-426252aa.0 | PASS | PASS | PASS. Chapter: "keeps systems matching an approved secure baseline configuration and corrects or blocks systems that drift" | none
i2-5-426252aa.1 | PASS | PASS | PASS. Chapter: "a documented, reviewed set of settings for a type of system that changes only through change control" | none
i2-5-426252aa.2 | PASS | FAIL T2 (MUST), T8 (MUST), T1 (SHOULD) | PASS. Chapter: "catches unauthorized changes, which may also be attacker activity" | Drop. Same deciding fact (setting changes found and reversed against a baseline) as i2-3-ad6a05c1.5 and as sibling .3; the scene also retells the chapter's "re-enabled remote desktop, detected and reversed" comparison scenario. Short line: see below.
i2-5-426252aa.3 | PASS | PASS (with .2 dropped) | WEAK (group policy reapply on a schedule: chapter lists "group policy" as an apply tool; no primary source read) | none
i2-5-426252aa.4 | PASS | PASS | PASS. Chapter: "A secure baseline is the output of hardening decisions and the input to configuration enforcement" | none
i2-5-b183af4f.0 | PASS | PASS | PASS. Chapter: "smallest practical attack surface" | none
i2-5-b183af4f.1 | PASS | FAIL T7 (MUST): "After a week of normal use" and "Once monitoring flags an attack" are ruled out by common sense; a reader with no security picks "before" | PASS. Chapter: "A common wrong order is putting the system on the network first and hardening it later" | Stem: "A network engineer at a regional dairy unpacks a new branch router with every factory setting. His plan: connect it to the live network today so its newest firmware downloads, then change the factory admin password and turn off unused services at next week's maintenance window." Ask: "What should the engineer change in this plan?" Options: A* "Change the defaults and turn off unused services before it connects" [i2-5-b183af4f], why "Hardening before connection leaves no window in which the factory defaults are exposed; firmware can follow."; B "Add the router to log monitoring before it connects" [i2-5-62e91e64], why "Monitoring would report an attack on the defaults; it does not remove them."; C "Run a configuration enforcement check after next week's window" [i2-5-426252aa], why "Enforcement keeps an approved baseline; until the defaults change there is no hardened baseline to keep, and the week of exposure stays."; D "Download the firmware first, as planned, and keep the rest of the plan" [i2-5-c983ca0e], why "New firmware fixes code flaws; it leaves the factory password and the unused services exposed for a week."
i2-5-b183af4f.2 | PASS | PASS | PASS. Chapter: "Hardening reduces but does not remove risk, so detection still matters" | none
i2-5-decaf6ec.0 | PASS | PASS | PASS. Card: "removing them from service, wiping or destroying data and storage, and updating inventories and access" | none
i2-5-decaf6ec.1 | PASS | PASS | PASS. Card: "Prevents data leaks from discarded hardware" | none
i2-5-decaf6ec.2 | PASS | PASS | PASS. Chapter: "'zombie' servers nobody owns are prime targets because nobody patches them" (generic, not a concrete scenario) | none
i2-5-decaf6ec.3 | PASS | PASS | PASS. Chapter: "Deleting files or quick formatting is not sanitization" | none
i2-5-decaf6ec.4 | FAIL: B why "Purging defeats even laboratory recovery and leaves the drive usable" states as always true what holds for some purge methods only (purge "applies physical or logical techniques", CSRC/SP 800-88r2; physical ones need not leave the drive usable) | PASS | FAIL as above; key itself PASS. Chapter: "purge (techniques that defeat even laboratory recovery, such as device sanitize commands or cryptographic erase)" | B why: "Purge methods such as a drive's own sanitize command defeat even laboratory recovery and can leave the drive usable, which fits sensitive data on drives that will be resold." Explain second sentence: "Sensitive data on drives that must stay usable calls for a purge method that keeps the drive working."
i2-5-decaf6ec.5 | PASS | FAIL T5 (MUST): odd-one-out. Lines 1 to 3 report actions done ("purged", "archived", "deleted"); line 4 alone reports something left as it was ("enabled, password unchanged"), so a reader with no security picks it | PASS. Chapter: "Disable or delete service accounts, keys and certificates tied to it" | Artifact lines: "drives: purged, certificate of sanitization filed" / "payroll records: kept unchanged on the archive server for 7 years, as the retention rule requires" / "DNS name payroll-old.example: deleted" / "service account svc_payroll_old: password rotated, account still enabled". Line 2 why: "Keeping records unchanged for the retention period is part of retiring a system correctly." Line 4 why: "Accounts tied to a retired system should be disabled or deleted; a new password still leaves an enabled account someone can sign in with."
i2-5-decaf6ec.6 | PASS | PASS | PASS. Chapter step 1: "Confirm the system is no longer needed and that data is migrated or retained as required" | none
i2-5-decaf6ec.7 | PASS | PASS | PASS. Chapter: "Cryptographic erase works by destroying the keys of data that was encrypted ... especially for cloud storage where physical media cannot be reached" | none
i2-5-4942a7f7.0 | PASS | FAIL T7 (MUST), T5 (MUST): B and C say "instead of" / "without" encryption and A is a policy, so the key is the only device encryption option | PASS. Chapter: "this hardening step is the per-device configuration that carries it out" | Keep A and D. B: "Encrypting chosen fields inside one database table" [i1-4-415b3a42], why "Choosing which fields a database encrypts is an encryption level for data, not a setting turned on for each device." C: "Encrypting backup sets before they go off site" [i3-4-95d90355], why "Encrypting backups protects copies kept elsewhere; the hardening step configures encryption on each device itself."
i2-5-4942a7f7.1 | PASS (Microsoft: recovery after "Upgrading the motherboard to a new one with a new TPM"; central storage "separate from the devices they protect") | FAIL T2 (MUST): the deciding fact (a recovery copy of a key kept centrally lets the data be opened when the normal key is gone) is asked by i1-4-6f2d42bd.4 and .6 (key escrow) | PASS (chapter step 2) | Drop. Add i1-4-6f2d42bd.4 to the short line.
i2-5-4942a7f7.2 | PASS | FAIL T5 (MUST): the key restates the stem ("never encrypted when they were set up" / "skipped at setup"); T7 (MUST): A and C are contradicted by the stem (never encrypted; the officer reads the policy); T8 (MUST): policy vs per-device step is .0's decision | PASS | Drop.
i2-5-4942a7f7.3 | PASS | FAIL T5 (MUST): only the keys carry "encryption"/"Encrypted"; T8 (MUST): same keys as .0 (disk plus protocol encryption) | PASS | Drop.
i2-5-b497771e.0 | PASS | PASS | PASS. Card: "Installing security software such as antivirus, anti-malware or EDR on each device" | none
i2-5-b497771e.1 | PASS | FAIL T2 (MUST): behavior detection as what EDR adds over signatures is the deciding fact of i2-3-61f00942.2 and i2-4-c38bb400.1, as this card's own short line says | PASS | Drop.
i2-5-b497771e.2 | PASS | PASS | PASS. Card: "covers servers, laptops and mobile devices" | none
i2-5-b497771e.3 | PASS | PASS | PASS. Chapter: "EDR keeps a timeline of activity so analysts can see how an attack started" | none
i2-5-b497771e.4 | PASS (Microsoft: "not intended to be an auditing or logging solution that records every operation") | FAIL T7 (MUST): key is the one moderate claim; A and B say "only", D says "every" | PASS. Chapter: "EDR is not a full audit log of every event" | Options: A "It records network traffic in full, so export that for the case" [i2-5-b497771e], why "EDR records processes, files and registry changes as well as connections, and does not capture all traffic."; B "It records process, file and connection activity, so export its timeline as the full record" [i2-5-b497771e], why "The timeline is detailed, but it is selected activity, not every event."; C* "It records selected activity, so pair it with the device's own logs" [i2-5-b497771e], why "EDR records processes, connections and file changes but is not a full audit log, so the system's own logs fill the gaps."; D "It records events only after an alert, so it holds little before the incident" [i2-5-b497771e], why "EDR keeps activity whether or not an alert fired."
i2-5-a9fb6900.0 | PASS | PASS | PASS. Card: "controls traffic in and out of that host, regardless of the network it is on" | none
i2-5-a9fb6900.1 | PASS | PASS | PASS. Chapter: "A host firewall filters traffic; it does not inspect behavior on the host" | none
i2-5-a9fb6900.2 | PASS | FAIL T7 (SHOULD): A (agency router ACL) and C (office segmentation) are plainly irrelevant at a patient's home | PASS (Microsoft default blocks unsolicited inbound) | A: "A HIPS on each laptop" [i2-5-3f5b5320], why "A HIPS blocks attack activity on the host; refusing connections by address and port is the firewall's job." C: "Monitoring of each laptop's logs" [i2-5-62e91e64], why "Monitoring would record the connections; it does not refuse them."
i2-5-a9fb6900.3 | PASS | FAIL T2 (MUST) with i2-5-a7bcfccc.4; T7 (MUST): the network firewall sentence only rules out D; T1 (SHOULD): chapter flat-network scenario | PASS | Drop. Short line: six decisions.
i2-5-a9fb6900.4 | PASS (Microsoft default "allow all outgoing traffic") | PASS | PASS. Chapter: "Optionally restrict outbound traffic for servers so only expected connections leave" | none
i2-5-a9fb6900.5 | PASS | PASS (flag not upheld) | PASS. Chapter: "stricter rules on public networks"; Microsoft public profile "designed with higher security in mind" | none
i2-5-a9fb6900.6 | PASS | FAIL T7 (SHOULD): the tax application is a stem fact only the key touches; B ("leave the firewall off") and C (a reminder) are weak | PASS. Chapter: "Manage rules centrally so users cannot loosen them" | B: "Turn the firewall off only on laptops that run the tax tool" [i2-5-a9fb6900], why "Those laptops then have no filtering at all; a rule for the tool fixes the problem without that gap." C: "Let help desk staff add their own rule for the tax tool on each laptop" [i2-5-a9fb6900], why "Local rules keep staff able to loosen the firewall, and each laptop drifts its own way."
i2-5-3f5b5320.0 | PASS | PASS | PASS. Card: "watches system and network activity for attacks and actively blocks them" | none
i2-5-3f5b5320.1 | PASS | PASS | PASS. Card: "Prevention (blocks), unlike HIDS which only detects and alerts" | none
i2-5-3f5b5320.2 | PASS | FAIL T1 (SHOULD): keeps the chapter HIPS scenario (stop a host change automatically as it is tried) with only the change renamed | PASS | Stem: "A security analyst at a grocery chain learns that attackers abuse an approved maintenance program on the point of sale servers to add tasks to the startup list. She wants each such change stopped at the moment it is tried." Replace B with "An application allow list on the servers" [i2-5-c3f3ba2e], why "The program doing this is already approved, so an allow list lets it run; a HIPS watches what it does." Key why: "A HIPS watches host activity, such as an approved program changing startup settings, and blocks the change as it happens."
i2-5-3f5b5320.3 | PASS | PASS | PASS. Chapter: "A host firewall does not look at what processes do once traffic is allowed" | none
i2-5-3f5b5320.4 | PASS | FAIL T7 (MUST): given the stated fear of blocking, C (prevention on everywhere at once) and D (untuned anomaly blocking) are ruled out by the stem | WEAK (D why: anomaly rules raise more false positives; chapter only) | Options: A "Turn prevention on for one server, then for all 200 the next day" [i2-5-3f5b5320], why "One day on one server is a short test; untuned rules can still block booking work across all 200."; C "Use signature rules only, with prevention on from the start" [i2-5-3f5b5320], why "Signatures alone still block whatever the untuned rules match, and drop the anomaly coverage."; D "Run a HIDS beside it for a month, then turn prevention on" [i2-5-3f5b5320], why "Watching with a separate HIDS does not tune the HIPS's own rules before they block." Keep B as key.
i2-5-3f5b5320.5 | PASS | FAIL T6 (MUST): "matched no known attack pattern" only rules out D; T7 (MUST): the stem says a HIPS made the block, which rules out A and B | WEAK (anomaly detection catches new attacks but blocks new legitimate programs more often; chapter only) | Stem: "A security analyst at a university finds that a HIPS blocked a newly released grading program the first time it ran on a lab PC. Staff must use the program every day from tomorrow." Ask: "What should the analyst do?" A* "Tune the anomaly rules to allow the program, keeping them on" [i2-5-3f5b5320], why "New legitimate programs differ from the learned normal behavior; tuning keeps anomaly detection for real new attacks."; B "Turn off anomaly detection and keep signatures only" [i2-5-3f5b5320], why "Signatures miss new attacks; dropping anomaly rules loses that coverage on every PC."; C "Switch the HIPS to detect-only on every PC" [i2-5-3f5b5320], why "That ends blocking everywhere to fix one false positive."; D "Replace the HIPS with an application allow list" [i2-5-c3f3ba2e], why "An allow list controls which programs run; it does not watch what approved programs do." Explain: "Anomaly detection catches some new attacks, but it also blocks new legitimate programs; the fix is tuning, not turning it off."
i2-5-d4212de4.0 | PASS | PASS | PASS. Card: "Turning off network ports, services and protocols that are not needed" | none
i2-5-d4212de4.1 | PASS | FAIL T2 (MUST): disable an unused service (i2-2-0ea4ef17.2) and a block leaves the flaw (i2-2-0ea4ef17.5), both named in this card's own short line | PASS | Drop.
i2-5-d4212de4.2 | PASS | FAIL T2 (MUST): turning off an old insecure protocol while a secure one does the job is i1-4-bc32a6d5.5; plaintext management passwords on the wire is i1-4-bc32a6d5.6 | PASS | Drop; add i1-4-bc32a6d5.5 to the short line.
i2-5-d4212de4.3 | PASS | PASS | PASS. Chapter step 6: "Rescan to confirm" | none
i2-5-d4212de4.4 | PASS | FAIL T7 (MUST): A and C (disable or remove the file sharing service) are contradicted by the stem, which needs it running | PASS. Chapter: "an access control list (ACL) controls who may reach the services that remain" | A: "Moving the service to an unusual port number" [i2-5-d4212de4], why "A new port hides the service from casual scans; every subnet can still reach it." C: "Monitoring of connections to the share" [i2-5-62e91e64], why "Monitoring records who connects; it does not refuse other subnets."
i2-5-a552e057.0 | PASS | FAIL T7 (MUST): B "Logins left as the vendor shipped them" is the opposite of a change and ruled out by the ask | PASS. Card: "Replacing factory-set default passwords ... with strong unique ones at installation" | Key: "Replacing the vendor's factory logins with unique ones at setup". B: "Limiting which hosts may reach a device's admin login" [i2-5-683f8625], why "Deciding who may reach the login is an access control list; the factory password still works for anyone who can reach it."
i2-5-a552e057.1 | PASS | PASS | PASS. Chapter step 3: "Use a unique password per device, stored in a password manager" | none
i2-5-a552e057.2 | PASS | PASS | PASS. Chapter step 4: "Disable or rename default admin and guest accounts" | none
i2-5-a552e057.3 | PASS | PASS | PASS. Chapter step 5: "Scan regularly for devices still accepting default credentials" | none
i2-5-af93322a.0 | PASS | PASS | PASS. Card: "Uninstalling applications, services and features a system does not need" | none
i2-5-af93322a.1 | PASS | FAIL T7 (MUST): "none of them on any PC at any point" rules out every decoy for a reader with no security | PASS. Chapter step 4: "Build new systems from a minimal, hardened image so extras never appear" | Stem: "A desktop lead at a call center will roll out 500 new PCs. The vendor's standard build adds a music app, a weather widget and a photo editor. On the last rollout, technicians removed such extras by hand after setup, and an audit later found them on about 40 PCs." Ask: "Which approach BEST keeps the extras off the new PCs?" Keep options; edge: "Removal by hand after setup missed PCs last time; an image without the extras never installs them, so nothing is left to miss."
i2-5-af93322a.2 | PASS | PASS | PASS. Chapter: "An application allow list stops unapproved programs from running; removal takes them off the system entirely" | none
i2-5-af93322a.3 | PASS | FAIL T2 (MUST): a stopped or blocked service leaves the flawed code, so the flaw remains, is i2-2-0ea4ef17.5; with .2 it is also a third question on "only removal removes the code" (T8 SHOULD) | PASS | Drop.
i2-5-af93322a.4 | PASS | PASS | PASS. Chapter step 3: "disable optional features (for example macros or plug-ins) that the role does not use" | none

## Short-reason verdicts (bank/short.json)
- i2-5-426252aa: true, ids exist and ask those decisions. After dropping .2 (4 questions): "Its decisions are kept to
  four because the rest are asked earlier: secure baselines checked automatically against drift by i2-3-ad6a05c1.5, one
  baseline enforced across two clouds by i3-4-08d9118e.3, and a failed device health check read by i1-2-11f54fd8.8; its
  decisions are asked by i2-3-ad6a05c1.5, i3-4-08d9118e.3 and i1-2-11f54fd8.8."
- i2-5-b183af4f: ids exist and are child cards of the overview; PASS by the T2 overview rule.
- i2-5-4942a7f7: true, ids exist. After drops (1 question): append "a recovery copy of a key kept centrally by
  i1-4-6f2d42bd.4" to the list and to the "asked by" ids.
- i2-5-b497771e: true, ids exist. Unchanged wording fits better once .1 is dropped (it then no longer contradicts it).
- i2-5-d4212de4: true, ids exist. After drops (3 questions): append "turning off an old protocol while a secure one does
  the job by i1-4-bc32a6d5.5" and that id to "asked by".
- i2-5-a552e057: true, ids exist (d05d1d80.0, .3, .6, .8 checked).
- i2-5-af93322a: true, ids exist. After dropping .3, append "a closed port that leaves the flaw by i2-2-0ea4ef17.5" and
  that id.
- i2-5-3f5b5320: true; ids are its own siblings and ask those splits.
- i2-5-a9fb6900: must change after dropping .3: "A host-based firewall has six distinct decisions (what it is, what it
  does not do, off-site laptops, outbound rules, profile rules, central management); traffic inside one subnet is asked
  by i2-5-a7bcfccc.4, and a seventh would repeat the profile reading of i2-5-a9fb6900.5 or the travel point of
  i2-5-a9fb6900.2."
- i2-5-decaf6ec: true; ids are its own siblings.

## Rubric gaps (not counted)
- Definition keys that carry the term's own word or a synonym alone (a552e057.0 "passwords", d4212de4.0 "Turning off"
  for disabling): the tell rule and the "plain meaning of the term" exemption point different ways.
- The overview rule says "may go to 3, with no level 1 mix"; b183af4f has two level 1 questions. Unclear whether that
  breaks it.
