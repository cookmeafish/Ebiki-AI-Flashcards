# Bank 2.4: review R3 (the 70 rewrites from fixes A2 and fixes A1 round 2)

Date: 2026-12-06. Reviewer: independent (did not write or fix these). File read: `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`. No edits to the bank, stamps or any other file.
Related: [review A2](bank-2-4-review-a2.md), [fixes A2](bank-2-4-fixes-a2.md), [review A1 round 2](bank-2-4-review-a1-round2.md), [fixes A1 round 2](bank-2-4-fixes-a1-round2.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md), [review brief](../../dev/careers/briefs/bank-review-brief.md).

Course text: `dev/careers/out/next/knowledge/d2b.md` section 2.4 and the cards in `dev/careers/out/next/security-plus-sy0-701.json`. Reuse checked against the other questions of each card in 2-4.json and by text search of bank 1-1 to 2-3. Blind solve notes (67 right and confident; 3 not confident) were weighed for every id.

## Totals
- Checked: 70. PASS p1 and p3: 42. FAIL: 28 (p1: 7; p3 only: 21).
- p4 run on 8 ids (web sources below): all PASS. 1 fact not verified with a primary source (cb64fc0e.6, humidity and condensation as a failure path; course text only).
- Tell standard: STRONG (a non-knower lands on the key alone) = FAIL; WEAK (narrows to two) or INHERENT (the key is the plain meaning of the term or object tested) passes with the reason written.
- The two tailgating questions hold either way: 7f6b3bb0.5 no longer offers tailgating at all; in 7f6b3bb0.9 none of the three physical options names tailgating, and "Social engineering" fits a reader who calls tailgating physical social engineering too.

## Hash check
`sha256sum` of the id list `r2.ids` (70 ids, one line): `181e207102400a0312559a1b6e72d2b96453d5f2de887a7f4dfb55910f916b13` at start and at end.

## p4 sources read this session
- S1 Microsoft Learn, event 4624 "An account was successfully logged on", logon type 3 "Network: A user or computer logged on to this computer from the network".
- S2 CISA alert, NTP amplification (CVE-2013-5211): monlist returns the last 600 client addresses, a response much larger than the request.
- S3 RFC 5905 (NTP v4): the NTP port is UDP 123.
- S4 CISA alert TA13-088A, DNS amplification: most attacks use spoofed ANY queries to open resolvers; response rate limiting is meant for authoritative servers and may drop legitimate answers.
- S5 CISA alert TA14-017A, UDP amplification: factors DNS 28 to 54, NTP 556.9, memcached 10,000 to 51,000.
- S6 Cloudflare, memcached on UDP 11211: a 15-byte request gave a 750 kB reply.
- S7 RFC 2827 = BCP 38: providers filter on ingress links from customers, dropping packets whose source is not that customer's prefix.
- S8 IEEE 802.11w PMF (HPE Aruba PMF docs, Wi-Fi Alliance, Espressif): PMF protects deauthentication and disassociation frames; required in WPA3; "required" mode refuses non-PMF clients.

## Per id
Columns: id | p1 | p3 | p4 | problem | exact fix text. p4 "n/a" = no fact beyond the course text.

| id | p1 | p3 | p4 | problem | exact fix text |
|---|---|---|---|---|---|
| i2-4-0e97f8b5.6 | PASS | FAIL | n/a | STRONG: the key "Both fit; no one feature decides the type" is the only option that does not claim one feature decides; A, C and D are parallel "X decides" claims, so the odd one out wins (solver saw it). The stem also hands the reader each label's reason. | See Fix 1. |
| i2-4-cf13f8ad.7 | PASS | PASS | n/a | INHERENT: restoring files does not undo a theft. | |
| i2-4-cf13f8ad.8 | PASS | PASS | n/a | WEAK: E (encrypted badges) is off the malware topic; B and D are plausible endpoint controls, so the reader still needs the course list. Optional: swap E for "Longer passwords for staff accounts" (null, why: "Longer passwords slow guessing; they do not close unpatched systems or watch hosts for ransomware behavior."). | |
| i2-4-96a9b23a.7 | PASS | PASS | n/a | WEAK: A and D mirror; "administrator gives more" is close to plain reasoning, INHERENT to "a Trojan inherits its user's rights". | |
| i2-4-96a9b23a.9 | FAIL | PASS | n/a | CONTESTED: D "A host firewall blocking inbound traffic" also limits a Trojan's damage: the course says a RAT may install "a backdoor that listens for commands", and blocking inbound traffic stops that listener. | Replace option D with: t "Spam filtering on staff email", ok false, item null, why "It can keep a Trojan from arriving; once a staff member runs one, it limits nothing." |
| i2-4-dae45351.3 | PASS | PASS | n/a | "course names" pins the ask. | |
| i2-4-dae45351.6 | PASS | PASS | n/a | WEAK: urls=/forms= fields are not real proxy fields and come close to stating the collection; the growth of each post with activity is the decider over beaconing. | |
| i2-4-2110785a.9 | PASS | PASS | n/a | INHERENT: "preinstalled" and "never used" is the plain meaning of bloatware (not a tell per the brief); decision differs from the card's other questions (here: a real intrusion through the tool, the label still bloatware). | |
| i2-4-bfab7689.5 | PASS | PASS | n/a | INHERENT: the only physical check, as the hardware keylogger needs. | |
| i2-4-65272121.7 | PASS | PASS | n/a | WEAK clarity: "his other jobs" can be read as other employment. Optional: key "Remove the code and check his other scripts" (43), why "Removing the code stops it firing, and his other scripts and scheduled jobs may hold more planted code." | |
| i2-4-65272121.8 | PASS | PASS | n/a | INHERENT: date and account checks are triggers, the plain meaning of a logic bomb; decoys are real neighboring indicators. | |
| i2-4-1cc7ed5a.9 | PASS | PASS | n/a | WEAK: decoys are other malware's or attacks' places; "root" points low. Key is a true subset of the course list (user space named in the why). | |
| i2-4-7f6b3bb0.1 | PASS | FAIL | n/a | STRONG: only the key is hedged ("can") among absolute decoys ("defined by", "need", "at a glance"); solver named it. | See Fix 2. |
| i2-4-7f6b3bb0.5 | PASS | PASS | n/a | INHERENT ("physical"); holds whichever way tailgating is classified (no tailgating option). | |
| i2-4-7f6b3bb0.9 | PASS | PASS | n/a | Holds either way: no physical option fits a person following a valid badge; course line "Tailgating ... is social engineering, not force". | |
| i2-4-cd6298dd.3 | PASS | PASS | n/a | INHERENT: a lock is what slows removal; "rack" appears in key and two decoys. | |
| i2-4-cd6298dd.6 | PASS | FAIL | n/a | STRONG form tell: the ask says "check" and only the key is a check ("Search ..."); A, C, D are other kinds of action (close, change, restore). | Ask: "What should IT do NEXT?" (options, whys, detail unchanged). |
| i2-4-cb64fc0e.2 | PASS | PASS | n/a | INHERENT: sprinklers set off on purpose = attack on the environment. | |
| i2-4-cb64fc0e.3 | PASS | FAIL | n/a | STRONG: the stem rules out A (the attacker controls that system) and C, D have nothing to do with cooling, so the only option about temperature wins. | See Fix 3. |
| i2-4-cb64fc0e.5 | PASS | FAIL | n/a | STRONG: every decoy carries its own innocent label ("planned", "monthly window", "during staff shifts"); only the key lacks one. | See Fix 4. |
| i2-4-cb64fc0e.6 | PASS | PASS | n/v (condensation as failure path) | WEAK: C (badges, remote change) and D (website) are easy to drop; B needs the log read (one success, no failures). | |
| i2-4-cb64fc0e.7 | PASS | PASS | n/a | Course line, near decoy A. | |
| i2-4-cb64fc0e.8 | PASS | PASS | n/a | INHERENT: redundancy is the plain answer to "keep running". | |
| i2-4-182a478a.1 | PASS | FAIL | n/a | STRONG: the ask names DDoS, DNS and on-path, which a non-knower maps to "network" and so to the key. | See Fix 5. |
| i2-4-182a478a.2 | PASS | FAIL | n/a | STRONG: two decoys (building systems, power and cooling) have nothing to do with DNS answers, leaving a coin flip a non-knower wins on "DNS = network". | See Fix 6. |
| i2-4-182a478a.3 | PASS | FAIL | n/a | STRONG: the stem says LAN traffic and every decoy's why says "the worry here is traffic on the LAN"; the key is the only network record. | See Fix 7. |
| i2-4-182a478a.4 | PASS | PASS | n/a | Evidence read; no tell. | |
| i2-4-0690524d.3 | PASS | FAIL | n/a | STRONG form tell: the ask says "defenses" (plural) and only the key names two. | Ask: "Which defense does the course list for this?" Key t: "A scrubbing service in front of the site" (39), why: "Scrubbing services and upstream filtering by the provider absorb floods before they reach the store." Other options unchanged. |
| i2-4-0690524d.4 | PASS | PASS | n/a | INHERENT: comparing against expected events is the tested idea. | |
| i2-4-0690524d.5 | FAIL | PASS | n/a | CONTESTED (solver not confident): the stem does not exclude new forged sources reaching the service, so C fits too; C's why ("the same address still arriving") does not rule it out. | See Fix 8. |
| i2-4-0690524d.7 | PASS | PASS | n/a | INHERENT: decoys are real indicators of other attacks. | |
| i2-4-0690524d.8 | PASS | PASS | n/a | WEAK: key is the only one asking for action; B and C are hedged too. | |
| i2-4-0690524d.9 | PASS | PASS | n/a | Evidence read (link 0.9 of 10 Gbps rules out volumetric). | |
| i2-4-91be0d0b.2 | FAIL | PASS | PASS (S2, S5: 500x is near NTP's 557) | AMBIGUOUS (solver not confident): "a time server" (one) makes "DDoS" loose and B's why says "time servers" (many). | Stem: "An engineer at an internet provider finds an attacker sending 60-byte queries that make thousands of time servers each send about 30,000 bytes toward a hosting customer." Detail: "each send about 30,000 bytes". Options unchanged. |
| i2-4-91be0d0b.3 | PASS | PASS | PASS (S5, S6) | Memcached amplification verified. | |
| i2-4-91be0d0b.6 | PASS | FAIL | PASS (S2, S3) | Decision reused: same naming choice and near-identical options as 2bbd7772.4 (reflected vs reflected amplified vs botnet vs single source); key also wins as "most complete" (solver). | See Fix 9. |
| i2-4-91be0d0b.7 | PASS | PASS | PASS (S4, note) | WEAK: lockout decoy is off topic. Note: S4 says response rate limiting is meant for authoritative servers; the course lists it, so the key stands. | |
| i2-4-91be0d0b.8 | PASS | PASS | n/a | | |
| i2-4-2bbd7772.2 | PASS | PASS | n/a | WEAK (solver not confident): an NTP flood is usually also amplified, but the ask is what "this shows", and B's why rightly says nothing shows sizes. The key holds. | |
| i2-4-2bbd7772.3 | PASS | FAIL | PASS (S7) | STRONG: "customer" is in the stem and in the key alone; the unexplained "BCP 38" sits only in the key. | See Fix 10. |
| i2-4-2bbd7772.4 | PASS | PASS | n/a | INHERENT: a BEST with a runner by design; "amplified" is the plain word for "larger replies". Keeps the naming decision once 91be0d0b.6 moves off it. | |
| i2-4-2bbd7772.6 | PASS | PASS | PASS (S4) | DNS ANY reflection verified. Blackholing drops all traffic to the target address; "helps the studio" holds for its link. | |
| i2-4-2bbd7772.8 | PASS | PASS | n/a | | |
| i2-4-845c48e2.2 | PASS | PASS | n/a | INHERENT: a registrar login change is hijacking. | |
| i2-4-845c48e2.7 | FAIL | PASS | n/a | CONTESTED: a plain HTTP site also shows no certificate warning, so A fits the stem as written. | Stem: "After a domain hijack at an online florist, customers reach the attacker's copy of the site, and their browsers show the usual padlock with no certificate warning." Option A why: "The padlock shows, so the page came over HTTPS with a certificate the browser accepted." Rest unchanged. |
| i2-4-845c48e2.8 | PASS | FAIL | n/a | Options B and C say "the firm" while the stem names a magazine (one organization throughout). | B t: "A flood of DNS answers the magazine never asked for" (51). C t (key): "Certificates the magazine never requested" (41). Whys unchanged. |
| i2-4-fc7c77b6.4 | PASS | FAIL | n/a | STRONG: the ask is about finding devices and the key is the only option that finds anything; every decoy's why says "does not find". | See Fix 11. |
| i2-4-fc7c77b6.6 | PASS | PASS | PASS (S8) | 802.11w/PMF verified. | |
| i2-4-fc7c77b6.8 | PASS | FAIL | n/a | STRONG: key (55) is 17 characters longer than every decoy and the only complete technical option (solver). | Key t: "802.1X with server certificate checks" (37). Why unchanged. |
| i2-4-f9828ba1.2 | FAIL | PASS | n/a | CONTESTED (writer's own doubt): a hijacker could serve plain HTTP too; nothing in the stem shows the site is normal off this network. | Stem: "On a conference network, an attendee's browser shows her bank's site over http:// with no padlock, though she typed the name as always, and the page asks for her login. On her phone's mobile data the same site loads over https:// as usual." Option C why: "A hijacked domain would send every customer, on any network, to the attacker; on mobile data the real site loads normally." |
| i2-4-f9828ba1.3 | PASS | PASS | n/a | INHERENT: encryption makes intercepted traffic useless in plain meaning; client isolation is the near decoy. | |
| i2-4-f9828ba1.7 | FAIL | PASS | n/a | CONTESTED: D "A pop-up asking to update the browser" is also a sign users should stop at (a common fake-update lure on public Wi-Fi). | Replace option D with: t "A sign-in page asking to accept the hotel's terms" (48), ok false, item null, why "Hotel and café networks often show a terms page before access; it is expected, not the on-path sign." |
| i2-4-f9828ba1.8 | PASS | PASS | n/a | WEAK: E ruled out by "wired", B off topic; D is a fair web decoy. | |
| i2-4-347bdabe.4 | PASS | PASS | n/a | | |
| i2-4-347bdabe.5 | PASS | PASS | n/a | WEAK: key longest by 5. | |
| i2-4-347bdabe.6 | FAIL | PASS | PASS (S1) | CONTESTED: lines 1 and 2 show NTLM logons by an admin account from a workstation; "prefer Kerberos over NTLM" and "never use domain admin accounts on workstations" are also listed replay defenses, so lines 1 and 2 show fixable weaknesses too. | See Fix 12. |
| i2-4-347bdabe.7 | PASS | PASS | n/a | | |
| i2-4-347bdabe.8 | PASS | PASS | n/a | INHERENT: replay reuses something captured. | |
| i2-4-018cc75e.1 | PASS | PASS | n/a | INHERENT: "never approved" is the plain meaning of an allow list. Note: "WAF" at level 1 is not taught by this card (build accepts it); optional C t "A firewall in front of the web site". | |
| i2-4-018cc75e.2 | PASS | FAIL | n/a | STRONG: all three decoys (replay, on-path, DNS poisoning) have nothing to do with an attachment, and "Malicious code" plainly matches "runs a script that downloads a program". | Replace option D with: t "Macro virus" (11), ok false, item i2-4-c096651a, why "A macro virus copies itself into other documents and templates; this macro fetched a program and copied nothing." Explain, add: "A macro virus would copy itself into other files." |
| i2-4-018cc75e.3 | PASS | FAIL | n/a | STRONG: the ask is "know at once" and only the key alerts; B's why invents a stolen admin login the stem never names. | See Fix 13. |
| i2-4-018cc75e.6 | PASS | FAIL | n/a | STRONG: lines 1, 2 and 4 each print their own innocent reason (a release); only line 3 lacks one. | See Fix 14. |
| i2-4-018cc75e.9 | PASS | PASS | n/a | WEAK: "no ticket" marks A; decoys are real neighboring indicators. | |
| i2-4-b842e26b.3 | PASS | FAIL | n/a | STRONG form tell: plural ask, and only the key is a list (solver). | Ask: "Which defense does the course list for application attacks?" Options: A* "Prompt patching of the site" (item i2-4-b842e26b, why "Patching, with secure coding and a web application firewall, is a listed defense against application attacks: it fixes the flaws they use."); B "Upstream scrubbing of the site's traffic" (item i2-4-0690524d, why "It absorbs floods, not code flaws."); C "MFA on the site's admin logins" (null, why "It protects sign-in, not input handling."); D "Segmenting the site's network" (null, why "It limits spread; it does not fix the code."). Explain unchanged. |
| i2-4-b842e26b.6 | PASS | FAIL | n/a | STRONG: key (60) is longest by 7 and D "works only on Windows servers" is an absurd absolute. | See Fix 15. |
| i2-4-b842e26b.8 | PASS | PASS | n/a | | |
| i2-4-65592187.2 | PASS | PASS | n/a | | |
| i2-4-65592187.7 | PASS | PASS | n/a | Minor: D's why says "each time" but the stem shows one quote. Optional why: "One typed quote, not load, produced the error." | |
| i2-4-3a55667f.5 | PASS | FAIL | n/a | STRONG: the stem rules out the near decoy ("No service crashed and no input was oversized") and C, D are off topic (solver). | See Fix 16. |
| i2-4-3a55667f.7 | PASS | FAIL | n/a | STRONG: key is longest and shares "A buffer overflow" with B, the option whose parts recur; B ("weakness only") is ruled out by plain reading. | See Fix 17. |

## Fixes (exact text)

**Fix 1, i2-4-0e97f8b5.6** (scenario, level 2, pick 1, word "")
- Stem: "Two malware analysts at a tile maker label the same sample: one calls it a Trojan, the other a rootkit. It came inside a free label printing tool and hides its files from the system. Their incident form asks only how the sample reached the PCs."
- Ask: "Which label should the form carry, by the course's rule?"
- A* "Trojan, the label for how it arrived" (36), item i2-4-0e97f8b5, why "Blended malware is named by the feature the question stresses; the form asks how it arrived, and arriving inside a wanted tool is the Trojan part."
- B "Rootkit, the label for how it arrived" (37), item i2-4-1cc7ed5a, why "The rootkit part is the hiding; it says nothing about how the sample arrived."
- C "Rootkit, the label for the worst part" (36), item i2-4-1cc7ed5a, why "How serious a part is does not pick the label; the course says to answer with the feature the question stresses."
- D "Both, since one label cannot cover it" (38), item null, why "The form asks one thing, how it arrived, so the label for that feature fits."
- Detail: "Their incident form asks only how the sample reached the PCs." Runner null, edge null.
- Explain: "Real malware is often blended: a Trojan can install a rootkit. The course says to answer with the feature the question stresses; here the form asks how the sample arrived, which is the Trojan part."
- Keep the key at letter B in storage if the card's spread needs it (order does not matter to the app).

**Fix 2, i2-4-7f6b3bb0.1** (definition, level 1; ask unchanged "Which statement about physical attacks matches the course?")
- A* "Physical access can undo firewalls and passwords" (48), item i2-4-7f6b3bb0, why "The course stresses that physical access often defeats digital controls: a stolen unencrypted drive or a device in an open switch port undoes firewalls and passwords."
- B "A cloned badge can show up as a forced-door alarm" (49), item null, why "A cloned badge produces a valid, known badge read, which is why it hides the breach; a forced-door alarm points to forced entry."
- C "Drive encryption can stop thieves taking the hardware" (53), item null, why "Encryption keeps a stolen drive's data unreadable; it puts nothing in the way of someone carrying the hardware off."
- D "Account lockout can stop physical brute force at doors" (54), item null, why "Lockout counts failed logins; physical brute force forces doors and locks, which no login counter sees."
- Explain: "Physical access often defeats digital controls, which is why physical and cyber controls are designed together. A cloned badge logs as a valid read, encryption protects data rather than hardware, and login lockout has nothing to do with forced doors."

**Fix 3, i2-4-cb64fc0e.3** (stem and ask unchanged)
- A "Alerts from the building management system itself" (49), unchanged.
- B* "Independent temperature and power sensors" (41), unchanged.
- C "Thermal shutdown entries in the server logs" (43), item null, why "Servers log a thermal shutdown only after they overheat, so the warning comes too late to act on."
- D "A daily cooling report from the facilities team" (47), item null, why "A daily report finds the change hours late; the director wants to learn quickly."
- Explain unchanged.

**Fix 4, i2-4-cb64fc0e.5** (scenario, level 2)
- Stem: "A security analyst at a regional hospital reviews the building management log. Planned maintenance runs on Tuesdays from 22:00 to 02:00."
- Ask: "Which entry is a sign of an environmental attack?"
- A* "Sat 03:10 cooling set point raised from 20 to 24 C" (50), item i2-4-cb64fc0e, why "A cooling change outside the maintenance window is a listed indicator of an environmental attack."
- B "Tue 23:15 cooling set point raised from 20 to 22 C" (50), item null, why "A change inside the planned Tuesday window is expected work."
- C "Tue 01:30 controller firmware updated by the vendor" (51), item null, why "Inside the planned window, so expected work."
- D "Sat 03:00 room temperature reading 21 C" (37), item null, why "A normal reading is not a change; the 03:10 change comes after it."
- Detail: "Sat 03:10 cooling set point raised from 20 to 24 C".
- Explain: "Environmental attack indicators include HVAC or power settings changed outside maintenance windows and logins to building controllers from unusual places. Changes inside the planned window are expected work."

**Fix 5, i2-4-182a478a.1** (definition, level 1)
- Ask: "What does the course say network attacks go after?"
- A "Applications and the logic inside them" (38), item null, why unchanged.
- B* "Traffic and the services it reaches" (35), item i2-4-182a478a, why "The course defines network attacks as attacks against network traffic and services, such as DDoS, DNS attacks and on-path."
- C "Building power, cooling, locks and doors" (40), item i2-4-7f6b3bb0, why "Power, cooling and doors are what physical attacks go after."
- D "Stored passwords and their hashes" (33), item null, why unchanged.
- Explain unchanged.

**Fix 6, i2-4-182a478a.2** (stem and ask unchanged)
- A "An application attack on the mail server" (40), item null, why "The mail server and its code are untouched; the name answers that point to it are wrong."
- B "Malware a user installed" (24), unchanged.
- C* "A network attack" (16), unchanged.
- D "A password attack on staff accounts" (35), item null, why "No logins were guessed or reused; name answers changed."

**Fix 7, i2-4-182a478a.3** (stem and ask unchanged)
- A "Bandwidth graphs for the internet link" (38), item null, why "A spike in volume points to a flood; quietly reading connections adds almost no traffic."
- B* "ARP tables and DNS answers" (26), unchanged.
- C "Firewall logs of blocked scans from outside" (43), item null, why "Blocked scans from outside show probing at the edge, not someone inside the LAN sitting in the path."
- D "Help desk password reset tickets" (32), unchanged.

**Fix 8, i2-4-0690524d.5**
- Stem: "A firewall admin at a credit union sees one address flooding online banking with connection requests. She blocks it at the firewall, and the counters show its packets dropped and no new source addresses appearing, but customers still cannot reach online banking."
- Option C why: "No new source addresses appear, so the flood has not moved to forged addresses."
- Rest unchanged.

**Fix 9, i2-4-91be0d0b.6** (artifact, level 2; new decision: which service is abused, read from the source port)
- Stem: "A network analyst at a payment processor captures traffic during an outage."
- Artifact (log) lines: "src 198.51.100.4:123 -> 203.0.113.50, UDP reply (multi-packet)" | "src 198.51.100.77:123 -> 203.0.113.50, UDP reply (multi-packet)" | "203.0.113.50 sent no queries to these hosts in the window" | "2,400 distinct sources, all from port 123, 28 Gbps total"; mark [0,1,2,3].
- Ask: "Which service are the attackers abusing as the amplifier?"
- A* "Time servers (NTP)" (18), item i2-4-91be0d0b, why "Reflected replies come from the abused service's own port, and 123 is NTP's; unrequested multi-packet replies from 2,400 time servers are reflected and amplified."
- B "Name servers (DNS)" (18), item i2-4-845c48e2, why "DNS replies come from source port 53; these come from 123."
- C "Cache servers (memcached)" (25), item null, why "Memcached answers from its own port, not 123, which is the time service's port."
- D "Web servers on port 443" (22), item null, why "Web traffic runs over TCP on 443 and is far less useful for reflection; these are UDP replies from port 123."
- Detail: "all from port 123". Explain: "Reflected floods arrive from the abused service's own port: 123 for NTP, 53 for DNS. Unrequested multi-packet UDP replies from 2,400 time servers are a reflected, amplified flood." Source: chapter "Reflected and amplified DDoS (reflection amplification)".

**Fix 10, i2-4-2bbd7772.3** (stem and ask unchanged)
- A "Signing the operator's DNS records" (34), why unchanged.
- B* "Ingress filtering at the operator's edge" (39), why "Ingress filtering (BCP 38) on the links where customer traffic enters drops packets whose source addresses do not belong to that customer, which reduces reflection."
- C "Protected management frames on its Wi-Fi" (40), why unchanged.
- D "A scrubbing service in front of each victim" (43), why unchanged.
- Explain unchanged.

**Fix 11, i2-4-fc7c77b6.4** (ask unchanged)
- A* "Wireless intrusion detection and site surveys" (45), unchanged.
- B "Antivirus scans of every staff laptop and PC" (43), item null, why "Antivirus looks for malware on computers; a rogue access point is a separate device on the network."
- C "Reviews of the firewall's blocked inbound traffic" (49), item null, why "The firewall sees traffic at the internet edge; a rogue access point opens a door inside, behind it."
- D "Protected management frames on the Wi-Fi" (39), item i2-4-fc7c77b6, why "They make clients reject forged disconnects; they do not find devices."

**Fix 12, i2-4-347bdabe.6** (artifact, level 2)
- Stem: "An identity analyst at a credit bureau reviews findings for workstation WS-0412, where an attacker dumped password hashes from memory."
- Artifact (log) lines: "4624 logon type 3 from WS-0412 to FS-01, user k.lin" | "4624 logon type 3 from WS-0412 to SQL-07, user k.lin" | "WS-0412 local Administrator password: same as 640 other workstations" | "FS-01 last patched 41 days ago"; mark [0,1,2,3].
- Ask unchanged. A "Line 1" why "A network logon by an ordinary user to a file server shows use, not a gap a replay defense closes." B "Line 2" why "One more network logon by the same user; it shows no weakness." C* "Line 3" why "Unique local admin passwords keep one dumped hash from opening the 640 other workstations." D "Line 4" why "Patching closes software flaws; it does not stop a valid logon with a dumped hash."
- Detail: line 3. Explain: "Replay defenses include unique local admin passwords, no domain admin accounts on workstations and Kerberos over NTLM. A local admin password shared by 640 PCs lets one dumped hash open all of them."

**Fix 13, i2-4-018cc75e.3** (stem and ask unchanged)
- A "Weekly malware scans of the web server" (37), item null, why "A weekly scan can find a change days late, and a new skimming script may match no signature."
- B "Alerts when the payment page's traffic spikes" (45), item null, why "A traffic spike points to a flood or a busy day; a skimmer adds almost no traffic."
- C* "Alerts when a checkout script changes" (36), item i2-4-018cc75e, why "Watching the page's scripts, including third-party ones, for unapproved changes catches a skimmer as soon as it is added."
- D "Alerts when the site's certificate nears expiry" (47), item null, why "Expiry alerts warn about broken HTTPS; a skimmer runs inside a page with a valid certificate."
- Explain unchanged.

**Fix 14, i2-4-018cc75e.6** (artifact, level 2, word FIRST)
- Stem: "During a quarterly review, a web admin at a flower delivery firm lists the scripts the checkout page loads. Release 4.3 went out 3 days ago; its notes list a change to cart.js only."
- Artifact (output) lines: "/js/cart.js, last changed 3 days ago" | "/js/payment.js, last changed 20 days ago" | "https://stat-cdn.example.test/m.js, first loaded 3 days ago" | "https://pay.provider.example.test/sdk.js, first loaded 300 days ago"; mark [0,1,2,3].
- Ask unchanged. A "Line 1" why "Changed in the release 3 days ago, and the notes list it." B "Line 2" why "Unchanged for 20 days, since before that release." C* "Line 3" why "A script from an unknown outside host, added 3 days ago and not in the release notes, is the course's indicator." D "Line 4" why "The payment provider's script, loaded for 300 days."
- Detail: "https://stat-cdn.example.test/m.js, first loaded 3 days ago". Explain unchanged.

**Fix 15, i2-4-b842e26b.6** (stem and ask unchanged)
- A "It runs code; injection only reads files" (39), item null, why "This swaps them."
- B* "It reads files; injection gets code run" (39), item i2-4-b842e26b, why "Traversal reaches files through paths and does not run code by itself; injection gets attacker code run."
- C "It needs a stolen session; injection does not" (45), item null, why "Neither needs a stolen session."
- D "It needs admin rights; injection does not" (40), item null, why "Traversal works through the app's own file access; no admin login is needed for either."
- Explain unchanged.

**Fix 16, i2-4-3a55667f.5**
- Stem: "An EDR at a law firm alerts that a signed process started a remote thread in a browser process, which then loaded an unsigned library from a temp folder." (last sentence removed)
- A "Buffer overflow" (15), item i2-4-3a55667f, why "An overflow overruns a buffer with oversized input and usually crashes the service; here one process was made to load a library."
- B* "DLL injection" (13), unchanged.
- C "Fileless malware" (16), item i2-4-c38bb400, why "Fileless code avoids files on disk; here a library file was loaded from a temp folder."
- D "Rootkit" (7), item i2-4-1cc7ed5a, why "A rootkit hides files and processes from the system; the EDR saw this activity plainly."
- Explain: "EDR alerts for remote thread creation and unexpected unsigned DLLs in a process are DLL injection indicators; a buffer overflow shows oversized input and crashes, and fileless malware leaves little on disk."

**Fix 17, i2-4-3a55667f.7** (stem and ask unchanged)
- A* "An overflow attack under way" (28), item i2-4-3a55667f, why unchanged.
- B "A flaw that has not been used" (30), item i2-3-703cc06a, why "The packets show it being used, not just present."
- C "Memory injection into the historian" (35), item i2-4-65592187, why unchanged.
- D "Amplified DDoS against the plant" (32), item i2-4-91be0d0b, why "The packets carry one oversized field to the historian; nothing shows a flood of large replies."
- B stays WEAK (plain reading drops it); this is the 2.3 versus 2.4 decision itself.

## Still weak after the fixes
- Fix 4 (cb64fc0e.5): comparing a time against a stated window is plain reasoning; INHERENT to "changed outside maintenance windows".
- Fix 3 (cb64fc0e.3): A is still ruled out by the stem by design (the tested idea is independence).
- Fix 9 (91be0d0b.6): port 123 to NTP is course recall; the bank already tests naming the flood in 91be0d0b.2 and 2bbd7772.4.
- All fixes need a build run (`--preview --allow-short --package dev/careers/out/next/...`) for C10, C11, C14, C16 and C22, and a blind solve. C16 for Fix 16 option C (i2-4-c38bb400) and Fix 7/6 nulls were chosen to keep level 1 questions off later cards.
