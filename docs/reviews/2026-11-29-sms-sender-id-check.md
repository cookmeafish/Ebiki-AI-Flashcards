# SMS sender ID fact check (2026-11-29)

Claim checked: the course teaches that the sender name or number on an SMS text "is not proven to the person receiving it" and is easy to fake.

## Verdict

Mostly accurate, but too absolute as written. Since 2023 several countries check sender NAMES (alphanumeric sender IDs) against a register, and Australia started on 1 July 2026. No register found checks sender NUMBERS, and the US regulator chose not to require any sender check for texts. Add "In most places" to each unqualified line; nothing else needs to change.

Recommended wording (card key point): "In most places the sender name or number on a text is not proven to the person receiving it, so it is easy to fake"

Longer form if a chapter sentence is wanted: "SMS itself does not prove who sent a text. A few countries now check business sender names against a national register, but in most places the name or number shown is set by the sender and easy to fake."

Never use "never verified": that would be false for Singapore, India, Ireland, Spain and Australia.

## 1. Where sender names are checked or blocked, and how

| Place | What happens | Status and date stated | Sources (opened = read this turn) |
|---|---|---|---|
| Australia | Mandatory SMS Sender ID Register run by ACMA. From 1 July 2026 a branded text from an unregistered sender ID shows "Unverified" in place of the name and is grouped with other unregistered senders. Texts from phone numbers are not directly affected. | In force from 1 July 2026 (ACMA articles of May and June 2026) | business.gov.au "New rules for businesses sending text messages" (opened); ACMA pages acma.gov.au/articles/2026-05/unregistered-branded-sms-be-labelled-unverified-1-july-acma-warns and /articles/2026-06/some-text-messages-look-different-1-july (search extracts only: the ACMA site timed out); ISPreview 17 July 2026 (opened) |
| Ireland | ComReg SMS Sender ID Registry, launched 4 June 2025. Texts from unregistered sender IDs labelled "Likely Scam" from 3 July 2025. Blocking was planned for 3 October 2025 but deferred; labelling continues. | Labelling in force; blocking deferred (RTÉ 16 Sep 2025, Irish Times 11 Nov 2025) | RTÉ 4 June 2025 (opened); ComReg registry pages (search extracts only: site behind a script challenge); RTÉ and Irish Times reports on the deferral (search extracts) |
| Singapore | IMDA made the SMS Sender ID Registry mandatory from 31 January 2023; unregistered sender IDs labelled "Likely-SCAM". Later reporting says unregistered IDs are blocked after the transition. | In force since 2023 (current blocking status not confirmed from IMDA) | IMDA press release and factsheet (search extracts only: pages unreadable); ISPreview 17 July 2026 (opened) |
| India | TRAI rules: commercial texts may only use headers registered to the sending business on the DLT platform; unverified headers blocked (2023 direction); traffic over unregistered paths rejected from 11 December 2024. | In force | TRAI press release PR No. 92 of 2024 and 2023 directions (search extracts); ISPreview 17 July 2026 (opened) |
| Spain | CNMC alias register under Orden TDF/149/2025: operators must block texts using an unregistered alias, or a registered one not coming from an approved provider. Blocking was set for 7 June 2026; a later CNMC note mentions a ministerial order postponing it, with a first period to 31 December 2026. | Register live; exact blocking date not confirmed | CNMC press notes (search extracts); ISPreview 17 July 2026 (opened) |
| United Kingdom | Voluntary SMS SenderID Protection Registry (Mobile Ecosystem Forum): brands register names and networks block those names coming from unauthorised routes. In July 2026 Ofcom considered and rejected a mandatory register, choosing know your customer checks on new business senders and operator policies on protected sender IDs. | Voluntary only | Which? 17 July 2025, updated 13 Oct 2025 (opened); ISPreview 17 July 2026 quoting the Ofcom statement (opened); MEF pages (search extracts, site refused fetch) |
| United States | No sender check for texts. The FCC declined a caller ID authentication requirement for texts (FCC 23-21, published 11 April 2023), noting STIR/SHAKEN does not apply to most texts. Carriers must block texts claiming invalid, unallocated, unused or do-not-originate numbers. Malicious spoofing of texts is illegal under the Truth in Caller ID Act (a legal ban, not a technical check). 10DLC registration is carrier vetting of business senders, not something shown to the receiver. | In force | Federal Register 2023-07405 (opened); FCC 23-21 order text (opened, extracted from PDF) |

How the checks work, in short: the network (not the phone) compares the sender name against a register of names tied to verified businesses and the providers allowed to send for them, then labels ("Unverified", "Likely Scam", "Likely-SCAM") or blocks what does not match.

## 2. Is "not proven to the person receiving it" still accurate?

As a general teaching line, yes with a qualifier. SMS has no built in sender authentication, the sender sets the name or number field, most countries (including the US and UK) have no mandatory name check, and even register countries check names only. In Australia, Ireland and Singapore the label does tell the receiver something, so the unqualified line overstates. Best short forms:

- "In most places the sender name or number on a text is not proven to the person receiving it"
- or "unless a national register checks it" where space allows.

## 3. Can a sender NUMBER still be spoofed?

Yes, generally. Evidence: Which? (2025) found UK scam texts sent person to person from spoofed mobile numbers; the FCC's 2023 rule exists to block texts that spoof numbers not in operation and declined any sender authentication for texts; ACMA says number senders are not covered by Australia's register. One nuance: in the US, commenters to the FCC said unwanted texts rarely come from spoofed numbers (scammers often use real, cheap numbers), so "can be spoofed" is accurate but "usually spoofed" would not be.

## Places in the course

### Card source: dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r12.json (highest d2 cards revision)

Term "Short Message Service (SMS) (threat vector)", keyPoints. CHANGE.
- Now: "The sender name or number on a text is not proven to the person receiving it, so it is easy to fake; mobile screens hide full URLs; attack name: smishing"
- New: "In most places the sender name or number on a text is not proven to the person receiving it, so it is easy to fake; mobile screens hide full URLs; attack name: smishing"

Smishing and Vishing cards in the same file: OK as is (no sender claim on Smishing; Vishing "caller ID can be spoofed" is still true). d2-extras.r5.json: no matching text.

### Shipped package: public/careers/security-plus-sy0-701.json

Item i2-2-1c5ae044 (areas[1].items[27]) back, "Key Points:" line. CHANGE to the same new text as the card source (it is built from that card; rebuild rather than hand edit).

Items i2-2-ca2f801f (Voice call) and i2-2-ae80dcbc (Vishing): "caller ID can be faked/spoofed": OK as is.

### Chapter: dev/careers/sources/security-plus-sy0-701/knowledge/d2a-knowledge.r19.md (and the shipped public/careers/security-plus-sy0-701/knowledge/d2a.md)

No sentence states the claim for texts. Line 259 ("fakes or borrows a trusted sender") is about email; the smishing worked example (line 551, "an unexpected sender") makes no claim. OK as is. Optional: the bank cites the section "Short Message Service (SMS) and instant messaging (IM) as threat vectors" as a source for the claim, so the longer sentence under Verdict could be added there.

### Bank: dev/careers/sources/security-plus-sy0-701/bank/2-2.json

| Question id | Field | Verdict | New text |
|---|---|---|---|
| i2-2-1c5ae044.2 | options[2].why | CHANGE | "In most places the sender name or number on a text is not proven to the reader, so it can be faked." |
| i2-2-1c5ae044.3 | options[1].why | CHANGE | "In most places the name or number a text shows is not proven to the person receiving it, so an attacker can set it to the district's name; nothing in this text shows it was checked." |
| i2-2-1c5ae044.3 | explain | CHANGE | "In most places the sender name or number on a text is not proven to the person receiving it, so it is easy to fake and proves nothing on its own." |
| i2-2-1c5ae044.7 | options[2].why | CHANGE | "Sender records apply to email only; they do not reach texts, and in most places the sender name on a text is not proven to the reader." |
| i2-2-1c5ae044.7 | explain | CHANGE | "Sender authentication records protect email and do not reach texts. In most places the sender name on a text is not proven to the reader, so a text can show the marina's name whatever records the mail domain has." |
| i2-2-1c5ae044.9 | options[0].why | CHANGE | "A text sender can be spoofed, so checking through a separate known channel shows whether the request is real." |
| i2-2-1c5ae044.9 | options[3].why | CHANGE | "In most places the sender name on a text is not proven to the reader and is easy to fake, so a matching name proves nothing." |
| i2-2-1c5ae044.9 | explain | OK | ("can be spoofed" is true everywhere for numbers) |
| i2-2-1c5ae044.3 | option texts | OK | "Whoever sent it chose the name it shows" stays true: the sender always sets the field; registers only check it |
| i2-2-8b495cdb.7 | options[3] | OK | spoofed SMS sender names are a real SMS trick |
| i2-2-8b495cdb.9 | options[2] | OK | same |
| i2-2-05a2b6bb.1 | options[0] | OK | same |
| i2-2-05a2b6bb.3 | options[3] | OK | same |
| i2-2-57f77aca.3 | options[0].why | OK | "can be faked" is a possibility claim, still true |

Caller ID items (i2-2 questions 231, 233, 235, 237, 238, 288 and others) are about voice calls, outside this finding; their "caller ID can be spoofed" lines stay true. No other bank file (1-1 to 2-1, short.json) makes the claim.

Note for whoever applies this: changing the card key point may change the item's cardSig (1mv5cng), which can flag every i2-2-1c5ae044 bank question for re-review.

## Not verified

- ACMA, ComReg, IMDA, MEF, Ofcom and Scamwatch pages could not be opened (timeouts, script challenges, 403). Their facts come from search extracts plus at least one opened independent page (business.gov.au, RTÉ, ISPreview, Which?).
- Spain's current blocking start date and Singapore's current blocking rule were not confirmed from the regulator.
- Vendor pages (Norton, Zoho, Sinch, AWS) were screened out and not relied on.
