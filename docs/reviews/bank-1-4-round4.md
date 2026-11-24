# Question bank 1.4, round 4 review (passes 1 and 3)

Date: 2026-11-24. Reviewer did not write or earlier review these. Scope: the 15 questions changed in
[fixes D](bank-1-4-fixes-d.md) after [round 2](bank-1-4-round2.md) and [round 3](bank-1-4-round3.md); current text in
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. Scene and decision reuse checked against every question on
the same cards in bank/1-4.json and a word scan of bank/1-1.json to 1-3.json (firmware, sensor, HMAC, vault, ledger,
lockout, sleep, file share). Nothing in the bank or stamps was edited.

Sources read this session: the course cards i1-4-b7ab40d7, 2c8a9b3f, ca308a3c, 75d0df84, 959d0133, 9c84aaa9,
6739a71b, bc32a6d5; chapter `d1.md` (TPM dictionary attack protection, line 1846); RFC 6151 section 2.3 ("The attacks
on HMAC-MD5 do not seem to indicate a practical vulnerability when used as a message authentication code"; "for a new
protocol design, a ciphersuite with HMAC-MD5 should not be included").

## Totals
- p1: 15 PASS, 0 FAIL.
- p3: 14 PASS, 1 FAIL (a5317701.7, length tell).
- PASS on both: 14.

## Rows
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i1-4-08dbfa2e.3 | PASS | PASS | Note: the scene (private key copy on a share everyone can read) is close to i1-4-08dbfa2e.8 (artifact: key copied to a public share), but .8 asks the RISK and .3 the ACTION (revoke and replace); i1-4-bcc5302a.9 (leaked KMS key, retire and reissue) is a symmetric key with no certificate. Not a repeated decision. Key why "read data meant for the server" holds for data encrypted to its public key or an impersonated session. | none |
| i1-4-75d0df84.6 | PASS | PASS | Card key point "data is readable once the system is unlocked and running" backs the key; .3 (malware while working) is a different decision. | none |
| i1-4-959d0133.1 | PASS | PASS | Card key point "Narrower than full-disk". Definitions on the card: .0 and .1 only. | none |
| i1-4-959d0133.8 | PASS | PASS | Only line 2 is one section of one disk; line 3 spans disks so it cannot be a partition. Note: report layout resembles i1-4-6b4f11cb.8 (section, spanned drive), but that one asks which data is protected, this one which scope is partition. | none |
| i1-4-6b4f11cb.9 | PASS | PASS | Key B reuses the spanning cue of i1-4-6b4f11cb.2, accepted as round 3 did (one of two keys in a sort; spanning is the defining volume fact). Lengths now 46, 43 against 44, 36, 44: no tell. | none |
| i1-4-b7ab40d7.3 | PASS | PASS | Card: "also called column or field-level encryption; most granular level". Gloss no longer echoes "field". | none |
| i1-4-9c84aaa9.1 | PASS | PASS | Optional polish only: C why "hardware or firmware in a chip" can be read as placing an HSM in a chip (card: appliance or plug-in card). | Optional C why: "TPMs and secure enclaves are built into chips and an HSM is a hardware device; only a KMS is a service." |
| i1-4-2c8a9b3f.3 | PASS | PASS | Card and chapter: TPM "resists dictionary attacks with lockout". Stem no longer contradicts itself. | none |
| i1-4-a5317701.7 | PASS | FAIL | Length tell: the key is 54 characters against 33, 38 and 43, the longest by 11. Facts fine; A no longer reads as true of plan one (it is plan two's property, its why says so). | Key option t: "No key can turn its substitutes back" (36). Key why and explain unchanged. Keeps "substitutes" and avoids "numbers" (the C10 case fixes D worked around). |
| i1-4-a5317701.9 | PASS | PASS | Masking cue is now the area code, no longer a copy of i1-4-95a8f79d.7. Overlap with .2 accepted as before (.2 asks the category, .9 the two members). | none |
| i1-4-27320b93.2 | PASS | PASS | Note: the key states the card's core fact also used in .9 option A and .0; here it answers a breach outcome against hash, ciphertext and masking neighbors, so the decision is new. | none |
| i1-4-6739a71b.5 | PASS | PASS | Not BEST and no Blockchain option, so the solver's "two could fit" is gone. Card: transparent, verifiable. .4 asks whether payments are visible; .5 adds what is and is not shown (addresses, not names). | none |
| i1-4-84899d00.5 | PASS | PASS | Runner now partly true without the absolute round 3 failed; stem requirement rules it out, edge says why. Optional: C why still says "software can replace it", assuming storage the stem does not name. | Optional C why: "A self-signed certificate vouches only for itself, so it gives the opener no anchor that is fixed in hardware." |
| i1-4-78a01b95.4 | PASS | PASS | RFC 6151 section 2.3 read: key and A why match it. Decision differs from i1-2-b6050128 (round 2 clash removed). | none |
| i1-4-78a01b95.5 | PASS | PASS | Mirror of i1-4-4aba3000.5 (no shared secret, signatures win) with the opposite answer; different decision. Runner why names what it misses (speed, unneeded non-repudiation). | none |

## Not verified
- Microsoft's exact TPM lockout threshold (the stem's "a few tries" is not a stated number, so the key does not rest
  on it).
- Not re-solved blind; the optional whys are suggestions, not FAILs.
