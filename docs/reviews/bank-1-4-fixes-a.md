# Question bank 1.4, fixes for review A

Date: 2026-11-24. Applies every FAIL row of [review A](bank-1-4-review-a.md) to
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. 75 questions changed, each now `rev` 2; id, item, obj,
slot and cardSig kept. No other question touched (checked by a whole-file diff against the copy taken before the
edit). bank-stamp.mjs was not run. Related: [review B](bank-1-4-review-b.md).

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The C10
warnings left on these ids all name a stem word found only in a WRONG option; none is a key tell.

## Where the reviewer's text was changed, and why
Each change was forced by a build check or a fact or form problem in the proposed text.
- a61cad69.1: key "It is built on asymmetric key pairs" (C10: "public" from the ask sat only in the key).
- a61cad69.6: key "A PKI also needs rules, roles and revocation" instead of "A CA is only one part of a PKI" (the only
  option not starting "A PKI is").
- 08dbfa2e.3: stem says the admin "sends a partner the web server's certificate" and a manager asks whether the
  certificate exposes the private key, not "exports ... whether the private key is inside the file" (an exported
  PFX file can hold the private key, which would make the key arguable).
- e6e8fe7f.3: "an encrypted web connection" instead of "HTTPS" (C14: level 1 stem, acronym not taught by the card).
- 959d0133.3: wrong option C is "A partition can be encrypted only on a removable drive" (C14 refused "FAT32").
- c5a77381.9: wrong option C is "Copying the files to a USB stick" (C14 refused "FAT32").
- c5a77381.6: key "Encrypt the folder they are all saved in" (C10: "spreadsheets" sat only in the key).
- 6b4f11cb.8: ask begins "Which drive's data ..." (C5) and options reworded so "drive" is not only in the key (C10).
- 79e80afb.6: stem says "loyalty system", "all loyalty records", "data server" (C10: "database" sat only in the key).
- 75d0df84.9, 6f2d42bd.1, 9c84aaa9.6: asks reworded to start "Which of the following" / "What" (C5).
- 9c84aaa9.7: key "The enclave sits inside the device's main chip" (C10 on "phone").
- 2c8a9b3f.3: "startup code" instead of "startup PIN" (C14 at level 1).
- ca308a3c.3: "the private key that signs the company's certificates" instead of "root CA private key", role
  "security administrator" (C14: PKI and CA not taught by the HSM card).
- a5317701.5: key "The values themselves stay readable" (C10 on "codes").
- ebd23241.3: key why and explain reworded (near match with a forbidden phrase).
- b7ab40d7.3: ask kept as "Which encryption level is this?" ("on the course list" would read oddly to the learner).
- a5317701.9: "Digital signatures" replaces "Symmetric encryption" as a wrong option: a key only the broadcaster holds
  could also let a partner analyze consistent ciphertext and the broadcaster link back, so it was arguable.
- Several keys shortened so they are not the longest option (0208d295.9, 6b4f11cb.9, f0f88c9f.6, 9c84aaa9.1,
  9c84aaa9.6).

## Per id
| id | change |
|---|---|
| a61cad69.1 | New key (asymmetric key pairs) and explain; no longer repeats .0. |
| a61cad69.4 | Stem: firm already rotates keys centrally, partners need proof of ownership; detail, edge, KMS why. |
| a61cad69.6 | New stem (one CA server is not a PKI), ask and options. |
| a61cad69.7 | Bullet 2 now renewal; detail, HSM and PKI whys, explain. |
| a61cad69.9 | "carrier's" to "provider's". |
| 0208d295.3 | Signed email from the treasurer; options and whys to "treasurer". |
| 0208d295.4 | Role added (security analyst at a tax filing service); "provider" to "service". |
| 0208d295.9 | Staff directory scene; what staff can do with a dentist's public key. |
| 08dbfa2e.3 | Certificate holds only the public key (no breach scene). |
| 08dbfa2e.9 | Land title clerk: which operations use her private key. |
| 6f2d42bd.1 | Ask about escrow beyond recovery; key lawful access. |
| e6e8fe7f.1 | Ask about what encryption strength depends on. |
| e6e8fe7f.3 | Encrypted connection does not protect stored card numbers. |
| e6e8fe7f.5 | Notes kept with a cloud storage provider. |
| 415b3a42.2 | One phone number field in a booking database; whys and explain. |
| 415b3a42.5 | Stolen database login versus an app-encrypted column; options and whys. |
| 415b3a42.6 | Key starts "They". |
| 415b3a42.8 | Line 3 "field ssn"; ask for the narrowest line, options Line 1 to 4. |
| 75d0df84.6 | Key "The drive key stays in memory during sleep". |
| 75d0df84.9 | Five laptop incidents: which ones the encryption protected against. |
| 959d0133.1 | Key: readable to signed-in users once mounted. |
| 959d0133.3 | BitLocker can encrypt a single data partition. |
| 959d0133.8 | Four-line report; which line shows partition encryption. |
| 959d0133.9 | PC partition plus spanned server drive letter. |
| c5a77381.6 | Key "Encrypt the folder they are all saved in". |
| c5a77381.9 | EFS: own key pair plus recovery agent. |
| 6b4f11cb.4 | A volume can be a single partition. |
| 6b4f11cb.8 | Which drive stays unreadable on a stolen powered-off server. |
| 6b4f11cb.9 | Which of five needs call for volume encryption. |
| 79e80afb.6 | Protection must stay with each backup copy; detail, edge. |
| b7ab40d7.3 | Design note says field-level encryption; B why. |
| b7ab40d7.6 | Role added (database architect). |
| b7ab40d7.9 | Costs of record encryption for one column. |
| bc32a6d5.2 | Role added (web developer). |
| f0f88c9f.2 | Role added (network engineer); A why. |
| f0f88c9f.3 | Two related keys: which kind of encryption; all whys. |
| f0f88c9f.5 | Role added (IT manager). |
| f0f88c9f.6 | Replacing AES with RSA; one county roads department throughout. |
| ebd23241.3 | Key distribution weakness instead of shared-key denial. |
| ebd23241.4 | Role added (radio engineer). |
| ebd23241.5 | Role added (web developer); detail. |
| ebd23241.6 | Role added (controls engineer); detail. |
| ebd23241.7 | Role added (media engineer); ask "the engineer". |
| ebd23241.9 | Drawbacks of symmetric encryption for nightly backups. |
| 75941be9.2 | Role added (integration engineer). |
| 75941be9.4 | Role added (security analyst reviewing the incident); detail. |
| 75941be9.5 | Role added (developer); detail. |
| 1cd176a8.3 | Typo "shipment manifests". |
| 1cd176a8.6 | Vending machine operator and card readers; ask "the operator". |
| 17771215.4 | Role added (firmware engineer). |
| 17771215.9 | 128-bit strength rule: AES-128 and ECC 256-bit. |
| 9c84aaa9.1 | Tools differ in scale and are often combined. |
| 9c84aaa9.4 | Asks for the policy and lifecycle layer (no longer contested); TPM why. |
| 9c84aaa9.6 | Why a TPM cannot do quarterly rotation. |
| 9c84aaa9.7 | Laptops use a TPM, phones an enclave: the difference. |
| 2c8a9b3f.3 | Role added (forensic analyst); detail. |
| 2c8a9b3f.4 | Role added (network architect). |
| 2c8a9b3f.6 | Key starts "The TPM". |
| 2c8a9b3f.9 | Developer needs random numbers and protected key storage. |
| ca308a3c.3 | Tamper-resistant device for the company signing key; all whys. |
| ca308a3c.4 | Role added (security analyst). |
| ca308a3c.6 | Role added (release manager). |
| ca308a3c.7 | Role added (platform engineer); detail. |
| ca308a3c.9 | 60 servers, failover and heavy load: clustering and acceleration. |
| bcc5302a.5 | "A database administrator" instead of "A team". |
| bcc5302a.6 | Role added (software architect). |
| bcc5302a.9 | Leaked storage key: issue a new key and retire the exposed one. |
| 75cb4b03.9 | Which risks the enclave reduces. |
| a5317701.3 | Audio jingle in a marketing email instead of website photos. |
| a5317701.4 | Key "The number is obfuscated, not encrypted". |
| a5317701.5 | Renamed columns alone leave the values readable. |
| a5317701.6 | What hiding an encrypted file in an image adds. |
| a5317701.7 | Ask "Which property sets plan one apart from plan two?". |
| a5317701.8 | Which marked line a vault lookup can reverse. |
| a5317701.9 | Partner analysis with link-back: tokenization and masking. |

## Not done or still weak
- Not stamped; every changed question goes back through all review passes.
- Scene overlaps the reviewer's own text keeps (flagged for the next pass, not changed): 959d0133.9 combines the
  scenes of 959d0133.2 (one disk split into system and data sections) and 6b4f11cb.2 (one drive letter over three
  disks); 6b4f11cb.9's "drive letter spanning four server disks" is 6b4f11cb.2's decision again; ca308a3c.9 asks
  for clustering and acceleration, the decisions of ca308a3c.6 and ca308a3c.7.
- bcc5302a.9 "Retiring the exposed key" depends on re-encrypting the data first; the why says so.
