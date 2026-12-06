# Objective 2.4 sweep: independent verification of the applied fixes

Checked: [2026-11-29-sweep-2-4-sources.md](2026-11-29-sweep-2-4-sources.md) (the sweep), [2026-12-06-sweep-2-4-applied.md](2026-12-06-sweep-2-4-applied.md) (the applied log), and the diffs `d2-cards.r16.json` to `r17.json`, `d2-extras.r5.json` to `r6.json` (both compared as parsed JSON, field by field) and `d2b-knowledge.r9.md` to `r10.md`. Method as in [2026-11-29-sweep-2-3-verify.md](2026-11-29-sweep-2-3-verify.md). The reviewer did not write the fixes. Nothing in the course files was edited.

## Shape

- `d2-cards.r17.json` parses: 156 cards in r16 and r17, the same keys in the same order on every card. Fields changed: 89 example, 90 definition, 96 keyPoints, 100 keyPoints, 109 keyPoints, 112 keyPoints, 116 keyPoints, 122 keyPoints, 124 keyPoints. Matches the log.
- `d2-extras.r6.json` parses: 6 entries in r5 and r6, same keys and order (`obj, extra, term, definition, example, category, keyPoints, sources`), same array lengths. Changed: 1 keyPoints[3], 4 keyPoints[2], 5 example, 5 keyPoints[4]. Matches the log.
- `d2b-knowledge.r10.md`: 1459 lines in both versions; 13 lines changed (31, 152, 167, 208, 309, 331, 348, 449, 551, 674, 693, 731, 930), as logged. Line endings are LF in both versions (no CR anywhere), so nothing changed there; both end with a blank line. Largest `###` section 2,952 characters with its newline (Injection attacks), under 4,000.
- No em or en dash in any of the three files. The new text adds no hyphen or " - " (the only hyphenated words on changed lines, "single-source", "card-skimming", were already there).
- No leftover of the removed facts in the live files (200,000, Europol, three days, 14:00, ATMs, the airline fine): checked by search.

## Primary sources read this session

- P1. CISA, "Indicators Associated With WannaCry Ransomware": "a requested ransom of .1781 bitcoins, roughly $300 U.S."; "reports of tens of thousands of infections in over 150 countries".
- P2. Microsoft Security Blog, "WannaCrypt ransomware worm targets out-of-date systems": "a ransom note which indicates a $300 ransom in Bitcoins as well as a timer".
- P3. NIST CSRC glossary, Trojan horse: "A computer program that appears to have a useful function, but also has a hidden and potentially malicious function that evades security mechanisms"; also "A useful or seemingly useful program that contains hidden code of a malicious nature that executes when the program is invoked." Neither requires a user to install it.
- P4. Dell SecureWorks CTU, "Wiper Malware Analysis Attacking Korean Financial Sector" (hosted on sophos.com/research): "If it is earlier than March 20, 2013 14:00, then Wiper B will sleep and periodically check the local time"; "Wiper A does not check for a specific time before running"; "Public reports indicate that affected systems were crashing at approximately 14:00 KST."
- P5. MITRE ATT&CK T1014 Rootkit: rootkits "hide the existence of malware by intercepting/hooking and modifying operating system API calls"; detection AN1061 "Unauthorized or anomalous loading of kernel-mode drivers or DLLs, concealed services".
- P6. Microsoft Learn, "Fileless threats": Type I "can be particularly difficult to detect because most antivirus products don't have the capability to inspect firmware"; "there's no one definition for fileless malware ... sometimes to describe malware families that do rely on files"; Type III "Files required to operate"; boot record: "Modern antivirus products have the capability to scan and restore it"; Defender "can inspect fileless threats even with heavy obfuscation".
- P7. MITRE ATT&CK T1008: "Adversaries may use fallback or alternate communication channels if the primary channel is compromised or inaccessible".
- P8. MITRE ATT&CK T1568.002: DGAs make it "much harder for defenders to block, track, or take over the command and control channel".
- P9. MITRE ATT&CK T1055.001: "Execution via DLL injection may also evade detection from security products"; its detection analytic correlates remote memory writes with remote thread creation and flags untrusted modules.
- P10. IETF RFC 4987: SYNs sent from "IP addresses (often spoofed)"; "end hosts should not rely on filtering policies to prevent attacks from spoofed segments"; floods aimed at network capacity are outside its scope.
- P11. Bock et al., USENIX Security 2021 abstract: reflective amplification attacks "to date have almost exclusively targeted UDP-based protocols"; "attackers can induce middleboxes to respond and amplify network traffic".
- P12. NIST SP 800-63B-4: failed attempts limited "to no more than 100 by disabling that authenticator", agencies "MAY impose lower limits"; "Passwords SHALL be salted and hashed"; Appendix A: "Password length is a primary factor in characterizing password strength"; offline attackers "compute many billions of hashes per second", which "requires passwords to be orders of magnitude more complex than those expected to resist only online attacks."
- P13. OWASP Password Storage Cheat Sheet: "A unique salt must be added to each password to prevent attackers from using precomputed lookup tables like rainbow tables"; slow algorithms make brute force "significantly more difficult, expensive, and time-consuming."
- P14. OWASP Credential Stuffing Prevention Cheat Sheet: credential stuffing is "Testing username/password pairs obtained from the breach of another site"; MFA "is by far the best defense against the majority of password-related attacks", Microsoft analysis "would have stopped 99.9% of account compromises"; plan for "individual defenses being defeated or otherwise failing".
- P15. OWASP CSRF Prevention Cheat Sheet: "browser requests automatically include all cookies including session cookies"; "Chromium-based browsers treat cookies without a SameSite attribute as Lax, but Firefox and Safari do not"; Lax "withholds them from other cross-site requests"; SameSite "does not replace a proper CSRF defense in most deployments."
- P16. MITRE ATT&CK T1550.002: pass the hash "bypasses standard authentication steps that require a cleartext password, moving directly into the portion of the authentication that uses the password hash."
- P17. Microsoft Learn, Defender for Cloud Apps anomaly detection: impossible travel indicates "that a different user is using the same credentials"; it suppresses "scenarios that can trigger false positives, such as VPN activities or activity from cloud providers".
- P18. CISA #StopRansomware Guide: "ransomware deployment is the last step in a network compromise"; actors may "exfiltrate data and threaten to release it as their sole form of extortion".
- P19. Cloudflare, "DDoS threat report for 2025 Q1": "SYN flood remains the most common Layer 3/4 DDoS attack vector, followed by DNS flood attacks"; separately notes large rises in CLDAP and ESP "reflection/amplification attacks". A vendor's own measurement of its traffic, not a neutral census; read as evidence against "most", not as a share.
- P20. OWASP Session Management Cheat Sheet: hijacking lets an attacker "fully impersonate a victim user"; "Web applications should require reauthentication after high-risk events"; "Requiring reauthentication helps mitigate session hijacking and unauthorized access"; "The absolute session limits the amount of time an attacker can use a hijacked session".
- P21. MITRE CWE-22: "The attacker may be able to read the contents of unexpected files"; "may be able to create or overwrite critical files that are used to execute code, such as programs or libraries."
- P22. IETF RFC 1034 section 3.6: "The TTL describes how long a RR can be cached before it should be discarded"; "If a change can be anticipated, the TTL can be reduced prior to the change to minimize inconsistency during the change".
- P23. CISA AA23-158A (CL0P, MOVEit): data stolen "from underlying MOVEit Transfer databases"; the gang "threatened to publish the stolen files on the CL0P data leak site". Read as background for item 6; not used for the wording.

Could not be read: web.archive.org (blocked for this fetcher), so the Symantec 2013 blog (sweep S32, "bank customers could not access their online accounts") was not re-read; the CISA "South Korean Malware Attack" PDF came back as unreadable binary. The UK regulator's British Airways notice: only secondary reports found again.

## Verdict per change

| # | Where | Verdict | Source | Notes |
|---|---|---|---|---|
| 1 | chapter 167 "may not see them" | PASS | P5, P6 | Detection analytics for kernel drivers exist; boot records are scanned. |
| 2 | chapter 208 | PASS | P7, P8 | Accurate, no new absolute. "many botnets" is a fair reading of two MITRE techniques. |
| 3 | extras 1 keyPoints[3] | PASS | P7, P8 | Agrees with line 208. Sources list: see "Missed" 4. |
| 4 | extras 4 keyPoints[2] | PASS | P6 | "often misses" matches chapter line 89; "can find" matches "can inspect". |
| 5 | card 112 keyPoints | PASS | P9 | Same family fix as 2.3 card 59. |
| 6 | chapter 309 | PASS | P10 | Forged sources are named as the exception; no mechanism invented. |
| 7 | chapter 348 | PASS | P10 | "the link is already full" is not in RFC 4987 (out of its scope) but is the basic reason line 313 sends DDoS upstream; consistent, not invented. |
| 8 | chapter 331 | PASS | P11 | "rare exceptions ... some network filtering devices" = middleboxes. |
| 9 | chapter 693 (both sentences) | PASS | P12, P13 | Length is now named, as NIST Appendix A does. "held back" fits NIST's limit model. But card 124 still says the old absolute: "Missed" 1. |
| 10 | chapter 930 | PASS | P17 | Agrees with the table and lines 789, 808, card 127. "once ... ruled out, usually" is a double hedge but honest. |
| 11 | chapter 674 | PASS | P12 | Lockout only where a policy exists. |
| 12 | chapter 731 | PASS | P12, P14, P13 | "largely stop" and "main controls" match "best defense against the majority". Salt half kept, correct (P13). |
| 13 | extras 5 keyPoints[4] | PASS | P14, P13 | |
| 14 | card 116 keyPoints | PASS | P15 | True; card keeps anti CSRF tokens first, so nobody reads SameSite as the whole defense. |
| 15 | chapter 551 | PASS | P15 | Same as card 116. |
| 16 | card 90 definition | PASS | P3 | "usually relies on the user installing or running it" fits NIST, which needs only the disguise. |
| 17 | chapter 31 | PASS | P3 | Same. |
| 18 | card 122 keyPoints | PASS | P12 | |
| 19 | card 124 keyPoints (first half) | PASS | P12 | The changed words are right; the unchanged second half is "Missed" 1. |
| 20 | card 109 keyPoints | PASS | P16 | Agrees with chapter 429 (MFA may not help against a replayed token). |
| 21 | extras 5 example | PASS | P14 | "many accounts" matches the 2.3 round 2 fix. |
| 22 | card 89 example | PASS | P1, P2 | Every fact matches: tens of thousands, over 150 countries, about $300 in Bitcoin, a timer. |
| 23 | card 96 keyPoints | PASS (can be firmer) | P4 | True as written; P4 now confirms one variant waited for a set time. Optional firmer text below. "locking bank customers out" rests on the sweep's S32 (not re-read). |
| 24 | chapter 152 | PASS (can be firmer) | P4 | Same. "usually has no antivirus signature" is right. |
| 25 | chapter 449 (case removed) | PASS | none | Removal is safe; the regulator's notice is still unreadable. See "Missed" 3 (card 110). |
| 26 | card 100 keyPoints | PASS | none needed | Only the unsourced price is gone; no new claim. The 125 kHz copying claim was not re-checked this session. |

Optional firmer text for 23 and 24 (both rest on P4):
- Card 96, replace "; reports of a timed trigger are why it is often called a logic bomb" with "; one variant waited for a set date and time before wiping, which is why it is often called a logic bomb".
- Chapter 152, replace "reports that it went off at a set time are why the case is commonly described as a logic bomb." with "one variant was written to wait for a set date and time before wiping, which is why the case is commonly described as a logic bomb."

All changes are plain, short, in the course's own words (no run of source wording) and dash free. None reverses an earlier correction (support ends, isolation, provider breach, signature and EDR family, "every" in examples all checked). No new absolute and no invented mechanism.

## The six items left

6. **Line 914 "Published data proves a breach happened but not how": FIX.** It contradicts line 904, which lists "credentials for your domain appearing in breach dumps" as a published indicator: such pairs often come from another site's breach where users reused passwords (P14). Replace the sentence with: "Published data strongly suggests a breach but not how, and leaked passwords may come from another site where users reused them; investigation still needs internal evidence." (The sweep's "yours or a partner's" is left out: no primary read this session shows a partner's breach exposing a firm's data in those words.)
7. **Line 317 "Most large floods do both at once." and card 105 "most real attacks are both": FIX.** P19 ranks direct SYN and DNS floods as the most common network-layer vectors, so "most" is not supported. Line 317: "Many large floods do both at once." Card 105 keyPoints end: "many real attacks are both (\"reflected amplification\")". Card 104 "usually combined with reflection" stays: an amplified reply only hurts the victim when it is reflected to it.
8. **Line 17 "it is the last": FIX (small).** CISA (P18) says deployment "is the last step in a network compromise", so the order is right; the clash is with line 10 ("Some groups skip encryption", also P18). Replace "it is the last, which is why" with "it usually comes last, if it comes at all, which is why".
9. **Line 514 "giving full access to the account until the session ends": FIX.** P20 says hijacking gives full impersonation but that re-authentication for high-risk events limits it, and line 520 lists that defense. Replace the sentence with: "**Why it matters:** Hijacked sessions bypass passwords and MFA, giving the attacker the user's access until the session ends, except where a sensitive action asks for a fresh login."
10. **Line 1013 "Traversal reads files without running code": FIX.** It contradicts line 580 and the definition at 570 ("reads or writes"); CWE-22 (P21) lists writing files used to execute code. Replace with: "Traversal reaches files through paths and does not run code by itself; injection runs code." (Matches line 582's wording.)
11. **Line 366 "one change redirects every user": FIX (small).** Resolvers keep old answers until their TTL runs out (P22), so the switch is not instant or universal. Replace "so one change redirects every user." with "so one record change can redirect the domain's users as old cached answers expire."

## Missed by the sweep and the applied pass

1. **Card 124 keyPoints "offline: no lockout, limited only by computing power"** (unchanged in r17). The same absolute row 9 removed from chapter line 693, and it contradicts the card's own "defenses: ... long passwords, salted slow hashes" (P12, P13). Replace "offline: no lockout, limited only by computing power" with "offline: no lockout, slowed by computing limits, slow salted hashing and long passwords".
2. **Card 117 definition** says traversal is used "to read files", while chapter 570 says "reads or writes" (P21). Optional: "... to read, or sometimes write, files outside the folder the application is supposed to serve."
3. **Card 110 example** still tells the airline card-skimming case ("an airline's payment page ... a Magecart attack"), which the applied pass removed from chapter 449 because only secondary sources back it. The card names no airline or fine, so it is a lighter claim, but for consistency: "Attackers injected card-skimming JavaScript into an online shop's payment page, stealing customers' card details (a Magecart attack)."
4. **Extras sources lists.** Extras 1 now rests on T1008 and T1568.002 but lists neither. Append "https://attack.mitre.org/techniques/T1008/" and "https://attack.mitre.org/techniques/T1568/002/" to its `sources` (a list of any length; extras 5 already has 7, so the shape holds). Extras 4 already lists the Microsoft page; extras 5 already lists both OWASP pages and NIST. Card entries have no sources field, so nothing to add there.

## Not verified

- The Symantec 2013 blog (bank customers locked out) and the CISA South Korea PDF were not readable this session; card 96's lockout fact rests on the sweep's S32.
- The 125 kHz badge copying claim (card 100) was not re-checked.
- The course build and bank were not run; bank strings quoting the changed cards still hold r16 and r5 text.
