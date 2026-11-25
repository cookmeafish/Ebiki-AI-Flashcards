# Fact check: 2-2.json, indexes 0 to 109

i2-2-8b495cdb.8 (idx 38) | CONTESTED | The key, its why and the explain say smishing is "kept for" / "reserved for" SMS. Several authoritative definitions include messaging apps, e.g. IBM: "scammers use SMS or messaging apps". A candidate could argue the chat lure is smishing, so the absolute claim is not safe. Distractor "Smishing covers any lure on a phone" is still wrong, so the key survives. | Soften to "In Security+ usage, smishing names SMS text lures; a lure in a workplace chat tool is phishing over the IM vector" and drop "reserved". | https://www.ibm.com/think/topics/smishing
i2-2-8b31aa6a.6 (idx 96) | IMPRECISE | Explain says vulnerability scanners "also come in agent and agentless forms in objective 4.4". In SY0-701 4.4, "Agents/agentless" is its own item under monitoring Tools, separate from "Vulnerability scanners". This is from memory: the objectives PDF could not be read here, so it is unverified. | "...not the agent/agentless monitoring tools listed under objective 4.4." | unverified (objectives PDF fetched but not readable as text)
i2-2-a91a6faa.6 (idx 6) | IMPRECISE | The drive-by why says "with no lure sent to them", and the explain says drive-by downloads "wait for the victim to arrive at a site". Drive-by pages are often reached through a link sent in a phishing message or through malvertising, so "no lure" goes too far. The key is still right, because the stem stresses that the lure itself was sent to the person. | Why: "A drive-by infects a visitor while a page loads; the stem describes the lure itself being sent to staff." | unverified (NIST glossary page for drive-by returned 404)
i2-2-c4741f77.2 (idx 12) | IMPRECISE | "Breach studies rank phishing among the top three" with stolen credentials and exploited vulnerabilities is right for DBIR 2025: credential abuse 22% and exploitation 20% lead, with phishing third. The current DBIR page now leads with exploitation at 31%, so the ranking changes year to year. Key is correct. | Add "in recent Verizon DBIR editions" so the claim is dated and attributed. | https://www.verizon.com/about/news/2025-data-breach-investigations-report

No other problems found in indexes 0 to 109. Claims checked and confirmed:
- DMARC does not cover lookalike domains or display names (idx 13, 16, 27), per RFC 7489 sections 2.2 and 2.4.
- Office blocks macros in files with Mark of the Web, while trusted locations still run (idx 54), per Microsoft Learn.
- Double extension masquerading (idx 55), per MITRE T1036.007.
- SVG is XML that can carry JavaScript and is inspected less by filters (idx 40-49), per Mimecast.
- Steganography hides the existence of data (idx 45), per the NIST glossary.
- Support phases: mainstream, extended, then ESU (idx 101, 106, 108), per the Microsoft Fixed Lifecycle Policy.
- CISA lists email, text, social media DMs and calls as phishing channels (idx 31, 34).
No giveaway asks found. "On the defense list for email" (idx 14) does not give the key away, because training is also an email defense and the stem decides between them.

## Counts
- WRONG: 0
- CONTESTED: 1
- IMPRECISE: 3
- GIVEAWAY: 0
- Total flagged: 4 of 110

## URLs actually fetched
1. https://www.verizon.com/business/resources/reports/dbir/
2. https://www.verizon.com/about/news/2025-data-breach-investigations-report
3. https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked
4. https://attack.mitre.org/techniques/T1036/007/
5. https://www.rfc-editor.org/rfc/rfc7489
6. https://learn.microsoft.com/en-us/lifecycle/policies/fixed
7. https://www.cisa.gov/secure-our-world/recognize-and-report-phishing
8. https://csrc.nist.gov/glossary/term/steganography
9. https://www.ibm.com/think/topics/smishing
10. https://www.mimecast.com/resources/threat-intelligence/svg-attachment-abuse/
11. https://laurelridgeworkforce.com/wp-content/uploads/2025/01/CompTIA-Security-SY0-701-Exam-Objectives-1.pdf (downloaded; text not extractable here)
Failed: csrc.nist.gov glossary drive_by_download (404), war_dialing (404); CompTIA partner PDF and ECPI PDFs (redirected away).
