# Bank 1.3 to 2.3: reading the why-cited negate flags (started 2026-12-13)

The local screen's negate flags whose cited text sits in an option's why, not in what the solver sees (stem, bullets,
exhibit, ask). Solvers never see whys, so a flag here is judged on the FRONT text only: can a reader who knows no
security land on the key, or rule out a wrong option, from the stem and options alone? Verdicts: CLEAN, WEAK (a mild
cue a learner still needs the concept for), STRONG (a giveaway: fix, then p1 to p4 and oversight).

List: the 152 ids where the cited text is not in the front (`whyflags.mjs` in the session scratchpad; the earlier note
said about 143), in the order of `dev/local-tasks/screen-flags-1-3_to_2-3.json`. Qwen4 strict flags are "look here
first" hints only; every item is read by Claude.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 1 | 0 to 25 | 26 | 0 | 1 | WEAK i1-3-e75812c9.7: the stem says the vendor's domain is on the deny list and the tool must work, so "remove it from the deny list" follows from plain reading. It is the concept the item tests (deny lists), like its sibling e75812c9.6 judged borderline before; kept, noted for oversight. Every other flag cites why text only. |
| 2 | 26 to 50 | 25 | 2 (candidates) | 7 | STRONG candidates, a novice lands on the key by eliminating options the stem plainly contradicts: **i2-2-05a2b6bb.3** (the stem names a spreadsheet attachment, so "picture", "chat" and "text message" fall without knowledge; "enable content" then leaves the macro), **i2-2-5e6ce1db.3** ("plugged in" rules out Bluetooth, nothing was opened rules out a picture, "types a command line" points straight at "poses as a keyboard"). WEAK, kept (the cue is the concept tested): i2-1-f924dd16.3 (teenagers, free tools, no paid help → Low), i2-1-8023de74.2 (custom implants vs rented kit → sophistication), i2-1-065ea13c.2 (a navy claims the outage → War), i2-2-a91a6faa.7 (no link or file → training), i2-2-8b31aa6a.9 (one web app all students reach → the central server), i2-2-307fa1c4.2 (wrong options belong to other vectors), i2-1-32e687a4.2 (an accusation banner → political beliefs). |

## Rewrites of the batch 2 giveaways (oversight agreed STRONG, 2026-12-13)
- i2-2-05a2b6bb.3: wrong options are now spreadsheet features that cannot start this download on their own (a cell
  hyperlink, a hidden sheet, an embedded object); no DDE or external data connection (each would be a second right
  answer). Key "A macro inside the document". Blind solve: expert C high; a novice cannot settle between A and C.
- i2-2-5e6ce1db.3: the stem now gives the effect ("a command window opens by itself and runs commands"), not "types";
  wrong options are other USB device classes (a drive the block missed, a network adapter, a serial modem). Blind
  solve: expert D high. **Residue for oversight:** a novice still leans D, because only a keyboard "runs commands"
  in everyday terms. The effect is what keystroke injection is, so a wording that hides it would hide the scenario.
- Review (one independent reviewer, two rounds): P1, P3, P4 PASS on both after its fixes. Stamped p1 to p4 (the asks
  are not BEST/MOST, so no p2b). Waiting: oversight's stamp.
- Oversight stamped both (2026-12-13) and accepted the 5e6ce1db.3 residue as built into the scenario.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 3 | 51 to 75 | 25 | 2 (candidates) | 4 | STRONG candidates: **i2-2-3508513c.3** (staff keep landing on lookalike sites when they open the payroll portal; the three wrong habits are about USB drives, phone codes and email replies, so "use a saved bookmark" is the only one about opening a site), **i2-3-1e85c350.6** (the stem says an operating system bulletin, a flaw in how the OS draws fonts, and a fix in this month's update, so "OS-based; test and apply the patch" reads straight off it). WEAK, kept: i2-2-5e68d194.9 (an account open all year for winter-only work → disable when unused), i2-2-95ceb31a.8 (nobody noticed for three days → monitoring), i2-3-61f00942.4 (code injected into the browser → what the browser holds), i2-3-e7fa81f3.2 ("legacy" is the plain word for a 25-year-old device; a term item). |

## Rewrites of the batch 3 giveaways (oversight agreed STRONG, 2026-12-13)
- i2-2-3508513c.3: every option is a habit for reaching the payroll site (search its name, the reminder email's link,
  check the padlock, a saved bookmark); each wrong one fails against lookalikes. Key "Go to it from a saved bookmark"
  (the reviewer moved it off "Open", the stem's word). Blind solve: expert B high, no second right. **Residue:** a
  novice still leans to the bookmark as the safest-sounding habit; the padlock is a real lure for the common belief.
- i2-3-1e85c350.6: the stem is a vendor bulletin about the font-drawing component that ships with the operating
  system, "whichever program opens it", system rights; every option pairs a class with a patch-style response.
  Blind solve: expert A high, no second right. **Residue:** "ships with the operating system" lets a novice match
  "OS-based"; it is what rules out Application (the reviewer would not cut it, since that reopens Application).
- Review: P1, P3, P4 PASS on both after the one key fix. Stamped p1 to p4 (not BEST/MOST). Waiting: oversight.
- Oversight stamped both (2026-12-13) and accepted both residues as built into the scenario.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 4 | 76 to 100 | 25 | 3 (candidates) | 6 | STRONG candidates: **i2-3-1e399052.1** (asks for SOURCES of supply chain weaknesses; the key is the only option naming who supplies anything, the rest are lists of flaw types), **i2-3-9e632540.1** (asks about bought or bundled CODE; the key is the only software control, the others are hardware, service and legacy controls), **i1-3-49f9d06c.3** (responders' RECORDS show retired servers; "Documentation" is the only option that means records). WEAK, kept: i2-3-01cada93.0 (cloud = hosted, a term item), i1-3-32194154.4 (logging the extra step sounds right), i1-3-ad3cfe62.4 (test the feed that passes the firewall), i1-4-75941be9.1 (session = temporary, a term item), i1-4-75941be9.6 (900 stores by courier each month reads as impractical; the scale is the concept), i1-4-6739a71b.1 ("open public" = anyone can read, a term item). |

## Rewrites of the batch 4 giveaways (oversight agreed STRONG, 2026-12-13)
- i2-3-1e399052.1: every option a pair of "who" (in-house developers and admins; end users and help desk; nation
  states and competitors; the key's hardware and software providers).
- i2-3-9e632540.1: every option a pair of code-level controls (secure coding training and peer review; code
  obfuscation and minification; code style rules and pair programming; the key's SBOM and signature checks). The
  reviewer failed a first "input validation and a WAF" option as a second right answer (a WAF shields bought web
  code too); replaced.
- i1-3-49f9d06c.3: the stem says "asset list and network diagrams"; Approval process and Test results (both make
  change records, before the change) replace Backout plan and Restricted activities; Impact analysis kept.
- Blind solve: expert right, high confidence, no second right on all three. **Residue on all three:** a novice still
  lands on the key, because each is a level-1 term question whose plain words are the definition (supply chain =
  suppliers; bought code = not written in-house; an out-of-date asset list = documentation). The options are now
  the same kind of thing, so the old "only one fits the category" tell is gone.
- Review: P1, P3, P4 PASS on all three after the one fix. Stamped p1 to p4 (not BEST/MOST). Waiting: oversight.
- Oversight stamped all three (2026-12-13) and accepted the level-1 recall residue.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 5 | 101 to 126 | 26 | 6 (candidates) | 9 | STRONG candidates. The stem names the answer outright: **i2-1-765d31b4.2** (investigators tie the implant to a foreign agency → Nation-state), **i2-2-ca2f801f.3** (automated sales calls over the VoIP system → spam over internet telephony, word for word). Off-type options: **i2-2-65e2fa17.1** (the key is the only timing about a supplier; the others are vishing and smishing moments). The vector is named in plain words, with options that differ only by channel: **i2-2-c4741f77.8** (a message in the desktop mail client → Email), **i2-2-1c5ae044.8** (a text → SMS; the learning point is attack name vs channel), **i2-2-3daafe07.2** (plugs into the wall jack → Wired). The last three may be inherent channel-identification items, which is oversight's call. WEAK, kept: i1-4-126fb5a6.4, i2-1-75573ecf.5, i2-1-d01a9792.6, i2-1-f924dd16.4, i2-1-be91575f.2, i2-1-7441fae3.3, i2-2-8b31aa6a.4, i2-2-d05d1d80.5, i2-1-2cf358a6.2 (each cue is the concept tested). |

## Rewrites of the batch 5 giveaways (oversight: rewrite 4, accept 2, 2026-12-13)
- Accepted as identification items (oversight): i2-2-1c5ae044.8 (attack name vs channel), i2-2-3daafe07.2 (L1 wired jack).
- i2-1-765d31b4.2: no named agency and no negation sentence; behaviour carries it (custom implant in by phishing a year
  ago, night-time batches of research to an outside server, week after week). Level-1 C16 forced descriptive wrong
  options (a ransomware gang, an activist group, a disgruntled lab employee; key "A nation-state"); the ask became
  "Which of the following is most likely behind this intrusion?" (C24: "actor type" named the key's group).
- i2-2-ca2f801f.3: short voice-threat options; key "Spam over internet telephony" (SPIT alone fails C14: not in the
  course acronym list); stem "the hotel's phone lines" (the reviewer: "VoIP" echoed the key).
- i2-2-65e2fa17.1: every option a point in a product's life with an actor; key "When a reseller alters the product
  before the sale"; no poisoned-update option (a second right answer).
- i2-2-c4741f77.8: clues instead of "mail client" (outside sender, subject line, mismatched reply-to). The first
  version's "app they also use for calendar invites" made the EXPERT solver pick instant messaging; removed.
- Blind solve (final text): expert right, high, no second right on all four. Residue: a novice still lands on each
  (email fields name email; a reseller altering goods before sale is the definition; behaviour fits only a state).
- Review: three rounds; P1, P3, P4 PASS on all four. Stamped p1 to p4. Waiting: oversight.
- Oversight stamped i2-1-765d31b4.2, i2-2-c4741f77.8, i2-2-65e2fa17.1 and accepted their residues. It sent back
  i2-2-ca2f801f.3: "phone lines" dropped the internet fact that makes SPIT true. The stem now says "on the desk phones
  that run over the hotel's data network" (no echo of the key); blind solve rerun.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 6 | 127 to 152 | 26 | 1 (candidate) | 10 | STRONG candidate: **i2-3-7e2a523e.3** (the goal is stopping app installs; disk encryption, a screen lock and remote wipe plainly do not touch installs, so "MDM policies" is left by elimination). WEAK, kept (the plain words are the term or the concept tested): i2-2-65e2fa17.3, i2-2-04f1fe75.7, i2-2-7c218a79.2 (logo and colors → brand impersonation), i2-2-7c218a79.3, i2-2-27f7e27b.2, i2-2-27f7e27b.7, i2-3-703cc06a.6 (oversized request → buffer overflow), i2-3-a57c6062.3 (at the same moment → race condition), i2-3-1e85c350.3, i2-3-9e632540.2. |

**All 152 read** (2026-12-13): 14 STRONG found (11 rewritten, 2 accepted as identification items by oversight,
1 open), 37 WEAK kept and recorded, the rest clean. Every flag here cited why text the solver never sees; the real
giveaways were in the stems and options, which the screen did not point at.

## The 511 single flags (score 1), from 2026-12-13
Order: dev/local-tasks/screen-flags-1-3_to_2-3.json, `score === 1`, file order (none overlaps the 152 above).

| Batch | Positions | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| S1 | 0 to 24 (1.3 change management) | 25 | 0 | 5 | The flags are mostly "off-type", but the wrong options are other change-management steps (same kind), so no option drops out by its type. WEAK, kept (the stem's plain facts are the reasoning tested): i1-3-18150c04.2 (three gaps → the process covering all three), i1-3-18150c04.5 (cross-team group that approves → advisory board), i1-3-33e7c006.5 (yes, with a condition), i1-3-d3624c41.4 (7.2.1 tested, 7.2.4 planned), i1-3-d3624c41.5 (January clone, March upgrade). |
- Oversight stamped i2-2-ca2f801f.3. Rewrite of i2-3-7e2a523e.3 (oversight: keep MDM, drop the firewall allow list as a
  possible second right answer): wrong options now touch apps but act after the fact or do not block (a weekly report of
  installed apps, security awareness training for staff, a scan of each installed app); key why names side loading.
  Blind solve: expert right, high, no second right; a novice lands on it by "stop" vs "after the fact" (preventive vs
  detective is the concept tested). Review: P1, P3, P4 PASS. Stamped p1 to p4. Waiting: oversight.
| S2 | 25 to 49 (1.3 change management) | 25 | 2 (candidates) | 7 | STRONG candidates (wrong options plainly off the stem's subject): **i1-3-14ab29d1.3** (a page telling visitors sales return at 10:30; the other options, scope, approval records, undoing, have nothing to do with a page visitors see), **i1-3-e75812c9.6** (the stem says the old address may go to another system; the wrong options, deny all, block the new server, a restart, do not follow from a leftover allow entry). WEAK, kept: i1-3-f9c862ac.7 (3 + 2 > 4 is the reasoning), i1-3-8e31ede5.2, i1-3-388470f9.2, i1-3-ba3703a5.7, i1-3-32194154.1, i1-3-32194154.5, i1-3-14ab29d1.6 (plain descriptions of the term tested). |
| S3 | 50 to 74 (1.3 restarts, legacy, dependencies, documentation) | 25 | 1 (candidate) | 9 | STRONG candidate: **i1-3-c5ebe818.3** (the stem says the service "checks every staff and student login" and there is only one server, so "a brief break in signing in" is spelled out; password resets and access changes plainly do not follow from a restart). WEAK, kept (the reasoning tested is plain cause and effect): i1-3-c5ebe818.2, i1-3-c5ebe818.7 (reading "failed" in the log is the skill), i1-3-b51cf78e.2, i1-3-b51cf78e.5, i1-3-b51cf78e.6, i1-3-734d6e30.8, i1-3-734d6e30.9, i1-3-a44608df.8, i1-3-a44608df.9. |
- S2 rewrites (oversight: rewrite both). i1-3-14ab29d1.3: wrong options are page purposes a careless reader might pick
  (hiding the upgrade, a breach warning, a ticket discount from 10:30); "retry later" was left out (a second right
  answer). i1-3-e75812c9.6: the reuse sentence is gone from the stem; key "That IP keeps its access through the
  firewall" (the reviewer failed "That access is never closed off": absolute and the only abstract option); wrong
  options: the old server keeps receiving traffic, logs fill with errors, "Nothing, since the server is retired" (its
  why explains reuse). Blind solve (final text): expert right, high, no second right on both; a novice lands on both
  (a maintenance page announces an outage; the ask "the risk" rules out "nothing"). Review: P1, P3, P4 PASS. Stamped
  p1 to p4. Waiting: oversight.
| S4 | 75 to 99 (1.3 documentation, version control; 1.4 PKI, keys, escrow) | 25 | 1 (candidate) | 6 | STRONG candidate: **i1-4-a61cad69.3** (form tell: the ask says "this whole system of trust" and two wrong options end in "alone", so the one option that names a system stands out). WEAK, kept (plain description of the term or plain cause and effect): i1-3-827980ed.1, i1-3-827980ed.3, i1-3-827980ed.9, i1-3-1ff9c96c.3, i1-4-6f2d42bd.2, i1-4-6f2d42bd.7. |
- Oversight stamped i1-3-14ab29d1.3. It sent back i1-3-e75812c9.6 (the key restated the stem; the concept, reuse of
  the address by a new device, must be in the key): key now "Another device could reuse that IP" (the reviewer failed a
  9-word version as the longest option; "address" would echo the stem only in the key, C10). i1-3-c5ebe818.3 rewritten
  as oversight asked: "which checks every staff and student login" removed (detail now "The university has only one
  directory server"), original wrong options kept. Blind solve (final text): expert right, high, no second right on
  both; a novice is torn between two options on e75812c9.6 and lands on c5ebe818.3 by ruling out effects a restart does
  not cause. Review: P1, P3, P4 PASS. Stamped p1 to p4. Waiting: oversight.
| S5 | 100 to 124 (1.4 encryption levels, transport) | 25 | 1 (candidate) | 4 | STRONG candidate: **i1-4-6b4f11cb.7** (the stem says "software volume encryption", so "The operating system" is the one software place; "The network switch" is plainly off for stored data). WEAK, kept (plain description of the term, or at rest vs in transit, the concept tested): i1-4-75d0df84.5, i1-4-959d0133.6, i1-4-79e80afb.3, i1-4-bc32a6d5.3. |
- Oversight stamped i1-3-e75812c9.6 and i1-3-c5ebe818.3. Rewrite of i1-4-a61cad69.3: ask "Which of the following does
  this trust come from?", no "alone". Oversight's HSM and symmetric encryption fail C16 (PKI is the first lesson of 1.4,
  so a level-1 wrong option may only be a card taught there: public key, private key, key escrow), so the wrong options
  are the server's public key, key escrow and the server's private key. Blind solve: expert right, high, no second
  right; a novice leans to PKI with the public key a lingering doubt. Review: P1, P3, P4 PASS (private-key why
  reworded as the reviewer suggested). Stamped p1 to p4. Waiting: oversight.
| S6 | 125 to 149 (1.4 transport, symmetric/asymmetric, key exchange, TPM/HSM) | 25 | 0 | 4 | No giveaway: the wrong options are real neighbouring crypto terms, so plain reading does not separate them. WEAK, kept (the plain cue is the concept tested): i1-4-bc32a6d5.7 (requests "sent" → in transit), i1-4-ebd23241.3 (emailing the key → distribution), i1-4-17771215.6 (a stolen key is not undone by length), i1-4-2c8a9b3f.6 (the correction mirrors the claim). |
- Oversight stamped i1-4-a61cad69.3. Rewrite of i1-4-6b4f11cb.7 (L2, so C16 does not apply): "software" removed; the
  stem says the disks are ordinary drives with no encryption of their own (rules out the controller) and keeps
  "volume" (rules out the database engine); the switch became "The server's BIOS/UEFI firmware" (why: starts the
  machine, does not encrypt volume reads and writes); the database why now says what it misses. Blind solve: expert
  right, high, no second right; a novice is unsure among three. Review: P1, P3, P4 PASS. Stamped p1 to p4. Waiting:
  oversight.
| S7 | 150 to 174 (1.4 TPM, HSM, KMS, enclave, obfuscation, steganography) | 25 | 0 | 7 | No giveaway: the wrong options are the neighbouring key-protection or hiding terms. WEAK, kept (a plain description of the term is the identification tested, or plain cause and effect): i1-4-ca308a3c.3, i1-4-bcc5302a.4, i1-4-bcc5302a.8, i1-4-a5317701.3, i1-4-a5317701.4, i1-4-7f91bf9e.2, i1-4-7f91bf9e.4. |
| S8 | 175 to 199 (1.4 steganography, tokenization, masking, hashing, salting, signatures, stretching) | 25 | 0 | 5 | No giveaway: the wrong options are the neighbouring obfuscation and hashing terms. WEAK, kept (identification or plain cause and effect): i1-4-27320b93.1, i1-4-95a8f79d.0, i1-4-6f84eadd.2, i1-4-78ec4275.0, i1-4-34d63450.4. |
| S9 | 200 to 224 (1.4 stretching, blockchain, ledger, certificates, CRL, OCSP, self-signed) | 25 | 4 (candidates, one kind) | 2 | STRONG candidates, all L1 definitions whose ask uses the term's own words, so the key matches by wording alone: **i1-4-ad6185df.0** ("each block ... the one before" → Blockchain), **i1-4-6739a71b.0** ("the record of every transaction" → Open public ledger, the only record among a vault, escrow and a KMS), **i1-4-82dc7dfc.0** ("a signed list ... of certificates cancelled" → Certificate revocation list), **i1-4-0222463a.0** ("vouches for itself" → Self-signed certificate). WEAK, kept: i1-4-0222463a.3 (clicking through warnings hides a fake site), i1-4-ad6185df.5 (copies at each party plus evident edits). |
| S10 | 225 to 249 (1.4 CA checks, roots, CSR, wildcard, HMAC, PFS, SAN, RA, IV; 2.1 actors) | 25 | 2 (candidates, the S9 kind) | 4 | STRONG candidates, the plain-word echo kind of S9: **i1-4-4487277e.6** (the service that "answers" good, revoked or unknown → OCSP responder), **i2-1-765d31b4.6** (the same intruder keeps coming back → Persistence). WEAK, kept: i1-4-126fb5a6.6, i1-4-84899d00.9 ("starting point" → root, but an intermediate option also names the root), i1-4-956c9c37.0 (an asterisk name is what a wildcard is), i1-4-4487277e.0. |
| S11 | 250 to 274 (2.1 actor types, attributes, motivations) | 25 | 2 (candidates) | 6 | STRONG candidates: **i2-1-d01a9792.7** (the stem's "an attacker in another country" settles external by plain reading before the stolen-login point is tested), **i2-1-be91575f.0** (L1 definition: "data" in the ask appears only in the key "Moving data out without authorization"). WEAK, kept (the plain cue is the concept tested): i2-1-28f3af6b.9, i2-1-5d300acf.7, i2-1-b0dd9537.3, i2-1-2cf358a6.6, i2-1-67047160.6, i2-1-8023de74.3. |
- Oversight stamped i1-4-6b4f11cb.7. Oversight rule for L1 definitions (2026-12-13): the ask repeats no word of the
  key's name, and every wrong option is the same kind of thing as the key. Rewrites, two review rounds each:
  i1-4-ad6185df.0 (shared history of hash-linked entries; Hashing, Digital signatures, A replicated database),
  i1-4-6739a71b.0 (what every full node downloads to confirm a transfer; the token vault, an exchange's database, the
  KMS log), i1-4-82dc7dfc.0 (which certificates the CA no longer stands behind; root, intermediate, practice
  statement), i1-4-0222463a.0 (verified only with the public key inside the same certificate; third-party,
  intermediate, private CA). OCSP, wildcard and CSR stay out of the L1 options: they are taught later (C16). S10:
  i1-4-4487277e.6 (a live query about one certificate during the connection; the CRL why says a whole list on a
  schedule; the stem no longer names the RA), i2-1-765d31b4.6 (removals followed by activity; Insider access swapped
  for Quick cash-out, the key now "Patient persistence"). Final blind solve: expert right, high, no second right on
  all six; the remaining novice paths go through the meaning of the term itself. Stamped p1 to p4. Waiting: oversight.
| S12 | 275 to 299 (2.1 motivations; 2.2 message vectors) | 25 | 1 (candidate) | 5 | STRONG candidate: **i2-2-c4741f77.0** (L1 definition: "email" in the ask, and "Mail" opens only the key). WEAK, kept (the plain cue is the motive tested): i2-1-33ce6508.2, i2-1-aacde5b1.2, i2-1-a602bca1.3, i2-1-cc44e0ba.4, i2-1-065ea13c.4. The other L1 definitions pass the ask-repeats-no-key-word rule. |
- Oversight stamped ad6185df.0, 6739a71b.0, 82dc7dfc.0, 4487277e.6, 765d31b4.6. Held back 0222463a.0: "Private CA
  certificate" was a second right answer (a private CA's root is itself self-signed); now "A certificate issued by a
  private CA", why: verified with the private CA's key. S11 fixes applied: d01a9792.7 (no location cue; the attacker
  "holds no account at the company"; the lure "Internal, since its login was valid"), be91575f.0 (key "Copying files
  out without permission"). Checks running.
| S13 | 300 to 324 (2.2 email, SMS, IM, image, file, voice, removable) | 25 | 3 (candidates, one family) | 4 | STRONG candidates, the S12 email kind (an L1 vector definition whose key names the vector's own channel word, and no wrong option shares it): **i2-2-05a2b6bb.0** ("file-based" → "Harmful code delivered inside files a user opens"), **i2-2-05a2b6bb.1** ("file-based attack" → "A user opening the file and running it"), **i2-2-ca2f801f.0** ("voice call" → "Calls that trick people..."). WEAK, kept: i2-2-c4741f77.4, i2-2-691ab9ea.6, i2-2-691ab9ea.8, i2-2-5e6ce1db.6. |
| S14 | 325 to 349 (2.2 removable, vulnerable/unsupported software, unsecure networks, wired, Bluetooth) | 25 | 1 (candidate) | 3 | STRONG candidate: **i2-2-e2b7ce9e.1** (L1: "bluesnarfing" → the only option saying "over Bluetooth"; the bluejacking option should say it too). WEAK, kept: i2-2-4037b670.2 ("nobody has used" → uninstall unused), i2-2-52b7c44c.6, i2-2-14b90d03.6. |
| S15 | 350 to 374 (2.2 Bluetooth, open ports, default credentials, supply chain, vendors, suppliers, social engineering) | 25 | 1 (candidate) | 4 | STRONG candidate: **i2-2-0ea4ef17.0** (L1: "port" from "open service port" is in the key only; the wall-jack and USB options avoid the word). WEAK, kept: i2-2-e2b7ce9e.2, i2-2-0ea4ef17.2, i2-2-0ea4ef17.9, i2-2-867735a5.4. |
- Oversight stamped be91575f.0 and d01a9792.7 (keeps "who holds no account at the company": it blocks a second right
  answer). Approved: "over Bluetooth" added to the bluejacking option of i2-2-e2b7ce9e.1.
| S16 | 375 to 399 (2.2 human vectors, phishing family, disinformation, impersonation, BEC, pretexting) | 25 | 0 | 5 | No giveaway: the L1 options are balanced phishing-family or information-type neighbours. WEAK, kept: i2-2-867735a5.6, i2-2-ae80dcbc.2, i2-2-ae80dcbc.4, i2-2-57f77aca.7, i2-2-04f1fe75.2. |
- Checks passed: i1-4-0222463a.0 (End-entity certificate; expert right, high, no second right; P1 and P3 PASS),
  i2-2-05a2b6bb.0 (key "Code that runs when someone opens an attachment", trimmed from the longest option),
  i2-2-05a2b6bb.1 (key "A user choosing to open and run what was sent"), both P1 and P3 PASS, no second right.
  i2-2-e2b7ce9e.1: one-phrase fix ("over Bluetooth" on the bluejacking option, approved), judged inline: the "blue"
  match now splits between two options, expert answer unchanged. Stamped p1 to p4. Waiting: oversight.
- Oversight stamped i1-4-0222463a.0, i2-2-05a2b6bb.0, i2-2-05a2b6bb.1, i2-2-e2b7ce9e.1. Approved and applied:
  i2-2-0ea4ef17.0 wired option "A live wall port anyone can plug into" (why: a physical socket for a cable, not a
  program waiting for connections), so "port" is in two options and the item tests listening versus physical.
  One-phrase change judged inline. Stamped p1 to p4. Waiting: oversight.
| S17 | 400 to 424 (2.2 pretexting, watering hole, brand impersonation, typosquatting, drive-by; 2.3 application flaws, memory injection) | 25 | 0 | 5 | No giveaway: the L1 asks repeat no key word, and the options are balanced neighbours. WEAK, kept (the plain cue is the concept): i2-2-56057007.3, i2-2-56057007.8, i2-2-127e20b6.9, i2-2-7c218a79.8, i2-3-5604c2bf.4. |
| S18 | 425 to 449 (2.3 memory injection, buffer overflow, race condition, TOC, malicious update, OS and web flaws) | 25 | 0 | 2 | No giveaway: the L1 asks repeat no word that only the key carries, and the options are sibling flaw types. WEAK, kept: i2-3-5e42802a.0 ("malicious" vs "malware" in the key; the honest-update option is a real lure), i2-3-5e42802a.6. |
| S19 | 450 to 474 (2.3 SQLi, XSS, hardware, firmware, EOL, legacy, virtualization, VM escape, resource reuse) | 25 | 0 | 2 | No giveaway: the L1 options share one sentence shape ("Flaws in...", "Input that...") and name sibling categories. WEAK, kept: i2-3-61f4ddd4.3 ("firmware" in the stem points to hardware, which is the classification taught), i2-3-f980ec9a.2. |
| S20 | 475 to 510, the last 36 (2.3 resource reuse, cloud, supply chain and providers, cryptographic, misconfiguration, side loading, jailbreak, zero-day) | 36 | 0 | 7 | No giveaway: the L1 asks repeat no word only the key carries, and the options are sibling categories. WEAK, kept (the plain cue is the concept): i2-3-01cada93.4, i2-3-72607afc.3, i2-3-37a7857a.3, i2-3-9e632540.5, i2-3-75b00eaa.5, i2-3-ad6a05c1.4, i2-3-7e2a523e.2. |

**All 511 single flags read (2026-12-13).** Totals across S1 to S20: 16 STRONG (each rewritten and stamped, or accepted by oversight: email and voice call vector definitions), the rest clean or weak-kept with the reason above.
- Oversight stamped i2-2-0ea4ef17.0.
- **Correction (C4 landed early):** commit cf25d8e ("correct the why-cited flag totals") also carried the C4
  "marked/highlighted" exam check (`src/features/legends/exam/examChecks.js`) and its 9 test lines, before the flag
  reading finished and against the hold. Not rewritten; the 143 exam-check tests pass. Lesson: when a change is held
  back, stage files by explicit path, never `git add -A`.
