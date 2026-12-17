# Bank 2.5, round 2 review (passes 1, 3 and fact pass 4)

Fresh reviewer, 2026-12-17. Bank: `dev/careers/sources/security-plus-sy0-701/bank/2-5.json` at commit 3e2671986,
92 questions. Judged in full: the 45 questions rewritten after round 1. The other 47: T2, T8 and any MUST noticed.
Also every `i2-5-*` line of `bank/short.json` and the two new `bank/shared.json` entries. Not opened: `bank/t2/2-5.json`,
round 1 logs, writer notes.

Judged by: `dev/careers/briefs/bank-review-brief.md` (tell rules), `bank-clarity-rubric.md` (T1 to T10, MUST and
SHOULD), `bank-writer-brief-2-5.md`, `decisions-for-2-5.md`, the course cards `i2-5-*` in
`public/careers/security-plus-sy0-701.json`, and the chapter `knowledge/d2b.md` section "## 2.5" (all Scenario
paragraphs, the decision path and the comparison tables were listed before judging T1).

## Sources read this run (passages relied on)
- NIST SP 800-88r1, section 2.5 (page 18 of the PDF): "Clear applies logical techniques ... for protection against
  simple non-invasive data recovery techniques"; "Purge applies physical or logical techniques that render Target Data
  recovery infeasible using state of the art laboratory techniques"; "Destroy ... results in the subsequent inability to
  use the media for storage of data". Section 4: "For moderate confidentiality data, the media owner may choose to
  accept the risk of applying Clear techniques"; "Purge (and Clear, where applicable) may be more appropriate than
  Destroy when factoring in ... the desire to reuse the media (either within the organization or by selling or donating
  the media)". Section 4.4: media "being donated or resold to be reused outside the organization" leaves organizational
  control.
- NIST SP 800-40r4, section 2.3.1 and 2.3.2: "Test the patch. A patch may be tested before deployment"; "making a patch
  take effect necessitates implementing changes. Examples include restarting patched software, rebooting the operating
  system".
- NIST SP 800-94, section 3.2.4: "Some IDPS sensors have a learning or simulation mode that suppresses all prevention
  actions and instead indicates when a prevention action would have been performed. This allows administrators to
  monitor and fine-tune the configuration ... before enabling prevention actions"; section 4: "initially activate only a
  few IDPS sensors or agents, with their prevention capabilities disabled. Because a new deployment is likely to generate
  a large number of false positives until fully tuned".
- CSRC glossary, least privilege: "each entity is granted the minimum system resources and authorizations that the
  entity needs to perform its function."
- Microsoft Learn, Defender for Endpoint response actions: "The device isolation feature disconnects the compromised
  device from the network while retaining connectivity to the Defender for Endpoint service, which continues to monitor
  the device." Run antivirus scan and collect investigation package are listed response actions.
- Microsoft Learn, Windows Firewall: default is "block all incoming traffic, unless solicited or matching a rule" and
  "allow all outgoing traffic, unless matching a rule"; the public profile "is designed with higher security in mind".
- Microsoft Learn, Policy CSP ADMX_GroupPolicy (registry and security policy processing): the "Process even if the
  Group Policy objects haven't changed" option "updates and reapplies the policies even if the policies haven't changed
  ... such as reapplying a desired policy setting in case a user has changed it."
- Microsoft Learn, AppLocker rule conditions: file hash rules "must be updated each time a new version of the file is
  released"; path rules: "ensure that there are no subdirectories that are writable by nonadministrators"; publisher
  rules: "Publisher, product name, and file name: Any version of the named file", with "Exactly", "And above" and
  "And below" version limits.
- Cisco, "Configure and Filter IP Access Lists": "Traffic that comes into the router is compared to ACL entries based on
  the order that the entries occur"; "Every ACL has an implicit deny at the end"; "it must be applied to the interface
  (inbound or outbound)"; state tracking is credited to reflexive ACLs and CBAC, not plain ACLs.

## Summary
- MUST fails over the 45 rewritten questions: **13 of 45 (29%)**, above the 10% target. Types: T9 (4), T2 (2), T5 (2),
  T7 (2), T8 (1), T6 (1), Pass 1 fact (1).
- SHOULD-only fails: 3 (62e91e64.0, a7bcfccc.2, c983ca0e.6), all T7 (SHOULD).
- Fact FAILs: 1 (b183af4f.1). Fact WEAK (only the chapter supports it, or no primary source read this run): 05529a99.1,
  05529a99.2, 3f5b5320.2, b497771e.4, c3f3ba2e.2, c3f3ba2e.5.
- Among the 47 unchanged: one T2 MUST (a9fb6900.1 repeats the deciding fact of 3f5b5320.3). No other T2 or T8 found.

## Flag verdicts (blind solve round 2)
- **c983ca0e.3 (stale scan tool, "two could fit")**: PASS. A stale scanner would not tell 40 servers from 260 that got
  the same patch, so the split itself shows the scan reads real versions; an installed patch that has not taken effect
  is the course's own common confusion ("a pending reboot"), and NIST 800-40r4 names restarting as what makes a patch
  take effect. One defensible answer. No restart clue is needed: the decision is knowing installed is not effective.
- **cd941dca.1 (disable account and building access, "two could fit")**: FAIL T9 (MUST). Disabling the account is
  something the team should do on any departure, so a knowing reader defends A for "What should the security team do?".
  Fix: replace A (below).
- **4942a7f7.0 ("as a hardening technique" vague)**: FAIL T9 (MUST). The card itself lists file encryption under the
  hardening step ("Applied per device: full disk encryption, file encryption, encrypted protocols") and the chapter's
  step 3 encrypts "sensitive file stores", so option C (encrypting files) is fairly hardening too. Fix below.
- **decaf6ec.4 (clear versus purge)**: PASS. Drives resold to outsiders leave organizational control (800-88r1 4.4) and
  hold member account data; purge defeats laboratory recovery and keeps the media usable, clear protects only against
  simple recovery. 800-88r1 lets an owner accept clear for moderate data, but nothing in the scene says the risk was
  accepted, and the chapter's own split (simple vs laboratory recovery) settles it. One defensible answer.
- **426252aa.3**: no wording tell (the stem describes a mechanism; "approved" appears only in the why). But FAIL T8
  (MUST), see row.
- **7397fe38.0, a552e057.0, a7bcfccc.0, b8a28279.0, 14e52b8f.0, 05529a99.0**: PASS. Each key is the plain meaning of
  the term in its own domain words; no key repeats the ask's term or a synonym of it alone ("rights" in 05529a99.0 is
  the card's own definition word, not a word of the ask).
- **b8a28279.1**: FAIL T5 (MUST). "ACLs" expands to access control lists: the ask's term inside the key alone.
- **14e52b8f.2**: no wording tell, but FAIL T9 (MUST) on the vague ask, see row.
- **62e91e64.4**: FAIL T7 (MUST). "She wants the same tool to stop such processes" leaves only the option about the
  endpoint agent; the sentence's job is to rule out A, B and D.
- **c983ca0e.6**: no MUST tell; T7 (SHOULD): the skipped updates are the only stem fact and only the key uses it.
- **b183af4f.1 (decoy C ruled out by the stem)**: PASS on that flag (nothing in the text excludes C), but Pass 1 FAIL on
  the key, see row.

## Rows: the 45 rewritten questions
id | p1 | p3 (type, tier) | p4 + T10 | exact fix

- i2-5-05529a99.0 | PASS | PASS | PASS; T10 card definition | none
- i2-5-05529a99.1 | PASS | PASS | WEAK: no NTFS source read for Modify excluding change permissions; chapter lists "change permissions" and "full control" and "modify instead of full control"; T10 ok | none required
- i2-5-05529a99.2 | PASS | PASS | WEAK: inheritance only in the chapter ("Watch for inherited rights"); T10 ok | none required
- i2-5-05529a99.3 | PASS | FAIL T2 (MUST): i2-1-5d300acf.9 already asks this deciding fact ("rights piling up as people move between jobs", key regular access recertification) | PASS | drop. short.json for i2-5-05529a99: add "rights piling up across job moves by i2-1-5d300acf.9" and name i2-1-5d300acf.9 in the id list.
- i2-5-05529a99.4 | (unchanged) | PASS T2/T8 | | none
- i2-5-14e52b8f.0 | PASS | PASS | PASS | none
- i2-5-14e52b8f.1 | PASS | PASS | PASS | none
- i2-5-14e52b8f.2 | PASS | FAIL T9 (MUST): "Which control does this setup still need?" names no threat; full disk encryption (theft of a tallying computer) and stronger passwords are fairly still needed, and the whys assume malware the stem never names | PASS; air gap "not immune" is chapter text | ask: "Which control addresses the path malware can still take into these computers?" Keep options.
- i2-5-14e52b8f.5 | PASS (Microsoft: isolation keeps the link to the Defender service) | PASS | PASS | none
- i2-5-3f5b5320.2 | PASS | PASS | WEAK: HIPS blocking a startup change rests on the chapter ("prevent a file or registry change"); no vendor page read | none required
- i2-5-3f5b5320.4 | PASS (800-94 3.2.4 and section 4) | PASS | PASS | none
- i2-5-3f5b5320.5 | PASS | PASS | PASS (chapter; 800-94 on anomaly false positives) | none
- i2-5-426252aa.3 | PASS (Microsoft CSP: reapplies "in case a user has changed it") | FAIL T8 (MUST): a definition restaged as a scene that restates the trait (settings put back) with two of .0's sibling decoys (monitoring, patching) | PASS | replace A, B, C with decoys that test the one-time versus ongoing confusion: A "Hardening of the PCs" [i2-5-b183af4f] why "Hardening chose the timer value once; applying it again at every refresh is what keeps it there." B "A host-based intrusion prevention system" [i2-5-3f5b5320] why "A HIPS blocks attack activity as it happens; it does not reapply approved settings on a schedule." C "Approval of each change before it is made" [i1-3-33e7c006] why "Change approval reviews planned changes; it does not undo a user's local change." Keep D.
- i2-5-4942a7f7.0 | FAIL (CONTESTED: the card lists file encryption under this hardening step) | FAIL T9 (MUST) | FAIL p4 for option C's why | replace C with "Hashing each stored password before saving it" [the 1.4 hashing card's id], why "Hashing is one way and is not encryption; the hardening step turns on disk and protocol encryption on each device." Change D's why to "As a hardening step, encryption is configured per device: full disk encryption, encrypted protocols and, where needed, file encryption."
- i2-5-62e91e64.0 | PASS | FAIL T7 (SHOULD): decoys are decisions ("must encrypt", "should hold") and the key is the only observation | WEAK: continuous monitoring showing control effectiveness rests on the chapter; no 800-137 read | decoys as observations monitoring cannot make: B "Whether a stolen laptop's disk can be read" why "That depends on encryption, which no activity log shows." C "Whether an unknown program is malicious before it runs" why "Judging code before it runs is endpoint protection or an allow list." D "Whether a password is strong enough" why "Password strength is set by policy; monitoring watches how accounts are used."
- i2-5-62e91e64.2 | PASS | PASS | PASS | none
- i2-5-62e91e64.4 | PASS | FAIL T7 (MUST): "She wants the same tool to stop such processes" rules out every option not about the endpoint agent | PASS | stem second sentence: "She wants such processes stopped next time." Replace D with "Raise the EDR agent's alert sensitivity" [i2-5-62e91e64], why "More sensitive alerts still only alert; the process keeps running."
- i2-5-62e91e64.5 | PASS | PASS | PASS | none
- i2-5-683f8625.3 | PASS | PASS | PASS | none
- i2-5-683f8625.4 | PASS (Cisco: applied inbound or outbound) | PASS | PASS | none
- i2-5-7397fe38.0 | PASS (CSRC) | PASS | PASS | none
- i2-5-a552e057.0 | PASS | PASS | PASS | none
- i2-5-a7bcfccc.0 | PASS | PASS | PASS | none
- i2-5-a7bcfccc.2 | PASS | FAIL T7 (SHOULD): "Rename the VLANs so guests cannot find them" is ruled out by plain sense | PASS | replace C with "Turn on a host firewall on each guest laptop" [i2-5-a9fb6900], why "Guest laptops are not managed by the company, and the gap is the unfiltered path between VLANs."
- i2-5-a7bcfccc.5 | PASS | FAIL T5 (MUST): key A restates the stem ("only the scheduling application may reach them" means guest traffic is filtered) | PASS | replace A with "Fewer systems now fall within the records audit scope" [i2-5-a7bcfccc], why "Only systems that can reach the records zone stay in scope, which segmentation shrinks." Explain add: "It also shrinks the scope of audits."
- i2-5-a9fb6900.2 | PASS (Microsoft firewall defaults) | PASS | PASS | none
- i2-5-a9fb6900.6 | PASS | FAIL T9 (MUST): C (a local rule for the tax tool) also fixes the cause, so it is partly true with no BEST | PASS | ask: "Which change BEST fits this problem?" runner C. edge: "A local rule fixes the tax tool, but staff can still turn the firewall off; rules set centrally take that ability away."
- i2-5-af93322a.1 | PASS | PASS | PASS | none
- i2-5-b183af4f.1 | FAIL: key "Do all the hardening before it connects" with why "firmware can follow" contradicts the chapter, which lists patching as hardening step 2 | PASS | FAIL | key: "Change the password and turn off services before it connects"; why: "Removing the defaults before the first connection leaves no window in which they are exposed; firmware can be loaded from a file or right after."
- i2-5-b497771e.4 | PASS | PASS | WEAK: "EDR is not a full audit log" is chapter only | none required
- i2-5-b8a28279.0 | PASS | PASS | PASS | none
- i2-5-b8a28279.1 | PASS | FAIL T5 (MUST): "ACLs" is the ask's term (access control) inside the key alone | PASS | stem: "An IT lead describes a mitigation that decides who or what may reach each resource and what each may do there." ask: "Which pair of tools does this mitigation use?" Keep options.
- i2-5-c3f3ba2e.0 | PASS (Microsoft path rule page) | PASS | PASS | none
- i2-5-c3f3ba2e.2 | PASS | PASS | WEAK: restricting script hosts rests on the chapter | none required
- i2-5-c3f3ba2e.5 | PASS | PASS | WEAK: "add a hash condition" is the chapter's pairing; Microsoft's own fix is a version limit ("And above"), not offered, so one answer stands | none required
- i2-5-c983ca0e.1 | PASS (800-40r4 test before deploy) | PASS | PASS | none
- i2-5-c983ca0e.2 | PASS | PASS | PASS | none
- i2-5-c983ca0e.3 | PASS (800-40r4 reboot) | PASS | PASS | none
- i2-5-c983ca0e.5 | PASS | PASS | PASS | none
- i2-5-c983ca0e.6 | PASS | FAIL T7 (SHOULD): the stressed fact (skipped updates) touches only the key | PASS | add to the stem: "The install log on each of the twelve ends with a missing prerequisite error." and replace D with "Install the fix from a local copy instead of the network share" why "Where the file comes from does not supply the updates it depends on."
- i2-5-cd941dca.1 | PASS | FAIL T9 (MUST): A is fair offboarding | PASS | replace A with "Remove his rights on the archive folder", why "Rights stop him on the server, but any copy he holds or gets later still opens with the key he knows."
- i2-5-cd941dca.2 | PASS | FAIL T7 (MUST): a plain list comparison any reader solves without security knowledge | PASS | drop (cd941dca short line already covers the card).
- i2-5-cd941dca.3 | PASS | FAIL T2 (MUST): lost or stolen laptop protected, signed in reader not stopped, already decided by i1-4-75d0df84.1, i1-4-75d0df84.9 and i1-4-75d0df84.3; also T1 (SHOULD): the chapter's lost laptop example | PASS | drop; add i1-4-75d0df84.9 to the cd941dca short line.
- i2-5-d4212de4.4 | PASS | PASS | PASS | none
- i2-5-decaf6ec.4 | PASS (800-88r1 2.5, 4, 4.4) | PASS | PASS | none
- i2-5-decaf6ec.5 | PASS | FAIL T6 (MUST): line 2's "as the retention rule requires" exists only to clear option B; also T5 (MUST): line 4's "still enabled" prints the verdict | PASS | line 2: "payroll records: copied to archive server, retention 7 years"; line 4: "service account svc_payroll_old: password rotated, status enabled"; detail updated to match.

## The 47 unchanged (T2, T8, MUST only)
All PASS except:
- i2-5-a9fb6900.1 | FAIL T2 (MUST, inside the objective): "filters traffic but does not judge what programs do" is the
  deciding fact of i2-5-3f5b5320.3 (the firewall must allow HTTPS and does not watch processes) | fix: ask "Which
  statement about a host-based firewall is accurate?" key "It can allow or block traffic for one program" why "Host
  firewalls can filter by program as well as by address, protocol and port." Replace B with "It filters by port
  number only, never by program" [i2-5-a9fb6900] why "It can be application aware and filter by program." Keep C and D.
Checked and passing T8: 683f8625.0 and .2 (different confusions in the decoys), c3f3ba2e.3 and .5 (opposite
requirements, two on one trade-off), 62e91e64.3 and .4 (explain versus act), 426252aa.1 and .4, 7397fe38.1 to .4.

## short.json verdicts (`i2-5-*`)
- i2-5-b8a28279: PASS (every id is a child card question).
- i2-5-05529a99: PASS now; if .3 is dropped, add i2-1-5d300acf.9.
- i2-5-cd941dca: PASS (ids exist and ask those decisions); add i1-4-75d0df84.9 when .3 is dropped.
- i2-5-7397fe38, i2-5-a7bcfccc, i2-5-683f8625, i2-5-c3f3ba2e, i2-5-14e52b8f, i2-5-62e91e64, i2-5-426252aa,
  i2-5-b183af4f, i2-5-b497771e, i2-5-a552e057, i2-5-af93322a, i2-5-3f5b5320, i2-5-a9fb6900, i2-5-decaf6ec: PASS (every
  named id exists and asks the stated decision).
- i2-5-c983ca0e: PASS with a wording fix: i2-2-0ea4ef17.2 disables an unused service (no flaw named); write "(turning
  off an unused service or a flawed feature)".
- i2-5-a9fb6900: if .1 is rewritten as above, the line still holds.

## shared.json verdicts
- i2-5-4942a7f7 shares i1-4-75d0df84: PASS. The 1.4 full disk encryption questions decide this card's main point (disk
  encryption on each device protects a lost or retired device, not one that is unlocked). The encrypted protocols half
  of the card is not covered by that share.
- i2-5-d4212de4 shares i2-2-0ea4ef17: PASS. .2 (disable an unused service), .3 (Telnet as unneeded exposure) and .5
  (closing a port is not patching) decide this card's concept; d4212de4's own .0, .3 and .4 ask different decisions.

## Rubric gaps
- The overview rule's "with no level 1 mix" is unclear; b8a28279 and b183af4f each hold two level 1 questions and one
  level 2.
- decaf6ec.4 and .6 use 4.2 card ids (clear, purge, destroy) on the key or a decoy; the chapter teaches the levels in
  2.5, so T10 passes, but the writer brief allowed 4.2 cards only as decoys. Left to the build's C16 check.
