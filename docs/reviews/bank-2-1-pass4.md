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
