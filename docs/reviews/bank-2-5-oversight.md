# Bank 2.5, round 4 review and oversight check (fresh reviewer)

## Scope
`dev/careers/sources/security-plus-sy0-701/bank/2-5.json` at commit 6674579c9, 89 questions. Part A judges in full the
8 questions rewritten after round 3 (MUST and SHOULD tiers, fact pass), the `bank/shared.json` entry for
i2-5-cd941dca and the `bank/short.json` line for i2-5-c983ca0e. Part B reads all 89 once for MUST fails, checks the
fixes named in `bank-2-5-review-a.md`, `-review-b.md`, `-round2-review.md` and `-round3-review.md`, and rules on the
open rubric gaps. Judged by `bank-review-brief.md` (tell rules), `bank-clarity-rubric.md` (T1 to T10) and
`bank-writer-brief-2-5.md`. Not opened: `bank/t2/2-5.json`, writer notes.

T1 baseline: chapter `public/careers/security-plus-sy0-701/knowledge/d2b.md` "## 2.5", every **Scenario:** paragraph,
common confusion, mini-example and the four comparison sections listed before judging. T2: key-word greps over every
`bank/[0-9]-*.json` (air gap, media scanning, policy reapply, block mode, zones and allowed flows, program filtering,
central rules, hardening before first connection, service accounts at retirement, segmentation with patching,
physical segmentation), plus the cross-bank ids each log and short line names.

## Sources read this run (passages relied on)
- CSRC glossary, air gap (CNSSI 4009-2022 from RFC 4949): "An interface between two systems at which (a) they are not
  connected physically and (b) any logical connection is not automated (i.e., data is transferred through the
  interface only manually, under human control)."
- NIST SP 800-53r5 SI-3 (csf.tools rendering of the NIST text): discussion "including by electronic mail, the
  world-wide web, and portable storage devices"; control item "real-time scans of files from external sources".
- Microsoft Learn, Policy CSP ADMX_GroupPolicy (CSE_Registry): "The 'Process even if the Group Policy objects haven't
  changed' option updates and reapplies the policies even if the policies haven't changed. Many policy
  implementations specify that they're updated only when changed. However, you might want to update unchanged
  policies, such as reapplying a desired policy setting in case a user has changed it."
- Microsoft Learn, EDR in block mode: "When EDR in block mode is turned on, and a malicious artifact is detected,
  Defender for Endpoint remediates that artifact." (The page frames it for devices whose primary antivirus is another
  product; the course teaches the general idea, "EDR in blocking mode also prevents".)
- Microsoft Learn, Windows Firewall rules: "an administrator or user may choose to add a rule to accommodate a
  program, open a port or protocol"; "The rule-merging policy settings either allow or prevent local administrators
  from creating their own firewall rules in addition to those rules obtained from CSP or GPO."; "Local Group Policy
  firewall rules and settings are applied even when rule merging is disabled ... Only users with local administrator
  privileges can access these tools."; "Administrators need to create new rules specific to each app that needs
  network connectivity and push those rules centrally, via GPO or CSP."
- NIST SP 800-53r5 IA-5 (csf.tools): "Changing default authenticators prior to first use;" and "Default
  authentication credentials are often well known, easily discoverable, and present a significant risk."
- NIST SP 800-53r5 AC-2(3) (csf.tools): "Disable accounts within [Assignment: organization-defined time period] when
  the accounts: ... Are no longer associated with a user or individual; ..." (worded for people; the service account
  step itself rests on the chapter, step 3 of decommissioning).
- Not loaded: a Microsoft Group Policy troubleshooting page (loaded, but says nothing on reapplying unchanged policy;
  the CSP page above was the second source and did).

## Part A, the 8 rewritten questions
Summary: MUST fails 1 of 8 (i2-5-a7bcfccc.5). SHOULD-only fails 3 (i2-5-14e52b8f.2 T4, i2-5-426252aa.3 T4,
i2-5-b183af4f.1 T1 carried from round 3). Fact FAILs 0. WEAK: i2-5-a7bcfccc.5 key (chapter only), i2-5-decaf6ec.5
(AC-2(3) speaks of accounts of people; the service account rule is the chapter's).

id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix
---|---|---|---|---
i2-5-14e52b8f.2 | PASS | PASS on MUST. Round 3's VLAN decoy (ruled out by "no network connection at all") is gone; the decoys now test taught confusions (encryption protects contents, not against malware; a log is detective). No stem word in the key alone. T1 pass: the chapter's air gap scenario ("updates are carried in on scanned, approved media", answer air gap) is kept with a DIFFERENT decision (what the air gap still needs), and the common confusion on removable media is applied to a new scene. T2 pass: no other bank asks media scanning for an air gapped system (grep). FAIL T4 (SHOULD): "Encrypting each USB stick the technician carries" names encryption with `item: null`; the 1.4 encryption card is taught earlier. | PASS. SI-3: "portable storage devices" as a malware path and "scans of files from external sources"; CSRC air gap: data moved "only manually, under human control". T10: "An air gap is not immune: removable media and insiders can still carry malware across." | Set the first option's `item` to `i1-4-e6e8fe7f`. Nothing else.
i2-5-426252aa.3 | PASS | PASS on MUST. The stem describes a mechanism and asks its name (not a tell). T8 pass: shares only the change approval decoy with .0; least privilege and hardening test the one-time versus ongoing confusion, a different one from .0's. T2 pass (i2-3-ad6a05c1.5 asks plan steps against drift). FAIL T4 (SHOULD): "Hardening of each PC" is the front of i2-5-b183af4f with `item: null`; hardening comes after configuration enforcement in the lesson order, so at level 1 C16 refuses it, and the rubric forbids nulling an id to get past C16. Note, not a fail: the chapter's comparison scenario (a hardened server's setting changed later, reversed by configuration enforcement, hardening the closest wrong) is near; the stem's reapply mechanism makes it a new situation. | PASS. Microsoft CSP: reapplying unchanged policies, "such as reapplying a desired policy setting in case a user has changed it". T10: "Configuration enforcement keeps settings right over time; hardening is choosing and applying the secure settings in the first place." | Move the question to `level: 2` and set the hardening option's `item` to `i2-5-b183af4f` (other level 2 questions already use later 2.5 cards as decoys). If level 2 is not wanted, replace that option instead with "Monitoring of each PC's settings" (item i2-5-62e91e64), why "Monitoring would report the changed timer; putting the approved value back at every refresh is enforcement."
i2-5-62e91e64.4 | PASS | PASS. Every option is a change of the same size with its own verb; "EDR agent" appears in the key and in decoy D; the SIEM and host firewall decoys are real neighbors a learner weighs; "let the process keep running" is the scene, not a negation. T8 with .3: two questions on detect versus prevent, inside the SHOULD limit. T2: i2-5-3f5b5320.4 is the opposite requirement on another card. | PASS. Microsoft: in block mode a detected artifact is remediated. SIEM why now qualified ("unless an automated response is built for it"). T10: "Monitoring detects; an intrusion prevention system (IPS) or EDR in blocking mode also prevents." | None.
i2-5-a7bcfccc.5 | PASS | FAIL T7 (MUST): a reader with no security knowledge rules out "Known flaws on the records servers are now fixed" and "Malware already on a records server has been removed" (moving servers into a zone plainly repairs nothing), and the key is the only statement that a risk remains; first check fails. FAIL T2 (MUST): the deciding fact (a zone limits who reaches the servers, their flaws stay reachable) is i2-2-52b7c44c.4 (a server moved onto its own segment, key "Isolation limits access; the flaws remain"). Also T5 (SHOULD, 2026-12-16): the true answer is the narrowest claim. Round 3's "scheduling" echo is fixed (a decoy now says it). | WEAK: "an attack that travels through an allowed flow still arrives" is the explain's and the chapter's framing; no primary source read. T10 pass. | Replace the question (dropping it would leave a non-overview card at 3). New version, a decision no bank asks (grep for physical segmentation: none): stem "A plant engineer at a bottling company keeps the line controllers apart from the office network on two VLANs of one shared switch. Production reports must still reach the office. An auditor warns that one wrong setting on that switch could join the two networks." Ask "Which change answers the auditor's concern?" Key "Put the line controllers on their own switches, joined to the office through a firewall" (item i2-5-a7bcfccc), why "Separate hardware does not depend on one switch's settings, and the firewall still lets the reports through." Decoys: "Split the controllers across more VLANs on the same switch" (i2-5-a7bcfccc), why "More VLANs still live on the one switch whose setting worries the auditor."; "Cut every link between the line and the office" (i2-5-14e52b8f), why "An air gap would stop the reports the office needs."; "Add filtering rules between the two VLANs on that switch" (i2-5-683f8625), why "Rules on the shared switch help, but one wrong setting there can still undo them." Explain "Segmentation can be physical (separate hardware), logical (VLANs and subnets) or virtual. Logical segments share hardware, so a single configuration mistake can join them; physical segments do not depend on that one device." Edge only if BEST is added. Give it its own blind solve and fact pass (T10: card "can be physical (separate hardware), logical (VLANs) or virtual"; chapter step 2). Then update the short line (Part B).
i2-5-a9fb6900.1 | PASS | PASS. Round 3's hedge tell is gone: all four options are definite "It ..." statements of similar length. The key is the card's own key point ("can be application-aware"), not the deciding fact of i2-5-3f5b5320.3 any more. Decoy D carries a9fb6900.2's deciding fact as a wrong claim, which T8 allows. | PASS. Microsoft: "add a rule to accommodate a program, open a port or protocol". T10: card "can be application-aware; complements network firewalls". | None.
i2-5-a9fb6900.6 | PASS | PASS. BEST with a real runner (a local rule) and an edge; "tax tool" sits in the key, the runner and decoy B; segment decoy is a real neighbor. T1: the chapter's common confusion ("Disabling the firewall to 'fix' an application problem") applied to a new scene: pass. | PASS. Round 3's absolutes are gone: "can refuse rules staff add locally" and "much harder for staff to loosen them" match Microsoft (merge settings "allow or prevent local administrators from creating their own firewall rules"; local Group Policy rules still apply for local admins). Microsoft also: "push those rules centrally, via GPO or CSP." | None.
i2-5-b183af4f.1 | PASS | PASS on MUST. "before it connects" sits in the key and in two decoys; decoy D (offline firmware) is a real, partly useful plan whose why names what it misses. T2 pass vs i2-2-d05d1d80.6 (which controls, not the order against first connection). FAIL T1 (SHOULD), carried from round 3 and not fixed: the chapter's hardening scenario (a new system about to go live with factory defaults; answer: harden before exposure; monitoring the closest wrong) is kept with its decision and its closest wrong answer; only the device and the firmware detail change. | PASS. IA-5: "Changing default authenticators prior to first use"; "Default authentication credentials are often well known". T10: "A common wrong order is putting the system on the network first and hardening it later." | Apply round 3's first fix (the router already went live last week with its defaults): stem "A network engineer at a regional dairy finds that a new branch router went live on the network last week with its factory admin password and every factory service still on." Ask "What should the engineer do now?" Key "Change its defaults now and check its logs for misuse" (i2-5-b183af4f), why "Every day the defaults stay they can be used; the logs show whether they already were." Decoys "Wait for next month's maintenance window to harden it" (i2-5-b183af4f), "Update its firmware and leave the settings" (i2-5-c983ca0e), "Add it to configuration enforcement as it is" (i2-5-426252aa), why "Enforcement would keep the factory settings as the baseline."
i2-5-decaf6ec.5 | PASS | PASS. Round 3's odd-one-out is fixed: line 2 and line 4 both read "status active", and line 4 carries a finished-looking action ("password rotated"), so line state no longer points at the key; a reader must know that accounts tied to a retired system are disabled. Mark covers all four lines. T8 pass vs .0 (definition) and .6 (first step). T2 pass (no bank asks a leftover account of a retired system; i1-3-d1b328e1.8 asks stakeholders). | PASS on the key; the source support is partial: AC-2(3) disables accounts "no longer associated with a user or individual" (people), and the service account step is the chapter's: "Disable or delete service accounts, keys and certificates tied to it." T10 pass. | None.

### shared.json and short.json
- `shared.json` "i2-5-cd941dca": ["i1-4-e6e8fe7f", "i1-4-bc32a6d5", "i1-4-75d0df84"]: PASS. All three cards exist with
  10 questions each in `bank/1-4.json`. Together they ask the card's content: encryption at rest and in transit
  (i1-4-e6e8fe7f.3, .6, .8), transport encryption (i1-4-bc32a6d5.0 to .9) and the full disk encryption threat
  (i1-4-75d0df84.1, .9). Key protection stays with the card's own i2-5-cd941dca.1, classification with .0. Note, not a
  fail: i1-4-75d0df84 is also shared by i2-5-4942a7f7; one 1.4 card serving two 2.5 cards is allowed by nothing and
  barred by nothing in the rubric (see rulings).
- `short.json` i2-5-c983ca0e: PASS. Every id exists. The six own ids are on the card. i2-2-4037b670.4 asks an
  inventory of software and versions to find what to patch; i2-2-0ea4ef17.5 asks "The flaw remains; closing a port is
  not patching"; i2-3-ad6a05c1.4 asks disabling a feature now instead of waiting for a vendor patch (the feature is a
  risky setting rather than a named code flaw, so "a flawed feature" is slightly loose; acceptable).

## Part B, oversight over the whole set

### 1. MUST fails across all 89
- i2-5-a7bcfccc.5: T7 and T2 (MUST), see Part A.
- i2-5-62e91e64.3: T7 (MUST). Decoy D "Alerts only work once a baseline is a year old" is an invented, absurd
  requirement, and C carries an "only" absolute beside a definite key; with D dead weight a reader with no security
  knowledge picks the key, which restates the stem's own facts (it alerted, it did not stop). Review A passed it with
  "D is weak". Fix: D "Its alert threshold was set too high for it to block" (item null), why "A threshold decides when
  an alert fires; monitoring blocks nothing at any threshold, preventive controls do." C "Its signatures were too old
  to catch a new attack" (item null), why "It caught this attack within minutes; the issue is that monitoring detects
  and does not block."
- No other MUST fail found. T2 and T8 greps over `bank/[0-9]-*.json` found no new repeat beyond i2-2-52b7c44c.4
  above. Borderline, not failed: i2-5-05529a99.1 ("update the figures" beside the key "Modify": the plain meaning of
  the right tested, a NOT-a-fail case); i2-5-683f8625.2 (decoy "Add the deny entry a second time" is weak: SHOULD at
  most).
- **MUST fail rate: 2 of 89 (2.2%)**, within the 10% target.

### 2. Were earlier findings fixed?
Compared each log's FAIL rows with the current file.
- Review A (25 MUST, 12 SHOULD) and review B (18 MUST, 3 SHOULD): every MUST fix is in the file or the question was
  dropped as advised (dropped: 05529a99.3, a7bcfccc.1, .3, 14e52b8f.4, c983ca0e.4, cd941dca.2, .3, 62e91e64.1,
  426252aa.2, 4942a7f7.1, .2, .3, b497771e.1, a9fb6900.3, d4212de4.1, .2, af93322a.3). The a7bcfccc.4 versus
  a9fb6900.3 conflict was settled as review A allowed (keep a7bcfccc.4, drop a9fb6900.3). The T4 id fixes are in
  (a7bcfccc.0, b8a28279.0, 05529a99.0, 14e52b8f.0, .1, 7397fe38.0, 683f8625.3).
- Round 2 (13 MUST, 3 SHOULD): all MUST fixes in. NOT fixed, all SHOULD: i2-5-62e91e64.0 (key the only observation
  among decisions), i2-5-a7bcfccc.2 ("Rename the VLANs so guests cannot find them" still there), i2-5-c983ca0e.6
  (skipped updates touch only the key; "Turn off endpoint protection during the install" still there). Apply round 2's
  exact fixes.
- Round 3 (4 MUST, 2 SHOULD, 1 fact FAIL): all MUST fixes and the fact fix (a9fb6900.6) are in, and the shared and
  short fixes are in. Not fixed: b183af4f.1 T1 (SHOULD; the lighter fallback was applied instead), and 426252aa.3's
  hardening decoy went in with `item: null` (T4 SHOULD, Part A). The optional cd941dca.1 polish was not applied (it was
  optional).

### 3. Rulings on the open rubric gaps
- (a) "no level 1 mix": read it as "an overview card's level 1 questions define the overview itself and never a
  child card's term"; b8a28279 (.0, .1 define access control and its tools) and b183af4f (.0 attack surface, .1 the
  order against first connection, both the overview's own content) pass; the rubric line should be reworded that way.
- (b) decaf6ec.4 and .6 (and .7) carrying 4.2 card ids: allowed. T4 requires the id of the card an option names, and
  the deciding facts (clear, purge, destroy, cryptographic erase) are taught in the 2.5 chapter's step 4, so T10
  passes; the writer brief's "decoys only" aimed at not asking a 4.2 decision, which these do not. The future 4.2
  writer must count these questions as already asking those levels (T2).
- (c) odd-one-out on artifact lines: applies. The first check covers any shape a non-expert can read, and the state of
  a line (done versus still pending) is a shape like an option's opening word; fix by giving at least one correct line
  the same state, as decaf6ec.5 now does. Worth a line in T5.
- Also noted: one earlier-objective card shared by two 2.5 cards (i1-4-75d0df84 for 4942a7f7 and cd941dca) is not
  covered by the rubric; ruled acceptable while each 2.5 card has its own questions on what the share does not ask.

### 4. Verdict: NOT YET
The MUST rate (2.2%) and the fact pass meet the bar; these small fixes remain before the stamp:
1. i2-5-a7bcfccc.5: replace with the physical segmentation question in Part A (blind solve and fact pass on the new
   version), then the short line for i2-5-a7bcfccc becomes: "Asks what segmentation is, VLANs with no filtering,
   filtering between servers on one subnet and physical versus logical segments (i2-5-a7bcfccc.0, i2-5-a7bcfccc.2,
   i2-5-a7bcfccc.4, i2-5-a7bcfccc.5); its decisions are asked by i3-3-a3ea2955.1 (what segmentation limits),
   i2-4-2b3c7b1d.3 (a worm's spread), i2-2-7ed0784b.4 (vendor equipment on a flat network) and i2-2-52b7c44c.4 (a
   segment limits access but the flaws remain)."
2. i2-5-62e91e64.3: replace options C and D as in Part B.1.
3. SHOULD fixes: 14e52b8f.2 (item i1-4-e6e8fe7f), 426252aa.3 (level 2 plus item i2-5-b183af4f), b183af4f.1 (round 3
   rewrite), 62e91e64.0, a7bcfccc.2 and c983ca0e.6 (round 2 fixes).
After these, a reviewer needs to read only the changed questions; no new full round is needed.
