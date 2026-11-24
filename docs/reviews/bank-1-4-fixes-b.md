# Question bank 1.4, fixes for review B

Date: 2026-11-24. Applies every FAIL row of [review B](bank-1-4-review-b.md) to
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`, plus the three overlaps flagged in
[fixes A](bank-1-4-fixes-a.md). 40 questions changed (each `rev` 2; id, item, obj, slot, cardSig, kind and level
kept) and 5 dropped. A whole-file diff against the copy taken before the edit shows exactly these ids. bank-stamp.mjs
was not run.

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The
C10 warnings left on these ids each name a stem word found only in a WRONG option; none is a key tell. No dashes.

## Decisions on the cross-half pairs
- 78a01b95.4: review B's alternative (ebd23241.3 was already rewritten): stem now the dispute analyst, detail
  "denies sending a particular instruction"; options unchanged.
- 4aba3000.4: dropped. The rewritten 0208d295.3 still asks which key verifies the treasurer's signature.
- 4aba3000.3 and 82dc7dfc.2: B's rewrites applied.

## Dropped (card reasons in `bank/short.json`)
95a8f79d.2, 4aba3000.4, 0222463a.2, 126fb5a6.5, 0efce9eb.5. Each card now has 9 questions.

## Where the reviewer's text was changed, and why
- 27320b93.2: key "Substitutes with no link to the card numbers" (C10: "vault" and "provider" sat only in the key).
- 4aba3000.3, ad6185df.2, ad6185df.8, e020c49f.8, 82dc7dfc.2: asks start with "What" (C5 refuses "Why").
- ad6185df.8: wrong option B is "The validator's own signature key expired" (C10: "signature" sat only in the key).
- 82dc7dfc.2: role "certificate administrator", not "PKI administrator" (C14 at level 1).
- f292beae.6: key "A nonce the answer must echo" (C10 on "response").
- f292beae.7: key "Fall back to the CA's CRL" (C10 on "check").
- 126fb5a6.6: wrong option A is "That the domain's site is free of malware" (C10 on "domain").
- 78a01b95.2: explain reworded (near match with a forbidden phrase).
- 6739a71b.5: stem asks whether a freelancer's legal name appears beside each payment. B's stem ("what outsiders
  will be able to see") was the same scene and question as 6739a71b.4 (a cafe owner asks whether competitors see
  payments).
- e020c49f.7: key why says "browsers" to match the new stem; f292beae.3 option A why says "terminals".
- Two option `item` fields set to the card the option names, where B left them null (e020c49f.8 self-signed,
  f292beae.7 CSR).

## Per id
| id | change |
|---|---|
| 7f91bf9e.7 | Hidden file pieces in web request headers (network cover). |
| 27320b93.2 | Breach outcome: stolen tokens are useless without the vault. |
| 95a8f79d.7 | Demo screen shows only first characters (masking). |
| 4aba3000.2 | Sign then encrypt for the auditor. |
| 4aba3000.3 | Replayed signed instruction still verifies. |
| 4aba3000.7 | Signature verifies but certificate revoked for key compromise. |
| ad6185df.2 | Waiting for more blocks before shipping. |
| ad6185df.5 | Role added (privacy officer). |
| ad6185df.8 | Artifact: block rejected for a bad transaction signature. |
| 6739a71b.5 | Plain question: ledger shows amounts and addresses, not names. |
| 6739a71b.6 | Role added (risk officer). |
| 6739a71b.7 | False entry rejected by other nodes. |
| e020c49f.5 | Lifetime cut "down to 47 days by 2029" (no stale "200 days now"). |
| e020c49f.6 | No keys entered by hand; detail, runner why, edge. |
| e020c49f.7 | Role added (help desk technician). |
| e020c49f.8 | Artifact: certificate not yet valid. |
| 4b849629.5 | Role added (PKI lead). |
| 82dc7dfc.2 | Expired certificate leaves the CRL. |
| 82dc7dfc.5 | Role added (IT lead). |
| 82dc7dfc.6 | Partitioned CRL to shrink downloads. |
| 82dc7dfc.7 | CA stopped OCSP: the CRL remains. |
| f292beae.3 | Role added (payments engineer); detail plural. |
| f292beae.6 | OCSP nonce against replay. |
| f292beae.7 | Never accept unchecked: fall back to the CRL. |
| 0222463a.3 | Role added (security awareness lead). |
| 126fb5a6.6 | DNS record proves domain control. |
| 84899d00.2 | Role added (mobile developer). |
| 84899d00.5 | Role added; garage door opener maker. |
| 84899d00.8 | Artifact: verified bootloader rejects the kernel. |
| 956c9c37.5 | Role added (web administrator). |
| 956c9c37.8 | Artifact: a name in another domain. |
| 78a01b95.2 | Receiver recomputes the HMAC tag. |
| 78a01b95.4 | Stem only (dispute analyst); detail. |
| 78a01b95.5 | Role added (engineer). |
| 79529e36.5 | BEST removed: no partly, runner and edge null. |
| 0efce9eb.3 | Role added (web administrator). |
| 4487277e.4 | Role added (identity engineer). |
| 959d0133.9 | New decision: an encrypted container file keeps its encryption when copied; partition for the PC's data section. |
| 6b4f11cb.9 | Second key now "A server's data drive, with its system drive left clear" (no spanned drive letter). |
| ca308a3c.9 | New decision: purchase requirements name a validated cryptographic module and authenticated callers only. |

## Not done or still weak
- Not stamped; every changed question goes back through all review passes.
- 959d0133.9's key "An encrypted container file" names no course card (item null). It rests on the chapter's
  virtual disk encryption line.
- ca308a3c.9: FIPS 140 is named only in a why (C14 refuses it in an option); the key is "Validated cryptographic
  module".
- 6b4f11cb.9's other key (a password-locked USB drive) is still 6b4f11cb.3's decision; only the drive-letter option
  was asked for.
- Scene scan: 79529e36.5 and .9 both keep recorded sessions safe after a key leak (config pick vs which methods; B
  passed .9).
