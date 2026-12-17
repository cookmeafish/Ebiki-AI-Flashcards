# Bank 2.5, final re-read of the 7 changed questions (fresh reviewer)

## Scope
`dev/careers/sources/security-plus-sy0-701/bank/2-5.json` at commit 60d8302e2. Judged in full (MUST and SHOULD tiers,
T2 and T8 against the set and the earlier banks, a fact pass): i2-5-a7bcfccc.5, i2-5-62e91e64.3, i2-5-426252aa.3,
i2-5-b183af4f.1, i2-5-62e91e64.0, i2-5-a7bcfccc.2, i2-5-c983ca0e.6, plus the `bank/short.json` line for i2-5-a7bcfccc.
Judged by `bank-review-brief.md` (FIRST CHECK and tell rules), `bank-clarity-rubric.md` (T1 to T10),
`bank-writer-brief-2-5.md`, and the fixes asked in `bank-2-5-oversight.md` and `bank-2-5-round2-review.md`. Not opened:
`bank/t2/2-5.json`, writer notes.

T1 baseline: chapter `d2b.md` "## 2.5": the Scenario paragraphs of segmentation (infusion pumps, segmentation over air
gap), patching (VPN appliance, emergency patching), monitoring (breach found by a customer, monitoring over patching),
configuration enforcement (laptops with firewall off, enforcement over decommissioning), hardening overview (new web
server with defaults, hardening before exposure, monitoring closest wrong), separation comparison (lab controller, air
gap), upkeep comparison (remote desktop re-enabled after hardening, enforcement over hardening), the decision path rows
and the historian worked example. T2: key-word greps over every `bank/[0-9]-*.json` (separate hardware or switches,
prerequisites and skipped updates, factory or default credentials, reapply and drift, controls still working,
detective, VLAN).

## Sources read this run (passages relied on)
- Microsoft Learn, Policy CSP ADMX_GroupPolicy, CSE_Registry: "The 'Process even if the Group Policy objects haven't
  changed' option updates and reapplies the policies even if the policies haven't changed. ... However, you might want
  to update unchanged policies, such as reapplying a desired policy setting in case a user has changed it."
- CSRC glossary, Information Security Continuous Monitoring (NIST SP 800-137): "Maintaining ongoing awareness of
  information security, vulnerabilities, and threats to support organizational risk management"; the page's note says
  "continuous" means controls and risks are assessed often enough to support risk decisions. CNSSI 4009-2022
  (automated security monitoring): "Use of automated procedures to ensure security controls are not circumvented".
- CSRC glossary, intrusion detection system: NISTIR 7711 "Software that looks for suspicious activity and alerts
  administrators."; RFC 4949 via SP 800-82r3 "A security service that monitors and analyzes network or system events
  for the purpose of finding, ..." (no definition says it blocks).
- Microsoft Learn, Servicing stack updates: "Each cumulative update includes the changes and fixes from all previous
  updates." and "In rare occasions, a prerequisite servicing stack update might need to be released out of band to
  address an issue impacting systems installing the monthly cumulative update."
- CSRC glossary, VLAN (NIST SP 1800-15B): "A broadcast domain that is partitioned and isolated within a network at the
  data link layer." "A single physical local area network (LAN) can be logically partitioned into multiple,
  independent VLANs".
- NIST SP 800-53r5 IA-5 (csf.tools rendering): "Changing default authenticators prior to first use;" and "Default
  authentication credentials are often well known, easily discoverable, and present a significant risk."
- Not loaded: a Cisco VLAN security white paper (404); the CSRC VLAN entry above was the second source.

## Summary
- MUST fails: 5 of 7. i2-5-a7bcfccc.5 (T7), i2-5-62e91e64.3 (T7), i2-5-426252aa.3 (T5), i2-5-b183af4f.1 (T2),
  i2-5-c983ca0e.6 (T5, FIRST CHECK). Four of the five were made by the fix text itself (the oversight's replacement
  and option texts, round 2's added log line), so the fixes below change only what fails.
- SHOULD-only fails: 0.
- PASS all: i2-5-62e91e64.0. i2-5-a7bcfccc.2 passes pass 3 but has one fact FAIL in a why line.
- Fact FAILs: 1 (i2-5-a7bcfccc.2, an "only" with a real exception).
- WEAK: i2-5-a7bcfccc.5 (the "one wrong setting can join VLANs" claim rests on the stem and the explain; the source
  confirms VLANs are logical partitions of one physical LAN, not the misconfiguration risk), i2-5-b183af4f.1 (the "check
  its logs" half is the chapter's monitoring purpose, not a sentence any source or the chapter states for this case),
  i2-5-c983ca0e.6 (Microsoft confirms prerequisite updates exist but also that cumulative updates carry all earlier
  fixes; the chapter's "new patches may need old ones installed first" carries the rest; the hedge "often" keeps it true).
- Short line i2-5-a7bcfccc: PASS.

## Rows
id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix
---|---|---|---|---
i2-5-a7bcfccc.5 | PASS | FAIL T7 (MUST), FIRST CHECK. The stem names the risk as "one wrong setting on that switch"; decoy A says "on the same switch" and D "on that switch", so a reader with no security knowledge drops both because they stay on the device the auditor distrusts. Decoy C "Cut every link between the line and the office" is ruled out in plain words by "Production reports must still reach the office" (the option is written in everyday words, not as the term air gap, so no knowledge is needed). Only the key is left. T2 pass (grep: no other bank asks physical versus logical segments; i2-2-52b7c44c.4 is a different fact). T8 pass vs .2 (its key is decoy D here, clearly wrong in this scene). T1 pass. | WEAK. CSRC VLAN: "A single physical local area network (LAN) can be logically partitioned into multiple, independent VLANs" (VLANs share the physical LAN). T10: card "can be physical (separate hardware), logical (VLANs) or virtual"; chapter step 2. | Keep stem, ask and explain. Options: (A) "Split the controllers across more VLANs" (i2-5-a7bcfccc), why "More VLANs still run on the one shared switch whose setting worries the auditor." (B, key) "Put the controllers on separate network hardware behind a firewall" (i2-5-a7bcfccc), why "Separate hardware does not depend on the shared switch's settings, and the firewall still lets the reports through." (C) "Encrypt the reports sent from the line to the office" (i2-5-cd941dca, allowed at level 2), why "Encryption protects the reports' contents; it does not stop a wrong switch setting from joining the networks." (D) "Add filtering rules between the two VLANs" (i2-5-683f8625), why "The VLANs still share one switch, and one wrong setting there can join them around the rules." (The key drops "switches" so no stem word sits in the key alone.) Give it a blind solve.
i2-5-62e91e64.3 | PASS | FAIL T7 (MUST). The new decoy C "Its signatures were too old to catch a new attack" is contradicted by the stem ("raised an alert within minutes": it did catch it), and its own why says so; a non-expert drops it. With C gone, the key is the only option that says nothing was faulty, and it restates the stem (alerted, did not stop). D and A now pass as real faults a non-expert could believe. T2 note, not failed: i1-1-6e4e84fd.3 (an alarm that logs but locks nothing is detective) is near; this question asks to correct a belief about monitoring rather than classify a control, so the ask differs. T8: with .4 two detect versus prevent questions, inside the SHOULD limit. | PASS. CSRC IDS (NISTIR 7711): "looks for suspicious activity and alerts administrators"; no definition read says it blocks. T10: card "Detective, not preventive"; chapter "it does not stop an attack by itself". | Replace C with "Its alerts were routed to the wrong team" (item null), why "Routing affects how fast people respond; monitoring itself blocks nothing, preventive controls do." Nothing else.
i2-5-426252aa.3 | PASS | FAIL T5 (MUST), odd-one-out shape. Every decoy is a term with a qualifier ("Least privilege for staff", "Change approval for the timer", "Monitoring of each PC's settings") and the key alone is the bare card name, the shortest option. The writer's choice of the oversight alternative (monitoring decoy, level 1) is otherwise sound: monitoring (i2-5-62e91e64) and least privilege are taught before configuration enforcement, so C16 holds and T4 is met. T1 pass (the chapter's remote desktop drift scene is not kept; here a reapplied policy undoes a user change). T2 pass (i2-3-ad6a05c1.5 asks plan steps; no bank asks policy reapplication). T8 pass vs .0. | PASS. Microsoft CSP: "reapplying a desired policy setting in case a user has changed it." T10: chapter "Apply it automatically: group policy"; "Remediate automatically". | Key text "Configuration enforcement of the timer". Nothing else (it now shares the "term + of/for + object" form; "timer" also sits in decoy B).
i2-5-b183af4f.1 | PASS | FAIL T2 (MUST). The rewrite moved the scene to a device already live with factory credentials, which is the deciding fact of i2-2-d05d1d80.8 (cameras installed last year with factory logins, key "Change each camera's default login"), and decoy C "Update its firmware and leave the settings" with why "New firmware fixes code flaws; it leaves the factory password..." repeats d05d1d80.8's decoy "Apply the latest camera firmware" and its why. The timing contrast (A) and the baseline contrast (D) are new; the firmware contrast is not. T1 now passes (the chapter's scene is a server about to go live; this one is already live, with a different decision). | WEAK on the logs half. IA-5: "Changing default authenticators prior to first use"; "Default authentication credentials are often well known". T10: chapter "A common wrong order is putting the system on the network first and hardening it later, leaving a window when defaults are exposed." | Replace C with "Change its admin password now and leave the services on" (item i2-5-b183af4f; a wrong claim about the tested term, allowed; the default password card comes after this card, so not its id at level 1), why "The password is only one default; every factory service left on is still open to attack." This turns C into the overview's own decision (hardening covers the whole attack surface) and leaves no contrast d05d1d80.8 asks.
i2-5-62e91e64.0 | PASS | PASS. Round 2's SHOULD fix applied word for word: all four options are "Whether ..." observations of one form and length; decoys are things monitoring cannot see (disk readability, code before it runs, password strength). No stem; the key shares no distinctive word with the ask. Null items are fine (no option is a card front). T8 pass (no other 62e91e64 question asks control effectiveness). T2 pass (grep "still work", "effective": none on monitoring). | PASS. CSRC ISCM: "Maintaining ongoing awareness of information security, vulnerabilities, and threats"; CNSSI 4009: "ensure security controls are not circumvented". T10: chapter "Continuous monitoring also shows whether other controls still work as intended." | None.
i2-5-a7bcfccc.2 | FAIL (why of the DHCP decoy) | PASS. The plain-sense decoy is gone; "Give each of the VLANs its own DHCP server" is a real network change a non-network reader cannot rule out. The key is the plain meaning of what the chapter teaches (filter between VLANs), not a tell. T1 pass (the chapter's warning "VLANs but allowing all traffic" applied to a new scene, a general confusion). T2 pass (i3-3-a3ea2955.5 is a data segmentation framing). | Fact FAIL: the DHCP why "only filtering does" is an absolute with a real exception: VLANs are "partitioned and isolated ... at the data link layer" (CSRC VLAN), so with no routing between them no traffic crosses at all. T10: chapter "A VLAN alone is not a security boundary unless traffic between VLANs is filtered." | DHCP decoy why: "Separate address handouts do not stop traffic between VLANs; filtering at the device joining them does." Nothing else.
i2-5-c983ca0e.6 | PASS | FAIL T5 (MUST), FIRST CHECK. The line added in round 2, "The install log on each of the twelve ends with a missing prerequisite error", prints the verdict: with "those twelve skipped the last six monthly updates", a reader with no IT knowledge links "missing prerequisite" to the skipped updates, and only the key supplies them. The old SHOULD issue (only the key touches the skipped updates) is also still there. T2 pass (i2-4-2110785a.6 is an unknown program, not prerequisites). T8 pass vs .1 to .5. | WEAK (see summary). Microsoft: "a prerequisite servicing stack update might need to be released"; also "Each cumulative update includes the changes and fixes from all previous updates." T10: chapter "Skipping routine patches makes emergencies harder, because new patches may need old ones installed first." | Third stem sentence becomes "The install log on each of the twelve ends with the same error code." Replace "Restart the twelve and run the fix again" with "Run the fix first, then catch up on the six updates" (item null), why "The fix depends on the earlier updates, so it fails until they are in." Keep the other options. The skipped updates now touch two options, and only knowing that patches can build on earlier ones picks the order.

## Short reason
- `short.json` i2-5-a7bcfccc: PASS. Every named id exists: i2-5-a7bcfccc.0 (what segmentation is), .2 (VLANs with no
  filtering), .4 (microsegmentation for servers in one subnet), .5 (physical versus logical, true under the fix above
  too); i3-3-a3ea2955.1 ("What does data segmentation mainly reduce?", key "How much a single breach exposes"),
  i2-4-2b3c7b1d.3 (defenses against a worm's spread, key includes segmentation), i2-2-7ed0784b.4 (vendor HVAC
  controllers on a flat network, key "Isolate that equipment on its own segment"), i2-2-52b7c44c.4 (key "Isolation
  limits access; the flaws remain"). Each asks the decision the line states.

## Verdict: NOT YET
Five small fixes remain, each named above: one option swap each on a7bcfccc.5 (all four options), 62e91e64.3 (C),
426252aa.3 (key text), b183af4f.1 (C), and c983ca0e.6 (one stem sentence and one option), plus one why line on
a7bcfccc.2. After them a reviewer needs to read only those six questions, and a7bcfccc.5 and c983ca0e.6 need a blind
solve.
