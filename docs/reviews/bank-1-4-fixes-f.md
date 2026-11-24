# Question bank 1.4, last batch: round 4 wording and the absolutes listed in fixes E

Date: 2026-11-24. 13 questions changed in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`, each `rev` up by
one; a whole-file diff against the copy taken before the edit shows only these ids. Related:
[fixes E](bank-1-4-fixes-e.md) (where the absolutes were listed).

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The C10
warnings left on these ids (6739a71b.3, 6739a71b.5, 84899d00.5) name stem words found only in WRONG options; none is a
key tell. No dashes. A re-run of the absolutes scan finds no remaining "every node or participant holds a copy" or
"CRL lists only unexpired certificates" claim (the remaining hits are wrong options or say "transparent to all").

| id | change |
|---|---|
| a5317701.7 | Key text "No key can turn its substitutes back" (round 4 length tell); why and explain unchanged. |
| 6739a71b.3 | Stem: the payment appears "in the copies of the transaction record held across the network"; detail; A and B whys no longer say "every participant's copy". |
| 6739a71b.5 | Option C why: "every full node keeps a copy, and anyone can read it". |
| 6739a71b.7 | Key why and explain: every full node keeps and checks the ledger. |
| 82dc7dfc.0 | Key why: a CRL lists revoked certificates still within their validity. |
| 82dc7dfc.2 | Key why and explain: a CRL is for revoked certificates within their validity; an entry stays at least until one scheduled CRL after expiry, then can be dropped. The decision is unchanged. |
| 82dc7dfc.6 | Explain: lists revoked certificates still within their validity. |
| 415b3a42.3 | Key why: full-disk and partition encryption are chosen to protect stored data. |
| 415b3a42.7 | Option A why: folder encryption is chosen here to protect stored notes. |
| bc32a6d5.2 | Option D why: record encryption is chosen to protect stored fields. |
| bc32a6d5.7 | Option D why: record encryption is chosen to protect stored fields. |
| 9c84aaa9.1 | Option C why: TPMs and enclaves are built into chips, an HSM is a hardware device, only a KMS is a service. |
| 84899d00.5 | Option C why: a self-signed certificate gives the opener no anchor fixed in hardware. |

## Round 5 additions
Two FAIL fixes from [round 5](bank-1-4-round5.md), the reviewer's exact text; preview "no problems", no C10 warning on
either id, no dashes.

| id | rev | change |
|---|---|---|
| c5a77381.1 | 3 | Ask "Which statement about Windows EFS file encryption is accurate?"; key why and explain name EFS. |
| 82dc7dfc.2 | 4 | Key text "Its entry may be dropped after expiry"; key why: the entry stays until one scheduled CRL after expiry, then may be dropped. |

## Not verified
- Not stamped and not re-solved; all 15 changed questions in this log go back through the review passes.
