# Bank 2.4: fixes for review A1 (49 FAIL rows)

Date: 2026-12-06. File `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`; only the 49 failed ids were touched (a script guard compared every other question, and its raw line, with the file as read: 469 byte-identical). Changed questions are rev 2; the two drops are gone, the rest keep their slots. `bank/short.json`: new reasons for i2-4-2b3c7b1d (9) and i2-4-7f6b3bb0 (9), the review's texts. Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` reports no problems; the C10 warnings on these ids all point at deliberate decoys that repeat stem words. Not committed, stamps untouched.
Related: [review A1](bank-2-4-review-a1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md), [fixes 2.3 A](bank-2-3-fixes-a.md).

| id | result | what changed |
|---|---|---|
| i2-4-0e97f8b5.5 | rewritten | Ask "Which line shows a logic bomb?", as the log gave. |
| i2-4-0e97f8b5.6 | rewritten | Option D "A strain takes the type its maker gives it", as the log gave. |
| i2-4-0e97f8b5.9 | rewritten | Ask by how they spread; Virus and Worm keys, Ransomware, Trojan, Logic bomb decoys, as the log gave. |
| i2-4-cf13f8ad.1 | rewritten | Ask which security goal ransomware attacks first, as the log gave, except decoy D: "Non-repudiation" names card i1-2-b6050128 (C16), which a level 1 question may not offer, and level 2 broke the card's level 1 definition count (C22). It reads "Accountability" (null, why "tracing actions to the person who took them"), the same kind of non-availability goal. |
| i2-4-cf13f8ad.6 | rewritten | Line 2 why, as the log gave. |
| i2-4-cf13f8ad.7 | rewritten | Restored-from-backup stem; key "The gang can still leak the stolen data", as the log gave. |
| i2-4-cf13f8ad.8 | rewritten | Decoys disk encryption, Secure Boot, encrypted badges, as the log gave. |
| i2-4-96a9b23a.5 | rewritten | Line 5 is the tool's one update check at install; its why, as the log gave. |
| i2-4-96a9b23a.7 | rewritten | Stem with the approved prompt; options and explain as the log gave, except the key reads "The same rights the user gave it": "partner" sat in the stem and the key alone (C10, C25). Detail "approved its prompt to run as administrator" (the log gave none; the old detail was no longer in the stem). |
| i2-4-96a9b23a.9 | rewritten | Least privilege question, as the log gave, except the key reads "Standard user rights for daily work": "Everyday accounts without administrator rights" echoed "administrator accounts every day" (C10, C25). |
| i2-4-2b3c7b1d.4 | rewritten | Ask "Which line shows a worm?", as the log gave. |
| i2-4-2b3c7b1d.5 | rewritten | Options as the log gave (key and flood whys kept). |
| i2-4-2b3c7b1d.6 | deleted | Scene and decision repeat .9 and 018cc75e.4; short reason added. |
| i2-4-2b3c7b1d.7 | rewritten | How a worm gets code running (flaw, default password), as the log gave. |
| i2-4-2b3c7b1d.9 | rewritten | Ask "an infection that only a worm explains"; line 2 why, as the log gave. |
| i2-4-dae45351.3 | rewritten | Key "A download a web page starts by itself"; decoy C why; explain, as the log gave. |
| i2-4-dae45351.6 | rewritten | Proxy lines with urls and forms counts; Spyware vs Botnet beaconing, Worm, Ransomware, as the log gave. The explain still said "small regular posts to an unknown site are that pattern", which now also fits the beaconing decoy, so it says the posts carry pages and forms while a beacon only checks in. |
| i2-4-2110785a.0 | rewritten | Key "Unneeded software preinstalled or bundled", as the log gave. |
| i2-4-2110785a.2 | rewritten | Decoys A (patch) and D (scan from boot media), as the log gave. |
| i2-4-2110785a.6 | rewritten | Stem adds the vendor's fix within a month; option A why; option C rootkit, as the log gave. |
| i2-4-2110785a.8 | rewritten | Photo editor trial instead of a search toolbar; detail, as the log gave. |
| i2-4-2110785a.9 | rewritten | Flawed preinstalled support tool, which term fits, as the log gave. |
| i2-4-c096651a.6 | rewritten | Ask "Which threat do these lines point to?" and the log's options, except the key reads "Virus": "Macro virus" repeated "Macro" from the artifact's detection name in the key alone (C10, C25). The why and explain still name the macro virus. |
| i2-4-c096651a.8 | rewritten | Host checklist, two listed virus defenses, as the log gave; kind now scenario; detail "a host checklist against viruses" (the log gave none, C6 needs one). |
| i2-4-bfab7689.5 | rewritten | Stem says "A wired front desk PC", as the log gave. |
| i2-4-bfab7689.6 | rewritten | Ask without MOST, runner and edge cleared; option A Fileless malware, as the log gave. |
| i2-4-bfab7689.7 | rewritten | Keys reworded, decoys camera, fake sign-in page, network tap, as the log gave; key whys kept. |
| i2-4-65272121.4 | rewritten | Stem: contractor added the script; option D why; detail, as the log gave. |
| i2-4-65272121.5 | rewritten | Stem, ask "deleting routine", detail, as the log gave. |
| i2-4-65272121.6 | rewritten | Line 41 triggers on the staff count; key why, explain, detail, as the log gave. |
| i2-4-65272121.7 | rewritten | What to do before disabling the account (BEST, runner the backup option), as the log gave. |
| i2-4-65272121.8 | rewritten | Decoys worm, rootkit, macro virus findings, as the log gave. |
| i2-4-1cc7ed5a.3 | rewritten | Stem "needs to confirm it"; option C firewall capture; key "A scan after booting from separate media", as the log gave. |
| i2-4-1cc7ed5a.4 | rewritten | Firmware rootkit cleanup, as the log gave, except the key reads "Reflash the chip or replace the board": "firmware" was in the stem and the key alone (C10). |
| i2-4-1cc7ed5a.8 | rewritten | Keys security tools stopping, boot configuration changed; decoy macro, as the log gave. |
| i2-4-1cc7ed5a.9 | rewritten | Decoys written as lists, as the log gave. |
| i2-4-7f6b3bb0.1 | rewritten | Three decoys, as the log gave. |
| i2-4-7f6b3bb0.2 | rewritten | Three single-attack sets as decoys, as the log gave, except "badge plus PIN" reads "badge plus code": PIN is not a known acronym in options (C14). |
| i2-4-7f6b3bb0.3 | rewritten | Fire suppression scene; detail, as the log gave. Two decoy whys named cooling, which the new stem no longer has: they now say "the building's systems" and "what it did to the room". |
| i2-4-7f6b3bb0.5 | rewritten | Incident reports, which two are physical attacks, as the log gave. The explain listed controls; it now names the three physical attacks and where the decoys belong. |
| i2-4-7f6b3bb0.7 | deleted | Stolen-laptop encryption repeats 1-4 and 1-1; short reason added. |
| i2-4-7f6b3bb0.8 | rewritten | Badge read plus camera mismatch, as the log gave. The log's line whys were shortened ("..."): written out in full; the explain (two places 30 km apart) now describes the camera mismatch. |
| i2-4-7f6b3bb0.9 | rewritten | Log and camera stem; detail, as the log gave. Two decoy whys said "he" from the old stem; they now say "the second person". |
| i2-4-cd6298dd.3 | rewritten | Drives pulled from a rack, locked racks key, as the log gave, except "Badge plus PIN" reads "Badge plus a typed code at the front door" (C14) with its why to match. The kept sleeves why said "they do not stop a vehicle" (no vehicle now): "this intruder used no badge". Explain adds locked racks. Bollards keep item i2-4-cd6298dd (the log gave none; a defense of this card). |
| i2-4-cd6298dd.5 | rewritten | Glass-break log, tailgating and key whys, detail, as the log gave. The explain spoke of forced-door alarms: now broken glass and a rack opened with no badge read. |
| i2-4-cd6298dd.6 | rewritten | Decoys badge log, temperature history, cloning check, as the log gave. |
| i2-4-e8724fb2.3 | rewritten | Decoys anti-passback, log review, larger photos, as the log gave. |
| i2-4-e8724fb2.4 | rewritten | Stem no longer describes how each card works; detail, as the log gave. |
| i2-4-e8724fb2.7 | rewritten | Decoys larger photos and year-long logs (forced-door alarms kept), as the log gave. |

## Still weak (for the next reader)
- i2-4-96a9b23a.9: "Standard user rights for daily work" is still the plain fix a lay reader would guess from "administrator accounts every day"; the decoys are real controls, so it narrows only to common sense.
- i2-4-2110785a.9: the stem opens with "An attacker at a print shop" (the log's wording), not a defender's role; c096651a.8 also uses a print shop.
- i2-4-7f6b3bb0.8: a camera mismatch also fits a borrowed or stolen badge; the key rests on the chapter's cloning indicator list.
- Option order is the log's: several new keys sit at A (cf13f8ad.1, .7; 96a9b23a.9; 2b3c7b1d.7; dae45351.6; 2110785a.9; c096651a.6, .8; 65272121.7; 1cc7ed5a.4; 7f6b3bb0.5; cd6298dd.3). The build's spread checks pass.
- Stamps of the two deleted ids remain in `bank/stamps/2-4.json` (stamps untouched).
