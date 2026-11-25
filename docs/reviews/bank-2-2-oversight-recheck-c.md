# Bank 2.2: oversight recheck C of 13 questions (passes 1, 3, 4)

Date: 2026-11-25. Reviewer: recheck agent C, which did not write or rework these questions. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Related: [recheck A](bank-2-2-oversight-recheck-a.md),
[recheck B](bank-2-2-oversight-recheck-b.md), [oversight fixes](bank-2-2-oversight-fixes.md),
[1.3 pass 4 method](bank-1-3-pass4.md).

No question and no stamp was edited; the stamp script was not run.

## Standard used
The test-wise standard comes first. A tell means a reader who knows NO security can pick the key. That happens when
the stem or ask paraphrases the key's words, when the key is the only option sharing a distinctive word with the
stem or ask, when the key differs in form or timing from every other option, or when plain wording rules out the wrong
options instead of security knowledge. A stem detail that only a knowing reader maps to the key is the deciding detail
rule B3 requires, so it is not a tell. Then: exactly one defensible answer (the select count; for the NOT question,
exactly one option that does not help), each wrong option failing a stated stem detail, no absolute a source
contradicts, nothing turning on the supplier, vendor or MSP boundary, and no near scene or same decision elsewhere in
2.2. The blind solver's tell list (relayed by the coordinator) was judged item by item.

## Hash check
`questionHash(shapeExamQuestion(q).q)`, first 16 hex characters, taken at start and end: identical for all 13.

| id | rev | hash |
|---|---|---|
| i2-2-d05d1d80.4 | 3 | b3fc867719df6a1e |
| i2-2-5e68d194.7 | 3 | a31620b5936604b3 |
| i2-2-7ed0784b.3 | 3 | 04f8765a6701696a |
| i2-2-7ed0784b.5 | 3 | 0a67c29aa2508207 |
| i2-2-65e2fa17.3 | 3 | 6976e0240a419221 |
| i2-2-65e2fa17.7 | 3 | b02d591f01314865 |
| i2-2-ae80dcbc.5 | 3 | c1a2e632bcc7910e |
| i2-2-ae80dcbc.8 | 3 | 1260b86693d008ae |
| i2-2-95ceb31a.6 | 3 | 219fb58dc03cc107 |
| i2-2-127e20b6.5 | 3 | b94e151250181b0c |
| i2-2-3508513c.7 | 3 | acd48f801d3a1459 |
| i2-2-27f7e27b.5 | 3 | 8ac3aeb2db359253 |
| i2-2-27f7e27b.6 | 4 | 3cb9286187cd5d5f |

## Sources
Read this session: the 2.2 cards in `cards/d2-cards.r12.json` (supply chain, MSPs, vendors, suppliers, default
credentials, vishing, mis/disinformation, watering hole, typosquatting, brand impersonation); `d2a.md` 2.2 sections
(drive-by, default credentials, supply chain, voice call vector, vishing, mis/disinformation, impersonation and
pretexting, watering hole, brand impersonation, typosquatting); every 2.2 bank question on the cards involved (overlap
scan). For the primary sources named in the brief (MITRE T1189, CWE-798, NIST SP 800-161r1, CISA AA22-131A, FBI IC3
PSAs) this review relies on the excerpts recorded in recheck A and recheck B; none was re-fetched here.

## Totals
- 13 checked. p1: 13 PASS. p3: 3 PASS, 10 FAIL. p4: 13 PASS.
- Pattern: the accuracy is sound everywhere. Ten still let a non-knower in: the key echoes the stem (d05d1d80.4,
  7ed0784b.3), the key is the only option about the stem's concern (65e2fa17.3, 95ceb31a.6), timing (65e2fa17.7), the
  ask defines the key's word (ae80dcbc.5), a shape split between keys and wrong options (ae80dcbc.8), shared words
  (3508513c.7), or a wrong option ruled out by plain wording (127e20b6.5, 27f7e27b.5).
- The boundary rule: no key turns on which kind of provider it is.

## Questions

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-2-d05d1d80.4 | PASS | FAIL | PASS | The key restates the stem's "no setting to change it". "Longer" and "needs physical access" would make it LESS bad, so the ask's word "worse" rules them out. Every wrong why says "nothing in the stem", so the options are filler, not neighbours. "Only an update to its code" holds against CWE-798 (modify the program or patch it). | Stem: "A security engineer at an elevator maker reviews a controller whose maintenance password is hard-coded in its firmware." (drop the second sentence). Ask unchanged. Key t: "Owners cannot change it at installation" (why: "A hard-coded password has no setting to change it; it stays until the firmware itself is changed, normally by a vendor fix, so the usual fix for a default is out of reach."). Wrong: "Attackers can find it in published lists" (why: "Ordinary defaults are published in manuals and online lists too; this does not set a hard-coded password apart."); "It gives full control of the device" (why: "An ordinary default administrator login gives the same control; it does not make the hard-coded one worse."); "Anyone who reaches the login can try it" (why: "That is true of every default credential; the difference is that the owner cannot change this one."). detail: "maintenance password is hard-coded in its firmware". Explain unchanged. |
| i2-2-5e68d194.7 | PASS | PASS | PASS | Solver "STRONG": the gaps map to the keys, but only through knowledge. No key shares a word with the stem; the wrong options carry the stem's word "provider". All five are real controls of similar form. MFA and monitoring are tempting for a non-knower. Heads-up, not a fail: its assessment half is the same decision as 7ed0784b.3, and its least privilege half the same as 7ed0784b.5. Rechecks A and B accepted this as different scenes (a whole program with two gaps, against a single vendor). The coordinator may want one of them moved. | none |
| i2-2-7ed0784b.3 | PASS | FAIL | PASS | The stem's concern ("does not yet know how well the vendor protects the data") is paraphrased by the key ("Assess the vendor's own security controls"), and every wrong why says "says nothing about the vendor's security", so plain wording rules out the rest. | Stem: "A school district will give its new bus routing vendor a login to student address data next month. The vendor has filled in no security questionnaire and shared no audit report, and the district's IT lead has no other view of its practices." Ask: "Which step should she take before the vendor is connected?" Key t: "Run a risk assessment of the new vendor" (why: "The card says to assess vendor security before onboarding; an assessment answers how the vendor protects the data."). Wrong: "Check references from other school districts" (why: "References speak to service quality; they do not show how the vendor protects student data."); "Add a breach notice clause to the contract" (why: "A notice clause covers what the vendor reports after an incident; it shows nothing about its practices now."); "Encrypt the connection the vendor will use" (why: "Encryption protects data in transit; it says nothing about how the vendor protects the data it holds."). detail: "filled in no security questionnaire and shared no audit report". Explain unchanged. |
| i2-2-7ed0784b.5 | PASS | PASS | PASS | Solver "PARTIAL": "limited" and "traceable" are the deciding details. Neither word appears in a key, all five options share the "X of vendor Y" form, and each wrong option is a real vendor control that fails a stated goal. | none |
| i2-2-65e2fa17.3 | PASS | FAIL | PASS | The key is the only option about whether a part is genuine. A warranty, the newest model and one standard model are plainly about something else, so common sense picks the key. | Replace two wrong options. "Require a two-year warranty on each monitor" becomes "Require each seller to declare the parts genuine" (why: "A seller's own statement is not evidence; a counterfeiter can make the same claim."). "Standardize on one model across the hospital" becomes "Choose sellers with high marketplace ratings" (why: "Ratings reflect buyer opinion; a counterfeit seller can rate well, while authorization by the maker controls the source."). Keep "Buy the newest model available" and the key. |
| i2-2-65e2fa17.7 | PASS | FAIL | PASS | Solver input confirmed. The key is the only item set after installation; the other three are checks at purchase or receipt. A "keep out" ask plus one "after installed" option gives the key away on timing. The word "tampering" in one wrong option also echoes the ask, so a NOT reader leans away from it. | Key t: "Require a two-year warranty on each part" (why: "A warranty covers repairs; it neither shows a part is genuine nor reveals tampering."). Replace "Inspect parts for tampering before use" with "Inspect each part on arrival, before use" (why: "Inspection before use can find tampering, as NIST SP 800-161r1 SR-10 asks."). Keep the other two wrong options. Explain: "Authorized sources and checks on receipt keep counterfeit or tampered parts out; a warranty covers repairs and does not check whether a part is genuine." Stem, ask, detail, neg and pick unchanged. All four items are now set at purchase or receipt. |
| i2-2-ae80dcbc.5 | PASS | FAIL | PASS | The ask defines the key ("where a message makes the victim place the call") and only the key contains "call". "Callback phishing" is in d2a.md line 325, so the explain holds. | Ask: "Which name does the chapter give this pattern?" Replace "Typosquatting" with "Caller ID spoofing" (item i2-2-ae80dcbc; why: "Caller ID spoofing fakes the number shown on a call the attacker places; here the staff placed the call themselves."). Rest unchanged. |
| i2-2-ae80dcbc.8 | PASS | FAIL | PASS | Shape split: both keys read "A X can look trusted", and every wrong option is a suspicious caller request, so a non-knower sorts "makes it convincing" from "red flag" without any security knowledge. | Replace "A caller asks you to read back a one-time code" with "A call can reveal codes sent to your phone" (why: "A call gives the caller no view of your messages; that is why vishers ask staff to read codes aloud."). Replace "A voicemail asks you to call the number it gives" with "A call can show the caller your screen" (why: "An ordinary call shares no screen; vishers ask staff to install a remote support tool to get that view."). Keep the two keys and "A caller will not let you call back on a known number". |
| i2-2-95ceb31a.6 | PASS | FAIL | PASS | The stem rules out brand impersonation in plain words ("do not use the company's name, logo or style; they attack its product"), and typosquatting and watering hole are web terms. That leaves the key as the only option about false information. Adding misinformation would repeat 95ceb31a.2's decision, so the decision stays brand impersonation against disinformation, with information terms as decoys. | Stem: "A brand protection analyst at a footwear company finds posts claiming its running shoes cause foot injuries. The company's tests show no such link, and the posts came from the personal accounts of a rival maker's marketing staff, who knew the claim was false." Options: key "Disinformation" (why unchanged); "Brand impersonation" (why: "Brand impersonation poses as the company with its name, logo or style; these staff posted as themselves and attacked the product."); "Malinformation" (item i2-2-95ceb31a; why: "Malinformation is true information used out of context; this claim is false."); keep "Typosquatting". Remove "Watering hole". detail: "the personal accounts of a rival maker's marketing staff". Explain: "Brand impersonation poses as the company; malinformation uses true facts. Staff posting a claim they know is false, as themselves, spread disinformation." |
| i2-2-127e20b6.5 | PASS | FAIL | PASS | "Registering misspelled domains" is ruled out by the stem's plain words "the real ... site", with no security knowledge needed. The certificate and phishing options need knowledge, so they stay. | Replace "Registering misspelled domains" with "Blocking pop-up windows in browsers" (why: "Planted code runs in the page itself and needs no pop-up; a pop-up blocker does not stop it."). Rest unchanged. |
| i2-2-3508513c.7 | PASS | FAIL | PASS | Key D repeats the stem's "registering misspelled", a word-level echo. Key A ("lookalike") and the certificate option are fine. | Key D t: "Buying likely variants of the portal domain" (why unchanged). Rest unchanged. |
| i2-2-27f7e27b.5 | PASS | FAIL | PASS | "Lookalike domains reached by typos" is ruled out by the stem's plain words "never leave trusted ... websites". | Replace it with "Extensions from the browser's official store" (why: "An extension is installed by the user's choice; drive-by code needs no install step."). Rest unchanged. |
| i2-2-27f7e27b.6 | PASS | PASS | PASS | Solver "MILD": all four are gerund controls of similar length. HTTPS and the password manager sound protective to a non-knower, so the key needs knowledge. The key why says "limit", not "stop", so it is not absolute. | none |

## Near scenes and decisions in 2.2
- 65e2fa17.7 after the fix: its key (a warranty) differs from 65e2fa17.3 (source) and 65e2fa17.2 (inspection). A
  warranty also stops being a decoy in .3 under the fix there.
- 95ceb31a.6 after the fix: Malinformation is a wrong option in .2 too, but .6 turns on "posted as themselves" against
  brand impersonation, and .2 turns on fake accounts against misinformation.
- 5e68d194.7 against 7ed0784b.3 and .5: see that row's heads-up.
- 127e20b6.5's pop-up option and 27f7e27b.5's extension option appear nowhere else in 2.2.

## Not verified
- The primary sources were not re-read this session; their excerpts come from rechecks A and B.
- None of the fix wording has been through the preview build or C24 (C14 may refuse a term; C10 length warnings).
  The writer should run both.
