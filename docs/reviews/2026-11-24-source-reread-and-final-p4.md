# Source re-read and final pass 4 (2026-11-24)

Reviewer did not write any of the checked text. Only this file was written.

## Task A: bank question i1-4-9c84aaa9.1 (`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`)

Verdict: **PASS**

Sources read this session:
- AWS KMS overview, https://docs.aws.amazon.com/kms/latest/developerguide/overview.html : KMS keys are protected by FIPS 140-3 Level 3 validated HSMs (a KMS backed by HSMs).
- Azure Key Vault Managed HSM overview, https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview : a cloud service built on validated hardware HSM adapters (an HSM rented as a service is still hardware).
- TCG TPM summary, https://trustedcomputinggroup.org/resource/trusted-platform-module-tpm-summary/ : a TPM is a chip (microcontroller) that stores artifacts for one platform.
- Apple Platform Security, Secure Enclave, https://support.apple.com/guide/security/the-secure-enclave-sec59b0b31ff/web : a dedicated secure subsystem integrated into the SoC, isolated from the main processor.
- Course: `public/careers/security-plus-sy0-701/knowledge/d1.md` 1.4 (TPM, HSM, secure enclave sections and the compare table, lines 1839 to 1923).

| Part | Verdict | Note |
| --- | --- | --- |
| Key: "They differ in scale and are often combined" | CORRECT | AWS KMS on HSMs shows the combination; d1.md compare table shows the scales. |
| Why (key) | CORRECT | One device, many systems, lifecycle layer, inside one chip: matches d1.md table. |
| "A KMS removes the need for an HSM" + why | CORRECT | AWS: KMS keys live in HSMs. "Commonly" is hedged, not absolute. |
| "A TPM and an HSM are both software services" + why | CORRECT | TCG: chip; Azure: managed HSM is still hardware. Optional consistency tweak below. |
| "A KMS is a chip built into each laptop" + why | CORRECT | |
| Explain | CORRECT | |

Optional (not a fail): d1.md says a TPM can be a firmware TPM inside the processor. A firmware TPM still runs inside a chip, so "a chip in one device" is not contradicted by TCG, but for consistency the why could read: "A TPM is a chip or firmware module in one device and an HSM is a hardware device, even when rented as a cloud service; a KMS is the software or service layer."

## Task B: changed lines, r5 to r7 cards and r9 to r12 knowledge

Sources read this session:
- NISTIR 8202, https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf : 1.3 Notes on Terms (full node stores the whole chain; lightweight node keeps no copy and hands transactions to full nodes), 4.1 Proof of Work (receiving full nodes add the new block to their own copy), Appendix B Glossary.
- PCI DSS Tokenization Guidelines (Aug 2011), https://listings.pcisecuritystandards.org/documents/Tokenization_Guidelines_Info_Supplement.pdf : 2.1.1 Token Generation (reversible cryptographic, one-way, or random index tokens), 2.1.2 Token Mapping, 2.1.3 Card Data Vault, de-tokenization steps (the PAN is retrieved by a vault lookup).
- Always Encrypted, https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine : the client driver encrypts values before sending them, so the field travels encrypted.
- AWS KMS key rotation, https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html ("Managing key material"): AWS-generated material is kept until the KMS key is deleted; imported (EXTERNAL) material can be deleted or expire on its own.
- Google Cloud KMS key rotation, https://docs.cloud.google.com/kms/docs/key-rotation, and destroy-restore, https://docs.cloud.google.com/kms/docs/destroy-restore : rotation keeps old versions active, and a user may disable or destroy any single version.
- RFC 2865 5.2 (User-Password hidden with the shared secret; other attributes such as User-Name are not), RFC 2868 3.5 (Tunnel-Password hidden the same way), RFC 2548 2.4.1 to 2.4.3 (MPPE key attributes hidden with the shared secret).
- Pro Git 1.1 About Version Control (centralized single point of failure; distributed clones mirror full history) and 1.3 What is Git (a snapshot per commit; modified but uncommitted work is in no snapshot), https://git-scm.com/book/en/v2 ; git-clone docs, https://git-scm.com/docs/git-clone (`--depth` makes a shallow clone with truncated history).
- FIPS 186-5, https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf : section 3 General Discussion (the verifier needs the owner's identity bound to the public key, such as by a certificate) and 5.2 (the private key shall be kept secret).
- RFC 5280 3.3, https://www.rfc-editor.org/rfc/rfc5280#section-3.3 : an entry stays on the CRL until it has appeared on one regularly scheduled CRL issued after the certificate's validity period.
- NIST CSRC glossary, residual risk, https://csrc.nist.gov/glossary/term/residual_risk : risk remains after controls are in place (no control removes it all).

### Cards (d1-cards.r5 to r7)

| Line | Verdict | Source |
| --- | --- | --- |
| Non-repudiation example (public key tied to the signer by a certificate; only the private key holder could sign, as long as the key stayed secret) | CORRECT | FIPS 186-5 sec. 3 and 5.2 |
| Version control definition (each saved version, commit) | CORRECT | Pro Git 1.1, 1.3 |
| Tokenization keyPoints ("a vault token cannot be decrypted, only looked up") | CORRECT | PCI guidelines 2.1.1 to 2.1.3 and de-tokenization steps |
| Public ledger definition (copied to the full nodes that keep it) | CORRECT | NISTIR 8202 1.3 |
| Public ledger example (every full node holds a copy) | CORRECT | NISTIR 8202 1.3 |
| Public ledger keyPoints (every full node keeps a copy) | CORRECT | NISTIR 8202 1.3 |

### Knowledge (d1-knowledge.r9 to r12)

| Line | Verdict | Source / fix |
| --- | --- | --- |
| 88 (a category plus one or more types) | CORRECT | Matches d1.md's own rule that one control can serve several types; residual risk glossary. |
| 142 (blocks the attempt; no preventive control is perfect) | CORRECT | NIST residual risk glossary |
| 243 (physically or technically block the act) | CORRECT | same |
| 338 (RADIUS hides only a few fields, mainly the password; rest readable) | CORRECT | RFC 2865 5.2, RFC 2868 3.5, RFC 2548 2.4 |
| 407 (table: mainly the password and a few other secret fields) | CORRECT | same |
| 1292 (downtime planned to end before the window closes) | CORRECT | Logic check only; no primary change management source read for this line. |
| 1438 (each saved version, commit; uncommitted edits not kept) | CORRECT | Pro Git 1.3 |
| 1445 (full copy restores the server; shallow copy holds recent history only) | CORRECT | Pro Git 1.1; git-clone `--depth` |
| 1639 (stored data protections; a file or field may stay encrypted while moving; traffic still needs transit encryption) | CORRECT | Always Encrypted (field stays encrypted client to server). EFS page not read; "may" makes the line hold on Always Encrypted alone. |
| 1883 (old key versions kept; "cloud key services keep them until the key itself is deleted") | **MINOR** | Too absolute: Google Cloud KMS lets a user destroy any single old version, and AWS imported key material can be deleted or expire. Fix below. |
| 2166 (block added to each full node's copy; lightweight nodes keep none) | CORRECT | NISTIR 8202 1.3, 4.1 |
| 2182 (every full node holds the whole ledger; lightweight nodes rely on full nodes) | CORRECT | NISTIR 8202 1.3 |
| 2184 (appears in every full copy) | CORRECT | NISTIR 8202 4.1 |
| 2277 (CRL keeps each revoked certificate at least until it expires, then one scheduled CRL more) | CORRECT | RFC 5280 3.3 |

Fix for line 1883, exact replacement:

`4. Keys are rotated on schedule, old versions kept so data encrypted under them can still be decrypted (cloud key services keep old versions by default, until an administrator destroys them or deletes the key).`

No changed line contains a dash used as punctuation. No copied source sentences were found in the changed lines.
