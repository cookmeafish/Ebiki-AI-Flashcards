# Bank 3.3 pilot, round 2, review B (passes 1, 2b, 4)

Reviewer: independent reviewer B, 2026-12-14. Input: scratch src33/bank/3-3.json (92 questions). Nothing in the bank was edited.

## Totals
Checked in full (r2-ids list): 51. PASS both: 46. FAIL: 5 (pass 1 FAIL: 2, pass 4 FAIL: 4).
Checked for tokenization and TLS facts only (other questions naming tokens, TLS, HTTPS, VPN or IPSec, plus every remaining card i3-3-c9e2e81c and i3-3-4e539371 question): 19. All PASS.

## Pass 2b, second blind solve (MOST), saved before the key was seen
i3-3-413e22f2.5 | picked Geographic restrictions | sure | decided by: data open inside the named area, locked outside it; GPS is only the input | near fit: Geolocation of the device (the means, not the method) | matches key
i3-3-441adeab.3 | picked To slow analysts and get past signature scanners | sure | decided by: the script still runs as written, so the aim is hiding, not stopping it or encrypting | no second fit | matches key
Agreement: 2 of 2.

## Sources read this session
Course: shipped package public/careers/security-plus-sy0-701.json (cards i3-3-4e539371, i3-3-5cffdf3b, i3-3-413e22f2, i3-3-20391df6, i3-3-d95f8fa0, i3-1-80f0f7b9, i1-4-75d0df84, i1-4-75cb4b03, i1-4-7f91bf9e) and chapter public/careers/security-plus-sy0-701/knowledge/d3.md section 3.3 (geolocation and geographic restrictions, masking, tokenization, obfuscation). The writer brief says the next package's 3.3 cards equal the shipped ones; the next copy was not opened (a local tool guard refused that path).
Primary: PCI SSC Information Supplement, PCI DSS Tokenization Guidelines (2011): section 2 Overview with Table 1 (a token format that keeps the first 6 and last 4 digits; single use token "typically" one transaction; multi use token "always maps a particular PAN value to the same token value"), 2.1.1 Token Generation (reversible cryptographic function, one way hash, or random), 2.2 de-tokenization steps (authentication checked, failures logged). RFC 8446 section 1 (authentication, confidentiality, integrity: data "cannot be modified by attackers without detection"; length not hidden) and section 1.2. FTC Office of Technology blog, 2024-07-24, "No, hashing still doesn't make your data anonymous" (common identifiers reversible by guess and check; hashes still a persistent unique identifier). arXiv 2406.20072 abstract (best SHA-256 collision attacks are on simplified versions). Microsoft Learn "Dotfuscating Strong Named Assemblies" (signing must occur after obfuscation). Zscaler "Antivirus struggling with obfuscated JavaScript" (18 of 41 engines flagged benign obfuscated code; false positives). MITRE ATT&CK T1027 (splitting strings into sub strings and reversing names to avoid detection). NIST SP 800-111 (text extracted; section 3.1.3 file and folder encryption; no sentence found on permissions bypassed by another OS).
Not read: the 2015 Tokenization Product Security Guidelines (the 2011 supplement was read instead), NIST CSRC glossary.

## Rows (full check)
id | p1 | p4 | problem | source | exact fix
i3-3-ce081e9d.0 | PASS | PASS | none | card, chapter 3.3 | none
i3-3-ce081e9d.1 | PASS | PASS | round 1 fix applied; facts hold | SP 800-111 3.1.3, chapter 3.3 | none
i3-3-ce081e9d.3 | PASS | PASS | facts true; the explain names malware, the stem an admin snapshot (advice only) | chapter 3.3 | optional explain: "Encryption at rest protects the stored copy. A running system works on decrypted data in memory, which is data in use, so a memory snapshot or anyone who can read that memory sees it in plain text."
i3-3-ce081e9d.7 | PASS | PASS | none | chapter 3.3 | none
i3-3-009bbb13.2 | FAIL | PASS | Ask names "the contracts on the sticks", but the rewritten stem has cloud storage folders and no sticks: the question as written is about a scene that does not exist. | stem text | Ask: "Which protection fits the contracts in the cloud folders?"
i3-3-009bbb13.4 | PASS | PASS | none | chapter 3.3 | none
i3-3-009bbb13.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-c9e2e81c.2 | PASS | PASS | none | chapter 3.3 | none
i3-3-c9e2e81c.4 | PASS | PASS | TLS facts hold (content encrypted on the network, endpoints exposed) | RFC 8446 section 1 | none
i3-3-c9e2e81c.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-08b20131.3 | PASS | PASS | none | chapter 3.3 | none
i3-3-08b20131.4 | PASS | PASS | none | chapter 3.3 (attestation) | none
i3-3-08b20131.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-413e22f2.0 | PASS | PASS | none | card i3-3-413e22f2, chapter 3.3 | none
i3-3-413e22f2.1 | PASS | PASS | none | chapter 3.3 common confusions | none
i3-3-413e22f2.2 | PASS | PASS | extra verification by location is listed as a location based access policy | chapter 3.3 "How they are used" item 1 | none
i3-3-413e22f2.3 | PASS | PASS | none | chapter 3.3 item 3, card i3-3-20391df6 | none
i3-3-413e22f2.4 | PASS | PASS | none | chapter 3.3 common confusions | none
i3-3-413e22f2.5 | PASS | PASS | edge traces to chapter ("Geolocation finds the location, geographic restriction acts on it") | chapter 3.3 | none
i3-3-413e22f2.6 | PASS | PASS | none | chapter 3.3, card i3-3-d95f8fa0 | none
i3-3-e4630a19.2 | PASS | PASS | none | chapter 3.3 | none
i3-3-e4630a19.3 | PASS | PASS | round 1 fix applied; now about a storage location law, which encryption does not lift | card i3-3-d95f8fa0 | none
i3-3-e4630a19.4 | PASS | PASS | none | chapter 3.3 | none
i3-3-e4630a19.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-e4630a19.7 | PASS | PASS | none | chapter 3.3 | none
i3-3-e4630a19.8 | PASS | PASS | none | chapter 3.3 obfuscation | none
i3-3-e4630a19.9 | PASS | FAIL | Tokenization why says tokens need "a lookup in the tokenization system" to come back. PCI also describes tokens made by a reversible cryptographic function, with no lookup; the course card says so too. | PCI Tokenization Guidelines 2011, 2.1.1; card i3-3-4e539371 key points | Tokenization why: "Tokenization swaps single values for stand-ins, and only the studio's tokenization system can return the originals; it is not a way to send whole files."
i3-3-a017f61f.0 | PASS | PASS | round 1 fix applied | RFC 2104 abstract (round 1), chapter 3.3 | none
i3-3-a017f61f.2 | PASS | PASS | round 1 fix applied | chapter 3.3 | none
i3-3-a017f61f.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-a017f61f.7 | PASS | PASS | "No practical SHA-256 collisions are known" holds: published collisions are on reduced step versions. Key matches FTC guess and check; explain matches FTC "persistent unique identifier". | arXiv 2406.20072 abstract; FTC blog 2024-07-24 | none
i3-3-5cffdf3b.2 | PASS | FAIL | Token option's why says "A token hides the whole number, so clerks could no longer confirm the last four digits". PCI lists a common token format that keeps the first 6 and last 4 digits, so the claim is contradicted. | PCI Tokenization Guidelines 2011, section 2, Table 1 | Token option why: "Tokens change what systems store; they do not answer the request, which is about who may see full numbers."
i3-3-5cffdf3b.3 | FAIL | FAIL | Static masking option's why says "either way her queries still ran against the real values". Static masking permanently alters a copy, so queries on that copy run against fictional values and could not reveal real salaries. | chapter 3.3 masking item 2 (static masking: a copy permanently altered) | Static option why: "Static masking replaces the values in a copy, so range queries on that copy could not reveal real salaries; here the live column was masked only in her results."
i3-3-4e539371.3 | PASS | PASS | same format tokens supported | PCI 2011 section 2 Table 1, chapter 3.3 step 2 | none
i3-3-4e539371.4 | PASS | PASS | multi use and single use definitions match | PCI 2011 section 2 | none
i3-3-4e539371.6 | PASS | PASS | de-tokenization limited to authenticated, authorized systems and logged | PCI 2011 2.2 and 2.1.2 | none
i3-3-4e539371.7 | PASS | FAIL | Key holds (PCI: a single use token typically represents one transaction). Hashed card number option's why "The same card always gives the same digest" is false for a salted hash with a new salt each time; PCI lists one way hashes among token methods. | PCI 2011 section 2 and 2.1.1 | Hashed option t: "Unsalted hashes of card numbers"; why: "An unsalted hash gives the same digest for the same card every time, so visits would link."
i3-3-441adeab.3 | PASS | PASS | facts hold (obfuscation evades signature matching) | MITRE ATT&CK T1027; Zscaler | none
i3-3-441adeab.4 | PASS | PASS | "Code is signed after obfuscation" matches vendor guidance; obfuscation raising false alarms is documented | Microsoft Learn Dotfuscating Strong Named Assemblies; Zscaler (18 of 41 engines) | none
i3-3-441adeab.7 | PASS | PASS | splitting and reversing strings is a documented obfuscation to avoid detection | MITRE ATT&CK T1027 procedure examples | none
i3-3-a3ea2955.1 | PASS | PASS | round 1 fix applied | CISA microsegmentation (round 1) | none
i3-3-a3ea2955.2 | PASS | PASS | none | chapter 3.3 | none
i3-3-a3ea2955.3 | PASS | PASS | none | chapter 3.3 | none
i3-3-a3ea2955.4 | PASS | PASS | none | chapter 3.3 | none
i3-3-a3ea2955.5 | PASS | PASS | none | card i3-1-80f0f7b9, chapter 3.3 | none
i3-3-a3ea2955.9 | PASS | PASS | none | chapter 3.3 | none
i3-3-00111565.3 | PASS | PASS | none | chapter 3.3 | none
i3-3-00111565.4 | PASS | PASS | no source found contradicting; SP 800-111 gives no sentence either way (advice: "Another computer reading the drives does not enforce the server's rights" is a safer key wording) | chapter 3.3 | none
i3-3-00111565.6 | PASS | PASS | artifact line 3 is the auditors line, as keyed | artifact | none
i3-3-00111565.8 | PASS | PASS | none | chapter 3.3 | none
i3-3-00111565.9 | PASS | PASS | none | chapter 3.3 | none

## Rows (tokenization and TLS facts only)
id | p1 | p4 | problem | source | exact fix
i3-3-ce081e9d.5 | PASS | PASS | none | RFC 8446 section 1 | none
i3-3-009bbb13.0 | PASS | PASS | none | chapter 3.3 | none
i3-3-009bbb13.1 | PASS | PASS | none | chapter 3.3 | none
i3-3-009bbb13.5 | PASS | PASS | none | RFC 8446 section 1 | none
i3-3-c9e2e81c.0 | PASS | PASS | none | chapter 3.3 | none
i3-3-c9e2e81c.1 | PASS | PASS | none | chapter 3.3 | none
i3-3-c9e2e81c.3 | PASS | PASS | none | chapter 3.3 | none
i3-3-c9e2e81c.5 | PASS | PASS | integrity claim matches | RFC 8446 section 1 (integrity) | none
i3-3-e4630a19.0 | PASS | PASS | "stand in kept in a vault" is the course's standard sense | chapter 3.3, PCI 2011 2.1.3 | none
i3-3-a017f61f.1 | PASS | PASS | none | chapter 3.3 scenario | none
i3-3-a017f61f.4 | PASS | PASS | none | chapter 3.3 | none
i3-3-5cffdf3b.0 | PASS | PASS | none | chapter 3.3 | none
i3-3-5cffdf3b.6 | PASS | PASS | none | chapter 3.3 | none
i3-3-4e539371.0 | PASS | PASS | scoped to a vault token, so "no key decrypts it" holds | PCI 2011 2.1.1 and 2.2; chapter 3.3 | none
i3-3-4e539371.1 | PASS | PASS | matches PCI wording | PCI 2011 section 2 | none
i3-3-441adeab.5 | PASS | PASS | none | chapter 3.3 | none
i3-3-a3ea2955.7 | PASS | PASS | vault holds card numbers and stays in scope | PCI 2011 2.1.3 | none
i3-3-00111565.5 | PASS | PASS | none | chapter 3.3 | none
i3-3-00111565.7 | PASS | PASS | none | chapter 3.3 | none
