# Bank 1.2, 1.3 and 1.4: final pass 4 (fact check of the 14 fixed questions)

Reviewer: a pass 4 agent that did not write or earlier review these questions. Date: 2026-11-24. Files: `dev/careers/sources/security-plus-sy0-701/bank/1-2.json`, `1-3.json`, `1-4.json`. Related: [rebind pass 4](bank-rebind-1-2-1-3-pass4.md), [1.4 pass 4 round 2](bank-1-4-pass4-round2.md), [1.3 pass 4](bank-1-3-pass4.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Scope and method
- Checked the 14 ids that failed the two earlier reviews (5 from the rebind review, 9 from 1.4 round 2: 7 fails plus the two CRL rows with an optional tightening).
- For each: the key, every option's why line, the explain, and the edge and runner where present, against a primary source read this session, the card in `public/careers/security-plus-sy0-701.json` and `public/careers/security-plus-sy0-701/knowledge/d1.md`. CONTESTED (a reputable source places it differently from the key) = FAIL; an absolute a source contradicts = FAIL. Each earlier finding was checked to be answered; nothing already fixed was re-flagged.
- No question and no stamp was edited.

## Hash check
- Start and end: each question hashed (whole JSON object, sorted keys, SHA-256), and the three bank files, the course package and d1.md hashed as files. All unchanged between start and end.

## Sources read this session
- CSRC glossary, non-repudiation (https://csrc.nist.gov/glossary/term/non_repudiation): FIPS 186-5 "assurance of the integrity and origin of data", "originated from a specific entity in possession of the private key".
- Pro Git, About Version Control (https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control): records changes "so that you can recall specific versions later"; DVCS clients "fully mirror the repository, including its full history"; "any of the client repositories can be copied back up to the server to restore it"; centralized server a single point of failure.
- git-clone (https://git-scm.com/docs/git-clone): `--depth` makes "a shallow clone with a history truncated to the specified number of commits".
- NIST SP 800-111 (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf), text extracted: 3.1.3 "File/folder encryption solutions can sometimes encrypt swap files, but typically not OS executables and hibernation files"; 3.2 file/folder encryption "does not provide any protection for data outside the protected files or folders, including swap and hibernation files" and "cannot protect the confidentiality of filenames"; footnote 24 (EFS on NTFS).
- Microsoft "File Encryption" (https://learn.microsoft.com/en-us/windows/win32/fileio/file-encryption): EFS protects individual files on NTFS volumes; system files and directories cannot be encrypted.
- Microsoft "Adding Users to an Encrypted File" (https://learn.microsoft.com/en-us/windows/win32/fileio/adding-users-to-an-encrypted-file): "the newly added user can decrypt the encrypted file"; caller may be the owner, the data recovery agent or a previously added user.
- Azure Managed HSM overview (https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview): "single-tenant HSM as a service"; Secure Key Release of "an exportable HSM-protected key".
- AWS CloudHSM CLI supported key attributes (https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_cli-key-attributes-table.html): `extractable` default True, can be changed from true to false but not back.
- PCI SSC Tokenization Guidelines (https://listings.pcisecuritystandards.org/documents/Tokenization_Guidelines_Info_Supplement.pdf), text extracted: 2.1.1 (index, sequence or random tokens "not mathematically derived from the PAN"; reversible encryption makes "an encrypted PAN"), 2.1.2 (token and PAN "typically stored in the card-data vault"), 2.1.3 (vault "the most attractive target").
- CSRC glossary, masking (https://csrc.nist.gov/glossary/term/masking): SP 800-188 "systematically removing a field or replacing it with a value", "replacing a phone number with asterisks".
- Microsoft Dynamic Data Masking (https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking): "With DDM, the data in the database isn't changed"; partial masks; an export gives "statically masked data".
- RFC 5280 (https://www.rfc-editor.org/rfc/rfc5280): 3.3 (CRL "signed by a CA or CRL issuer", serial numbers, entry kept until one scheduled CRL beyond expiry), 5 (each CRL has a scope), 5.2.5 ("CAs may use CRL distribution points to partition the CRL").
- Failed to load: none. FIPS 186-5 and NIST AU-10 full texts were not re-read this session; the CSRC glossary entry quoting FIPS 186-5 covers what i1-2-b6050128.5 needs.

## Totals
- Checked: 14. PASS: 14. FAIL: 0. CONTESTED: 0.
- Error rate: 0 / 14.
- Every earlier finding is answered with the proposed wording or an equivalent: the old absolutes ("only the supplier holds", "every change", "every copy holds the full history", "not by folder encryption", "unless a recovery agent", "only that user's key", "only a KMS is a service", the general masking rule) are gone; the two CONTESTED keys now carry the stem condition that makes them single answers (a non-exportable key; tokens that are random substitutes).
- Changed while working: none.

## Questions

| id | verdict | source | problem / note | proposed fix |
|---|---|---|---|---|
| i1-2-b6050128.5 | PASS | CSRC glossary non-repudiation (FIPS 186-5); card i1-2-b6050128; d1.md Non-repudiation | Fix in place: C why now "which the supplier is meant to keep secret". B why "Only the supplier's private key could make a signature that verifies with its public key" is about the matching key, as the card's example says. | none |
| i1-3-1ff9c96c.0 | PASS | Pro Git About Version Control; card definition; d1.md Version control ("Edits never committed are not kept") | Fix in place: option, why and explain now say committed or saved versions. | none |
| i1-3-1ff9c96c.1 | PASS | Pro Git; card; d1.md Version control | Fix in place: ask, Backout why, correct why and explain say commit or saved change. | none |
| i1-3-1ff9c96c.2 | PASS | Pro Git; card; d1.md Version control | Fix in place: stem says the edits were commits, so the correct why rests on the stated premise. | none |
| i1-3-1ff9c96c.8 | PASS | Pro Git (clients mirror full history; any client repository restores the server); git-clone `--depth`; d1.md (shallow copy holds only recent history) | Fix in place: why lines and explain speak of the stem's full copies only. | none |
| i1-4-415b3a42.7 | PASS | NIST SP 800-111 3.1.3, 3.2; card i1-4-415b3a42; d1.md encryption levels compared | Fix in place: B why now says the folders leave swap and temporary files elsewhere uncovered, which matches SP 800-111 3.2. | none |
| i1-4-c5a77381.1 | PASS | Microsoft Adding Users to an Encrypted File; Microsoft File Encryption; NIST SP 800-111 3.2 (filenames); card i1-4-c5a77381; d1.md File encryption | Fix in place: A why names added users and the recovery agent. B why true (SP 800-111 3.2). C why matches the card. D why is not exclusive; EFS cannot encrypt system files (Microsoft), so the option is false as a whole. | none |
| i1-4-c5a77381.9 | PASS | Microsoft Adding Users to an Encrypted File; card; d1.md File encryption | Fix in place: D why names added users and the recovery agent; D and E consistent. | none |
| i1-4-9c84aaa9.1 | PASS | Azure Managed HSM overview ("HSM as a service"); card i1-4-9c84aaa9; d1.md Tools | Fix in place: C why allows an HSM rented as a cloud service. | none |
| i1-4-ca308a3c.4 | PASS | AWS CloudHSM key attributes (`extractable` default True); Azure Managed HSM (exportable keys); d1.md HSM ("marked non-exportable") | CONTESTED key resolved: stem now says non-exportable, so B is the single answer and the A and D why lines hold. | none |
| i1-4-a5317701.4 | PASS | CSRC glossary masking (SP 800-188); Microsoft Dynamic Data Masking; card i1-4-a5317701; d1.md Obfuscation | Fix in place: explain scoped with "Here" to this screen; matches DDM ("data in the database isn't changed"). | none |
| i1-4-27320b93.1 | PASS | PCI SSC Tokenization Guidelines 2.1.1 to 2.1.3; card i1-4-27320b93; d1.md Tokenization | CONTESTED key resolved: ask now limits to random substitutes, not encrypted values, so the encrypted-token form (2.1.1) is excluded and the vault (2.1.2, 2.1.3) is the single answer. | none |
| i1-4-82dc7dfc.0 | PASS | RFC 5280 3.3, 5; card i1-4-82dc7dfc; d1.md CRL | Optional tightening taken: C why and explain say "revoked before they expired". | none |
| i1-4-82dc7dfc.6 | PASS | RFC 5280 3.3, 5.2.5 (partitioned CRLs); card; d1.md CRL | Optional tightening taken: explain says "at least until they expire". A why matches 5.2.5; D why matches 3.3. | none |

## PASS ids
i1-2-b6050128.5; i1-3-1ff9c96c.0, .1, .2, .8; i1-4-415b3a42.7, i1-4-c5a77381.1, i1-4-c5a77381.9, i1-4-9c84aaa9.1, i1-4-ca308a3c.4, i1-4-a5317701.4, i1-4-27320b93.1, i1-4-82dc7dfc.0, i1-4-82dc7dfc.6.

## FAIL ids
none.

## Outside this scope
- d1.md CRL "Common confusions" still says CRLs "list every revoked, unexpired certificate"; RFC 5280 3.3 keeps an entry one scheduled CRL past expiry. Chapter text, not a bank question; worth the same tightening as 82dc7dfc.6.
