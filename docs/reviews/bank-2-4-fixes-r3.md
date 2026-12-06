# Bank 2.4: fixes for review R3 (28 FAIL ids)

Date: 2026-12-06. File: `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`. Related: [review R3](bank-2-4-review-r3.md), [fixes B1](bank-2-4-fixes-b1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Only the 28 FAIL ids changed (28 lines, each rev +1; every other line byte-identical, checked against HEAD). No optional fixes applied to passing ids. Build: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` gives "no problems" (C21 stamps not touched).

## Per id
- i2-4-0e97f8b5.6: Fix 1, key kept at B. Departure: D is "Trojan and rootkit, as one label cannot cover it" (was "Both, since ..."): with "Both" the build failed C10 ("trojan" from the stem only in the key). D is now the longest option and wrong.
- i2-4-96a9b23a.9: D replaced with "Spam filtering on staff email", as given.
- i2-4-7f6b3bb0.1: Fix 2, as given (all four options hedged with "can").
- i2-4-cd6298dd.6: ask "What should IT do NEXT?", as given.
- i2-4-cb64fc0e.3: Fix 3, as given.
- i2-4-cb64fc0e.5: Fix 4. Departure: detail is "Planned maintenance runs on Tuesdays from 22:00 to 02:00" (the review's option text failed C6: detail must be literal in the stem or an artifact line).
- i2-4-182a478a.1: Fix 5. Departure: ask "What do network attacks target, by the course's definition?" (the review's ask failed C13, reading like 182a478a.0's ask; the first wording tried failed C5).
- i2-4-182a478a.2: Fix 6, as given.
- i2-4-182a478a.3: Fix 7, as given.
- i2-4-0690524d.3: singular ask, key "A scrubbing service in front of the site", why, as given.
- i2-4-0690524d.5: Fix 8, as given.
- i2-4-91be0d0b.2: stem and detail, as given.
- i2-4-91be0d0b.6: Fix 9 (key moves to A). Departure: D's why is "Web servers answer from port 443; these replies all come from port 123." The review's "Web traffic runs over TCP on 443" is wrong for HTTP/3, which runs over UDP 443; an expert would fail it.
- i2-4-2bbd7772.3: Fix 10, as given ("BCP 38" now only in the key's why).
- i2-4-845c48e2.7: stem and A why, as given. Departure: detail updated to "show the usual padlock with no certificate warning" (the old detail was no longer literal in the stem, C6).
- i2-4-845c48e2.8: B and C say "the magazine", as given.
- i2-4-fc7c77b6.4: Fix 11, as given.
- i2-4-fc7c77b6.8: key "802.1X with server certificate checks", as given.
- i2-4-f9828ba1.2: stem and C why, as given.
- i2-4-f9828ba1.7: D replaced with the hotel terms page, as given.
- i2-4-347bdabe.6: Fix 12, as given.
- i2-4-018cc75e.2: D "Macro virus" and the explain sentence, as given. Departure: D's why is "A macro virus copies itself into other documents and templates; nothing here shows this macro copying itself, only fetching a program." The review's "copied nothing" claimed a fact the stem never states.
- i2-4-018cc75e.3: Fix 13, as given.
- i2-4-018cc75e.6: Fix 14, as given.
- i2-4-b842e26b.3: singular ask and the four options, as given.
- i2-4-b842e26b.6: Fix 15, as given.
- i2-4-3a55667f.5: Fix 16, as given.
- i2-4-3a55667f.7: Fix 17, as given.

## Still weak
- 0690524d.5: the stem now rules out A (counters show drops) and C (no new sources); D (DNS changed) falls to light reasoning, so a non-knower may reach B by elimination. The review chose this to settle the CONTESTED fail.
- 182a478a.1: "network attacks" in the ask still points a non-knower at "Traffic and the services it reaches"; INHERENT to the definition.
- b842e26b.6: the stem says a file was returned, so "It reads files" follows from plain reading; INHERENT to traversal.
- 845c48e2.7: the padlock in the stem rules out A by plain reading; the review's choice.
- cb64fc0e.5 (time against a stated window), cb64fc0e.3 (A ruled out by design), 91be0d0b.6 (port 123 to NTP is recall): as the review noted.
- 018cc75e.2: "Macro virus" is malware rather than a network attack, so a knower drops it on the ask's word "network"; still a fair neighbor.
- All 28 need a new blind solve and review; facts in the new whys (port 443, macro virus) are course-level and not checked against a primary source this session.
