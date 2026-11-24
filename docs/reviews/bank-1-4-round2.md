# Question bank 1.4, round 2: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format) on 106 rewritten questions

Reviewer: an agent that wrote none of these questions and did no earlier review. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json` at commit 74d7056 (working tree). The CURRENT text of each
question was judged, not the diff. Each was read against every question in `bank/1-1.json`, `1-2.json`, `1-3.json`
and the rest of `1-4.json` for shared scenes and decisions, and against its card's other questions. Not reviewed
here (being rewritten by another agent): 959d0133.1, 6b4f11cb.9, b7ab40d7.3, a5317701.7, a5317701.9, 84899d00.5.
No question was edited. Related: [review A](bank-1-4-review-a.md), [review B](bank-1-4-review-b.md),
[fixes A](bank-1-4-fixes-a.md), [fixes B](bank-1-4-fixes-b.md), [plan](../plans/2026-11-16-exam-format-questions.md).

Every fix below was applied to a scratch copy of the source folder and run through
`node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <copy>`: "no problems". The C10
warnings left on these ids name stem words found only in WRONG options (lures, not key tells). Two fix texts were
changed to satisfy the build: 75d0df84.6 (C14 refuses "PIN" in an option, so the stem moves to "startup code") and
78a01b95.4 (C14 refuses "MD5" at level 1, so level 2; C10 refused "broken" only in the key, so the key is reworded).

## Sources read this session
- Course cards (`public/careers/security-plus-sy0-701.json`) via the bank's card ids, and the chapter
  `public/careers/security-plus-sy0-701/knowledge/d1.md` 1.4 sections: Public and private key, FDE, partition and
  volume, file, database, record, levels compared, transport, symmetric, asymmetric, symmetric vs asymmetric,
  algorithms, TPM, HSM, HMAC, open public ledger, digital certificates, CRL, OCSP.
- RFC 6960 (https://www.rfc-editor.org/rfc/rfc6960.txt): sec. 4.4.1 the nonce "cryptographically binds a request and
  a response to prevent replay attacks"; sec. 5 "certificate-using systems could implement CRL processing logic as a
  fall-back position".
- RFC 5280 (https://www.rfc-editor.org/rfc/rfc5280.txt) sec. 3.3: "An entry MUST NOT be removed from the CRL until it
  appears on one regularly scheduled CRL issued beyond the revoked certificate's validity period."
- RFC 6151 (https://www.rfc-editor.org/rfc/rfc6151.txt): "for a new protocol design, a ciphersuite with HMAC-MD5 should
  not be included"; alternatives include HMAC-SHA256.
- CA/Browser Forum ballot SC-063v4 (cabforum.org, "Make OCSP Optional, Require CRLs, and Incentivize Automation"):
  OCSP optional, CRLs required, full or partitioned ("sharded") CRLs. The 15 March 2024 date is from the chapter.

## Totals
| Result | Count |
|---|---|
| Reviewed | 106 |
| PASS on both passes | 96 |
| FAIL | 10 |
| of which pass 1 (accuracy) | 3 (959d0133.8, 78a01b95.5, 27320b93.2) |
| of which pass 3 only | 7 |
| fixes that drop a question | 1 (f0f88c9f.6) |

## Blind solver flags (verdicts on the current text)
- 79e80afb.6: PASS. "must stay with each backup copy after it leaves the server" now rules out full-disk encryption
  (its why says so) and "no change to the loyalty application" rules out record encryption.
- 6739a71b.5: no longer BEST and no Blockchain option, so the "two could fit" is gone. FAIL on form (row below).
- 82dc7dfc.7: PASS. The stem says the CA stopped OCSP, so the CRL is the one method left among the options; the date
  sits only in the explain and matches SC-063 and the chapter.
- f292beae.7: PASS. "must never accept a certificate whose revocation status it could not check" removes soft fail;
  RFC 6960 sec. 5 backs the CRL fallback; rejecting the certificate is not an option. Weak spot: wrong options C (new
  key pair) and D (new CSR) are real terms but few learners would pick them.
- 9c84aaa9.6: PASS. Stem names the power company throughout.

## FAIL rows
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| 959d0133.8 | FAIL | FAIL | Line 4 "Disk 3 all sections encrypted: yes" is called full-disk encryption, but the chapter defines full-disk as the BOOT drive and Disk 0 holds the boot section; encrypting every section of a data disk can itself be partition encryption, so Line 4 is a second defensible answer. | Artifact line 4: "Database claimsdb  data, logs, backups  encrypted: yes". Option D why: "Line 4 covers one whole database with its logs and backups, which is database encryption." Explain: "Encrypting one section of one disk while other sections stay clear is partition encryption; a spanned drive letter is a volume, and a whole database with its logs and backups is database encryption." |
| 75d0df84.6 | PASS | FAIL | Stem says "startup PIN", option C says "startup code" and its why says "the PIN": two names for one thing. | Stem: "...The laptops use whole-drive encryption with a startup code." Option C text unchanged ("The startup code stops working after sleep"); C why: "Nothing about sleep breaks the startup code; it is simply not asked for on resume." |
| 9c84aaa9.1 | PASS | FAIL | Ask "Which statement about the cryptographic tools is accurate?" never says which tools; the options assume four the learner was not shown. | Ask: "Which statement about tools such as a TPM, an HSM, a KMS and a secure enclave is accurate?" |
| 2c8a9b3f.3 | PASS | FAIL | "Someone tried thousands of guesses ... after a few tries the chip refused further attempts" contradicts itself. | Stem: "A forensic analyst at a pawn shop chain examines a stolen laptop whose disk key is held by a security chip. Someone set out to try thousands of guesses at the startup code, but after a few tries the chip refused further attempts." |
| 08dbfa2e.3 | PASS | FAIL | Same scene and decision as i1-4-e020c49f.4 (a certificate sent to a partner; does sharing it expose the private key; it holds only the public key). | Stem: "A systems administrator at a community bank finds that a backup copy of the web server's private key was left for months on a file share that every employee can open." Ask: "What should the administrator do?" Options: A "Delete the copy and keep using the key" [null] why "Anyone may already have copied the key; deleting one copy does not undo that." / B* "Revoke the certificate, replace the key" [i1-4-08dbfa2e] why "An exposed private key lets others read data meant for the server and sign as it, so the certificate is revoked and a new key pair is made." / C "Send every partner the public key again" [i1-4-0208d295] why "The public key was never secret; the exposed private key is the problem." / D "Put a copy of the key in escrow" [i1-4-6f2d42bd] why "Escrow keeps a recovery copy of decryption keys; one more copy widens the exposure." Detail: "left for months on a file share that every employee can open". Explain: "A private key must stay with its owner. Once it has been exposed, the certificate is revoked and the key pair replaced, because a copy may already be in other hands." (Chapter, Public key and private key: "If a private key is exposed ... the certificate must be revoked and the pair replaced.") |
| f0f88c9f.6 | PASS | FAIL | Third question on this card with the same decision (asymmetric is slow for bulk data, so AES does the bulk): f0f88c9f.1 (definition), f0f88c9f.5 (backup archive, AES key wrapped with RSA), and also ebd23241.7 (archive encrypted with RSA); three of them are archive scenes. Every other asymmetric fact is already asked (no prior secret .2, two keys .3, DH .4, TLS key .7, strength vs AES 17771215.2). | Drop. short.json reason for i1-4-f0f88c9f: "Every asymmetric encryption fact in the card and its chapter section is already tested once by the other nine questions or by the key length and symmetric cards; a tenth would repeat the bulk-speed decision." |
| 78a01b95.4 | PASS | FAIL | Same decision and close scene as i1-2-b6050128.1 (either holder of a shared key could have made the output) and i1-2-b6050128.4 (bank, shared key, disputed instruction). | Review B's HMAC-MD5 rewrite, adjusted for the build. Level 2. Stem: "A developer at a mortgage servicer finds a legacy partner API that tags requests with HMAC-MD5. A colleague says that because MD5 is broken for collisions, attackers can forge these tags today." Ask: "Which assessment is accurate?" Options: A "Tags can be forged today; shut it down" [null] why "RFC 6151 finds no practical forgery of HMAC-MD5 from the MD5 collision attacks." / B "MD5 makes the HMAC encrypt the message" [null] why "No hash choice gives an HMAC confidentiality; the message stays readable." / C* "No practical forgery; avoid it in new designs" [i1-4-78a01b95] why "Collision attacks on MD5 do not make HMAC-MD5 practically forgeable, but new designs should use a current hash such as SHA-256." / D "The hash inside an HMAC never matters" [null] why "The hash does matter, which is why HMAC-SHA-256 is the usual choice for new work." Detail: "attackers can forge these tags today". Explain: "RFC 6151 says known MD5 weaknesses do not make HMAC-MD5 practically forgeable, yet it should not be chosen for new designs; HMAC-SHA-256 is the usual choice." Source: {card: "keyPoints", chapter: "HMAC (hash-based message authentication code)"}. |
| 78a01b95.5 | FAIL | PASS | Runner why says signatures "add nothing when both sides share a key"; they add non-repudiation (chapter, Hash vs HMAC vs digital signature table), which HMAC lacks. | Option A why: "They prove integrity and origin, but they are the slowest option, and the non-repudiation they add is not a requirement here." |
| 27320b93.2 | FAIL | PASS | Key "Substitutes with no link to the card numbers" is false as written: the vault links each token to its number (the why itself says "no mathematical link" and "a lookup in the vault"). | Option A text: "Substitutes with no mathematical link to the numbers". |
| 6739a71b.5 | PASS | FAIL | Ask "Which statement is accurate?" but the options answer "what appears" in mixed forms ("Nothing, since...", "Each freelancer's legal name and amount", "Only the studio's bank can see them"); option B also says "each freelancer's" while she asked about her own payments. | Ask: "What can anyone reading the ledger see for each payment she receives?" Options: A "Nothing, since the ledger encrypts payments" (why unchanged) / B "Her legal name and the amount" (why unchanged) / C "Nothing, since only the studio's bank holds it" why "No bank holds the record; every participant has a copy anyone can read." / D* "The amount and addresses, but not her name" (why unchanged). |

## PASS (96)
i1-4-a61cad69.1 i1-4-a61cad69.4 i1-4-a61cad69.6 i1-4-a61cad69.7 i1-4-a61cad69.9 i1-4-0208d295.3 i1-4-0208d295.4
i1-4-0208d295.9 i1-4-08dbfa2e.9 i1-4-6f2d42bd.1 i1-4-e6e8fe7f.1 i1-4-e6e8fe7f.3 i1-4-e6e8fe7f.5 i1-4-415b3a42.2
i1-4-415b3a42.5 i1-4-415b3a42.6 i1-4-415b3a42.8 i1-4-75d0df84.9 i1-4-959d0133.3 i1-4-959d0133.9 i1-4-c5a77381.6
i1-4-c5a77381.9 i1-4-6b4f11cb.4 i1-4-6b4f11cb.8 i1-4-79e80afb.6 i1-4-b7ab40d7.6 i1-4-b7ab40d7.9 i1-4-bc32a6d5.2
i1-4-f0f88c9f.2 i1-4-f0f88c9f.3 i1-4-f0f88c9f.5 i1-4-ebd23241.3 i1-4-ebd23241.4 i1-4-ebd23241.5 i1-4-ebd23241.6
i1-4-ebd23241.7 i1-4-ebd23241.9 i1-4-75941be9.2 i1-4-75941be9.4 i1-4-75941be9.5 i1-4-1cd176a8.3 i1-4-1cd176a8.6
i1-4-17771215.4 i1-4-17771215.9 i1-4-9c84aaa9.4 i1-4-9c84aaa9.6 i1-4-9c84aaa9.7 i1-4-2c8a9b3f.4 i1-4-2c8a9b3f.6
i1-4-2c8a9b3f.9 i1-4-ca308a3c.3 i1-4-ca308a3c.4 i1-4-ca308a3c.6 i1-4-ca308a3c.7 i1-4-ca308a3c.9 i1-4-bcc5302a.5
i1-4-bcc5302a.6 i1-4-bcc5302a.9 i1-4-75cb4b03.9 i1-4-a5317701.3 i1-4-a5317701.4 i1-4-a5317701.5 i1-4-a5317701.6
i1-4-a5317701.8 i1-4-7f91bf9e.7 i1-4-95a8f79d.7 i1-4-4aba3000.2 i1-4-4aba3000.3 i1-4-4aba3000.7 i1-4-ad6185df.2
i1-4-ad6185df.5 i1-4-ad6185df.8 i1-4-6739a71b.6 i1-4-6739a71b.7 i1-4-e020c49f.5 i1-4-e020c49f.6 i1-4-e020c49f.7
i1-4-e020c49f.8 i1-4-4b849629.5 i1-4-82dc7dfc.2 i1-4-82dc7dfc.5 i1-4-82dc7dfc.6 i1-4-82dc7dfc.7 i1-4-f292beae.3
i1-4-f292beae.6 i1-4-f292beae.7 i1-4-0222463a.3 i1-4-126fb5a6.6 i1-4-84899d00.2 i1-4-84899d00.8 i1-4-956c9c37.5
i1-4-956c9c37.8 i1-4-78a01b95.2 i1-4-79529e36.5 i1-4-0efce9eb.3 i1-4-4487277e.4

## Passed, but weak (no fix required; for the next pass and oversight)
- Overlaps judged acceptable: ca308a3c.3 vs .2 (both identify an HSM from "tamper-resistant, key never leaves"; .2
  adds thirty servers, .3 key generation inside); a5317701.6 vs 7f91bf9e.5 (encrypt, then hide: one asks what hiding
  adds, the other picks the combination); ebd23241.7 vs f0f88c9f.5 (hybrid encryption on two different cards, why vs
  what to change); bcc5302a.5 vs 9c84aaa9.6 (database key rotation belongs to a KMS, with a PKI or a TPM proposed);
  a5317701.4 vs 95a8f79d.4 (masking is not encryption); 126fb5a6.6 vs 126fb5a6.3 (domain control); 0efce9eb.3 vs
  0efce9eb.9 select-TWO and the 956c9c37.5 edge (a SAN certificate needs a reissue for a new name). Select-TWO
  overlaps with their card's own questions (b7ab40d7.9, 75cb4b03.9, 2c8a9b3f.9, ebd23241.9) follow the accepted rule.
- bc32a6d5.2 is close to the chapter's own transport encryption scenario (coffee shop Wi-Fi orders).
- 2c8a9b3f.6 B why "A TPM is built into the computer, not removable" matches the chapter; plug-in TPM header modules
  exist on some boards.
- ca308a3c.9 and its explain say HSMs "are validated against" FIPS 140, as the chapter does; not every HSM is.
- The 08dbfa2e.3 fix sits near i1-4-126fb5a6.4 (which party revokes a leaked key's certificate) and i1-1-02a955cb.7
  (control type of revoking); its decision (replace the pair, not only delete the copy) is new. The 78a01b95.4 fix sits
  near i1-4-1cd176a8.8 (replace 3DES and MD5 in a VPN profile); its decision (HMAC-MD5 is not practically forgeable)
  is new.
- Not verified: primary sources for FIPS 140-3, NIST SP 800-57 strength tables and vendor TPM docs were not reopened
  this session; those claims were checked against the chapter only and none decided a FAIL.
