# Bank 2.4 review A2 (13 cards, 130 questions)

Reviewer A2, 2026-12-06. Brief: [bank-review-brief](../../dev/careers/briefs/bank-review-brief.md) applied to 2.4, pass 4
as in [bank-1-3-pass4](bank-1-3-pass4.md). Related: [review A1](bank-2-4-review-a1.md),
[2.4 sweep sources](2026-11-29-sweep-2-4-sources.md), [writer brief](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Cards: i2-4-cb64fc0e, 182a478a, 0690524d, 91be0d0b, 2bbd7772, 845c48e2, fc7c77b6, f9828ba1, 347bdabe, 018cc75e,
b842e26b, 65592187, 3a55667f. Bank and stamps were not edited. Hash of my 130 questions at the start and the end of
this run: `cde63c52a5aada0de5485edc739aeb6f3ead849d` (unchanged).

## Method
- p1 (shape, course match): examChecks.js `checkQuestion` over all 130 (no C16 or shape failure; C20 hits came from my
  test context, not the bank), then every key and every `why` read against the corrected course text
  (`out/next/security-plus-sy0-701.json`, `out/next/knowledge/d2b.md` 2.4 sections).
- p3 (a reader who knows no security): every stem, ask, artifact mark and option `item`; decoys the stem rules out,
  keys that restate the stem, artifacts that print the verdict, off-family or absurd decoys; scene and decision reuse
  searched in bank/1-1.json to 2-4.json (both writers) with a regex sweep over stems, asks and artifact lines.
- p4 (primary sources): NOT RUN. Both web tools refused every call this session (usage limit), so no primary source
  was read. Every p4 cell is `n/v` unless the point is contested by reasoning from the course text itself. No
  question can be stamped as passing p4 from this review; the artifact facts below need a source read before ship.

## Totals
- p1: 130 pass.
- p3: 71 pass, 59 fail (50 with a rewrite, 9 recommended drops).
- p4: not verified for all 130; 2 fail on a contested or over-absolute claim (91be0d0b.3, fc7c77b6.8).
- PASS p1 and p3, p4 pending a source read: 70 ids (list at the end; fc7c77b6.8 passes p3 but fails p4).
- Drops (short.json reasons in the table): cb64fc0e.9, 182a478a.1, .3, .6, .9, 2bbd7772.7, fc7c77b6.1, b842e26b.5,
  b842e26b.9. Card counts after drops: cb64fc0e 9, 182a478a 6, 2bbd7772 9, fc7c77b6 9, b842e26b 8.

## Flag verdicts
- 347bdabe.8 (blind solver "two could fit"): CONFIRMED. D "Pairs leaked from another site's breach" is reused
  credentials, and 347bdabe.7 itself calls replay the runner for that case. Fix in the table.
- 2bbd7772.4 and 91be0d0b.6 compound-label tell: CONFIRMED. Each has one compound label among single ones; both also
  ask the same decision. Fixes give parallel compound labels (2bbd7772.4) and change 91be0d0b.6.
- 0690524d.4 "legitimate spike": CONFIRMED (stem rules out every attack, key is the lone non-attack).
- 182a478a.3: CONFIRMED fail (decision repeats .2; key maps to "network attacks"). Drop.
- f9828ba1.7 certificate error among harmless options: CONFIRMED. Fix gives warning-like decoys.
- 347bdabe.6 and 018cc75e.6 artifacts: CONFIRMED (line 4 "no 4625 failures" answers "rules out guessing"; line 3
  "no change ticket" against "unchanged" and "approved"). Both rewritten.
- fc7c77b6.8 (802.1X stops a twin): over-absolute. True only when clients are set to validate the server
  certificate, which the course says. Fix the key text.
- 91be0d0b.9 (SNMP ruled out only by port 53): acceptable; reading the source port is the course's indicator. PASS.
- 91be0d0b.1 (CLDAP): acceptable; the decoys are not amplifiers. PASS.
- C13 f9828ba1.0 vs 0690524d.0: not a C13 case (different cards, different terms). PASS.
- Artifacts from memory (Windows 4624/4625 and logon type 3; NTP monlist 468 B; DNS ANY about 3,900 B; LDAP filter
  `*)(uid=*))(|(uid=*`): NOT verified this session. The fixes for 91be0d0b.6 and 2bbd7772.6 remove the exact byte
  sizes; 347bdabe.2/.6 (event IDs) and 65592187.3 (LDAP filter) still need one source read each before ship.

## Table
`id | p1 | p3 | p4 | problem | exact fix text`

| id | p1 | p3 | p4 | problem | exact fix text |
|---|---|---|---|---|---|
| i2-4-cb64fc0e.0 | PASS | PASS | n/v | | |
| i2-4-cb64fc0e.1 | PASS | PASS | n/v | | |
| i2-4-cb64fc0e.2 | PASS | FAIL | n/v | Scene reuses 2-4 7f6b3bb0.3 (attacker switches off cooling), 1-1 17eb1a96.6 and sibling .6. | Stem: "At a records archive, someone signs in to the building management portal on a Sunday and switches on the sprinklers over the empty tape vault. The tapes are soaked and the backup servers beside them short out." Keep ask and options. |
| i2-4-cb64fc0e.3 | PASS | FAIL | n/v | "early warning" maps to "monitoring"; decoys off-family. | Stem: "An IT director at a cold-storage warehouse asks how to learn quickly if the server room's cooling is changed by someone who has taken over the building management system." Ask: "Which warning source should the director rely on?" A "Alerts from the building management system itself" (null; why: an attacker who controls it can silence or fake its alerts). B* "Independent temperature and power sensors" (cb64fc0e). C "Badge reader logs at the server room door" (e8724fb2; why: a remote change leaves no door entry). D "Traffic graphs on the internet link" (0690524d; why: a cooling change makes no traffic flood). |
| i2-4-cb64fc0e.4 | PASS | PASS | n/v | | |
| i2-4-cb64fc0e.5 | PASS | FAIL | n/v | Key restates the stem; decision reuses 2-2 7ed0784b.4 (segment HVAC controllers). | Stem: "A security analyst at a regional hospital lists events in the building management log that should raise an alarm." Ask: "Which event points to an environmental attack?" A* "Set points changed at 03:00 with no change ticket" (cb64fc0e; why: the course lists HVAC or power settings changed outside maintenance windows). B "A room temperature alarm during a planned cooling upgrade" (cb64fc0e; why: approved maintenance explains it). C "Controller firmware updated in the monthly window" (null; why: planned, approved work). D "Badge entries at the plant room during staff shifts" (e8724fb2; why: normal staff use). |
| i2-4-cb64fc0e.6 | PASS | FAIL | n/v | Same cooling scene as 7f6b3bb0.3; same decision as .4. | Artifact (log, mark all): "03:58 BMS login user=admin src=203.0.113.71 (first seen)", "04:00 CRAC-2 humidity setpoint 45% to 90% by admin", "04:00 CRAC-3 humidity setpoint 45% to 90% by admin", "06:30 ROOM-B condensation alarm", "06:41 9 servers power fault". Ask: "Which defense from the course would have blocked the 03:58 step?" A* "MFA for remote logins to the building system" (cb64fc0e). B "Lockout after five failed logins" (i2-4-f3225132; why: the log shows one successful login and no failures). C "Encrypted smart badges at the server room" (e8724fb2; why: the change was made remotely). D "Rate limiting on the company website" (0690524d; why: the website is not the path used). |
| i2-4-cb64fc0e.7 | PASS | FAIL | n/v | Key is the lone non-attack option. | Options: A "An environmental attack on availability" (cb64fc0e). B "A denial-of-service attack" (0690524d). C* "An environmental threat, not an attack". D "An accident outside security's scope" (null; why: availability is a security goal; a flood that stops servers is a threat to plan for even with no attacker). |
| i2-4-cb64fc0e.8 | PASS | FAIL | n/v | Key A shares "power and cooling" with the stem; anti-CSRF off-family; key C reuses the 2-2 segmentation decision. | Make pick1. Stem: "A facilities manager at a savings bank wants the data center to keep running even if an attacker cuts the grid feed or switches off one cooling unit." Ask: "Which defense from the course fits this goal?" A* "Spare generators and standby cooling units" (cb64fc0e). B "Independent temperature and power sensors" (cb64fc0e; why: they warn but do not keep systems running). C "MFA for remote building logins" (cb64fc0e; why: it can stop a remote change but not a feed cut outside). D "Encrypted smart badges" (e8724fb2; why: they control doors, not power). |
| i2-4-cb64fc0e.9 | PASS | FAIL | n/v | Decoys absurd ("too much security"); default passwords on building controllers are 2-2 d05d1d80.6/.7. | Drop. short.json: "cb64fc0e: 9. Definition, availability, three scenes, detection, indicator, MFA, threat versus attack and redundancy cover the card; default passwords and segmentation of building controllers are asked in 2.2." |
| i2-4-182a478a.0 | PASS | PASS | n/v | | |
| i2-4-182a478a.1 | PASS | FAIL | n/v | Decoys are normal states; same decision as .7 and f9828ba1.5. | Drop. short.json: "182a478a: 6. An overview card; its distinct decisions (the list, sorting a sign into its group, a traffic line, the replay filing, ARP signs, the defense pairing) are asked; the others repeat the specific cards." |
| i2-4-182a478a.2 | PASS | FAIL | n/v | Payroll DNS redirect scene repeats 845c48e2.4; stem rules out every decoy. | Stem: "A security operations lead at a water utility sees that one office's DNS answers for the company's mail server name point to a hosting address abroad, while the authoritative records are unchanged." Ask: "Which group of attacks does this sign belong to?" A "A physical attack on building systems" (7f6b3bb0; why: nothing at doors or controllers changed). B "Malware a user installed" (0e97f8b5; why: a whole office gets the wrong answers, which points at the resolver path, not one PC). C* "A network attack" (182a478a). D "An environmental attack" (cb64fc0e; why: nothing about power or cooling). |
| i2-4-182a478a.3 | PASS | FAIL | n/v | Same decision as .2; "network attacks" maps to "traffic anomalies". | Drop (reason under .1). |
| i2-4-182a478a.4 | PASS | FAIL | n/v | Line 2 "no queries sent" prints the reflection verdict; same decision as 2bbd7772.2/.6 and 91be0d0b.6. | Keep the artifact. Ask: "Which line shows a direct DDoS rather than reflection?" A* "Line 1" (0690524d; why: many sources sending requests straight to one server is a direct flood). B "Line 2" (91be0d0b; why: replies from resolvers to queries the network never sent are reflection). C "Line 3" (null; why: small check-ins at fixed intervals are beaconing). D "Line 4" (null; why: a large night transfer out is exfiltration). |
| i2-4-182a478a.5 | PASS | PASS | n/v | | |
| i2-4-182a478a.6 | PASS | FAIL | n/v | Repeats .0 (list membership). | Drop (reason under .1). |
| i2-4-182a478a.7 | PASS | PASS | n/v | Close to f9828ba1.5 (shared MAC); kept because the evidence differs (switch log of unsolicited replies vs an arp -a table). | |
| i2-4-182a478a.8 | PASS | PASS | n/v | | |
| i2-4-182a478a.9 | PASS | FAIL | n/v | Umbrella definition repeats 018cc75e.0. | Drop (reason under .1). |
| i2-4-0690524d.0 | PASS | PASS | n/v | | |
| i2-4-0690524d.1 | PASS | PASS | n/v | | |
| i2-4-0690524d.2 | PASS | PASS | n/v | | |
| i2-4-0690524d.3 | PASS | FAIL | n/v | Absurd decoys (backups, badge). | B "A larger firewall connection table" (null; why: it helps against state exhaustion, not when thousands of sources fill the link). C "Moving the site to a new IP address" (null; why: it helps only until the attackers aim at the new one; upstream filtering absorbs the flood wherever it lands). Keep A and D. |
| i2-4-0690524d.4 | PASS | FAIL | n/v | Stem rules out the attacks; key is the lone non-attack. | Stem: "A retailer's site slows on the morning of a product launch announced weeks ago. Requests come from 200,000 addresses, each loading the product page once or twice, the same per-visitor rate as on a normal sale day." A "A DDoS from a botnet" (0690524d; why: bots in a flood would not each behave like one shopper at sale-day rates, and the timing matches the launch). B* "A legitimate traffic spike". C "A reflected DDoS" (2bbd7772; why: these are requests to the site, not replies it never asked for). D "A failing web server unrelated to traffic" (null; why: the slowdown starts with the launch crowd and each visitor behaves normally). |
| i2-4-0690524d.5 | PASS | FAIL | n/v | Key restates "link stays completely full". | Stem ends: "She blocks it at the firewall, and the firewall counters show its packets dropped, but customers still cannot reach online banking." Key: "The flood fills the internet link before the firewall drops it". A "The firewall rule has not taken effect yet" (why: the counters show drops). C "The attacker switched to forged addresses" (why: the counters show the same address still arriving and being dropped). Keep D. |
| i2-4-0690524d.6 | PASS | PASS | n/v | | |
| i2-4-0690524d.7 | PASS | FAIL | n/v | Off-family decoys. | B "Many failed logins spread over many accounts" (eb10f97f; why: a password spraying sign). D "One MAC address answering for several IPs" (f9828ba1; why: an ARP poisoning sign). Keep the rest. |
| i2-4-0690524d.8 | PASS | FAIL | n/v | Absurd decoys. | Stem ends: "At the same time an EDR alert shows a new admin account created on a build server." Ask: "What does the course say about the second alert?" A* "It may be the intrusion the flood is covering". B "It is noise caused by the flood" (null; why: a flood does not create accounts). C "It can wait until the flood ends" (null; why: floods can be cover for an intrusion, so it is checked now). D "It is part of the scrubbing service's setup" (0690524d; why: scrubbing sits upstream and creates nothing on internal servers). |
| i2-4-0690524d.9 | PASS | FAIL | n/v | Reuses the many-sources decision of .1/.2/.3; "single addresses" maps to the sources line. | Artifact (output, mark all): "09:00 sessions 42,000 of 500,000", "09:04 sessions 500,000 of 500,000", "09:04 half-open TCP 461,000 from 31,000 sources", "09:04 inbound 0.9 Gbps (link 10 Gbps)". Ask: "Which DoS family do these readings show?" A "Volumetric" (null; why: the link is under a tenth full). B* "Protocol or state exhaustion". C "Application exhaustion" (null; why: half-open connections fill the table before any request reaches the app). D "Amplified reflection" (91be0d0b; why: nothing shows large replies to forged queries). |
| i2-4-91be0d0b.0 | PASS | PASS | n/v | | |
| i2-4-91be0d0b.1 | PASS | PASS | n/v | CLDAP doubt: decoys are not amplifiers, fine. | |
| i2-4-91be0d0b.2 | PASS | FAIL | n/v | Ask "size difference" hands over the key. | Ask: "Which of the following fits?" |
| i2-4-91be0d0b.3 | PASS | FAIL | FAIL | Contested: exposed memcached really can leak cached data, so a decoy denying data exposure is not cleanly wrong. | A "It lets anyone change the server's DNS records" (null; why: memcached is a cache, not a DNS server). D "It gives visitors the server's admin login" (null; why: the listed risk is that its replies can be aimed at others as an amplifier). |
| i2-4-91be0d0b.4 | PASS | PASS | n/v | | |
| i2-4-91be0d0b.5 | PASS | PASS | n/v | | |
| i2-4-91be0d0b.6 | PASS | FAIL | n/v | Lone compound label; line 3 "sent 0 NTP requests" prints the verdict; same decision as 2bbd7772.4; 468 B monlist size not verified. | Line text: "NTP monlist reply (multi-packet)" in place of the byte size. Add option "Reflected DDoS with no amplification" (2bbd7772; why: monlist replies are many times larger than the query) in place of the weakest decoy. Line 3: "victim's own NTP servers: no outbound queries in the window". |
| i2-4-91be0d0b.7 | PASS | FAIL | n/v | Off-family decoys. | Decoys: "Block ICMP at the college's border" (null; why: the abuse is UDP queries to its servers, not ping). "Add a scrubbing service in front of the college" (0690524d; why: it protects the college from floods aimed at it, not its servers answering forged queries). "Lock accounts after failed logins" (f3225132; why: no logins are involved). |
| i2-4-91be0d0b.8 | PASS | FAIL | n/v | Absurd decoy D ("change their MAC addresses each minute"). | D "Their replies come from forged addresses" (null; why: the reflectors' own addresses are real; the attacker's queries carry the forged victim address). |
| i2-4-91be0d0b.9 | PASS | PASS | n/v | Port 53 is the course's own indicator. | |
| i2-4-2bbd7772.0 | PASS | PASS | n/v | | |
| i2-4-2bbd7772.1 | PASS | PASS | n/v | | |
| i2-4-2bbd7772.2 | PASS | FAIL | n/v | Stem rules out every decoy. | A "The time servers have been taken over as bots" (null; why: they are ordinary servers answering queries that carry the firm's forged address). B "Each reply is far larger than the request that caused it" (91be0d0b; why: that would be amplification; nothing shows sizes). Keep C "A DNS record for the firm was changed". |
| i2-4-2bbd7772.3 | PASS | FAIL | n/v | "forged sources" in the stem maps to "spoofed sources" in the key. | Key text: "Ingress filtering (BCP 38) at customer links". |
| i2-4-2bbd7772.4 | PASS | FAIL | n/v | Flagged superset key; same decision as 91be0d0b.6. | A "Reflected DDoS" (2bbd7772; runner). B* "Reflected, amplified DDoS". C "Amplified DDoS sent by a botnet" (0690524d; why: no bots send the flood; third-party servers do). D "Single-source DoS" (null). |
| i2-4-2bbd7772.5 | PASS | PASS | n/v | | |
| i2-4-2bbd7772.6 | PASS | FAIL | n/v | Same decision as .2; line 3 prints the verdict; DNS ANY 3,900 B not verified. | Remove the byte size from the line ("DNS ANY answers, large"). Ask: "Which response helps the studio FIRST while the flood is running?" A* "Ask the provider to filter or blackhole upstream". B "Block the 11,000 source addresses at the studio firewall" (null; why: they are legitimate resolvers, and the line fills before the firewall). C "Turn on DNSSEC for the studio's domain" (845c48e2; why: it signs records; it does not stop a flood). D "Close the studio's own open resolvers" (91be0d0b; why: that stops the studio being a reflector for others). |
| i2-4-2bbd7772.7 | PASS | FAIL | n/v | Same decision as .1 (reflection hides the attacker). | Drop. short.json: "2bbd7772: 9. What reflection hides is asked in .1; tracing back to the reflectors is the same point." |
| i2-4-2bbd7772.8 | PASS | FAIL | n/v | Decoy B "traffic is encrypted" is absurd. | B "The flood comes from a botnet of infected PCs" (0690524d; why: neither term needs bots; reflectors are ordinary servers). |
| i2-4-2bbd7772.9 | PASS | PASS | n/v | | |
| i2-4-845c48e2.0 | PASS | PASS | n/v | | |
| i2-4-845c48e2.1 | PASS | PASS | n/v | | |
| i2-4-845c48e2.2 | PASS | FAIL | n/v | Decoy D (wireless deauthentication) is absurd. | D "DNS tunneling" (845c48e2; why: tunneling carries data out inside queries; it does not send customers to another site). |
| i2-4-845c48e2.3 | PASS | PASS | n/v | | |
| i2-4-845c48e2.4 | PASS | PASS | n/v | Scene overlap with 182a478a.2 is fixed there. | |
| i2-4-845c48e2.5 | PASS | PASS | n/v | | |
| i2-4-845c48e2.6 | PASS | PASS | n/v | | |
| i2-4-845c48e2.7 | PASS | FAIL | n/v | Decoy C is ruled out only by "nothing in the stem". | C "The browser trusts any site the name points to" (null; why: browsers check that the certificate matches the name; the attacker got a valid one). |
| i2-4-845c48e2.8 | PASS | FAIL | n/v | Off-family decoys (badge, spraying, renamed files). | B "A flood of DNS answers the firm never asked for" (91be0d0b; why: that is a flood aimed at the firm, not a change to its domains). D "Lookups of long random subdomains from one PC" (845c48e2; why: tunneling out of a host, not an attack on the magazine's domains). E "Name server traffic far above baseline" (0690524d; why: a flood sign). |
| i2-4-845c48e2.9 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.0 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.1 | PASS | FAIL | n/v | 802.11w decision repeats .4 and the fixed .6. | Drop. short.json: "fc7c77b6: 9. Protected management frames are asked as the defense in .6; a second question naming the attack 802.11w stops repeats it." |
| i2-4-fc7c77b6.2 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.3 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.4 | PASS | FAIL | n/v | Same PMF decision as .1 and .6. | Stem: "A network engineer at a hotel wants to find access points that staff plug into wall jacks without approval." Ask: "Which defense does the course name?" A* "Wireless intrusion detection and site surveys" (fc7c77b6). B "Protected management frames" (fc7c77b6; why: they make clients reject forged disconnects; they do not find devices). C "A longer Wi-Fi password" (null; why: a rogue device runs its own network). D "Hiding the network name" (null; why: it hides nothing about other devices). |
| i2-4-fc7c77b6.5 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.6 | PASS | FAIL | n/v | "all from one transmitter" and "second Expo-Hall network appears" print the verdicts; same decision as .2. | Make pick1, keep the artifact. Ask: "Which defense from the course would have kept the clients connected at 10:02?" A* "Protected management frames (802.11w)" (fc7c77b6). B "A longer shared password" (null; why: on older settings the disconnect frames need no password). C "Moving to another channel" (null; why: the attacker can follow to any channel). D "Wireless intrusion detection" (fc7c77b6; why: it detects and alerts, but clients still obey the frames). |
| i2-4-fc7c77b6.7 | PASS | PASS | n/v | | |
| i2-4-fc7c77b6.8 | PASS | PASS | FAIL | Over-absolute: 802.1X stops a twin only when clients check the server certificate. | Key text: "802.1X with clients set to check the server certificate". Key why: "802.1X (WPA2 or WPA3 Enterprise), with clients set to check the server certificate, lets them reject a twin that lacks it." |
| i2-4-fc7c77b6.9 | PASS | PASS | n/v | | |
| i2-4-f9828ba1.0 | PASS | PASS | n/v | C13 flag vs 0690524d.0: different cards and terms. | |
| i2-4-f9828ba1.1 | PASS | PASS | n/v | | |
| i2-4-f9828ba1.2 | PASS | FAIL | n/v | Same decision as .5 and 182a478a.7 (gateway shares a MAC, on-path). | Stem: "On a conference network, an attendee's browser shows her bank's site over http:// with no padlock, though she typed the name as always, and the page asks for her login." Ask: "Which attack fits?" A* "On-path attack" (f9828ba1; why: stripping HTTPS to plain HTTP is an on-path trick). B "Credential replay" (347bdabe; why: nothing has been reused yet; her live traffic is being changed). C "Domain hijacking" (845c48e2; why: a hijacker can get a valid certificate and keep HTTPS). D "Jamming" (fc7c77b6; why: jamming blocks the network; pages still load). |
| i2-4-f9828ba1.3 | PASS | FAIL | n/v | Decoy C (rate limiting) absurd. | C "Client isolation on the café Wi-Fi" (null; why: it stops guests attacking each other on that Wi-Fi, not anyone further along the path). |
| i2-4-f9828ba1.4 | PASS | PASS | n/v | | |
| i2-4-f9828ba1.5 | PASS | PASS | n/v | | |
| i2-4-f9828ba1.6 | PASS | PASS | n/v | | |
| i2-4-f9828ba1.7 | PASS | FAIL | n/v | Key is the only warning among harmless options. | B "The network has no password" (null; why: worth noting, but the course's stop sign is the certificate warning). C keep "A page that loads slowly on busy Wi-Fi". D "A pop-up asking her to update the browser" (null; why: a malware lure to avoid, not the on-path sign). |
| i2-4-f9828ba1.8 | PASS | FAIL | n/v | Decoy E (backups) off-family. | E "Hiding the hospital's Wi-Fi name" (null; why: the name can still be found, and it does nothing on the wired network). |
| i2-4-f9828ba1.9 | PASS | PASS | n/v | | |
| i2-4-347bdabe.0 | PASS | PASS | n/v | | |
| i2-4-347bdabe.1 | PASS | PASS | n/v | | |
| i2-4-347bdabe.2 | PASS | PASS | n/v | Event and logon type wording needs a source read. | |
| i2-4-347bdabe.3 | PASS | PASS | n/v | | |
| i2-4-347bdabe.4 | PASS | FAIL | n/v | Key "Pass the hash" alone shares "hash" with the stem; decision close to .1. | Stem: "An attacker at a chemical plant dumps an engineer's NTLM credential from memory and logs on to three other servers with it within minutes, never learning the password itself." Options: A* "Pass the hash" (347bdabe). B "Pass the ticket" (347bdabe; why: tickets are Kerberos; this is NTLM). C "Rainbow table attack" (dde8a1a9; why: it looks up the plaintext; the password was never learned). D "Offline brute force" (e1e9db1e; why: it recovers the plaintext; none was recovered). |
| i2-4-347bdabe.5 | PASS | FAIL | n/v | Decoys B and C absurd. | B "Her account was exempt from MFA abroad" (null; why: she passed MFA; the token, not a sign-in, was used). C "The attacker replayed her MFA push approval" (null; why: no MFA prompt was used; the refresh token carried the session). |
| i2-4-347bdabe.6 | PASS | FAIL | n/v | Line 4 "no 4625 failures" answers "rules out guessing"; same decision as .2. | Artifact (log, mark all): "4624 logon type 3 NTLM svc-admin from WS-0412 to FS-01", "4624 logon type 3 NTLM svc-admin from WS-0412 to SQL-07", "WS-0412 local Administrator password: same as 640 other workstations", "FS-01 last patched 41 days ago". Ask: "Which line shows a weakness the course's replay defenses fix?" A "Line 1" (null; why: it shows the replay, not the gap). B "Line 2" (null; why: it shows the spread). C* "Line 3" (347bdabe; why: unique local admin passwords keep one dumped hash from opening every PC). D "Line 4" (null; why: patching does not stop a valid logon with a hash). |
| i2-4-347bdabe.7 | PASS | FAIL | n/v | Same breach-pairs decision as dde8a1a9.2. | Stem: "An attacker who captured a help desk tool's cleartext login on the office network uses it a day later to sign in as the help desk admin." Ask: "Which attack is this MOST precisely?" A* "Credential replay" (347bdabe). B "Credential stuffing" (dde8a1a9; runner; why: both reuse credentials, but stuffing uses pairs leaked from another site). C "Password spraying" (eb10f97f). D "Brute force" (e1e9db1e). Edge: "Both reuse credentials, but a login captured from this network's own traffic makes it credential replay; stuffing uses pairs leaked from another site." |
| i2-4-347bdabe.8 | PASS | FAIL | n/v | Blind solver flag confirmed: D is also reused credentials; B off-family. | B "Default passwords printed in a vendor manual" (null; why: a default credential, not captured from a victim). D "Answers to password reset questions" (null; why: account recovery data, not captured authentication). |
| i2-4-347bdabe.9 | PASS | PASS | n/v | | |
| i2-4-018cc75e.0 | PASS | PASS | n/v | | |
| i2-4-018cc75e.1 | PASS | FAIL | n/v | Key "anti-malware" shares the root of "malicious"; decoys off-family. | Make scenario. Stem: "An IT lead at a craft supplies shop wants only approved programs to run on staff PCs, even if an attacker gets a new one onto them." Ask: "Which defense from the course fits?" A* "Application allow lists" (018cc75e). B "Anti-malware signature updates" (018cc75e; why: signatures catch known code; a new program may have none). C "A WAF in front of the web site" (null; why: it filters web requests; it does not decide what runs on PCs). D "Patching the PCs" (018cc75e; why: patching closes flaws; it does not stop a new program running). |
| i2-4-018cc75e.2 | PASS | FAIL | n/v | Same skimming decision as .5; off-family decoy (amplified DDoS). | Stem: "An accounts clerk at a tile importer opens a spreadsheet attached to an invoice email; enabling content runs a script that downloads a program." Ask: "Which network attack covers this?" A* "Malicious code" (018cc75e). B "Credential replay" (347bdabe; why: nothing captured was reused). C "On-path attack" (f9828ba1; why: nothing intercepted traffic). D "DNS poisoning" (845c48e2; why: no name answers changed). |
| i2-4-018cc75e.3 | PASS | FAIL | n/v | Key restates "alters any code"; decoy B off-family. | Stem: "A web lead at a ticket reseller wants to know at once if a skimmer is added to the payment page." A "Rate limiting the payment page" (null; why: it slows floods and guessing). B "A WAF in front of the store" (b842e26b; why: it filters incoming requests; a script changed through a stolen admin login passes it). C* "Alerts when any script the checkout loads changes" (018cc75e). D "TLS on the payment page" (null; why: it protects data in transit; the skimmer reads it in the page first). |
| i2-4-018cc75e.4 | PASS | PASS | n/v | | |
| i2-4-018cc75e.5 | PASS | PASS | n/v | | |
| i2-4-018cc75e.6 | PASS | FAIL | n/v | Line 3 "no change ticket" against "unchanged" and "approved" prints the key; stem's fraud timing points at "3 days ago". | Stem: "During a quarterly review, a web admin at a flower delivery firm lists the scripts that the checkout page loads." Artifact: "/js/cart.js, updated in release 4.2", "/js/payment.js, updated in release 4.2", "https://stat-cdn.example.test/m.js, first loaded 3 days ago", "https://pay.provider.example.test/sdk.js, loaded since release 3.0". Key: Line 3 (why: a script from an unknown outside host on the payment page is the course's indicator). D why: "the payment provider's known script, in place since 3.0". |
| i2-4-018cc75e.7 | PASS | PASS | n/v | | |
| i2-4-018cc75e.8 | PASS | PASS | n/v | | |
| i2-4-018cc75e.9 | PASS | FAIL | n/v | Off-family decoys (MAC, spraying, badge). | B "A spike in requests from many addresses during a sale" (0690524d; why: a flood or a busy day, not code). D "Database error text shown to shoppers" (65592187; why: an injection sign). E "A web server crash after a very long field" (3a55667f; why: an overflow sign). |
| i2-4-b842e26b.0 | PASS | PASS | n/v | | |
| i2-4-b842e26b.1 | PASS | PASS | n/v | | |
| i2-4-b842e26b.2 | PASS | PASS | n/v | | |
| i2-4-b842e26b.3 | PASS | FAIL | n/v | Off-family decoys (bollards, registrar, badge sleeves). | B "Upstream scrubbing of traffic" (0690524d; why: it absorbs floods, not code flaws). C "MFA on admin logins" (null; why: it protects sign-in, not input handling). D "Network segmentation" (null; why: it limits spread; it does not fix the code). |
| i2-4-b842e26b.4 | PASS | PASS | n/v | | |
| i2-4-b842e26b.5 | PASS | FAIL | n/v | Repeats .0 (list membership). | Drop. short.json: "b842e26b: 8. The application attack list is asked in .0 and each attack's clue in .7 and .4; the replay clue is asked in a3fe1e40." |
| i2-4-b842e26b.6 | PASS | FAIL | n/v | Key restates "through a ../ path"; decoys B and D plainly wrong. | Stem: "An analyst at a library app finds a request that returned the server's configuration file through a crafted file name." A "It runs code on the server; injection only reads data" (null; why: this swaps them). B* "It reaches files the app did not mean to serve; injection gets code run". C "It needs a stolen session; injection does not" (null; why: neither needs a stolen session). D "It works only on Windows servers" (null; why: path tricks work on most systems). |
| i2-4-b842e26b.7 | PASS | PASS | n/v | | |
| i2-4-b842e26b.8 | PASS | FAIL | n/v | Scene "transfer resent, ran twice" repeats 182a478a.5, 1-4 4aba3000.3 and a3fe1e40.5; off-family decoys. | Stem: "A tester at a parking app copies a valid 'extend my parking' request and sends it again an hour later; the app accepts it and extends the time again without a new login." Keep key C. B "Missing output encoding" (null; why: encoding stops script in pages, not resent requests). D "Unchecked file paths" (0f55604e; why: path checks stop traversal). |
| i2-4-b842e26b.9 | PASS | FAIL | n/v | "processed twice" maps to "Replay"; repeats a3fe1e40 and .8. | Drop (reason under .5). |
| i2-4-65592187.0 | PASS | PASS | n/v | | |
| i2-4-65592187.1 | PASS | PASS | n/v | | |
| i2-4-65592187.2 | PASS | FAIL | n/v | Same identify-SQLi decision as .5; "union select" scene in b842e26b.2. | Ask: "Which defense does the course name as the main fix?" A* "Parameterized queries" (65592187). B "Escaping quotes by hand" (null; why: the course calls hand filtering the common wrong fix). C "A WAF in front of the site" (b842e26b; why: a backstop, not the main fix). D "Longer staff passwords" (null; why: the query is changed; no password is guessed). |
| i2-4-65592187.3 | PASS | PASS | n/v | LDAP filter needs a source read. | |
| i2-4-65592187.4 | PASS | PASS | n/v | | |
| i2-4-65592187.5 | PASS | PASS | n/v | | |
| i2-4-65592187.6 | PASS | PASS | n/v | | |
| i2-4-65592187.7 | PASS | FAIL | n/v | Every decoy is ruled out by the stem. | A* "The input is changing the query, a sign of injection" (65592187). B "The site should hide errors, but nothing is exploitable" (null; why: the course lists database errors shown to users as an injection indicator, not a cosmetic leak). C "The quote broke the page's HTML, a sign of XSS" (i2-3-5aa8abf4; why: the error text comes from the database). D "The database server is failing under load" (null; why: one quote triggers it each time). |
| i2-4-65592187.8 | PASS | PASS | n/v | | |
| i2-4-65592187.9 | PASS | PASS | n/v | | |
| i2-4-3a55667f.0 | PASS | PASS | n/v | | |
| i2-4-3a55667f.1 | PASS | PASS | n/v | | |
| i2-4-3a55667f.2 | PASS | PASS | n/v | | |
| i2-4-3a55667f.3 | PASS | PASS | n/v | | |
| i2-4-3a55667f.4 | PASS | PASS | n/v | | |
| i2-4-3a55667f.5 | PASS | FAIL | n/v | A brute force question in the overflow card; stem rules out the overflow decoy; repeats e1e9db1e. | Stem: "An EDR at a law firm alerts that a signed process started a remote thread in a browser process and loaded an unsigned DLL. No service crashed and no input was oversized." Ask: "Which attack fits?" A "Buffer overflow" (3a55667f; why: no oversized input or crash). B* "DLL injection" (65592187). C "Worm" (2b3c7b1d; why: nothing spread to other hosts). D "Credential replay" (347bdabe; why: no captured hash or token was reused). |
| i2-4-3a55667f.6 | PASS | PASS | n/v | | |
| i2-4-3a55667f.7 | PASS | FAIL | n/v | Same "long field then crash" decision as .2, .3 and b842e26b.7. | Keep the stem. Ask: "Which label fits what the IDS saw?" A* "A buffer overflow attack in progress" (3a55667f). B "A buffer overflow weakness only" (i2-3-703cc06a; why: the packets show it being used, not just present). C "Memory injection" (65592187; why: injection writes into a process by other means; here oversized fields overran a buffer). D "Amplified DDoS" (91be0d0b; why: a few crafted packets, no flood of replies). |
| i2-4-3a55667f.8 | PASS | PASS | n/v | | |
| i2-4-3a55667f.9 | PASS | PASS | n/v | | |

## PASS p1 and p3 (p4 pending a source read)
cb64fc0e .0 .1 .4; 182a478a .0 .5 .7 .8; 0690524d .0 .1 .2 .6; 91be0d0b .0 .1 .4 .5 .9; 2bbd7772 .0 .1 .5 .9;
845c48e2 .0 .1 .3 .4 .5 .6 .9; fc7c77b6 .0 .2 .3 .5 .7 .9; f9828ba1 .0 .1 .4 .5 .6 .9; 347bdabe .0 .1 .2 .3 .9;
018cc75e .0 .4 .5 .7 .8; b842e26b .0 .1 .2 .4 .7; 65592187 .0 .1 .3 .4 .5 .6 .8 .9; 3a55667f .0 .1 .2 .3 .4 .6 .8 .9.

## Not done
- p4 for all 130 (no primary source could be read this session).
- No blind solve of the rewrites; they should get one like the A1 fixes did.
