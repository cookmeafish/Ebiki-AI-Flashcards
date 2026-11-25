# Bank 2.2: oversight recheck B (passes 1, 3 and 4)

Reviewer: recheck agent B, which did not write these questions or their fixes. Date: 2026-11-25.
File: `dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Related: [oversight fixes](bank-2-2-oversight-fixes.md),
[fact check A](2026-11-25-oversight-2-2-factcheck-A.md), [B](2026-11-25-oversight-2-2-factcheck-B.md),
[C](2026-11-25-oversight-2-2-factcheck-C.md), [1.3 pass 4 method](bank-1-3-pass4.md).

## Scope and method
- The 13 reworked ids below, on their CURRENT text (rev 2). For each: the oversight note fully answered; no new problem;
  exactly one defensible answer from the stem; every key, why, explain and detail against sources read this session;
  no near scene or same decision elsewhere in 2.2 (all 2.2 stems and asks searched by keyword, near pairs read in full).
- Hash check: `questionHash(shapeExamQuestion(q).q)` at start and end, identical for all 13 (nothing changed while
  reviewing). No bank or stamp edited.

## Sources read this session
- CWE-798 (https://cwe.mitre.org/data/definitions/798.html): a hard-coded password "usually cannot be changed or
  disabled by system administrators without manually modifying the program, or otherwise patching the product".
- FBI IC3 PSA 240911 (https://www.ic3.gov/PSA/2024/PSA240911): BEC targets transfer-of-funds requests; variations
  request employees' PII; "time is of the essence", contact the financial institution and request a recall. No 72 hour
  figure on that page.
- FinCEN Rapid Response Program fact sheet (https://www.fincen.gov/system/files/2026-04/RRPFactSheet.pdf, text
  extracted): "TIME IS OF THE ESSENCE! A victim should immediately contact their financial institution"; recovery most
  likely "when fraudulently induced wire transfers are reported to law enforcement within 72 hours of the transaction".
- Verizon 2025 DBIR release (https://www.verizon.com/about/news/2025-data-breach-investigations-report): credential
  abuse 22% and exploitation of vulnerabilities 20% lead the initial access vectors. Phishing third at 16% confirmed only
  by secondary coverage (CSO Online, https://www.csoonline.com/article/3970094/), not the release itself.
- Cisco Catalyst 9300 17.9 802.1X guide: until authenticated only EAPOL, CDP and STP pass; a guest VLAN is used when
  no EAPOL reply comes; MAB is tried when 802.1X times out.
- MITRE ATT&CK T1189 Drive-by Compromise: access through "a user visiting a website over the normal course of
  browsing"; malicious ads named as a route.
- CISA phishing infographic (PDF, text extracted): phishing lures "can come in the form of an email, text message, or
  even a phone call".
- Course outline `outline.md`: 2.2 lists Message-based (Email, SMS, IM) and Smishing separately; 4.4 Tools lists
  "Agents/agentless" and "Vulnerability scanners" as separate items.
- Chapter `d2a.md` 2.2 sections; cards for the items involved (`d2-cards.r12.json`, course JSON for i3-2-a5b1dba0).

## Totals
- p1: 11 PASS, 2 FAIL. p3: 12 PASS, 1 FAIL. p4: 11 PASS, 2 FAIL.

## Questions

| id | p1 | p3 | p4 | note / problem | exact fix |
|---|---|---|---|---|---|
| i2-2-8b495cdb.8 | PASS | PASS | PASS | Note answered: scoped to Security+ usage, "reserved" gone, explain admits messaging apps elsewhere. Outline lists SMS, IM and smishing separately; CISA counts texts and calls as phishing in the broad sense. | none |
| i2-2-3daafe07.9 | PASS | PASS | PASS | Note answered: stem rules out guest VLAN and other fallback (MAB included). Cisco: only EAPOL, CDP, STP pass, so "essentially only authentication frames" holds. | none |
| i2-2-d05d1d80.4 | FAIL | PASS | FAIL | New absolute in the KEY: "Only a vendor patch can remove it". CWE-798 names two routes: an administrator "manually modifying the program" or patching the product. | Key t: "Only a firmware change can remove it". Key why: "The owner has no setting to change a hard-coded password; it stays until the firmware itself is changed, normally by a vendor fix, so the usual fix of changing the default is out of reach." Explain: "An ordinary default credential is fixed by changing it at installation. A hard-coded password cannot be changed through settings; it stays until the firmware is changed, normally by a vendor patch." |
| i2-2-a91a6faa.6 | PASS | PASS | PASS | Note answered: "no lure sent" gone; explain allows a message pointing the way. T1189 matches the drive-by why. a91a6faa.2 has channel distractors, a different decision. | none |
| i2-2-8b31aa6a.6 | PASS | PASS | PASS | Note answered and now verified against outline.md 4.4 (Agents/agentless and Vulnerability scanners are separate items). | none |
| i2-2-c4741f77.2 | PASS | PASS | PASS | Note answered: dated to a 2025 study, order "shifts from year to year". DBIR 2025: credential abuse 22%, exploitation 20%, phishing third. Wrong options are not top three in any 2025 study, so one answer pair. | none |
| i2-2-9587385b.2 | PASS | PASS | PASS | Note answered: "outside address" in stem, BEC why matches IC3 (fraud request, not a credential lure). Mirror of .8 (whaling) is a different decision. | none |
| i2-2-95ceb31a.3 | PASS | PASS | PASS | Note answered: BEC why now covers money or sensitive data (IC3 PII variant). | none |
| i2-2-ae80dcbc.5 | FAIL | PASS | FAIL | New false claim: explain says "Outside the course it is more often called callback phishing", but the chapter itself uses "callback phishing" (d2a.md, voice call vector, step 4) as well as "callback vishing" (vishing, step 4). Key unaffected (only one option is a callback name). | Explain: "Callback vishing starts with a message that gets the victim to make the call. The call then asks for a code, a reset or a remote support tool. The chapter also calls it callback phishing, and other sources call it telephone-oriented attack delivery (TOAD)." |
| i2-2-ae80dcbc.9 | PASS | PASS | PASS | Note answered: smishing why says the code was most likely triggered by the attacker. Differs from ae80dcbc.3 (help desk verifying a reset caller) and 04f1fe75.9. | none |
| i2-2-95ceb31a.6 | PASS | FAIL | PASS | Note answered, but the fix made it a near copy of i2-2-95ceb31a.2 (new accounts "created last week" posting a false claim that a product contains a harmful substance, answer disinformation). | Stem: "A brand protection analyst at a footwear company finds posts claiming its running shoes cause foot injuries. The claim is false, and a rival maker's marketing staff wrote the posts knowing it. The posting accounts do not use the company's name, logo or style; they attack its product." Key why: "The claim is false and its authors knew it: false claims spread on purpose are disinformation." Detail unchanged. |
| i2-2-fb0ca70e.9 | PASS | PASS | PASS | Note answered: "within hours" replaced by the 72 hour window; FinCEN RRP fact sheet states it (reported to law enforcement within 72 hours) and "immediately contact their financial institution"; chapter now says the same. | none |
| i2-2-7c218a79.3 | PASS | PASS | PASS | Note answered: explain scoped to "In this case". The breach option's why is also scene bound ("are not touched"). | none |

## Heads-up (outside these 13, not changed)
- `d2a.md` still says "the word smishing is reserved for SMS text messages" (IM section, Common confusions) and that
  vulnerability scanners "also come in agent and agentless forms (objective 4.4)": the same wording the questions were
  moved away from.
- Phishing ranked third in DBIR 2025 rests on secondary coverage here; the Verizon release read names only the top two.
