# Bank 2.2: oversight recheck D of 10 questions (passes 1, 3, 4)

Date: 2026-11-25. Reviewer: recheck agent D, which did not write or rework these questions. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Related: [recheck A](bank-2-2-oversight-recheck-a.md),
[recheck B](bank-2-2-oversight-recheck-b.md), [recheck C](bank-2-2-oversight-recheck-c.md),
[oversight fixes](bank-2-2-oversight-fixes.md), [1.3 pass 4 method](bank-1-3-pass4.md).

No question and no stamp was edited; the stamp script was not run.

## Standard used
Pass 3 first asks the test-wise question: could a reader who knows NO security pick the key from wording alone (the
stem or ask paraphrasing the key, a distinctive shared word, the key differing in form or timing, wrong options ruled
out by plain wording or everyday knowledge)? A stem detail that only a knowing reader maps to the key is required by
B3 and is not a tell. The coordinator's three solver flags are ruled FIXABLE (wording can change without losing what
is tested) or INHERENT (the key is what the tested concept means, so any fair question on that decision carries it;
it passes like a recall question). Then: exactly one defensible answer (exactly one non-fitting option for the NOT
question), each wrong option failing a stated stem detail, nothing turning on the supplier, vendor or MSP boundary,
no near scene or same decision elsewhere in 2.2. Pass 1 and pass 4: every fact against the card, d2a.md 2.2 and the
primary sources below; CONTESTED = a reputable source places a wrong option inside the concept.

## Hash check
`questionHash(shapeExamQuestion(q).q)`, first 16 hex characters, at start and end: identical for all 10.

| id | rev | hash |
|---|---|---|
| i2-2-d05d1d80.4 | 4 | b06f0158c8d30a57 |
| i2-2-7ed0784b.3 | 4 | bc4712ae66b48f0a |
| i2-2-65e2fa17.3 | 4 | 686ef0239291a374 |
| i2-2-65e2fa17.7 | 4 | 6d62300c6bc42320 |
| i2-2-ae80dcbc.5 | 4 | c3d060103611887c |
| i2-2-ae80dcbc.8 | 4 | cfbae3f7a3940b25 |
| i2-2-95ceb31a.6 | 4 | b0978cb8c2eaee81 |
| i2-2-127e20b6.5 | 4 | af9e7723a3f4834f |
| i2-2-3508513c.7 | 4 | 870aca009fb1265d |
| i2-2-27f7e27b.5 | 4 | cff9770ba5e6b51c |

## Sources read this session
- CWE-798 (cwe.mitre.org/data/definitions/798.html): "a simple password is hard-coded into the product", "the same
  for each installation", "it usually cannot be changed or disabled by system administrators without manually
  modifying the program, or otherwise patching the product."
- NIST SP 800-161r1-upd1 (nvlpubs.nist.gov, full PDF, text extracted): SR-10 "Products or components should be
  inspected prior to use and periodically thereafter", evidence of tampering; SR-11 anti-counterfeit policy, "helps
  prevent counterfeits through the use of authorized suppliers"; SR-11(3) anti-counterfeit scanning. Warranties
  appear only as acquisition constraints (Appendix tables), never as an anti-counterfeit control.
- CISA MDM page (cisa.gov/mdm, Wayback copy of 2022-06-02; the live page is gone): "Misinformation is false, but not
  created or shared with the intention of causing harm. Disinformation is deliberately created to mislead, harm, or
  manipulate ... Malinformation is based on fact, but used out of context to mislead, harm, or manipulate."
- FCC "Caller ID Spoofing" guide (fcc.gov/consumers/guides/spoofing, read with curl): "Spoofing is when a caller
  deliberately falsifies the information transmitted to your caller ID display to disguise their identity."
- MITRE ATT&CK T1189 Drive-by Compromise: legitimate site compromised to inject code; malicious ads through legitimate
  ad providers; scripts or iFrames inserted through user-controllable content; mitigations update browsers and
  plugins, sandboxing, exploit protection, ad and script blocking.
- ICANN domain status page (icann.org/resources/pages/locked-2013-05-03-en): "Domain names can be locked to protect
  against unauthorized changes."
- Wikipedia "Typosquatting": legitimate site owners register typo domains "to block malevolent use of the typo domain
  by others" (defensive registration). Wikipedia "Drive-by download": the term usually covers "a download which was
  authorized by a user without understanding what is being downloaded" (a Trojan horse example), as well as downloads
  without the user's knowledge.
- The 2.2 cards (course package items for the eight cards involved, plus i2-2-7c218a79); d2a.md 2.2 sections Voice
  call, Drive-by, Default credentials, Supply chain, Vishing, MDM, Watering hole, Brand impersonation, Typosquatting;
  every 2.2 bank question on these eight cards (overlap scan).
- Failed, not used: fcc.gov/consumers/guides/spoofing-and-caller-id and fcc.gov/spoofed-robocalls (403 to WebFetch),
  cloudflare typosquatting page (403), CISA MDM PDFs (404), NIST CPRT catalog page (no control text).

## Totals
- 10 checked. p1: 9 PASS, 1 FAIL (27f7e27b.5, CONTESTED). p3: 8 PASS, 2 FAIL (ae80dcbc.8, 27f7e27b.5). p4: 9 PASS,
  1 FAIL (27f7e27b.5).
- Coordinator flags: all three INHERENT (d05d1d80.4, ae80dcbc.5, 95ceb31a.6), so they pass.

## Coordinator flags
1. d05d1d80.4, INHERENT. The chapter's only claim about hard-coded passwords is that they cannot be changed, which is
   why they are worse; CWE-798 says the same. Any question on "why is hard-coded worse" has that as its key, and a
   stem that avoids the word still has to say the password is fixed. The three wrong options are true of the
   hard-coded password too; ruling them out needs knowing they are equally true of ordinary defaults. A consequence
   version (what fix the maker must ship) was weighed and rejected here: it leans on CWE-798 beyond the card and the
   chapter, and every draft brought in a new tell (a shared "firmware" word, "already installed" ruling out decoys).
2. ae80dcbc.5, INHERENT. The ask is the chapter's name for the pattern, and the name describes its mechanism (the
   victim calls). The shared "call" is not unique to the key: "Caller ID spoofing" carries it too, and "Business email
   compromise" shares the stem's "email", pulling a non-knower the other way. Telling callback vishing from caller ID
   spoofing (who places the call) needs knowledge. A "why it works" or defense ask would repeat ae80dcbc.3 (call back
   on the directory number) or turn on a self-initiation detail the stem would have to state.
3. 95ceb31a.6, INHERENT. "Knew the claim was false" is the intent the card says defines disinformation, and the key
   is a definition match by design; dropping it would leave a rival's false post that could be believed, so the key
   would rest on a guess. The decision tested is disinformation against brand impersonation and malinformation: the
   stem's "brand protection analyst" shares "brand" with the decoy, which pulls a non-knower away from the key, and
   malinformation is ruled out only by knowing it means true information.

## Questions

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-2-d05d1d80.4 | PASS | PASS | PASS | Inherent (flag 1). CWE-798 backs the key why and the explain. Each wrong why is true of ordinary defaults (card: published in manuals and lists). | none |
| i2-2-7ed0784b.3 | PASS | PASS | PASS | The key's word "assessment" is not in the stem; "has no other view of its practices" is plain, but references (which share the stem's "school districts") look just as sensible to a non-knower, and so do a notice clause and encryption. Each wrong why fails "how the vendor protects the data now". Card: assess before onboarding. Near decisions: 5e68d194.7 heads-up from recheck C stands. | none |
| i2-2-65e2fa17.3 | PASS | PASS | PASS | Seller ratings and a seller's declaration are tempting to a non-knower; the key is SR-11 (authorized suppliers). No word in the key comes from the stem. | none |
| i2-2-65e2fa17.7 | PASS | PASS | PASS | Exactly one item does not help: SR-11 (authorized suppliers), SR-10 (inspect prior to use) and an authenticity check with the maker each do; SP 800-161r1 never treats a warranty as an anti-counterfeit control. All four items are set at purchase or receipt. Heads-up, not a fail: an unqualified "warranty" could be read as the maker's own warranty, which some makers tie to authorized channels (not checked against a source this session). Optional hardening: "Require a two-year repair warranty from each seller", why "Any seller, a counterfeiter included, can offer a repair warranty; it neither shows a part is genuine nor reveals tampering." | none required |
| i2-2-ae80dcbc.5 | PASS | PASS | PASS | Inherent (flag 2). FCC: spoofing falsifies the caller ID display of the caller's own call, so the Caller ID spoofing why holds. Smishing and BEC whys hold. "Callback phishing" is in d2a.md line 325. TOAD in the explain was not re-checked this session. | none |
| i2-2-ae80dcbc.8 | PASS | FAIL | PASS | Two wrong options are ruled out by everyday knowledge of phones, not security: nobody believes a call shows the caller your screen or reads your texts. The third (a caller refusing a callback) is a plain red flag. A non-knower keeps the two keys. | Replace "A call can reveal codes sent to your phone" with "A cloned voice can answer a callback to a known number" (item null; why: "Calling back a known number reaches the real person, not the cloned voice; that is why the card names that callback as the defense."). Replace "A call can show the caller your screen" with "A spoofed caller ID can hide the call from your call log" (item null; why: "Spoofing changes only the number shown; the call still appears in your call log, under the fake number."). Keep the two keys, "A caller will not let you call back on a known number", stem, ask, detail and explain. Both new options are false claims about the same two disguises as the keys, so a non-knower cannot sort them by plain sense. |
| i2-2-95ceb31a.6 | PASS | PASS | PASS | Inherent (flag 3). CISA MDM definitions back the key, the malinformation why and the explain. Brand impersonation why matches d2a.md (copies a company; disinformation spreads false claims about it). Near: 95ceb31a.2 shares the key but turns on fake accounts against misinformation. | none |
| i2-2-127e20b6.5 | PASS | PASS | PASS | Pop-up blocking is plausible to a non-knower and fails because planted code runs in the page; MITRE T1189 lists patching and content restriction, never pop-up blocking. Certificate why holds (the real site keeps its certificate). Keys are on the card. | none |
| i2-2-3508513c.7 | PASS | PASS | PASS | The decoy "Adding the misspelled names to the portal's certificate" carries the stem's "misspelled" and pulls a non-knower away from the keys. Registrar lock why matches ICANN (protects against unauthorized changes to the grocer's own domain). Defensive registration matches the card and Wikipedia. | none |
| i2-2-27f7e27b.5 | FAIL | FAIL | FAIL | CONTESTED: Wikipedia's "Drive-by download" says the term usually covers a download the user authorized without understanding it (a Trojan), which is what a fake download button delivers, so a knowing reader can defend a third answer; the why "a drive-by needs no file opened" states an absolute that source contradicts. "Extensions from the browser's official store" carries a milder version of the same risk (a user-authorized install). Form: the key "Compromised legitimate sites" is the only option without "on real sites" once the decoys are aligned. | Options (select two, all "on real sites"): key "Injected scripts on real sites" (item i2-2-27f7e27b; why: "The card lists injected scripts: code planted in a real page runs when it loads."); key "Malicious ads on real sites" (why unchanged); "Tracking cookies on real sites" (item null; why: "A cookie is stored data, not code; it cannot probe or exploit the browser."); "Expired certificates on real sites" (item null; why: "An expired certificate is a warning about the site's identity; it delivers no code to the visitor."); keep "Fake support pop-ups on real sites" (why unchanged). Remove "Fake download buttons on real sites", "Extensions from the browser's official store" and "Compromised legitimate sites". Stem, ask, detail and explain unchanged (the explain already names injected scripts). |

## Near scenes and decisions in 2.2
- ae80dcbc.8 after the fix: the callback decoy tests the card's defense but asks why lures are hard to spot, not what
  to do; ae80dcbc.3 (call back on the directory number) stays the only question on the defense itself. The call log
  decoy appears nowhere else.
- 27f7e27b.5 after the fix: injected scripts and malicious ads are keys nowhere else in 2.2 as a pair; 27f7e27b.9
  (script and ad blocking) is a control decision, not a route. Cookies and expired certificates appear nowhere else.
- 65e2fa17.3 and .7: different keys (source against warranty); .2 is the inspection decision.

## Not verified
- None of the fix wording has been through the preview build or C24 (C14 may refuse a term; C10 length warnings).
- TOAD (ae80dcbc.5 explain) and the maker-warranty reading (65e2fa17.7 heads-up) were not checked against a source
  this session.
- The FCC page does not state outright that a spoofed call still appears in the call log; that rests on the FCC
  definition (only the displayed information is falsified).
