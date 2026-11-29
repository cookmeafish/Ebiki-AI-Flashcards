# Objective 2.3 sweep: independent verification of the applied fixes

Checked: [2026-11-29-sweep-2-3-sources.md](2026-11-29-sweep-2-3-sources.md) (the sweep), [2026-11-29-sweep-2-3-applied.md](2026-11-29-sweep-2-3-applied.md) (the applied log), and the diffs `d2-cards.r13.json` to `r14.json` and `d2a-knowledge.r19.md` to `r20.md`. The reviewer did not write the fixes. Nothing in the course files was edited.

## Shape

- `d2-cards.r14.json` parses: 156 cards in r13 and r14, the same keys in the same order on every card. Only 7 fields changed (68 keyPoints, 70 definition, 71 definition, 77 example, 83 keyPoints, 85 example, 86 keyPoints), as the log says.
- `d2a-knowledge.r20.md`: 1075 lines in both versions. 11 lines changed (800, 804, 856, 867, 871, 876, 927, 990, 1017, 1067); no `###` section is over 3,500 characters.
- No em dash or en dash in either file. The new text adds no hyphen or " - ".

## Primary sources read this session

- P1. Microsoft MSRC, "Customer Guidance for WannaCrypt attacks": "we are taking the highly unusual step of providing a security update for all customers" "to protect Windows platforms that are in custom support only, including Windows XP, Windows 8, and Windows Server 2003."
- P2. Microsoft Learn, "Extended Security Updates (ESU) program for Windows 10": "ESU is a paid program"; "The ESU program enables PCs to continue to receive critical and important security updates through an annual subscription service after support ends."
- P3. NIST SP 800-193 (PDF, text pulled out locally): "Firmware should only be loaded from an authorized source, typically either the manufacturer of the system or of the platform device."
- P4. Apache Logging Services security page, CVE-2021-44228: affected `[2.0-beta9, 2.3.1) ∪ [2.4, 2.12.2) ∪ [2.13.0, 2.15.0)`; "Note that only the log4j-core JAR file is impacted by this vulnerability"; "An attacker who can control log messages or log message parameters can execute arbitrary code".
- P5. CISA AA22-131A: "threat actors can use a vulnerable MSP as an initial access vector to multiple victim networks"; "implement MFA on all accounts that have access to customer environments".
- P6. OWASP XSS Prevention Cheat Sheet: "When you use a modern web framework, you need to know how your framework prevents XSS and where it has gaps"; "There are many different output encoding methods because browsers parse HTML, JS, URLs, and CSS differently"; "Output encoding is not perfect. It will not always prevent XSS."
- P7. NIST CSRC glossary, zero-day attack: "An attack that exploits a previously unknown hardware, firmware, or software vulnerability."
- P8. NIST SP 800-94 (PDF): "Signature-based detection is very effective at detecting known threats but largely ineffective at detecting previously unknown threats".
- P9. NIST SP 800-124r2 (PDF): "jailbreaking or rooting a device bypasses built-in restrictions on security, OS use, and other functions"; management can "Limit or prevent access to enterprise services based on the mobile device's OS version (including whether the device has been rooted/jailbroken)".
- P10. NSA, "Mitigating Cloud Vulnerabilities" (22 January 2020). The media.defense.gov copy still answers 403; the identical PDF was read from the Internet Archive copy of that URL (8 pages). "Misconfiguration / Prevalence: widespread; Attacker Sophistication: low"; "misconfiguration of cloud resources remains the most prevalent cloud vulnerability and can be exploited to access cloud data and services. Often arising from cloud service policy mistakes or misunderstanding shared responsibility"; "Poor Access Control / Prevalence: widespread; Attacker Sophistication: moderate"; "Shared Tenancy Vulnerabilities / Prevalence: rare; Attacker Sophistication: high"; supply chain also "Prevalence: rare; Attacker Sophistication: high"; "Use multi-factor authentication with strong factors"; "Do not include API keys in software version control systems".
- P11. Microsoft Learn, "Shared responsibility in the cloud": "For all cloud deployment types, you own your data and identities"; matrix row "Configurations and settings | Customer | Customer | Customer | Customer"; "Outdated hardware ... might no longer receive security updates from vendors, which creates permanent security gaps."

No primary source was found on how root reaches apps after a jailbreak (Apple's jailbreak support page could not be reached; a search gave only news copies of it).

## Verdict per change

| # | Where | Verdict | Source | Notes |
|---|---|---|---|---|
| 1 | chapter 800 | PASS | P1, P2 | Accurate and matches the 2.2 corrections (paid or emergency patches; isolation limits reach). Long but clear. |
| 2 | chapter 804 | PASS | P1, P2 | |
| 3 | card 71 definition | PASS | P1, P2 | Matches 2.2 card 35 ("normally stay open"). |
| 4 | chapter 856, last sentence | PASS | P1, P2 | P11 even uses "permanent security gaps" for outdated hardware, so the old word was defensible; the new hedge is still true and in line with 2.2. |
| 5 | chapter 867 | PASS | P1, P2 | Agrees with line 866 (paid extension programs). |
| 6 | chapter 871 | PASS (wording) | P1, P2 | True. "no fix is normally coming" reads stiffly and differs from line 804. Optional: "EOL after support means normally no fix will come." |
| 7 | chapter 1017 | PASS | P7, P1 | "usually not called" is a fair hedge: line 1006 and card 86 define zero-day by "not yet fixed" too, so some writers would still call it one. |
| 8 | chapter 1067 table | PASS | P1, P2 | |
| 9 | card 70 definition | PASS (wording) | P3 | True. "normally come only from" pairs a hedge with an absolute. Optional: "Fixes normally come from the device or component manufacturer, and updates are often rare or ignored." |
| 10 | chapter 856, first sentence | PASS | P3 | Matches NIST's "system or ... platform device". |
| 11 | card 77 example | PASS | P4 | Only log4j-core, only some versions, only where logged text is attacker controlled. |
| 12 | chapter 927 | PASS | P5 | Same wording as the 2.2 correction. |
| D1 | chapter 876 | PASS | none ranks it | Now equals card 74; removes an unsourced ranking. |
| D4 | card 86 keyPoints | PASS | P7, P8 | Agrees with chapter 1011 and 1015. |
| D5 | chapter 990 | FAIL (soft) | P9 | "any app granted root" adds a mechanism no source read supports, and it does not fit iOS, where there is no root grant step; line 994 already says apps can run with root. Replace the sentence's middle so it rests on P9: "Both give the user full control of the device and let apps get around the limits the platform normally sets, which seriously weakens the platform's security model." |
| D5 | card 85 example | FAIL (soft) | P9 | Same problem. Replace with: "A user jailbreaks an iPhone, which disables protections and lets apps reach system files." (drops "any", the actual overstatement, and adds no mechanism). |
| D6 | card 83 keyPoints | PASS | P9 | Agrees with chapter 997. |
| D7 | card 68 keyPoints | PASS | P6 | Agrees with chapter 835. |

All changes are plain, short, in the course's own words (no run of source wording) and dash free. None reverses a 2.2 correction. No new absolute was added; the only new claim without a source is "granted root" (D5).

## Missed by the sweep

1. **Chapter line 861 (WRONG family, same as row 1):** "once support ends, often called end of service life (EOSL) or end of support, new security flaws are no longer fixed." It is the definition sentence of the EOL section, and it now disagrees with lines 800, 866 and 867. Replace "new security flaws are no longer fixed" with "new security flaws are normally no longer fixed". Source: P1, P2.
2. **Chapter line 915:** "It is widely reported as rating misconfiguration the most prevalent" can now rest on the primary itself (P10). Replace "It is widely reported as rating" with "It rates". The rest of the sentence matches P10 word for word in meaning (policy mistakes, misunderstanding shared responsibility; shared tenancy and supply chain rare, high skill). This resolves doubtful item 10.
3. **Chapter line 919 (optional):** "Breaches caused by a flaw on the provider's side are reported far less often than customer misconfiguration." It counts breaches, which P10 does not do. Closer to P10: "Provider-side flaws, such as shared tenancy flaws, are rated rare; customer misconfiguration is rated widespread."

Nothing else in the sweep's WRONG/OVERSTATED table was skipped: all 12 rows were applied as written.

## The 4 doubtful items left unchanged

- **Card 76 "Most cloud breaches come from customer misconfiguration, not the provider": OVERSTATED, fix it.** P10, now read, rates misconfiguration the most prevalent cloud VULNERABILITY, not the cause of most breaches, and rates poor access control "widespread" too. P11 puts configuration on the customer in every model. Replace keyPoints with: "Misconfiguration is rated the most common cloud weakness, and settings are the customer's job, not the provider's; know the shared responsibility model; protect APIs and identities with MFA".
- **Chapter 917 "multifactor authentication for every console and API user": mildly overstated, small fix advised.** P10 says "Use multi-factor authentication with strong factors" and P5 scopes MFA to accounts, not to programs; programs calling an API use keys, which the same sentence already covers ("keys kept in a secrets manager", matching P10 on API keys). Replace "multifactor authentication for every console and API user" with "multifactor authentication for every person who signs in". No new claim is added (the sweep's "short lived keys" idea was rightly left out).
- **Item 8, chapter 793 "The most common impacts are privilege escalation ... and remote code execution": agree to leave, optional fix.** No source was read for the ranking either way. If a fix is wanted, "Two common impacts are" removes the unsourced ranking and loses nothing.
- **Items 9 and 10: agree on 9, not on 10.** Item 9 (card 84 and chapter 981) is dated, not wrong: card 84 says EU users "may also" use alternative marketplaces, which does not claim it is the only other route. Item 10 should now be fixed as in "Missed" 2, since the primary was read.

## Not verified

- Apple's own jailbreak support text was not read directly (the page could not be found at the tried URL).
- The course build and bank were not run (no check mode; the applied log says the rebuild waits for the next bank ship). Bank strings that quote cards 68, 70, 71, 77, 83, 85 and 86 still hold r13 text.
