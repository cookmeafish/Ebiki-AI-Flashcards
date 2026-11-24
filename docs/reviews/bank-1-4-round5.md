# Question bank 1.4, round 5 review (35 questions changed in fixes E and F)

Date: 2026-11-24. Reviewer did not write these questions or review them before. Scope: the 35 ids in the round 5
list, current text of `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`, passes 1 (accuracy, contested) and 3
(clarity, format, repeats). Judged against the corrected cards (`i1-4-6739a71b`, `i1-4-27320b93`, plus
`i1-4-82dc7dfc`, `i1-4-415b3a42`, `i1-4-c5a77381`, `i1-4-a5317701`, `i1-4-84899d00`) in
`public/careers/security-plus-sy0-701.json`, chapter `public/careers/security-plus-sy0-701/knowledge/d1.md` section
1.4, and primary sources read this session. No bank or stamp edits. Related: [fixes E](bank-1-4-fixes-e.md),
[fixes F](bank-1-4-fixes-f.md), [round 4](bank-1-4-round4.md).

Sources read this session:
- RFC 5280 section 3.3: "An entry MUST NOT be removed from the CRL until it appears on one regularly scheduled CRL
  issued beyond the revoked certificate's validity period."
- Apple Platform Security, Touch ID and Face ID security: the raster scan is kept in encrypted memory in the Secure
  Enclave "and then it's discarded"; the map of nodes "is stored in an encrypted format that can be read only by the
  Secure Enclave".

## Totals
- 35 reviewed: 33 PASS both passes, 2 FAIL (1 on pass 1, 1 on pass 3).

## Rows
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| 6f2d42bd.6 | PASS | PASS | | |
| 415b3a42.1 | PASS | PASS | | |
| 415b3a42.3 | PASS | PASS | | |
| 415b3a42.7 | PASS | PASS | | |
| c5a77381.1 | PASS | FAIL | Second defensible answer. The ask says "file encryption" in general, and the card's own definition says "protection follows those specific files". For file encryption in general (an encrypted archive, a PGP file) option C "It stays on a file copied to any drive" is true; it is false only for EFS, which the why names. | Ask: "Which statement about Windows EFS file encryption is accurate?" Key why: "EFS encrypts per user, so other people signed in to the same PC cannot open the file." Explain: "EFS protects chosen files per user, even on a running, shared system, but not file names, and not copies moved where it does not apply, such as a FAT32 drive." Options and other whys unchanged. |
| bc32a6d5.2 | PASS | PASS | | |
| bc32a6d5.7 | PASS | PASS | | |
| 9c84aaa9.1 | PASS | PASS | | |
| bcc5302a.7 | PASS | PASS | | |
| 75cb4b03.6 | PASS | PASS | Option D why checked against Apple Platform Security (encrypted template, scan discarded). | |
| a5317701.7 | PASS | PASS | Option A is now a plan two property only; no length tell left. | |
| 27320b93.0 | PASS | PASS | | |
| 27320b93.1 | PASS | PASS | | |
| 27320b93.3 | PASS | PASS | | |
| 27320b93.4 | PASS | PASS | | |
| 27320b93.5 | PASS | PASS | BEST shape holds: runner Record encryption is partly true, edge settles it with the first bullet. | |
| 27320b93.6 | PASS | PASS | | |
| 27320b93.7 | PASS | PASS | | |
| 27320b93.8 | PASS | PASS | | |
| 27320b93.9 | PASS | PASS | See note 2. | |
| 6739a71b.0 | PASS | PASS | | |
| 6739a71b.1 | PASS | PASS | See note 1. | |
| 6739a71b.2 | PASS | PASS | | |
| 6739a71b.3 | PASS | PASS | | |
| 6739a71b.4 | PASS | PASS | See note 1. | |
| 6739a71b.5 | PASS | PASS | The blockchain vs ledger runner is gone; the ask now has one answer. | |
| 6739a71b.6 | PASS | PASS | | |
| 6739a71b.7 | PASS | PASS | | |
| 6739a71b.8 | PASS | PASS | | |
| 6739a71b.9 | PASS | PASS | See note 3. | |
| 82dc7dfc.0 | PASS | PASS | | |
| 82dc7dfc.1 | PASS | PASS | | |
| 82dc7dfc.2 | FAIL | PASS | The key text "Expired certificates need no CRL entry" is an absolute RFC 5280 section 3.3 contradicts: an entry must stay until one regularly scheduled CRL is issued after the certificate's validity period. The why and explain were corrected in fixes F; the key text was not. The decision (expiry explains the drop) is right. | Key text: "Its entry may be dropped after expiry". Key why: "A CRL is for revoked certificates still within their validity. Its entry stays until one scheduled CRL after it expires, then may be dropped, because clients reject it on its dates alone." Explain unchanged. |
| 82dc7dfc.6 | PASS | PASS | Delta CRLs would also shrink downloads but are not an option, so one answer. | |
| 84899d00.5 | PASS | PASS | | |

## Notes (not fails)
1. Privacy coins (for example Monero) run public, permissionless ledgers that hide amounts and use one-time addresses.
   The whys in 6739a71b.1, .4, .5, .8 and .9 say amounts and addresses are visible to all. Each stem names an "open
   public ledger" in the transparent sense the card and chapter define, so no answer changes; not checked against a
   primary source this session.
2. 27320b93.9 option B "It shows the last four real digits": some format-preserving tokens keep the last four digits
   of the card number. Not a defensible key for "this design" (nothing in the stem says so), so not a fail; not
   checked against the PCI tokenization guidelines this session.
3. 6739a71b.9 key "Many participant nodes hold a copy" restates a key of ad6185df.9 ("Copies held by many
   participants", a blockchain card) and the decision of 6739a71b.3. Different cards, different second key, so judged
   overlap rather than a true repeat; a later pass may swap it for an untested ledger fact.

## Not verified
- Not re-solved and not stamped.
- Notes 1 and 2 rest on general knowledge, not on a source read this session.

## Round 5 re-check

Date: 2026-11-24. Scope: the two round 5 fails after their fixes, i1-4-c5a77381.1 and i1-4-82dc7dfc.2, current text
of `dev/careers/sources/security-plus-sy0-701/bank/1-4.json` (c5a77381.1 rev 3, 82dc7dfc.2 rev 4), passes 1 and 3.
The reviewer did not write either question. No bank or stamp edits.

Sources read this session:
- RFC 5280 section 3.3: "An entry MUST NOT be removed from the CRL until it appears on one regularly scheduled CRL
  issued beyond the revoked certificate's validity period." Section 5.3.1: removeFromCRL "indicates that a certificate
  is to be removed from a CRL because either the certificate expired or was removed from hold."
- Microsoft, "Using Encrypting File System" (Windows XP, learn.microsoft.com bb457116), which includes the "How EFS
  Works" material: "Only authorized users and designated data recovery agents can decrypt encrypted files"; "Even the
  administrator account cannot open the file if that account is not designated as a data recovery agent"; "the
  folder's list of files remains in plaintext"; copied or moved to a volume that is not NTFS 5 or later, "encrypted
  files are stored as plaintext".
- Linux kernel fscrypt documentation: "fscrypt protects the confidentiality of file contents and filenames" (a
  file-level encryption system that does encrypt file names).

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| c5a77381.1 | FAIL | PASS | The round 5 p3 fix landed: the ask names EFS, so option C is false and the key is the one answer. Two whys state absolutes a source contradicts. (1) Option B why "File-level encryption cannot protect file names and other metadata": fscrypt is file-level and encrypts file names (kernel fscrypt docs). (2) Key why "other people signed in to the same PC cannot open the file": Microsoft says designated data recovery agents can decrypt any file in scope. The option texts and the decision are right. | Option B why: "EFS encrypts file contents only; the folder's list of file names stays in plaintext." Key why: "EFS encrypts per user, so other accounts on the same PC cannot open the file unless they are a designated recovery agent." Ask, options, other whys and explain unchanged. |
| 82dc7dfc.2 | PASS | PASS | The round 5 p1 fix landed: key text "Its entry may be dropped after expiry" and its why match RFC 5280 section 3.3 (entry stays until one scheduled CRL past the validity period, then may go). Option A (hold released) is possible in general per section 5.3.1, but the stem's expiry date settles it and the why says nothing points to a cancelled revocation, so one defensible answer. Broadcaster also appears in the tokenization scene of 1-4 and in 1-1, with different decisions, so not a repeat. | |

Totals: 2 re-checked, 1 PASS both (82dc7dfc.2), 1 FAIL on pass 1 (c5a77381.1, two why lines).
Not verified: neither question re-solved or stamped; the Microsoft EFS page is the Windows XP edition (current
Windows docs on these points were not found in this session, though the behavior is unchanged in what they say).
