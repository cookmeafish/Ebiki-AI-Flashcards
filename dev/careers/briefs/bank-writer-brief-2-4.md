# Writer brief: Security+ question bank, objective 2.4 (indicators of malicious activity)

Everything in `dev/careers/briefs/bank-writer-brief.md` (written for 2.2) and `bank-writer-brief-2-3.md` applies: read
both fully first. This file only says what differs for 2.4.

## What differs
- The course text is the CORRECTED one, not yet shipped: package `dev/careers/out/next/security-plus-sy0-701.json`,
  chapter `dev/careers/out/next/knowledge/d2b.md` section 2.4 (built from cards `d2-cards.r18.json`, extras
  `d2-extras.r7.json`, chapter `d2b-knowledge.r11.md`). cardSig from THAT package; check with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src> --package dev/careers/out/next/security-plus-sy0-701.json`.
- Write `<your src>/bank/2-4.json`, `obj` "2.4". The overview card (kind brief) gets no questions.
- 2.4 is "given a scenario, analyze indicators": most questions should be a SCENARIO or an ARTIFACT (a log excerpt, an
  alert, a mail header, a process list, a traffic summary) where the learner reads evidence and names the attack or the
  indicator. Artifacts show evidence, never the verdict; marks highlight evidence that bears on more than one option.
- What the 2.3 reviews caught most (docs/reviews/bank-2-3-review-a.md, -review-b.md, -round2-*.md, -round3.md): decisions
  reused from another objective's bank, the key restating the stem or an artifact line, lone hedged keys, decoys that
  plain reasoning rules out, a key that is the option whose parts recur most among the others, untaught acronyms in
  options (C14), options over 60 characters (C1). C24/C25 tells FAIL the build.

## Never restate what the 2.4 source sweep corrected (docs/reviews/2026-11-29-sweep-2-4-sources.md, 2026-12-06-sweep-2-4-*.md)
- Rootkits: security tools MAY not see them, not "cannot".
- Botnets: blocking one command domain or address does not reliably cut bots off (fallback channels, generated domains).
- Fileless malware: signature scanning OFTEN misses it; EDR CAN find it. Injection: EDR can catch it, not always.
- A single-source flood is not simply "blocked at the firewall" (forged sources, a link already full).
- TCP floods: reflection over TCP is far less useful, not impossible.
- Offline cracking is slowed by computing limits, slow salted hashing AND long passwords; online brute force is held
  back by lockout and MFA, which largely stop it; brute force CAN trigger lockout where a policy exists.
- Account indicators SUGGEST compromise; false positives exist (VPNs, cloud providers, travel).
- Published data strongly suggests a breach but not how; leaked passwords may come from another site.
- Ransomware encryption usually comes last, if at all; a hijacked session gives the user's access until it ends, except
  where a sensitive action asks for a fresh login; traversal reaches files and does not run code by itself; one DNS
  record change redirects users as cached answers expire; a Trojan usually relies on the user; SameSite can keep a
  session cookie off a forged request.

## CONTESTED is the big risk in 2.4: these overlap
Virus vs worm (needs a host or a user vs spreads by itself); Trojan vs RAT vs backdoor; spyware vs keylogger; rootkit vs
bootkit; logic bomb vs time bomb vs ransomware; DoS vs DDoS vs amplified reflection; DNS poisoning vs domain hijacking vs
on-path; replay vs pass the hash vs session hijacking; credential stuffing vs password spraying vs brute force vs
dictionary; injection vs buffer overflow vs privilege escalation; CSRF vs XSS; directory traversal vs injection;
downgrade vs collision vs birthday; the indicators (impossible travel vs concurrent sessions vs account lockout vs
out-of-cycle logging vs missing logs vs resource consumption vs resource inaccessibility vs blocked content vs published
documentation). Every stem carries the detail that settles WHICH one, and no wrong option may also fit it.

## Splitting the work
Two writers, private `--src` copies, each writing only its own cards into `<your src>/bank/2-4.json`; the coordinator
merges and runs the build on the whole.
