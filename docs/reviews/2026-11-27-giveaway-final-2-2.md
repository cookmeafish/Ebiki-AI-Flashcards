# Giveaway rewrites 2.2: final review (passes 1, 3 and 4)

Reviewer: a review agent that did not write or earlier review these questions. Date: 2026-11-29. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Scope: the 9 ids fixed after
[the 2.2 giveaway review](2026-11-27-giveaway-review-2-2.md). Related: [calibration](2026-11-26-giveaway-calibration.md),
[2.2 pass 4](bank-2-2-pass4.md), [1.3 pass 4](bank-1-3-pass4.md), [oversight fact check A](2026-11-25-oversight-2-2-factcheck-A.md),
[review brief](../../dev/careers/briefs/bank-review-brief.md).

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 9 at the start and at the end: identical. Nothing in the bank
  or stamps was edited; the stamp script was not run.
- Every fix in the giveaway review was compared with the bank text: all landed word for word, except 57f77aca.3's key,
  which is now "Company accounts reached from it are exposed" (the coordinator's change, see below).
- Each id grepped in `docs/reviews/bank-2-2-*.md` and the 2026-11-25 oversight fact checks. Earlier fix-added clauses:
  1c5ae044.3 key why and explain keep "not proven to the person receiving it" (from bank-2-2 round 2); the key why now
  adds "in most places". No other id carried an earlier added clause. None dropped.
- Option `item` checked by the plan's rule (C16 and line 1397: a wrong option with `item: null` is a plain description;
  a named term names its card; level 2 may name a later island's card). 04f1fe75.7 now: call-back `i2-2-ca2f801f`
  (Voice call card: "verify by calling back a known number"), known-channel verification `i2-2-04f1fe75`
  (Impersonation card defense), vestibule `i1-2-a47c7ca5`. c4741f77.7: sandboxing `i4-1-ba663718`, DMARC
  `i4-5-feb6a7f3`, delivery scanning null (plain description). All right.
- Pass 3 first question: could a reader who knows no security pick the key? Each tell ruled by the calibration line.
- SMS sender ID fact respected: no option, why or explain says a sender name is never or nowhere verified.
- 2.2 lessons: no answer turns on the supplier, vendor or MSP boundary (5e68d194.5 is decided by Domain Admins, not by
  what kind of provider the contractor is); no line says a control fully stops a vector.

## Sources read this session
- Microsoft Learn, Safe Links overview, https://learn.microsoft.com/en-us/defender-office-365/safe-links-about :
  "URL scanning and rewriting of inbound email messages during mail flow, and time-of-click verification"; "If a users
  clicks a rewritten link, it's scanned for malicious content before directing the user to the page"; "URLs are scanned
  prior to message delivery"; the Jim scenario: "The link was legitimate on delivery, but was later weaponized ... Jim
  is phished. Because the link wasn't malicious on delivery, SafeLinks didn't detect it."
- CISA AA22-131A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a : "ensure MSP accounts are not
  assigned to internal administrator groups"; least privilege; "MFA [be] enforced on all MSP accounts"; "Use a
  dedicated virtual private network (VPN)"; MSP accounts "properly monitored and audited".
- Australian SMS Sender ID Register, explained by a participating provider,
  https://www.aussiebroadband.com.au/help-centre/mobile/what-you-need-to-know-about-the-sms-sender-id-register/ :
  applicants "pass an identification check"; from 1 July 2026 an unregistered sender ID "will display as
  "Unverified" instead of the brand name"; telcos may block them.
- A web search for the share of smishing texts carrying a link versus a phone number found no published figure; results
  (IBM, Palo Alto Networks topic pages) describe smishing as typically link-based.
- Cards `i2-2-1c5ae044`, `c4741f77`, `8b495cdb`, `8b31aa6a`, `5e68d194`, `57f77aca`, `04f1fe75`, `56057007`,
  `ca2f801f`, `i1-2-a47c7ca5`, `i4-1-ba663718`, `i4-5-feb6a7f3`; `d2a.md` 2.2 sections SMS and IM, Vulnerable software,
  Supply chain, Smishing, Impersonation and pretexting, the comparison table.
- Resting on the card and chapter only: chat retry and rapport (8b495cdb.5), client-based vs agentless (8b31aa6a.2),
  escorts against impersonation (04f1fe75.7), pretexting in any channel (56057007.9).

## Totals
- Pass 1: 8 PASS, 1 FAIL. Pass 3: 9 PASS. Pass 4: 8 PASS, 1 FAIL (the same id).
- PASS all three: 8 of 9.

## Rulings asked for
- 56057007.9, B "Pretexting is the story, in any channel": WEAK, passes. A correction to "only on the phone" has to
  speak of the channel, so the key being about channels is the plain meaning of the point tested. It is not alone: D
  ("the in-person form of phishing") also names a channel, so the non-knower narrows to B and D, and choosing needs
  knowing that pretexting is defined by the story, not by in-person delivery (d2a.md table and line 581). A and C are
  wrong on content (identity, urgency), not only off topic. Changing B would mean either restating it less plainly or
  giving a decoy a second broad channel claim that is then false elsewhere; neither beats the current set.
- 57f77aca.3 key "Company accounts reached from it are exposed": the "phone"/"work" overlap is gone and every option
  now speaks of the company. Decoys are not all absurd ("send texts as the company" and "reach the company's mail
  server" are lay beliefs), so it narrows, and the key is the plain meaning of the chapter's risk (d2a.md 547).
  INHERENT, passes. One soft clarity point: "it" has no antecedent in the option or the ask (the stem's last noun is the
  plural "phones"). Optional: "Company accounts reached from the device are exposed".

## Per question

| id | p1 | p3 | p4 | note | exact fix |
|---|---|---|---|---|---|
| i2-2-1c5ae044.1 | FAIL | PASS | FAIL | Fix landed. The new decoy "Its lures usually need a link to work" is a frequency claim: if most smishing texts are link-based (common vendor framing, no figure found either way), "usually" is defensible, and its why ("Many ... instead") does not refute "usually". Two defensible readings. Pass 3: every option hedged, key INHERENT (texts are not email). | options[3]: t "Its lures only work if they carry a link", why "A text can work with no link at all: many smishing texts give a phone number or email address to contact instead." (d2a.md Smishing: links, phone numbers or email addresses; "call this number" is still smishing.) |
| i2-2-1c5ae044.3 | PASS | PASS | PASS | Fix landed; register fact respected ("in most places", "not proven to the person receiving it"; key "Whoever sent it chose the name it shows" true everywhere). Mark [0, 2] sender and link. Soft: option C why "the reader cannot check who set it" and explain "so it is easy to fake" read stronger than the register allows. | optional: options[2].why "A name shown in place of a number hides the sending number, and the text itself does not show who set the name."; explain "The sender name or number on a text is not proven to the person receiving it, so in most places it is easy to fake and proves nothing on its own." |
| i2-2-c4741f77.7 | PASS | PASS | PASS | Fix landed. Two link options now; delivery scanning falls to the stem's "at the moment of the click", leaving rewriting and DMARC for a non-knower: narrows to two, passes. Safe Links page confirms delivery scan plus click-time check and the "legitimate on delivery, later weaponized" case. Items right. | none |
| i2-2-8b495cdb.5 | PASS | PASS | PASS | Fix landed. INHERENT: a "which feature does this show" scene necessarily depicts its key; B now matches the story's words and only the order of events rules it out; A and D are true chat features the scene does not show. Making the scene fit two features would make it CONTESTED. | none |
| i2-2-8b31aa6a.2 | PASS | PASS | PASS | Fix landed. Label by description grid: everyday sense picks the description, the label needs the term (narrows to two). Whys match the card ("Agentless software installs nothing locally"). | none |
| i2-2-5e68d194.5 | PASS | PASS | PASS | Fix landed; no decoy's words printed in the report. INHERENT: an artifact "which control is broken" maps lines to controls; the key is the plain meaning of least privilege. AA22-131A matches every why. Mark covers all four control lines. | none |
| i2-2-57f77aca.3 | PASS | PASS | PASS | Stem, detail and decoy fixes landed; key as changed (see rulings). Decoy 0 why "can be faked" does not claim sender names are never verified. | optional: options[1].t "Company accounts reached from the device are exposed" |
| i2-2-04f1fe75.7 | PASS | PASS | PASS | Item fix landed (all three). Narrows to escort and vestibule; vestibule needs knowing it works at the door. Key why matches d2a.md 579. | none |
| i2-2-56057007.9 | PASS | PASS | PASS | Fixes landed. B tell ruled WEAK (see rulings). Option A why matches the card ("invented story is the defining feature; often combined with impersonation"). | none |

## Still weak
- The 1c5ae044.1 fix is not built or blind solved; the writer should preview and solve it once. "only work if" sits
  among "usually" decoys and an "often" key, so no hedge tell is created.
- 8b495cdb.5 and 5e68d194.5 stay scene-reading questions by nature; a non-knower does well on them. Ruled INHERENT,
  not fixed.
- The card key point for `i2-2-1c5ae044` still says "so it is easy to fake" without "in most places"; out of scope here.

## Round 2 (2 ids)

Reviewer: a separate review agent, which did not write these questions. Date: 2026-11-29. Scope: i2-2-1c5ae044.1
(option D now "Its lures only work if they carry a link") and i2-2-57f77aca.3 (key now "Company accounts reached from
the device are exposed"). Passes 1, 3 and 4.

### Method
- Blind solve first, from the answer-hidden file only: 1c5ae044.1 C (confident), 57f77aca.3 B (confident). Both match
  the keys.
- Hash check (sha256 of the whole files): `bank/2-2.json` 12f2ac3d...5199 and the course package 360ecf9c...722d,
  the same at the start and the end. Nothing edited; the stamp script was not run.
- Both edits landed word for word: D text and why on 1c5ae044.1, the key text on 57f77aca.3.
- Facts checked against the cards `i2-2-1c5ae044` and `i2-2-57f77aca`, `d2a.md` 2.2 (SMS and IM section, the Smishing
  section with "A text that only says "call this number" is still smishing" and "Personal phones often hold work email
  and authenticator apps, so a smishing victim can expose company accounts"), and the FTC page on spam texts,
  https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages : scam texts may "ask you to give some
  personal information" or "tell you to contact them", and the advice is to use contact details you know, "Not the
  information in the text message". So a lure without a link is real.
- SMS sender ID rule respected: no line says a sender name is never verified (57f77aca.3 option A why says names "can
  be faked", true where no register applies). No line says a control fully stops a vector (57f77aca.3 explain:
  "reduce it").

### Totals
- Pass 1: 2 PASS. Pass 3: 2 PASS. Pass 4: 2 PASS.

### Per question
| id | p1 | p3 | p4 | note | exact fix |
|---|---|---|---|---|---|
| i2-2-1c5ae044.1 | PASS | PASS | PASS | D "only work if they carry a link" is now plainly false (d2a.md Smishing: a "call this number" text is still smishing; FTC: texts ask for personal information or to contact the sender), so C is the one defensible answer; the earlier "usually" reading is gone. Hedge check: A "usually", B "usually", key C "often", D "only". The one absolute sits on a decoy, so it removes one wrong option and leaves three hedged ones: no key tell, and no new hedge tell (the key is not the only hedged option). C is INHERENT (texts are not email). Soft: D's why says "many smishing texts give a phone number or email address"; no figure was found for "many". | optional: options[3].why "A text can work with no link at all: it can give a phone number or email address to contact, or ask for a reply with personal details." |
| i2-2-57f77aca.3 | PASS | PASS | PASS | "the device" now has a clear referent (the driver's own phone in the stem) and no longer shares "phone" or "work" with the stem. Role and company stay the same throughout. The stem's second sentence is the scene the key depends on; ruled INHERENT as in round 1 (the decoys are lay beliefs, not absurd, and the key is the plain meaning of d2a.md's risk line). D's why holds with "by itself". | none |

### Still weak
- 1c5ae044.1 D: "many" in the why rests on the chapter and the FTC page's examples, not on a measured share. The
  optional fix removes the count.
- Neither fix has been built or previewed in the app here; that step is the writer's.
