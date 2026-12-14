# Bank 3.3 pilot review B (passes 1, 2b, 4)

Reviewer: independent reviewer B, 2026-12-14. Input: scratch src33/bank/3-3.json (95 questions). Nothing in the bank was edited.

## Totals
Questions: 95. Pass 1 and pass 4 both PASS: 89. FAIL in pass 1 or pass 4: 6 (pass 1 FAIL: 4, pass 4 FAIL: 6).
BEST/MOST questions: 4. Second blind solve agreed with the key on 4 of 4; 2 of them carry a flag (one guess with two could fit, one two could fit).

## Pass 2b, second blind solve (BEST/MOST)
i3-3-009bbb13.5 | picked Encrypting the tapes, with the key kept apart | sure | decided by: a tape that goes missing must not expose records | matches key
i3-3-413e22f2.4 | picked The attacker routes through a server in the country | sure | decided by: addresses belong to a hosting provider inside the country | matches key
i3-3-413e22f2.5 | picked Geographic restrictions | fairly sure, two could fit (Geolocation of the device) | decided by: inside the area data available, outside locked | matches key, flagged
i3-3-413e22f2.7 | picked Geographic restrictions | guess, two could fit (Data sovereignty) | decided by: the ask names the admin's policy, not the law | matches key, flagged

## Sources read this session
Course: package dev/careers/out/next/security-plus-sy0-701.json (3.3 cards, objective headings), chapter dev/careers/out/next/knowledge/d3.md section 3.3.
Primary: NIST SP 800-111 section 3.2; RFC 2104 abstract; Microsoft Learn Dynamic Data Masking (stored data unchanged, UNMASK permission, inference by ad hoc queries); Microsoft Learn Attestation types and scenarios (TEE proves genuine hardware and expected code before secrets are released); CISA alert of 2025-07-29 on microsegmentation; EDPB Recommendations 01/2020 Use Case 1 through a law firm summary (the EDPB PDF text could not be extracted).
Not read this session: PCI tokenization guidelines, SP 800-122, 800-188, 800-63B, NIST IR 8053, RFC 8446. Facts that rest on them (single use and multi use tokens, TLS integrity) were checked against the card and chapter only.

## Rows
id | p1 | p4 | problem | source | exact fix
i3-3-ce081e9d.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.1 | FAIL | FAIL | Key states an absolute: a safeguard for one state leaves the other two open. Some file and folder encryption keeps files protected when they are copied or moved, including to other filesystems over a network, so the key is contradicted and wrong option A (encrypting stored data also covers it on the network) is partly true. | NIST SP 800-111, section 3.2 (Protection Provided by Storage Encryption Technologies): some file/folder encryption products allow files to retain their protection when copied or moved. | Option A: t "Data on an internal network is not data in transit", why "Data crossing any network, internal links included, is data in transit." Key: t "Full disk encryption leaves data in transit and in use open", why "Full disk encryption decrypts data as it is read, so network links and memory need protection of their own." Explain: "Each state has its own protections: disk encryption for storage, transport encryption for networks, and enclaves and access limits for memory. Full disk encryption decrypts data as it is read, so it does not cover the other two states."
i3-3-ce081e9d.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-ce081e9d.7 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-009bbb13.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-c9e2e81c.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-08b20131.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.5 | PASS | PASS | Key matches both chapter (geolocation supplies the fact, geographic restrictions enforce it) and card. Second blind solver picked the key but said two could fit (Geolocation of the device). Suggested fix for the rewrite loop: ask "Which method to secure data does rule 7 put in place?" (geolocation is a general data consideration in objective 3.3, not a method to secure data). | chapter d3.md 3.3 comparison; SY0-701 objective 3.3 lists geolocation under general data considerations | see problem
i3-3-413e22f2.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-413e22f2.7 | FAIL | FAIL | CONTESTED by the course itself: the chapter's own worked scenario (3.3, comparison of sovereignty, geolocation and geographic restrictions) says a policy that records may be stored only inside the borders is data sovereignty, with geographic restrictions the closest wrong answer, and its decision table maps records that must stay in the country to sovereignty. The card and chapter item 4 (data residency) say the opposite. The key's edge over runner Data sovereignty does not trace cleanly. Second blind solver: guess, two could fit. | Chapter d3.md 3.3: the Scenario paragraph after the comparison table and the decision table row "Records must stay in the country", against the geographic restrictions card key points and chapter step 4 Data residency. | Drop the question (the sign in version of this decision is already i3-3-413e22f2.2). If kept, rewrite to an access scene: stem "A payroll firm's clients may reach their payroll records only from inside the country. A cloud admin sets a policy that refuses any request for those records from an address outside the country." Ask "Which method to secure data does the admin's policy put in place?" Data sovereignty why: "Sovereignty is the legal principle about which country's laws apply; it is not a method that refuses requests." Also report the chapter and card disagreement to the course owner.
i3-3-e4630a19.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.3 | FAIL | FAIL | Stem rests on EU rules on where personal data may go, and the key says encryption does not lift the legal limits. EU guidance names strong encryption with keys kept only by the exporter in the EEA as an effective supplementary measure for storing personal data in a third country, so under the stem's own law the key is contested. | EDPB Recommendations 01/2020 on supplementary measures, Use Case 1 (encrypted storage in a third country, keys solely with the EEA exporter), read through a Mayer Brown summary of the adopted text; the PDF itself could not be read here. | Stem: "A manager at an insurer proposes keeping customer records in a data center abroad, since the records will be encrypted. A national law requires these records to be stored on servers inside the country." Option B: t "Encryption places the records under the insurer's home law" (why unchanged). Key why: "The law requires storage inside the country, and encrypting the records does not change where they are stored." Explain: "Encryption protects confidentiality, but it does not lift a legal requirement about where data must be stored. Where records may be kept is a legal question that encryption does not answer."
i3-3-e4630a19.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.7 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.8 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-e4630a19.9 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a017f61f.0 | FAIL | FAIL | Key "Hashing has no key and no way back" and wrong option A "Hashing uses a key that is kept secret" are contradicted by keyed hashing: HMAC combines a hash function with a secret shared key, so option A is also true of a common hash construction. | RFC 2104 (HMAC), abstract: HMAC is used with any iterative cryptographic hash function in combination with a secret shared key. | Key: t "Hashing has no way back to the input", why "A hash function is one way: nothing turns a digest back into its input, while encryption is reversible with the right key." Option A: t "Hashing output is ciphertext of the input", why "A digest is a fixed length fingerprint, not ciphertext; no key decrypts it into the input." Explain: "Hashing turns data of any size into a fixed length digest with no way back. Encryption is reversible with the key. Keyed hashes such as HMAC add a secret key to prove who made the digest, and still have no way back."
i3-3-a017f61f.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a017f61f.2 | PASS | FAIL | Tokenization why line says random tokens have no link to the data, so two identical files would not get matching tokens. Multi use (deterministic) tokens map the same value to the same token, which the bank itself teaches in i3-3-4e539371.1. | Chapter d3.md 3.3 tokenization section and card i3-3-4e539371 (multi use token maps the same value to the same token). | Tokenization why: "Tokenization swaps a value for a stand in kept in a vault; it does not compute a short value from a file's content to compare files."
i3-3-a017f61f.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a017f61f.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a017f61f.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-5cffdf3b.7 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-4e539371.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-441adeab.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.1 | PASS | FAIL | Key is right, but the why line of option B and the explain state as fact that segmentation limits impact rather than likelihood and does not make a breach less likely. CISA says segmentation reduces the attack surface and limits lateral movement, which lowers likelihood too, so the option is partly true and the line is contested. | CISA alert 2025-07-29, Microsegmentation in Zero Trust Part One: microsegmentation reduces the attack surface, limits lateral movement and enhances visibility. (The chapter's own sentence, impact rather than likelihood, is the source of the claim.) | Option B: t "How quickly staff can find a file", why "Finding files is a usability concern; segmentation is about how much a breach exposes." Explain: "Segmentation limits the blast radius of a breach: keeping sensitive data in its own area keeps one breach from reaching everything."
i3-3-a3ea2955.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.7 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.8 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-a3ea2955.9 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.0 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.1 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.2 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.3 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.4 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.5 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.6 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.7 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.8 | PASS | PASS | none | card, chapter d3.md 3.3 | none
i3-3-00111565.9 | PASS | PASS | none | card, chapter d3.md 3.3 | none
