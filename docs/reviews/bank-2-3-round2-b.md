# Bank 2.3, round 2 B: passes 1, 3 and 4 on review B's fixed questions

Reviewer: an agent that did not write or fix these questions. Date: 2026-11-29. File `dev/careers/sources/security-plus-sy0-701/bank/2-3.json`, the 27 ids in the blind file (review B's 26 rewritten questions plus i2-3-61f00942.6). No question, stamp or bank file was edited; bank-stamp.mjs was not run. Course text: `dev/careers/out/next/security-plus-sy0-701.json` and `dev/careers/out/next/knowledge/d2a.md` section 2.3.
Related: [review B](bank-2-3-review-b.md), [fixes B](bank-2-3-fixes-b.md), [review A](bank-2-3-review-a.md), [1.3 pass 4](bank-1-3-pass4.md), [review brief](../../dev/careers/briefs/bank-review-brief.md).

## Method
- Blind solve first, from the blind file only (answers hidden): 27 of 27 matched the keys, all "confident". Mild wording tells noted on 01cada93.6, 01cada93.8, 72607afc.4, 72607afc.5, 37a7857a.5, 75b00eaa.5 (judged below; none fails).
- Hash check: `questionHash(shapeExamQuestion(q).q)` at start and end. 26 of 27 unchanged. **i2-3-61f00942.6 changed during this review** (rev 1 to rev 2: the other writer applied review A's fix, ask now "Which line shows the step that makes the written code run inside filemgr.exe?"). Both versions were judged; the verdict below is for rev 2 (end hash 65264dbe...cb6e). The blind answer (D on rev 1) was for the old text.
- Pass 1 / pass 4: every key, why, explain and edge against the card, the chapter and the primary sources below, all read in this session.
- Pass 3: giveaway first (could a reader who knows no security pick the key), exactly one defensible answer, option items, form and length, scene and decision reuse against bank/1-1.json to 2-3.json (keyword sweeps per topic, all 2.3 siblings listed and read).
- Each fix from the fixes log checked as landed (rev 2, text as logged).

## Primary sources read this session
- MITRE ATT&CK T1055.001 (DLL injection): write the DLL path into the target with VirtualAllocEx and WriteProcessMemory, then invoke it with CreateRemoteThread (LoadLibrary); detection analytic correlates remote allocation and write followed by remote thread creation; OpenProcess not named.
- NIST SP 800-125A Rev. 1 (PDF, text extracted): HYP-T1 VM escape, reasons "include (a) hypervisor design vulnerabilities or (b) malicious or vulnerable device drivers"; 2.2.4: non-standard VM instances from "a drift from standard as a result of a lapse in monitoring" could result in "any of the platform-level threats (HYP-T1 through HYP-T3)"; 2.2.5: uniform, centrally managed hypervisor configuration.
- NIST SP 800-124 Rev. 2 (PDF, text extracted): 3.1.7 "jailbreaking or rooting a device bypasses built-in restrictions on security, OS use, and other functions"; EMM can "Restrict which app stores may be used (e.g., limit access to official app stores, restrict sideloading apps)" and "Distribute the organization's apps from a dedicated mobile app store".
- NSA, Mitigating Cloud Vulnerabilities (2020; the PDF copy saved earlier in the scratch folder, text extracted this session): "Ensure that logging is enabled at all levels (e.g., user platform activity ...)", "Establish automated continuous monitoring for configuration changes", "Use CSP tools or techniques, such as Infrastructure as Code, to reduce the risk of misconfiguration", "Do not include API keys in software version control systems".
- OWASP Top 10 2021 A05 (GitHub source): "For upgraded systems, the latest security features are disabled or not configured securely"; repeatable hardening, environments configured identically; "An automated process to verify the effectiveness of the configurations and settings".
- OWASP Top 10 2021 A02 (GitHub source): old or weak algorithms or protocols "by default or in older code"; deprecated MD5 or SHA1; "Is the received server certificate and the trust chain properly validated?"; key management or rotation missing; keys checked into source repositories.
- IETF RFC 8996: TLS 1.0 and 1.1 formally deprecated; integrity of both "depends on a running SHA-1 hash"; downgrade discussion (sections 1.1 and 3).
- CISA SBOM page ("a nested inventory"); NIST CSRC glossary, Software Bill of Materials ("The SBOM enumerates these components in a product"); CSRC glossary, zero day attack ("exploits a previously unknown hardware, firmware, or software vulnerability").
- Failed or not used: the owasp.org and top10.owasp.org pages (redirect text only); the NSA URL on media.defense.gov (403); CSRC "jailbreak" (only the AI meaning).
- Resting on the card and chapter only: 751d05b0.4's "hypervisor configuration error" as an escape start (800-125A's drift line supports that escapes are not only unpatched code; no source names a hypervisor setting error outright, none contradicts); 72607afc.4 accountability wording.

## Totals
| Result | Count |
|---|---|
| Reviewed | 27 |
| PASS passes 1, 3 and 4 | 26 |
| FAIL | 1 (i2-3-75b00eaa.4, pass 3 decision reused) |
| CONTESTED | 0 |
| Fixes from the log that did not land | 0 |

## Questions
| id | p1 | p3 | p4 | problem / note | exact fix |
|---|---|---|---|---|---|
| i2-3-61f00942.6 | PASS | PASS | PASS | Changed mid-review to rev 2 (review A's fix). Line 3 is the only defensible line: MITRE T1055.001, CreateRemoteThread is what runs the written code. Rev 1 (sequence ask) would also have passed: MITRE's analytic and the chapter both name write then remote thread; review A's CONTESTED call is not supported by the source read. No tell: all four lines marked. | none |
| i2-3-e7fa81f3.5 | PASS | PASS | PASS | Fix landed. Old in use vs old in storage vs new in use; marks on both old lines. | none |
| i2-3-751d05b0.4 | PASS | PASS | PASS | Fix landed, all four options share the hedge. Writer's doubt: key rests on the chapter; 800-125A 2.2.4 (drift can lead to HYP-T1) supports that escapes come from more than unpatched code, nothing contradicts. INHERENT. | none |
| i2-3-751d05b0.5 | PASS | PASS | PASS | Fix landed; the stem's firewall sentence removes C as segmentation. | none |
| i2-3-01cada93.6 | PASS | PASS | PASS | Writer's doubt (plain meaning): the key is the plain meaning of the control tested ("configuration checks" for a setting), which the brief says is not a tell; decoys are real detection controls aimed elsewhere. NSA: continuous monitoring for configuration changes. WEAK. | none |
| i2-3-01cada93.8 | PASS | PASS | PASS | Writer's doubt (plain meaning): same as .6, WEAK. NSA: logging of user platform activity. C's why ("does not name the identity") holds for an alert as such. | none |
| i2-3-01cada93.9 | PASS | PASS | PASS | Fix landed; NSA names IaC against misconfiguration; OWASP A05 repeatable, identical environments. | none |
| i2-3-1e399052.2 | PASS | PASS | PASS | Fix landed; decoys all supplier-adjacent. | none |
| i2-3-1e399052.3 | PASS | PASS | PASS | Fix landed. Note: "trust in the third party" is also the key of i2-2-5e68d194.8 (what a supply chain ATTACK exploits); here the decision is why each provider widens the surface, decoys differ. WEAK overlap, not failed. | none |
| i2-3-1e399052.4 | PASS | PASS | PASS | Fix landed (counterfeit servers). Counterfeit hardware also appears in 37a7857a.5 and .2: inherent to a three-provider card. | none |
| i2-3-1e399052.5 | PASS | PASS | PASS | Fix landed; CSRC and CISA: an SBOM enumerates components, fixes nothing. No length tell (46 to 61 characters). | none |
| i2-3-72607afc.4 | PASS | PASS | PASS | Fix landed; mild form tell (key the only unqualified "wrong") judged WEAK: A and B also say "wrong". | none |
| i2-3-72607afc.5 | PASS | PASS | PASS | Writer's doubt: B and E may read as non-reasons. D (security terms) still tempts a reader without the concept; the keys are the card's definition (data or access). WEAK. | none |
| i2-3-37a7857a.3 | PASS | PASS | PASS | Fix landed; every option is about the running unit. | none |
| i2-3-37a7857a.5 | PASS | PASS | PASS | Fix landed (hologram). Picking the two physical items is the classification itself: INHERENT. | none |
| i2-3-9e632540.3 | PASS | PASS | PASS | Fix landed; decision is now SBOM vs installed-software inventory, distinct from i2-2-4037b670.4. | none |
| i2-3-75b00eaa.4 | PASS | FAIL | PASS | Decision reused: i1-4-bcc5302a.9 ("one storage key appeared in a leaked script ... Retiring the exposed key / Issuing a new key") already asks that an exposed key be replaced. Moving the key to a manager first does not change the decision. Facts are right (OWASP A02 rotation, keys in repositories). | Replace with an unused 2.3 decision (default or shared keys, chapter list item 2). stem: "A firmware reviewer at a smart lock maker finds that every lock ships with the same encryption key, and the key is printed in the public developer guide." detail: "every lock ships with the same encryption key". ask: "Which fix does the course give for this weakness?" A (null) "Encode the key in Base64 in the firmware", why "Encoding is not encryption, and the key is already public; it must be replaced." B (null) "Switch to AES-256 with the same key", why "A stronger cipher protects nothing while every attacker already holds the key." C (null) "Remove the key from the developer guide", why "Locks already in use still share a key that has been published; it must be replaced." D (key, item i2-3-75b00eaa) "Generate a unique key for each lock", why "The course says to generate keys properly instead of using default or shared ones, so one leaked key no longer opens every lock." explain: "Default, shared or exposed keys are a cryptographic weakness. The fix is properly generated keys, unique per device, kept in a key manager or hardware module and rotated." source card keyPoints, chapter "Cryptographic vulnerabilities". |
| i2-3-75b00eaa.5 | PASS | PASS | PASS | Fix landed. "old protocol version" vs "retired SSL and TLS releases": the key is the plain meaning of the weakness a downgrade needs (RFC 8996 1.1, 3; chapter), and C now also names something outdated. WEAK. | none |
| i2-3-75b00eaa.6 | PASS | PASS | PASS | Fix landed ("Allowing TLS 1.1 is a setting" in A's why and the edge). OWASP A02 and RFC 8996 place both findings under crypto. | none |
| i2-3-75b00eaa.7 | PASS | PASS | PASS | Fix landed. Card lists self-signed certs; OWASP A02 trust chain. Note: the two keys are the only options containing "certificate"; nothing in the ask points there, judged WEAK. | none |
| i2-3-ad6a05c1.5 | PASS | PASS | PASS | Fix landed; OWASP A05 automated verification. | none |
| i2-3-ad6a05c1.6 | PASS | PASS | PASS | Fix landed; OWASP A05 states exactly this case. | none |
| i2-3-7e2a523e.3 | PASS | PASS | PASS | Fix landed; 800-124r2 EMM restricts app stores and sideloading. Overlaps 4153d393.1 (MDM for both side loading and jailbreaking): inherent, MDM is the only control either card names. | none |
| i2-3-7e2a523e.4 | PASS | PASS | PASS | Fix landed; asks about risk, not the label, so the Microsoft "sideloading" usage no longer contests it. 800-124r2: distribute the organization's apps from a dedicated store. Key is the reassuring option among two "only/because" claims: WEAK. | none |
| i2-3-602a2706.3 | PASS | PASS | PASS | Writer's doubt vs the sweep: the sweep removed "any app granted root" (a mechanism) but kept "Apps can now run commands with root privileges" in the chapter; "can" matches the card's "root-level access" and 800-124r2's bypassed restrictions. B (carrier unlock) is a real neighbor. | none |
| i2-3-0a880ba1.4 | PASS | PASS | PASS | Fix landed. Note: phone OS images are often called "firmware" in everyday use; the course defines firmware as code below the OS and puts the kernel in the OS, so A stands. Optional: say "a server operating system vendor" instead of "a phone maker". | none (optional stem change above) |
| i2-3-0a880ba1.7 | PASS | PASS | PASS | Fix landed; chapter and card list behavior-based detection and least privilege; CSRC zero day attack. | none |

## Still weak (for the next reader)
- Plain-meaning keys (01cada93.6, .8, 75b00eaa.5) and lay-obvious decoys (72607afc.5 B and E) were passed as WEAK under the brief's rule; a stricter tell policy would revisit them first.
- 1e399052.3 shares its key idea (trust in third parties) with i2-2-5e68d194.8.
