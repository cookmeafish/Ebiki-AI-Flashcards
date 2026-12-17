# Bank 2.5, round 3 review (passes 1, 3 and fact pass 4), fresh reviewer

## Scope
`dev/careers/sources/security-plus-sy0-701/bank/2-5.json` at commit 17c75253c, the 11 questions rewritten after
round 2: i2-5-14e52b8f.2, i2-5-426252aa.3, i2-5-4942a7f7.0, i2-5-62e91e64.4, i2-5-a7bcfccc.5, i2-5-a9fb6900.6,
i2-5-b183af4f.1, i2-5-b8a28279.1, i2-5-cd941dca.1, i2-5-decaf6ec.5, i2-5-a9fb6900.1. Each read against the rest of
its card, the whole 2.5 set and a key-word grep of every `bank/1-*`, `2-*`, `3-*` file (T2, T8). Also the
`bank/shared.json` entry for i2-5-cd941dca and the `bank/short.json` lines for i2-5-05529a99 and i2-5-c983ca0e.
Judged by `bank-review-brief.md` (tell rules), `bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD) and
`bank-writer-brief-2-5.md`. Not opened: `bank/t2/2-5.json`, earlier review logs, writer notes.

## Sources read this run (passages relied on)
- Chapter `public/careers/security-plus-sy0-701/knowledge/d2b.md`, "## 2.5" (Scenario paragraphs, decision path and
  comparison tables listed before judging T1).
- Course cards i2-5-14e52b8f, 426252aa, 4942a7f7, 62e91e64, a7bcfccc, a9fb6900, b183af4f, b8a28279, cd941dca,
  decaf6ec, 05529a99, c983ca0e, i1-4-75d0df84, i1-4-415b3a42.
- CSRC glossary, air gap (CNSSI 4009-2022 from RFC 4949): "they are not connected physically and ... any logical
  connection is not automated (i.e., data is transferred through the interface only manually, under human control)."
- NIST SP 800-53r5 SI-3 discussion (read via the csf.tools rendering of the NIST text): "Malicious code can be
  inserted into systems in a variety of ways, including by electronic mail, the world-wide web, and portable storage
  devices."
- NIST SP 800-53r5 IA-5 (same rendering): "Changing default authenticators prior to first use;" and "Default
  authentication credentials are often well known, easily discoverable, and present a significant risk."
- NIST SP 800-53r5 AC-2 (same rendering): AC-2(3) disable accounts when they "Are no longer associated with a user or
  individual;"; discussion: disabling when "shared/group, emergency, or temporary accounts are no longer required".
- CSRC glossary, access control list (NISTIR 5153): "A list of entities, together with their access rights, that are
  authorized to have access to a resource."
- Microsoft Learn, Group Policy processing: "During a policy refresh, by default, a client-side extension reapplies
  policy settings only if it detects a change to one of its GPOs or to its list of GPOs."
- Microsoft Learn, EDR in block mode: "When EDR in block mode is turned on, and a malicious artifact is detected,
  Defender for Endpoint remediates that artifact." and "EDR in block mode allows Microsoft Defender Antivirus to take
  actions on post-breach, behavioral EDR detections."
- Microsoft Learn, Windows Firewall rules: "an administrator or user may choose to add a rule to accommodate a
  program"; "The rule-merging policy settings either allow or prevent local administrators from creating their own
  firewall rules in addition to those rules obtained from CSP or GPO."; "Local Group Policy firewall rules and settings
  are applied even when rule merging is disabled through MDM or Group Policy ... Only users with local administrator
  privileges can access these tools."
- OWASP Key Management Cheat Sheet: "Revoke compromised keys promptly and stop using them to protect new data." and
  "Replacing a DEK for existing ciphertext requires re-encrypting that data." It does not address departing staff.
- Did not load: NIST SP 800-57 Part 1 r5 PDF (no text could be extracted here), a PCI SSC segmentation page (404),
  NIST SP 800-53r5 SC-7 (loaded, but says nothing on audit scope).

## Summary
- MUST fails: 4 of 11 (36%): i2-5-14e52b8f.2 (T7), i2-5-a7bcfccc.5 (T2, T5), i2-5-a9fb6900.1 (T7),
  i2-5-decaf6ec.5 (T5). Above the 10% target.
- SHOULD-only fails: 2 (i2-5-426252aa.3 T7 SHOULD; i2-5-b183af4f.1 T1 SHOULD and T7 SHOULD).
- Fact FAIL: 1 (i2-5-a9fb6900.6, absolute in why, edge and explain that a Microsoft source qualifies).
- WEAK (chapter or card only): i2-5-a7bcfccc.5 (audit scope; moot after the fix), i2-5-62e91e64.4 (SIEM why line),
  i2-5-4942a7f7.0 (per-device encryption as the hardening definition).
- No round 1 blind-solve flag applies to these rewritten versions except i2-5-4942a7f7.0 (A and D "without/instead
  of"): resolved, the rewrite has no such wording; the hashing decoy is the only non-encryption option but is a real
  neighbor, not a tell.

## Rows
id | p1 | p3 (type, tier) | p4 + T10 | exact fix
---|---|---|---|---
i2-5-14e52b8f.2 | PASS | FAIL T7 (MUST): the decoy "A separate VLAN for the tallying computers" is ruled out by the stem ("no network connection at all"); its own why says so. Also T7 (SHOULD): the stem's one stressed fact (USB sticks) is touched only by the key. T1 pass (chapter air gap scenario kept with a DIFFERENT decision; its common confusion on media applied to a new scene). T2 pass (2.2 removable media rows ask device control and autorun, not scanning for an air gapped system). | PASS. SI-3 discussion ("portable storage devices") and CSRC air gap definition (manual transfer); chapter "An air gap is not immune: removable media and insiders can still carry malware across". T10: taught in the chapter. | Replace option "A separate VLAN for the tallying computers" with "Encrypting each USB stick the technician carries" (item null), why: "Encryption keeps the stick's contents private; malware copied onto it still arrives and runs." Optionally replace "Stronger passwords on each computer" with "A log of which technician brought each stick" (item i2-5-62e91e64), why: "A log records who brought media in; it does not catch malware on it."
i2-5-426252aa.3 | PASS | PASS on MUST. FAIL T7 (SHOULD): "An antivirus scan of each PC" is off scene (nothing in a screen lock timer invites it), so the choice is among three. T8 pass (least privilege decoy tests a different confusion than the .0 definition). T2: closest i2-3-ad6a05c1.5 (plan steps against drift); this asks to name the control from the reapply mechanism, a different decision. | PASS. Microsoft: by default a refresh "reapplies policy settings only if it detects a change", so the stem's "applied again at every refresh, even when it has not changed" is accurate. | Replace "An antivirus scan of each PC" with "Hardening of each PC" (item i2-5-b183af4f), why: "Hardening chooses and applies the secure settings at build; putting a setting back after a user changes it, at every refresh, is keeping that baseline, which is enforcement."
i2-5-4942a7f7.0 | PASS | PASS. Sibling definitions in their own domain words; no echo of "hardening" or "technique" in any option; hashing decoy is a real neighbor. Only question on the card (shared with i1-4-75d0df84). | WEAK: per-device disk and protocol encryption as the hardening definition rests on the card and chapter (no primary hardening guide loaded). T10 pass. | None required.
i2-5-62e91e64.4 | PASS | PASS. Decoys are real neighbors (host firewall, SIEM, faster human response); "blocking" also appears in a decoy (SIEM blocks), "alert" in a decoy. T8: with .3 two questions on detect vs prevent, within the SHOULD limit. T2: i2-5-3f5b5320.4 (HIPS detect-only first) is the opposite requirement on another card. | PASS on the key: Microsoft EDR in block mode "remediates that artifact". WEAK: the SIEM why "it does not stop a process on the PC" is chapter-supported only; automated response can be built on a SIEM. | Optional why for the SIEM decoy: "Raising the severity changes how the alert is ranked; the SIEM still only collects and alerts unless an automated response is built for it."
i2-5-a7bcfccc.5 | PASS | FAIL T2 (MUST): key "An audit of the records now covers far fewer systems" is the deciding fact of i3-3-a3ea2955.3 (segmentation shrinks the yearly records audit). FAIL T5 (MUST): "scheduling" (stem) appears in the key "The records can still be attacked through the scheduling app" alone. Explain names phishing, which no option or scene has (T3, minor). | WEAK on key 1 (audit scope is chapter only; "far fewer" is a quantity the stem does not give). Key 2 PASS (chapter: "an attack that travels through an allowed flow still arrives"). | Make it pick 1. Ask: "Which statement about the new zones is accurate?" Drop the audit option. Options: key "The records can still be attacked through the scheduling app" (unchanged why); "The scheduling app's traffic into the zone is now encrypted" (why unchanged); "Known flaws on the records servers are now fixed"; "Malware already on a records server has been removed". Explain: "Segmentation limits reach: systems outside the allowed flows cannot get to the records zone. It does not fix flaws, encrypt traffic or remove malware, and an attack that travels through an allowed flow still arrives."
i2-5-a9fb6900.6 | FAIL | PASS. BEST with runner (local rule) and edge; decoys real; no echo. | FAIL: the why "Central rules stop staff loosening the firewall", the edge "only central rules stop staff loosening or turning off the firewall again" and the explain "Rules managed centrally keep users from loosening them" are absolutes Microsoft qualifies: "Local Group Policy firewall rules and settings are applied even when rule merging is disabled ... Only users with local administrator privileges can access these tools" (help desk staff usually are local admins). T10 pass (chapter: "Manage rules centrally so users cannot loosen them"). | Key why: "Central rules keep the firewall on and the tax tool's rule in place on every laptop, and can refuse rules staff add locally." Edge: "A local rule would let the tax tool connect, but central rules are what keep the firewall turned on and every laptop alike." Explain: "Disabling the firewall to fix an application problem is a classic weakening of hardening. Rules and settings managed centrally keep the firewall on and make it much harder for staff to loosen it."
i2-5-b183af4f.1 | PASS | PASS on MUST. FAIL T1 (SHOULD): the chapter's hardening Scenario (a new web server about to go live with default services and the vendor password; answer harden before exposure; monitoring the closest wrong) is kept with its decision and even its closest wrong answer; only the device and the firmware twist change. FAIL T7 (SHOULD): "Keep the plan: firmware first, hardening next week" does not answer "What should the engineer change in this plan?". T2 pass vs i2-2-d05d1d80.6 (change factory passwords at setup, not the order against first connection). | PASS. IA-5 "Changing default authenticators prior to first use"; chapter "A common wrong order is putting the system on the network first". | Change the decision away from the chapter scenario: stem "... The router went live on the branch network last week with its factory admin password and every factory service still on." Ask "What should the engineer do now?" Key "Change its defaults now and check its logs for misuse" (why: "Every day the defaults stay they can be used; the logs show whether they already were."). Decoys: "Wait for next month's maintenance window to harden it" (i2-5-b183af4f), "Update its firmware and leave the settings" (i2-5-c983ca0e), "Add it to configuration enforcement as it is" (i2-5-426252aa, why: "Enforcement would keep the factory settings as the baseline"). If the current scene is kept, at least replace "Keep the plan ..." with "Load the firmware from a file before it connects" (i2-5-c983ca0e), why: "The firmware is current, but the factory password and services are still exposed for a week."
i2-5-b8a28279.1 | PASS | PASS. The stem describes the mechanism and asks the tools (not a tell); decoys are pairs of tools of sibling mitigations in the same form; the prior "ACLs" echo of "access control" is gone (stem avoids the term). Overview card: the tools it is made of are its own content, not a child's decision. Two definitions on the card (.0, .1), at the limit. | PASS. CSRC glossary ACL: "A list of entities, together with their access rights". Card: "using access control lists and permissions". | None.
i2-5-cd941dca.1 | PASS | PASS. "key" appears in the key and in a decoy; the access decoys are the chapter's own confusion (access control vs encryption). Note (not a fail): a knowing reader may say his rights should be removed too; the why for that decoy rests on "if he has a copy", which the stem does not show. T2 pass: no question in 1.x to 3.x asks rotation after someone who knew a key leaves (i1-4-bcc5302a.7 asks why old data still opens after rotation). | PASS. OWASP: "Revoke compromised keys promptly"; "Replacing a DEK for existing ciphertext requires re-encrypting that data." Treating a departed insider's known key as compromised is the chapter's rule ("Encryption is only as strong as the protection of its keys"); no source read names departures. | Optional SHOULD polish that makes the access decoys clearly partial: add to the stem "Copies of the archive also sit on backup tapes at an outside vault." and change that decoy's why to "Folder rights do not reach the tapes; the key he knows still opens every copy."
i2-5-decaf6ec.5 | PASS | FAIL T5 (MUST, odd-one-out): three lines report finished actions and only line 4 reads "status active" on a system "retired last month"; a reader with no security knowledge picks the one thing still active. The mark covers all four lines (good). T8 pass vs .0 and .6. T2 pass (no earlier question on accounts of a retired system). | PASS. AC-2(3) disable accounts "no longer associated with a user or individual"; chapter step 3 "Disable or delete service accounts, keys and certificates tied to it." | Give a correct line the same shape: line 2 becomes "payroll records: archive copy status active, retained 7 years" (why: "An archive copy kept active for a set retention period is a normal outcome when a system is retired."). Optionally line 3: "DNS name payroll-old.example: deleted, monitoring entry removed".
i2-5-a9fb6900.1 | PASS | FAIL T7 (MUST): the key alone is hedged ("It can allow or block ...") beside three definite claims, and a hedge would partly rescue two of them (a host firewall can apply looser profile rules off the office network; it can stand in for an edge firewall on a lone host). | PASS. Microsoft: "add a rule to accommodate a program". Card: "can be application-aware; complements network firewalls". | Key: "It filters traffic by program as well as by port and address" (why unchanged). Keep the three decoys definite as they are.

## Shared and short verdicts
- `shared.json` "i2-5-cd941dca": ["i1-4-75d0df84", "i1-4-415b3a42"]: PARTLY RIGHT, revise. Both cards' questions
  test data at rest only (full-disk threats, encryption level scope; i1-4-415b3a42.3 touches in transit only as a
  contrast). Neither tests encryption in transit or key protection, which the card names. The card's two own
  questions (.0 classify data first, .1 rotate a key an insider knew) ask decisions those banks do not ask: true.
  Better entry: ["i1-4-e6e8fe7f", "i1-4-bc32a6d5"] (e6e8fe7f asks protection at rest and in transit, e.g. .3, .6,
  .8; bc32a6d5 asks transport encryption), optionally keeping i1-4-75d0df84. Key protection stays with the card's
  own .1 (and the 1.4 KMS questions i1-4-bcc5302a.*, if a third share is wanted).
- `short.json` i2-5-05529a99: TRUE. Every id exists and asks the stated decision: i3-3-00111565.2 (read vs change
  rights), i3-3-00111565.8 (separation of duties), i1-2-218c54fb.2 (rights through a role group), i1-2-0a8d33e2.3
  (authorization after sign in), i2-1-5d300acf.9 (rights piling up across job moves: key "Regular access
  recertification").
- `short.json` i2-5-c983ca0e: FAIL in part. Every id exists, and the six own ids and i2-2-4037b670.4 (inventory
  first), i2-2-0ea4ef17.5 (closing a port is not patching) and i2-3-ad6a05c1.4 (turn off the feature instead of
  waiting for a patch) fit. But i2-2-0ea4ef17.2 ("turning off an unused service": key "Disable the unused service",
  no patching option) asks a disabling ports decision, and i2-3-ad6a05c1.5 asks baselines against drift
  (configuration enforcement); neither asks a patching decision. Fix: "Asks what patching removes, the step after
  ranking, priority, pending restarts, settings versus code and skipped updates (i2-5-c983ca0e.0, i2-5-c983ca0e.1,
  i2-5-c983ca0e.2, i2-5-c983ca0e.3, i2-5-c983ca0e.5, i2-5-c983ca0e.6); its decisions are asked by i2-2-4037b670.4
  (an inventory first), i2-2-0ea4ef17.5 (closing a port is not patching) and i2-3-ad6a05c1.4 (turning off a flawed
  feature instead of waiting for a patch)."

## Rubric gaps
- None new. One judgment call recorded: i2-5-decaf6ec.5 failed as an odd-one-out on artifact line STATE (finished vs
  still active), which the rubric names for option shapes; applied here because the first check (a reader with no
  security knowledge) reaches the key.
