# Giveaway rewrites 1.4, review B (passes 1, 3 and 4)

Date: 2026-11-26. Scope: the 48 rewritten questions in the blind-solve half 2 set (`b14/blind-k14-2.json` in the session
scratchpad; writer B half of the fixes), bank `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. Reviewer: an
agent that did not write or earlier review these. Brief: `dev/careers/briefs/bank-review-brief.md`; pass 4 as in
[bank-1-3-pass4](bank-1-3-pass4.md) (primary sources read this session; CONTESTED or a contradicted absolute = FAIL).
Related: [re-judge](2026-11-26-giveaway-rejudge-1-4.md), [fixes](2026-11-26-giveaway-fixes-1-4.md),
[calibration](2026-11-26-giveaway-calibration.md), [1.4 pass 4](bank-1-4-pass4.md), [review B of 1.3](2026-11-26-giveaway-review-1-3-b.md).

No question or stamp was edited; bank-stamp.mjs was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js) for all 48
at start and end: identical.

## Sources read this session
- RFC 6960: 2.2 ("unknown" usually means an issuer the responder does not serve), 2.3 ("unauthorized" when the server
  "is not capable of responding authoritatively"), 4.2.2.1 ("Responses whose nextUpdate value is earlier than the local
  system time value SHOULD be considered unreliable"), 5 ("could implement CRL processing logic as a fall-back position").
- RFC 5280: 3.3 (an entry MUST NOT be removed until one regular CRL past the certificate's validity), 5.2.5 (CAs may use
  distribution points to partition the CRL), 5.3.1 (every reason code but removeFromCRL means the certificate "should be
  considered revoked").
- RFC 9525: label by label, case-insensitive matching; a wildcard only as the whole left-most label and matching one
  label; the Common Name MUST NOT be used to identify a service. RFC 6125 6.4.4 (no CN match when a DNS-ID is present).
- CA/Browser Forum Baseline Requirements (servercert main, BR.md): 6.3.2 schedule (200 days 2026-03-15, 100 days
  2027-03-15, 47 days 2029-03-15); 4.2.2 "CAs SHALL NOT issue Certificates containing Internal Names"; definition of
  Internal Name; 3.2.2.4 domain validation methods (DNS change validates without reaching the server).
- OWASP Password Storage Cheat Sheet: PBKDF2-HMAC-SHA256 600,000; a too-high work factor enables denial of service;
  upgrading the work factor at next login.
- NIST IR 8202 (Blockchain Technology Overview): full vs lightweight nodes; permissioned networks may restrict read
  access; permissioned networks can use PKI.
- NIST SP 800-38A: the IV need not be secret; for CBC it must be unpredictable.
- RFC 5246 (DH vs DHE suites: DH puts the Diffie-Hellman parameters in the server certificate); RFC 2104 (HMAC uses a
  secret key for calculation and verification); RFC 2986 (CertificationRequestInfo holds version, subject, public key,
  attributes; no issuer or validity).
- Course: cards `i1-4-*` named by these questions in `public/careers/security-plus-sy0-701.json`; d1.md 1.4 sections.

## Totals
- Checked 48. Pass 1: 46 PASS, 2 FAIL. Pass 3: 36 PASS, 12 FAIL. Pass 4: 46 PASS, 2 FAIL (CONTESTED: 0).
  PASS on all three: 34.
- Tells named by the blind solver: ad6185df.8 FIXABLE, e020c49f.2 FIXABLE, e020c49f.3 INHERENT (passes),
  f292beae.7 FIXABLE, 0efce9eb.8 FIXABLE.
- Close calls: 82dc7dfc.8 passes (the "superseded" decoy tempts; RFC 5280 5.3.1 settles it). 84899d00.8 fails (decoy B
  is defensible from the log alone). 0222463a.5 fails (runner meets all three bullets; the ask needs a tie breaker).
- Writer-flagged facts, all confirmed: RFC 6960 4.2.2.1 (f292beae.8); RFC 5280 5.3.1 (82dc7dfc.8); 0222463a.8 rightly
  says "a trusted CA", not a public one (BR forbids Internal Names such as .test); RFC 9525 host name rules (956c9c37.8,
  0efce9eb.6, 0efce9eb.8).
- Weak but kept (narrows to two at most, or the key is the plain meaning of the term): 34d63450.4, 34d63450.6,
  6739a71b.2, 6739a71b.9, e020c49f.3, e020c49f.5, 0efce9eb.6, 87d6f423.8, 78a01b95.7, 126fb5a6.3.
- Convention noted, not failed: `.example` names with a public CA (e020c49f.2, 126fb5a6.6) are documentation names a
  real public CA would refuse; accepted as exam placeholders as in every earlier 1.4 pass.

## Rows

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-4-34d63450.4 | PASS | PASS | PASS | OWASP: high work factor slows logins and can enable DoS; upgrade at next login. Weak: "very high" points at "slower", the plain meaning of work factor (INHERENT). | none |
| i1-4-34d63450.6 | PASS | PASS | PASS | Key is the concede-but option and longest by 4; D tempts. Narrows to two at most. | none |
| i1-4-34d63450.8 | PASS | PASS | PASS | OWASP 600,000 confirmed. Empty mark is fine. Key longest by 6 characters, no other tell; optional shorter key "Raise the iteration count far higher". | none |
| i1-4-ad6185df.5 | PASS | PASS | PASS | NIST IR 8202; runner and edge sound. | none |
| i1-4-ad6185df.8 | PASS | FAIL | PASS | Blind flag upheld (FIXABLE): `verify(sig, sender_pubkey) = false` prints the verdict and the key restates it (sig = signature, false = invalid); the mark points only at that line. | Artifact lines: "Block 2210  hash=00b3...51fd" / "Block 2211  prev_hash=00b3...51fd" / "  tx 77c0...e1a  from=addr_4Fk...  amount=3.0  sender_balance=12.5" / "  tx 77c0...e1a  signed_by=addr_9Rt..." / "validator: block 2211 rejected"; mark [1, 2, 3]. Option B t "A transaction spends more than its sender holds", item null, why "The sender holds 12.5 and sends 3.0, so the balance covers it." Option C why "Nothing here decrypts the transaction; the check that fails is who signed it." Key D t "A transfer in it was not authorized by its sender", why "Only the sender's private key may sign a transfer from addr_4Fk...; this one was signed by addr_9Rt...'s key, so the signature is invalid and the block holding it is rejected." Detail "  tx 77c0...e1a  signed_by=addr_9Rt...". A, explain unchanged. |
| i1-4-6739a71b.2 | PASS | PASS | PASS | "Open public ledger" names itself (INHERENT: plain meaning of the term). | none |
| i1-4-6739a71b.3 | PASS | PASS | PASS | Stem rules out B and D only; A vs C needs knowledge. NIST IR 8202 full nodes. | none |
| i1-4-6739a71b.6 | PASS | FAIL | PASS | Strong: "only after the five banks admit it" contradicts C and D in plain English, and B restates admit as permissioned; only A competes. | B t "It is permissioned, not an open public ledger" (why unchanged). C t "It is permissioned, so any one bank can rewrite it", item null, why "Admission limits who joins; hash links and the other banks' copies still make a change to past entries evident." D t "It is permissioned, so it needs no signatures", item i1-4-4aba3000, why "Admitted nodes still sign their transactions; admission controls who joins, not how each entry is authorized." A, explain unchanged. (NIST IR 8202: permissioned networks restrict read access; use PKI.) |
| i1-4-6739a71b.8 | PASS | FAIL | PASS | Strong: A and B are ruled out by plain reading, C is unknowable by common sense, "confirmations: 14" reads as accepted, and the mark points only at the key's line. | Artifact line 3: "included in block 912,440 (latest block: 912,453)"; mark [1, 3]. Option B t "That the transfer is still pending", why "A pending transaction sits outside any block; this one is in block 912,440 with 13 blocks built on top." Key D why "Inclusion in block 912,440, with 13 later blocks built on it, shows the network accepted the transfer, and anyone can check that in the open ledger." Detail "included in block 912,440 (latest block: 912,453)". A, C, explain unchanged. |
| i1-4-6739a71b.9 | PASS | PASS | PASS | "permissionless" points at B (plain meaning, INHERENT). Lightweight-node caveat matches NIST IR 8202. | none |
| i1-4-e020c49f.2 | PASS | FAIL | PASS | Blind flag upheld (FIXABLE): "issued by a public CA" rules out the chain, "installed last week" the dates, and the two names visibly differ. | Stem: "A help desk analyst at a museum gets reports of a browser warning on tickets.museum.example. The server's certificate lists the names museum.example and www.museum.example, is signed by an intermediate CA that chains to a public root, and expires in nine months. The server sends the intermediate too." A why "Nothing points to revocation, and neither listed name covers tickets.museum.example, which alone causes the warning." B why "Nine months remain, so the dates are fine." C why "The server sends the intermediate, which links the certificate to the public root; that is the normal setup." D t "The host name match", why "Neither museum.example nor www.museum.example covers tickets.museum.example; it needs its own entry or a wildcard such as *.museum.example." Detail "lists the names museum.example and www.museum.example". Explain "Validation checks that the host name visited matches a name in the certificate's Subject Alternative Name. A certificate for museum.example does not cover its subdomains." (RFC 9525 label matching.) |
| i1-4-e020c49f.3 | PASS | PASS | PASS | Blind flag ruled INHERENT: the field read is the term tested (Not After = expiry), any expired-certificate scene shows it; Revoked still tempts a reader who cannot tell expiry from revocation. Decision differs from e020c49f.8 (not yet valid). | none |
| i1-4-e020c49f.5 | PASS | PASS | PASS | BR 6.3.2 schedule (47 days from 2029-03-15) confirmed. Key follows by logic (weak). | none |
| i1-4-4b849629.6 | PASS | PASS | PASS | Scopes are a real ladder; key not the widest. | none |
| i1-4-4b849629.7 | PASS | PASS | PASS | Every option is about that laptop. | none |
| i1-4-4b849629.8 | PASS | PASS | PASS | Ask is about the marked line, so the mark must be that line; it holds the evidence (subject = issuer). | none |
| i1-4-82dc7dfc.3 | PASS | PASS | PASS | Only timing option, but C and D tempt; narrows to two at most. | none |
| i1-4-82dc7dfc.5 | PASS | PASS | PASS | Expiry check also works offline, so C competes; runner and edge sound. | none |
| i1-4-82dc7dfc.6 | PASS | PASS | PASS | RFC 5280 3.3 ("at least until" holds) and 5.2.5 partitioning confirmed. B ruled out by the stem; A vs C remains. | none |
| i1-4-82dc7dfc.8 | PASS | PASS | PASS | Close call kept: RFC 5280 5.3.1, every reason but removeFromCRL means revoked. "Revoked:" is how a CRL dump looks (INHERENT); the marked line carries the serial and the tempting reason (evidence). | none |
| i1-4-f292beae.7 | PASS | FAIL | PASS | Blind flag upheld (FIXABLE): the stem names the revocation list and forbids unchecked acceptance, and B is the only option that checks revocation at all. | Stem: "A developer at a freight broker builds a client that checks server certificates with OCSP. The client must never accept a certificate whose revocation status it could not check. The CA's certificates name both an OCSP responder and a CRL distribution point." A t "Ask another CA's OCSP responder instead", item i1-4-f292beae, why "A responder serves certain issuers; one run for another CA does not serve this one, so the status stays unchecked." B t "Fetch the CRL from the distribution point", why "RFC 6960 names CRL processing as a fall-back when the responder cannot be reached, and the certificates say where the CA publishes its CRL, so the status still gets checked." C t "Reuse an OCSP answer it saved last month", item i1-4-f292beae, why "An answer past its Next Update time should be treated as unreliable, so the status would still be unchecked." D t "Accept it and log the failed check", item null, why "That is soft fail: the certificate is accepted unchecked, which the stem forbids." Detail and explain unchanged. (RFC 6960 4.2.2.1, 5.) |
| i1-4-f292beae.8 | FAIL | PASS | FAIL | Key confirmed by RFC 6960 4.2.2.1 (the printed "good" pulls toward A: no tell). Option C why "That would show the status unknown" is too absolute: RFC 6960 2.2 says unknown is "usually" the answer, and 2.3 gives "unauthorized" when the server cannot respond authoritatively. | Option C why: "A responder that does not serve the issuer answers unknown or with an unauthorized error; this answer is successful and says good." |
| i1-4-0222463a.4 | PASS | PASS | PASS | | none |
| i1-4-0222463a.5 | FAIL | FAIL | FAIL | Close call upheld: the runner (internal CA) also meets all three bullets, so BEST rests on an unstated criterion. Option C why "which the isolated lab ... rule[s] out" is wrong: BR 3.2.2.4 DNS change validation never reaches the server; what rules out a public CA is the third bullet, and BR 4.2.2 bars a public CA from internal names. | Ask: "Which option BEST meets all three requirements with the least setup?" Option C why: "A public CA is an outside party, which the third bullet rules out, and it issues only for publicly registered names it can validate." Rest unchanged. |
| i1-4-0222463a.6 | PASS | FAIL | PASS | Key longest by 7 and alone carries the emphasis word "deliberately"; with "trust store" it is the only option about acceptance. | Key C t "The root was put in the trust store on purpose" (why unchanged). |
| i1-4-0222463a.8 | PASS | PASS | PASS | Key says "a trusted CA", correct: a public CA may not issue for backup-admin.test (BR 4.2.2 Internal Names). Mark [0, 1] is the evidence. | none |
| i1-4-126fb5a6.3 | PASS | PASS | PASS | Domain validation for every public certificate (BR 3.2.2.4); "when the CA checked it" fits the reuse window. Weak: key is the only modest claim, but B and D are plausible to a non-knower. | none |
| i1-4-126fb5a6.6 | PASS | PASS | PASS | BR 3.2.2.4 DNS TXT method. | none |
| i1-4-84899d00.5 | PASS | FAIL | PASS | Strong: "keys that no software can change" points at the one "hardware" option, and the stem itself rules out the runner (A's why says so: "the stem rules out keys software can change"). | Stem: "A firmware lead at a garage door opener maker learns that attackers pushed malicious firmware updates to a rival's openers. The lead wants each opener to verify its firmware at startup from a starting point such an update cannot replace." A t "A root CA certificate in the firmware image", why "It can anchor trust, but it ships inside the firmware, so a malicious update can replace it along with the code." B why "Anyone with access can swap the card, and software can rewrite it, so the keys can be replaced." Edge "A root certificate inside the firmware gives a starting point, but an update that replaces the firmware replaces it too. A hardware root cannot be changed." Detail "a starting point such an update cannot replace". C, D, explain unchanged. |
| i1-4-84899d00.8 | PASS | FAIL | PASS | Close call upheld: from the log alone B ("bootloader holds the wrong trusted key") is defensible (a kernel signed with a rotated key and an old bootloader gives the same log); B's why ("so the key it carries is genuine") does not exclude that. Mark [2, 3] is evidence. | Stem: "An embedded engineer at a drone maker, which signs all its kernels with key 5be2...c8, reviews the startup log of a flight controller." Option B why: "The bootloader trusts 5be2...c8, the company's kernel signing key; the kernel was signed by d07c...31 instead." Rest unchanged. |
| i1-4-84899d00.9 | PASS | PASS | PASS | | none |
| i1-4-a0b65131.1 | PASS | PASS | PASS | | none |
| i1-4-a0b65131.2 | PASS | PASS | PASS | RFC 2986 CSR contents. | none |
| i1-4-a0b65131.4 | PASS | FAIL | PASS | Strong: the ask "What should the admin do instead?" rules out A and B, which both start "Accept"; D still asks the provider, so C is the only change of course. | Ask: "What should the admin do?" A t "Use it, then delete the email once installed". B t "Use it, with the key in a password-protected file". Whys and rest unchanged. |
| i1-4-a0b65131.5 | PASS | PASS | PASS | B also gives new keys, so it competes for a non-knower. | none |
| i1-4-a0b65131.8 | PASS | PASS | PASS | RFC 2986: no issuer or validity in a CSR. Mark on the header is evidence that it is a request. | none |
| i1-4-956c9c37.8 | PASS | PASS | PASS | RFC 9525: one left-most label, label by label. A and B tempt. | none |
| i1-4-78a01b95.2 | PASS | PASS | PASS | RFC 2104. | none |
| i1-4-78a01b95.7 | PASS | PASS | PASS | Key follows by everyday logic but C tempts; narrows to two. | none |
| i1-4-78a01b95.8 | PASS | PASS | PASS | Mark on the two tags is evidence. | none |
| i1-4-79529e36.5 | PASS | PASS | PASS | RFC 5246: DH suites put the Diffie-Hellman parameters in the certificate. | none |
| i1-4-0efce9eb.4 | PASS | PASS | PASS | BR 3.2.2.4 per name. Weak. | none |
| i1-4-0efce9eb.6 | PASS | PASS | PASS | INHERENT (an address goes in the IP address entry). RFC 9525: CN not used; IP-ID type. | none |
| i1-4-0efce9eb.7 | PASS | FAIL | PASS | Key alone is the restricted claim among three expansions (test-wise "the limited one"), and it restates "six hotel sites". | Option C t "The SAN key exposes only its first listed site", item i1-4-0efce9eb, why "A SAN certificate covers every name it lists equally, so a stolen key can impersonate all six sites." Rest unchanged. |
| i1-4-0efce9eb.8 | PASS | FAIL | PASS | Blind flag upheld (FIXABLE): the key is the only option not printed in the artifact (A differs only by letter case). | Artifact lines: "Subject: CN=booking.pinecrest.test" / "X509v3 Subject Alternative Name:" / "  DNS:pinecrest.test, DNS:www.pinecrest.test," / "  DNS:pinecrest-booking.test, IP Address:198.51.100.22"; mark [0, 2, 3]. Key D why "It appears only as the subject's common name; clients match names against the SAN entries and do not use the common name, so the name check fails." Detail "Subject: CN=booking.pinecrest.test". Explain "A client passes the name check when the name it connected to matches a SAN entry. A name found only in the common name fails, because clients do not use it." (RFC 9525; RFC 6125 6.4.4.) Options A to C unchanged. |
| i1-4-4487277e.3 | PASS | PASS | PASS | "RAs never sign certificates" matches the card's key point and earlier passes. | none |
| i1-4-4487277e.7 | PASS | PASS | PASS | All options hedged with "may". | none |
| i1-4-87d6f423.8 | PASS | PASS | PASS | SP 800-38A confirmed. INHERENT: equal marked lines are the evidence of IV reuse; B and D are visible facts too. | none |
