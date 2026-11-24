# Bank 2.1: pass 4 (fact check), set B

Reviewer: the pass 4 agent, which did not write or earlier review these questions. Date: 2026-11-24. File: `dev/careers/sources/security-plus-sy0-701/bank/2-1.json` (objective 2.1, threat actors and motivations). Related: [1.3 pass 4](bank-1-3-pass4.md), [2.1 source sweep](2026-11-24-sweep-2-1-sources.md), [2.1 review B](bank-2-1-review-b.md).

## Scope and method
- Checked the 83 questions listed for this set (13 cards). Each was hashed at the start and again at the end with `questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js): none changed.
- For each: the key, every option's why line, the explain, and the edge and runner where present, against the sources below, the corrected cards `cards/d2-cards.r7.json` and `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1; plus the CONTESTED rule and the rule that a why line stating an absolute a source contradicts fails.
- No question and no stamp was edited; the stamp script was not run.

## Sources read this pass
- CISA, Defining Insider Threats, https://www.cisa.gov/topics/physical-security/insider-threat-mitigation/defining-insider-threats : insider "any person who has or had authorized access to or knowledge of an organization's resources"; intentional threats "to harm an organization for personal benefit or to act on a personal grievance"; insiders motivated to "get even" after being passed over or terminated; collusive and third-party types.
- NIST CSRC glossary: threat actor (https://csrc.nist.gov/glossary/term/threat_actor: SP 800-150 "An individual or a group posing a threat", SP 800-221, NISTIR 8286); advanced persistent threat (https://csrc.nist.gov/glossary/term/advanced_persistent_threat: SP 800-30 Rev. 1, sophisticated expertise and significant resources, pursues objectives over an extended period, adapts to defenders); exfiltration (https://csrc.nist.gov/glossary/term/exfiltration: SP 800-53 Rev. 5 "The unauthorized transfer of information from a system").
- UK NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem, https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem : threat to leak stolen data adds pressure; some groups steal and extort without ransomware; criminals buy exploit code; "Cyber criminals don't need to develop their own zero-day exploits as doing so is expensive", with Cl0p's zero-day use noted; most initial access opportunistic.
- Verizon 2025 DBIR Executive Summary, https://www.verizon.com/business/resources/reports/2025-dbir-executive-summary.pdf (PDF, text extracted with pdfjs): espionage-motivated breaches 17%; about 28% of state-sponsored incidents had a Financial motive; every industry snapshot lists Financial as the top motive (76% to 100%).
- CISA BOD 20-01, https://www.cisa.gov/binding-operational-directive-20-01 : a VDP names the scope, the testing allowed or not, where to send reports; commits not to pursue legal action over good faith research and deems it authorized; prohibits disclosing discovered personal data to third parties; may ask for a time-limited response period.
- MITRE ATT&CK Sandworm Team (G0034), https://attack.mitre.org/groups/G0034/ : GRU unit 74455; attacks on Ukrainian electric companies and government organizations (first 100,000 characters of the page read).
- The 2.1 cards in `cards/d2-cards.r7.json` and `d2a.md` section 2.1 in full.
- Not loaded: ENISA Threat Landscape and NIST SP 800-30/800-53 full texts were not opened this pass (the glossary entries above cite them); no claim here rests on them.
- Resting on the card and chapter only (no primary source read names it, none contradicting found): the disruption and chaos motive (cc44e0ba), and the term "service disruption" as a motive label.

## Totals
- Checked: 83. PASS: 83. FAIL: 0. CONTESTED: 0.
- Error rate: 0 / 83 = 0%.
- Pattern: the r7 corrections (typical rather than absolute capability rankings, perimeter controls "alone") are reflected in these questions; no why line states an absolute that a source read contradicts. One soft point noted (be91575f.2 why line assumes "without approval").
- Changed while working: none.

## Questions

| id | verdict | source | problem / note | proposed fix |
|---|---|---|---|---|
| i2-1-065ea13c.0 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-065ea13c.1 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-065ea13c.2 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-065ea13c.3 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-065ea13c.4 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-065ea13c.5 | PASS | MITRE ATT&CK G0034 (https://attack.mitre.org/groups/G0034/: GRU unit 74455, attacks on Ukrainian electric companies and government bodies); card War; d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.0 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.1 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.2 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.3 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.4 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.5 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-32e687a4.6 | PASS | NCSC/NCA ecosystem paper (hack and leak, extortion only with a payment demand); DBIR 2025 exec summary (Ideology tracked apart from Financial); card Philosophical/political beliefs; d2a.md Hacktivist and Philosophical or political beliefs | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.0 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.1 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.3 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.4 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.5 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-33ce6508.6 | PASS | NCSC/NCA ecosystem paper (encryption as the pressure of ransomware); card Service disruption (DDoS, ransomware, sabotage; availability); d2a.md Service disruption, disruption and chaos, and war | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.0 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.1 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.2 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.3 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.4 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.5 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-67047160.6 | PASS | CISA Defining Insider Threats (intentional threats for personal benefit or a grievance; collusive); NIST CSRC glossary threat actor (SP 800-150, SP 800-221); card Threat actor motivations; d2a.md Comparing threat actor motivations | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.0 | PASS | NIST CSRC glossary advanced persistent threat (SP 800-30 Rev. 1: steal information over an extended period, adapts to defenders); DBIR 2025 exec summary (espionage 17%, state actors); card Espionage; d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.1 | PASS | NIST CSRC glossary advanced persistent threat (SP 800-30 Rev. 1: steal information over an extended period, adapts to defenders); DBIR 2025 exec summary (espionage 17%, state actors); card Espionage; d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.2 | PASS | NIST CSRC glossary advanced persistent threat (SP 800-30 Rev. 1: steal information over an extended period, adapts to defenders); DBIR 2025 exec summary (espionage 17%, state actors); card Espionage; d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.3 | PASS | NIST CSRC glossary advanced persistent threat (SP 800-30 Rev. 1: steal information over an extended period, adapts to defenders); DBIR 2025 exec summary (espionage 17%, state actors); card Espionage; d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7441fae3.6 | PASS | NIST CSRC glossary advanced persistent threat (SP 800-30 Rev. 1: steal information over an extended period, adapts to defenders); DBIR 2025 exec summary (espionage 17%, state actors); card Espionage; d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.0 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.1 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.3 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.4 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-7bd60b6b.5 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | BOD 20-01 bars disclosing personal data to third parties and allows a time-limited response period; both why lines fit. | none |
| i2-1-7bd60b6b.6 | PASS | CISA BOD 20-01 (https://www.cisa.gov/binding-operational-directive-20-01: scope, allowed testing, where to report, good faith research deemed authorized, no disclosure of personal data to third parties, a time-limited response period); card Ethical; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.0 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.1 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.2 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.4 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.5 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.8 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-8023de74.9 | PASS | NIST CSRC glossary advanced persistent threat (sophisticated expertise, persistence, adapts to defenders); NCSC/NCA paper (bought and public exploit code); card Level of sophistication/capability; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.0 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.1 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | "most often comes from current or former insiders" rests on the card and chapter and CISA tying revenge to insiders; no source read contradicts it. | none |
| i2-1-a602bca1.2 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.3 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.4 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.5 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-a602bca1.6 | PASS | CISA Defining Insider Threats (insiders who "get even" after being passed over or terminated; intentional threats to act on a personal grievance); card Revenge; d2a.md Philosophical or political beliefs, revenge and ethical hacking | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.0 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.1 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.2 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.3 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.4 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.5 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.6 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-aacde5b1.7 | PASS | NCSC/NCA ecosystem paper (threat to leak stolen data adds pressure; theft and extortion without ransomware); card Blackmail; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.0 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.1 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.2 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | The key why says "without approval", which the stem does not establish; the explain correctly calls it an exfiltration indicator. Still the only defensible option; no source contradicts it. Optional polish only. | none |
| i2-1-be91575f.3 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.4 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.5 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-be91575f.6 | PASS | NIST CSRC glossary exfiltration (SP 800-53 Rev. 5: unauthorized transfer of information from a system); card Data exfiltration (outbound volume, DLP, encryption); d2a.md Data exfiltration and espionage | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.0 | PASS | card Disruption/chaos; d2a.md Service disruption, disruption and chaos, and war (no primary source read names this motive; none found contradicting) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.1 | PASS | card Disruption/chaos; d2a.md Service disruption, disruption and chaos, and war (no primary source read names this motive; none found contradicting) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.2 | PASS | card Disruption/chaos; d2a.md Service disruption, disruption and chaos, and war (no primary source read names this motive; none found contradicting) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.4 | PASS | card Disruption/chaos; d2a.md Service disruption, disruption and chaos, and war (no primary source read names this motive; none found contradicting) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-cc44e0ba.5 | PASS | card Disruption/chaos; d2a.md Service disruption, disruption and chaos, and war (no primary source read names this motive; none found contradicting) | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.4 | PASS | NCSC/NCA ecosystem paper (zero-days expensive, criminals buy exploit code, Cl0p used zero-days); NIST CSRC glossary APT (significant resources); card Resources/funding; d2a.md Threat actor attributes | NCSC: criminals rarely build zero-days but buy exploit code, and Cl0p used zero-days, so the "Neither, since only states buy them" why holds. | none |
| i2-1-f924dd16.5 | PASS | NCSC/NCA ecosystem paper (zero-days expensive, criminals buy exploit code, Cl0p used zero-days); NIST CSRC glossary APT (significant resources); card Resources/funding; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.7 | PASS | NCSC/NCA ecosystem paper (zero-days expensive, criminals buy exploit code, Cl0p used zero-days); NIST CSRC glossary APT (significant resources); card Resources/funding; d2a.md Threat actor attributes | "most activists act without one [state backing]": CISA AA25-343A (read in the 2.1 sweep, not reloaded) shows some state-backed hacktivist groups but does not contradict "most". | none |
| i2-1-f924dd16.8 | PASS | NCSC/NCA ecosystem paper (zero-days expensive, criminals buy exploit code, Cl0p used zero-days); NIST CSRC glossary APT (significant resources); card Resources/funding; d2a.md Threat actor attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.0 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.1 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | DBIR 2025 supports Financial as the most common motive in every sector snapshot. | none |
| i2-1-fe8ab197.2 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.3 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.4 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.5 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.6 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |
| i2-1-fe8ab197.7 | PASS | DBIR 2025 exec summary (Financial the top motive in every sector snapshot, 76% to 100%; espionage 17%; 28% of state-sponsored incidents financial); CISA Defining Insider Threats (personal benefit); card Financial gain; d2a.md Financial gain and blackmail | Key correct; every why line, the explain and any edge true. | none |

## Hash check (first 16 hex characters; full values matched byte for byte)

| id | start | end |
|---|---|---|
| i2-1-065ea13c.0 | 1c885bf77ac564cb | 1c885bf77ac564cb |
| i2-1-065ea13c.1 | 84e429e433d460b6 | 84e429e433d460b6 |
| i2-1-065ea13c.2 | dff99c09a0d11987 | dff99c09a0d11987 |
| i2-1-065ea13c.3 | a11d3d510b5ebf60 | a11d3d510b5ebf60 |
| i2-1-065ea13c.4 | be22b7481a3aecc5 | be22b7481a3aecc5 |
| i2-1-065ea13c.5 | cd8077ecec0374df | cd8077ecec0374df |
| i2-1-32e687a4.0 | c8b3c72ac13517ee | c8b3c72ac13517ee |
| i2-1-32e687a4.1 | 0897cb630421ba65 | 0897cb630421ba65 |
| i2-1-32e687a4.2 | 0c6f3e302e4a9924 | 0c6f3e302e4a9924 |
| i2-1-32e687a4.3 | b069566cc84f9137 | b069566cc84f9137 |
| i2-1-32e687a4.4 | 51f67e14eb1819d6 | 51f67e14eb1819d6 |
| i2-1-32e687a4.5 | 8b5eb42041f5c08f | 8b5eb42041f5c08f |
| i2-1-32e687a4.6 | 64ced2c47ecdee04 | 64ced2c47ecdee04 |
| i2-1-33ce6508.0 | b68e94514954d577 | b68e94514954d577 |
| i2-1-33ce6508.1 | 7dab401105f5aa33 | 7dab401105f5aa33 |
| i2-1-33ce6508.3 | 44d39bdbb5729691 | 44d39bdbb5729691 |
| i2-1-33ce6508.4 | db99d3a42d389ffb | db99d3a42d389ffb |
| i2-1-33ce6508.5 | 392965d63d2166ed | 392965d63d2166ed |
| i2-1-33ce6508.6 | 0acff14d4cca5cfa | 0acff14d4cca5cfa |
| i2-1-67047160.0 | bb83ff8d05af78dd | bb83ff8d05af78dd |
| i2-1-67047160.1 | f10ddef84461d556 | f10ddef84461d556 |
| i2-1-67047160.2 | 00f5ee4a4479ac6a | 00f5ee4a4479ac6a |
| i2-1-67047160.3 | 09bc7b6cbb9b369b | 09bc7b6cbb9b369b |
| i2-1-67047160.4 | dfe4289de7e737f5 | dfe4289de7e737f5 |
| i2-1-67047160.5 | 3092bba0bbdc119b | 3092bba0bbdc119b |
| i2-1-67047160.6 | 77aae9f1988b631c | 77aae9f1988b631c |
| i2-1-7441fae3.0 | ed65c5722c33b271 | ed65c5722c33b271 |
| i2-1-7441fae3.1 | 38b7b33a594bfb31 | 38b7b33a594bfb31 |
| i2-1-7441fae3.2 | f0995a84b5f4cdbf | f0995a84b5f4cdbf |
| i2-1-7441fae3.3 | e4a9ba041c4c434a | e4a9ba041c4c434a |
| i2-1-7441fae3.6 | 73a8babd50a91983 | 73a8babd50a91983 |
| i2-1-7bd60b6b.0 | 964684f5a346b231 | 964684f5a346b231 |
| i2-1-7bd60b6b.1 | a44802ae09d5b41a | a44802ae09d5b41a |
| i2-1-7bd60b6b.3 | f6dbe35f8c4fd746 | f6dbe35f8c4fd746 |
| i2-1-7bd60b6b.4 | 05201ea93044328f | 05201ea93044328f |
| i2-1-7bd60b6b.5 | e39b2935eb71f5cd | e39b2935eb71f5cd |
| i2-1-7bd60b6b.6 | 0116ab9a194ba268 | 0116ab9a194ba268 |
| i2-1-8023de74.0 | a83a41ab634bc28b | a83a41ab634bc28b |
| i2-1-8023de74.1 | da0b9cc6b35cde32 | da0b9cc6b35cde32 |
| i2-1-8023de74.2 | c639117ea1810aec | c639117ea1810aec |
| i2-1-8023de74.4 | 29ced54dd8c5dd23 | 29ced54dd8c5dd23 |
| i2-1-8023de74.5 | e8bc8611a681b2b4 | e8bc8611a681b2b4 |
| i2-1-8023de74.8 | 5e98312bd1cc0491 | 5e98312bd1cc0491 |
| i2-1-8023de74.9 | 11f59c1c82807afe | 11f59c1c82807afe |
| i2-1-a602bca1.0 | b26fbf383929f7b6 | b26fbf383929f7b6 |
| i2-1-a602bca1.1 | c03bc1d912ef8741 | c03bc1d912ef8741 |
| i2-1-a602bca1.2 | 9fb0d1a13c662f42 | 9fb0d1a13c662f42 |
| i2-1-a602bca1.3 | 0579c14dc0c292f5 | 0579c14dc0c292f5 |
| i2-1-a602bca1.4 | 31d654bf46af62e7 | 31d654bf46af62e7 |
| i2-1-a602bca1.5 | f687e594ce367d02 | f687e594ce367d02 |
| i2-1-a602bca1.6 | 4e64bf424335fe3d | 4e64bf424335fe3d |
| i2-1-aacde5b1.0 | 4899194e93f5bae5 | 4899194e93f5bae5 |
| i2-1-aacde5b1.1 | c97764c684f3a262 | c97764c684f3a262 |
| i2-1-aacde5b1.2 | dc104754a9a6f0f4 | dc104754a9a6f0f4 |
| i2-1-aacde5b1.3 | 595bf0a7622ead2c | 595bf0a7622ead2c |
| i2-1-aacde5b1.4 | 78e6595d7ed0926d | 78e6595d7ed0926d |
| i2-1-aacde5b1.5 | e2ef5c2649ffa2ee | e2ef5c2649ffa2ee |
| i2-1-aacde5b1.6 | 57289ac953aa0f96 | 57289ac953aa0f96 |
| i2-1-aacde5b1.7 | 5ca58cfc26e6bf8d | 5ca58cfc26e6bf8d |
| i2-1-be91575f.0 | 889509b6b4941ff8 | 889509b6b4941ff8 |
| i2-1-be91575f.1 | 1d4f7d8fa8a0a065 | 1d4f7d8fa8a0a065 |
| i2-1-be91575f.2 | 12ba78e8ba3ce69b | 12ba78e8ba3ce69b |
| i2-1-be91575f.3 | 43d1e94d3394c190 | 43d1e94d3394c190 |
| i2-1-be91575f.4 | 2c7c9f4186f7abda | 2c7c9f4186f7abda |
| i2-1-be91575f.5 | 5bddf8659f638039 | 5bddf8659f638039 |
| i2-1-be91575f.6 | c8197ebf59e79ff9 | c8197ebf59e79ff9 |
| i2-1-cc44e0ba.0 | 6ec1c345cbbbae62 | 6ec1c345cbbbae62 |
| i2-1-cc44e0ba.1 | 29f2e8d4d81d4d6c | 29f2e8d4d81d4d6c |
| i2-1-cc44e0ba.2 | 9c261d3feda7fd54 | 9c261d3feda7fd54 |
| i2-1-cc44e0ba.4 | e741289dc656a78b | e741289dc656a78b |
| i2-1-cc44e0ba.5 | 8392020bb7ac0a04 | 8392020bb7ac0a04 |
| i2-1-f924dd16.4 | 37b3d3ce9a89b4db | 37b3d3ce9a89b4db |
| i2-1-f924dd16.5 | 79eae1ba6eb2b604 | 79eae1ba6eb2b604 |
| i2-1-f924dd16.7 | 145e24a79817cecd | 145e24a79817cecd |
| i2-1-f924dd16.8 | 80bfd5cfb30d67a7 | 80bfd5cfb30d67a7 |
| i2-1-fe8ab197.0 | ffd3bb4cf5e21376 | ffd3bb4cf5e21376 |
| i2-1-fe8ab197.1 | d052cc352ee7b1f6 | d052cc352ee7b1f6 |
| i2-1-fe8ab197.2 | 8dce527ffa191aff | 8dce527ffa191aff |
| i2-1-fe8ab197.3 | 6670ef2b7eab6fd7 | 6670ef2b7eab6fd7 |
| i2-1-fe8ab197.4 | 11efc3c8db5b9dd9 | 11efc3c8db5b9dd9 |
| i2-1-fe8ab197.5 | 00e6ffc8f524955d | 00e6ffc8f524955d |
| i2-1-fe8ab197.6 | 0da260f4c38b3ed9 | 0da260f4c38b3ed9 |
| i2-1-fe8ab197.7 | 2d76064a85f7efc1 | 2d76064a85f7efc1 |


# Set A

Reviewer: a separate pass 4 agent that did not write or earlier review these questions. Date: 2026-11-24. Same file and method as set B above; another fixer was editing other questions in the file at the same time, so only the ids below were read.

## Scope and method
- Checked the 75 questions listed for this set (10 cards). Each was hashed at the start and again at the end with `questionHash(shapeExamQuestion(q).q)`: none changed.
- For each: the key, every why line, the explain and any edge and runner, against the sources below, `cards/d2-cards.r7.json` and `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1. CONTESTED, or an absolute a source read contradicts, is a FAIL.
- No question and no stamp was edited.

## Sources read this pass
- CISA, Defining Insider Threats, https://www.cisa.gov/topics/physical-security/insider-threat-mitigation/defining-insider-threats : insider "any person who has or had authorized access to or knowledge of an organization's resources"; negligent insiders usually know the policies; accidental insiders "mistakenly" cause risk; collusive threats work with "an external threat actor"; third-party threats from contractors or vendors given access.
- NIST CSRC glossary, threat actor, https://csrc.nist.gov/glossary/term/threat_actor : SP 800-150 "An individual or a group posing a threat"; SP 800-221; NISTIR 8286.
- NIST CSRC glossary, advanced persistent threat, https://csrc.nist.gov/glossary/term/advanced_persistent_threat : sophisticated expertise and significant resources; pursues objectives repeatedly over an extended period; adapts to defenders.
- UK NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem, https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem : attackers threaten to leak stolen data; some groups extort without encryption; initial access brokers sell access; ransomware actors buy exploit code.
- Verizon 2025 DBIR Executive Summary, https://www.verizon.com/business/resources/reports/2025-dbir-executive-summary.pdf (text extracted with pdfjs): "approximately 28% of incidents involving those [state-sponsored] actors had a Financial motive".
- CISA AA25-343A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a : GRU unit 74455 likely helped create and fund CARR; CISM created NoName057(16); the groups run "less sophisticated, lower-impact attacks" than APT groups, use default or weak passwords on exposed VNC, DDoS, defacement and hack and leak, and pose as volunteer hacktivists.
- MITRE ATT&CK G0016 APT29, https://attack.mitre.org/groups/G0016/ : attributed to Russia's SVR; "has obtained and used a variety of tools including Mimikatz, SDelete, Tor, meek, and Cobalt Strike"; also AdFind and BloodHound.
- No page failed to load (the DBIR PDF came back as binary and was read through pdfjs).

## Totals
- Checked: 75. PASS: 69. FAIL: 6 (two of them CONTESTED: 765d31b4.1, 765d31b4.9).
- Error rate: 6 / 75 = 8.0%.
- Pattern: why lines that rule out a nation-state by low skill or noise ("a state actor would not"), and why lines that treat public tools as the mark of an unskilled attacker. Both are absolutes the sources contradict: state-created fronts run basic, noisy attacks (AA25-343A) and APTs use public tools (APT29). Also the chapter's own line 99 ("the money motive does" separate organized crime from a nation-state) contradicts its line 33 and the DBIR; worth fixing in d2a.md too, outside this pass.
- Changed while working: none.

## Questions

| id | verdict | source | problem / note | proposed fix |
|---|---|---|---|---|
| i2-1-28f3af6b.0 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.1 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.2 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.3 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.4 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.5 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.7 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-28f3af6b.9 | PASS | NCSC/NCA ecosystem paper (extortion for payment is criminal); CISA AA25-343A (hacktivist fronts deface, DDoS, hack and leak); card Hacktivist; d2a.md Hacktivist | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.0 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.1 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.2 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.3 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.5 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.6 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.7 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.8 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-2cf358a6.9 | PASS | card Shadow IT (internal, usually not malicious, unmanaged and unpatched, convenience or slow approval); d2a.md Shadow IT | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.0 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.1 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.3 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.5 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.6 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.8 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-34d297c4.9 | PASS | NIST CSRC threat actor (SP 800-150, SP 800-221, NISTIR 8286); card Attributes of threat actors; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.0 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.1 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.2 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.3 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.4 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.5 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.6 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-595d0ac6.9 | PASS | NIST CSRC threat actor (SP 800-150 "An individual or a group posing a threat"); CISA Defining Insider Threats (unintentional threats); card Threat actors; d2a.md Threat actor | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.0 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.1 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.2 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.3 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.4 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.6 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.7 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.8 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-5d300acf.9 | PASS | CISA Defining Insider Threats (insider; negligence, accidental, intentional, collusive, third-party); card Insider threat; d2a.md Insider threat | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.0 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.1 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.2 | FAIL | CISA AA25-343A (state-created groups CARR, NoName057(16) run low-sophistication attacks with basic tools); card Unskilled attacker | Nation-state why says a state actor "would hide its tracks", an absolute: AA25-343A shows state-created groups running noisy, basic attacks under public personas. | Nation-state why: "Nothing links the scan to a government, and asking in public how to run a free scanner shows little skill." |
| i2-1-75573ecf.3 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.4 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.5 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-75573ecf.7 | FAIL | CISA AA25-343A (state-linked groups deface and seek attention under volunteer personas, "less sophisticated, lower-impact attacks"); card Unskilled attacker | Nation-state why says a state actor "would not" deface a site to boast; AA25-343A shows state-linked fronts defacing and seeking attention with low skill. | Nation-state why: "Nothing ties the defacement to a government, and a boast with no cause fits a notoriety seeker better." |
| i2-1-75573ecf.8 | FAIL | CISA AA25-343A (state-funded DDoS fronts with basic tools and limited capability); card Unskilled attacker | Nation-state why says a state actor "would not" send an undisguised default tool flood; AA25-343A shows state-funded groups running basic DDoS tools. | Nation-state why: "Nothing ties the traffic to a government, and an undisguised default tool from one address fits a low-skill attacker better." |
| i2-1-75573ecf.9 | PASS | NCSC/NCA ecosystem paper (bought tools, opportunistic access); card Unskilled attacker; d2a.md Unskilled attacker | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.1 | FAIL | MITRE ATT&CK G0016 APT29 (attributed to Russia's SVR; "has obtained and used a variety of tools including Mimikatz, SDelete, Tor, meek, and Cobalt Strike"); NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: persistence, adapts to defenders) | Why line "Reusing public tools marks an unskilled attacker, not an advanced campaign" is contradicted: APT29 reuses public tools. CONTESTED distractor as written. | Option text: "A quick attack run once with downloaded tools". Why: "An APT is defined by a long campaign that adapts, not by its tools; APTs use public tools too, alongside custom ones." |
| i2-1-765d31b4.2 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: extended period, adapts to defenders); DBIR 2025 (28% of state-sponsored incidents financial); card Nation-state; d2a.md line 33 | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.4 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: extended period, adapts to defenders); DBIR 2025 (28% of state-sponsored incidents financial); card Nation-state; d2a.md line 33 | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.6 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: extended period, adapts to defenders); DBIR 2025 (28% of state-sponsored incidents financial); card Nation-state; d2a.md line 33 | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.7 | PASS | NIST CSRC APT (SP 800-30 Rev. 1, SP 800-39: extended period, adapts to defenders); DBIR 2025 (28% of state-sponsored incidents financial); card Nation-state; d2a.md line 33 | Key correct; every why line, the explain and any edge true. | none |
| i2-1-765d31b4.9 | FAIL | MITRE ATT&CK G0016 APT29 (Mimikatz, Cobalt Strike, AdFind, BloodHound); NIST CSRC APT | Distractor "Relying on downloaded public tools" is defensible as expected APT behavior (APT29 relies on Cobalt Strike and Mimikatz), and its why "Reusing public tools marks an unskilled attacker" is contradicted. CONTESTED. | Option text: "Running public tools on default settings". Why: "Default settings with no stealth mark an unskilled attacker; APTs also use public tools but tune them, add custom ones and hide." |
| i2-1-b0dd9537.1 | PASS | NCSC/NCA ecosystem paper (access brokers sell access, extortion only, bought exploit code); DBIR 2025; card Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.2 | PASS | NCSC/NCA ecosystem paper (access brokers sell access, extortion only, bought exploit code); DBIR 2025; card Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.3 | FAIL | Verizon 2025 DBIR executive summary ("approximately 28% of incidents involving those [state-sponsored] actors had a Financial motive"); card Nation-state keyPoints (decide by who is behind the attack, not by the motive alone); d2a.md line 33 | Key is right, but the explain says "Skill and funding do not separate organized crime from a nation-state; the money motive does", an absolute the DBIR and the nation-state card contradict. | Explain: "Skill and funding do not separate organized crime from a nation-state. A quick ransom with no sign of state links points to organized crime, though some states also steal money, so who is behind the attack decides." |
| i2-1-b0dd9537.6 | PASS | NCSC/NCA ecosystem paper (access brokers sell access, extortion only, bought exploit code); DBIR 2025; card Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.7 | PASS | NCSC/NCA ecosystem paper (access brokers sell access, extortion only, bought exploit code); DBIR 2025; card Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-b0dd9537.9 | PASS | NCSC/NCA ecosystem paper (access brokers sell access, extortion only, bought exploit code); DBIR 2025; card Organized crime | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.0 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.1 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.2 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.4 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.5 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.6 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.7 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.8 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-d01a9792.9 | PASS | CISA Defining Insider Threats (insider = authorized access, third parties); card Internal vs external; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.0 | PASS | NIST CSRC APT (significant resources); card Resources/funding; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.1 | PASS | NIST CSRC APT (significant resources); card Resources/funding; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.2 | PASS | NIST CSRC APT (significant resources); card Resources/funding; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |
| i2-1-f924dd16.3 | PASS | NIST CSRC APT (significant resources); card Resources/funding; d2a.md attributes | Key correct; every why line, the explain and any edge true. | none |

## Hashes (start and end, first 16 hex)

| id | start | end |
|---|---|---|
| i2-1-28f3af6b.0 | f83efeea550a3f7e | f83efeea550a3f7e |
| i2-1-28f3af6b.1 | 555e51371b25c548 | 555e51371b25c548 |
| i2-1-28f3af6b.2 | 8f21d4d2b84fe4e1 | 8f21d4d2b84fe4e1 |
| i2-1-28f3af6b.3 | 2a83804909f69e36 | 2a83804909f69e36 |
| i2-1-28f3af6b.4 | b65ab5ad9447d9db | b65ab5ad9447d9db |
| i2-1-28f3af6b.5 | d8310b346e8afae3 | d8310b346e8afae3 |
| i2-1-28f3af6b.7 | e5e1ab5b7ac25842 | e5e1ab5b7ac25842 |
| i2-1-28f3af6b.9 | 36fc6139b22e86b4 | 36fc6139b22e86b4 |
| i2-1-2cf358a6.0 | 9acc9962803e2088 | 9acc9962803e2088 |
| i2-1-2cf358a6.1 | 1272acb7cdc45c31 | 1272acb7cdc45c31 |
| i2-1-2cf358a6.2 | 463667cf6a1cbc96 | 463667cf6a1cbc96 |
| i2-1-2cf358a6.3 | f3f803af41a5047f | f3f803af41a5047f |
| i2-1-2cf358a6.5 | e18851c6489c58d1 | e18851c6489c58d1 |
| i2-1-2cf358a6.6 | 0dba0e6a176d9224 | 0dba0e6a176d9224 |
| i2-1-2cf358a6.7 | aba3850b7a651c8a | aba3850b7a651c8a |
| i2-1-2cf358a6.8 | 4d3e6436fc011d1a | 4d3e6436fc011d1a |
| i2-1-2cf358a6.9 | e45a82c7eedc54d9 | e45a82c7eedc54d9 |
| i2-1-34d297c4.0 | 30d75d5730e68298 | 30d75d5730e68298 |
| i2-1-34d297c4.1 | c1149f2881500209 | c1149f2881500209 |
| i2-1-34d297c4.3 | e470b2e5d1c09269 | e470b2e5d1c09269 |
| i2-1-34d297c4.5 | 59868784469c651f | 59868784469c651f |
| i2-1-34d297c4.6 | bc30396efb5b2cc9 | bc30396efb5b2cc9 |
| i2-1-34d297c4.8 | a7e681898f994a20 | a7e681898f994a20 |
| i2-1-34d297c4.9 | 5495f954a9b13096 | 5495f954a9b13096 |
| i2-1-595d0ac6.0 | d869c662825c82e6 | d869c662825c82e6 |
| i2-1-595d0ac6.1 | fefaa973afed0e8f | fefaa973afed0e8f |
| i2-1-595d0ac6.2 | fd6875dcb961f919 | fd6875dcb961f919 |
| i2-1-595d0ac6.3 | 75698bc88cbac74a | 75698bc88cbac74a |
| i2-1-595d0ac6.4 | c787f29013271958 | c787f29013271958 |
| i2-1-595d0ac6.5 | 1f6a4909a74bf5fd | 1f6a4909a74bf5fd |
| i2-1-595d0ac6.6 | 9bc04e4a3fc079f4 | 9bc04e4a3fc079f4 |
| i2-1-595d0ac6.9 | bec6f6f337d759c4 | bec6f6f337d759c4 |
| i2-1-5d300acf.0 | cd8c08e2a547a14b | cd8c08e2a547a14b |
| i2-1-5d300acf.1 | c83f99610322f1fc | c83f99610322f1fc |
| i2-1-5d300acf.2 | 262da3d3cf9ee1c5 | 262da3d3cf9ee1c5 |
| i2-1-5d300acf.3 | d93e121f7a7e01f6 | d93e121f7a7e01f6 |
| i2-1-5d300acf.4 | c1f096a0c3753db0 | c1f096a0c3753db0 |
| i2-1-5d300acf.6 | 339d3ec2548bd13c | 339d3ec2548bd13c |
| i2-1-5d300acf.7 | ed9a67424ac183d8 | ed9a67424ac183d8 |
| i2-1-5d300acf.8 | 419af012ca8b0c1e | 419af012ca8b0c1e |
| i2-1-5d300acf.9 | 0342114752aacd24 | 0342114752aacd24 |
| i2-1-75573ecf.0 | b2918f0ec3528510 | b2918f0ec3528510 |
| i2-1-75573ecf.1 | b72059f5b3797a42 | b72059f5b3797a42 |
| i2-1-75573ecf.2 | b2b4e704fec94398 | b2b4e704fec94398 |
| i2-1-75573ecf.3 | f5c24019759df413 | f5c24019759df413 |
| i2-1-75573ecf.4 | d46b9d5283daad0b | d46b9d5283daad0b |
| i2-1-75573ecf.5 | 4141f12280d4ee70 | 4141f12280d4ee70 |
| i2-1-75573ecf.7 | 2d30863784f3645f | 2d30863784f3645f |
| i2-1-75573ecf.8 | 874ad4ad4ecb9fb8 | 874ad4ad4ecb9fb8 |
| i2-1-75573ecf.9 | e8c5f39782fc8c33 | e8c5f39782fc8c33 |
| i2-1-765d31b4.1 | 24b389db5e267933 | 24b389db5e267933 |
| i2-1-765d31b4.2 | a494fb49d7259f38 | a494fb49d7259f38 |
| i2-1-765d31b4.4 | d29edd10e51912d1 | d29edd10e51912d1 |
| i2-1-765d31b4.6 | d57114fb14b99845 | d57114fb14b99845 |
| i2-1-765d31b4.7 | ace380c32ae0aa48 | ace380c32ae0aa48 |
| i2-1-765d31b4.9 | 769bcac7d8f97ead | 769bcac7d8f97ead |
| i2-1-b0dd9537.1 | 65e1d0ba4bb88681 | 65e1d0ba4bb88681 |
| i2-1-b0dd9537.2 | b6846781eb28f039 | b6846781eb28f039 |
| i2-1-b0dd9537.3 | a0f19d7bfc176aed | a0f19d7bfc176aed |
| i2-1-b0dd9537.6 | aaed5294633af8df | aaed5294633af8df |
| i2-1-b0dd9537.7 | 8ccee4fac43ea0f8 | 8ccee4fac43ea0f8 |
| i2-1-b0dd9537.9 | 33aa833832702303 | 33aa833832702303 |
| i2-1-d01a9792.0 | 28ea0849c5238fea | 28ea0849c5238fea |
| i2-1-d01a9792.1 | 667bf987cdfbd060 | 667bf987cdfbd060 |
| i2-1-d01a9792.2 | bd2137f81c6defba | bd2137f81c6defba |
| i2-1-d01a9792.4 | 4b95e6baeca65c36 | 4b95e6baeca65c36 |
| i2-1-d01a9792.5 | a262290089a77364 | a262290089a77364 |
| i2-1-d01a9792.6 | f74a3f97d3fd87ff | f74a3f97d3fd87ff |
| i2-1-d01a9792.7 | c54a69415406c565 | c54a69415406c565 |
| i2-1-d01a9792.8 | 0844f5093abfeed2 | 0844f5093abfeed2 |
| i2-1-d01a9792.9 | 27e0124de414c1a3 | 27e0124de414c1a3 |
| i2-1-f924dd16.0 | 6e34faec26d59f99 | 6e34faec26d59f99 |
| i2-1-f924dd16.1 | dc0f6546a7a616a1 | dc0f6546a7a616a1 |
| i2-1-f924dd16.2 | 4b4ff459d039ed40 | 4b4ff459d039ed40 |
| i2-1-f924dd16.3 | 1453a6aaf1ae4318 | 1453a6aaf1ae4318 |
