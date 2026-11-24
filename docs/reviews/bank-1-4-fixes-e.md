# Question bank 1.4, fixes for pass 4

Date: 2026-11-24. Applies the 11 FAIL rows of [pass 4](bank-1-4-pass4.md) to
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json` with the reviewer's exact text. Each changed question's
`rev` went up by one. A whole-file diff against the copy taken before the edit shows only these 11 ids. Related:
[fixes D](bank-1-4-fixes-d.md).

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The four
C10 warnings on these ids (bcc5302a.7, 75cb4b03.6, 6739a71b.3, 6739a71b.9) name stem words found only in WRONG
options; none is a key tell. No dashes.

## Per id
| id | change |
|---|---|
| 6f2d42bd.6 | Option C why: escrow logs deposits and recovery requests, not each use of a key. |
| 415b3a42.1 | Option A why: levels are chosen for stored data; a file or field may stay encrypted while moving. |
| c5a77381.1 | Explain: not copies moved where EFS does not apply, such as a FAT32 drive. |
| 75cb4b03.6 | Option D why: the enclave keeps an encrypted template and discards each scan. |
| 27320b93.5 | Key why and edge name a random vault token. |
| bcc5302a.7 | Key why and explain: the KMS keeps old key versions available (no "only as long as needed"). |
| 82dc7dfc.1 | Option B why: lists revoked certificates, not every certificate issued (no "not yet expired"). |
| 6739a71b.0 | Key why: copied to many participants, every full node among them. |
| 6739a71b.1 | Option A why and explain: many participants, every full node. |
| 6739a71b.3 | Key "Full nodes each keep a copy"; why and explain. |
| 6739a71b.9 | Key "Many participant nodes hold a copy"; why and explain. |

## Other questions that repeat the same absolutes (listed, not changed)
Found by a pattern scan of every text field in 1-4.json, then read one by one.

**Every node or participant holds a copy of the ledger**
- 6739a71b.3 stem ("appear in every participant's copy"), option A why ("appeared in every participant's copy") and
  option B why ("in every copy"). The pass 4 fix changed only the key, the key why and the explain.
- 6739a71b.5 option C why: "every participant has a copy anyone can read".
- 6739a71b.7 key why "Every node holds the whole ledger ..." and explain "every participant holds and checks the same
  record". (Option B "It spreads to every copy at once" is a wrong option and is fine.)

**A revoked certificate leaves the CRL once it expires / a CRL lists only unexpired certificates**
- 82dc7dfc.0 option C why: "A CRL lists revoked, unexpired certificates by serial number".
- 82dc7dfc.2: key why "A CRL lists revoked certificates that have not yet expired" and its explain. The whole
  question rests on this rule; RFC 5280 3.3 keeps an entry until one scheduled CRL after the validity period, so the
  stem (expired last month, gone from the newest CRL) still fits, but the key why and explain overstate it.
- 82dc7dfc.6 explain: "A CRL lists every revoked, unexpired certificate".

**Encryption levels never protect data moving over a network** (the counterexamples pass 4 cites: EFS files sent in
ciphertext over a Web folder; Always Encrypted encrypting fields before they are sent)
- 415b3a42.3 key why: "Encryption levels cover stored data; traffic on the network needs its own encryption in
  transit" (the key text names the two disk levels, which is true; the why generalizes).
- 415b3a42.7 option A why: "Folder encryption protects stored notes, not notes in transit."
- bc32a6d5.2 option D why: record encryption "protects stored fields, not the form data while it travels".
- bc32a6d5.7 option D why: record encryption "protects stored fields, not requests in transit".
- Not listed: statements about full-disk, volume and transparent database encryption (79e80afb.1, .3, .9), which the
  sources do not contradict.

**Old KMS key versions kept only as long as needed**: no other question.

**A token "cannot be decrypted" without saying vault token**: no other question. 27320b93.1 and 27320b93.9 say
"vault token"; a5317701.6 and .7 describe random vault substitutes; 27320b93.5's explain ("nothing to steal or
decrypt") follows a stem that describes a vault.

## Not verified
- Not stamped and not re-solved.
- The scan is a pattern search plus reading; a differently worded absolute could still be missed.
