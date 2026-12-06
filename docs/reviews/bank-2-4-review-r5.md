# Bank 2.4 review R5

Reviewer: independent pass on the 111 ids in r5rev.ids (bank/2-4.json). Hash of the 111 questions in the repo bank, start and end: d855eb0d630aac212f5121986fe5b96498a6d77fb0350360cdc96f0b432922bf (unchanged; no repo bank file edited).

## Totals

- Reviewed: 111
- PASS (p1, p3, p4): 84
- FAIL: 27 (25 fixed in fixes.mjs, 2 dropped)
- p1 FAIL: 2 (i2-4-e44962e3.4 key why contradicted the artifact; i2-4-ef4f3aca.7 second key did not meet the stem)
- Blind-solve unconfident six: 2bbd7772.2 and bfcdba56.4/.7 and ef4f3aca.7 rewritten with a new decision or key; f4fdf530.7 and 51bdc35c.7 dropped.
- Facts unverified: none. p4 rests on the course text (d2b.md, d0.md) except two rows checked on primary pages (Microsoft driver block rules; OWASP session management cheat sheet).

Fixes: /tmp/claude-1000/s/787807346055/scratchpad/r5w/fixes.mjs (25 entries, format of .scratch/bank-2-4/r4-fixes.mjs).

## Drops (short.json reasons)

- i2-4-f4fdf530.7: Reuses the decision of f97f4f0b.2 (variants until a pair matches) and overlaps .6 and .8; collision versus birthday contested by two blind solves.
- i2-4-51bdc35c.7: Reuses .2 (beaconing from small regular calls); exfiltration runner contested by two blind solves.

## Build proof

Copy of dev/careers/sources/security-plus-sy0-701 at /tmp/claude-1000/s/787807346055/scratchpad/r5src, fixes applied with apply-fixes.mjs ("applied 25"), the two drops removed with short.json reasons, then `build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json`: "2395 questions ... no problems". Earlier rounds caught C16 (level 1 decoys from later lessons, fixed with taught cards), C22 (level 1 scenario minimum, kept at level 1), C5 (ask opener), C6 (detail) and C10 (key-only stem words); all cleared. Remaining warnings on these ids are C10 wrong-option echoes only, judged in pass 3. Preview rebuilt from the real repo source afterwards.

## Rows

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-00db4edb.1 | PASS | PASS | PASS (course text) | | |
| i2-4-00db4edb.3 | PASS | FAIL | PASS | Only the key notified anyone and "within minutes" echoed it: STRONG tell. | New decision: logging turned down to failures only by a stolen help desk account; ask which defense would have blocked it; key "Limiting who can manage audit policy"; decoys SIEM forwarding, alert on clearing, write-once storage (each protects what was recorded). |
| i2-4-00db4edb.6 | PASS | PASS | PASS (course text) | | |
| i2-4-00db4edb.7 | PASS | PASS | PASS (course text) | | |
| i2-4-018cc75e.6 | PASS | FAIL | PASS | Only the key line carried encoded data and the word "collect": anyone could spot it (STRONG). | New artifact: four request lines; card form fields posted to the payment provider (expected) and to an unknown host cdn-fonts.example.test (key, Line 3), plus a font fetch and the firm's own cart API; mark [0,2]; whys, detail and explain rewritten. |
| i2-4-0690524d.5 | PASS | PASS | PASS (course text) | | |
| i2-4-0e97f8b5.6 | PASS | PASS | PASS (course text) | | |
| i2-4-0f55604e.9 | PASS | PASS | PASS (course text) | | |
| i2-4-182a478a.3 | PASS | PASS | PASS (course text) | | |
| i2-4-290bfb08.2 | PASS | PASS | PASS (course text) | | |
| i2-4-290bfb08.7 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.1 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.2 | PASS | FAIL | PASS | Decoys absurd. | New scene: a vendor report on a campaign against hospitals (03:00 jobs, cleared logs, mining, tools and domains) read by one hospital; ask "Which indicator is the report itself, for the hospital?"; key Published or documented; decoys out-of-cycle logging, missing logs, resource consumption (each describes other victims). |
| i2-4-29c672b8.3 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.4 | PASS | FAIL | PASS | Stem ruled out the decoys and "posted" echoed "published". | New decision: a leak in three numbered parts (names and addresses, email and password pairs, refill codes the chain's own system issues); ask which part ties it to the chain's systems; key "Part 3 only"; decoys Part 1 only, Part 2 only, Parts 1 and 2. |
| i2-4-29c672b8.5 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.6 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.7 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.8 | PASS | PASS | PASS (course text) | | |
| i2-4-29c672b8.9 | PASS | PASS | PASS (course text) | | |
| i2-4-2bbd7772.2 | PASS | FAIL | PASS | Unconfident twice: the amplification option was also defensible since the stem cannot rule size in or out. | Amplification option removed; new decoys: time servers taken over as bots, bots sending web requests, a changed DNS record; key forged sender address unchanged; explain says the servers answer forged queries. |
| i2-4-51bdc35c.2 | PASS | PASS | PASS (course text) | | |
| i2-4-51bdc35c.3 | PASS | PASS | PASS (course text) | | |
| i2-4-51bdc35c.4 | PASS | FAIL | PASS | Decoys off-topic (absurd uses of a botnet). | Decoys B, D, E replaced by plausible non-botnet attacks: hijacking a registrar account, replaying one captured payment, running an evil twin; keys DDoS and credential stuffing unchanged. |
| i2-4-51bdc35c.5 | PASS | PASS | PASS (course text) | | |
| i2-4-51bdc35c.6 | PASS | PASS | PASS (course text) | | |
| i2-4-51bdc35c.7 | PASS | FAIL | PASS (course text) | Reuses .2 (beaconing from small regular calls); exfiltration runner contested by two blind solves. | DROP |
| i2-4-51bdc35c.8 | PASS | PASS | PASS (course text) | | |
| i2-4-51bdc35c.9 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.0 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.1 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.2 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.3 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.4 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.5 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.7 | PASS | PASS | PASS (course text) | | |
| i2-4-648d087a.8 | PASS | FAIL | PASS | Failed twice: stem ruled out every decoy. | New select-two: whole staff denied on the project share though sign-in works; audit log shows permissions changed Sunday 02:10 by a backup service account outside the Thursday window; keys Resource inaccessibility and Out-of-cycle logging; decoys Blocked content, Account lockout, Missing logs. |
| i2-4-648d087a.9 | PASS | FAIL | PASS | Odd one out: the key was the only option without an absolute. | Four parallel "It is an attack/effect ..." options; key "It is an effect; other clues name the attack". |
| i2-4-734702c2.0 | PASS | PASS | PASS (course text) | | |
| i2-4-734702c2.1 | PASS | PASS | PASS (course text) | | |
| i2-4-734702c2.4 | PASS | PASS | PASS (course text) | | |
| i2-4-734702c2.7 | PASS | PASS | PASS (course text) | | |
| i2-4-734702c2.8 | PASS | PASS | PASS (course text) | | |
| i2-4-734702c2.9 | PASS | PASS | PASS (course text) | | |
| i2-4-7f6b3bb0.1 | PASS | PASS | PASS (course text) | | |
| i2-4-82e4104a.6 | PASS | FAIL | PASS (Microsoft driver block rules page: attackers exploit legitimate signed drivers; blocklist prevents loading) | "signed" in the artifact ruled out the signed-drivers decoy for anyone. | Decoy C replaced by "Updating the drivers already installed"; stem adds that the driver came inside the downloaded tool; scene moved to a veterinary chain. |
| i2-4-845c48e2.8 | PASS | FAIL | PASS | Two benign decoys (a ticketed change, a routine renewal). | Decoys replaced by attack-like findings that do not change the magazine's domains: false answers for a bank's site from the office resolver (poisoning), an unsolicited flood of large DNS replies (amplification), long random subdomain lookups (tunneling); keys unticketed NS change and unrequested certificate unchanged. |
| i2-4-91be0d0b.2 | PASS | PASS | PASS (course text) | | |
| i2-4-91be0d0b.6 | PASS | FAIL | PASS | The word "any" marked the key line for anyone (STRONG). | New output: four services all with plain exposure wording; key "dns01: recursive lookups on UDP 53, open to the internet"; decoys TCP 443 web, TCP 443 VPN portal, NTP internal only; whys and explain on UDP versus TCP. |
| i2-4-a3fe1e40.2 | PASS | PASS | PASS (course text) | | |
| i2-4-a3fe1e40.4 | PASS | PASS | PASS (course text) | | |
| i2-4-a3fe1e40.5 | PASS | PASS | PASS (course text) | | |
| i2-4-a3fe1e40.8 | PASS | PASS | PASS (course text) | | |
| i2-4-b842e26b.6 | PASS | PASS | PASS (course text) | | |
| i2-4-bfcdba56.1 | PASS | PASS | PASS (course text) | | |
| i2-4-bfcdba56.3 | PASS | FAIL | PASS | Decoys weak. | Scene: dispatcher on a call, same account active on a desktop in her own office she never uses; decoys Password spraying, Account lockout, Brute force (all taught by lesson 44 or earlier). |
| i2-4-bfcdba56.4 | PASS | FAIL | PASS | Unconfident twice; AC-10 cap decision already used by .8. | New decision: second session began with its own successful sign-in; analyst ended sessions and revoked tokens, attacker back 20 minutes later from another address; ask which course step was missed; key Resetting the buyer's password; word "" . |
| i2-4-bfcdba56.5 | PASS | PASS | PASS (course text) | | |
| i2-4-bfcdba56.7 | PASS | FAIL | PASS | Unconfident twice: second key was arguable. | Keys now the network address and the device of each session (course lists device, address, start time); decoys groups, failed logins on other accounts, last password change. |
| i2-4-c38bb400.1 | PASS | PASS | PASS (course text) | | |
| i2-4-c38bb400.2 | PASS | PASS | PASS (course text) | | |
| i2-4-c38bb400.3 | PASS | PASS | PASS (course text) | | |
| i2-4-c38bb400.4 | PASS | PASS | PASS (course text) | | |
| i2-4-c38bb400.7 | PASS | FAIL | PASS | Absurd decoys and stem echo. | Decoys: nightly full disk antivirus scan, gateway attachment scanning, removing the PowerShell icon; stem goal reworded. |
| i2-4-c38bb400.8 | PASS | PASS | PASS (course text) | | |
| i2-4-c38bb400.9 | PASS | PASS | PASS (course text) | | |
| i2-4-c52ec2d9.1 | PASS | PASS | PASS (course text) | | |
| i2-4-c52ec2d9.2 | PASS | PASS | PASS (course text) | | |
| i2-4-c52ec2d9.3 | PASS | PASS | PASS (course text) | | |
| i2-4-c52ec2d9.6 | PASS | FAIL | PASS | Only the key was hedged ("Those that verify"). | Four parallel "Clients that check certificates ..." options; key "... refuse the twin". |
| i2-4-c52ec2d9.8 | PASS | PASS | PASS (course text) | | |
| i2-4-c52ec2d9.9 | PASS | PASS | PASS (course text) | | |
| i2-4-cb64fc0e.3 | PASS | FAIL | PASS | Failed again after R4: stem still ruled out decoys. | New decision: a trainee files a cooling set point attack through the building portal under network attacks; ask which correction matches the course; key Environmental (filed by effect); decoys None, Ransomware, Brute force (physical), all taught by lesson 36 or earlier. |
| i2-4-cb64fc0e.5 | PASS | FAIL | PASS | Missing change ticket marked the key for anyone (STRONG). | New weekend log with no tickets, every line with its actor: scheduled lighting, scheduled battery test, server room cooling 20 to 27 C at Sun 02:30 by bmsadmin (key), a Monday comfort change by a user. |
| i2-4-ceb40b27.5 | PASS | PASS | PASS (course text) | | |
| i2-4-d1d7e5a4.6 | PASS | PASS | PASS (course text) | | |
| i2-4-d1d7e5a4.7 | PASS | PASS | PASS (course text) | | |
| i2-4-dde8a1a9.2 | PASS | FAIL | PASS | Near copy of the course scenario. | New scene: thermostat maker's support site, 12,000 emails from 3,000 home addresses, each with its own password, about 1 in 40 succeeds, after a fitness app's database was sold; same key and decoys. |
| i2-4-dde8a1a9.6 | PASS | PASS | PASS (course text) | | |
| i2-4-e44962e3.0 | PASS | PASS | PASS (course text) | | |
| i2-4-e44962e3.1 | PASS | PASS | PASS (course text) | | |
| i2-4-e44962e3.2 | PASS | PASS | PASS (course text) | | |
| i2-4-e44962e3.3 | PASS | PASS | PASS (course text) | | |
| i2-4-e44962e3.4 | FAIL | FAIL | PASS | p1: key why said "02:14 on a Sunday" while the artifact said Sat 04:37; STRONG tell. | Redesigned so night is not the clue: changes approved Thursday evenings, nightly 02:00 backups; key a Tuesday 13:25 ACL add; decoys a Thursday 18:40 edit and two scheduled 02:00 backups. |
| i2-4-e44962e3.6 | PASS | FAIL | PASS | Off-topic decoys. | Decoys replaced by other baselines: usual sign-in countries, normal processor load, last reboot time. |
| i2-4-e44962e3.7 | PASS | PASS | PASS (course text) | | |
| i2-4-ee21df5e.6 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.1 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.2 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.4 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.6 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.7 | FAIL | FAIL | PASS (OWASP Session Management Cheat Sheet: absolute timeout applies regardless of activity; idle timeout can be kept alive by activity) | Unconfident twice and p1: a new ID at login does not stop a token stolen after login. | New single-answer decision: a stolen token must stop working within hours even if constantly used; key short absolute timeout; decoys new ID at login, long random IDs, short idle timeout. |
| i2-4-ef4f3aca.8 | PASS | PASS | PASS (course text) | | |
| i2-4-ef4f3aca.9 | PASS | PASS | PASS (course text) | | |
| i2-4-f3225132.6 | PASS | FAIL | PASS | Stem copied the course scenario word for word. | New scene: eight couriers locked at the 06:00 shift start; same ask and options; detail updated. |
| i2-4-f4fdf530.7 | PASS | FAIL | PASS (course text) | Reuses the decision of f97f4f0b.2 (variants until a pair matches) and overlaps .6 and .8; collision versus birthday contested by two blind solves. | DROP |
| i2-4-f6d365d2.0 | PASS | PASS | PASS (course text) | | |
| i2-4-f6d365d2.1 | PASS | PASS | PASS (course text) | | |
| i2-4-f6d365d2.4 | PASS | PASS | PASS (course text) | | |
| i2-4-f6d365d2.5 | PASS | PASS | PASS (course text) | | |
| i2-4-f6d365d2.7 | PASS | FAIL | PASS | Key was the only complete option. | Key shortened to "Isolate and clean that PC"; decoy D "Block the domain at the firewall as well". |
| i2-4-f6d365d2.9 | PASS | PASS | PASS (course text) | | |
| i2-4-f97f4f0b.3 | PASS | PASS | PASS (course text) | | |
| i2-4-f9828ba1.2 | PASS | PASS | PASS (course text) | | |
| i2-4-fb7f69a2.1 | PASS | PASS | PASS (course text) | | |
| i2-4-fb7f69a2.2 | PASS | FAIL | PASS | Near copy of the course scenario and off-topic decoys. | New scene: Seoul sign-in after two mistyped passwords, then Porto office 19 minutes later, no VPN; decoys Account lockout, Password spraying, Brute force. |
| i2-4-fb7f69a2.3 | PASS | PASS | PASS (course text) | | |
| i2-4-fb7f69a2.4 | PASS | PASS | PASS (course text) | | |
| i2-4-fb7f69a2.8 | PASS | PASS | PASS (course text) | | |
| i2-4-fb7f69a2.9 | PASS | PASS | PASS (course text) | | |
| i2-4-fc7c77b6.8 | PASS | PASS | PASS (course text) | | |
