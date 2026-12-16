# Bank 3.3 batch 2, review B (passes 1 and 3)

Reviewer B, fresh, independent. Commit be4b123de, `dev/careers/sources/security-plus-sy0-701/bank/3-3.json`.
Scope: 53 ids (human-readable, classifications overview, sensitive, confidential .1 to .5, public, restricted,
general considerations, sovereignty .2 to .5, geolocation, methods overview, segmentation .4). Judged by
`dev/careers/briefs/bank-review-brief.md` and `dev/careers/briefs/bank-clarity-rubric.md` (2026-12-16 lines
included). Pilot ids i3-3-0f30e211.0 and i3-3-d95f8fa0.0/.1 were read for T8 and, for the two GDPR keys, re-checked on
the official text.

## Summary
- MUST fails: **13 of 53 (24.5%)**, over the 10% target.
  i3-3-2670b1ac.2, i3-3-2670b1ac.5, i3-3-45097d84.1, i3-3-45097d84.4, i3-3-45097d84.5, i3-3-f1bfd4b1.2,
  i3-3-0f30e211.3, i3-3-0f30e211.4, i3-3-d363f9b9.2, i3-3-2d14d5c2.5, i3-3-261a4576.2, i3-3-20391df6.2,
  i3-3-a3ea2955.4.
- SHOULD fails (fix before stamp, not counted): i3-3-45097d84.3 (T7), i3-3-45097d84.5 (T1, also MUST),
  i3-3-d363f9b9.4 (T1), i3-3-261a4576.1 (T1), i3-3-261a4576.3 (T1), i3-3-f3a5ad5d.2 (T7), i3-3-f1bfd4b1.5 (T6),
  i3-3-2d14d5c2.4 (T8 two-per-card), i3-3-0f30e211.3 (T8 two-per-card, also MUST).
- Fact (pass 1 / p4): **0 FAIL**. WEAK: i3-3-d95f8fa0.0 (adequacy is a Commission decision; the why could say so),
  i3-3-a3ea2955.4 (key why should name what permissions and monitoring each do), i3-3-2670b1ac.4 (many database
  files show some readable text in an editor; the stem's "only unreadable symbols" is possible but not typical).
- Short reasons: all true and correctly worded for my cards; details below. Three need an update if the drops I
  recommend are applied.

## Primary sources read this run
- GDPR, Regulation (EU) 2016/679, official Official Journal text (EU Publications Office, the store behind EUR-Lex:
  `publications.europa.eu/resource/celex/32016R0679`, file L_2016119EN). eur-lex.europa.eu itself answered only a bot
  challenge (HTTP 202) to this run, so the same OJ text was read from the Publications Office.
  - Art. 3(2): "This Regulation applies to the processing of personal data of data subjects who are in the Union by a
    controller or processor not established in the Union, where the processing activities are related to: (a) the
    offering of goods or services ... to such data subjects in the Union".
  - Art. 44: "Any transfer of personal data ... to a third country ... shall take place only if ... the conditions laid
    down in this Chapter are complied with".
  - Art. 45(1): "A transfer of personal data to a third country ... may take place where the Commission has decided
    that the third country ... ensures an adequate level of protection."
  - Art. 46(1): "In the absence of a decision pursuant to Article 45(3), a controller or processor may transfer
    personal data ... only if the controller or processor has provided appropriate safeguards".
- Executive Order 13526, archives.gov/isoo/policy-documents/cnsi-eo.html. Sec. 1.2(a): "Information may be classified
  at one of the following three levels:" Top Secret ("exceptionally grave damage"), Secret ("serious damage"),
  Confidential ("damage"). Sec. 1.2(b): "Except as otherwise provided by statute, no other terms shall be used to
  identify United States classified information."

GDPR pilot keys: i3-3-d95f8fa0.0 (transfer allowed if the receiving country protects adequately) holds under Art. 44
and 45(1); it is one sufficient route (Art. 46 safeguards are another), and the key's "Allowed if" states it as a
sufficient condition, so it is correct. i3-3-d95f8fa0.1 (EU rules apply to a Canadian seller's EU customer data held
in Canada) holds under Art. 3(2)(a). Both PASS p4. EO keys (i3-3-45097d84.2, the government level facts in
i3-3-0f30e211.4 and i3-3-2d14d5c2.3) hold under Sec. 1.2(a) and (b).

## Writer flags
- Restricted .0, .4, .5 (and .2) on "named people, approval, NDA": four questions turn on the same deciding fact. .5
  is a MUST fail (T8 ruling: a select-two whose keys are the deciding facts of sibling questions, here .0 and .2).
  With .5 gone, .0, .2 and .4 are still three: .4 fails T8 (SHOULD, two-per-card).
- Sensitive .5 against Confidential .0 (pilot): no T2 or T8 repeat. 0f30e211.0 places confidential against public,
  critical and restricted; f1bfd4b1.5 places sensitive against confidential by the approval step. PASS, but "may open
  it at once" exists only to rule out confidential (T6, SHOULD).
- C28 on 45097d84.5 against .0: a real repeat. Both decide "a classification label is not a data type" with data
  types as the decoys (T8 MUST), it repeats 82b44cee.2 inverted (which list holds only types; T2 MUST) and retells
  the chapter's draft-policy scenario (T1 SHOULD). Drop.
- C28 on a3ea2955.5 against .2: no repeat. .2 picks segmentation to give each label its own controls; .5 decides how
  network segmentation relates to data segmentation. PASS (not my id; verdict as asked).
- Critical card short reason: true. i1-2-dddf60a9.4 asks integrity harm from edited stored values, and
  i3-4-0c39a8dc.4 asks restore order set by the BIA. The card has 6 questions, and the rubric asks the exact "its
  decisions are asked by the N.N bank" phrase only for a card left at 4 or 5, so the wording is acceptable. Optional
  polish: end with "so its remaining decisions are asked by the 1.2 and 3.4 banks".
- Geolocation at 4: short reason true and in the required form. i2-4-fb7f69a2.0, .1, .6 and .8 ask impossible
  travel, VPN false positives and geolocating sign-ins; i3-3-413e22f2 asks location-based access.

## Other short reasons (my cards)
- 2670b1ac: true, but if .5 is dropped, change to "Five decisions: the meaning (.0), examples (.1), both forms holding
  sensitive data (.2, .4) and decoding before inspection (.3); which forms a text rule misses repeats .1, encoding is
  not encryption is asked by the 1.4 bank (i1-4-e6e8fe7f.7), and the emailed photo with character recognition is the
  chapter scenario."
- 45097d84: true as written; after drops (.4, .5) it must say "Five decisions ...; type before label is asked by
  i3-3-82b44cee.3 and labels against types by i3-3-82b44cee.2, so its decisions are asked by the 3.3 bank beyond
  these five."
- f1bfd4b1, 0f30e211, d363f9b9, 2d14d5c2, 261a4576, d95f8fa0, f3a5ad5d: true and correctly worded. If 0f30e211.3,
  d363f9b9.2 or 2d14d5c2.5 is dropped, each short reason needs that id removed and its reason added ("integrity harm is
  asked by the 1.2 bank (i1-2-dddf60a9.4)" for public). **The private card's short reason cites i3-3-2d14d5c2.5** (the
  NDA): if .5 is dropped, re-point it to i3-3-2d14d5c2.0 and .2.

## Rows
Legend: p3 gives the tier with each fail type. T10 quotes the card ("card") or chapter 3.3 of d3-knowledge.r12.md
("ch").

| id | p1 | p3 (type, tier) | p4 + T10 | fix with exact wording |
|---|---|---|---|---|
| i3-3-2670b1ac.0 | PASS | PASS | card: "Non-human-readable data needs a machine to interpret it" | none |
| i3-3-2670b1ac.1 | PASS | PASS (plain meaning of the term; at 2 definitions) | card: "Human-readable data can be read directly by people (text documents, spreadsheets)" | optional: ask "Which of these can a person read directly, without a machine?" (a printed barcode is not a "file") |
| i3-3-2670b1ac.2 | PASS | **FAIL T7 (MUST)**: the decoy "A barcode is a token with no link to the details" is contradicted by the stem ("holds the recipient's name and phone number"). Also T5: the key restates that stem fact. | card: "Both can contain sensitive data" | Replace options. Key: "A phone camera reads the code, so it needs the same review" (why unchanged). Replace the token decoy with "Encoding details in a barcode counts as encryption" (item i1-4-e6e8fe7f, why: "Encoding is not encryption: anyone with a scanner decodes a barcode, with no key."). Keep "Details only a machine can read are not exposed" and the obfuscation decoy. |
| i3-3-2670b1ac.3 | PASS | PASS | ch: "a compressed archive ... can carry the same card number past a simple pattern rule"; "decoding steps close the gap" | none |
| i3-3-2670b1ac.4 | WEAK | PASS | card: "binary or encoded files"; ch: "Non-human-readable does not mean protected" | optional stem: "the file shows mostly unreadable symbols" |
| i3-3-2670b1ac.5 | PASS | **FAIL T8 (MUST)**: same deciding fact as .1 (which forms are machine-only; the barcode is decided the same way in both); the text-rule framing does not change it, and .3 already asks decoding before inspection. | card example: "decode a QR code or scan an image" | Drop; update the short reason (above). |
| i3-3-45097d84.0 | PASS | PASS | card: "Labels that describe how sensitive data is and how it must be handled" | none |
| i3-3-45097d84.1 | PASS | **FAIL T5 (MUST)** odd-one-out: every decoy is "The X who ..." and the key alone lacks the "who" clause. | card: "the data owner assigns it" | Key text: "The data owner who answers for it". |
| i3-3-45097d84.2 | PASS (EO 13526 Sec. 1.2(a), (b)) | PASS | card: "the US government has three classified levels, top secret, secret and confidential" | none |
| i3-3-45097d84.3 | PASS | T7 (SHOULD): two decoys (storage cost, how often files are opened) are not security factors, so the choice is really among two. | card: "Classification drives controls (access, encryption, retention)" | Replace "How often staff open files in the folder" with "The data state of the files in each folder" (item i3-3-ce081e9d, why: "Files on a share are at rest in every folder, so the state does not tell folders apart."). |
| i3-3-45097d84.4 | PASS | **FAIL T2 (MUST)**: "identify the type first" is the deciding fact of i3-3-82b44cee.3, and "the label drives the controls" is .3's. | ch: "Identify the type first ... Assign a classification label ... Apply the controls" | Drop; update the short reason (above). |
| i3-3-45097d84.5 | PASS | **FAIL T8 (MUST)** vs .0 and **T2 (MUST)** vs i3-3-82b44cee.2 (labels against types, with types as decoys); T1 (SHOULD): retells the chapter scenario (a mixed list filed as labels, regulated the trap). | ch table "Listed values" | Drop; update the short reason (above). |
| i3-3-45097d84.6 | PASS | PASS | ch: "Labels are reviewed, since sensitivity changes over time" | Nit: in the third decoy's why, "she owns the sheet" names a gender the stem never gives; write "the product manager owns the sheet". |
| i3-3-f1bfd4b1.0 | PASS | PASS | card: "Data that would cause harm if disclosed ... Access is limited to those who need it" | none |
| i3-3-f1bfd4b1.1 | PASS | PASS | ch table, Sensitive row: "Confidentiality" | none |
| i3-3-f1bfd4b1.2 | PASS | **FAIL T5 (MUST)** odd-one-out, and T7 (MUST) absolutes: all three decoys contain "only" and the key alone has "also"; "only" makes them false to a non-expert. | card: "such as PII, PHI and intellectual property"; "Broad label" | Options: K "The label fits any data harmful if disclosed, designs included"; "The label fits personal data, so relabel the designs public" (d363f9b9); "The label fits data that laws regulate, so legal sets it" (6e60aacd); "The label fits data the firm cannot run without" (i3-3-91773ec7, why: "Data the organization cannot run without is critical; the designs' concern is disclosure."). |
| i3-3-f1bfd4b1.3 | PASS | PASS | card: "Access is limited to those who need it" | none |
| i3-3-f1bfd4b1.4 | PASS | PASS | card definition; ch table, Public row | none |
| i3-3-f1bfd4b1.5 | PASS | PASS; T6 (SHOULD): "may open it at once" exists only to rule out Confidential. Third question on "limited to those who need it" (.0, .3): T8 two-per-card, SHOULD. | card: "Access is limited to those who need it"; confidential card: "Access must be specifically approved" | Stem: "...drafts a label for data whose leak would harm people, such as members' home addresses. Staff gain access through their job role, with no separate sign-off for each request." (the detail now also says how access is given). |
| i3-3-0f30e211.1 | PASS | PASS | card: "usually encrypted and access-logged" | none |
| i3-3-0f30e211.2 | PASS | PASS | card example: "Source code for an unreleased product" | Rubric gap below (cross-card consistency with f1bfd4b1.2). |
| i3-3-0f30e211.3 | PASS | **FAIL T5/T7 (MUST)**: the stem says the share "records no reads" and the partner asks who opened a file, so any reader picks the log; the decoys do not answer the ask for anyone. Also T8 (SHOULD): third question on "encrypted and access-logged" (.1, .5). | card: "usually encrypted and access-logged" | Drop; short reason: "access logging is asked by .1 and encryption by .5". |
| i3-3-0f30e211.4 | PASS (EO 13526 Sec. 1.2) | **FAIL T3 (MUST)**: the ask names "the HR manager", whom the stem never introduces. | ch: "'Confidential' as a label is not the same as the US government classified level of the same name" | Stem second sentence: "She tells the HR manager that only staff with a government Confidential clearance may read them." |
| i3-3-0f30e211.5 | PASS | PASS | card: "usually encrypted and access-logged" | none |
| i3-3-d363f9b9.0 | PASS | PASS | card: "disclosure causes no harm"; "integrity still matters" | none |
| i3-3-d363f9b9.1 | PASS | PASS | card: "Also called unclassified" | none |
| i3-3-d363f9b9.2 | PASS | **FAIL T2 (MUST)**: the label does no work; "altered values harm integrity" is the deciding fact of i1-2-dddf60a9.4 (the critical writer left this card short for that reason). Also T8 with .3. | card: "integrity still matters (no defacement)" | Drop; public short reason: "integrity harm is asked by the 1.2 bank (i1-2-dddf60a9.4)". |
| i3-3-d363f9b9.3 | PASS | PASS | card: "No confidentiality controls needed; integrity still matters" | none |
| i3-3-d363f9b9.4 | PASS | T1 (SHOULD): retells the chapter's "Why it matters" example (a press release is public but still IP) with a brochure. | ch: "a press release is public (classification) but still intellectual property (type)" | Change the situation, not only the name: "A product team at a solar panel maker publishes its installer training videos on an open web page, labelled public. A reseller re-posts them under its own brand." Ask and options unchanged. |
| i3-3-d363f9b9.5 | PASS | PASS | card: "disclosure causes no harm"; example "the company's published annual report" | none |
| i3-3-2d14d5c2.0 | PASS | PASS | card: "access strictly limited to specific, named people, often requiring extra approval or an NDA" | none |
| i3-3-2d14d5c2.1 | PASS | PASS | card: "Disclosure could cause severe damage" | none |
| i3-3-2d14d5c2.2 | PASS | PASS | card definition; ch table | none |
| i3-3-2d14d5c2.3 | PASS (EO 13526 Sec. 1.2(b)) | PASS | card: "terms overlap with confidential, so check how each organization defines them" | none |
| i3-3-2d14d5c2.4 | PASS | T8 (SHOULD): third question on "named people" (.0, .2) once .5 goes. | card: "specific, named people"; "often individual approval" | Optional: move to the "tightest access controls" point, e.g. a line granting write rights to a named person without approval as the key. If kept, note it in the short reason. |
| i3-3-2d14d5c2.5 | PASS | **FAIL T8 (MUST)**: a select-two whose keys (approval by name, NDA) are the deciding facts of .0 and .2. | card: "often individual approval or NDA required" | Drop; update this short reason and the private card's (it cites .5). |
| i3-3-261a4576.0 | PASS | PASS | card: "its state (at rest, in transit, in use), data sovereignty and geolocation" | none |
| i3-3-261a4576.1 | PASS | T1 (SHOULD): retells the chapter's "Why it matters" example (data encrypted on disk is still exposed in memory and on the network). | ch: "A protection that covers one state does nothing for the others" | New situation: "A cloud architect at a home insurance broker sets up TLS for every claim upload and reports the claims fully protected. The provider's servers store the files and later process them." Key "At rest and in use", decoys "In use only", "At rest only", "In transit and in use" (whys adjusted). |
| i3-3-261a4576.2 | PASS | **FAIL T5 (MUST)**: "country" is in the stem ("another country") and in the key alone ("Which country's laws ..."). T7 (SHOULD): the three decoys are plainly unchanged by a move to any reader. | card: "sovereignty is legal, geolocation is physical location" | Key text: "Whose laws govern the data". |
| i3-3-261a4576.3 | PASS | T1 (SHOULD): retells the chapter sovereignty scenario (choosing a cloud region; the law is checked first, cost or latency the closest wrong answer). | card: "both affect cloud region choices"; ch: "Find out which laws apply ... Choose storage and processing locations accordingly" | Change the decision: ask "Which detail of the database decides which laws apply to it?" with key "Where the customers it describes live" (ch step 1), decoys "Which data state the records are in", "Which label the records carry", "Which provider runs the region". |
| i3-3-d95f8fa0.2 | PASS | PASS | card: "data is subject to the laws of the country where it is stored or collected" | none |
| i3-3-d95f8fa0.3 | PASS | PASS | ch: "backups, replicas, disaster recovery sites, logs and support access from abroad all count as locations" | none |
| i3-3-d95f8fa0.4 | PASS | PASS (the chapter's national-law scenario is reused, but with a different decision: judging a sign-in block) | ch goal table: "The law says records must stay in the country / Design for data sovereignty / The need is only to block foreign logins" | none |
| i3-3-d95f8fa0.5 | PASS | PASS | ch: "Cloud customers can usually pick the country or region even though they cannot see the exact hardware" | none |
| i3-3-20391df6.0 | PASS | PASS | card: "Determining the physical location of a device, user or data" | none |
| i3-3-20391df6.1 | PASS | PASS | card: "using GPS, IP address, Wi-Fi or cell data" | none |
| i3-3-20391df6.2 | PASS | **FAIL T7 (MUST)**: two decoys are contradicted by the stem, which says the lookup "records the country of every sign-in" ("reads only GPS, which web sign-ins do not send"; "only works by comparing two sign-ins"). Their own whys say so. | ch: "Geolocation alone protects nothing until a policy uses it" | Stem: "...adds a lookup that places every sign-in to its order portal by its IP address. A month later, a review lists hundreds of sign-ins from countries where the maker has no staff or customers, and all of them reached the portal." Ask: "Which reason explains why those sign-ins reached the portal?" Options: K "It supplies a location, and no policy acts on it"; "It places IP addresses, which a VPN can move to another country" (i3-3-20391df6, why: "A VPN would make sign-ins look local; these were placed abroad, so the placement worked."); "It flags sign-ins only when two are too far apart in time" (i2-4-fb7f69a2, why: "That is impossible travel; the lookup only places each sign-in."); "It names a country, while a block needs exact GPS positions" (null, why: "A country is enough for a country rule; the gap is that no rule uses it."). |
| i3-3-20391df6.3 | PASS | PASS | card: "Used ... to know where data resides"; "informs data sovereignty compliance" | none |
| i3-3-f3a5ad5d.0 | PASS | PASS | card: "geographic restrictions, encryption, hashing, masking, tokenization, obfuscation, segmentation and permission restrictions" | none |
| i3-3-f3a5ad5d.1 | PASS | PASS | card: "pick by whether the original must be recovered" | none |
| i3-3-f3a5ad5d.2 | PASS | T7 (SHOULD, 2026-12-16): the key is the only general principle beside three concrete claims; "geographic restrictions should replace the encryption" is weak. | ch: "each method covers one goal well and others poorly, so real designs combine them" | Key text: "No: stored encryption leaves data moving and data on screens to other methods". |
| i3-3-f3a5ad5d.3 | PASS | PASS | ch goal table, Masking and Permission rows; "Systems that hold only tokens hold nothing worth stealing"; "a key stored beside the data protects nothing" | none |
| i3-3-a3ea2955.4 | WEAK | **FAIL T5 (MUST)** odd-one-out: every decoy ends "the segment" / "the segment's", and the key alone says "inside it". | ch: "Segmentation does not protect data from someone with legitimate access to the segment, so permissions and monitoring still apply inside it" | Key text: "Adding tighter permissions and monitoring in the segment". Key why: "Segmentation does not stop someone with valid access to the segment: permissions limit her to the records her job needs, and monitoring flags a bulk copy." |

PASS on both passes and no MUST fail (40 ids, SHOULD notes aside): i3-3-2670b1ac.0, .1, .3, .4; i3-3-45097d84.0,
.2, .3, .6; i3-3-f1bfd4b1.0, .1, .3, .4, .5; i3-3-0f30e211.1, .2, .5; i3-3-d363f9b9.0, .1, .3, .4, .5;
i3-3-2d14d5c2.0, .1, .2, .3, .4; i3-3-261a4576.0, .1, .3; i3-3-d95f8fa0.2, .3, .4, .5; i3-3-20391df6.0, .1, .3;
i3-3-f3a5ad5d.0, .1, .2, .3.

## Rubric gaps (not counted)
- Cross-card consistency: i3-3-f1bfd4b1.2 teaches that unreleased designs fit **sensitive**, while i3-3-0f30e211.2
  keys unreleased product design files as **typically confidential** (and f1bfd4b1.4 line 2 keeps unpublished results
  as sensitive). Neither question offers the other label, so neither has two defensible answers, but a learner who
  meets both may read them as contradicting. Suggest 0f30e211.2's key follow the card example exactly ("Source code
  for a product not yet released") and f1bfd4b1.2 use a different IP item (for example "customer research for next
  year's catalogue"). The rubric has no type for this.
- The rubric defines "distinctive" by the build's STOP_WORDS and C25_GENERIC lists, which I could not find in
  `dev/careers/*.mjs` in this worktree; "country" (261a4576.2) was judged distinctive by the written rule (7 letters,
  not a stop word, not the card's name).
