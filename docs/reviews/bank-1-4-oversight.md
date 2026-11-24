# Bank 1.4: oversight fact check (2026-11-24)

Oversight ran 3 independent agents over all 464 questions with primary sources (NIST SP 800-57, 800-38A, 800-63B,
800-132; RFC 5280, 8446, 8247; NISTIR 8202; PCI SSC tokenization guidelines; CA/Browser Forum): 0 wrong keys, 0
contested, 18 imprecise points in 19 questions. Oversight stamped the other 446. Starred items oversight re-read itself.
Related: [final pass 4](bank-final-pass4.md), [pass 4](bank-1-4-pass4.md).

| # | id | problem | direction of the fix |
|---|---|---|---|
| 1 | i1-4-0208d295.4 | a public key "only" encrypts or verifies; SP 800-57 also has key-agreement public keys | drop "only" |
| 2 | i1-4-f0f88c9f.1 | asymmetric keys "much longer" for the same strength: true for RSA, ECC is about 2x (SP 800-57 table 2) | say RSA, or "longer" |
| 3 | i1-4-f0f88c9f.7 | the certificate key "helps set up the session key": in TLS 1.3 it only signs the handshake; session keys come from (EC)DHE (RFC 8446) | say what it does in TLS 1.3 |
| 4* | i1-4-6b4f11cb.5 | "boot volume and system volume encrypted": in Windows terms the system volume holds the boot files and BitLocker does not encrypt it | "every volume on the drive" or neutral terms |
| 5 | i1-4-75941be9.7 | "every full TLS 1.3 handshake uses fresh ephemeral keys": PSK-only mode exists | "a full (EC)DHE handshake" |
| 6 | i1-4-1cd176a8.6 | MD5 named "approval withdrawn" like DES/3DES; MD5 was deprecated for collision-resistance uses (RFC 6151) | separate the two |
| 7 | i1-4-1cd176a8.8 | names only 3DES and MD5 as weak, but the proposal also has DH group 2, which RFC 8247 says not to use | include it or change the group |
| 8 | i1-4-17771215.6 | "hashing uses no key": HMAC does | "a plain hash uses no key" |
| 9 | i1-4-2c8a9b3f.3 | TPM locks "after a few tries": the Windows TPM 2.0 default is 32 failures | "after repeated failures" |
| 10* | i1-4-27320b93.2 | tokens "worth nothing / useless if stolen" contradicts the corrected card (PCI: tokens that can start a payment may be as valuable as the PAN) | fix explain and why lines |
| 11* | i1-4-27320b93.9 | same as 10 | same |
| 12 | i1-4-4b849629.8 | why lines cite "line 1 / line 2" but the chain output numbers lines 0 to 2 | refer to lines by name |
| 13 | i1-4-4b849629.9 | a CA "never needs / never has" the private key; CAs with key archival (e.g. AD CS) hold a copy | "does not need" |
| 14 | i1-4-a0b65131.9 | same as 13 | same |
| 15* | i1-4-126fb5a6.3 | key and explain say the certificate confirms "who controls" the domain; DV confirms only that the applicant controlled it at issuance (OV/EV also vet the organization) | key "that the applicant controlled the domain name" |
| 16 | i1-4-87d6f423.5 | "a counter IV suits CTR": every counter block must be unique across all messages under the key (SP 800-38A); a per-file IV +1 overlaps blocks; "random" is not the only valid CBC IV | restate both |
| 17* | i1-4-87d6f423.6 | "neither slows brute force": a salt forces separate work per hash and defeats precomputed tables (SP 800-63B) | "neither adds work per guess the way key stretching does" |
| 18 | i1-4-87d6f423.7 | "nonce unique under a key": the rule is that every counter block is unique (SP 800-38A) | restate |
