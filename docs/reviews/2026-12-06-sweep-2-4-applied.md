# Objective 2.4 source sweep: fixes applied

Source report: [2026-11-29-sweep-2-4-sources.md](2026-11-29-sweep-2-4-sources.md) (source ids S1 to S32 there). House style and lessons from [2026-11-29-sweep-2-3-applied.md](2026-11-29-sweep-2-3-applied.md), [2026-11-29-sweep-2-3-verify.md](2026-11-29-sweep-2-3-verify.md) and [2026-11-29-sweep-2-3-round2.md](2026-11-29-sweep-2-3-round2.md): no mechanism invented in a hedge, and a sibling sentence carrying the same absolute is fixed with it.

New versions (old ones untouched): `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r17.json` (from r16), `cards/d2-extras.r6.json` (from r5) and `knowledge/d2b-knowledge.r10.md` (from r9). Applied by a script that asserted each old text occurs exactly once in the file and in the named line or field, that card count, keys, key order and array lengths are unchanged, that only the named fields and lines changed, and that no new text has a dash or hyphen. The chapter keeps 1459 lines; the largest section is 2,951 characters (limit 4,000). No em or en dash in any of the three files.

Result: 27 places changed (the 10 OVERSTATED rows; 2 siblings; doubtful items 1, 2, 3, 4, 5 and 12 in 10 places; item 13's dated facts in 5 places, one carrying the report's optional "usually has no" hedge). Left: doubtful items 6 to 11 (6 items). Card indexes changed: d2-cards 89, 90, 96, 100, 109, 112, 116, 122, 124; d2-extras 1, 4, 5. Chapter lines changed: 31, 152, 167, 208, 309, 331, 348, 449, 551, 674, 693, 731, 930.

## OVERSTATED (report rows 1 to 10)

1. chapter line 167. Old: "so those tools cannot see them." New: "so those tools may not see them." Source: S6, S5.
2. chapter line 208. Old: "Blocking the C2 domain or address cuts the bots off from orders." New: "Blocking the known C2 domains and addresses can cut the bots off from orders, although many botnets keep fallback channels or generate new domains." Source: S3, S4.
3. d2-extras index 1 keyPoints[3]. Old: "Blocking the C2 domain or address cuts the bots off from orders" New: "Blocking known C2 domains and addresses can cut bots off, though many have fallback channels or generated domains" Source: S3, S4.
4. d2-extras index 4 keyPoints[2]. Old: "Signature scanning of files misses it; behavior monitoring, memory scanning and EDR find it" New: "Signature scanning of files often misses it; behavior monitoring, memory scanning and EDR can find it" Source: S5.
5. d2-cards index 112 keyPoints. Old: "remote threads in a process, caught by EDR" New: "remote threads in a process, which EDR can catch" Source: S24.
6. chapter line 309. Old: "DoS comes from one source and can be blocked by blocking that source;" New: "DoS comes from one source and can often be blocked by blocking that source, unless the source addresses are forged;" Source: S2, S1.
7. chapter line 348. Old: "A single-source DoS can be blocked at the firewall;" New: "A single-source DoS can often be blocked at the firewall (not when the sources are forged or the link is already full);" Source: S2.
8. chapter line 331. Old: "Transmission Control Protocol (TCP) must complete a three-way handshake with the real address before a service sends any large reply, so it is far less useful for amplification." New: "Transmission Control Protocol (TCP) services normally complete a three-way handshake with the real address before sending a large reply, so TCP is far less useful for amplification (rare exceptions exist, such as some network filtering devices)." Source: S15, S1.
9. chapter line 693. Old: "offline cracking is slowed only by strong storage: a unique salt per password and a deliberately slow password hashing scheme." New: "offline cracking meets no lockout, so what slows it is strong storage (a unique salt per password and a deliberately slow password hashing scheme) and long, uncommon passwords." Source: S8, S10. Reworded from the report's text to drop its remaining "only".
10. chapter line 930. Old: "The first two show a successful compromise in progress" New: "The first two, once benign causes are ruled out, usually show a successful compromise in progress" Source: S25.

## Siblings (same absolute, fixed with their row)

11. chapter line 693, first sentence (sibling of doubtful 1). Old: "Online brute force is stopped by rate limiting and lockout" New: "Online brute force is held back by rate limiting and lockout" Source: S8.
12. chapter line 674 (sibling of doubtful 4). Old: "one account (and triggers lockout online)." New: "one account (and can trigger lockout online)." Source: S8.

## Doubtful items (report "Softening suggested" 1 to 13)

1a. chapter line 731. Old: "Lockout and rate limiting stop online brute force; multifactor authentication (MFA) and breach checks stop stuffing and spraying;" New: "Lockout and rate limiting largely stop online brute force; multifactor authentication (MFA) and breach checks are the main controls against stuffing and spraying;" Source: S8, S9. The salt half kept (S10).
1b. d2-extras index 5 keyPoints[4]. Old: "MFA and a unique password per site stop stuffing;" New: "MFA and a unique password per site largely stop stuffing;" Source: S9. "salted slow hashes stop rainbow tables" kept (S10: a unique salt prevents table use).
2a. d2-cards index 116 keyPoints. Old: "adds the session cookie to the forged request by itself;" New: "adds the session cookie to the forged request by itself unless a SameSite cookie setting blocks it;" Source: S7.
2b. chapter line 551. Old: "3. The browser automatically attaches the session cookie, so the site" New: "3. The browser attaches the session cookie by itself unless the cookie's SameSite setting blocks it, so the site" Source: S7.
3a. d2-cards index 90 definition. Old: "it relies on the user installing it, then" New: "it usually relies on the user installing or running it, then" Source: S29.
3b. chapter line 31. Old: "it depends on a person choosing to install or run it." New: "it usually depends on a person choosing to install or run it." Source: S29.
4a. d2-cards index 122 keyPoints. Old: "many guesses per account, triggers lockout online" New: "many guesses per account, can trigger lockout online" Source: S8.
4b. d2-cards index 124 keyPoints. Old: "Online: slow and triggers account lockout" New: "Online: slow and can trigger account lockout" Source: S8.
5. d2-cards index 109 keyPoints. Old: "defenses: encryption, MFA, timestamps" New: "defenses: encryption, MFA (against reuse of captured passwords), timestamps" Source: S23; matches chapter line 429.
6. chapter line 914 "Published data proves a breach happened but not how". Left: the report names no primary source. Worth a later look (a partner's leak or faked data would also publish data).
7. chapter line 317 "Most large floods do both at once." and d2-cards index 105 "most real attacks are both". Left: no source counts either way.
8. chapter line 17 "it is the last". Left: no primary source named; note it sits awkwardly beside line 10 ("Some groups skip encryption"), so "it usually comes last" is a candidate for the next pass.
9. chapter line 514 "giving full access to the account until the session ends". Left: no primary source named; line 520 (re-authentication for sensitive actions) is the internal tension, a candidate for the next pass.
10. chapter line 1013 "Traversal reads files without running code". Left: no primary source named; line 580 (writes that lead to code execution) is the internal tension, a candidate for the next pass.
11. chapter line 366 "one change redirects every user". Left: the report calls it optional and names no source.
12. d2-extras index 5 example. Old: "get into every account whose owner used the same password" New: "get into many accounts whose owners used the same password" Source: S9 (MFA would stop some); same fix as 2.3 round 2 card 78.
13a. d2-cards index 89 example. Old: "WannaCry (May 2017) hit more than 200,000 victims in more than 150 countries (Europol's estimate) and demanded about $300 in Bitcoin per computer, doubling if not paid within three days." New: "WannaCry (May 2017) hit tens of thousands of computers in more than 150 countries, and its ransom note demanded about $300 in Bitcoin, with a countdown timer." Source: S11, S12. Softened: the Europol 200,000 figure and the doubling rule are removed (unconfirmed); "per computer" removed too (not in the sources read).
13b. d2-cards index 96 keyPoints. Old: "real case: in March 2013 a logic bomb at South Korean banks and broadcasters wiped drives and boot records at a set time, taking ATMs offline" New: "real case: in March 2013 malware at South Korean banks and broadcasters wiped drives and boot records, locking bank customers out of their online accounts; reports of a timed trigger are why it is often called a logic bomb" Source: S32. Softened: "taking ATMs offline" removed (unconfirmed), replaced by the confirmed customer lockout; the timed trigger is now attributed to reports, since no source read this session states it.
13c. chapter line 152. Old: "and custom code has no antivirus signature. In March 2013, wiper malware hit South Korean banks and broadcasters at the same set time (reported as 14:00 local time), destroying data on many machines; the timed trigger is why the case is commonly described as a logic bomb." New: "and custom code usually has no antivirus signature. In March 2013, wiper malware hit South Korean banks and broadcasters, wiping disks and boot records on many machines; reports that it went off at a set time are why the case is commonly described as a logic bomb." Source: S32. Softened: the 14:00 time removed; trigger attributed to reports; "usually has no" is the report's optional hedge from its recurrence check (signature family).
13d. chapter line 449. Old: "can expose every customer who pays during the attack; in 2018 attackers edited a script file on an airline's website so that payment card details typed by customers were also sent to a look-alike domain the attackers controlled, and in 2020 the data protection regulator fined the airline 20 million pounds." New: "can expose every customer who pays during the attack." Removed: the 2018 case, the look-alike domain and the fine rest on secondary search results only (the regulator's notice could not be read).
13e. d2-cards index 100 keyPoints. Old: "cheap handheld cloners for these unencrypted 125 kHz badges sell for roughly $10 to $60, while" New: "cheap handheld cloners can copy these unencrypted 125 kHz badges, while" Softened to "cheap" as the report suggests: no primary source for street prices.

## Not done or not verified

- No source was re-read this session; every change rests on the sweep's quotes. Nothing confirms or denies the 2013 timed trigger, which is kept only as "reports".
- `build-career` was not run (the course rebuild waits for the next bank ship). Bank strings and card signatures quoting the changed cards and extras still hold r16 and r5 text and need that ship.
- Extras sources lists were left as they are (shape kept), so extras index 1 does not list S3 or S4.
- Nothing committed.

## Round 2 (verifier wording)

Wording from [2026-12-06-sweep-2-4-verify.md](2026-12-06-sweep-2-4-verify.md), applied word for word into new versions `d2-cards.r18.json` (from r17), `d2-extras.r7.json` (from r6) and `d2b-knowledge.r11.md` (from r10). A script asserted each old text appears exactly once in its field or line; card count, keys and key order, chapter line count (1459) and line endings (cards and chapter LF, extras CRLF) kept; no em or en dash.

- R2-6. chapter line 914. Old: "Published data proves a breach happened but not how; investigation still needs internal evidence." New: "Published data strongly suggests a breach but not how, and leaked passwords may come from another site where users reused them; investigation still needs internal evidence." Source: verifier P14.
- R2-7a. chapter line 317. Old: "Most large floods do both at once." New: "Many large floods do both at once." Source: verifier P19.
- R2-7b. d2-cards index 105 keyPoints. Old: "most real attacks are both (\"reflected amplification\")" New: "many real attacks are both (\"reflected amplification\")" Source: verifier P19.
- R2-8. chapter line 17. Old: "it is the last, which is why" New: "it usually comes last, if it comes at all, which is why" Source: verifier P18.
- R2-9. chapter line 514. Old: "**Why it matters:** Hijacked sessions bypass passwords and MFA, giving full access to the account until the session ends." New: "**Why it matters:** Hijacked sessions bypass passwords and MFA, giving the attacker the user's access until the session ends, except where a sensitive action asks for a fresh login." Source: verifier P20.
- R2-10. chapter line 1013. Old: "Traversal reads files without running code; injection runs code." New: "Traversal reaches files through paths and does not run code by itself; injection runs code." Source: verifier P21.
- R2-11. chapter line 366. Old: "so one change redirects every user." New: "so one record change can redirect the domain's users as old cached answers expire." Source: verifier P22.
- R2-M1. d2-cards index 124 keyPoints. Old: "offline: no lockout, limited only by computing power" New: "offline: no lockout, slowed by computing limits, slow salted hashing and long passwords" Source: verifier P12, P13.
- R2-M2. d2-cards index 117 definition. Old: "to read files outside the folder the application is supposed to serve." New: "to read, or sometimes write, files outside the folder the application is supposed to serve." Source: verifier P21.
- R2-M3. d2-cards index 110 example. Old: "an airline's payment page" New: "an online shop's payment page" (the whole example is now the verifier's sentence). Consistency with chapter line 449.
- R2-M4. d2-extras index 1 sources. Appended "https://attack.mitre.org/techniques/T1008/" and "https://attack.mitre.org/techniques/T1568/002/" (3 to 5 entries; no other array changed).
- R2-23. d2-cards index 96 keyPoints. Old: "; reports of a timed trigger are why it is often called a logic bomb" New: "; one variant waited for a set date and time before wiping, which is why it is often called a logic bomb" Source: verifier P4.
- R2-24. chapter line 152. Old: "reports that it went off at a set time are why the case is commonly described as a logic bomb." New: "one variant was written to wait for a set date and time before wiping, which is why the case is commonly described as a logic bomb." Source: verifier P4.
- Not done: build-career not run; bank strings quoting these cards still hold older text. Card 124 now names long passwords and salted slow hashes twice (offline clause and defenses), as the verifier's wording gives it. Nothing committed.
