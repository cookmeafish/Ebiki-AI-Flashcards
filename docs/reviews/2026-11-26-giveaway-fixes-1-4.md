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
