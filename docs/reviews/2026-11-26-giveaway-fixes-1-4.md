# Giveaway fixes: objective 1.4 (2026-11-26)

Rewrites of the STRONG ids in [the re-judge](2026-11-26-giveaway-rejudge-1-4.md), split between two writers. Related: [the sweep](2026-11-26-giveaway-sweep-1-4-and-2-1.md), [calibration](2026-11-26-giveaway-calibration.md).

## Writer B half

48 ids, all STRONG in the [re-judge](2026-11-26-giveaway-rejudge-1-4.md); all 48 rewritten, none kept. Each rev raised by 1.
Edited in a copy, merged into the real file by one script that asserted every old rev. Preview build: no problems, no
C25 and no C14/C16/CF on these ids (C10 warnings only on deliberate decoys). Sources: d1.md 1.4 sections, the cards,
and the facts the bank-1-4 logs already checked (OWASP, NIST SP 800-132, RFC 5280, 6960, 9525, CA/Browser Forum BR).

| id | result | tell | what changed |
|---|---|---|---|
| i1-4-34d63450.4 | rewritten | "work factor very high" restated as slower logins; absurd decoys | Decoys are real-sounding side effects (disk space, reset all hashes, longer salts); stem says "authentication servers" so the key shares no word |
| i1-4-34d63450.6 | rewritten | three decoys agree with the manager; only hedged key | All four answer right or wrong with a reason, one hedged decoy ("Right, if the iteration count is set high") |
| i1-4-34d63450.8 | rewritten | key was the only option on the marked line; bad-practice decoys | Mark removed, ask "Which change should the reviewer recommend?"; decoys change salt length, inner hash, or move to salted SHA-256 |
| i1-4-ad6185df.5 | rewritten | stem excluded every central option | Two distributed decoys (a signed log at each hospital, a replicated database); runner kept |
| i1-4-ad6185df.8 | rewritten | artifact printed "(link ok)" and "signature check: FAILED" | Raw values: matching prev_hash, `verify(sig, sender_pubkey) = false`; new decoy "encrypted with a bad key" |
| i1-4-6739a71b.2 | rewritten | off-topic decoys | Decoys are 1.4 integrity tools taught earlier (digital signatures, hashing) plus key escrow |
| i1-4-6739a71b.3 | rewritten | stem said "copies held across the network" | Stem: looked up on servers run by unrelated groups; decoys a central ledger mirror and exchange replication |
| i1-4-6739a71b.6 | rewritten | stem "only member banks can read" restated as "not open public" | "Permissioned" out of the stem; every option a classification with a plausible pull |
| i1-4-6739a71b.8 | rewritten | "public block explorer ... included in block" restated | "public" out of the stem; key "the network accepted the transfer"; decoys exchange approval, key not stolen |
| i1-4-6739a71b.9 | rewritten | "public, permissionless" excluded the decoys | "public" out of the stem; decoys real names, encrypted amounts, a central operator |
| i1-4-e020c49f.2 | rewritten | stem spelled out the name mismatch | Certificate for museum.example, site tickets.museum.example (a non-knower may think it covers); revocation left open as a trap |
| i1-4-e020c49f.3 | rewritten | "passed its not after date" restated as expired | Raw Not Before / Not After dates and when errors began; decoy "Not yet valid" |
| i1-4-e020c49f.5 | rewritten | absurd decoys | Decoys OCSP stapling, multi-year plans, an internal CA |
| i1-4-4b849629.6 | rewritten | "Only..." and "Nothing" decoys | Ask which certificates to distrust; five scopes, the key not the widest |
| i1-4-4b849629.7 | rewritten | key the only device-specific cause | Every option is something about that laptop (TLS 1.3, old CRL, OCSP off) |
| i1-4-4b849629.8 | rewritten | CN "Root CA" in the marked line | Neutral CA names; options are certificate roles |
| i1-4-82dc7dfc.3 | rewritten | stem "caches it until next update" restated | CRL laptop accepts, OCSP laptop rejects; no download timing given |
| i1-4-82dc7dfc.5 | rewritten | key echoed "nightly connection" | Key "A CRL copy kept on each tablet"; new decoy OCSP stapling; runner kept |
| i1-4-82dc7dfc.6 | rewritten | "must shrink" restated as splitting | Key "Publishing partitioned CRLs"; decoys that seem to shrink (drop entries early, faster server) |
| i1-4-82dc7dfc.8 | rewritten | "Reason: keyCompromise" printed the key | The serial is listed as superseded; decoy "superseded is not a compromise"; explain adds "whatever the reason" |
| i1-4-f292beae.7 | rewritten | stem named the CRL; off-topic decoys | Stem says "revocation list at a distribution point"; decoys chain only, fetch the certificate again, expiry |
| i1-4-f292beae.8 | rewritten | "Cert Status: revoked" printed | Same card, freshness: a saved "good" answer whose Next Update passed (RFC 6960 4.2.2.1: unreliable); key "too old to rely on" |
| i1-4-0222463a.4 | rewritten | absurd decoys | Decoys renew, OCSP stapling, clear site data; ask "What should the administrator do?" |
| i1-4-0222463a.5 | rewritten | "no outside party" excluded the only certificate decoy | Runner is now a new internal CA (works, far too much setup); public CA and a copied site certificate as decoys |
| i1-4-0222463a.6 | rewritten | decoys contradicted by the stem or absurd | Decoys: stronger algorithm, CRL check, longer lifetime; stem drops "trust" |
| i1-4-0222463a.8 | rewritten | subject = issuer read plainly as self-signed | Ask which change stops the warning; browser error line removed; decoys renew, stapling, longer key |
| i1-4-126fb5a6.3 | rewritten | everyday overclaims | Technical overclaims (patched software, malware, stored card data) |
| i1-4-126fb5a6.6 | rewritten | "DNS record of the store's domain" restated | TXT record in the zone; decoys registered business, server IP |
| i1-4-84899d00.5 | rewritten | "no software can change" excluded firmware; only hardware option | Hardware decoy (removable memory card) |
| i1-4-84899d00.8 | rewritten | log printed "FAILED" | Signer and trusted key values per stage; decoy "bootloader holds the wrong trusted key" |
| i1-4-84899d00.9 | rewritten | two keys alone shared "root" | Second key a TPM; a decoy names the root |
| i1-4-a0b65131.1 | rewritten | ask "requested" echoed by "requester"; absurd decoys | Ask "for a TLS certificate"; decoys CA returns key, browser, OCSP responder |
| i1-4-a0b65131.2 | rewritten | stem excluded every decoy | Decoys: a bare public key, names only, a key store export |
| i1-4-a0b65131.4 | rewritten | stem "email the private key" restated | Ask what to do instead; accept variants and a wildcard as decoys |
| i1-4-a0b65131.5 | rewritten | "wants a new key pair" echoed | Stem "different keys"; decoy re-export with a new password |
| i1-4-a0b65131.8 | rewritten | decoys visibly in the request | Decoys absent from both (revoked serials, session key, private key) |
| i1-4-956c9c37.8 | rewritten | .example vs .test seen by anyone | Name www.maple.test.example (looks like line 1 plus a label); two match and two no-match options |
| i1-4-78a01b95.2 | rewritten | "a secret the two companies share" echoed | Stem says only "HMAC-SHA-256 tag" |
| i1-4-78a01b95.7 | rewritten | everyday logic, silly decoys | Decoys identical tags, reversing tags for the key, server cannot check |
| i1-4-78a01b95.8 | rewritten | key the hedged inclusive option | Every option is an "X or Y" reading |
| i1-4-79529e36.5 | rewritten | three decoys led with "Static" | Decoys RSA key exchange, fixed Diffie-Hellman, RSA 4096 |
| i1-4-0efce9eb.4 | rewritten | "only first" and "none" decoys | Decoys check the company or the email instead |
| i1-4-0efce9eb.6 | rewritten | "IP address" echoed; absolute decoy | Options are entry types (DNS, IP, common name, issuer); stem gives only the number |
| i1-4-0efce9eb.7 | rewritten | "listing six" echoed | Statements on what each stolen key exposes, three false expansions |
| i1-4-0efce9eb.8 | rewritten | the unlisted name seen by plain reading | Options include a mixed-case name (passes) and the listed IP; failing name near-miss booking.pinecrest.test |
| i1-4-4487277e.3 | rewritten | "regional office" restated as "near users" | Key "Identity checks move off the central CA"; decoy revocation checks move to the offices |
| i1-4-4487277e.7 | rewritten | only hedged key; "Nothing" decoy | All four hedged with "may"; decoy the real employee's certificate revoked |
| i1-4-87d6f423.8 | rewritten | identical lines read plainly | Decoys also visible facts (one key for all, IVs stored beside data) or ECB |

Still weak (a reader may narrow to two, not to the key): e020c49f.3 (the dates can still be read), 0efce9eb.6
(anyone who knows an IP address picks the IP entry), 6739a71b.2 ("open public ledger" names itself), 34d63450.4
(slower logins follow from "very high"). No second reader has looked at these rewrites yet.

## Writer A half

49 ids, all STRONG in the [re-judge](2026-11-26-giveaway-rejudge-1-4.md); all 49 rewritten, none kept. Each rev raised
by 1. Edited in a copy, merged into the real file by one script that asserted every old rev and that each id was still
byte-identical to the start copy. Preview build on the real file: no problems, no C25, C14 or C16 on these ids (C10
warnings only on deliberate decoys). Facts only from the cards, d1.md 1.4 and what the bank-1-4 logs already checked;
no absolute those logs removed was put back.

| id | result | tell | what changed |
|---|---|---|---|
| i1-4-a61cad69.9 | rewritten | two keys alone shared "Certificate"; off-topic decoys | Decoys certificate of destruction (disposal), token vault, salt values |
| i1-4-6f2d42bd.9 | rewritten | plainly bad-practice decoys | Stem says why escrow is risky; decoys help desk release after an identity check, longer keys, a second escrow copy |
| i1-4-e6e8fe7f.6 | rewritten | "both places" restated as at rest and in transit | Every option a pair of measures; key BitLocker plus TLS; decoys FDE plus HTTP, masking plus TLS, salted hashes plus HTTPS |
| i1-4-e6e8fe7f.8 | rewritten | report printed "none" | Each line names an algorithm (AES-128, 3DES, TLS 1.3, AES-256); ask which should be replaced (3DES) |
| i1-4-415b3a42.2 | rewritten | "only the field" restated as smallest scope; absolute decoys | Stem gives the threat (querying staff); decoys broadest level, what the server supports, longest key |
| i1-4-415b3a42.7 | rewritten | "a key belonging only to that reporter" restated | Key "Access to notes can follow who owns them"; decoys real-sounding folder benefits (emailed, swap, file names) |
| i1-4-75d0df84.2 | rewritten | "every file, the OS included" restated as FDE | Stem: case files in user folders, copies in swap and temp files; decoys partition, user folders, escrow |
| i1-4-75d0df84.5 | rewritten | "encrypt every sector inside the drive" restated | Need is keys never in memory; options software FDE, OS volume encryption, hardware FDE, an HSM |
| i1-4-c5a77381.9 | rewritten | shared password and USB stick read as absurd | Decoys one shared EFS certificate, backup copies on a non-NTFS drive |
| i1-4-6b4f11cb.8 | rewritten | report printed "encryption: on" for the only answer | Running server, intruder signed in as admin; E: "on, mounted"; key: all three drives readable |
| i1-4-b7ab40d7.3 | rewritten | parenthetical glosses gave the key | Glosses removed from all four options |
| i1-4-b7ab40d7.5 | rewritten | "range searches no longer work" restated | Symptom: a salary range report stops working; decoys TDE, masking, escrow; key "hard to sort or index" |
| i1-4-b7ab40d7.7 | rewritten | key the only "key" store; insecure decoys | Every option a key location; decoys a key table, a key file on the server, an HSM the engine decrypts with |
| i1-4-bc32a6d5.8 | rewritten | capture showed TLS on the other site | TLS line removed; decoys SSL 3.0 and Base64 |
| i1-4-ebd23241.3 | rewritten | "how to get the key to the other office" restated | Stem: plans to email the key, a colleague objects; key "Distribution of the shared key" |
| i1-4-ebd23241.4 | rewritten | "every pair" restated | Key "The number of shared keys grows quickly"; decoy a stolen radio exposes everyone |
| i1-4-ebd23241.6 | rewritten | limiting absolutes vs the only unrestricted key | Options read or forge, one sensor or all, no "only" or "nothing" |
| i1-4-1cd176a8.2 | rewritten | decoys were more secret methods | Decoys DES as a published standard, the secret method with a longer key, an internally reviewed method |
| i1-4-1cd176a8.3 | rewritten | "legacy ... still" set up replacement | Stem plain; decoy "Replace DES with RC4" |
| i1-4-1cd176a8.6 | rewritten | only option that replaced | Decoys move to the vendor's secret algorithm, double the key length |
| i1-4-17771215.3 | rewritten | "computers keep getting faster" restated; bad-practice decoys | Stem gives only 30 years; decoys a short key rotated monthly, RSA-2048 for AES-256 |
| i1-4-17771215.6 | rewritten | absurd "only" decoys | Decoys slower servers, a new certificate first, AES-256 weaker than RSA-2048 |
| i1-4-17771215.7 | rewritten | decoys contradicted common sense | Decoys rotation, escrow, certificate lifetime |
| i1-4-9c84aaa9.1 | rewritten | only hedged, all-encompassing key | Key "A TPM serves one device, an HSM many"; plain, parallel decoys |
| i1-4-9c84aaa9.2 | rewritten | "single tool" decoy excluded by the stem | Ask which tools the design combines; options mix KMS, escrow, PKI, HSM and TPM placements |
| i1-4-2c8a9b3f.9 | rewritten | "random numbers" and "that laptop" echoed | Stem "source of entropy"; decoys are real TPM functions that do not meet the needs (boot measurement, PIN lockout) |
| i1-4-ca308a3c.8 | rewritten | "generated on device", "exportable: false" printed | Log shows cluster, key class, callers, sign count; ask what the servers receive |
| i1-4-ca308a3c.9 | rewritten | stem restated both keys | "US government's security certification for such devices"; decoy encrypted traffic to the device |
| i1-4-bcc5302a.4 | rewritten | decoys were what the service already does | Decoys from other tools (measured boot, certificates, hardware RNG) |
| i1-4-bcc5302a.6 | rewritten | absurd decoys | Decoys faster encryption, working while the KMS is down, apps rotating keys |
| i1-4-bcc5302a.8 | rewritten | line 3 printed what it controls | Ask which tool keeps such a record; options TPM, enclave, KMS, CA |
| i1-4-bcc5302a.9 | rewritten | off-topic decoys | KMS-style decoys: escrow copy, later expiry, fewer services |
| i1-4-75cb4b03.6 | rewritten | key negated "plain pictures" | Two picture options and two template options |
| i1-4-75cb4b03.8 | rewritten | "result = match" printed | Line now "reply sent" |
| i1-4-a5317701.5 | rewritten | decoy "turns the list into ciphertext" | Ask names the exposure; decoys import, file size, code list needed |
| i1-4-a5317701.6 | rewritten | "hides" echoed; absurd decoys | Stem "embeds it in the pixels"; decoys an integrity check, a second layer of encryption |
| i1-4-a5317701.7 | rewritten | plan two "with a key" restated | Plan two "runs each number through AES"; key "Decryption cannot turn its values back" |
| i1-4-7f91bf9e.5 | rewritten | only two-step option | Decoys hash then hide, hide then encrypt the cover file; runner kept |
| i1-4-27320b93.2 | rewritten | "keeps no digits" restated; masked decoy excluded | That clause removed from the stem |
| i1-4-27320b93.7 | rewritten | only hedged key | Decoys "duties shift to the provider", "scope stays, audits may ease" |
| i1-4-27320b93.8 | rewritten | ok and denied read straight into the key | Decoys read the log as decryption (refunds had a key, reports lacked one) |
| i1-4-27320b93.9 | rewritten | "keeps no part of the original" restated | Clause removed; decoy B is now masking (hides part of a real value) |
| i1-4-95a8f79d.6 | rewritten | "filtered queries" echoed | "write their own queries"; decoy exports show real salaries |
| i1-4-95a8f79d.8 | rewritten | "no UNMASK" line printed the verdict | Grants shown as SQL (SELECT to both roles, UNMASK to billing); decoy "full address, as they may query it" |
| i1-4-6f84eadd.6 | rewritten | "could edit both" restated; key alone differed in form | Stem: write access to the whole drive; decoy "Little, since SHA-256 is outdated" and "unchanged since saved" |
| i1-4-78ec4275.8 | rewritten | visible repeat read as the key | Decoy "salts stored in plain text" (also visible, not a weakness); salts 8 hex characters |
| i1-4-4aba3000.2 | rewritten | only two-step option; "only" decoys | Decoys encrypt then hash, encrypt with own private key, sign with the auditor's public key |
| i1-4-4aba3000.3 | rewritten | everyday "nothing changed" | Ask what would have let the bank reject the copy; key timestamp or nonce |
| i1-4-4aba3000.7 | rewritten | "key compromise" restated; decoy excluded by the stem | Key "the proof of origin is gone"; decoys trust variants and "the CA itself is compromised" |

Still weak (narrows to two, not to the key): 75d0df84.2 ("full-disk" is the plain word for everything), 17771215.3,
17771215.6 and 17771215.7 (the key is everyday logic about key length; decoys are now plausible), a5317701.5 (values
staying readable follows from renaming columns), 415b3a42.2 (broadest vs narrowest). New decisions on the same card:
e6e8fe7f.8 now tests a legacy algorithm (3DES), 6b4f11cb.8 a mounted volume, ca308a3c.8 what callers receive,
bcc5302a.8 which tool keeps the record, 4aba3000.3 what stops a replay. No second reader has looked at these rewrites.

## Review fixes

The FAILs of [review A](2026-11-26-giveaway-review-1-4-a.md) (14) and [review B](2026-11-26-giveaway-review-1-4-b.md)
(13), applied as written except where noted, plus three shipped questions review A saw outside its half whose mark
pointed at the answer. Each rev raised by 1. Preview build: no problems, no C24 or C25 on these ids. Not committed,
stamps untouched; no second reader has looked at these changes yet.

| id | source | what changed |
|---|---|---|
| i1-4-e6e8fe7f.8 | A | New decision (stored vs sent): artifact, ask, whys, detail, explain as given, mark []. Also source moved to keyPoints / "Transport encryption" to match the new decision (not in the review). |
| i1-4-415b3a42.7 | A | Stem, option A and key why as given. Adapted: detail follows the stem; option A "Each notes folder can use a shorter key" (C10: "notes" only in the key); stem "a separate key" instead of "its own key" (re-read: "own" echoed the key's "owns"). |
| i1-4-ebd23241.3 | A | Options A and B now about the emailing, as given. |
| i1-4-17771215.6 | A | Options A and C replaced, D why without "the flaw is the theft", as given. |
| i1-4-bcc5302a.6 | A | Options B and C replaced, as given. |
| i1-4-bcc5302a.8 | A | New decision (grant a new service in the KMS), as given. Adapted: the scene sentence moved to the stem (C5: an ask starts with What/Which); key "Grant the service use of this key" (C10: "allowed" only in the key). |
| i1-4-75cb4b03.6 | A | Options as a 2x2 grid (pictures/template, enclave/OS), as given. |
| i1-4-75cb4b03.8 | A | Option C "A score of how close the match was"; mark [1, 2], as given. |
| i1-4-a5317701.5 | A | Fixed rearranging pattern scene, options, detail, explain as given. Adapted: ask "What is the weakness of relying on this alone?" (the old ask still ruled out B and C); key "...reveals all addresses" (C10). |
| i1-4-7f91bf9e.5 | A | Edge no longer says only encrypt-then-hide keeps content secret, as given. |
| i1-4-27320b93.2 | A | Stem shows a 20-character random token (keeps no card digits), restoring what round 3 settled, as given. |
| i1-4-27320b93.9 | A | Stem shows a random token, option B why, as given (restores the round 6 clause's meaning). |
| i1-4-78ec4275.8 | A | Mark [], ask "What weakness does this output show?", two more rows, key why names the rows, as given. |
| i1-4-4aba3000.7 | A | Stem says no trusted timestamp; C why and explain hedge timestamped signatures, as given. |
| i1-4-ad6185df.8 | B | Artifact shows sender, balance and signer instead of `verify = false`; options B, C why, D as given. Beyond the review: option C now "A validator signed the block with a bad key" (re-read: with A and B ruled out by comparing values, D was the only signing option). |
| i1-4-6739a71b.6 | B | Options B, C, D as given. |
| i1-4-6739a71b.8 | B | Line 3 shows block heights, mark [1, 3], option B "still pending", key why, detail, as given. |
| i1-4-e020c49f.2 | B | Stem lists two names, chain and dates; whys, key "The host name match", detail, explain, as given. |
| i1-4-f292beae.7 | B | Stem names responder and CRL point; four new options, as given. Adapted: key "Download the CA's CRL instead" (C10: "distribution" only in the key). |
| i1-4-f292beae.8 | B | Option C why no longer an absolute (unknown or unauthorized), as given. |
| i1-4-0222463a.5 | B | Ask adds "with the least setup"; C why corrected, as given. |
| i1-4-0222463a.6 | B | Key "The root was put in the trust store on purpose", as given. |
| i1-4-84899d00.5 | B | Stem gives the malicious update threat; A, B why, edge, detail, as given. |
| i1-4-84899d00.8 | B | Stem names the company kernel key; B why, as given. |
| i1-4-a0b65131.4 | B | Ask "What should the admin do?"; A and B start "Use it", as given. |
| i1-4-0efce9eb.7 | B | Option C a restricted false claim. Adapted: "The SAN key exposes only the first of its sites" (C10: "sites" only in the key). |
| i1-4-0efce9eb.8 | B | Subject line added, mark [0, 2, 3], key why, explain, as given. Adapted: the subject is CN=*.pinecrest.test, not the key's name (C9: printing booking.pinecrest.test gave the answer away); the key fits only that wildcard CN, so the lesson (clients ignore the CN) holds. |
| i1-4-17771215.8 | A (outside) | Mark [1, 2] (RSA-2048 and ECC 384-bit, the pair a knowing reader compares), not the key's line alone. |
| i1-4-1cd176a8.8 | A (outside) | Mark [0, 1] (both proposals to compare), not the line the key replaces alone. |
| i1-4-4aba3000.8 | A (outside) | The verdict line "signature invalid (digest mismatch)" replaced by two digest lines, "Digest (computed)" and "Digest (expected)", that differ; mark [3, 4]; detail, key why and C why follow. Neutral labels because C25 found "File digest" and "Signed digest" echoed the key. |

Still weak after the re-read (narrows to two or is the concept tested): 4aba3000.8 (two differing digests read as
"changed"), 84899d00.5 ("hardware" against a firmware update), 6739a71b.6 (B restates "admit" as permissioned),
ad6185df.8 (sender and signer differ on screen; the signature concept is what is tested).
