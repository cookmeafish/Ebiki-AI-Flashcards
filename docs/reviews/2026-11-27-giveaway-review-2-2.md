# Giveaway rewrites 2.2: review (passes 1, 3 and 4)

Reviewer: a review agent that did not write or earlier review these rewrites. Date: 2026-11-27. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Scope: the 29 ids rewritten in
[the 2.2 fixes](2026-11-27-giveaway-fixes-2-2.md) after [the 2.2 re-judge](2026-11-27-giveaway-rejudge-2-2.md).
Related: [calibration](2026-11-26-giveaway-calibration.md), [2.2 pass 4](bank-2-2-pass4.md),
[1.3 pass 4](bank-1-3-pass4.md), [oversight fact check A](2026-11-25-oversight-2-2-factcheck-A.md),
[oversight recheck D](bank-2-2-oversight-recheck-d.md), [mark tells](2026-11-27-mark-tells.md).

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 29 at the start and at the end: identical. Nothing in the
  bank or stamps was edited; the stamp script was not run.
- Each rewrite was compared with its text before commit 248bdb5 (git), and each id was grepped in
  `docs/reviews/bank-2-2-*.md`, the 2026-11-25 oversight fact checks, the 2026-11-24 source sweeps, the code sweep and
  the mark-tell sweep. Fix-added clauses checked present: 1c5ae044.2 decoy why "not proven to the reader, so it can be
  faked"; 1c5ae044.3 key why and explain "not proven to the person receiving it"; 691ab9ea.7 key why "catches much of"
  and explain "narrow"; d05d1d80.6 firmware why and explain "on its own it usually leaves"; 04f1fe75.8 explain "most
  likely" and the elevator technician scene; 7c218a79.3 explain "In this case". None dropped. No answer turns on the
  supplier, vendor or MSP boundary; de32c64f.1 says "many clients", matching the card's "many or all"; d05d1d80.6 keeps
  "anyone who can reach the login"; the DMARC decoys (c4741f77.1, 7c218a79.6) say sender records do not cover
  lookalike domains.
- Pass 3 first question for each: could a reader who knows no security pick the key? Each tell is ruled FIXABLE (exact
  fix) or INHERENT/WEAK (passes) by the calibration line (rewrite only when a non-knower lands on the key alone; a tell
  that narrows to two, or a key that is the plain meaning of the term or object, passes).
- Artifact marks: 1c5ae044.3 [0, 2] sender and link; 691ab9ea.6 [1, 2, 3] three browser lines; 14b90d03.7 [1, 2] both
  Harbor-Staff lines; 5e68d194.5 [1 to 4] all control lines; 7ed0784b.7 [1, 2] both allow rules; 9587385b.4 [0, 1];
  04f1fe75.8 [1, 2, 3]; 56057007.7 [1, 2] story and request. Every mark covers evidence beyond the answer's line.
- Option `item` ids checked against what each option names, and the level 1 rule (only cards taught at or before). One
  fail (04f1fe75.7); one optional change folded into the c4741f77.7 fix.

## Sources read this session
- CISA AA22-131A, Protecting Against Cyber Threats to Managed Service Providers and their Customers,
  https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a : MSP accounts "not assigned to internal
  administrator groups"; least privilege; MFA "on all accounts that have access to customer environments"; "a dedicated
  virtual private network (VPN)"; log, monitor and audit MSP accounts; a vulnerable MSP as "an initial access vector to
  multiple victim networks".
- MITRE ATT&CK T1189 Drive-by Compromise, https://attack.mitre.org/techniques/T1189/ : mitigations M1048 sandboxing
  ("sandbox escapes may still occur"), M1050 exploit protection, M1021 restrict web-based content (ad and script
  blocking), M1051 update software ("helps prevent the exploit phase").
- Microsoft Learn, Safe Links overview, https://learn.microsoft.com/en-us/defender-office-365/safe-links-about : URLs
  rewritten so a click is scanned before the page opens; URLs also scanned before delivery; the "check via API only"
  scenario: "The link was legitimate on delivery, but was later weaponized ... Jim is phished".
- RFC 7489 (DMARC) section 2.4, https://www.rfc-editor.org/rfc/rfc7489.html : "DMARC does not address the use of
  visually similar domain names ("cousin domains")" nor display name abuse.
- Australian SMS Sender ID Register, explained by a participating provider,
  https://www.aussiebroadband.com.au/help-centre/mobile/what-you-need-to-know-about-the-sms-sender-id-register/ :
  applicants "must pass an identification check"; from 1 July 2026 a text with an unregistered sender ID "will display
  as "Unverified" instead of your brand name", and telcos may block them. A web search also returned ComReg (Ireland)
  sender ID registry pages saying unregistered IDs are labelled "Likely Scam" and to be blocked (the ComReg page itself
  redirected and was not read; the Australian page is the one relied on).
- Cards `i2-2-*`, `i4-5-feb6a7f3`, `i1-2-a47c7ca5`, `i4-1-ba663718` in `public/careers/security-plus-sy0-701.json`;
  `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.2 in full.
- Resting on the card and chapter only (no primary source read, none contradicting found): WPA3, Enhanced Open and
  802.1X facts (307fa1c4.4, 14b90d03.7), SVG script and metadata (691ab9ea.6, .7), client-based vs agentless,
  default credentials, phishing warning signs, pretexting and impersonation, brand impersonation defenses.

## Totals
- Pass 1: 27 PASS, 2 FAIL. Pass 3: 22 PASS, 7 FAIL. Pass 4: 27 PASS, 2 FAIL.
- PASS all three: 20 of 29.

## Writer's doubts
- 1c5ae044.3 "The carrier confirmed the district owns it": yes, it can be true. Australia's register (in force from
  1 July 2026) verifies who registers a sender ID and marks unregistered names "Unverified"; Ireland runs a similar
  registry. In such a country a text showing the district's name may have been checked, so the decoy fairly describes
  the scene: CONTESTED, FAIL (fix below). The same source touches 1c5ae044.1 "Its sender name is verified by the
  carrier": FAIL, fix below. The key "Whoever sent it chose the name it shows" stays true everywhere.
- 3daafe07.5 "Monitoring for unknown Bluetooth devices": accurate, a real neighbor, item `i2-2-e2b7ce9e` right. It
  shares "unknown devices" with the key, so the key no longer owns the word. The residual pull (wired vs radio) is
  everyday knowledge and the key is the plain meaning of the need: INHERENT, passes.
- 04f1fe75.7 access control vestibule: accurate (a vestibule stops slipping in at the door, not roaming after sign-in).
  Two decoys fall by reading (visits already confirmed), which narrows to the key and the vestibule, which needs
  knowledge: passes the line. Fails only on items (the vestibule option should name its 1.2 card).
- 7ed0784b.7 "# payroll database": INHERENT. Least privilege is the plain meaning "only what the job needs", which is
  what the comment lets a reader see. Passes.
- 27f7e27b.3 "closes the flaws": INHERENT (updating old software is the plain fix for its flaws; MITRE M1051). The
  decoys are the real drive-by mitigations and their whys are true. Passes.
- 04f1fe75.8, 9587385b.5, 56057007.7: INHERENT, pass. 04f1fe75.8 narrows to the key and "tailgated" (needs the term);
  9587385b.5 urgency and a wrong domain are the plain signs; 56057007.7 "pretext" in plain English is the false reason.

## Per question

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-2-a91a6faa.3 | PASS | PASS | PASS | INHERENT: a recorded spoken message on desk phones is plainly voice; "mailbox" and "message" now pull to email and the message-based group. | none |
| i2-2-c4741f77.1 | PASS | PASS | PASS | Decoys are real misconceptions (RFC 7489 2.4 for lookalikes; chapter for hacked mailboxes). Key is the plain meaning of a vector as a way in: INHERENT. | none |
| i2-2-c4741f77.7 | PASS | FAIL | PASS | The key alone acts on links, and "web address" is a link to anyone: a non-knower lands on it. The decision the stem pins (at the moment of the click, a site that turns harmful later) is only tested if another option also acts on links. | options[2]: t "Link scanning at delivery", item null, why "Scanning at delivery checks each link once as the message arrives; a site that turns harmful later still passes." options[1].item: "i4-1-ba663718". explain: "Link rewriting acts at the moment of the click. Link scanning at delivery checks links only as the message arrives, attachment sandboxing opens files, and DMARC checks where mail came from." (Microsoft Safe Links page: "legitimate on delivery, but was later weaponized".) |
| i2-2-1c5ae044.1 | FAIL | PASS | FAIL | CONTESTED: "Its sender name is verified by the carrier" is true for registered sender IDs where a register exists (Australia from 1 July 2026: identification check, unregistered shown "Unverified"). p3 INHERENT (texts are not email). | options[3]: t "Its lures usually need a link to work", item null, why "Many smishing texts give a phone number or email address to contact instead of a link." (d2a.md Smishing: a text that only says "call this number" is still smishing.) |
| i2-2-1c5ae044.2 | PASS | PASS | PASS | WEAK: small screens are everyday knowledge (the tested point); the sender decoy is off the link question but kept for its fix-added why. Narrows, not to the key alone by form. | none |
| i2-2-1c5ae044.3 | FAIL | PASS | FAIL | CONTESTED: "The carrier confirmed the district owns it" can be true where a sender ID register verifies names (Australia, Ireland). Key why says flatly "an attacker can set it to the district's name", which a register blocks. p3 fine: ask no longer restated, mark on sender and link. | options[2]: t "The name proves which number sent it", item null, why "A name shown in place of a number hides the sending number, and the reader cannot check who set it." options[1].why: "The name or number a text shows is not proven to the person receiving it, so in most places an attacker can set it to the district's name; nothing in this text shows it was checked." (explain unchanged.) |
| i2-2-8b495cdb.5 | PASS | FAIL | PASS | Key still restates the thread (link ignored, then a second try); option 1 falls to "outside account" and option 3 to "both carried links", so a reader matches the story to the key alone. | options[1]: t "Chat lures must build rapport before any link", item null, why "The first link came before any friendly messages; the rapport came only after it was ignored." (Now two options match the story's words; only the order of events in the stem decides.) |
| i2-2-691ab9ea.6 | PASS | PASS | PASS | Mark covers three of the four option lines. | none |
| i2-2-691ab9ea.7 | PASS | PASS | PASS | WEAK: "active content" sits near "ran a script", but stripping metadata is a fair lure; sandboxing script is the plain fix. Fix clauses kept. | none |
| i2-2-8b31aa6a.2 | PASS | FAIL | PASS | Both agentless options contradict "installed on all 900 laptops" by their descriptions, so the labels (the thing tested) are never needed; of the two left, everyday sense picks "each copy must be updated". | options[1]: t "Agentless: each laptop's copy must be updated", why "Agentless software installs nothing on the laptops; an app installed on each laptop is client-based." options[2]: t "Agentless: the vendor's fix covers every copy", why "Agentless means nothing is installed locally, and this app is installed on each laptop; publishing a fix changes no installed copy." (items stay i2-2-8b31aa6a; the four options form label by description pairs.) |
| i2-2-307fa1c4.4 | PASS | PASS | PASS | WEAK: the two "end to end" decoys lean on the claim being corrected, narrowing to two; the radio-link decoy needs knowing what WPA3 encrypts. | none |
| i2-2-14b90d03.7 | PASS | PASS | PASS | INHERENT: "evil twin" plainly means a copy; the enterprise sign-in line is the knower's detail. Mark on both Harbor-Staff lines. | none |
| i2-2-3daafe07.5 | PASS | PASS | PASS | INHERENT (see doubts). | none |
| i2-2-d05d1d80.6 | PASS | PASS | PASS | INHERENT: changing default passwords is the plain control. Old optional note stands (an install checklist makes "Prefer models" a buying step): optional stem "A consultant at a vineyard writes the buying and install checklist for forty soil sensors; the model on order ships with the same factory password on every unit." | none (optional stem above) |
| i2-2-5e68d194.5 | PASS | FAIL | PASS | The report prints two decoys' own words ("dedicated provider" for "Use a dedicated connection for providers", "log" for "Log and monitor provider activity"), so those fall by word matching, not knowledge. Facts match AA22-131A. | artifact.lines[2]: "Connection: VPN profile hvac-only, no other users". artifact.lines[4]: "Sessions: captured by the jump host, kept 90 days". options[0].why: "The report shows the contractor's sessions are captured by the jump host and kept, so provider activity is logged." options[1].why: "The hvac-only VPN profile that no one else uses is a dedicated provider connection." (mark unchanged.) |
| i2-2-de32c64f.1 | PASS | PASS | PASS | INHERENT (a provider serving many clients); two decoys hedged, key not alone in hedging. | none |
| i2-2-de32c64f.9 | PASS | PASS | PASS | INHERENT: remote management is plainly the access into the company. | none |
| i2-2-7ed0784b.7 | PASS | PASS | PASS | INHERENT (see doubts); mark on both allow rules. | none |
| i2-2-9587385b.4 | PASS | PASS | PASS | INHERENT: shown vs real target is the plain meaning of a mismatched link; all options are link signs; mark on both lines. | none |
| i2-2-9587385b.5 | PASS | PASS | PASS | INHERENT. Soft: "meant to rush" reads intent into the key alone. | optional: options[3].t "A deadline in the text" |
| i2-2-57f77aca.3 | PASS | FAIL | PASS | Key still restates the stem (his phone holds company email and codes) and is the only option about the company; the decoys are about his phone or carrier. | stem: "A security lead at a logistics company learns that a driver entered his details on a smishing page sent by text to his own phone. The company lets staff read work email and approve sign-ins on their own phones." detail: "The company lets staff read work email and approve sign-ins on their own phones." options[0]: t "Attackers can now send texts as the company", item null, why "Sender names and numbers can be faked without anything from the victim; falling for a text does not give attackers the company's identity." options[1].t: "His phone may hold access to work accounts" (why unchanged). options[2]: t "The carrier will now copy company texts to attackers", why "Falling for a smishing text does not make the carrier send messages anywhere." options[3]: t "The text can reach the company's mail server next", why "A text travels over the phone network to one phone; it opens no path into the mail server by itself." (explain unchanged.) |
| i2-2-04f1fe75.7 | PASS | FAIL | PASS | Narrows to key and vestibule (passes the line), but items: the vestibule option names no card though `i1-2-a47c7ca5` exists; call-back and known-channel verification are controls from named cards. | options[3].item: "i1-2-a47c7ca5". options[0].item: "i2-2-ca2f801f". options[2].item: "i2-2-04f1fe75". |
| i2-2-04f1fe75.8 | PASS | PASS | PASS | INHERENT (see doubts); "most likely" kept. | none |
| i2-2-56057007.7 | PASS | PASS | PASS | INHERENT; mark on story and request. | none |
| i2-2-56057007.8 | PASS | PASS | PASS | INHERENT: a story is something a person tells; "story" no longer in the keys; the decoy page "claimed" too. Tampered router removed (no supplier boundary). | none |
| i2-2-56057007.9 | PASS | FAIL | PASS | Every decoy agrees with the trainer whom the analyst disagrees with: if email pretexts are "phishing", in-person ones "tailgating" and pretexting is "the phone form of phishing", pretexting is phone only. The stem rules them all out; the key is the only broadening option. | options[0]: t "Pretexting needs a claimed identity as well", item "i2-2-04f1fe75", why "A claimed identity is impersonation; the two often come together, but the invented story alone defines pretexting." options[2]: t "Pretexting covers any lure that creates urgency", item null, why "Urgency is a lever many attacks pull; pretexting is defined by the invented story, not by urgency." options[3]: t "Pretexting is the in-person form of phishing", item null, why "Phishing is the email lure; pretexting is defined by the story, told in person, by email or by phone." (key and explain unchanged.) |
| i2-2-7c218a79.3 | PASS | PASS | PASS | INHERENT (a download from a fake site may carry malware); all options hedged. Soft: the stem's staff member has no gender, decoy says "Her number". | optional: options[3].t "The staff member's number may join a text campaign" |
| i2-2-7c218a79.6 | PASS | PASS | PASS | DMARC decoy matches RFC 7489 2.4; ask scoped to the chapter, so watermarking's why holds. | none |
| i2-2-27f7e27b.3 | PASS | PASS | PASS | INHERENT (see doubts); decoys and whys match MITRE T1189 (sandbox, exploit protection, script and ad blocking reduce; update prevents). | none |

## Still weak
- The proposed texts are not built or blind solved; the writer should run the build preview and one blind solve on
  the 9 changed ids.
- 57f77aca.3 after the fix still maps "read work email and approve sign-ins" to "access to work accounts" for a careful
  reader; the decoys now all speak of the company, which removes the "only one about the company" tell, not that map.
- The sender ID register finding touches other 2.2 questions and the card line "not proven to the person receiving
  it" in general; only the two ids in scope are failed here. A writer may want to add "in most places" where an SMS
  why line or decoy depends on it (1c5ae044.2 decoy why, 1c5ae044.7 and .9, the card's key point).
- Scene and decision reuse for the proposed options was checked by text search in 2-2.json only.
