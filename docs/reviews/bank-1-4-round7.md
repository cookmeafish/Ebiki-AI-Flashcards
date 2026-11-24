# Bank 1.4, round 7: review of six fixed questions (passes 1 and 3)

Date: 2026-11-24. Scope: i1-4-1cd176a8.8, i1-4-2c8a9b3f.3, i1-4-27320b93.2, i1-4-27320b93.9, i1-4-126fb5a6.3,
i1-4-87d6f423.5 in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`, as they stand after the fixes from
[round 6](bank-1-4-round6.md) and [pass 4 round 3](bank-1-4-pass4-round3.md). The reviewer did not write or earlier
review them. Nothing in the bank or the stamps was edited.

## Totals
- Pass 1 (accuracy): 6 PASS, 0 FAIL.
- Pass 3 (clarity, format): 6 PASS, 0 FAIL.
- PASS both: all 6.

## Fixes confirmed in the bank
All four reviewer fixes are present word for word: 1cd176a8.8 key why (round 6), 27320b93.9 stem and option B why
(round 6), 87d6f423.5 explain, key why and edge (round 6), 2c8a9b3f.3 option A why, 27320b93.2 stem, 126fb5a6.3 key
why and explain (pass 4 round 3).

## Facts checked against
- Course cards i1-4-1cd176a8, i1-4-2c8a9b3f, i1-4-ca308a3c (HSM: "appliance or plug-in card"), i1-4-27320b93 ("a vault
  token cannot be decrypted, only looked up"; vault form taught first), i1-4-95a8f79d, i1-4-126fb5a6, i1-4-87d6f423
  ("CBC needs more than uniqueness: its IV must be unpredictable").
- d1.md 1.4 Tokenization: the vault model has no mathematical relationship; not encryption, not masking, not hashing.
- SP 800-38A 5.3 and appendix C, RFC 8247 2.1/2.3/2.4, RFC 6151 2.3, PCI tokenization guidelines table 1 and 2.1,
  CA/B Forum BR 3.2.2.4, Microsoft TPM anti-hammering, as quoted in the round 6 and pass 4 round 3 logs.

## Per question

| id | p1 | p3 | notes | fix |
|---|---|---|---|---|
| 1cd176a8.8 | PASS | PASS | 3DES disallowed by NIST for new encryption after 2023; HMAC-MD5 is MUST NOT for IPsec (RFC 8247 2.3); group 14 is MUST so line 1 has exactly two weak settings. Key no longer calls HMAC-MD5 "broken". Role (network engineer) holds. Nearest scene, 1cd176a8.3 (DES in a file tool), asks a different read (a config artifact with two weak settings), so no reuse. | none |
| 2c8a9b3f.3 | PASS | PASS | Lockout after repeated failures matches Microsoft anti-hammering and the TPM card. HSM why now matches the HSM card (appliance or plug-in card). "after repeated failures" names no count. Other "startup code" questions (75d0df84.6 sleep, 2c8a9b3f.8 moved drive) ask different decisions. | none |
| 27320b93.2 | PASS | PASS | Stem now settles that tokens are random and keep no digits, so options B (ciphertext), C (hash) and D (masked digits) are each ruled out by the stem, and the key "no mathematical link" holds (PCI 2.1.1 random tokens). Why lines say "A vault token" in the course's own taught model (card and d1.md). Explain hedges payment-capable tokens (PCI 4.1). | none |
| 27320b93.9 | PASS | PASS | Select TWO: "no mathematical link" and "vault is the most valuable target" (PCI 2.1.3) are the two; option B settled by the stem ("keeps no part of the original"). Distinct decision from 27320b93.2 (design statements vs breach outcome). | none |
| 126fb5a6.3 | PASS | PASS | Key "controlled the domain name" is true for DV, OV and EV (BR 3.2.2.4 applies to all). Key why and explain now say "when the CA checked it", matching the BR reuse period. Option B why says what a CA validates without an "only". Shares the domain control fact with 126fb5a6.6 but not the decision (.6 reads a DNS challenge step; .3 separates identity from site safety). | none |
| 87d6f423.5 | PASS | PASS | Explain, key why and edge state NIST's CBC rule as unpredictability (SP 800-38A 5.3), and the encrypted counter example matches appendix C method 1. Runner (counter) is partly true, edge names what it misses; BEST format has partly option, runner and edge. Option C why matches 5.3 ("need not be secret"). | none |

## Other checks
- No em or en dashes in 1-4.json. No length tell: each key is within the range of its distractors.
- Not done: no blind re-solve of these six in this round.

Related: [round 6](bank-1-4-round6.md), [pass 4 round 3](bank-1-4-pass4-round3.md).
