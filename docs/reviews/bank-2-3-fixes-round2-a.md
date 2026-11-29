# Bank 2.3: fixes for round 2 A (11 FAIL rows)

Date: 2026-11-29. File `dev/careers/sources/security-plus-sy0-701/bank/2-3.json`; only the 11 failed ids were touched (a script guard asserted the old text of each and compared every other question, object and raw line, with the file as read). Changed questions are rev 3; i2-3-820fe2b5.4 is deleted (no renumbering). `bank/short.json`: i2-3-820fe2b5 reason as the log gave ("asked in .3, .6 and .7 ... a ninth question"), and i2-3-0a880ba1 now cites 820fe2b5.7. Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` reports no problems; the C10 warnings on these ids all point at wrong options (decoys built from stem words on purpose). Not committed, stamps untouched.
Related: [round 2 A](bank-2-3-round2-a.md), [fixes A](bank-2-3-fixes-a.md), [writer brief 2.3](../../dev/careers/briefs/bank-writer-brief-2-3.md).

| id | result | what changed |
|---|---|---|
| i2-3-5604c2bf.2 | rewritten | B and D replaced by in-program decoys (restart after a crash, log each name); explain from the log. |
| i2-3-61f00942.8 | rewritten | Stem and detail "malware writing its code into trusted programs", as the log gave; options unchanged. |
| i2-3-5fd5cff8.5 | rewritten | Five-line trace with a read-only stat by pid 6011; mark all five; key Line 3; whys, detail and explain as the log gave. |
| i2-3-1e85c350.5 | rewritten | Stem says "kernel privilege escalation flaw", as the log gave. |
| i2-3-ffadd305.8 | rewritten | Neutral stem (the fix plan), ask without "instead", detail as the log gave; options unchanged. |
| i2-3-5aa8abf4.8 | rewritten | D's why as the log gave. |
| i2-3-61f4ddd4.2 | rewritten | Stem, options, whys, detail and explain as the log gave. Departure: the key stays in slot B (where it was) instead of first, as the log listed it. |
| i2-3-61f4ddd4.4 | rewritten | Power distribution units in new server racks; whys, detail and explain as the log gave. |
| i2-3-61f4ddd4.7 | rewritten | A and B replaced (defects in the chips; cannot be changed once made), as the log gave. |
| i2-3-820fe2b5.4 | deleted | Decision repeats 820fe2b5.7 and 2.2 52b7c44c.2. |
| i2-3-820fe2b5.5 | rewritten | Options and whys as the log gave. Departure: the key stays in slot C (where it was) instead of first. |
