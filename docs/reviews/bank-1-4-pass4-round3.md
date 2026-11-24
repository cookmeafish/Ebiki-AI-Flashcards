# Bank 1.4: pass 4 round 3 (fact check of the 18 oversight rewordings)

Reviewer: a pass 4 agent that did not write or earlier review these questions. Date: 2026-11-24. File: `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. Related: [oversight](bank-1-4-oversight.md), [fixes G](bank-1-4-fixes-g.md), [round 6](bank-1-4-round6.md), [pass 4 round 2](bank-1-4-pass4-round2.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Scope and method
- Checked the 18 ids in `lack-all-p4.txt`: the oversight rewordings (fixes G) plus the three round 6 fixes (87d6f423.5, 27320b93.9, 1cd176a8.8), which were confirmed to be in the bank.
- Each question was hashed (whole JSON object, sorted keys, SHA-256) at the start and again at the end.
- For each: the key, every option's why line, the explain, the edge and the runner, against a primary source read this session, the card in `public/careers/security-plus-sy0-701.json` and `public/careers/security-plus-sy0-701/knowledge/d1.md` section 1.4. CONTESTED (a reputable source places it differently from the key) = FAIL; an absolute a source contradicts = FAIL.
- No question and no stamp was edited.

## Hash check
- All 18 unchanged between start and end.

## Sources read this session
- NIST SP 800-38A (text extract): 5.3 ("The IV need not be secret; however, for the CBC and CFB modes, the IV ... must be unpredictable, and, for the OFB mode, unique IVs must be used"); 6.5 ("across all of the messages that are encrypted under the given key, all of the counters must be distinct"); appendix B (message nonce in each counter block, uniqueness of nonces); appendix C (two methods for unpredictable IVs: the forward cipher under the same key applied to a unique nonce, "the nonce may be a counter"; or a random block; the IV "may be transmitted with the ciphertext").
- NIST SP 800-57 Pt 1 Rev 5 table 2 (112: RSA 2048 / ECC 224; 128: AES-128, RSA 3072, ECC 256; 256: AES-256, RSA 15360, ECC 512+) and note 68 (3TDEA disallowed for applying protection after 2023).
- CSRC: SP 800-67 Rev 2 (Triple DES) "Withdrawn on January 01, 2024"; FIPS 46-3 (DES) "Withdrawn on May 19, 2005".
- NIST SP 800-63B (rev 4 web text) 3.1.1.2: salt at least 32 bits, "chosen to minimize salt value collisions among stored hashes"; "Both the salt value and the resulting hash SHALL be stored"; the cost factor's purpose is "to make each password guess more expensive"; the separate secret key is optional extra keyed hashing.
- RFC 8446: 1.2 "Static RSA and Diffie-Hellman cipher suites have been removed"; 2 three modes ((EC)DHE, PSK-only, PSK with (EC)DHE); 2.2 a PSK-authenticated server "does not send a Certificate or a CertificateVerify message"; 4.1.1 "either a PSK or a certificate is always used, but not both". (The RFC editor page notes RFC 8446 is now obsoleted by RFC 9846; nothing below depends on a difference.)
- RFC 8247: 2.1 ENCR_3DES MAY; 2.3 AUTH_HMAC_MD5_96 MUST NOT, AUTH_HMAC_SHA2_256_128 MUST; 2.4 group 14 MUST, 19 SHOULD, 2 and 5 SHOULD NOT, 1 MUST NOT.
- RFC 6151: 2 "MD5 is no longer acceptable where collision resistance is required such as digital signatures"; 2.3 HMAC-MD5 attacks "do not seem to indicate a practical vulnerability when used as a message authentication code", but new designs should not include it.
- PCI SSC Tokenization Guidelines (2011, text extract): 2 and table 1 (token formats, one keeping "first 6, last 4 of PAN"); 2.1.1 (reversible encryption, one-way hash, or index/random "not mathematically derived from the PAN"); 2.1.2 (token and PAN "typically stored in the card-data vault"); 2.1.3 (vault "often presents the most attractive target"); 4.1 (high-value tokens "may therefore have the same value to an attacker").
- Microsoft AD CS, Managing Key Archival and Recovery: enterprise CAs "can archive a user's keys"; "Key archival and recovery are not enabled by default".
- CA/Browser Forum Baseline Requirements (BR.md on GitHub): 3.2.2.4 validates "the Applicant's ownership or control of the domain"; validation must have been initiated within the 4.2.1 period before issuance; the 1.2.2 table gives domain validation reuse of 200 days from 2026-03-15, 100 days from 2027-03-15, 10 days from 2029-03-15.
- Microsoft Learn, TPM fundamentals, Anti-hammering: limited authorization failures then lockout; Windows TPM 2.0 locks after 32 failures and forgets one every 10 minutes.
- The cards for every item named, and d1.md 1.4 sections: Initialization vector, TPM, HSM, Tokenization, Data masking.

## Totals
- 15 PASS, 3 FAIL (2c8a9b3f.3, 27320b93.2, 126fb5a6.3).

## Per question

| id | verdict | sources | finding | exact fix |
|---|---|---|---|---|
| i1-4-0208d295.4 | PASS | card i1-4-0208d295; SP 800-57 Pt1 (public key uses) | Key and all whys true; no "only" left. | none |
| i1-4-6b4f11cb.5 | PASS | cards 6b4f11cb, 75d0df84 | Stem says the volumes hold everything on the drive, so "in effect" FDE holds; option item ids match. | none |
| i1-4-f0f88c9f.1 | PASS | SP 800-57 Pt1 table 2; card f0f88c9f | Option D why matches table 2 (RSA 3072 vs AES-128; ECC 256, twice). | none |
| i1-4-f0f88c9f.7 | PASS | RFC 8446 1.2, 2, 4.1.1 | Key true in every TLS version; the TLS 1.3 statement in why and explain matches the RFC. | none |
| i1-4-75941be9.7 | PASS | RFC 8446 1.2, 2.2, 4.1.1 | Certificate authentication excludes the PSK modes, so the handshake is (EC)DHE; static RSA and DH removed. | none |
| i1-4-1cd176a8.6 | PASS | FIPS 46-3 and SP 800-67r2 withdrawal (CSRC); RFC 6151 2 | DES and 3DES withdrawn, MD5 set aside for collision-resistance uses: both as stated. | none |
| i1-4-1cd176a8.8 | PASS | RFC 8247 2.1, 2.3, 2.4; SP 800-57 note 68; RFC 6151 2.3 | Group 14 is MUST, so 3DES and MD5 are the only weak settings. "3DES, which NIST no longer allows for new encryption" is attributed to NIST (RFC 8247 still lists 3DES as MAY, so the attribution matters and is right). MD5 integrity is MUST NOT. | none |
| i1-4-17771215.6 | PASS | card 17771215 | "a plain hash uses no key" correct; key and explain true. | none |
| i1-4-2c8a9b3f.3 | FAIL | Microsoft TPM fundamentals (anti-hammering); d1.md HSM ("comes as a network appliance or a plug-in card") | Key, stem and explain true. Option A why "An HSM is a separate appliance, not a chip on a laptop" is an absolute the course's own chapter contradicts: an HSM can also be a plug-in card. | Option A why: "An HSM is a separate device, an appliance or plug-in card serving many systems, not a chip built into one laptop." |
| i1-4-27320b93.2 | FAIL | PCI tokenization guidelines 2, table 1, 2.1.1, 2.1.2, 4.1; d1.md Tokenization | Explain hedges payment-capable tokens correctly. But the stem says only "vault tokens", and PCI table 1 shows tokens that keep the first 6 and last 4 card digits, while 2.1.2 says tokens of any generation method are typically stored in the vault. With such a token the attackers did get real last digits, so option D is not settled from the stem and the key's "no mathematical link" is not guaranteed. This is the same gap round 6 failed in 27320b93.9, fixed there by the stem. | Stem: "A developer at a car wash chain learns that attackers copied the membership database. It held only vault tokens for members' cards, each a random value that keeps no digits of the card, and the card vault is run by the payment provider." Detail: "each a random value that keeps no digits of the card". |
| i1-4-27320b93.9 | PASS | PCI tokenization guidelines table 1, 2.1.1, 2.1.3, 4.1; d1.md Tokenization | Round 6 stem fix in place ("random value that keeps no part of the original"); option B settled. "Most valuable target" matches 2.1.3 for a design whose tokens hold no part of the value; explain hedges payment tokens. | none |
| i1-4-4b849629.8 | PASS | card 4b849629 | Mark [3] is the "Harbor Root CA ... i:CN=Harbor Root CA" line; whys name entries, not numbers. | none |
| i1-4-4b849629.9 | PASS | Microsoft AD CS key archival; card 4b849629 | "does not need" fits optional archival (not enabled by default). Option D why describes the normal model; the option is not a CA duty either way. | none |
| i1-4-126fb5a6.3 | FAIL | CA/Browser Forum BR 3.2.2.4, 1.2.2 table (4.2.1 reuse periods) | Key text "That the applicant controlled the domain name" is right. But the key why ("controlled the name when it was issued") and the explain ("controlled the domain name when the certificate was issued") state the time of issuance; the BR lets a CA reuse a domain validation done up to 200 days before issuance (100 from 2027, 10 from 2029). The CA confirms control when it checked, not at issuance. Round 6 noted this as optional; under the absolute rule it fails. | Key why: "A public CA confirms that whoever requested the certificate controlled the name when the CA checked it; it does not judge the business." Explain: "A public CA does not make a site safe; it confirms that the applicant controlled the domain name when the CA checked it, so outsiders can trust the public key belongs to that site." |
| i1-4-a0b65131.9 | PASS | card a0b65131; Microsoft AD CS key archival | Authenticate and verify the CSR signature (proof of possession) are CA steps; option D "does not need" correct. | none |
| i1-4-87d6f423.5 | PASS | SP 800-38A 5.3, appendix C | Round 6 fix in place: CBC rule stated as unpredictability only; "a unique value, such as a counter, encrypted under the key" matches appendix C method 1; runner (partly) why correct. | none |
| i1-4-87d6f423.6 | PASS | SP 800-38A 5.3, appendix C; SP 800-63B 3.1.1.2 | IV "need not be secret" and may travel with the ciphertext; salt stored with the hash; cost factor makes each guess costlier, salt does not. The "defeats precomputed tables" clause follows from per-hash unique salts (800-63B: minimize collisions among stored hashes); not contradicted. | none |
| i1-4-87d6f423.7 | PASS | SP 800-38A 6.5, appendix B | Key why matches 6.5 (all counters distinct across messages under the key). | none |

## Other checks
- No dashes in any fix above. Option item ids not touched by the fixes.
- Not done: no blind re-solve; the three fixes are not applied or rechecked.

## Re-check

Reviewer: a pass 4 agent that did not write or earlier review these three questions. Date: 2026-11-24. Scope: the three FAILs above, after their fixes. No question or stamp edited.

Hashes (sorted keys, SHA-256, first 16 hex) at the start and end of this re-check, unchanged: 2c8a9b3f.3 `e93533d569940f78`, 27320b93.2 `2ec6da109a86845c`, 126fb5a6.3 `bb4076ebdc618678`.

Sources read this session:
- Microsoft Learn, TPM fundamentals, Anti-hammering: "TPMs have anti-hammering protection that is designed to prevent brute force attacks, or more complex dictionary attacks"; "allow only a limited number of authorization failures before it prevents more attempts"; Windows TPM 2.0 locks after 32 failures, forgets one every 10 minutes; "Both BitLocker and Windows Hello use the TPM to prevent PIN brute-force attacks"; the TPM "is installed on the motherboard of a computer".
- PCI SSC Tokenization Guidelines (2011, text extracted from the PDF this session): table 1 (one format keeps "first 6, last 4 of PAN"); 2.1.1 (random number "not mathematically derived from the PAN"; "recovery of the original PAN must not be computationally feasible knowing only the token"; a reversible-encryption token "is an encrypted PAN"); 2.1.2 (token and PAN "typically stored in the card-data vault"); 2.1.3 (vault "often presents the most attractive target"); 4.1 (high-value tokens "may therefore have the same value to an attacker").
- CA/Browser Forum Baseline Requirements (BR.md): 3.2.2.4 "validating the Applicant's ownership or control of the domain"; 4.2.1 "any data, document, or completed validation used MUST be obtained within the maximum number of days prior to issuing the Certificate" (200 days from 2026-03-15, 100 from 2027-03-15, 10 from 2029-03-15); subscriber profiles: DV allows no organization name, OV carries a verified organization name (3.2.2.1).
- d1.md 1.4: TPM, HSM ("comes as a network appliance or a plug-in card ... serves many applications"), TPM vs HSM table, Tokenization, Data masking, Self-signed vs third-party ("A public CA does not make a site safe; it confirms who controls the name"). Cards i1-4-2c8a9b3f, ca308a3c, 6f2d42bd, 959d0133, 27320b93, 95a8f79d, 126fb5a6.

| id | verdict | finding | exact fix |
|---|---|---|---|
| i1-4-2c8a9b3f.3 | PASS | Option A why now "a separate device, an appliance or plug-in card serving many systems, not a chip built into one laptop": matches d1.md HSM and the HSM card. Key why ("resists dictionary attacks by locking out further guesses") matches Microsoft anti-hammering; the stem's guesses at the startup code fit TPM plus PIN, which Microsoft says the TPM protects from brute force. Escrow and partition whys true. Explain matches the TPM card. Runner and edge null. | none |
| i1-4-27320b93.2 | PASS | Stem now fixes the token as "a random value that keeps no digits of the card", which is PCI 2.1.1's random method (not mathematically derived), so the key is settled and the table 1 truncated format is excluded; option D is now wrong from the stem. B (not ciphertext) and C (not a hash) true for a random token. Key why "turns back only through a lookup in the vault" matches 2.1.1 (not recoverable from the token alone) and 2.1.2. "which the attackers did not reach" is read from the stem (they copied the membership database; the vault is the provider's); acceptable. Explain matches 2.1.3 and hedges payment-capable tokens per 4.1. | none |
| i1-4-126fb5a6.3 | PASS | Key why and explain now say control "when the CA checked it", consistent with 4.2.1 reuse of an earlier validation. Key text true for every public CA certificate (3.2.2.4 applies to DV, OV and EV). "does not judge the business" holds: OV and EV verify the organization's identity, not its honesty or practices. Option B, C, D whys true; none claims "only". Explain matches d1.md. | none |

Totals: 3 PASS, 0 FAIL. Not done: no blind re-solve of these three.
