# Question bank 2.2, review B: pass 1 and pass 3 (165 questions)

Reviewer: an agent that did not write these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`, the 165 ids in the b14 blind set `blind-a22-2.json`
(d05d1d80.5 to .9 and all ten slots of 5e68d194, de32c64f, 7ed0784b, 65e2fa17, 867735a5, 9587385b, ae80dcbc,
57f77aca, 95ceb31a, 04f1fe75, fb0ca70e, 56057007, 127e20b6, 7c218a79, 3508513c, 27f7e27b). No question, stamp or bank
file was edited; bank-stamp.mjs was not run.
Related: [sweep 2.2 sources](2026-11-24-sweep-2-2-sources.md), [sweep 2.2 sources b](2026-11-24-sweep-2-2-sources-b.md),
[bank 2.1 review A](bank-2-1-review-a.md), [bank 2.1 round 2](bank-2-1-round2.md),
[plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

## Sources read
- Chapter `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.2 in full (lines 237 to 713, as corrected today).
- The 2.2 cards in `public/careers/security-plus-sy0-701.json` (and `cards/d2-cards.r12.json` for the corrected
  definitions), plus every outside card an option names: i2-5-a7bcfccc segmentation, i2-5-c983ca0e patching,
  i5-3-db4d2faa vendor assessment, i4-6-c8d6072b MFA, i2-4-845c48e2 DNS attacks, i2-1-2cf358a6 shadow IT,
  i2-1-5d300acf insider threat. Every `item` in the file exists. No tailgating card exists (04f1fe75.5 key `item` null is right).
- The two 2.2 source sweeps (their quotes of RFC 7489, Microsoft account docs, CISA AA22-131A, FBI IC3 PSA240911,
  3GPP TS 23.040, FCC pages). No primary page was re-opened this session. One FAIL rests on outside knowledge not read
  this session: NIST SP 800-161r1 uses "supplier" for any provider of a product or service, software included
  (7ed0784b.4); the fix removes the dependence on it either way.
- Every other 2.2 question (stems, asks, keys) and a keyword scan of 1-3, 1-4 and 2-1 for reused scenes.

## Totals
| Result | Count |
|---|---|
| Reviewed | 165 |
| PASS both passes | 145 |
| FAIL | 20 |
| of which pass 1 | 2 (d05d1d80.7 old "anyone" absolute; 7ed0784b.4 contested vendor vs supplier) |
| of which pass 3, same decision in a near scene (2.1 lesson) | 8 (de32c64f.3, 7ed0784b.9 (also no role), 65e2fa17.2, 867735a5.8, 95ceb31a.8, fb0ca70e.8, 04f1fe75.8 scene, 04f1fe75.9 scene vs ca2f801f.5) |
| of which pass 3, no person or role in the stem | 8 (de32c64f.2, de32c64f.4, 7ed0784b.2, 7ed0784b.6, 65e2fa17.6, 56057007.3, 56057007.5, 127e20b6.4) |
| of which pass 3, ask wording or item tag | 2 (3508513c.8, 57f77aca.5) |

Role rule applied: a stem passes when a person appears (an analyst, staff, clerks, customers); it fails when only
organizations, a form or "attackers" appear (the 1.3 reviews failed the same pattern).

## Blind solver flags
- d05d1d80.8 (change default logins vs segment): PASS. The ask says "against this vector", the stem keeps the pages
  reachable from the security office, and the runner's why says the published login still works there. Changing the
  default removes the vector; segmentation only narrows who reaches it.
- 7ed0784b.4 (vendor vs supplier for a software maker's update): FAIL p1. The chapter files a vendor's poisoned update
  under vendor, but NIST supply chain usage calls any product or service provider, software makers included, a
  supplier, so the Supplier option is also a fair description. Fix replaces it.
- 867735a5.5 (order of social engineering steps): PASS. The ask is scoped to "the chapter", whose list is research,
  channel, lever, small action; every wrong order has a sound reason.
- 95ceb31a.5 (order of a disinformation campaign): PASS. Scoped to "the card", whose keyPoints give exactly that order.
- 3508513c.8 (typosquatting vs brand impersonation): FAIL p3, ask only. The chapter settles it (the misspelled address
  decides), but "MOST likely" asks about likelihood when both labels are certain. Fix ties the ask to how staff arrived.
- 27f7e27b.9 (drive-by filed under vulnerable software): PASS. The card's category is "Vulnerable software", the stem
  says the attack exploits browser and plugin flaws, and no other option is a fair home.

## Writer contest notes
- Phishing .8 (whaling vs spear phishing): PASS. MOST plus a partly runner whose why says spear phishing is true but
  less precise; matches the chapter's "whaling fits too".
- Vishing .5 ("callback vishing"): PASS. The ask asks for the chapter's name. Optional: add "also called callback
  phishing" to the explain, since the voice call section uses that name.
- Typosquatting .4 (another top-level domain): PASS. The chapter's typosquatting steps list "the brand with .co
  instead of .com"; domain hijacking is ruled out by the stem.
- Impersonation .5 (tailgating key): PASS. The stem rules out a claimed identity and a story; the chapter defines
  tailgating as following someone through a door unnoticed.
- Order questions (867735a5.5, 95ceb31a.5, 57f77aca.9, 127e20b6.8): PASS, each scoped to the chapter or card list.

## Absolute sweep
Checked for the corrected absolutes: "anyone" log in (one hit, d05d1d80.7, FAIL), MSP reaches "every" client (none;
de32c64f keys say "many"), "only" process controls stop BEC (none; fb0ca70e.8 explain says "main way"), DMARC "stops
spoofing" (none; fb0ca70e.7 says only that checks pass for a hacked mailbox), unsupported "forever", built-in accounts,
SMS sender authentication, "for good" (none in these cards). "Would never" claims in why lines: none.
Soft, not failed: "caller ID ... proves nothing" (ae80dcbc.1 key why, .3 option 1 why, .7 explain). Sweep b judged
caller ID "not proof of identity" fine; optional wording "is not proof of who is calling".

## Near pairs judged PASS (different decision, or different scene and form)
- 65e2fa17.4 vs .5: same switch scene, different decisions (why still a risk vs which path).
- 127e20b6.2 vs .7 and 7c218a79.2 vs .7: same decision, but the scene is the concept's own archetype and the forms differ.
- 127e20b6.4 vs 27f7e27b.4: both rest on "drive-by delivers, watering hole targets"; MOST naming vs a two-field pair.
- ae80dcbc.7 vs .9: both a caller asking for a code; naming from a log vs what to conclude and do.
- 3508513c.2 vs .9: both mistyping, different traps (no logo vs how they arrived).
- 5e68d194.3, .5, .9: three provider guidance controls (contract, admin groups, disable unused), each a different control.

## Per question (FAIL rows only; every id not listed passed both passes)
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i2-2-d05d1d80.7 | FAIL | PASS | Key why restates the old absolute: "anyone with the manual can use it". The corrected chapter and card scope it to anyone who can reach the login. | options[1].why: "A default password listed in the manual is public; anyone with the manual who can reach the login can use it, however complex it looks." |
| i2-2-de32c64f.2 | PASS | FAIL | No person in the stem (only "Thirty accounting offices"). | stem: "An incident responder at one of thirty accounting offices finds that the same remote access tool launched a script that deleted every office's backups on one night. Each office pays the same IT support firm, which manages their computers remotely through that tool." (detail unchanged) |
| i2-2-de32c64f.3 | PASS | FAIL | Same decision as de32c64f.6 (the missing MSP control is MFA) in a near scene. | stem: "A security lead at a law firm learns that the firm's MSP technicians sign in with multifactor authentication and reach only the servers they manage, but nothing records what they do once signed in. She wants the control the MSP card names for this gap." options[0].t: "Monitoring of the MSP's sessions"; options[0].why: "The card says to monitor MSP access, and today nothing records what the technicians do." Options 1 to 3 unchanged. detail: "nothing records what they do once signed in". explain: "For MSPs the card says to limit and monitor their access and require MFA. Here access is limited and MFA is on, so monitoring is the missing control." |
| i2-2-de32c64f.4 | PASS | FAIL | No person in the stem. | stem: "An IT director at a dental group says its MSP needs remote access to manage the group's servers, and the group wants to keep that service. She wants to reduce the harm if the MSP itself is breached. Today the MSP's accounts can reach every system in the group." (detail, edge unchanged) |
| i2-2-7ed0784b.2 | PASS | FAIL | No role (only "Attackers"). | stem: "A security analyst at a hospital finds that attackers used login details stolen from a vending machine company's service account to reach the hospital's internal network. The vending company refills and repairs the hospital's machines and does not manage its IT." (detail unchanged) |
| i2-2-7ed0784b.4 | FAIL | PASS | CONTESTED: NIST supply chain usage calls a software maker a supplier, so option 2 "Supplier" also fairly describes the scene; its why rests on the course's narrower use. Blind solver flag. | stem: "An office manager at an architecture firm installs the routine update for the firm's accounting software. The software maker sells the program and answers support calls but does not manage the firm's computers. Attackers had placed a backdoor into the software maker's build system, so the update carried it to every customer." options[2]: t "Watering hole", item "i2-2-127e20b6", why "No website the staff visit was infected; the backdoor came in the software maker's own update." (detail, explain unchanged) |
| i2-2-7ed0784b.6 | PASS | FAIL | No person in the stem. | stem: "A security analyst at a grocery chain reviews an incident. The chain's refrigeration vendor passed a security assessment before it was onboarded last year. Last week its account signed in at 3 AM, outside any service window, and nobody noticed for six days." (detail, edge unchanged) |
| i2-2-7ed0784b.9 | PASS | FAIL | Same decision as 7ed0784b.7 (a maintenance vendor can reach sensitive data; limit it to its equipment), near scene; also no person in the stem. | Replace (slot kept). stem: "A security officer at a hotel group reviews four proposed rules for the elevator vendor, which maintains the elevator controllers remotely." ask: "Which proposed rule goes against the vendor card?" neg: true. options: 0 key "Give the vendor a shared staff account" (item i2-2-7ed0784b) why "A shared account hides who did what, so vendor use cannot be monitored, and it reaches whatever staff can, which breaks least privilege."; 1 "Limit the vendor to the elevator controllers" (null) why "The card asks for vendor access that is limited and segmented to what the vendor maintains."; 2 "Assess the vendor's security before access" (null) why "The card says to assess vendor security before onboarding."; 3 "Log and review the vendor's sign-ins" (null) why "The card asks for vendor accounts to be monitored." detail: "four proposed rules for the elevator vendor". explain: "Vendor access follows least privilege, is segmented, is assessed before onboarding and is monitored. A shared staff account defeats both least privilege and monitoring." word "", runner null, edge null. |
| i2-2-65e2fa17.2 | PASS | FAIL | Same decision as 65e2fa17.5 (which path: supplier) in a near scene (cheap marketplace hardware with a hidden change). | Replace (slot kept). stem: "A receiving technician at a city transit authority unpacks network cards for the fare gates. They came from the maker's authorized distributor, and she must follow the supplier card before they are installed." ask: "Which step should she take before installing the cards?" options: 0 key "Verify the cards' integrity on arrival" (item i2-2-65e2fa17) why "The card says to verify integrity on receipt, which can catch a part altered on its way."; 1 "Register misspellings of the maker's domain" (null) why "This defends against typosquatting, not altered hardware."; 2 "Scan staff email for macro attachments" (null) why "Attachment scanning targets file-based lures, not the cards."; 3 "Turn off Bluetooth discovery on the gates" (null) why "Bluetooth settings do not show whether the cards are genuine." detail: "she must follow the supplier card before they are installed". explain: "The supplier card names two controls: buy from trusted, authorized sources and verify integrity on receipt. The authorized distributor covers the first; checking the cards when they arrive is the second." |
| i2-2-65e2fa17.6 | PASS | FAIL | No person in the stem. | stem: "A risk officer at an agricultural cooperative gets two warnings in one week. The cooperative's remote IT support company reports a breach, and a batch of soil sensors from a parts dealer arrives with altered chips." (detail unchanged) |
| i2-2-867735a5.8 | PASS | FAIL | Same decision as 867735a5.6 and ca2f801f.4 (no flaw used, the victim did the work), near scene (a persuasive phone call). | Replace (slot kept). stem: "A security director at a reinsurance firm drafts the firm's attack surface inventory: servers, open ports, installed software, accounts and vendor connections. Last month an employee wired funds himself after a convincing phone call." ask: "Which item is missing from the inventory?" options: 0 "The patch level of each server" (null) why "Patch level describes flaws in servers already listed; it is not a missing entry point, and no flaw was used."; 1 "The criminal group behind the call" (null) why "The group is the threat actor, who attacks; the inventory lists where an attacker can get in."; 2 key "Staff who can be tricked into acting" (item i2-2-867735a5) why "Social engineering is a vector through people, so staff who can be tricked belong in the attack surface inventory."; 3 "The mail filter's rule set" (null) why "A filter is a control on the email vector, not a point where an attacker gets in." detail: "an employee wired funds himself after a convincing phone call". explain: "The attack surface includes people who can be tricked, not only systems. Social engineering is the vector through them, so staff belong in the inventory." |
| i2-2-95ceb31a.8 | PASS | FAIL | Near twin of 95ceb31a.2: new accounts, identical product harm claim, a lab report that does not exist; "sign of a deliberate campaign" is the decision .2 already turns on. | Replace scene, keep form. stem: "A trust and safety analyst at a camping gear maker pulls these reviews from a retail site after the rating of one tent dropped in a morning." artifact lines: "10:02 1 star, unverified buyer, account age 1 day: \"Tent leaked and the poles snapped.\"", "10:03 1 star, unverified buyer, account age 1 day: \"Tent leaked and the poles snapped.\"", "10:04 1 star, unverified buyer, account age 1 day: \"Tent leaked and the poles snapped.\"", "Prior month: 212 reviews, average 4.6 stars"; mark [0,1,2]. ask: "Which sign points to a deliberate campaign rather than honest complaints?" options: 0 key "Matching reviews from day-old accounts" (item i2-2-95ceb31a) why "Identical text from new accounts that never bought the tent, posted a minute apart, points to coordinated fake reviews."; 1 "A long record of good reviews" (null) why "An earlier record does not show who wrote the new reviews; the new entries are the clue."; 2 "A buyer reporting a real defect" (null) why "None of the reviews comes from a verified buyer."; 3 "A reply from the company's support team" (null) why "No company reply appears in these entries." detail: "unverified buyer, account age 1 day". explain: "Disinformation is often seeded through fake accounts and fake reviews. Identical reviews from day-old accounts with no purchase, posted minutes apart, show coordination rather than honest complaints." |
| i2-2-04f1fe75.8 | PASS | FAIL | Scene reused from 04f1fe75.3 (a visitor claiming to be a fire inspector, identity unchecked). | artifact line 0: "10:02 visitor \"K. Brandt, elevator technician\" signed in at front desk". options[3].why: "The log shows no identity check and no host, so the claim to be an elevator technician was never verified." (rest unchanged) |
| i2-2-04f1fe75.9 | PASS | FAIL | Near scene with ca2f801f.5 (a caller claiming to be payroll asks staff to confirm bank details). | stem: "A trainer at a water utility plays a call in which the attacker says he is from the building security office and that a new door system requires staff to read out their badge numbers." options[0].why: "This swaps them: the claimed role carries authority, and the invented event gives the reason." options[1].why: "Claiming to be the security office supplies authority, and the new door system supplies the reason to help." options[2].why: "Claiming to be the security office is impersonation; only the door system story is the pretext." options[3].why: "The new door system is an invented story, which is pretexting, not a claimed identity." detail: "he is from the building security office and that a new door system requires staff to read out their badge numbers". |
| i2-2-fb0ca70e.8 | PASS | FAIL | Near twin of fb0ca70e.3: payment rules against genuine hacked supplier mailboxes, key "call back on a number on file" in both. | Replace scene, keep select-TWO. stem: "A finance director at a hospital group writes payment rules after a fraud request arrived from a lookalike of a supplier's domain, with one letter changed." ask: "Which controls does the chapter recommend against this kind of request? (Select TWO)" options: 0 key "Check sender addresses for misspellings" (item i2-2-fb0ca70e) why "The chapter's advice includes checking sender addresses for misspellings, which catches a lookalike domain."; 1 "Change factory passwords on routers" (null) why unchanged; 2 "Trust mail whose display name matches" (null) why "A display name is easy to fake; the address behind it is what differs."; 3 key "Verify bank changes on a second channel" (item i2-2-fb0ca70e) why "Verifying any change to payment details through a second, known channel blocks the request whatever mailbox sent it."; 4 "Reply to the sender to confirm" (null) why "A reply goes to the attacker's lookalike address." detail: "a lookalike of a supplier's domain, with one letter changed". explain: "BEC can use a real hacked mailbox or a lookalike domain. Checking sender addresses for misspellings catches the lookalike, and verifying payment changes through a second channel blocks the request either way." |
| i2-2-56057007.3 | PASS | FAIL | No role (only "an attacker"). | stem: "A threat analyst at a hospital learns that, before calling the hospital's help desk, an attacker studied the names on its public ticket portal and the travel dates of its IT director on social media." detail: "studied the names on its public ticket portal and the travel dates of its IT director". |
| i2-2-56057007.5 | PASS | FAIL | No person in the stem (only "An airline's incident form"). | stem: "An incident handler at an airline fills in the form field for the technique that matches the reason the caller gave. The caller had phoned the crew desk saying a sick colleague asked him to collect her ID badge." (detail unchanged) |
| i2-2-127e20b6.4 | PASS | FAIL | No role (only "Attackers"). | stem: "A threat analyst at an aircraft parts maker finds that attackers chose a professional forum that engineers at her firm and one other parts maker visit daily. They planted a script that exploits an old browser flaw, and members with unpatched browsers were infected just by loading the page." detail: "chose a professional forum that engineers at her firm and one other parts maker visit daily". (edge unchanged) |
| i2-2-3508513c.8 | PASS | FAIL | Blind solver flag. "MOST likely" asks about likelihood when typosquatting and brand impersonation are both present for certain; the deciding clue (how staff arrived) is not in the ask. | ask: "Given how the staff reached the page, which term MOST precisely names this attack?" |
| i2-2-57f77aca.5 | PASS | FAIL | The second key, "Vishing: phone call", carries `item` null; it names the vishing card. | options[3].item: "i2-2-ae80dcbc" |

## Optional (not failed)
- d05d1d80.6: an install checklist for sensors already bought makes "Prefer models that force a new password" a
  purchasing step. Optional stem: "A consultant at a vineyard writes the buying and install checklist for forty soil
  sensors; the model on order ships with the same factory password on every unit."
- 7c218a79.3 explain "are never touched": optional "are not touched" (the chapter says the same, so not failed).
- 867735a5.4 is a recall of the card's named defense in a scenario wrapper, the card's third near-definition.

## Not checked
- Key letter spread and length tells (the build checks them; not run here).
- Banks 1-1 and 1-2 were not scanned for reused scenes (1-3, 1-4, 2-1 and the rest of 2-2 were).
