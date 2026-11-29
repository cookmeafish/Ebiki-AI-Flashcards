# SMS card change: review of i2-2-1c5ae044.0 to .9 (passes 1, 3, 4)

Reviewer: a separate review agent, which did not write these questions or the change. Date: 2026-11-29. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Card: `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r13.json`
(term "Short Message Service (SMS) (threat vector)"). Related: [sender ID fact check](2026-11-29-sms-sender-id-check.md),
[bank 2.2 pass 4](bank-2-2-pass4.md), [giveaway final 2.2](2026-11-27-giveaway-final-2-2.md),
[giveaway review 2.2](2026-11-27-giveaway-review-2-2.md), [brief](../../dev/careers/briefs/bank-review-brief.md).

## Method
- Blind solve first, from the answer-hidden file only (no web, no repo files). Then the brief's passes 1 and 3 and
  pass 4 as in [bank 1.3 pass 4](bank-1-3-pass4.md), applied to objective 2.2, on all 10 against the r13 card.
- Diffed the commit 741f02d against its parent per field: only cardSig on all 10, plus why lines and explains on
  .2 (opt C why), .3 (key why, explain), .7 (key why, explain), .9 (key why, opt D why). No option text, stem, ask,
  artifact or mark changed, so no new form or wording tell can come from the change (why lines and explains show
  after answering).
- Earlier fact-check clauses grepped per id in `bank-2-2-*.md` and `2026-11-2[57]-*2-2*.md`: all kept (.2 decoy why
  "not proven to the reader, so it can be faked"; .3 key meaning "the sender sets the name" and "nothing in this text
  shows it was checked"; .1 decoy D "only work if they carry a link" with its why; .7 decoy D why "Encryption is not
  the reason"; .9 known-number check). Nothing dropped.
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 10 at start and end: identical. No file in the bank or
  stamps was edited; the stamp script was not run.

## Sources read this session
- FCC 23-21 Report and Order (docs.fcc.gov FCC-23-21A1.pdf, text extracted): "We are not adopting a caller ID
  authentication requirement here"; para. 37 declines caller ID authentication for texts; STIR/SHAKEN only works on
  SIP; commenters say unwanted texts rarely come from spoofed numbers (so "can be spoofed" holds, "usually spoofed"
  would not).
- business.gov.au "New rules for businesses sending text messages": from 1 July 2026 branded texts from unregistered
  sender IDs are labelled "unverified"; senders using a phone number need do nothing (numbers not covered).
- The r13 card; `public/careers/security-plus-sy0-701/knowledge/d2a.md` section "Short Message Service (SMS) and
  instant messaging (IM) as threat vectors" (link, phone number or email address; small screens hide the destination;
  outside email filtering; smishing is the attack, SMS the channel; IM covers consumer messengers).
- The sender ID fact check of today for Ireland, Singapore, India, Spain and UK (not reopened here).

## Blind solve
All 10 confident, all match the key: .0 D, .1 C, .2 A, .3 B, .4 B, .5 D, .6 D+E, .7 C, .8 A, .9 A. No tell noted.

## Totals
- Pass 1: 9 PASS, 1 FAIL (.3, a why line on a wrong option stating an unhedged absolute). Pass 3: 10 PASS. Pass 4:
  9 PASS, 1 FAIL (same item). CONTESTED: 0.
- PASS all three: 9 of 10.

## Questions

| id | p1 | p3 | p4 | problem / note | exact fix |
|---|---|---|---|---|---|
| i2-2-1c5ae044.0 | PASS | PASS | PASS | No sender claim. Definition matches the card. | none |
| i2-2-1c5ae044.1 | PASS | PASS | PASS | No sender claim. Key "often bypass the company mail filter" matches d2a.md item 3. D false per d2a.md (number or email address lures). | none |
| i2-2-1c5ae044.2 | PASS | PASS | PASS | Decoy C "Phone numbers prove who sent the text" false everywhere (no register checks numbers; FCC 23-21). Its why, now "In most places ...", accurate. | none |
| i2-2-1c5ae044.3 | FAIL | PASS | FAIL | Key "Whoever sent it chose the name it shows" true everywhere (registers check the name, the sender still sets it); key why and explain now hedged and accurate. But options[2].why (unchanged, flagged soft on 2026-11-27) says flatly "the reader cannot check who set it": in Australia (from 1 July 2026) and Ireland an unregistered name is labelled "unverified" / "Likely Scam", so the reader does learn whether the name was checked. The only unhedged sender claim left in the 10. One defensible answer stays. | options[2].why: "A name shown in place of a number hides the sending number, and the text itself does not show who set the name." |
| i2-2-1c5ae044.4 | PASS | PASS | PASS | No sender claim. Consumer messenger = IM (d2a.md). Scene overlap with 8b495cdb.8 was ruled acceptable in review A. | none |
| i2-2-1c5ae044.5 | PASS | PASS | PASS | No sender claim. | none |
| i2-2-1c5ae044.6 | PASS | PASS | PASS | No sender claim. Explain copies d2a.md item 1. | none |
| i2-2-1c5ae044.7 | PASS | PASS | PASS | Key why and explain hedged; "sender records apply to email only" true. Decoy D (texts end to end encrypted) false for SMS; its why does not claim otherwise. | none |
| i2-2-1c5ae044.8 | PASS | PASS | PASS | No sender claim. | none |
| i2-2-1c5ae044.9 | PASS | PASS | PASS | Key why "A text sender can be spoofed" (was "easy to spoof"): a possibility claim, true for numbers everywhere (FCC 23-21; fact check section 3). Opt D why hedged. Explain "can be spoofed" true. | none |

## Not verified
- ComReg, IMDA, TRAI, CNMC and Ofcom pages were not opened this session; their facts rest on today's sender ID fact
  check. Only the FCC order and business.gov.au were read here.
- The public package is not rebuilt (by design); the shipped item i2-2-1c5ae044 still carries the old key point until
  the next bank ship.
