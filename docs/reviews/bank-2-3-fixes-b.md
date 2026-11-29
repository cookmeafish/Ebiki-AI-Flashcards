# Bank 2.3: fixes for review B (writer B, 31 FAIL rows)

Date: 2026-11-29. File `dev/careers/sources/security-plus-sy0-701/bank/2-3.json`; only the 31 failed writer B ids were touched (a script guard compared every other question with the file as read). Changed questions are rev 2; deleted ones are gone, the rest keep their slots. `bank/short.json` reasons replaced for e7fa81f3, 9e632540, 602a2706, 0a880ba1 and ad6a05c1 (the log's texts; no card fell below a count that already had a reason). Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` reports no problems; the C10 warnings on these ids all point at deliberate decoys. Not committed, stamps untouched.
Related: [review B](bank-2-3-review-b.md), [writer brief 2.3](../../dev/careers/briefs/bank-writer-brief-2-3.md).

| id | result | what changed |
|---|---|---|
| i2-3-e7fa81f3.5 | rewritten | New water plant asset extract (log's design: old in use, old in storage, new in use). Device names changed from "PLC" (C14, unknown acronym) to "Dosing controller A/B", and options named by build year ("The dosing controller built in 2004") so no option repeats an artifact line (C9). |
| i2-3-e7fa81f3.6 | deleted | Repeat of 820fe2b5.9 (legacy plus EOL); new short reason. |
| i2-3-751d05b0.4 | rewritten | Every option now "Escapes can also come from ...": leftover hypervisor memory, an expired host certificate, a hypervisor setting error (key, verb aligned), a missing bill of materials. Shortened to 60 characters (C1) and "hypervisor" placed in a decoy too (C10); SBOM written out (C14). |
| i2-3-751d05b0.5 | rewritten | Stem says the groups already have a firewall rule between them; C is "Tighten the firewall rule", as the log gave. |
| i2-3-01cada93.6 | rewritten | Ask no longer says "soon after it went live"; wrong options are detection controls aimed elsewhere (sign-in alerts, malware scanning, yearly pen test), as the log gave. |
| i2-3-01cada93.8 | rewritten | Stem drops "or from where" (detail too); A and C now snapshots and a public-policy alert, as the log gave. |
| i2-3-01cada93.9 | rewritten | Ask "gives every new project the same reviewed settings"; key "Infrastructure as code templates"; D a hand-applied settings checklist, as the log gave. |
| i2-3-1e399052.2 | rewritten | B, C, E are supplier-adjacent controls not on the card (segment unsupported devices, patch own servers, encrypt files sent to suppliers); explain updated to name them. |
| i2-3-1e399052.3 | rewritten | Replaced (level 2) with the log's question: trust in third parties extends the attack surface. |
| i2-3-1e399052.4 | rewritten | Hardware finding is now counterfeit servers from an unofficial seller; whys (key included) and explain follow. |
| i2-3-1e399052.5 | rewritten | Each option names the bill of materials (written out: SBOM fails C14 in options) with decoys a reader must know are false; key shortened to fit 60 characters. |
| i2-3-72607afc.4 | rewritten | Options per the log: two "wrong only when/for", the key "wrong: the clinic stays accountable", one "holds once insured". |
| i2-3-72607afc.5 | rewritten | B, D, E are true facts about the processor that are not reasons (paid per payslip, contract security terms, size). |
| i2-3-37a7857a.3 | rewritten | Every option about the running unit (log's set); the timing no longer singles out the key. |
| i2-3-37a7857a.5 | rewritten | A is switches lacking the maker's security hologram (no third "extra chip"). |
| i2-3-9e632540.3 | rewritten | C is now "A list of installed programs and versions", so the decision is SBOM vs software inventory. |
| i2-3-9e632540.6 | deleted | Answerable by version comparison alone; new short reason. |
| i2-3-75b00eaa.4 | rewritten | Key already in a key manager; ask what must still happen (rotate). Two decoys made stronger than the log's draft: "Restrict who can open the key manager" and "Rewrite the repository history to remove the key" (both tempting, both leave the exposed copy working), replacing the absolute "Nothing more" and the signalling "keep the key". |
| i2-3-75b00eaa.5 | rewritten | Stem drops "both sides still allowed"; decoys are other crypto weaknesses. After re-reading, "a short key" was replaced by "An outdated hash for stored passwords" so the key is not the only option about something old. |
| i2-3-75b00eaa.6 | rewritten | A's why and the edge say "Allowing TLS 1.1 is a setting", not "both findings are settings". |
| i2-3-75b00eaa.7 | rewritten | Scan shows TLS 1.2 and 1.3, a SHA-1 signature and a self-signed issuer; keys SHA-1 signature and self-signed certificate. Artifact lines say "Signature algorithm" and "Issuer" (not "Certificate ...") so only the answers no longer share "certificate" with the shown text (C25). |
| i2-3-ad6a05c1.5 | rewritten | B, C, E are settings practices that fail (hand changes, copying the newest server, sign-in logs); explain updated. |
| i2-3-ad6a05c1.6 | rewritten | Replaced with the log's before/after upgrade comparison (login rate limiting off by a new default): security features left off after an upgrade (chapter misconfiguration list). |
| i2-3-7e2a523e.3 | rewritten | Decoys are phone controls that do not govern installs (encryption, screen lock code, remote wipe; "PIN" changed to "code" for C14); key "Mobile device management policies" (dropped "app", shared with the ask). |
| i2-3-7e2a523e.4 | rewritten | Asks about the risk, not the label. Log's B and D were absolutes beside a plain key; replaced with "It is risky because the bank built the app itself" and "It is safe only after the public store reviews it too". |
| i2-3-602a2706.3 | rewritten | B, D, E are false harms or neighboring acts (carrier unlock, switches to Android, hardware damaged). |
| i2-3-602a2706.6 | deleted | AI jailbreak meaning needs no security knowledge; new short reason. |
| i2-3-0a880ba1.4 | rewritten | Ask "Which pair of tags fits this flaw?" with OS-based/firmware x zero-day/end-of-life pairs; explain on stacking labels. |
| i2-3-0a880ba1.5 | deleted | Repeat of 820fe2b5.4 (EOL, no fix planned). |
| i2-3-0a880ba1.7 | rewritten | B, D, E are defenses that need a known exploit or patch (vendor patch schedule, daily signatures, known bad hashes). |
| i2-3-0a880ba1.8 | deleted | Repeat of 0a880ba1.1 and 1e85c350.5; new short reason. |

## Still weak (for the next reader)
- i2-3-01cada93.6 and .8: the key is still the plain meaning of the need ("configuration checks" for a setting, "logging" for "who changed it"); the log's decoys are all of the same family, so it narrows only to the plain-meaning reading.
- i2-3-72607afc.5: "paid per payslip" and "a large, well-known company" may read as non-reasons to a lay reader; kept as the log gave them.
- i2-3-751d05b0.4 key rests on the chapter (setting error), not on a primary source, as review B noted.
