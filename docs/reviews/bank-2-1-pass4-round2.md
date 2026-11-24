# Bank 2.1: pass 4 (fact check), round 2 (35 rewritten questions)

Reviewer: a pass 4 agent that did not write these questions. Date: 2026-11-24. File: `dev/careers/sources/security-plus-sy0-701/bank/2-1.json` (objective 2.1). Related: [2.1 pass 4](bank-2-1-pass4.md), [2.1 fixes A](bank-2-1-fixes-a.md), [2.1 review A](bank-2-1-review-a.md), [2.1 review B](bank-2-1-review-b.md), [2.1 source sweep](2026-11-24-sweep-2-1-sources.md).

## Scope and method
- The 35 questions rewritten after reviews A and B. Each was hashed at the start and at the end with `questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js): no hash changed.
- For each: key, every option's why line, explain, edge and runner, against the sources below, `cards/d2-cards.r7.json` and `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1. A CONTESTED answer, or a why line stating an absolute that a source contradicts, fails.
- No question and no stamp was edited.

## Sources read this pass
- CISA, Defining Insider Threats, https://www.cisa.gov/topics/physical-security/insider-threat-mitigation/defining-insider-threats : insider "has or had authorized access to or knowledge of an organization's resources"; intentional threats "for personal benefit or to act on a personal grievance"; negligent (carelessness), accidental, collusive, third-party; insiders motivated to "get even".
- NIST CSRC glossary, advanced persistent threat, https://csrc.nist.gov/glossary/term/advanced_persistent_threat : sophisticated expertise and significant resources; pursues objectives over an extended period; adapts to defenders (SP 800-30 Rev. 1, SP 800-39, SP 800-53 Rev. 5 and others).
- NIST CSRC glossary, threat actor, https://csrc.nist.gov/glossary/term/threat_actor : "An individual or a group posing a threat"; SP 800-150 actor "The source of risk that can result in harmful impact"; SP 800-221.
- UK NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem, https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem : groups "operating much like legitimate businesses with offices, salaries"; RaaS affiliates; buy-a-build "appeal[s] most to the smaller groups with lower skill levels"; zero-days expensive, "some actors have been known to use zero-day exploits"; leak sites add pressure.
- Verizon 2025 DBIR Executive Summary, https://www.verizon.com/business/resources/reports/2025-dbir-executive-summary.pdf (text extracted with pdfjs): "approximately 28% of incidents involving those [state-sponsored] actors had a Financial motive"; ransomware in 44% of breaches; Financial the top motive in every industry snapshot.
- CISA AA25-343A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a : pro-Russia hacktivists with "limited capabilities", public tools (Nmap, OpenVAS), default or weak credentials, "primarily seeking notoriety", some with indirect state ties, still caused physical damage.
- MITRE ATT&CK G0016 APT29, https://attack.mitre.org/groups/G0016/ (whole page read in two parts): SVR; "unique malware"; also public tools such as PsExec, SDelete and Sliver.
- MITRE ATT&CK G0007 APT28, https://attack.mitre.org/groups/G0007/ (first 100,000 characters): GRU unit 26165; no hack and leak named in the part read.
- CISA BOD 20-01, https://www.cisa.gov/binding-operational-directive-20-01 : published policy authorizes good faith testing and commits not to pursue legal action; may ask for a "reasonably time-limited response period"; bug bounties allowed but not required.
- No page failed to load. The DBIR PDF needed local text extraction.

## Totals
- Checked: 35. PASS: 33. FAIL: 2. CONTESTED: 0. Error rate 2 / 35 = 5.7%.
- Pattern: both fails are a single why line stating an absolute (a state never runs a ransom desk; shadow IT regardless of intent) that the chapter or a source contradicts. Four soft notes, none a fail.

## Questions

| id | verdict | source | problem / note | proposed fix |
|---|---|---|---|---|
| i2-1-595d0ac6.7 | PASS | d2a.md Comparing threat actors ("typical values, not rules"); NCSC/NCA (in-house salaried groups; buy-a-build for smaller, lower skill groups); CISA AA25-343A (limited skill actors still caused physical damage) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.8 | PASS | d2a.md Comparing threat actors ("typical values, not rules"); NCSC/NCA (in-house salaried groups; buy-a-build for smaller, lower skill groups); CISA AA25-343A (limited skill actors still caused physical damage) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.0 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.1 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.3 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.5 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.8 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Soft: the Insider why says "the implant came from outside"; supported by inference (same implant across contractors in three countries), not stated outright. | none |
| i2-1-765d31b4.9 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: significant resources, extended period, adapts to defenders); MITRE G0016 APT29 (SVR; unique malware; also PsExec, Sliver); card Nation-state; d2a.md Nation-state and APT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.2 | PASS | card Unskilled attacker; d2a.md Unskilled attacker; CISA AA25-343A (low skill, public tools, notoriety) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.6 | PASS | card Unskilled attacker; d2a.md Unskilled attacker; CISA AA25-343A (low skill, public tools, notoriety) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.7 | PASS | card Unskilled attacker; d2a.md Unskilled attacker; CISA AA25-343A (low skill, public tools, notoriety) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.8 | PASS | card Unskilled attacker; d2a.md Unskilled attacker; CISA AA25-343A (low skill, public tools, notoriety) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.6 | PASS | CISA Defining Insider Threats ("has or had authorized access"; insiders who "get even"); d2a.md Hacktivist methods and confusions | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.8 | PASS | CISA Defining Insider Threats ("has or had authorized access"; insiders who "get even"); d2a.md Hacktivist methods and confusions | Soft: the Nation-state why "would keep them hidden" is an absolute about espionage; the chapter notes some fake hacktivist fronts are believed to be states. No source read shows a state posting leaks with a personal complaint, so not a FAIL. Optional: "Nothing points to a state, and a complaint about being walked out is personal, not a state goal." | none |
| i2-1-5d300acf.5 | PASS | card Insider threat (mitigations least privilege, monitoring); CISA Defining Insider Threats; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.0 | PASS | NCSC/NCA ecosystem paper (business-like, salaried operators, RaaS, buy-a-build for lower skill groups); Verizon DBIR 2025 exec summary (about 28% of state-sponsored incidents had a Financial motive); card Organized crime; d2a.md Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.3 | PASS | NCSC/NCA ecosystem paper (business-like, salaried operators, RaaS, buy-a-build for lower skill groups); Verizon DBIR 2025 exec summary (about 28% of state-sponsored incidents had a Financial motive); card Organized crime; d2a.md Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.4 | PASS | NCSC/NCA ecosystem paper (business-like, salaried operators, RaaS, buy-a-build for lower skill groups); Verizon DBIR 2025 exec summary (about 28% of state-sponsored incidents had a Financial motive); card Organized crime; d2a.md Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.5 | PASS | NCSC/NCA ecosystem paper (business-like, salaried operators, RaaS, buy-a-build for lower skill groups); Verizon DBIR 2025 exec summary (about 28% of state-sponsored incidents had a Financial motive); card Organized crime; d2a.md Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.8 | FAIL | NCSC/NCA ecosystem paper (business-like, salaried operators, RaaS, buy-a-build for lower skill groups); Verizon DBIR 2025 exec summary (about 28% of state-sponsored incidents had a Financial motive); card Organized crime; d2a.md Organized crime | Nation-state why states an absolute that sources contradict: "A state actor serving national goals would not run a support desk to collect ransom." Verizon DBIR 2025 exec summary: about 28% of incidents involving state-sponsored actors had a Financial motive; the card and d2a.md say some states raise revenue through cyber operations, so who is behind it decides. | Replace that why with: "Nothing in the note points to a state. A price, a payment desk and a test decryption are the marks of a criminal business." |
| i2-1-2cf358a6.4 | FAIL | card Shadow IT ("usually not malicious"); d2a.md Shadow IT confusions ("intent is convenience, not harm") and Insider threat scenario (a personal drive used for deliberate misuse is insider threat); CISA Defining Insider Threats (negligent, accidental) | Key why says shadow IT holds "whatever the intent". d2a.md contradicts it: shadow IT intent "is convenience, not harm", and its insider scenario classes a personal drive used for deliberate misuse as an insider threat, not shadow IT. | Replace the key why with: "Unapproved technology adopted to get work done is shadow IT; the buyers mean no harm." |
| i2-1-34d297c4.2 | PASS | d2a.md Threat actor attributes ("access substitutes for skill"); card Resources/funding; NCSC/NCA (zero-days expensive) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.4 | PASS | d2a.md Threat actor attributes ("access substitutes for skill"); card Resources/funding; NCSC/NCA (zero-days expensive) | Soft: "does not use zero-days" is absolute; no source read contradicts it for a poorly funded low skill actor. Optional: "rarely uses". | none |
| i2-1-34d297c4.7 | PASS | d2a.md Threat actor attributes ("access substitutes for skill"); card Resources/funding; NCSC/NCA (zero-days expensive) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.3 | PASS | d2a.md Threat actor and Insider confusions (position = legitimate access); CISA Defining Insider Threats | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.6 | PASS | card Resources/funding (money, people, time, tooling; highest nation-states and organized crime) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.9 | PASS | card Resources/funding (money, people, time, tooling; highest nation-states and organized crime) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.3 | PASS | card Level of sophistication (typically ranges, single groups vary, often follows funding); CISA AA25-343A (groups with some state ties, limited capability); d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.6 | PASS | card Level of sophistication (typically ranges, single groups vary, often follows funding); CISA AA25-343A (groups with some state ties, limited capability); d2a.md attributes | Soft: the key why says "The cards note"; the claim (funding usually drives capability) matches the card ("often follows funding") and d2a.md ("usually follows funding, but not always"). | none |
| i2-1-8023de74.7 | PASS | card Level of sophistication (typically ranges, single groups vary, often follows funding); CISA AA25-343A (groups with some state ties, limited capability); d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.4 | PASS | NIST CSRC exfiltration-related APT entries; d2a.md Data exfiltration and espionage; DBIR 2025 (espionage motive tracked apart from financial) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.5 | PASS | NIST CSRC exfiltration-related APT entries; d2a.md Data exfiltration and espionage; DBIR 2025 (espionage motive tracked apart from financial) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.2 | PASS | d2a.md Service disruption (an attack on availability) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.2 | PASS | CISA BOD 20-01 (published policy authorizes good faith testing; may ask for a time-limited response period); card Ethical | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.3 | PASS | card Disruption/chaos ("differs from service disruption by having no further goal"); d2a.md Service disruption confusions | Key correct; every why line, the explain and any edge true. | none |

## Hash check (start and end)

| id | start | end |
|---|---|---|
| i2-1-595d0ac6.7 | 6849e755f552f6e7 | 6849e755f552f6e7 |
| i2-1-595d0ac6.8 | 0d78f05da78f79dc | 0d78f05da78f79dc |
| i2-1-765d31b4.0 | 21b1450c545c7c53 | 21b1450c545c7c53 |
| i2-1-765d31b4.1 | 9242415a52f18f26 | 9242415a52f18f26 |
| i2-1-765d31b4.3 | e5cffc7a356d896e | e5cffc7a356d896e |
| i2-1-765d31b4.5 | ef16b2e262fcc63d | ef16b2e262fcc63d |
| i2-1-765d31b4.8 | d8823403a790f4c7 | d8823403a790f4c7 |
| i2-1-765d31b4.9 | 2ca6b58a27374cd3 | 2ca6b58a27374cd3 |
| i2-1-75573ecf.2 | afeace0c83861743 | afeace0c83861743 |
| i2-1-75573ecf.6 | d58764e23f740912 | d58764e23f740912 |
| i2-1-75573ecf.7 | 38aa50e96447a453 | 38aa50e96447a453 |
| i2-1-75573ecf.8 | 6c01a20c98b57b02 | 6c01a20c98b57b02 |
| i2-1-28f3af6b.6 | 7b6965333ce1d27b | 7b6965333ce1d27b |
| i2-1-28f3af6b.8 | 95d54bb19c0fc91b | 95d54bb19c0fc91b |
| i2-1-5d300acf.5 | 5c98cee79832563e | 5c98cee79832563e |
| i2-1-b0dd9537.0 | 53402d233e6759f5 | 53402d233e6759f5 |
| i2-1-b0dd9537.3 | 972506ed66cb2feb | 972506ed66cb2feb |
| i2-1-b0dd9537.4 | 9350fa6bc3a2d811 | 9350fa6bc3a2d811 |
| i2-1-b0dd9537.5 | 65ca9ad6cd510ff4 | 65ca9ad6cd510ff4 |
| i2-1-b0dd9537.8 | 0f21cd8fe62dff07 | 0f21cd8fe62dff07 |
| i2-1-2cf358a6.4 | 63ea109863c4a853 | 63ea109863c4a853 |
| i2-1-34d297c4.2 | 68080771ea9c23c7 | 68080771ea9c23c7 |
| i2-1-34d297c4.4 | 1d3ef1a9b6237fc2 | 1d3ef1a9b6237fc2 |
| i2-1-34d297c4.7 | 1e54770664522763 | 1e54770664522763 |
| i2-1-d01a9792.3 | da180e0a049a5d84 | da180e0a049a5d84 |
| i2-1-f924dd16.6 | c76b5e69f97c6dcc | c76b5e69f97c6dcc |
| i2-1-f924dd16.9 | 54e1e3c145c05179 | 54e1e3c145c05179 |
| i2-1-8023de74.3 | 205055c47e6b3c83 | 205055c47e6b3c83 |
| i2-1-8023de74.6 | 2507520e90cc2e99 | 2507520e90cc2e99 |
| i2-1-8023de74.7 | d6c0732814a31cff | d6c0732814a31cff |
| i2-1-7441fae3.4 | 72aca63c740e424a | 72aca63c740e424a |
| i2-1-7441fae3.5 | 1a5b07902d298239 | 1a5b07902d298239 |
| i2-1-33ce6508.2 | 4df9b9cee1351ad5 | 4df9b9cee1351ad5 |
| i2-1-7bd60b6b.2 | 012355b89b8e5d99 | 012355b89b8e5d99 |
| i2-1-cc44e0ba.3 | 1e185512a895826d | 1e185512a895826d |

## Round 3

Reviewer: a pass 4 agent that did not write these questions. Date: 2026-11-24. Scope: the 8 questions fixed after [2.1 round 2](bank-2-1-round2.md), two of them new (i2-1-8023de74.3, i2-1-7bd60b6b.2). Each was hashed at the start and at the end with `questionHash(shapeExamQuestion(q).q)`: no hash changed, and the whole file hash stayed `21da2ee6ea19a45e…`. No question and no stamp was edited.

### Sources read this round
- CISA, Defining Insider Threats (https://www.cisa.gov/topics/physical-security/insider-threat-mitigation/defining-insider-threats): insider "has or had authorized access to or knowledge of an organization's resources"; negligent insiders "are generally familiar with security and/or IT policies but choose to ignore them", example "ignoring messages to install new updates and security patches"; accidental example "mistyping an email address and accidentally sending a sensitive business document to a competitor"; intentional insiders act "for personal benefit or to act on a personal grievance", many "motivated to 'get even'" after a lack of promotion or termination.
- CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01): coordinated disclosure gives "time to fix the vulnerability before it is publicly known"; a policy may ask for "a reasonably time-limited response period"; a defined window before public disclosure must not be unreasonable, and "anything more than 90 days begins to veer away from what is reasonable"; bug bounties are distinct from a VDP and not required.
- HackerOne, Disclosure Guidelines (https://www.hackerone.com/disclosure-guidelines): a report "will initially remain non-public to allow the Security Team sufficient time to publish a remediation"; public disclosure is by program setting (default 30 days after Resolved, mutual agreement, or disabled), with a 180 day last resort.
- CERT/CC, CERT Guide to Coordinated Vulnerability Disclosure, landing page (https://certcc.github.io/CERT-Guide-to-CVD/): CVD coordinates sharing between stakeholders and disclosing vulnerabilities "and their mitigations" to the public.
- CISA AA25-343A (https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a): hacktivist groups "have limited capabilities", "primarily seeking notoriety".
- Verizon 2025 DBIR Executive Summary PDF (text extracted locally with pdfjs): "approximately 28% of incidents involving those [state-sponsored] actors had a Financial motive".
- `cards/d2-cards.r7.json` (2.1 cards: Nation-state, Hacktivist, Insider threat, Organized crime, Shadow IT, Resources/funding, Level of sophistication/capability, Ethical) and `d2a.md` section 2.1 (whole section).
- No page failed to load.

### Totals
- Checked: 8. PASS: 8. FAIL: 0. CONTESTED: 0. Both round 2 fails (i2-1-b0dd9537.8 Nation-state why, i2-1-2cf358a6.4 key why) now match the sources. Two soft notes, neither a fail.

| id | verdict | source | problem / note | proposed fix |
|---|---|---|---|---|
| i2-1-765d31b4.3 | PASS | card Resources/funding (custom tools, zero-days, long campaigns); card Nation-state; d2a.md Nation-state and APT | Key correct; every why, the explain true. | none |
| i2-1-28f3af6b.8 | PASS | CISA Defining Insider Threats ("has or had authorized access"; "get even" after termination); d2a.md Hacktivist confusions ("A leak by an angry employee is an insider threat, not hacktivism, unless the clue stresses a cause") | Round 2 soft note resolved: the Nation-state why no longer claims a state would keep leaks hidden. | none |
| i2-1-b0dd9537.8 | PASS | DBIR 2025 (about 28% of state-sponsored incidents financial); card Organized crime; d2a.md Organized crime confusions | Round 2 fail fixed: the Nation-state why now says nothing points to a state, no absolute. | none |
| i2-1-2cf358a6.4 | PASS | card Shadow IT ("usually not malicious"); d2a.md Shadow IT ("intent is convenience, not harm"); CISA negligent (ignoring patches) and accidental (wrong recipient); CISA intentional ("get even" after lack of promotion) | Round 2 fail fixed: the key why now states no intent to harm. Each distractor's insider type matches CISA's examples. | none |
| i2-1-34d297c4.4 | PASS | card Insider threat (least privilege, monitoring); d2a.md attributes (position first; access substitutes for skill); card Resources/funding | Round 2 soft note resolved: the zero-day why now says "rarely uses". | none |
| i2-1-f924dd16.9 | PASS | card Resources/funding ("Highest: nation-states and organized crime; lowest: unskilled attackers and many hacktivists"); d2a.md comparison table | Key correct; every why, the explain true. | none |
| i2-1-8023de74.3 | PASS | card Level of sophistication ("from running others' scripts to writing custom malware"; "single groups vary"); d2a.md attributes (funding and sophistication separate; an insider can be unskilled yet dangerous) and comparison table (insider sophistication "Varies") | Soft: the key why calls a custom script that erases audit records and disguises exports "high skill". A DBA can do this with modest skill, but writing her own concealing tool sits on the custom side of the card's scale, and every distractor rests on a reason the sources reject, so the key is not contested. Optional: "shows real skill" in place of "shows high skill". | none |
| i2-1-7bd60b6b.2 | PASS | BOD 20-01 (time to fix before public; windows up to about 90 days reasonable); HackerOne Disclosure Guidelines (reports stay non-public to allow remediation); CERT/CC CVD guide; card Ethical; d2a.md ethical hacking steps | 60 days is inside what BOD 20-01 calls reasonable. Soft: under some bounty programs public disclosure after the fix also needs the program's agreement or is not allowed; the key ("Wait for the fix before publishing") is still the only ethical option offered. | none |

### Hash check (start and end)

| id | start | end |
|---|---|---|
| i2-1-765d31b4.3 | 5912a57a60da8316 | 5912a57a60da8316 |
| i2-1-28f3af6b.8 | f8064606f083c78f | f8064606f083c78f |
| i2-1-b0dd9537.8 | f2c3f787498868c3 | f2c3f787498868c3 |
| i2-1-2cf358a6.4 | 46edd98a4b097456 | 46edd98a4b097456 |
| i2-1-34d297c4.4 | dcfa0e0d382b5cf8 | dcfa0e0d382b5cf8 |
| i2-1-f924dd16.9 | 3ad07dee571271ef | 3ad07dee571271ef |
| i2-1-8023de74.3 | edff2dbe28b3539d | edff2dbe28b3539d |
| i2-1-7bd60b6b.2 | 576f0d9d1aadf8ab | 576f0d9d1aadf8ab |
