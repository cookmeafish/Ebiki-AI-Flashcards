# Bank 1.4, round 6: review of the 18 oversight rewordings (passes 1 and 3)

Date: 2026-11-24. Scope: the 18 ids reworded in [fixes G](bank-1-4-fixes-g.md) to answer
[oversight](bank-1-4-oversight.md), in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. The reviewer did not
write or earlier review them. Nothing in the bank or the stamps was edited.

## Totals
- Pass 1 (accuracy): 15 PASS, 3 FAIL (87d6f423.5, 27320b93.9, 1cd176a8.8).
- Pass 3 (clarity, format): 17 PASS, 1 FAIL (27320b93.9).
- PASS both: 15.

## Primary sources read this session
- NIST SP 800-38A (PDF text): section 5.3 ("for the CBC and CFB modes, the IV ... must be unpredictable, and, for the
  OFB mode, unique IVs must be used"), section 6.5 ("across all of the messages that are encrypted under the given key,
  all of the counters must be distinct"), appendix C (two methods for unpredictable IVs: the forward cipher under the
  same key applied to a unique nonce, "the nonce may be a counter"; or a random block from an approved generator).
- NIST SP 800-57 Pt1 r5, table 2: 112 bits = RSA 2048 / ECC 224; 128 = RSA 3072 / ECC 256; 256 = RSA 15360 / ECC 512.
  3TDEA deprecated through 2023, then disallowed for applying protection.
- NIST SP 800-63B (rev 4 web text): passwords salted and hashed; salt chosen to avoid equal hashes across accounts;
  the cost factor makes each guess more expensive. OWASP Password Storage cheat sheet: a salt defeats precomputed and
  rainbow tables and makes an attacker crack hashes one at a time.
- RFC 8446: three key exchange modes ((EC)DHE, PSK-only, PSK with (EC)DHE); section 2.2 a PSK handshake sends no
  Certificate; 4.1.1 "either a PSK or a certificate is always used, but not both". So a certificate-authenticated
  handshake is the (EC)DHE mode. The writer's claim holds.
- RFC 8247 section 2.4: group 14 MUST, 19 SHOULD, 5 and 2 SHOULD NOT, 1 MUST NOT. Section 2.3: AUTH_HMAC_MD5_96
  MUST NOT. Section 2.1: ENCR_3DES MAY. Group 14 is the right replacement for group 2.
- RFC 6151 section 2.3: attacks on HMAC-MD5 "do not seem to indicate a practical vulnerability when used as a message
  authentication code"; new designs should not use it.
- PCI SSC Tokenization Guidelines (2011): table 1 shows a token that keeps the first 6 and last 4 PAN digits; 2.1.1
  lists random or index tokens "not mathematically derived from the PAN" next to reversible encryption tokens; 4.1
  high-value tokens "may therefore have the same value to an attacker as the data they are intended to replace".
- Microsoft AD CS, Managing Key Archival and Recovery: enterprise CAs "can archive a user's keys", not enabled by
  default. "Does not need" is correct.
- CA/Browser Forum Baseline Requirements: DV and OV policy ids (2.23.140.1.2.1 / .2); 3.2.2.4 domain validation may be
  reused for a set period before issuance.

## Writer's three doubts
- RFC 8247 group 14 vs group 2: confirmed (14 MUST, 2 SHOULD NOT).
- "a unique value encrypted under the key" for CBC IVs: confirmed by SP 800-38A appendix C (first method). But the
  same text shows NIST's CBC rule is unpredictability only; "unpredictable as well as unique" overstates it (FAIL below).
- Certificate-authenticated TLS 1.3 runs (EC)DHE: confirmed by RFC 8446 2.2 and 4.1.1.

## Per question

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| 0208d295.4 | PASS | PASS | "only" gone; encrypt or verify, cannot decrypt or sign. | none |
| 6b4f11cb.5 | PASS | PASS | Neutral "every volume ... hold everything on the drive"; no volume or partition option to contest; item ids right. | none |
| f0f88c9f.1 | PASS | PASS | Option D why matches SP 800-57 table 2 (RSA far longer, ECC about 2x). | none |
| f0f88c9f.7 | PASS | PASS | TLS 1.3 role stated correctly; key true in any version. | none |
| 75941be9.7 | PASS | PASS | Matches RFC 8446 (certificate mode is (EC)DHE; PSK modes separate). | none |
| 1cd176a8.6 | PASS | PASS | DES/3DES withdrawn and MD5 collision use now separate. | none |
| 1cd176a8.8 | FAIL | PASS | Key why calls the proposal's MD5 "broken"; this is an IPsec integrity setting (HMAC-MD5), which RFC 6151 2.3 says has no practical vulnerability as a MAC. The reason to replace it is that IPsec standards forbid it (RFC 8247 2.3, MUST NOT). Key unchanged. | Key why: "The first proposal uses 3DES, which NIST no longer allows for new encryption, and MD5, which current IPsec standards forbid; current choices are AES and SHA-256." |
| 17771215.6 | PASS | PASS | "a plain hash uses no key" correct. | none |
| 2c8a9b3f.3 | PASS | PASS | "after repeated failures" avoids the count. | none |
| 27320b93.2 | PASS | PASS | Explain now hedges payment-capable tokens (PCI 4.1). | none |
| 27320b93.9 | FAIL | FAIL | Option B "It shows the last four real digits" is marked false with the why "A token replaces the whole value", but PCI table 1 shows tokens that keep the first 6 and last 4 digits. The stem does not say the design keeps none, so B is not settled from the stem. | Stem: "A privacy lead at a property management firm documents its vault-based tokenization design, in which every token is a random value that keeps no part of the original, for a training deck." Option B why: "This design keeps no real digits; showing part of a real value is masking." |
| 4b849629.8 | PASS | PASS | Lines named by entry, not number. | none |
| 4b849629.9 | PASS | PASS | "does not need" matches AD CS optional archival. | none |
| 126fb5a6.3 | PASS | PASS | Key "the applicant controlled the domain name" true for DV, OV and EV. Optional only: domain validation can be reused for a set period before issuance (BR 3.2.2.4), so "when it was issued" could read "when the CA checked it, before issuing"; not a fail at this level. | none required |
| a0b65131.9 | PASS | PASS | Option D why fixed. | none |
| 87d6f423.5 | FAIL | PASS | Explain, key why and edge say NIST requires CBC IVs to be "unpredictable as well as unique". SP 800-38A 5.3 and appendix C require only unpredictability for CBC (uniqueness is the OFB rule). The ask names "NIST's rule for CBC", so the rule must be stated as NIST states it. The "unique value encrypted under the key" clause is correct (appendix C, method 1). | Explain: "For CBC and CFB modes NIST requires an IV an attacker cannot predict, for example a random value or a unique value, such as a counter, encrypted under the key." Key why: "NIST requires CBC IVs to be unpredictable; a random IV is one common way to meet that." Edge: "A counter never repeats, but NIST's rule for CBC is that an attacker cannot predict the IV, and a plain counter is predictable." Runner why may stay. |
| 87d6f423.6 | PASS | PASS | Option D why matches SP 800-63B (cost factor per guess) and OWASP (salt: one at a time, no precomputed tables). | none |
| 87d6f423.7 | PASS | PASS | Matches SP 800-38A 6.5 word for word in meaning. | none |

## Other checks
- Option item ids in 6b4f11cb.5 and 2c8a9b3f.3 match their cards. No dashes in any of the 18. A search of
  bank/1-1 to 1-4 for the changed scenes (every volume, CBC counter IV, vault token digits, TPM guess lockout) found no
  reuse.
- Not done: no blind re-solve; the 3 fixes above are not applied or rechecked.

Related: [oversight](bank-1-4-oversight.md), [fixes G](bank-1-4-fixes-g.md), [round 5](bank-1-4-round5.md).
