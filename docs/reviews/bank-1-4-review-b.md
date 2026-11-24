# Question bank 1.4, review B: pass 1 (accuracy, CONTESTED) and pass 3 (clarity, format), 23 cards

Reviewer B: an agent that wrote none of these questions and did no earlier review of them. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json` at commit 0613348 (230 questions on the cards i1-4-7f91bf9e,
27320b93, 95a8f79d, 6f84eadd, 78ec4275, 4aba3000, 34d63450, ad6185df, 6739a71b, e020c49f, 4b849629, 82dc7dfc, f292beae,
0222463a, 126fb5a6, 84899d00, a0b65131, 956c9c37, 78a01b95, 79529e36, 0efce9eb, 4487277e, 87d6f423). Each question was
read against all 470 questions of 1.4 and the stems of `bank/1-1.json`, `1-2.json` and `1-3.json` for shared scenes and
decisions, and against the other questions on its card for length and form tells. No question or stamp was edited and
`bank-stamp.mjs` was not run. Related: [plan](../plans/2026-11-16-exam-format-questions.md) (D2.1, B3, B4, style guide),
[blind solves](bank-1-4-p2.md), [1.3 review A](bank-1-3-review-a.md), [1.3 round 5](bank-1-3-round5.md).

Build (`node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`): exit 0. Every C10 warning on
these ids was read: each word sits in a wrong option as a lure and none is a key tell. Key length: the key is the
single longest option on at most 3 of 9 single-answer questions per card (7f91bf9e .0 .4 .8, by one or two letters),
so no length tell.

## Sources read this session
- Course cards in `public/careers/security-plus-sy0-701.json`: the 23 cards above.
- Chapter `public/careers/security-plus-sy0-701/knowledge/d1.md`, section 1.4: Perfect forward secrecy, Initialization
  vector, Steganography, Tokenization, Data masking, Encryption vs hashing vs encoding vs obfuscation, Hashing, Salting,
  Key stretching, HMAC, Digital signatures, Hash vs HMAC vs digital signature, Blockchain, Open public ledger, Digital
  certificates, CA and chain of trust, RA, CRL, OCSP and stapling, CRL vs OCSP vs stapling, Self-signed vs third-party,
  Root of trust, CSR generation, Wildcard certificates, SAN certificates.
- RFC 6960, https://www.rfc-editor.org/rfc/rfc6960.html: section 5 ("certificate-using systems could implement CRL
  processing logic as a fall-back position"; no other unreachable-responder behavior given), section 2.2 ("unknown"
  usually means "an unrecognized issuer that is not served by this responder").
- CA/Browser Forum ballot SC-063,
  https://cabforum.org/2023/07/14/ballot-sc063v4-make-ocsp-optional-require-crls-and-incentivize-automation/: OCSP made
  "optional for CAs", CRLs required (full or partitioned, published within 24 hours of a revocation). The page gives no
  effective date; the 15 March 2024 date comes from the chapter only.
- CA/Browser Forum ballot SC-081,
  https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/:
  reductions "starting in March 2026 and concluding in March 2029", "398 days to 47 days" (intermediate steps from the
  chapter).
- OWASP Password Storage Cheat Sheet, https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html:
  pepper "shared between stored passwords", stored "in secrets vaults or HSMs"; PBKDF2-HMAC-SHA256 600,000 iterations;
  Argon2id "the best choice"; PBKDF2 preferred where FIPS-140 validated implementations are required.
- Not read this session (no FAIL rests on them): NIST SP 800-38A/D, NIST IR 8202, RFC 5280, RFC 8446, RFC 9525, RFC
  6151. Questions citing them were checked against the chapter's statement of the same fact.

## Totals
| Result | Count |
|---|---|
| PASS on both passes | 188 |
| FAIL | 42 |
| of which pass 1 (accuracy, CONTESTED, time-bound fact) | 3 (6739a71b.5 contested, e020c49f.5 stale "now", e020c49f.6 edge absolute) |
| of which pass 3 only | 39 |
| fixes that drop a question | 6 (95a8f79d.2, 4aba3000.4, 0222463a.2, 126fb5a6.5, 0efce9eb.5; plus 79529e36.5 only drops its BEST) |

Cards left at 9 if the drops are applied: 95a8f79d, 4aba3000, 0222463a, 126fb5a6, 0efce9eb (5 drops; 79529e36.5 stays
as a plain question). Reason each time: the card and its chapter section hold no further fact that is not already
tested once on that card or on a neighboring card.

## Blind solver flags (verdicts)
- i1-4-6739a71b.5 (mine): FAIL, CONTESTED. The course's own blockchain card and chapter call a blockchain a ledger, so
  "Blockchain" fairly names the searched record. Rewritten as a plain question (row below).
- i1-4-82dc7dfc.7 (mine): facts correct, FAIL pass 3 (recall of a rule and date). Rewritten so the stem settles it: the
  CA stopped running OCSP, so the CRL is what remains.
- i1-4-f292beae.7 (mine): key matches RFC 6960 section 5, FAIL pass 3 (soft fail is real practice, so the answer
  rested on recalling the RFC wording). Rewritten with a stem requirement that forbids accepting unchecked certificates.
- i1-4-79e80afb.6, i1-4-a5317701.7, i1-4-9c84aaa9.6: not in this half (cards 79e80afb, a5317701, 9c84aaa9 belong to
  reviewer A's list); no verdict here.

## Patterns, most serious first
1. **Shared decisions** (23): the same deciding fact and answer asked twice, on one card or across cards and banks:
   7f91bf9e.7 vs .8; 27320b93.2 vs .5; 95a8f79d.2 vs .5 and .7 vs .0; 4aba3000.2 vs .5, .3 vs f0f88c9f.6, .4 vs
   0208d295.3, .7 vs i1-2-b6050128.6; ad6185df.2 vs .5 and .8 vs .3; 6739a71b.7 vs .2; e020c49f.8 vs .2; 82dc7dfc.2 vs
   08dbfa2e.3 and .6 vs f292beae.3; f292beae.6 vs .5; 0222463a.2 vs .8; 126fb5a6.5 vs .2 and .6 vs 4b849629.5;
   84899d00.8 vs .3; 956c9c37.8 vs .3; 78a01b95.2 vs .5 and .4 vs ebd23241.3; 0efce9eb.5 vs .2 and .7. Artifact copies
   of a scenario's identification count, as in the 1.3 reviews.
2. **No role in the scenario** (16; ad6185df.2, 78a01b95.2 and .4 also share a decision): the stem opens with an organization, device or thing instead of a person.
3. **BEST without a partly true reading** (1): 79529e36.5.
4. **Accuracy** (3): 6739a71b.5 contested; e020c49f.5 "200 days now" turns false on 15 March 2027; e020c49f.6 edge
   "only a CA-signed certificate" is not settled by the stem (registering keys by hand also works).
Coordination with reviewer A: 4aba3000.3, 4aba3000.4, 82dc7dfc.2 and 78a01b95.4 clash with questions on the other
half (f0f88c9f.6, 0208d295.3, 08dbfa2e.3, ebd23241.3). Only one side of each pair needs
to change; the fixes below change this side.

## Rows
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i1-4-7f91bf9e.0 | PASS | PASS | none | none |
| i1-4-7f91bf9e.1 | PASS | PASS | none | none |
| i1-4-7f91bf9e.2 | PASS | PASS | none | none |
| i1-4-7f91bf9e.3 | PASS | PASS | none | none |
| i1-4-7f91bf9e.4 | PASS | PASS | none | none |
| i1-4-7f91bf9e.5 | PASS | PASS | none | none |
| i1-4-7f91bf9e.6 | PASS | PASS | none | none |
| i1-4-7f91bf9e.7 | PASS | FAIL | Same deciding clue as the artifact .8 (two copies display the same but differ in size and SHA-256 digest, so steganography), which is also the chapter's example. Facts are right. | Rewrite on a network traffic cover (card: "cover image, audio, video or traffic"). stem: "A network analyst at a seed company sees a workstation send ordinary-looking web requests to an unknown site every few seconds. Unused header fields of each request carry pieces of a customer file." ask: "Which technique hides the file?" options: A* "Steganography" [i1-4-7f91bf9e] why "Pieces of a file tucked into unused fields of normal-looking requests hide that the file is leaving at all." / B "Encryption" [i1-4-e6e8fe7f] why "The requests read as ordinary traffic and nothing looks scrambled, so the content was hidden, not encrypted." / C "Tokenization" [i1-4-27320b93] why "Tokenization swaps stored values for substitutes in a business system. It does not hide data inside traffic." / D "Transport encryption" [i1-4-bc32a6d5] why "Transport encryption scrambles the whole connection. Here the requests look ordinary and carry hidden pieces." detail "Unused header fields of each request carry pieces of a customer file". explain "Network traffic can be a cover just like an image or audio clip: the requests look normal while they carry hidden data out." source {card: "keyPoints", chapter: "Steganography (hiding data inside other data)"}. runner/edge null. |
| i1-4-7f91bf9e.8 | PASS | PASS | none | none |
| i1-4-7f91bf9e.9 | PASS | PASS | none | none |
| i1-4-27320b93.0 | PASS | PASS | none | none |
| i1-4-27320b93.1 | PASS | PASS | none | none |
| i1-4-27320b93.2 | PASS | FAIL | Same decision as the BEST .5 (a system must not hold card numbers in any form, so tokenization beats storing them encrypted). Facts are right. | Rewrite as a breach outcome. stem: "A developer at a car wash chain learns that attackers copied the membership database. It held only vault tokens for members' cards, and the card vault is run by the payment provider." ask: "What did the attackers get for the cards?" options: A* "Values useless without the provider's vault" [i1-4-27320b93] why "A vault token has no mathematical link to the card number and turns back only through a lookup in the vault, which the attackers did not reach." / B "Card numbers they can decrypt once they find a key" [null] why "A vault token is not ciphertext, so no key turns it back into a card number." / C "Hashes they can crack with precomputed tables" [null] why "A vault token is not a hash of the card number, so there is nothing to crack." / D "Card numbers masked except the last digits" [i1-4-95a8f79d] why "Masking shows part of real numbers. The database held substitutes, not card numbers." detail "It held only vault tokens for members' cards". explain "Systems that hold only tokens hold nothing worth stealing; the real numbers stay in the vault, which is why the vault needs the strongest protection." source {card: "definition", chapter: "Tokenization (token vault, data obfuscation)"}. |
| i1-4-27320b93.3 | PASS | PASS | none | none |
| i1-4-27320b93.4 | PASS | PASS | none | none |
| i1-4-27320b93.5 | PASS | PASS | none | none |
| i1-4-27320b93.6 | PASS | PASS | none | none |
| i1-4-27320b93.7 | PASS | PASS | none | none |
| i1-4-27320b93.8 | PASS | PASS | none | none |
| i1-4-27320b93.9 | PASS | PASS | none | none |
| i1-4-95a8f79d.0 | PASS | PASS | none | none |
| i1-4-95a8f79d.1 | PASS | PASS | none | none |
| i1-4-95a8f79d.2 | PASS | FAIL | Same decision as the BEST .5 (one group sees the last digits, another keeps the full stored number, storage unchanged, so data masking). The card has no unused fact left for a tenth distinct decision once .7 is rewritten. | Drop .2 (card at 9; reason: every masking fact in the card and chapter is already tested once). If a refill is wanted, it must test a fact no other slot uses. |
| i1-4-95a8f79d.3 | PASS | PASS | none | none |
| i1-4-95a8f79d.4 | PASS | PASS | none | none |
| i1-4-95a8f79d.5 | PASS | PASS | none | none |
| i1-4-95a8f79d.6 | PASS | PASS | none | none |
| i1-4-95a8f79d.7 | PASS | FAIL | Same identification as the definition .0 (a card number shown as asterisks plus its last four digits). | Rewrite on a demo screen. stem: "A sales engineer at a customer portal vendor gives live demos from a real account. During demos, each customer's name and street address must show only its first character, with the rest hidden, while the stored records stay as they are." ask: "Which technique fits this request?" options: A "Tokenization" [i1-4-27320b93] why "Tokenization replaces the stored value with a substitute, and the stored records must stay as they are." / B* "Data masking" [i1-4-95a8f79d] why "A masking rule hides most characters on screen while the stored records stay unchanged." / C "Hashing" [i1-4-6f84eadd] why "A digest replaces the whole value with fixed-length output, so not even the first character would show." / D "Transport encryption" [i1-4-bc32a6d5] why "Encrypting the link protects data in transit. It does not change what the demo screen shows." detail "must show only its first character, with the rest hidden". explain "Masking hides part of a value on display so people see only what they need, here enough to follow a demo without exposing real customers." source {card: "definition", chapter: "Data masking (obfuscation of displayed data)"}. |
| i1-4-95a8f79d.8 | PASS | PASS | none | none |
| i1-4-95a8f79d.9 | PASS | PASS | none | none |
| i1-4-6f84eadd.0 | PASS | PASS | none | none |
| i1-4-6f84eadd.1 | PASS | PASS | none | none |
| i1-4-6f84eadd.2 | PASS | PASS | none | none |
| i1-4-6f84eadd.3 | PASS | PASS | none | none |
| i1-4-6f84eadd.4 | PASS | PASS | none | none |
| i1-4-6f84eadd.5 | PASS | PASS | none | none |
| i1-4-6f84eadd.6 | PASS | PASS | none | none |
| i1-4-6f84eadd.7 | PASS | PASS | none | none |
| i1-4-6f84eadd.8 | PASS | PASS | none | none |
| i1-4-6f84eadd.9 | PASS | PASS | none | none |
| i1-4-78ec4275.0 | PASS | PASS | none | none |
| i1-4-78ec4275.1 | PASS | PASS | none | none |
| i1-4-78ec4275.2 | PASS | PASS | none | none |
| i1-4-78ec4275.3 | PASS | PASS | none | none |
| i1-4-78ec4275.4 | PASS | PASS | none | none |
| i1-4-78ec4275.5 | PASS | PASS | none | none |
| i1-4-78ec4275.6 | PASS | PASS | none | none |
| i1-4-78ec4275.7 | PASS | PASS | none | none |
| i1-4-78ec4275.8 | PASS | PASS | none | none |
| i1-4-78ec4275.9 | PASS | PASS | none | none |
| i1-4-4aba3000.0 | PASS | PASS | none | none |
| i1-4-4aba3000.1 | PASS | PASS | none | none |
| i1-4-4aba3000.2 | PASS | FAIL | Same decision as the BEST .5 (verifiers must hold no shared secret, so a digital signature; the chapter's own scenario). | Rewrite on combining signing with encryption. stem: "A finance manager at a shipbuilder emails draft quarterly results to an outside auditor. Anyone who intercepts the email must not be able to read them, and the auditor must be able to prove the shipbuilder sent them." ask: "Which approach meets both requirements?" options: A* "Sign it, then encrypt it for the auditor" [i1-4-4aba3000] why "The signature proves the shipbuilder sent it unchanged, and encrypting with the auditor's public key keeps interceptors from reading it." / B "Sign it with the shipbuilder's private key only" [null] why "The signature proves origin, but the results stay readable to anyone who intercepts them." / C "Encrypt it with the auditor's public key only" [null] why "Interceptors cannot read it, but anyone can encrypt with a public key, so it proves nothing about the sender." / D "Attach a SHA-256 hash of the results" [i1-4-6f84eadd] why "A hash hides nothing and anyone can compute one, so it meets neither requirement." detail "the auditor must be able to prove the shipbuilder sent them". explain "A signature gives integrity, origin and non-repudiation but no confidentiality. Encrypting for the recipient adds secrecy, so the two are used together." source {card: "keyPoints", chapter: "Digital signatures"}. |
| i1-4-4aba3000.3 | PASS | FAIL | Same scene and decision as i1-4-f0f88c9f.6 in this bank (a procurement official at a local government needs proof a supplier or vendor approved something that it cannot deny later). | Rewrite on replay (chapter: NIST notes signatures give no protection against replay). stem: "A fraud analyst at a credit union finds that a business customer's signed transfer instruction was processed twice. An attacker captured the instruction and resent it, and the copy passed the signature check." ask: "Why did the resent copy pass the signature check?" options: A* "Nothing in it changed since signing" [i1-4-4aba3000] why "The copy is the same signed instruction, so it verifies. A signature shows integrity and origin, not that a message is new." / B "The attacker held the customer's private key" [null] why "No key was needed: the attacker resent the customer's own signed instruction unchanged." / C "The bank checked it with its own public key" [null] why "A check with the wrong key would fail. It passed because the signature is genuine." / D "Signing had encrypted the instruction" [null] why "Signing does not encrypt. The copy passed because it was never altered." detail "the copy passed the signature check". explain "Digital signatures give no protection against replay: a resent copy still verifies. Receivers catch repeats with a timestamp, sequence number or nonce." source {card: "keyPoints", chapter: "Digital signatures"}. |
| i1-4-4aba3000.4 | PASS | FAIL | Same scene and decision as i1-4-0208d295.3 (a partner signs a file or contract; which key confirms it came from the partner unchanged: the partner's public key). | Drop .4 (card at 9 with the rewrites of .2, .3 and .7; reason: "which key verifies" is already tested by .0 and by the public key card). If the other half drops 0208d295.3 instead, .4 may stay unchanged. |
| i1-4-4aba3000.5 | PASS | PASS | none | none |
| i1-4-4aba3000.6 | PASS | PASS | none | none |
| i1-4-4aba3000.7 | PASS | FAIL | Same decision as i1-2-b6050128.6 in bank/1-2.json (a signing key was copied, so a valid signature no longer proves who signed). | Rewrite on a revoked signer certificate. stem: "A systems engineer at a pharmacy chain checks a driver package before deployment. Its signature verifies against the file, but the signer's certificate was revoked last month for key compromise." ask: "What should the engineer conclude?" options: A* "Do not trust it; others may hold the key" [i1-4-4aba3000] why "After a key compromise an attacker may hold the private key, so even a signature that verifies no longer proves who signed." / B "Trust it, since the signature verifies" [null] why "Verifying shows the key signed it, but the revocation says that key may no longer be the signer's alone." / C "The file was changed after signing" [null] why "The signature verifies against the file, so it was not altered after signing." / D "The signature hides the driver's code" [null] why "A signature hides nothing; the driver's code is readable either way." detail "the signer's certificate was revoked last month for key compromise". explain "Trust in a signature rests on the private key staying private and on the certificate that ties the public key to the signer. A certificate revoked for key compromise breaks both." source {card: "keyPoints", chapter: "Digital signatures"}. |
| i1-4-4aba3000.8 | PASS | PASS | none | none |
| i1-4-4aba3000.9 | PASS | PASS | none | none |
| i1-4-34d63450.0 | PASS | PASS | none | none |
| i1-4-34d63450.1 | PASS | PASS | none | none |
| i1-4-34d63450.2 | PASS | PASS | none | none |
| i1-4-34d63450.3 | PASS | PASS | none | none |
| i1-4-34d63450.4 | PASS | PASS | none | none |
| i1-4-34d63450.5 | PASS | PASS | none | none |
| i1-4-34d63450.6 | PASS | PASS | none | none |
| i1-4-34d63450.7 | PASS | PASS | none | none |
| i1-4-34d63450.8 | PASS | PASS | none | none |
| i1-4-34d63450.9 | PASS | PASS | none | none |
| i1-4-ad6185df.0 | PASS | PASS | none | none |
| i1-4-ad6185df.1 | PASS | PASS | none | none |
| i1-4-ad6185df.2 | PASS | FAIL | (1) No role: "A consortium of farms, mills and bakeries wants". (2) Same decision as the BEST .5 (a shared record no single member controls and nobody can quietly alter, so a blockchain; the chapter's own scenario). | Rewrite on why later blocks matter (chapter step 6 and common confusions). stem: "A finance manager at an online furniture store accepts a cryptocurrency payment but ships the order only after several more blocks have been added on top of the block holding the payment." ask: "Why does the manager wait for those blocks?" options: A* "Each new block makes a rewrite harder" [i1-4-ad6185df] why "Changing the payment would mean redoing its block and every block on top of it, and the newest blocks are the easiest to replace." / B "The payment stays encrypted until then" [null] why "Blockchain data is not encrypted; the payment is visible at once." / C "Later blocks add the buyer's signature" [null] why "The buyer signed the transaction when sending it. Later blocks add no signature to it." / D "A bank approves each block first" [null] why "A public blockchain has no bank or central authority approving blocks." detail "only after several more blocks have been added on top". explain "The newest blocks can still be replaced by a longer competing chain. Every block added on top must also be redone to change the payment, so the risk falls as blocks pile up." source {card: "keyPoints", chapter: "Blockchain (hash-chained distributed ledger)"}. |
| i1-4-ad6185df.3 | PASS | PASS | none | none |
| i1-4-ad6185df.4 | PASS | PASS | none | none |
| i1-4-ad6185df.5 | PASS | FAIL | No role: "Three hospitals want a shared audit trail". Facts and BEST logic are fine. | stem only: "A privacy officer at one of three partner hospitals needs a shared audit trail of record access. No single hospital may control the trail, and any change to past entries must be evident to all three." Everything else unchanged (detail "No single hospital may control the trail" is still a substring). |
| i1-4-ad6185df.6 | PASS | PASS | none | none |
| i1-4-ad6185df.7 | PASS | PASS | none | none |
| i1-4-ad6185df.8 | PASS | FAIL | Same identification as .3 (a broken hash link between blocks is why validation fails), now as an artifact. | Rewrite the artifact on a transaction signature. artifact {type: "output", lines: ["Block 2210  hash=00b3...51fd", "Block 2211  prev_hash=00b3...51fd  (link ok)", "  tx 77c0...e1a  signature check: FAILED (does not match sender key)", "validator: block 2211 rejected"], mark: [2]}. ask: "Why did the validator reject block 2211?" options: A "Its previous hash does not match 2210" [null] why "The log shows the link to block 2210 matches." / B "It was encrypted with the wrong key" [null] why "Blocks are not encrypted; the failure is a signature check." / C "It was the newest block in the chain" [null] why "New blocks are added all the time; being newest is no reason to reject one." / D* "A transaction in it has an invalid signature" [i1-4-ad6185df] why "Users sign transactions with their private keys, and transaction 77c0...e1a failed that check, so the block holding it is rejected." stem unchanged. detail "  tx 77c0...e1a  signature check: FAILED (does not match sender key)". explain "Hash links tie the blocks together and digital signatures authorize the transactions inside them. A block is rejected if either check fails." source {card: "definition", chapter: "Blockchain (hash-chained distributed ledger)"}. |
| i1-4-ad6185df.9 | PASS | PASS | none | none |
| i1-4-6739a71b.0 | PASS | PASS | none | none |
| i1-4-6739a71b.1 | PASS | PASS | none | none |
| i1-4-6739a71b.2 | PASS | PASS | none | none |
| i1-4-6739a71b.3 | PASS | PASS | none | none |
| i1-4-6739a71b.4 | PASS | PASS | none | none |
| i1-4-6739a71b.5 | FAIL | FAIL | CONTESTED (the blind solver's flag). The course's own card i1-4-ad6185df defines a blockchain as "A distributed ledger of records", and the chapter opens "A blockchain is a shared digital ledger", so "Blockchain" fairly names the record the auditors search. The runner cannot be a partly true option when the course itself calls it the record. | Rewrite as a plain question (word "", no partly, runner null, edge null) on what the ledger does not show (chapter: "amounts and addresses are visible to all, even if real names are not attached"). stem: "An HR manager at a design studio plans to pay freelancers in a cryptocurrency recorded on an open public ledger, and asks what outsiders will be able to see about each payment." ask: "Which statement is accurate?" options: A "Nothing, since the ledger encrypts payments" [null] why "An open public ledger gives no confidentiality; payments are visible to anyone." / B "Each freelancer's legal name and amount" [null] why "The ledger shows addresses and amounts, not legal names." / C "Only the studio's bank can see them" [null] why "No bank holds the record; every participant has a copy anyone can read." / D* "Amounts and addresses, but not names" [i1-4-6739a71b] why "Anyone can read each transfer's amount and addresses, while real names are not part of the record." detail "what outsiders will be able to see about each payment". explain "An open public ledger is transparent: amounts and addresses are visible to everyone, even though real names are not attached to them." source {card: "keyPoints", chapter: "Open public ledger"}. |
| i1-4-6739a71b.6 | PASS | FAIL | No role: "A group of banks runs a permissioned blockchain". | stem only: "A risk officer at one of five banks that run a shared permissioned blockchain notes that only member banks can read the entries." Everything else unchanged (detail "only member banks can read the entries" is still a substring). |
| i1-4-6739a71b.7 | PASS | FAIL | Same decision as .2 (check a payment in the ledger instead of trusting one keeper such as the charity, a bank or the processor). | Rewrite on a false entry (chapter: "a false entry would be rejected by the other copies"). stem: "A node operator at a payments startup edits its own copy of the ledger to show an extra incoming transfer, then broadcasts the change to the network." ask: "What happens to the edited entry?" options: A* "Other nodes reject it against their copies" [i1-4-6739a71b] why "Every node holds the whole ledger and checks new entries against it, so a transfer that never happened is rejected." / B "It spreads to every copy at once" [null] why "Nodes check entries before accepting them; a false one does not spread." / C "Only a bank can remove it later" [null] why "No bank keeps the ledger. The other nodes reject the entry themselves." / D "It stays hidden from the other nodes" [null] why "Nothing on an open public ledger is hidden; the broadcast entry is seen and checked." detail "edits its own copy of the ledger to show an extra incoming transfer". explain "Because every participant holds and checks the same record, one party cannot slip in a false entry, which is how the ledger serves integrity." source {card: "keyPoints", chapter: "Open public ledger"}. |
| i1-4-6739a71b.8 | PASS | PASS | none | none |
| i1-4-6739a71b.9 | PASS | PASS | none | none |
| i1-4-e020c49f.0 | PASS | PASS | none | none |
| i1-4-e020c49f.1 | PASS | PASS | none | none |
| i1-4-e020c49f.2 | PASS | PASS | none | none |
| i1-4-e020c49f.3 | PASS | PASS | none | none |
| i1-4-e020c49f.4 | PASS | PASS | none | none |
| i1-4-e020c49f.5 | FAIL | PASS | Time-bound fact that will turn false: "to 200 days now" holds only from 15 March 2026 until 15 March 2027, when the maximum falls to 100 days (chapter, Digital certificates common confusions; CA/Browser Forum ballot SC-081 page: reductions "starting in March 2026 and concluding in March 2029", "398 days to 47 days"). | stem only: "A platform lead at a ticketing company learns that the CA/Browser Forum is cutting the maximum lifetime of public TLS certificates in steps, down to 47 days by 2029." Everything else unchanged (detail "to 47 days by 2029" stays a substring: "down to 47 days by 2029"). |
| i1-4-e020c49f.6 | FAIL | FAIL | The edge says "only a CA-signed certificate binds that key to the sensor's identity", but nothing in the stem rules out registering each sensor's public key on the server by hand, which also lets the server trust that a key belongs to a sensor. The runner's why ("nothing vouches for which sensor owns it") is then not settled by the stem. | Add the deciding detail. stem: "A network architect at a factory wants each sensor to prove its identity to the control server with a public key that the server can trust as belonging to that sensor. New sensors are added every week, and nobody may enter sensor keys on the server by hand." detail "nobody may enter sensor keys on the server by hand". runner 0 why: "A key pair proves possession of a key, but the server would need each new key entered by hand to know which sensor owns it." edge: "A bare key pair would need every new key registered by hand. A CA-signed certificate lets the server trust any sensor key the CA vouched for." Options, key and explain unchanged. |
| i1-4-e020c49f.7 | PASS | FAIL | No role: "A browser at a law firm rejects a site". | stem only: "A help desk technician at a law firm finds that browsers reject a site whose certificate was issued by an intermediate CA. The site's server does not send that intermediate certificate, and the browsers do not have it." Everything else unchanged. |
| i1-4-e020c49f.8 | PASS | FAIL | Same decision as .2 (the name connected to is not on the certificate, so the name check fails), now as an artifact. | Rewrite the artifact on the not before date (card: validity dates; .3 already covers expiry). stem: "A web administrator at a hospital network installs a new certificate on the patient portal server, and browsers reject it the same day." artifact {type: "output", lines: ["Subject    : CN=portal.ridgeline.example", "Issuer     : CN=Ridgeline Issuing CA 1", "Not Before : 2027-03-01", "Not After  : 2027-09-01", "SAN        : DNS:portal.ridgeline.example", "Checked on : 2027-02-14"], mark: [2, 5]}. ask: "Why do browsers reject this certificate?" options: A "It has expired" [null] why "The not after date, 2027-09-01, is still months away." / B "The name does not match the portal" [null] why "The subject and SAN both name portal.ridgeline.example." / C "It is self-signed" [null] why "The issuer is a separate issuing CA, not the subject itself." / D* "It is not yet valid" [i1-4-e020c49f] why "It was checked on 2027-02-14, before its not before date of 2027-03-01, so it is not valid yet." detail "Not Before : 2027-03-01". explain "A certificate is valid only between its not before and not after dates. Used before its start date, it is rejected until that date arrives." source {card: "definition", chapter: "Digital certificates (X.509)"}. |
| i1-4-e020c49f.9 | PASS | PASS | none | none |
| i1-4-4b849629.0 | PASS | PASS | none | none |
| i1-4-4b849629.1 | PASS | PASS | none | none |
| i1-4-4b849629.2 | PASS | PASS | none | none |
| i1-4-4b849629.3 | PASS | PASS | none | none |
| i1-4-4b849629.4 | PASS | PASS | none | none |
| i1-4-4b849629.5 | PASS | FAIL | No role: "A hospital group sets requirements". | stem only: "A PKI lead at a hospital group sets requirements for certificates on its own servers and devices:" Everything else unchanged. |
| i1-4-4b849629.6 | PASS | PASS | none | none |
| i1-4-4b849629.7 | PASS | PASS | none | none |
| i1-4-4b849629.8 | PASS | PASS | none | none |
| i1-4-4b849629.9 | PASS | PASS | none | none |
| i1-4-82dc7dfc.0 | PASS | PASS | none | none |
| i1-4-82dc7dfc.1 | PASS | PASS | none | none |
| i1-4-82dc7dfc.2 | PASS | FAIL | Same decision as i1-4-08dbfa2e.3 in this bank (a private key leaked or was copied, so the certificate is revoked and the key pair replaced); also the chapter's own scenario. | Rewrite on an expired entry leaving the list (chapter: CRLs list "every revoked, unexpired certificate"; RFC 5280 lets an entry go once the certificate's validity has passed). stem: "A PKI administrator at a broadcaster notices that a certificate revoked last year no longer appears on the newest CRL. The certificate's not after date passed last month." ask: "Why is it no longer listed?" options: A "The revocation was cancelled by the CA" [null] why "Nothing points to a cancelled revocation. The certificate expired, and expired certificates are rejected anyway." / B "The CRL download was incomplete" [null] why "A damaged list would fail its signature check; nothing says the download failed." / C* "Expired certificates need no CRL entry" [i1-4-82dc7dfc] why "A CRL lists revoked certificates that have not yet expired. Once this one expired, clients reject it on its dates alone." / D "The CA's signature on the list expired" [null] why "A list's freshness comes from its update times, and it has nothing to do with one entry leaving." detail "The certificate's not after date passed last month". explain "CRLs list revoked certificates that are still within their validity dates. After expiry, the dates alone make clients reject the certificate, so its entry can leave the list." source {card: "definition", chapter: "Certificate revocation list (CRL)"}. |
| i1-4-82dc7dfc.3 | PASS | PASS | none | none |
| i1-4-82dc7dfc.4 | PASS | PASS | none | none |
| i1-4-82dc7dfc.5 | PASS | FAIL | No role: "Field tablets at a mining company must check". | stem only: "An IT lead at a mining company sets up field tablets that must check the certificates on signed work orders. The tablets are offline all day and connect to the network only once each night." Everything else unchanged. |
| i1-4-82dc7dfc.6 | PASS | FAIL | Same decision as i1-4-f292beae.3 (a client cannot afford a large list download, so OCSP), and it keys the OCSP card. | Rewrite on a CRL-side remedy (chapter: "CAs may split them into partitions"; CA/Browser Forum ballot SC-063 also names partitioned CRLs). stem: "A PKI engineer at a mobile parking company runs an internal CA whose CRL has grown to several megabytes because many unexpired certificates were revoked. Clients must keep checking a revocation list, but each download must shrink." ask: "Which change meets this need?" options: A* "Splitting the CRL into partitions" [i1-4-82dc7dfc] why "Each partition lists only part of the revoked certificates, so a client downloads a smaller signed list that covers its certificate." / B "OCSP queries for each certificate" [i1-4-f292beae] why "OCSP is lighter, but the stem requires clients to keep checking a list." / C "Downloading the CRL more often" [null] why "More frequent downloads of a large list increase the traffic." / D "Longer certificate lifetimes" [null] why "Longer lifetimes keep revoked certificates on lists longer, so lists grow." detail "Clients must keep checking a revocation list, but each download must shrink". explain "A CRL lists every revoked, unexpired certificate, so it grows. Splitting it into partitions keeps each signed list a client downloads small." source {card: "keyPoints", chapter: "Certificate revocation list (CRL)"}. |
| i1-4-82dc7dfc.7 | PASS | FAIL | Blind solver flag. The fact is right (chapter; CA/Browser Forum ballot SC-063 page: OCSP made "optional for CAs", new CRL rules; the March 2024 date is the chapter's, the ballot page gives none), but the question is pure recall of a rule and its date, and the solver saw two answers. | Rewrite so the stem settles it. stem: "A systems engineer at a hiking gear retailer learns that the public CA behind the retailer's website has stopped running its OCSP service." ask: "Which revocation check can clients still use for this CA's certificates?" options: A "OCSP queries to the CA" [i1-4-f292beae] why "The CA no longer runs an OCSP service, so there is no responder to ask." / B "OCSP stapling on the server" [i1-4-f292beae] why "Stapling delivers an OCSP response, and with no responder the server has nothing to staple." / C* "The CA's CRL" [i1-4-82dc7dfc] why "The CA still publishes its signed revocation list, which clients can download and check." / D "Key escrow records" [i1-4-6f2d42bd] why "Key escrow is about recovering keys, not revocation." detail "has stopped running its OCSP service". explain "With no OCSP responder, neither a direct query nor stapling has an answer to give. The CRL remains; since March 2024 public TLS CAs must publish CRLs, while OCSP is optional." source {card: "keyPoints", chapter: "Certificate revocation list (CRL)"}. |
| i1-4-82dc7dfc.8 | PASS | PASS | none | none |
| i1-4-82dc7dfc.9 | PASS | PASS | none | none |
| i1-4-f292beae.0 | PASS | PASS | none | none |
| i1-4-f292beae.1 | PASS | PASS | none | none |
| i1-4-f292beae.2 | PASS | PASS | none | none |
| i1-4-f292beae.3 | PASS | FAIL | No role: "A payment terminal at a ferry operator must learn". | stem only: "A payments engineer at a ferry operator configures card terminals that must learn within seconds whether a server certificate was revoked. The terminals cannot download large files." detail "The terminals cannot download large files" (was "The terminal cannot download large files"). Everything else unchanged. |
| i1-4-f292beae.4 | PASS | PASS | none | none |
| i1-4-f292beae.5 | PASS | PASS | none | none |
| i1-4-f292beae.6 | PASS | FAIL | Same decision as the BEST .5 (browsers must not contact the CA, here for privacy, so OCSP stapling); .9 repeats the same benefits. | Rewrite on the request nonce (chapter: "an optional nonce guards against replayed answers"; RFC 6960 section 4.4.1). stem: "A security architect at a health insurer worries that an attacker on the network could replay an old OCSP response saying good for a certificate that has since been revoked." ask: "Which optional part of an OCSP request guards against this?" options: A "The certificate's serial number" [null] why "The serial number names the certificate asked about; an old response for it carries the same serial." / B* "A nonce the response must echo" [i1-4-f292beae] why "The responder copies the request's nonce into its signed answer, so an old answer cannot match a new request." / C "The responder address from the certificate" [null] why "The address says where to ask. It does not tell a fresh answer from an old one." / D "The requester's own certificate" [null] why "Naming the requester does not make a replayed answer detectable." detail "replay an old OCSP response saying good". explain "An OCSP request may carry a nonce that the responder echoes in its signed response, which ties each answer to one request. Responses also carry times showing how fresh they are." source {card: "definition", chapter: "Online Certificate Status Protocol (OCSP) and OCSP stapling"}. |
| i1-4-f292beae.7 | PASS | FAIL | Blind solver flag. The key matches RFC 6960 section 5 ("certificate-using systems could implement CRL processing logic as a fall-back position"), but real clients often soft fail (accept unchecked), so the answer rests on recalling what the RFC text names, and a solver saw two answers. | Rewrite with a requirement that rules out the soft fail. stem: "A developer at a freight broker builds a client that checks server certificates with OCSP. The client must never accept a certificate whose revocation status it could not check, and the CA also publishes a CRL." ask: "What should the client do when the OCSP responder cannot be reached?" options: A "Accept the certificate as good" [null] why "That is a soft fail: the certificate would be accepted unchecked, which the stem forbids." / B* "Check the CA's CRL instead" [i1-4-82dc7dfc] why "RFC 6960 names CRL processing as the fallback, and the CA publishes one, so the status still gets checked." / C "Generate a new key pair" [null] why "A new key pair has nothing to do with checking another party's certificate." / D "Send a new CSR to the CA" [null] why "A CSR requests a certificate; it does not check one." detail "must never accept a certificate whose revocation status it could not check". explain "When the responder is down, a client that may not accept unchecked certificates falls back to the CA's CRL, as RFC 6960 suggests." source unchanged. |
| i1-4-f292beae.8 | PASS | PASS | none | none |
| i1-4-f292beae.9 | PASS | PASS | none | none |
| i1-4-0222463a.0 | PASS | PASS | none | none |
| i1-4-0222463a.1 | PASS | PASS | none | none |
| i1-4-0222463a.2 | PASS | FAIL | Same identification as the artifact .8 (issuer equals subject and the browser reports an untrusted issuer, so self-signed); also the chapter's example. | Drop .2 (card at 9; reason: every self-signed fact in the card and chapter is already tested once; .8 keeps the identification as the artifact slot). |
| i1-4-0222463a.3 | PASS | FAIL | No role: "Staff at a credit union have learned". | stem only: "A security awareness lead at a credit union finds that staff have learned to click through certificate warnings on several internal sites that use self-signed certificates." Everything else unchanged. |
| i1-4-0222463a.4 | PASS | PASS | none | none |
| i1-4-0222463a.5 | PASS | PASS | none | none |
| i1-4-0222463a.6 | PASS | PASS | none | none |
| i1-4-0222463a.7 | PASS | PASS | none | none |
| i1-4-0222463a.8 | PASS | PASS | none | none |
| i1-4-0222463a.9 | PASS | PASS | none | none |
| i1-4-126fb5a6.0 | PASS | PASS | none | none |
| i1-4-126fb5a6.1 | PASS | PASS | none | none |
| i1-4-126fb5a6.2 | PASS | PASS | none | none |
| i1-4-126fb5a6.3 | PASS | PASS | none | none |
| i1-4-126fb5a6.4 | PASS | PASS | none | none |
| i1-4-126fb5a6.5 | PASS | FAIL | Same decision as .2 (outsiders must trust the certificate with no setup, so a public CA's certificate; internal CA and self-signed fail). | Drop .5 (card at 9; reason: the card's remaining facts are tested by .0 to .4 and .6 to .9). |
| i1-4-126fb5a6.6 | PASS | FAIL | Same decision as i1-4-4b849629.5 (internal servers used only by managed devices, no per-certificate fee, so an internal CA), and it keys the CA card. | Rewrite on the public CA's validation step (chapter table: "Validation by the CA needed"; CA card example: a CA "validates a company's domain"). stem: "A web administrator at a garden tool store orders a certificate from a public CA. Before issuing it, the CA asks the administrator to publish a value it supplies in a DNS record of the store's domain." ask: "What is the CA checking with this step?" options: A "That the store's site is free of malware" [null] why "The step touches only DNS; a CA does not scan the site for malware." / B "That the private key is in the request" [null] why "The private key never goes to the CA; the request carries only the public key." / C* "That the requester controls the domain" [i1-4-126fb5a6] why "Only someone who controls the domain can publish the CA's value in its DNS, which is what a public CA confirms before signing." / D "That the certificate is not revoked" [null] why "Nothing has been issued yet, so there is nothing to revoke." detail "publish a value it supplies in a DNS record of the store's domain". explain "A public CA validates the requester before signing, at least control of the domain name. Publishing a CA-supplied value in DNS is one common way to prove it." source {card: "definition", chapter: "Self-signed vs third-party (public CA) certificates"}. |
| i1-4-126fb5a6.7 | PASS | PASS | none | none |
| i1-4-126fb5a6.8 | PASS | PASS | none | none |
| i1-4-126fb5a6.9 | PASS | PASS | none | none |
| i1-4-84899d00.0 | PASS | PASS | none | none |
| i1-4-84899d00.1 | PASS | PASS | none | none |
| i1-4-84899d00.2 | PASS | FAIL | No role: "A mobile banking app at a credit union accepts". | stem only: "A mobile developer at a credit union confirms that the banking app accepts the bank server's certificate only because the chain ends at a certificate already built into the phone's certificate store." Everything else unchanged. |
| i1-4-84899d00.3 | PASS | PASS | none | none |
| i1-4-84899d00.4 | PASS | PASS | none | none |
| i1-4-84899d00.5 | PASS | FAIL | No role ("A smart lock maker wants"), and "A smart lock maker" is already the organization of i1-4-17771215.4. | stem only: "A firmware lead at a garage door opener maker wants each opener to verify its firmware at startup using keys that no software can change." Everything else unchanged. |
| i1-4-84899d00.6 | PASS | PASS | none | none |
| i1-4-84899d00.7 | PASS | PASS | none | none |
| i1-4-84899d00.8 | PASS | FAIL | Same identification as .3 (read-only code in a chip verifies the boot loader, so it is the root of trust), now as an artifact. | Rewrite the artifact on a broken link in the chain. artifact {type: "log", lines: ["[boot] chip boot code: fused at manufacture, read only", "[boot] chip boot code: verifying bootloader signature ... ok", "[boot] bootloader: verifying kernel signature ... FAILED", "[boot] halted: untrusted kernel"], mark: [2, 3]}. ask: "What does the log show?" options: A "The chip's boot code was altered" [null] why "The chip code is read only and verified the bootloader without error." / B "The bootloader failed its check" [null] why "The bootloader's signature check passed; the failure is at the next stage." / C* "The verified bootloader rejected the kernel" [i1-4-84899d00] why "Each stage checks the next. The bootloader, already verified from the root, found the kernel's signature bad and stopped the boot." / D "The drivers loaded before the kernel" [null] why "The log stops at the kernel; no driver was loaded." stem unchanged. detail "[boot] bootloader: verifying kernel signature ... FAILED". explain "Trust flows from the read-only root through each verified stage. A stage that fails its check breaks the chain, so the device refuses to boot it." source {card: "keyPoints", chapter: "Root of trust"}. |
| i1-4-84899d00.9 | PASS | PASS | none | none |
| i1-4-a0b65131.0 | PASS | PASS | none | none |
| i1-4-a0b65131.1 | PASS | PASS | none | none |
| i1-4-a0b65131.2 | PASS | PASS | none | none |
| i1-4-a0b65131.3 | PASS | PASS | none | none |
| i1-4-a0b65131.4 | PASS | PASS | none | none |
| i1-4-a0b65131.5 | PASS | PASS | none | none |
| i1-4-a0b65131.6 | PASS | PASS | none | none |
| i1-4-a0b65131.7 | PASS | PASS | none | none |
| i1-4-a0b65131.8 | PASS | PASS | none | none |
| i1-4-a0b65131.9 | PASS | PASS | none | none |
| i1-4-956c9c37.0 | PASS | PASS | none | none |
| i1-4-956c9c37.1 | PASS | PASS | none | none |
| i1-4-956c9c37.2 | PASS | PASS | none | none |
| i1-4-956c9c37.3 | PASS | PASS | none | none |
| i1-4-956c9c37.4 | PASS | PASS | none | none |
| i1-4-956c9c37.5 | PASS | FAIL | No role: "An events company creates a new site". | stem only: "A web administrator at an events company creates a new site one level under events.cedar.test for each conference, often at short notice. One certificate must cover each new site without being reissued." Everything else unchanged. |
| i1-4-956c9c37.6 | PASS | PASS | none | none |
| i1-4-956c9c37.7 | PASS | PASS | none | none |
| i1-4-956c9c37.8 | PASS | FAIL | Same decision as .3 (a name two levels deep does not match a one-level wildcard), now as an artifact. | Rewrite the marked check on another domain (card: "any single-level subdomain of that domain"). artifact lines: ["certificate SAN: DNS:*.maple.test", "check www.maple.test     : match", "check www.maple.example  : ?", "check shop.maple.test    : match"], mark [2]. options: A "Match; the www label fits the asterisk" [null] why "The asterisk replaces one label under maple.test only, and maple.example is a different domain." / B "Match; the names start the same" [null] why "Names are matched label by label to the end, and the domain differs." / C "No match; www is never covered" [null] why "www.maple.test matched above; the domain is the problem." / D* "No match; it is in another domain" [i1-4-956c9c37] why "*.maple.test covers one-label names under maple.test only, and www.maple.example belongs to another domain." detail "check www.maple.example  : ?". explain "A wildcard covers single-level subdomains of its one domain. A name in another domain needs its own entry, for example a SAN certificate." Stem, ask and source unchanged. |
| i1-4-956c9c37.9 | PASS | PASS | none | none |
| i1-4-78a01b95.0 | PASS | PASS | none | none |
| i1-4-78a01b95.1 | PASS | PASS | none | none |
| i1-4-78a01b95.2 | PASS | FAIL | (1) No role: "A payment provider sends webhooks". (2) Same decision as the BEST .5 (two parties already share a secret and need integrity and origin, so HMAC). | Rewrite on how the receiver checks a tag (chapter steps 4 and 5). stem: "A developer at a ticket seller receives webhooks from a payment provider. Each webhook carries an HMAC-SHA-256 tag made with a secret the two companies share." ask: "What must the ticket seller's server do to check a webhook?" options: A "Verify the tag with the provider's public key" [null] why "That is how a digital signature is checked. An HMAC uses the shared secret, not a key pair." / B "Decrypt the tag to read the webhook" [null] why "An HMAC tag is not ciphertext; it is recomputed and compared, never decrypted." / C "Hash the webhook alone and compare" [null] why "Without the key the result would not match the tag, and a plain hash proves nothing about origin." / D* "Recompute the tag with the shared key" [i1-4-78a01b95] why "The server runs HMAC over the received webhook with the shared key; a match shows it is unchanged and came from a key holder." detail "made with a secret the two companies share". explain "The receiver recomputes the HMAC over the message with the same key and compares it with the tag sent. A mismatch means the message changed or the sender lacked the key." source {card: "example", chapter: "HMAC (hash-based message authentication code)"}. |
| i1-4-78a01b95.3 | PASS | PASS | none | none |
| i1-4-78a01b95.4 | PASS | FAIL | (1) No role: "Two banks protect payment instructions". (2) Same decision as i1-4-ebd23241.3 in this bank (two parties share one key; one denies a message; either could have made it). | Rewrite on HMAC-MD5 (chapter: "RFC 6151 notes HMAC-MD5 is not urgently broken as a MAC but should not be chosen for new designs"). stem: "A developer at a mortgage servicer finds a legacy partner API that tags requests with HMAC-MD5. A colleague says that because MD5 is broken for collisions, attackers can forge these tags today." ask: "Which assessment is accurate?" options: A "Tags can be forged today; shut it down" [null] why "RFC 6151 finds no practical forgery of HMAC-MD5 from the MD5 collision attacks." / B "MD5 makes the HMAC encrypt the message" [null] why "No hash choice gives an HMAC confidentiality." / C* "Not urgently broken; avoid it in new designs" [i1-4-78a01b95] why "Collision attacks on MD5 do not make HMAC-MD5 practically forgeable, but new designs should use a current hash such as SHA-256." / D "The hash inside an HMAC never matters" [null] why "The hash does matter, which is why HMAC-SHA-256 is the usual choice for new work." detail "attackers can forge these tags today". explain "RFC 6151 says known MD5 weaknesses do not make HMAC-MD5 practically forgeable, yet it should not be chosen for new designs; HMAC-SHA-256 is the usual choice." source {card: "keyPoints", chapter: "HMAC (hash-based message authentication code)"}. If the other half rewrites ebd23241.3 instead, keep .4 and change only its stem to "A dispute analyst at one of two banks that tag payment instructions with an HMAC under a shared key finds that the other bank denies sending a particular instruction." (detail then "denies sending a particular instruction"). |
| i1-4-78a01b95.5 | PASS | FAIL | No role: "Sensors at a water utility send". | stem only: "An engineer at a water utility designs checks for sensors that send thousands of readings per second to one control server. Each reading must prove it is unaltered and came from a sensor. The sensors and server already share a secret, and checks must be fast." Everything else unchanged. |
| i1-4-78a01b95.6 | PASS | PASS | none | none |
| i1-4-78a01b95.7 | PASS | PASS | none | none |
| i1-4-78a01b95.8 | PASS | PASS | none | none |
| i1-4-78a01b95.9 | PASS | PASS | none | none |
| i1-4-79529e36.0 | PASS | PASS | none | none |
| i1-4-79529e36.1 | PASS | PASS | none | none |
| i1-4-79529e36.2 | PASS | PASS | none | none |
| i1-4-79529e36.3 | PASS | PASS | none | none |
| i1-4-79529e36.4 | PASS | PASS | none | none |
| i1-4-79529e36.5 | PASS | FAIL | BEST without a partly true option: the stem has one requirement (recorded sessions safe after a later key leak) and static RSA with AES-GCM fails it completely; the strong cipher is not something the stem asks for, so the partly flag and runner are forced (the 1.3 pattern d3624c41.4). | Drop BEST: word "", ask "Which configuration meets this requirement?", remove partly from option 0, runner null, edge null. Stem, options, why lines and explain unchanged. |
| i1-4-79529e36.6 | PASS | PASS | none | none |
| i1-4-79529e36.7 | PASS | PASS | none | none |
| i1-4-79529e36.8 | PASS | PASS | none | none |
| i1-4-79529e36.9 | PASS | PASS | none | none |
| i1-4-0efce9eb.0 | PASS | PASS | none | none |
| i1-4-0efce9eb.1 | PASS | PASS | none | none |
| i1-4-0efce9eb.2 | PASS | PASS | none | none |
| i1-4-0efce9eb.3 | PASS | FAIL | No role: "A SAN certificate at a dental chain lists". | stem only: "A web administrator at a dental chain manages a SAN certificate that lists three clinic websites. A fourth clinic website opens next week under a new name." Everything else unchanged. |
| i1-4-0efce9eb.4 | PASS | PASS | none | none |
| i1-4-0efce9eb.5 | PASS | FAIL | Same decision as .2 (exactly these names across two domains and no others, so SAN over a wildcard), and its deciding detail (a stolen key exposes no other names) is .7's decision. | Drop .5 (card at 9; reason: the SAN facts are tested once each by .0 to .4 and .6 to .9). |
| i1-4-0efce9eb.6 | PASS | PASS | none | none |
| i1-4-0efce9eb.7 | PASS | PASS | none | none |
| i1-4-0efce9eb.8 | PASS | PASS | none | none |
| i1-4-0efce9eb.9 | PASS | PASS | none | none |
| i1-4-4487277e.0 | PASS | PASS | none | none |
| i1-4-4487277e.1 | PASS | PASS | none | none |
| i1-4-4487277e.2 | PASS | PASS | none | none |
| i1-4-4487277e.3 | PASS | PASS | none | none |
| i1-4-4487277e.4 | PASS | FAIL | No role: "A university automates student certificates". | stem only: "An identity engineer at a university automates student certificates: a web service confirms each student's enrollment status, then forwards valid requests to the university's CA." Everything else unchanged. |
| i1-4-4487277e.5 | PASS | PASS | none | none |
| i1-4-4487277e.6 | PASS | PASS | none | none |
| i1-4-4487277e.7 | PASS | PASS | none | none |
| i1-4-4487277e.8 | PASS | PASS | none | none |
| i1-4-4487277e.9 | PASS | PASS | none | none |
| i1-4-87d6f423.0 | PASS | PASS | none | none |
| i1-4-87d6f423.1 | PASS | PASS | none | none |
| i1-4-87d6f423.2 | PASS | PASS | none | none |
| i1-4-87d6f423.3 | PASS | PASS | none | none |
| i1-4-87d6f423.4 | PASS | PASS | none | none |
| i1-4-87d6f423.5 | PASS | PASS | none | none |
| i1-4-87d6f423.6 | PASS | PASS | none | none |
| i1-4-87d6f423.7 | PASS | PASS | none | none |
| i1-4-87d6f423.8 | PASS | PASS | none | none |
| i1-4-87d6f423.9 | PASS | PASS | none | none |
