# Bank 2.3: fixes for review A (writer A, 46 FAIL rows)

Date: 2026-11-29. File `dev/careers/sources/security-plus-sy0-701/bank/2-3.json`; only writer A's failed ids were touched (a script guard compared every other question, and its raw line, with the file as read). Changed questions are rev 2 (8784cc77.4 and 61f00942.4 now level 2, as the log gave); deleted ones are gone, the rest keep their slots. `bank/short.json`: new reasons for 61f4ddd4 (8) and 820fe2b5 (9, with .4 kept), and the e7fa81f3 and 0a880ba1 reasons reworded because they cited 61f4ddd4.4, 820fe2b5.9 and 1e85c350.5, which no longer ask what they said. Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` reports no problems; the C10 warnings on these ids all point at deliberate decoys. Not committed, stamps untouched.
Related: [review A](bank-2-3-review-a.md), [fixes B](bank-2-3-fixes-b.md), [writer brief 2.3](../../dev/careers/briefs/bank-writer-brief-2-3.md).

One change to the review log: i2-3-820fe2b5.4 is KEPT unchanged (review A dropped it as a repeat of 0a880ba1.5, which review B then deleted, so it is the only question of that pair). It carries only a blind solve (p2) stamp, no p1, p3 or p4 stamp: it still needs a pass 3 judgment.

| id | result | what changed |
|---|---|---|
| i2-3-5604c2bf.2 | rewritten | Log's stem (filter at the network edge instead of changing the program) and decoys (edge filter, isolated server, OS patch); explain from the log. |
| i2-3-5604c2bf.4 | rewritten | "Patching after customers report" replaced by "Adding input validation to each field"; explain from the log. |
| i2-3-5604c2bf.8 | rewritten | Ask adds "removes the flaw"; secure coding and validation decoys replaced by segmentation and a baseline settings audit; explain updated to name them. |
| i2-3-61f00942.4 | rewritten | Log's new decision: what code injected into a browser can reach (key: passwords and tokens the browser holds); level 2. Decoy C reworded to "Other visitors' browser sessions on the site" so "browser" is not in the key alone (C10). |
| i2-3-61f00942.6 | rewritten | Ask is now the step that makes the written code run; options Line 1 to 4, key Line 3, mark unchanged; explain from the log. |
| i2-3-61f00942.8 | rewritten | Keys "Attack surface reduction rules for office apps" and "Least privilege limiting which processes open others"; decoys stack canaries, lock before a check, update hash checks; explain names them. |
| i2-3-703cc06a.4 | rewritten | Stem drops "rather than add layers later"; WAF and antivirus decoys replaced by stack canaries and DEP; explain lists the layers. |
| i2-3-703cc06a.9 | rewritten | Log's DEP correction, at a seed supplier (freight broker is used in 5e42802a.3). The log's options ran over 60 characters (C1), so all four were recast as "It ..., but ..." (key "It stops injected code, but code reuse can get around it"). |
| i2-3-a57c6062.5 | rewritten | Stem "a privileged report tool"; decoys restart nightly, log reports, a second check, as the log gave. |
| i2-3-a57c6062.6 | rewritten | Decoys delay, reversal, finer logs; "Reverse any payment that leaves the account negative" so "account" is not in the key alone (C10). |
| i2-3-a57c6062.9 | rewritten | "Lock the file after the check passes" replaced by "Log each write the script makes"; explain from the log. |
| i2-3-5fd5cff8.5 | rewritten | Stem names pid 4100; artifact as a real syscall trace with pids, no "other user" label; mark all four lines; Line 2 why and detail as the log gave. |
| i2-3-5fd5cff8.7 | rewritten | Two absurd decoys replaced; the second worded "Two buyers can still pay for one space inside the lock" so "space" is not in the key alone (C10). |
| i2-3-5fd5cff8.8 | rewritten | Log's new decision: an earlier check widens the gap. |
| i2-3-e5f1bb9c.3 | rewritten | Stem shows the log path now a link; key "It wrote to whatever the path named by then"; explain reworded to the link. |
| i2-3-e5f1bb9c.5 | rewritten | Stem "runs as root"; options about rights. Ask "Which rights ..." (the log's "Whose" fails C5); decoy A names "the cleanup program" so those words are not in the key alone (C10). |
| i2-3-5e42802a.3 | rewritten | Stem "shows the team a vendor update behaving badly"; decoys signature check, network limits, component inventory; explain updated. |
| i2-3-5e42802a.4 | rewritten | Ask drops "once it is installed"; web decoys replaced by a known malware scan and a monthly reinstall. |
| i2-3-5e42802a.6 | rewritten | Decoys: added on customers' networks, hidden in the signature block, an honest bug. |
| i2-3-5e42802a.8 | rewritten | Line 3 reworded; ask "What does the hash result rule out?". Key "Changes to the file on its way from the vendor" (the log's "to the library" left "library" in the key alone, C10). |
| i2-3-1e85c350.3 | rewritten | Ask is the reason for testing first; options as the log gave, decoy A "An untested patch voids ..." (C10). Detail kept as the stem phrase (the log's detail was in the ask, C6). |
| i2-3-1e85c350.4 | rewritten | Log's stem (servers never share files) and decoys. Key "Switch the service off for good": the log's "Turn off the file sharing service" shared "file sharing" with the stem alone (C25). |
| i2-3-1e85c350.5 | rewritten | Log's new decision (a local escalation rated low). Key "one foothold" instead of "any foothold" (no absolute); D's why "often combine" instead of "all the time". |
| i2-3-1e85c350.6 | rewritten | Key and firmware whys say kernel driver, as the log gave. |
| i2-3-ffadd305.7 | rewritten | Log's stem and "Yes / Not yet" replies. |
| i2-3-ffadd305.8 | rewritten | Ask asks for the pairing; four SQLi / XSS pairings, as the log gave. |
| i2-3-974dbcd5.3 | rewritten | Decoys backups, hidden errors, hand escaping, as the log gave. |
| i2-3-5aa8abf4.3 | rewritten | Log's stem and type options. "DOM-based XSS" fails C14 (DOM is not a course acronym), so it reads "Document Object Model-based XSS", the chapter's spelled-out name. Detail is the results page repeating the term. |
| i2-3-5aa8abf4.4 | rewritten | Options named Reflected XSS, Document Object Model-based XSS (C14, as above), Stored XSS. |
| i2-3-5aa8abf4.6 | rewritten | "Keep / Drop the encoding" options, as the log gave. |
| i2-3-5aa8abf4.8 | rewritten | Stem's second sentence as the log gave, "transfer order" (C10 on "request"); option names; ask "Which attack does this describe?" because the options are now names; the two XSS options carry the XSS card id (C16). |
| i2-3-61f4ddd4.2 | rewritten | Log's two-flaw stem, level 1. |
| i2-3-61f4ddd4.4 | rewritten | Log's network card firmware question. The stem says "the low-level code built into each card" instead of "firmware" (C9: the stem named the key). |
| i2-3-61f4ddd4.5 | rewritten | Repeated decoys replaced by an open bucket and an unlocked phone; explain from the log. |
| i2-3-61f4ddd4.6 | deleted | Scene and decision reuse (review A). |
| i2-3-61f4ddd4.7 | rewritten | Ask and options as the log gave. |
| i2-3-61f4ddd4.8 | rewritten | Inventory shows support, installed, latest, open flaw (no "fixed in"); key bc1 (isolate or replace). |
| i2-3-61f4ddd4.9 | deleted | Key restated the stem; overlaps the new .2 (review A). |
| i2-3-8784cc77.4 | rewritten | Secure boot vs measured boot, level 2. Disk encryption and host firewall carry their cards' ids (C16: i1-4-75d0df84, i2-5-a9fb6900). |
| i2-3-8784cc77.6 | rewritten | Log's new decision: a firmware attack can need the maker to reprogram the device. |
| i2-3-8784cc77.7 | rewritten | Ask is the action that closes db01's flaw. Key "Install firmware 2.14 on the controller" and decoy A "Reset db01's controller to factory settings" (the log's reinstall decoy left "maker" and "controller" in the key alone, C10). |
| i2-3-8784cc77.8 | rewritten | Keys and decoys as the log gave, except key 2 reads "Tracking which version each server runs": the stem names servers, not controllers. |
| i2-3-820fe2b5.4 | kept | Unchanged (see above). |
| i2-3-820fe2b5.5 | rewritten | Two vendors' notices with different meanings; compare by support dates. Decoy B "Assume both keep full support for now" (C10 on "support"). |
| i2-3-820fe2b5.8 | deleted | Lone hedged key; decision repeats .3, .7 (review A). |
| i2-3-820fe2b5.9 | rewritten | EOSL correction at a planetarium (ferry is used by .4), level 1. EOSL in options fails C14 and zero-day is not taught before this lesson (C16), so the options are plain statements: legacy (e7fa81f3), "Only the warranty ended; patches continue", the key "Support and patches for the model have stopped", "Sales stop, but support goes on for now". |

## Still weak (for the next reader)
- i2-3-a57c6062.5: the stem's "privileged" and the key's "least privilege" share a root (the log's own wording; C25 does not flag it).
- i2-3-1e85c350.4 and 61f4ddd4.4: the key is close to the plain reading of the stem (servers that never share files; code built into a card).
- i2-3-820fe2b5.4 and .7 both key End-of-life on a device whose support ended; .7 adds a legacy runner. Kept as instructed.
- i2-3-8784cc77.4 sits near i1-4-2c8a9b3f.6 (TPM records boot steps, does not block); different decision (which control refuses unsigned code).
- Legacy hardware that is ALSO past end of support is no longer asked anywhere: review B deleted e7fa81f3.6 and this round replaced 820fe2b5.9 as the log gave.
- Stamps of the three deleted ids remain in `bank/stamps/2-3.json` (stamps untouched).
