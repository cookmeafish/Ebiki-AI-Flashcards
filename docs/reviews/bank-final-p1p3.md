# Bank final check: passes 1 and 3 on the 10 changed questions

Reviewer: independent (did not write or earlier review these). Date: 2026-11-24.
Scope: the 10 ids in `lack-all-p1.txt` (one in `bank/1-3.json`, nine in `bank/1-4.json`), CURRENT text after commits
6385576 and 9a9fe07. Why they changed: [bank-1-4-pass4-round2](bank-1-4-pass4-round2.md),
[bank-rebind-round2](bank-rebind-round2.md). Nothing in the bank or the stamps was edited.

## Sources read this session
- Course cards in `public/careers/security-plus-sy0-701.json` (i1-3-1ff9c96c, i1-4-415b3a42, c5a77381, 9c84aaa9,
  ca308a3c, a5317701, 27320b93, 82dc7dfc).
- `public/careers/security-plus-sy0-701/knowledge/d1.md`: full-disk (line 1525), file encryption common confusions
  (1574: file names and metadata not protected, NTFS only, folder safer than single files), levels table (1626), record
  encryption vs masking (1611), KMS (1875 to 1889), tools compared (1931, 1933), CRL common confusions (2277: "CAs may
  split them into partitions").
- RFC 5280 (https://www.rfc-editor.org/rfc/rfc5280): 3.3 "An entry MUST NOT be removed from the CRL until it appears
  on one regularly scheduled CRL issued beyond the revoked certificate's validity period"; 3 "a CA may delegate the
  responsibility for issuing CRLs to a different entity"; 5.2.5 "CAs may use CRL distribution points to partition the
  CRL".
- Microsoft "File Encryption" (https://learn.microsoft.com/en-us/windows/win32/fileio/file-encryption): EFS protects
  "individual files on NTFS file system volumes using a public-key system"; system files and system directories
  "cannot be encrypted".
- PCI SSC Tokenization Guidelines (2011), 2.1.1 (random tokens "not mathematically derived from the PAN"; a
  reversible-encryption token "is an encrypted PAN"), 2.1.2 (token and PAN "typically stored in the card-data vault"),
  2.1.3 (the vault is "the central repository for PANs and tokens", "the most attractive target").

## Totals
10 questions. Pass 1: 10 PASS. Pass 3: 9 PASS, 1 FAIL (i1-4-9c84aaa9.1, form tell). No em dashes in any of the 10.

## Verdicts

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i1-3-1ff9c96c.1 | PASS | PASS | Rebind fix in place (A why now "not a history of commits"). Key and every why match the card (commit, who, when). Same four options as .2, but .2 is a scenario with a different decision; .0 and .1 are the card's only two definitions. | none |
| i1-4-415b3a42.7 | PASS | PASS | Pass-4 fix in place: B why now limits itself to swap and temporary files elsewhere on the drive (consistent with SP 800-111 3.1.3 and c5a77381.6). Key true (card: "finer levels allow different keys per item"). Heads-up, not a fail: option C ("powered off") is partly true for the notes folders, and its why names only FDE's strength. Also the magazine setting with per-person keys reappears in c5a77381.9 (different decision there: EFS key pair plus recovery agent), so not a true repeat. | Optional C why: "The notes folders are protected when the laptop is off too, but protecting the whole powered-off laptop is the main strength of full-disk encryption; the change here is about separate keys per reporter." Optional: move c5a77381.9 to another industry (for example "a law firm" and "attorneys"). |
| i1-4-c5a77381.1 | PASS | PASS | A why now allows added users and the recovery agent (matches Microsoft AddUsersToEncryptedFile). B why true (d1.md 1574, SP 800-111). C false (NTFS only, Microsoft page). D false as a whole: EFS cannot encrypt system files or directories (Microsoft page), so "the OS" fails; the why does not claim EFS can never touch the paging file, so no false absolute. | none |
| i1-4-c5a77381.9 | PASS | PASS | D why fixed ("unless added to the file or acting as the recovery agent"), consistent with E. Key pair (public-key system, Microsoft page) and recovery agent are the two things the stem's two needs ask for; A, B, C fail cleanly. | none |
| i1-4-9c84aaa9.1 | PASS | FAIL | C why fix in place and true (HSM as a service, KMS is the service layer; d1.md 1933 "A KMS is not hardware"). Key true (d1.md 1931: KMS policy, HSM holds its master keys, TPM or enclave per endpoint). FORM TELL: all three wrong options are sweeping absolutes ("Each one removes the need", "All of them", "only on phones") and the key is the one hedged statement, so a solver can pick it without knowing the tools. | Option A t: "A KMS removes the need for an HSM"; why: "They are often combined: a KMS commonly keeps its master keys in an HSM." Option C t: "A TPM and an HSM are both software services"; why: "A TPM is a chip in one device and an HSM is a hardware device, even when rented as a cloud service; a KMS is the software or service layer." Option D t: "A KMS is a chip built into each laptop"; why: "A KMS is the software or service layer that manages the key lifecycle; the chip in one laptop is a TPM." Key, explain unchanged; all option items stay null except the key. |
| i1-4-ca308a3c.4 | PASS | PASS | The contested point is closed: the stem now says non-exportable, so A, C and D (three ways of extracting the key) fail and B holds (card: "the key never leaves the hardware"). Decision differs from .1 and .8 (attacker consequence, not where keys live). | none |
| i1-4-a5317701.4 | PASS | PASS | Explain fix in place ("Here masking changes only what is shown"), consistent with d1.md 1611. The ask scopes to "this screen", so "obfuscated, not encrypted" is about the display, not a claim about storage. | none |
| i1-4-27320b93.1 | PASS | PASS | The contested point is closed: the ask now names random substitutes, not encrypted values, which rules out the PCI 2.1.1 encrypted-PAN token; for random tokens PCI 2.1.2 and 2.1.3 put the originals in the vault ("central repository"). Heads-up: the explain's "the only place the original lives" is a little strong (the card issuer still holds card numbers), though PCI calls the vault the central repository. | Optional explain: "In vault-based tokenization the token vault is the one central store of the originals, so it becomes the prime target and needs the strongest protection." |
| i1-4-82dc7dfc.0 | PASS | PASS | Ask now says "cancelled before their expiry date", matching the card and avoiding the "still within validity" wording RFC 5280 3.3 contradicts. CA as publisher matches the card; an indirect CRL issuer (RFC 5280 3) does not make another option right. One of the card's two definitions (.0, .1). | none |
| i1-4-82dc7dfc.6 | PASS | PASS | Explain now reads "at least until they expire" (RFC 5280 3.3). Partitioning is real (RFC 5280 5.2.5 "partition the CRL"; d1.md 2277). Delta CRLs, the other shrinking method, are not among the options, so one defensible answer. B, C, D whys true. | none |

## PASS on both passes
i1-3-1ff9c96c.1, i1-4-415b3a42.7, i1-4-c5a77381.1, i1-4-c5a77381.9, i1-4-ca308a3c.4, i1-4-a5317701.4,
i1-4-27320b93.1, i1-4-82dc7dfc.0, i1-4-82dc7dfc.6.

## Not verified
- SP 800-111 and Microsoft "Adding Users to an Encrypted File" were not re-read this session; their claims were taken
  from the round 2 log and checked against d1.md, which says the same.
- No blind solve was run on the proposed 9c84aaa9.1 options.

## Re-check of 9c84aaa9.1

Reviewer who did not write or earlier review it. Options as stored after commit 621d02d. Sources read this session:
course cards i1-4-9c84aaa9, i1-4-2c8a9b3f (TPM), i1-4-ca308a3c (HSM), i1-4-bcc5302a (KMS); d1.md 1.4 tools comparison
(lines 1914 to 1935) and secure enclave section (1895 to 1910); NIST CSRC glossary "hardware security module" (SP 800-57
Part 2 Rev.1: "A physical computing device that safeguards and manages cryptographic keys"); AWS KMS developer guide
overview (KMS keys "are protected by FIPS 140-3 Security Level 3 validated hardware security modules").

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i1-4-9c84aaa9.1 | PASS | PASS | Key true: d1.md "the tools stack ... a KMS for policy, an HSM to hold the KMS's master keys, and TPMs or enclaves" and the scale column; AWS KMS overview shows a KMS built on HSMs. A false as a general claim and its why true (AWS: KMS keys protected by HSMs; d1.md 1931). C false: NIST SP 800-57 Pt 2 calls an HSM a physical device; TPM card says chip or firmware module, never a software service; why's "even when rented as a cloud service" is accurate. D false: d1.md 1933 "A KMS is not hardware"; the per-laptop chip is a TPM (TPM card). No absolute left in any option; lengths 33 to 45 characters, no length tell. One defensible answer. No scene (definition), and .0 and .1 are the card's only two plain definitions. No dashes. Heads-up, not a fail: the key still carries the only hedge word ("often"), but each wrong option is now a concrete claim that only knowledge of the tools rules out, so the earlier form tell is gone. | none |

Not verified: no blind solve was run on the new options.
