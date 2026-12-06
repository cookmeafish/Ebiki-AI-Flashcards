# Bank 2.4: fixes for review B2 (91 FAIL rows: 81 rewrites, 10 drops)

Date: 2026-12-06. File `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`; only the review's FAIL ids were touched
(a script compared every other question with the file as read at the start: content byte-identical, order kept, file not
reformatted). One byte outside those ids changed: i2-4-dde8a1a9.8 lost its trailing comma, because the dropped .9 was
the last line of the array and JSON needs it. Each rewritten question's rev went up by exactly one.
`bank/short.json`: the review's seven reasons added (f6d365d2, 648d087a, e44962e3, 00db4edb, ef4f3aca, c52ec2d9,
dde8a1a9). Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json`
reports no problems (2397 questions). Remaining C10 warnings on these ids all point at wrong options repeating a stem
word; none is a key tell. No em dashes. The chapter was not edited. Not committed, stamps untouched.
Related: [review B2](bank-2-4-review-b2.md), [fixes B1](bank-2-4-fixes-b1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Summary: 10 dropped as recommended (no drop broke C22); 81 rewritten. Card counts: f6d365d2 9, 648d087a 9, e44962e3 9,
00db4edb 9, ef4f3aca 9, c52ec2d9 7, dde8a1a9 8, the other six 10. Departures from the review's text (all forced by the
build, each the smallest change found) are in the last column.

## Still weak
- i2-4-29c672b8.1: ask and three decoys are mine, not the review's (C13 refused the given set as reading like .0). Needs a
  blind solve and a review.
- i2-4-ef4f3aca.2: decoy B "XSS in the comment box" is longer than the other options and echoes the stem; it is the only
  wording that passed C16 at level 1 while keeping the theft versus use decision. A wrong option standing out is a weak
  tell toward it, not toward the key.
- i2-4-648d087a.8: key "Changed permissions" is the shortest option and the only one with no article (C10 refused
  "share" and "access").
- i2-4-c52ec2d9.1 (key "A Wi-Fi hotspot running without approval"), .6 ("Those that verify the network reject the twin"),
  i2-4-51bdc35c.9 (both keys), i2-4-29c672b8.5, i2-4-e44962e3.3, i2-4-bfcdba56.1, i2-4-734702c2.8, i2-4-f6d365d2.0: key
  wording differs from the review to clear C10, C24 or C25; meaning unchanged, but not re-reviewed.
- All 81 rewrites need the usual blind solve and review before they ship.

## Log

| id | result | what changed | departure (why) |
|---|---|---|---|
| i2-4-bfcdba56.1 | rewritten | Decoys A, B, D and key why as given. | Key reads "Stolen credentials or a hijacked token" (review: "... hijacked session"): "session" from the ask sat in the key alone (C10 error). |
| i2-4-bfcdba56.3 | rewritten | Ferry dispatcher scene, options, detail as given; source card keyPoints (no longer the card example). | Explain reads "Two sessions at once, one on a desktop the dispatcher never uses, ..." (review: "Two overlapping sessions, one on a device the user never uses"): the given text near-matched a forbidden phrase (CF). |
| i2-4-bfcdba56.4 | rewritten | Decoys A, C, D (all item null) as given. | |
| i2-4-bfcdba56.5 | rewritten | Identity log stem, ask, options, detail as given. | |
| i2-4-bfcdba56.7 | rewritten | Teller alert select-two (addresses, start times) as given. | |
| i2-4-f6d365d2.0 | rewritten | Key shortened to 43 characters. | Key reads "Bad calls or security updates being cut off" (review: "... being blocked"): "blocked" from the ask sat in the key alone (C10 error). |
| i2-4-f6d365d2.1 | rewritten | Four options and whys as given. | |
| i2-4-f6d365d2.4 | rewritten | Decoy B is now Missing logs, as given. | |
| i2-4-f6d365d2.5 | rewritten | New level 2 data source question (word, runner, edge cleared), options, explain, detail as given; source chapter now "Blocked content as an indicator". | Option C "Change management tickets" carries item i5-1-6aab7f5c (review: null): C16 says the text names that card. |
| i2-4-f6d365d2.6 | dropped | short.json reason as given (card keeps 9). | |
| i2-4-f6d365d2.7 | rewritten | Option texts and C, D whys as given. | |
| i2-4-f6d365d2.9 | rewritten | Four options and whys as given. | |
| i2-4-fb7f69a2.1 | rewritten | Decoys B, C, D as given. | |
| i2-4-fb7f69a2.2 | rewritten | Porto and Seoul stem, A and B whys, D = Brute force, explain, detail as given; source card keyPoints. | |
| i2-4-fb7f69a2.3 | rewritten | Decoys A, B, D and key text as given. | |
| i2-4-fb7f69a2.4 | rewritten | Dublin and Auckland stem, edge, detail as given. | |
| i2-4-fb7f69a2.8 | rewritten | Key C text, decoys B, D, E as given. | |
| i2-4-fb7f69a2.9 | rewritten | Decoys B, C, D as given. | |
| i2-4-734702c2.0 | rewritten | Option texts A, B, D as given. | |
| i2-4-734702c2.1 | rewritten | Option texts and C, D whys as given. | |
| i2-4-734702c2.4 | rewritten | Options (key "Exhaustion triggered by the long input", overflow, DDoS, mining) and explain as given. | |
| i2-4-734702c2.7 | rewritten | Library timeline stem (blocked content first), options, explain, detail as given. | |
| i2-4-734702c2.8 | rewritten | Decoys B, C, D as given. | Key reads "Cryptomining on hijacked compute" (review: "... instances"): "instances" from the stem sat in the key alone (C10 error). |
| i2-4-734702c2.9 | rewritten | Key text and decoys C, D as given. | Option A reads "A DDoS would show as heavy processor load" (review: "... heavy CPU, not traffic"): C14 refuses "CPU" in a level 2 option. |
| i2-4-648d087a.0 | rewritten | Option texts as given. | |
| i2-4-648d087a.1 | rewritten | Decoy A, key and B texts as given. | |
| i2-4-648d087a.2 | rewritten | Veterinary clinic stem, B, C, D whys, explain, detail as given; source card keyPoints. | |
| i2-4-648d087a.3 | rewritten | Newspaper identity log stem, key A, decoys C, D as given. | Detail set to "their passwords and multifactor devices were changed at 02:00 Sunday from an outside address" (the review kept the old detail, which the new stem no longer contains: C6). |
| i2-4-648d087a.4 | rewritten | Parking permit DDoS question (word, runner, edge cleared), options, explain, detail as given. | Key why reads "About 6,000 addresses sending page requests at 50 times the usual rate, so no resident can load the site, is a DDoS." (the given why near-matched a forbidden phrase: CF). |
| i2-4-648d087a.5 | rewritten | Line 4 removed, mark [0,1,2]; decoys A, B, D and explain as given. | |
| i2-4-648d087a.6 | dropped | short.json reason as given (card keeps 9). | |
| i2-4-648d087a.7 | rewritten | Decoys C, D as given. | |
| i2-4-648d087a.8 | rewritten | Cleaning company permissions stem, options, explain, detail as given. | Key reads "Changed permissions" (review: "Changed permissions on the share"): "share" and then "access" from the stem sat in the key alone (C10 error). |
| i2-4-648d087a.9 | rewritten | Four option texts and A, D whys as given. | |
| i2-4-e44962e3.0 | rewritten | Key C and A texts as given. | |
| i2-4-e44962e3.1 | rewritten | Decoys B, C as given. | |
| i2-4-e44962e3.2 | rewritten | Monthly Saturday window stem, key why, C, D, explain, detail as given; source card keyPoints. | |
| i2-4-e44962e3.3 | rewritten | Decoys A, D as given. | Key reads "It is sanctioned activity, a weak sign" (review: "It is sanctioned work, a weak indicator"): the given key echoed the stem (C25 error). |
| i2-4-e44962e3.4 | rewritten | Switch ACL log, Saturday ask, B, D whys, explain, detail, mark [0,2] as given. | Addresses are 203.0.113.5/.6 and 198.51.100.12/.13/.25 (review: 10.20.x.x): C17 allows only documentation IPv4 ranges. |
| i2-4-e44962e3.5 | dropped | short.json reason as given (card keeps 9). | |
| i2-4-e44962e3.6 | rewritten | Key B text, decoys C, D, E as given. | |
| i2-4-e44962e3.7 | rewritten | Decoys A, C, D as given. | |
| i2-4-29c672b8.1 | rewritten | Level 1 definition by example; key "A ransomware leak site naming the company" and its why as given. | Ask reads "Which finding counts as a published or documented indicator?" and the decoys are resource consumption, impossible travel and account lockout (review: missing logs, out-of-cycle, blocked content, the same three as .0): with the given text the build refused it as reading like .0 (C13). Explain names the new decoys. |
| i2-4-29c672b8.2 | rewritten | Decoy C why as given. | |
| i2-4-29c672b8.3 | rewritten | New ask and four options as given. | |
| i2-4-29c672b8.4 | rewritten | Pharmacy leak site stem, "Which indicator is this?" (word, runner, edge cleared), A, B, D why, explain, detail as given. | |
| i2-4-29c672b8.5 | rewritten | Decoys B, C, D as given. | Key reads "A clue that does not show which system leaked" (review: "A clue; the pairs may come from other sites"): the given key was the only hedged option (C25 error). |
| i2-4-29c672b8.6 | rewritten | Toy retailer select-two (breach dump, reporter), decoys, detail as given. | |
| i2-4-29c672b8.7 | rewritten | Decoys A, B, D as given. | |
| i2-4-29c672b8.8 | rewritten | "What should the analyst do next?" on the same artifact, options, explain as given; detail kept. | |
| i2-4-29c672b8.9 | rewritten | Stem without "what looks like", decoy C, detail as given. | |
| i2-4-00db4edb.1 | rewritten | Key text and decoys A, C, D as given. | |
| i2-4-00db4edb.3 | rewritten | "Within minutes" stem and four options, detail as given. | |
| i2-4-00db4edb.6 | rewritten | Decoys D, E as given. | Option E reads "Log entries stamped in universal time" (review: "... time-stamped in UTC"): C14 refuses "UTC". |
| i2-4-00db4edb.7 | rewritten | Decoys A, B, C and key text as given. | |
| i2-4-00db4edb.9 | dropped | short.json reason as given (card keeps 9). | |
| i2-4-51bdc35c.2 | rewritten | Parking gate controller stem, decoy C (Trojan), D why, detail as given. | Stem ends "sending very little data each time" (review: "sending under 1 KB each time"): C14 refuses "KB" in a level 1 stem. |
| i2-4-51bdc35c.3 | rewritten | Decoys B, C, D as given. | |
| i2-4-51bdc35c.4 | rewritten | Decoy D is badge cloning, as given. | |
| i2-4-51bdc35c.5 | rewritten | Four options as given. | |
| i2-4-51bdc35c.6 | rewritten | Decoys A, B, C (poisoning, hijacking, worm) as given. | |
| i2-4-51bdc35c.8 | rewritten | Key text and decoy D as given. | |
| i2-4-51bdc35c.9 | rewritten | "Has it been recruited" stem, B text, decoy E, detail as given. | Keys read "Regular small calls to one unknown host" (was "... check-ins ...") and "Outbound links it was never set up to make" (review: "Internet traffic it was never set up to send"): both keys echoed the stem or ask while no wrong option did (C25 error), and the longer wording tied the longest option. |
| i2-4-ef4f3aca.1 | rewritten | Decoys A, B, C as given. | |
| i2-4-ef4f3aca.2 | rewritten | Comment box stem, "use of the cookie" ask, decoy C, explain, detail as given; source card keyPoints. | Decoy B reads "XSS in the comment box", item null (review: "Cross-site scripting", item i2-3-5aa8abf4 or null): C16 refuses the 2.3 card id in a level 1 option, and with item null it refuses the bare card name; the card cannot lose a level 1 scenario (C22), so the text no longer matches the card name. |
| i2-4-ef4f3aca.4 | rewritten | Streaming service stem, edge, detail as given. | Stem and detail say "the same login cookie" (review: "session cookie"): "session" from the stem sat in the key "Session hijacking" alone (C10 error). The edge keeps the review's "session cookie". |
| i2-4-ef4f3aca.5 | dropped | short.json reason as given (card keeps 9). | |
| i2-4-ef4f3aca.6 | rewritten | Key text and decoys B, C as given. | |
| i2-4-ef4f3aca.7 | rewritten | "Stops working" stem, key B text, decoys D, E, detail as given. | |
| i2-4-ef4f3aca.8 | rewritten | Decoys B, D as given. | |
| i2-4-ef4f3aca.9 | rewritten | Decoys A, B, C and key text as given. | |
| i2-4-c52ec2d9.1 | rewritten | New level 1 rogue AP definition: ask, decoys (deauthentication, jamming, RFID cloning), explain as given; source card definition. | Key reads "A Wi-Fi hotspot running without approval" (review: "Any access point running without approval"): "access" from the ask sat in the key alone (C10, C24 errors). |
| i2-4-c52ec2d9.2 | rewritten | Ferry terminal laptop stem, decoys DNS poisoning, jamming, deauthentication, detail as given; source card keyPoints. | |
| i2-4-c52ec2d9.3 | rewritten | Hotel lobby twin, options, explain, detail as given. | Ask reads "Which position does this give the attacker?" (review: "Where does this put the attacker?"): C5 allows only set ask openings. |
| i2-4-c52ec2d9.4 | dropped | short.json reason as given (card keeps 7). | |
| i2-4-c52ec2d9.5 | dropped | Reason under .4. | |
| i2-4-c52ec2d9.6 | rewritten | Option A text, decoys C, D as given. | Key reads "Those that verify the network reject the twin" (review: "Clients that check certificates refuse it"): "clients" and "certificates" from the stem and artifact sat in the key alone (C10, C25 errors). |
| i2-4-c52ec2d9.7 | dropped | Reason under .4. | |
| i2-4-c52ec2d9.8 | rewritten | Decoys C, D, E as given. | |
| i2-4-c52ec2d9.9 | rewritten | Decoys B, C, D as given. | |
| i2-4-c38bb400.1 | rewritten | Decoys A, C, D as given. | |
| i2-4-c38bb400.2 | rewritten | Decoys A, B as given. | |
| i2-4-c38bb400.3 | rewritten | Decoys B, C as given. | |
| i2-4-c38bb400.4 | rewritten | Slide deck stem as given. | |
| i2-4-c38bb400.7 | rewritten | Decoys C, D, E as given. | Option D "Full disk encryption" carries item i1-4-75d0df84 (review: null): C16 says the text names that card. |
| i2-4-c38bb400.8 | rewritten | Stem without "both built into Windows", decoys B, C, D, detail as given. | |
| i2-4-c38bb400.9 | rewritten | Decoys A, C, D and key text as given. | |
| i2-4-dde8a1a9.2 | rewritten | Gaming forum and pharmacy refill stem as given; source card keyPoints. | |
| i2-4-dde8a1a9.4 | dropped | short.json reason as given. | |
| i2-4-dde8a1a9.6 | rewritten | Option texts and D why as given. | |
| i2-4-dde8a1a9.9 | dropped | Reason under .4 (card keeps 8). | |
