# Bank 1.4 review of the copy-sweep rewrites (56 questions)

Scope: the 56 ids in rv14.ids, rewritten by [bank-1-4-fixes-copy.md](bank-1-4-fixes-copy.md) after the
[copy sweep](bank-1-x-scenario-copy-sweep.md) and not reviewed since. Each was read whole (stem, ask, artifact, every
option and why, detail, explain, edge), compared with every **Scenario:**, **Example:** and common confusion of
dev/careers/out/next/knowledge/d1.md section 1.4, with the other questions of its card, and by its distinctive scene
words with bank/1-1.json to 2-4.json. Blind solve notes weighed: [bank-1-4-copy-blind-solve.json](bank-1-4-copy-blind-solve.json)
(54 of 56 right and confident). The line on course copies follows [review r9 of 2.4](bank-2-4-review-r9.md): a scene
whose deciding evidence is the card's own defining property, in a different setting, actor and clue form, is kept;
a scene that keeps the chapter's specific claim, threat pair or runner reasoning with new names fails.

## Totals
- Reviewed 56. Pass p1, p3 and p4 as they stand: 43. Fixed: 9 (p1 2, p3 7). Dropped: 4 (decision asked elsewhere on
  the card, each also a retelling or a tell).
- C22 and C16 kept: every fixed question keeps its kind, level, pick and key position; new wrong options name only
  cards already on the card or `null` (steganography on e6e8fe7f.7 is level 2). Drops: three are level 2; 84899d00.3 is
  a level 1 scenario and the card keeps .2 and .4.
- short.json: new reasons for i1-4-415b3a42, i1-4-9c84aaa9, i1-4-84899d00; a merged reason for i1-4-95a8f79d (it had one).
- Proof: fixes `/tmp/claude-1000/s/787807346055/scratchpad/rv14/fixes-1-4.mjs`, drop reasons
  `/tmp/claude-1000/s/787807346055/scratchpad/rv14/short-add.json`, applied with `.scratch/bank-2-4/apply-fixes.mjs` to a
  fresh copy (`rv14src`, re-copied after a concurrent 1.2 commit changed short.json), drops removed and reasons added;
  `build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json`:
  "2354 questions ... no problems" (C10 warnings on fixed ids all fall on wrong options). Preview then rebuilt from the
  repo source: "2358 questions ... no problems". The repo bank was not edited.
- p4 sources read this session: NIST SP 800-57 Part 1 Rev 5, Table 2 (192-bit strength = AES-192, RSA k = 7680, ECC
  f = 384-511); RFC 5903 section 7 (group 20 key exchange data is 96 octets, x then y); Microsoft Learn
  sys.dm_database_encryption_keys (encryption_state 3 = encrypted; percent_complete "will be 0 if there is no state
  change"); Microsoft Learn TDE (data and log files encrypted, backup files encrypted with the DEK, DEK protected by a
  certificate in master or an asymmetric key in an EKM module, "If you use a database in ... log shipping, both
  databases are encrypted"); Microsoft Learn Dynamic Data Masking security note (users with ad hoc query permissions
  can infer values, e.g. WHERE Salary > 99999; manage permissions with least privilege, audit). Everything else rests
  on the course text.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-4-a61cad69.2 | PASS | PASS | n/a | WEAK: decoys are loose (no KMS or CA runner), but none lands a non-knower on PKI | none |
| i1-4-0208d295.2 | PASS | PASS | n/a | WEAK: recipient's public key is the card's defining decision; scene differs | none |
| i1-4-6f2d42bd.2 | PASS | PASS | n/a | INHERENT: "kept a protected copy" is the plain meaning of escrow | none |
| i1-4-6f2d42bd.4 | PASS | PASS | n/a | WEAK: CRL decoy echoes the chapter's runner, but the clue (new pair cannot open old data) is new | none |
| i1-4-6f2d42bd.8 | PASS | PASS | n/a | WEAK: an escrow release log inherently names user, approvers and use; reason and form differ from the chapter's | none |
| i1-4-e6e8fe7f.7 | PASS | FAIL | n/a | still the chapter's Base64 scenario: data encoded and the person calls it encrypted; finding unchanged | stem: "A data loss prevention filter at a law firm looks for client account numbers in outgoing mail. A paralegal converted a list of account numbers to Base64 before attaching it to a mail to an outside address, and the filter missed them." ask: "What would anyone who gets a copy of that mail need to read the numbers?" options: "The firm's encryption key" (null; Base64 has no key; nothing about it depends on a secret the firm holds.), "Nothing, since Base64 is one way" (null; Base64 reverses easily. A hash, not encoding, is one way.), "The cover file the text was hidden in" (i1-4-7f91bf9e; The Base64 text was attached openly, not hidden inside another file, so there is no cover file to find.), KEY "Any common Base64 decoder" (i1-4-e6e8fe7f; Base64 is encoding with no key: any standard decoder turns the text back into the account numbers.). detail: "converted a list of account numbers to Base64". explain: "Encoding such as Base64 has no key, so anyone with a common decoder turns it back. Only encryption needs a key to reverse, which is why encoded data has no confidentiality." |
| i1-4-415b3a42.9 | PASS | FAIL | PASS | retells the chapter's comparison scenario (at-rest copies plus field reads by query, database plus record, full-disk failing both); blind solver unsure; record vs whole-database against a valid login is .5 | DROP (short.json reason) |
| i1-4-75d0df84.4 | PASS | PASS | n/a | WEAK: lost laptop is FDE's defining use; the clue (an app that writes anywhere, untrained users) is new | none |
| i1-4-75d0df84.8 | PASS | PASS | n/a | none; FileVault as FDE follows the course | none |
| i1-4-959d0133.8 | PASS | PASS | n/a | none | none |
| i1-4-c5a77381.2 | PASS | PASS | n/a | INHERENT: "nothing else encrypted" is the plain meaning of file level | none |
| i1-4-6b4f11cb.2 | PASS | PASS | n/a | WEAK: spanning disks is the card's defining evidence | none |
| i1-4-79e80afb.6 | FAIL | PASS | PASS | log backups shipped to "a standby site run by a hosting company": with log shipping the standby holds the TDE certificate (Microsoft: both databases encrypted), so its staff could read the restored copy; the key's claim becomes arguable | stem: "...transaction log backups every 15 minutes to off-site storage run by a hosting company. ..." (rest unchanged). Transport option why: "It protects the files on the way, but they would sit readable in the hosting company's storage." Runner, edge unchanged. |
| i1-4-79e80afb.8 | FAIL | PASS | PASS | artifact showed "percent_complete: 100" beside state 3; Microsoft: 0 when no state change runs | artifact line 2: "encryption_state: 3 (encrypted)" (percent_complete removed); other lines and mark unchanged |
| i1-4-b7ab40d7.2 | PASS | PASS | n/a | WEAK: one column is the card's defining evidence | none |
| i1-4-b7ab40d7.8 | PASS | PASS | n/a | none | none |
| i1-4-bc32a6d5.2 | PASS | PASS | n/a | none | none |
| i1-4-f0f88c9f.2 | PASS | PASS | n/a | none | none |
| i1-4-ebd23241.2 | PASS | PASS | n/a | none | none |
| i1-4-ebd23241.8 | PASS | PASS | n/a | WEAK: one key at both ends is the defining evidence; drone telemetry is a new scene | none |
| i1-4-75941be9.2 | PASS | PASS | n/a | INHERENT: the key is the plain meaning; "public" also sits in a decoy | none |
| i1-4-75941be9.8 | PASS | PASS | PASS | none; group 20 public value is 96 octets (RFC 5903) | none |
| i1-4-1cd176a8.2 | PASS | PASS | n/a | WEAK: obscurity failing is the card's defining lesson; vault decoy keeps it honest | none |
| i1-4-1cd176a8.8 | PASS | PASS | n/a | WEAK: two decoys sound wrong to anyone; narrows to two, not one | none |
| i1-4-17771215.4 | PASS | PASS | PASS | none; NIST SP 800-57 Table 2 confirms 192 = RSA 7680 = ECC 384 | none |
| i1-4-9c84aaa9.6 | PASS | FAIL | n/a | the key and why restate the chapter's TPM scenario ("not a chip inside each laptop"); HSM vs TPM for a laptop's disk key is .3 (and .1); key longest and alone naming the laptop | DROP (short.json reason) |
| i1-4-2c8a9b3f.2 | PASS | PASS | n/a | none | none |
| i1-4-ca308a3c.3 | PASS | PASS | n/a | none | none |
| i1-4-ca308a3c.5 | PASS | PASS | n/a | none; asks where the keys live, not what an HSM lacks | none |
| i1-4-bcc5302a.2 | PASS | PASS | n/a | none | none |
| i1-4-75cb4b03.2 | PASS | FAIL | n/a | stem printed the definition ("held in an isolated area inside its main chip"); the key restated it | stem: "An automotive engineer at a car maker must protect the digital car key stored in each car's dashboard computer. If an attacker takes over the dashboard computer's operating system, the key must still be out of reach, and using the key must not depend on any system outside the car." |
| i1-4-75cb4b03.8 | PASS | PASS | n/a | none | none |
| i1-4-7f91bf9e.8 | PASS | PASS | n/a | WEAK: low-bit hiding is also the clue of .2 (audio); here an artifact on an image | none |
| i1-4-27320b93.5 | PASS | PASS | n/a | none | none |
| i1-4-95a8f79d.5 | PASS | FAIL | n/a | partial display, full value elsewhere, storage unchanged, tokenization runner: the chapter's call center scenario with names changed, and the same decision as .7 | DROP (merged short.json reason) |
| i1-4-95a8f79d.6 | PASS | FAIL | PASS | blind solver torn between a stronger mask and restricting access: the stem did not say the leak came from filtering | stem: "A data analyst at a car insurer sees the driver's licence number column only as XXXX in query results. After a few dozen of her own queries that filter on that column, she can still list every customer whose licence number starts with K7." (Microsoft DDM note: ad hoc query users can infer values; manage permissions) |
| i1-4-6f84eadd.2 | PASS | FAIL | n/a | "digest" in the stem appeared only in the key | option B: "Decrypt the stored digest and compare text" (null; A digest is one way and cannot be decrypted; the record is hashed again and the two digests compared.) |
| i1-4-78ec4275.2 | PASS | PASS | n/a | none; reverse of the chapter's finding | none |
| i1-4-34d63450.2 | PASS | FAIL | n/a | stem said the hashes were already salted and hashed, ruling out two decoys; left tokenization vs stretching ("more work") | options: "A longer salt for each password" (i1-4-78ec4275; A salt's length does not change how fast one guess is computed, and these hashes are already salted.), "SHA-512 in place of SHA-256" (i1-4-6f84eadd; SHA-512 is also a fast hash; one round of it still lets graphics cards test billions of guesses.), "Hashing each password twice" (i1-4-6f84eadd; Two rounds of a fast hash barely change the cost; stretching runs a deliberately slow function many times.), KEY "Key stretching such as bcrypt" (i1-4-34d63450; A slow function such as bcrypt runs many rounds, so every guess costs far more work.) |
| i1-4-ad6185df.5 | PASS | PASS | n/a | WEAK: rival parties with no single keeper is blockchain's defining use; past silent edit and signed-log runner are new | none |
| i1-4-6739a71b.2 | PASS | PASS | n/a | none; blockchain is not among the options | none |
| i1-4-4b849629.2 | PASS | PASS | n/a | none | none |
| i1-4-f292beae.3 | PASS | FAIL | n/a | stem ruled out the CRL ("lists") and two options were certificate types, not methods: only OCSP was left; key was the only bare acronym | stem: "A security lead at a pharmaceutical warehouse revokes a dismissed worker's badge certificate at 9:05. The door readers have very little storage, yet they must refuse that badge by 9:06." options: CRL unchanged, "Checking the badge's expiry date" (null; The badge is still within its validity dates; revocation is an early cancellation that expiry does not show.), KEY "An OCSP query for each badge" (why unchanged), "Checking the CA's signature on the badge" (null; A valid signature shows the CA issued the badge, not that it was revoked afterwards.). detail: "very little storage" |
| i1-4-126fb5a6.2 | PASS | PASS | n/a | none | none |
| i1-4-84899d00.2 | PASS | PASS | n/a | INHERENT: "starting point, nothing above" is the plain meaning of the term | none |
| i1-4-84899d00.3 | PASS | FAIL | n/a | three options named certificate things in a boot scene with none, so the one non-certificate role was the key; a chip as root of trust is .1, .5 and .9, and .2 asks the same identify decision | DROP (short.json reason) |
| i1-4-a0b65131.2 | PASS | PASS | n/a | none; the bare public key decoy is a real alternative | none |
| i1-4-a0b65131.4 | PASS | PASS | n/a | WEAK: the two "Accept" decoys pair up, but a non-knower is left with two | none |
| i1-4-956c9c37.5 | PASS | PASS | n/a | WEAK: new one-level names without reissue is the wildcard's defining evidence; scene differs | none |
| i1-4-78a01b95.5 | PASS | PASS | n/a | none | none |
| i1-4-78a01b95.8 | PASS | FAIL | n/a | scene reused inside the card: .2 is a webhook from a payment provider carrying an HMAC tag | stem: "A payments analyst at a marina booking service reviews a disputed message on the API link from its billing provider. The two companies share one HMAC key." artifact line 1: "10:02 API message received from billing provider: refund notice, booking 5530" (other lines, mark unchanged) |
| i1-4-79529e36.2 | PASS | PASS | n/a | INHERENT: the rule states the property; key length decoy is the card's natural neighbor | none |
| i1-4-0efce9eb.2 | PASS | PASS | n/a | none | none |
| i1-4-4487277e.2 | PASS | PASS | n/a | none | none |
| i1-4-4487277e.8 | PASS | PASS | n/a | WEAK: request, check, CA, serial is the shape of any RA log; the rejection by manifest is new | none |
| i1-4-87d6f423.2 | PASS | PASS | n/a | WEAK: equal ciphertext for equal input is the IV card's defining evidence | none |

## Still weak (for the next blind solve)
- No blind solve has run on the 9 fixed questions.
- e6e8fe7f.7 (new decision): "Base64" sits in the stem, the key and one decoy; the cover-file decoy is the only
  level 2 neighbor term.
- 34d63450.2: two decoys share the hashing card; the stem keeps "hashed once", which a knower uses against SHA-512.
- f292beae.3: real OCSP answers can be cached up to their next update; the course teaches OCSP as the current status,
  and the one-minute window rests on that.
- 79e80afb.6: the blind solver's FDE confusion was settled before; the change only removes the standby restore.
