# Fact check, 2-2.json indexes 110-219

i2-2-3daafe07.9 | IMPRECISE | The why lines for "Reach the internet but not internal servers" and "Reach internal servers..." say an unauthorized 802.1X port gives "no general network access, internet included". On real switches a port that gets no EAPOL reply can fall back to a guest VLAN or MAC authentication bypass (MAB), and a guest VLAN often gives internet-only access. So a prepared candidate can argue the internet-only distractor. Cisco also passes CDP/STP frames, which "essentially" already covers. | Add "with no guest VLAN or MAB fallback configured" to the stem, or soften the two why lines to "gives no general access unless a guest VLAN or MAB fallback is set up". | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/sec/b_179_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
i2-2-d05d1d80.4 | IMPRECISE | The key's why ("A hard-coded password cannot be replaced") and the explain ("cannot be changed") are absolute. CWE-798 says administrators usually cannot change or disable it without modifying the program or patching the product, so a vendor firmware fix can remove it. | Say "cannot be changed by the owner; only a vendor firmware fix removes it" in the why line and the explain. | https://cwe.mitre.org/data/definitions/798.html
i2-2-5e68d194.7 | GIVEAWAY | The ask says "Which controls does the supply chain card name?". Every distractor is an obvious control for another vector (typosquatting, macros, Bluetooth), so naming the card hands over both keys. | Ask "Which controls reduce risk from these third parties?" and use distractors from the provider guidance that are not on the card, or controls that sound right but are wrong (for example a yearly questionnaire alone). | n/a (item design)
i2-2-de32c64f.3 | GIVEAWAY | The ask says "the control the MSP card names for this gap", and the only MSP-related option is the key. The distractors are lookalike domains, USB and Bluetooth. | Use the other MSP controls as distractors (more MFA, narrower scoping, a contract clause), which the stem already rules out. | n/a (item design)
i2-2-7ed0784b.3 | GIVEAWAY | The ask says "Which step does the card list", and the only vendor-related option is the key. The distractors are macros, typosquatting and Bluetooth. | Use distractors about vendor access that are wrong for "before connecting" (for example monitor its sign-ins after go-live, or give it a shared account). | n/a (item design)
i2-2-7ed0784b.5 | GIVEAWAY | The ask says "Which controls does the vendor card name? (Select TWO)", and the three distractors (macros, typosquatting, Bluetooth) are plainly other vectors. | Use plausible but wrong access controls as distractors (a shared vendor account, standing always-on access, a password-only VPN). | n/a (item design)
i2-2-65e2fa17.2 | GIVEAWAY | The stem says "she must follow the supplier card", and the only hardware-integrity option is the key. The distractors are Bluetooth, typosquatting and macro scanning. | Use distractors about hardware that are wrong (install and patch, change factory passwords, trust the distributor's label). | n/a (item design)
i2-2-65e2fa17.3 | GIVEAWAY | The ask says "Which purchasing rule fits the supplier card?". Only the key is about where parts are bought, so the card name points straight to it. | Use purchasing-style distractors (lowest bid, any marketplace seller with good reviews, buy spares in bulk from a reseller). | n/a (item design)
i2-2-65e2fa17.7 | GIVEAWAY | The ask says "Which controls does the supplier card name? (Select TWO)", and the distractors are controls for other vectors (typosquatting, default passwords, MFA). | Use hardware-buying distractors that sound plausible but are wrong (patch on install, test functions only, lowest-price reseller). | n/a (item design)

## Counts
- Questions checked: 110 (indexes 110 to 219)
- WRONG: 0
- CONTESTED: 0
- IMPRECISE: 2
- GIVEAWAY: 7
- Total problem lines: 9

## Claims confirmed, no change needed (for the record)
- Provider controls: a dedicated VPN, MSP accounts kept out of admin groups, accounts disabled when not in use, accounts restricted to the systems they manage, logging (TA18-276B). Contracts that cover security requirements and incident notification, MFA on MSP accounts, accounts disabled when unused (AA22-131A). These support .3, .5, .9 (5e68d194) and .8 (de32c64f).
- WPA3: required for Wi-Fi CERTIFIED devices, requires PMF, disallows legacy protocols, better protection against password guessing (Wi-Fi Alliance). This supports 14b90d03.4 and .8.
- BlueBorne: needs no pairing, works even in non-discoverable mode, fixed by vendor patches (Malwarebytes, CERT/CC). This supports e2b7ce9e.4.
- The built-in Windows Guest account signs in with no password and is disabled by default (Microsoft). This supports d05d1d80.3.
- 802.1X roles: supplicant, authenticator (the switch relays EAP), authentication server (Cisco). This supports 3daafe07.4.

## URLs fetched (content returned)
1. https://www.cisa.gov/news-events/alerts/2018/10/03/advanced-persistent-threat-activity-exploiting-managed-service-providers
2. https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a
3. https://www.wi-fi.org/discover-wi-fi/security
4. https://www.kb.cert.org/vuls/id/240311
5. https://csrc.nist.gov/pubs/sp/800/121/r2/upd1/final
6. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-121r2-upd1.pdf (downloaded, but the text could not be extracted, so it was not used)
7. https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/accounts-guest-account-status
8. https://cwe.mitre.org/data/definitions/798.html
9. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/sec/b_179_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
10. https://www.malwarebytes.com/blog/news/2017/09/blueborne-bluetooths-airborne-influenza
11. https://www.cisa.gov/resources-tools/resources/secure-design-alert-how-manufacturers-can-protect-customers-eliminating-default-passwords
12. https://csrc.nist.gov/glossary/term/supply_chain

Failed fetches (not used as sources): https://www.armis.com/research/blueborne/ (403), https://www.securityweek.com/billions-devices-potentially-exposed-new-bluetooth-attack/amp/ (403), https://csrc.nist.gov/glossary/term/rogue_access_point (404), https://csrc.nist.gov/glossary/term/evil_twin (404), https://www.cisa.gov/secure-by-design (404), https://getcertified.ecpi.edu/wp-content/uploads/2024/03/CompTIA-SecurityPlus701-Objectives-2.0-Threats-Vulnerabilities-and-Mitigations.pdf (redirected, not followed).

## Unverified
- Bluetooth range (e2b7ce9e.8): the SP 800-121 PDF text could not be read. The key is still the best answer.
- Unique setup passwords or a forced change at setup (d05d1d80.6 explain): the CISA alert page fetched does not spell this out, and only secondary press coverage says it. The claim is plausible but unverified against the alert PDF.
- The 2.3 supply chain sub-items (service, hardware and software provider; 5e68d194.4, 65e2fa17.8): seen only in search result snippets of the CompTIA objectives. The objectives document itself was not fetched.
