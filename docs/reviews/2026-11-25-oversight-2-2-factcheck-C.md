# Fact check 2-2.json, indexes 220-329

i2-2-9587385b.2 (idx 222) | IMPRECISE | BEC why line rejects BEC because "no payment is requested", but BEC also covers requests for sensitive data (IC3), and a sign-in request is a data request. The real reason is that nothing says the mail came from a compromised or spoofed business mailbox. | Why: "BEC sends a fraud request from a compromised or spoofed business mailbox; this is a credential lure from an outside sender." Add "from an outside address" to the stem. | https://www.ic3.gov/PSA/2024/PSA240911
i2-2-ae80dcbc.5 (idx 235) | IMPRECISE | The standard name for this pattern is "callback phishing", also called telephone-oriented attack delivery (TOAD). "Callback vishing" is rarely used, so a candidate who knows the usual term may not recognise the key. | Explain: add "also called callback phishing or TOAD". | https://unit42.paloaltonetworks.com/?p=125832
i2-2-ae80dcbc.9 (idx 239) | IMPRECISE | The smishing why line says "The code came from the real system", but the stem never says so. It is only inferred. | "A real sign-in code was texted, likely triggered by the attacker; the lure is the call itself, so it is vishing." | unverified (stem reading only)
i2-2-95ceb31a.3 (idx 253) | IMPRECISE | The BEC why line says "BEC is payment fraud", which conflicts with idx 275 of the same bank and with IC3, which includes requests for employees' PII. | "BEC is a fraud request, usually for money or sensitive data, from a business mailbox; nothing here is a request." | https://www.ic3.gov/PSA/2024/PSA240911
i2-2-95ceb31a.6 (idx 256) | IMPRECISE | The stem never says the claim is false or spread on purpose, but the key's why line assumes both ("Deliberately spreading false claims"). Read as written, the posts could be misinformation, or even true. | Stem: add "The claim is false, and the accounts were created last week to push it." | https://essentialguide.docs.cisecurity.org/en/v1.41/bp/mdm_info.html
i2-2-fb0ca70e.9 (idx 279) | IMPRECISE | The why line and explain say "recovery depends on reporting within hours". The official guidance is "time is of the essence", with recovery most likely when the fraud is reported within 72 hours. | "Contact the bank at once and file with IC3; recovery is most likely when reported within 72 hours, and sooner is better." | https://www.fincen.gov/system/files/2026-04/RRPFactSheet.pdf
i2-2-7c218a79.3 (idx 303) | IMPRECISE | The explain uses an absolute: "The real brand's own systems are never touched." That holds for this scenario but not as a general rule, since a brand campaign can be paired with a compromise. | "In this case the real brand's own systems are not touched." | unverified (absolute wording; no source states it as a rule)
i2-2-3508513c.1 (idx 311) | GIVEAWAY | The ask says "one tied to web addresses", and "URL" in the key literally means web address. Only the key's wording matches the hint. | Drop the qualifier: "Which alternative name for typosquatting appears on its card?" | n/a

Checked and found sound, against these sources:
- The "Phishing names the email form" distractor lines (232, 237, 242, 245, 248) match CISA's split of phishing (email/web), vishing (voice) and smishing (SMS).
- Watering hole vs drive-by (294, 324, 325, 326, 329): MITRE T1189 and NIST.
- Mis/dis/malinformation definitions (250-255): CIS essential guide.
- TLD and homograph variants of lookalike domains (314, 316): MITRE T1583.001.
- AI voice cloning (238): IC3 PSA241203.

## Counts
- WRONG: 0
- CONTESTED: 0
- IMPRECISE: 7
- GIVEAWAY: 1
- Total problems: 8 of 110 questions

## URLs actually fetched
Content read:
1. https://csrc.nist.gov/glossary/term/phishing
2. https://www.ic3.gov/PSA/2024/PSA240911
3. https://attack.mitre.org/techniques/T1189/
4. https://www.ic3.gov/PSA/2024/PSA241203
5. https://www.fincen.gov/system/files/2026-04/RRPFactSheet.pdf
6. https://csrc.nist.gov/glossary/term/watering_hole_attack
7. https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks
8. https://attack.mitre.org/techniques/T1583/001/
9. https://unit42.paloaltonetworks.com/?p=125832
10. https://essentialguide.docs.cisecurity.org/en/v1.41/bp/mdm_info.html
11. https://www.cisa.gov/topics/election-security/foreign-influence-operations-and-disinformation (no definitions on the page)

Fetch attempted, no content (404 or 403):
- https://www.cisa.gov/sites/default/files/publications/mdm-incident-response-guide_508.pdf
- https://www.cisa.gov/mdm
- https://www.fcc.gov/spoofing
- https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-scams-and-crimes/business-email-compromise
- https://csrc.nist.gov/glossary/term/drive_by_download
- https://www.cisa.gov/sites/default/files/publications/information_manipulation_infographic_508.pdf
- https://www.ic3.gov/PSA/2017/PSA170213
