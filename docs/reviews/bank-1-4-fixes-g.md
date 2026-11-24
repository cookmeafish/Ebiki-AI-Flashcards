# Question bank 1.4, fixes for the oversight fact check

Date: 2026-11-24. Applies the rows of [oversight](bank-1-4-oversight.md) to
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. The table holds 18 rows (18 ids); all 18 were applied, each
`rev` up by one, written in our own words from the oversight's direction. Keys, `pick` and every option's `ok` are
unchanged (checked by the edit script); only #15 changed key text, as the row asks. A whole-file diff against the copy
taken before the edit shows only these 18 ids. Related: [fixes F](bank-1-4-fixes-f.md).

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The C10
warnings on these ids name stem words found only in WRONG options; none is a key tell. No dashes.

| # | id | change |
|---|---|---|
| 1 | 0208d295.4 | Key why, option C why and explain: no "only"; a public key encrypts for the owner or verifies, and cannot decrypt or sign. |
| 2 | f0f88c9f.1 | Option D why: longer for similar strength, much longer for RSA, about twice as long for ECC. |
| 3 | f0f88c9f.7 | Key why and explain: in TLS 1.3 the certificate key signs the handshake; the session key comes from ephemeral (EC)DHE. |
| 4 | 6b4f11cb.5 | Stem "encrypts every volume on each office PC's drive" (no "boot volume and system volume"); detail; A and B whys; explain. |
| 5 | 75941be9.7 | Ask and whys name "a full TLS 1.3 handshake with certificate authentication"; explain notes the pre-shared key modes. |
| 6 | 1cd176a8.6 | Explain: NIST withdrew DES and 3DES; MD5 set aside for uses that need collision resistance. |
| 7 | 1cd176a8.8 | Proposal 1 now uses DH group 14 (RFC 8247 keeps it), so 3DES and MD5 stay the only weak settings; keys unchanged; detail. |
| 8 | 17771215.6 | Option D why: "a plain hash uses no key". |
| 9 | 2c8a9b3f.3 | Stem and detail: "after repeated failures" (not "a few tries"). |
| 10 | 27320b93.2 | Explain: no card numbers in the stolen database; a token that can start a payment would still need guarding. |
| 11 | 27320b93.9 | Explain: the original cannot be worked out from a vault token; a payment-capable token still needs protecting. |
| 12 | 4b849629.8 | Options B and D whys name the entries (Harbor Issuing CA 3, vpn.harbor.example), not line numbers. |
| 13 | 4b849629.9 | Option A why: a CA "does not need" subscribers' private keys. |
| 14 | a0b65131.9 | Option D why: the CA "does not need" the private key and does not send one back. |
| 15 | 126fb5a6.3 | Key text "That the applicant controlled the domain name"; key why and explain: control of the name at issuance. |
| 16 | 87d6f423.5 | Runner why, key why, edge, explain: CBC needs an unpredictable as well as unique IV; random is one common way (or a unique value encrypted under the key); no claim that a counter suits CTR. |
| 17 | 87d6f423.6 | Option D why: neither adds work per guess like key stretching; a salt forces separate work per stored hash and defeats precomputed tables. |
| 18 | 87d6f423.7 | Key why and explain: every counter block unique across all messages under a key, so nonces are not reused and counter ranges do not overlap. |

## Unsure or not verified
- #7: I used group 14 because RFC 8247 lists it as a group to implement (MUST) while group 2 is SHOULD NOT; I did not
  reopen RFC 8247 this session, the statuses come from the oversight row and my reading of it.
- #16: the "unique value encrypted under the key" method comes from SP 800-38A Appendix C as I recall it; the source
  was not reopened this session. If a reviewer prefers, drop that clause and keep "for example a random value".
- #5: the claim that certificate authentication always means an (EC)DHE exchange in TLS 1.3 rests on RFC 8446 as cited
  by the oversight; not reopened this session.
- Not stamped and not re-solved.
