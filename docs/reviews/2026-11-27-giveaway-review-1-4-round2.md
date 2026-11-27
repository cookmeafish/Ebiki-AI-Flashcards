# Giveaway fixes 1.4, round 2 review (passes 1, 3 and 4)

Date: 2026-11-27. Scope: the 30 ids under "Review fixes" in [the fixes log](2026-11-26-giveaway-fixes-1-4.md) plus
i1-4-b7ab40d7.3, in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. Reviewer: an agent that did not write or
earlier review these. Brief: `dev/careers/briefs/bank-review-brief.md`; pass 4 as in [bank-1-3-pass4](bank-1-3-pass4.md).
Related: [review A](2026-11-26-giveaway-review-1-4-a.md), [review B](2026-11-26-giveaway-review-1-4-b.md),
[calibration](2026-11-26-giveaway-calibration.md), [1.4 pass 4](bank-1-4-pass4.md).

No question or stamp was edited; bank-stamp.mjs was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` for all 31 ids at start and end: identical (revs as read: e.g. b7ab40d7.3 rev 5,
84899d00.5 rev 7, 27320b93.2 rev 7).

## Sources read this session
- RFC 6960: 2.2 ("unknown"), 2.3 ("unauthorized"), 4.2.2.1 (nextUpdate earlier than local time SHOULD be considered
  unreliable), 5 (CRL processing "as a fall-back position").
- RFC 9525: 2 (Common Name MUST NOT be used to identify a service), 6.2 (IP-ID exactly matches an iPAddress entry),
  6.3 (case-insensitive labels; a wildcard only as the whole left-most label and matches one label).
- RFC 8221: ENCR_3DES SHOULD NOT; AUTH_HMAC_MD5_96 MUST NOT; ENCR_AES_CBC and AUTH_HMAC_SHA2_256_128 MUST.
- NIST SP 800-131A Rev. 2 Table 1 and text: three-key TDEA encryption "shall not be used for encryption in new
  applications", disallowed after 2023; decryption legacy use.
- NIST SP 800-57 Part 1 Rev. 5 Table 2: 112 = 3TDEA, RSA 2048; 128 = AES-128; 192 = AES-192, ECC 384-511; 256 = AES-256.
- NIST SP 800-111 3.1.3 and 4: file/folder encryption "can sometimes encrypt swap files"; gives no protection outside
  the protected files; "cannot protect the confidentiality of filenames and other file metadata".
- NIST IR 8202 2.x: permissioned networks "may restrict read access to authorized individuals".
- Microsoft Learn, Time Stamping Authenticode Signatures: a timestamp lets a signature be verified after the certificate
  "has expired or been revoked" and trusted "if it was valid at that time".
- Microsoft Learn, Always Encrypted: encryption "for specific database columns", column encryption keys; sorting and
  indexing limits.
- Apple Platform Security, Touch ID and Face ID: the raster scan "temporarily stored in encrypted memory within the
  Secure Enclave and then it's discarded"; template readable only by the Secure Enclave; the processor forwards sensor
  data "but can't read it"; the enclave determines whether to unlock or "respond that a match is valid".
- OWASP Password Storage Cheat Sheet: unique salt per password; different salts give different hashes for equal passwords.
- PCI DSS Tokenization Guidelines: tokens not mathematically derived from the PAN; the data vault "often presents the
  most attractive target"; high-value tokens.
- CSRC glossary "roots of trust" (SP 800-172r3, NISTIR 8320).
- Course: the cards named (`i1-4-0efce9eb`, `i1-4-b7ab40d7`, `i1-4-79e80afb`, `i1-4-75cb4b03` and others) and d1.md 1.4
  (wildcard section, encryption levels).
- Resting on earlier logs plus the chapter only: the CA/Browser Forum rule that public CAs refuse internal names
  (0222463a.5) and the `.example` placeholder convention (e020c49f.2).

## Totals
- Checked 31. Pass 1: 29 PASS, 2 FAIL. Pass 3: 28 PASS, 3 FAIL. Pass 4: 30 PASS, 1 FAIL (CONTESTED 0). PASS on all
  three: 26.
- History: every id's earlier fact-check FAILs in `bank-1-4-*.md` were grepped; no clause they added was dropped
  (415b3a42.7 swap why, 75cb4b03.6 scan why, 27320b93.2/.9 random-token stem, 4aba3000.7 timestamp, 84899d00.5 runner,
  f292beae.7 requirement all present).

## Solver flags and tells
- b7ab40d7.3 (two solvers split record vs database encryption): FIXABLE, FAIL. The stem names one column but never
  says what else is or is not encrypted, so a reader can picture the column inside a whole-database scheme. Fix below.
- 78ec4275.8 (two rows share a salt): INHERENT. Spotting the reuse is the skill; decoy A ("salts stored in plain
  text") is visible too and tempting. PASS.
- 4aba3000.8 (two digests differ): INHERENT. Reading the computed vs expected digest is the skill. PASS.
- 6739a71b.6 (B the only "permissioned" option with no "so ..." claim): FIXABLE, FAIL (weak, one-line fix).
- 0efce9eb.8 (D the only option not written in the name list): FIXABLE, FAIL. A reader with no knowledge picks the one
  name missing from the printout. Fix makes a second option absent from the printout but passing (via a SAN wildcard).
- Marks: every artifact mark now covers evidence, not just the key's line (e6e8fe7f.8 [], 75cb4b03.8 [1,2],
  78ec4275.8 [], ad6185df.8 [1,2,3], 6739a71b.8 [1,3], f292beae.8 [], 84899d00.8 [2,3], 0efce9eb.8 [0,2,3],
  17771215.8 [1,2], 1cd176a8.8 [0,1], 4aba3000.8 [3,4]; bcc5302a.8 [2] marks the allowed list the action changes,
  which is the evidence the new service is missing).

## Rows

| id | p1 | p3 | p4 | note | exact fix |
|---|---|---|---|---|---|
| i1-4-e6e8fe7f.8 | PASS | PASS | PASS | Line 4 stands out as the one "sent" line protected only on disk; that is the concept. Lesson overlaps 415b3a42.3 (at-rest levels do not cover the network) but the decision (spot the exposed line in a report) differs; accepted. | none |
| i1-4-415b3a42.7 | PASS | PASS | PASS | SP 800-111 3.1.3/4 back B and C whys. Key follows from "separate key" only by the concept. | none |
| i1-4-ebd23241.3 | PASS | PASS | PASS | Emailing = distribution is the plain meaning of the weakness tested (INHERENT). | none |
| i1-4-17771215.6 | FAIL | PASS | PASS | Option C's why says re-encryption "does not stop the intruder reading what was already taken", but the stem says only the key was copied, not the data; with the data untaken, re-encrypting under a new key would protect it. Key unaffected. | Stem: "An intruder copies a data center's AES-256 key, along with its encrypted backup files, from a misconfigured server. The security team proposes moving to longer keys to protect the data already encrypted with that key." |
| i1-4-bcc5302a.6 | PASS | PASS | PASS | Decoys B and C now plausible; key is the plain consequence of the design (INHERENT). | none |
| i1-4-bcc5302a.8 | PASS | PASS | PASS | Decision differs from .2. D is weak but B and C remain plausible to a non-knower. | none |
| i1-4-75cb4b03.6 | PASS | PASS | PASS | 2x2 grid; Apple backs the scan and OS whys. | none |
| i1-4-75cb4b03.8 | PASS | PASS | PASS | Narrows to score vs result at most. Apple: the enclave decides whether to unlock or "respond that a match is valid". | none |
| i1-4-a5317701.5 | PASS | PASS | PASS | C reads as a strength, so the ask drops it; still three candidates. | none |
| i1-4-7f91bf9e.5 | PASS | PASS | PASS | Edge now true for option E. | none |
| i1-4-27320b93.2 | PASS | PASS | PASS | Random 20-character token settles D and "no mathematical link" (PCI: tokens not derived from the PAN). | none |
| i1-4-27320b93.9 | PASS | PASS | PASS | Same; PCI "most attractive target" backs E. | none |
| i1-4-78ec4275.8 | PASS | PASS | PASS | INHERENT tell (above). OWASP backs key and explain. | none |
| i1-4-4aba3000.7 | PASS | PASS | PASS | "No trusted timestamp" matches Microsoft's timestamp rule; key why and C why now true. | none |
| i1-4-ad6185df.8 | PASS | PASS | PASS | from vs signed_by is the signature concept itself (INHERENT). | none |
| i1-4-6739a71b.6 | PASS | FAIL | PASS | NIST IR 8202 backs the key. Weak tell: B is the only permissioned option with no consequence claim, so a test-wise reader takes the "safe" one. | Option B t: "It is permissioned, so it is not an open public ledger". Why unchanged. |
| i1-4-6739a71b.8 | PASS | PASS | PASS | Inclusion plus 13 later blocks shows acceptance. | none |
| i1-4-e020c49f.2 | PASS | PASS | PASS | RFC 9525 6.3 backs key, explain and edge-free whys. | none |
| i1-4-f292beae.7 | PASS | PASS | PASS | RFC 6960 5 backs the key; requirement rules out soft fail; A and C stay plausible. | none |
| i1-4-f292beae.8 | PASS | PASS | PASS | RFC 6960 4.2.2.1, 2.2, 2.3 back key and C why. Reading Next Update is the skill. | none |
| i1-4-0222463a.5 | PASS | PASS | PASS | "Least setup" is the tie breaker; runner and edge sound. | none |
| i1-4-0222463a.6 | PASS | PASS | PASS | Trust anchor reasoning sound. | none |
| i1-4-84899d00.5 | PASS | PASS | PASS | "Hardware" against a firmware update is the concept (INHERENT). No source read contradicts the edge or explain. | none |
| i1-4-84899d00.8 | PASS | PASS | PASS | The stem's company key settles B; reading the chain log is the skill (INHERENT). | none |
| i1-4-a0b65131.4 | PASS | PASS | PASS | Optional wording only: the stem's "offers a florist's web admin to generate" reads awkwardly; could be "offers to generate a florist web admin's key pair and certificate together, then email the private key to the admin." Not failed. | none |
| i1-4-0efce9eb.7 | FAIL | PASS | FAIL | Explain says a wildcard "exposes every subdomain", which contradicts option D's own why and RFC 9525 6.3 (a wildcard matches one label), and supports the reader who chose D. | Explain: "If a key is stolen, a SAN certificate exposes its listed names, while a wildcard exposes every single-level subdomain of its domain." |
| i1-4-0efce9eb.8 | PASS | FAIL | PASS | Facts right (RFC 9525 2, 6.2, 6.3). Tell: D is the only option not printed in the name list. | Artifact line 4: "  DNS:*.pinecrest-booking.test, IP Address:198.51.100.22" (lines 1 to 3 and mark [0, 2, 3] unchanged). Option C t: "pay.pinecrest-booking.test", item null, why: "It matches the SAN wildcard *.pinecrest-booking.test, which covers one label, so it passes." Key, A, B, detail, explain unchanged. |
| i1-4-17771215.8 | PASS | PASS | PASS | SP 800-57 Table 2 backs every why. | none |
| i1-4-1cd176a8.8 | PASS | PASS | PASS | SP 800-131A Rev. 2 and RFC 8221 back the key why. | none |
| i1-4-4aba3000.8 | PASS | PASS | PASS | INHERENT tell (above). | none |
| i1-4-b7ab40d7.3 | PASS | FAIL | PASS | Two solvers split record vs database encryption: the stem never says the rest of the database is unencrypted. | Stem: "A developer at a library network reads a design note: only the borrower email column will be encrypted, using field-level encryption, while the database files and backups stay unencrypted." Detail: "using field-level encryption". Option D why: "Database encryption covers the whole database, its files and backups; here only one column is encrypted." Ask, other options and explain unchanged. |
