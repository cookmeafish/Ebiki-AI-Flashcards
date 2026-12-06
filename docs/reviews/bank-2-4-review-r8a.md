# Bank 2.4 review r8a (32 questions)

Scope: the 32 ids in r8a.ids, rewritten by the scenario copy sweep ([bank-2-4-fixes-copy.md](bank-2-4-fixes-copy.md),
[bank-2-4-scenario-copy-sweep.md](bank-2-4-scenario-copy-sweep.md)) or by [review r7](bank-2-4-review-r7.md). Each was
compared with every **Scenario:** paragraph, mini-example and card example in dev/careers/out/next/knowledge/d2b.md
section 2.4, with the other questions of its card, and with bank/1-1.json to 2-4.json for the new scenes. Blind solve
notes weighed: [bank-2-4-r9-blind-solve.json](bank-2-4-r9-blind-solve.json), [bank-2-4-r8-blind-solve.json](bank-2-4-r8-blind-solve.json).
The other half is [bank-2-4-review-r8b.md](bank-2-4-review-r8b.md).

## Totals
- Reviewed 32. Pass p1, p3 and p4 as they stand: 9. FAIL: 23 (all p3; p1 0; p4 0).
- Rewritten: 21. Dropped: 2 (i2-4-2bbd7772.4, i2-4-648d087a.5), reasons merged into short.json for those cards.
- C22 kept: every level 1 question stayed a level 1 scenario (rewritten in place); both drops are level 2.
- Proof: fixes (`/tmp/claude-1000/s/787807346055/scratchpad/r8aw/fixes.mjs`, drop reasons `short-r8a.json` there) applied
  to a copy of the source (`.../scratchpad/r8asrc`) with `.scratch/bank-2-4/apply-fixes.mjs` plus the drop script;
  `build-bank.mjs --preview --allow-short --package dev/careers/out/next/...`: "2375 questions ... no problems". The
  preview was then rebuilt from the repo source: "2377 questions ... no problems". The 32 ids hash the same at start and
  end (my review edited no bank line). Note: the repo's bank/2-4.json and stamps/2-4.json show as modified in git; that
  change is not mine and touches none of my 32 lines.
- Primary sources read this session (p4): Microsoft "Recommended driver block rules" (attackers exploit "legitimate and
  signed kernel drivers"; the blocklist "isn't guaranteed to block every driver"); MITRE ATT&CK T1567.002 Exfiltration to
  Cloud Storage (adversaries send data to cloud storage; it gives cover); IANA port registry (UDP 53 domain, 123 ntp,
  161 snmp); Marlinspike's sslstrip Black Hat DC 2009 slides as summarized by a search (links rewritten from https to
  http, the tool makes the HTTPS request to the real server; the slides themselves were not opened, so treat this as
  secondary); press and vendor reports on browser cryptomining scripts (mining runs while the page is open, stops when
  it closes, with a known persistence trick). Everything else rests on the course text.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-00db4edb.3 | PASS | FAIL | PASS | "the earlier entries survived" told a non-knower that 1102 destroyed entries; the key was the only log-themed option. | Stem: forwarding now "stored this one within seconds". New decoy "An alert when a server stops sending logs" (the server kept sending). The nearly full disk decoy goes; failed sign-ins and group change decoys stay. |
| i2-4-00db4edb.4 | PASS | FAIL | PASS | Key alone hedged ("to investigate") beside an absolute decoy ("proof the account was locked out"), which was off-topic. | Options: As missing logs (key), As routine log rotation, As a disk space problem, As out-of-cycle logging (the chapter's real neighbor). |
| i2-4-018cc75e.5 | PASS | FAIL | PASS | "Nothing was installed" ruled out both "installed spyware" and "software keylogger", DNS poisoning off-topic (stem rules out every decoy); skimmer-script shape with spyware the runner. | Template changed with a stolen admin login now loads a mining script. Options: Trojan, Worm, Malicious code (key), DNS cache poisoning. |
| i2-4-0690524d.2 | PASS | FAIL | PASS | Ransomware absurd beside a flood; solver unsure amplified was ruled out. | Stem: "connection requests aimed at its game port, sent from about 25,000 addresses". Ransomware replaced by DoS (one source); worm why tied to its own traffic spike; amplified why names replies to forged queries. |
| i2-4-0e97f8b5.4 | PASS | FAIL | PASS | Retold the chapter's comparison example (wanted cracked program, then ransomware: Trojan plus ransomware), flagged by the solver. | New blend: a strain spreads PC to PC with a shared local admin password while no one is signed in, then deletes spreadsheets at midnight on 1 March. Keys Worm and Logic bomb; decoys Virus, Ransomware, Trojan. Worm plus ransomware is .8; Trojan plus rootkit is .6. |
| i2-4-0e97f8b5.5 | PASS | PASS | PASS | Weak: line 3 reuses the rootkit clue of 1cc7ed5a.2 and line 2 the chapter's worm shape, but only as wrong lines; the key line needs the trigger idea. | none |
| i2-4-0f55604e.2 | PASS | PASS | PASS | Weak: "climbs out of the uploads folder" is the term's plain meaning. Write by upload name differs from the chapter's encoded read. | none |
| i2-4-1cc7ed5a.2 | PASS | PASS | PASS | Weak: hidden files echo the card's own example (allowed: same kind of evidence); spyware is a fair runner for the leak. | none |
| i2-4-1cc7ed5a.6 | PASS | FAIL | PASS | Bloatware and logic bomb were off-topic for a hidden unsigned driver and a stopped EDR agent, leaving Trojan as the only real decoy. | Options: Spyware, Fileless malware (a driver file was loaded), Trojan, Rootkit (key). |
| i2-4-2110785a.5 | PASS | PASS | PASS | Weak: lines 1 and 5 say "installed by IT"; line 4 (preinstalled spyware) needs knowledge. Same evidence kind as the card example. | none |
| i2-4-2110785a.9 | PASS | FAIL | PASS | Ask said "the support tool" for a stem about a shopping app (STRONG mismatch); "the app had no hidden purpose" ruled out Trojan, spyware and rootkit. | Ask "Which term fits the shopping app?" Stem: factory app that sits in the TV's app list, never opened, maker has released a fix. Whys rewritten. |
| i2-4-290bfb08.3 | PASS | FAIL | PASS | The link preview scene repeats the card's .7 key finding (a preview link pointed at an internal admin page); solver saw the chapter's fetch-by-URL shape. | Feature is now a news dashboard that fetches a feed address and shows the error text; the tester gets the internal billing console's login page in the error box. Whys say "back end". |
| i2-4-29c672b8.2 | PASS | FAIL | PASS | The key alone shared "publishes" with the stem (solver: echo tell). | Stem: "A security vendor's write-up on a botnet ... ends with the public addresses of infected devices"; detail updated. Options unchanged. |
| i2-4-2b3c7b1d.2 | PASS | FAIL | PASS | "No users and no files to open" ruled out virus and Trojan, ransomware off-topic (stem rules out every decoy). | Sentence removed; evidence is "each sensor was reached through the same flaw in its remote management service". Virus and Trojan whys now need the knowledge. |
| i2-4-2b3c7b1d.4 | PASS | PASS | PASS | Weak: .9 also picks a worm line, but on a different test (no user action), this one on the self-copying chain. | none |
| i2-4-2bbd7772.2 | PASS | FAIL | PASS | "Which feature" with key "someone forged the museum as the sender" followed by logic from the stem (complaints say you sent, your logs say you did not). | Ask "Which attack fits these signs?" Options: DDoS from a botnet, Reflected DDoS (key), DNS cache poisoning, Domain hijacking. Stem kept. |
| i2-4-2bbd7772.4 | PASS | FAIL | PASS | Retells the chapter's worked example (small forged queries, far larger replies, thousands of servers, best full name, plain DoS ruled out), solver flagged. | DROP. Both facts asked by .8; the contrasts by .5 and the amplified card's .5. short.json reason extended. |
| i2-4-347bdabe.2 | PASS | FAIL | PASS | Password guessing ruled out by the stem, reflected DDoS absurd. | Stem: provider log shows each change made with the token, no sign-in. Options: Malicious code, On-path attack, Pass the hash (a hash, not a token), Credential replay (key). |
| i2-4-3a55667f.2 | PASS | FAIL | PASS | Volumetric DDoS absurd and replay weak: only SQL injection was a real neighbor. | Options: Buffer overflow (key), SQL injection, Command injection, Application replay (level 1 limits decoys to earlier lessons). |
| i2-4-3bd9a87b.5 | PASS | FAIL | PASS | Retold the chapter's SSL stripping example (shared Wi-Fi, an HTTPS-only site shows as HTTP), with the chapter's collision decoy. | New evidence: a capture shows an unknown laptop receiving staff traffic, fetching the payroll site over HTTPS and handing staff the pages over HTTP with every https:// link rewritten. Options: Evil twin, On-path (runner), SSL stripping (key), DNS cache poisoning. Edge and explain rewritten. |
| i2-4-51bdc35c.2 | PASS | FAIL | PASS | Retold the chapter's badge printer beaconing example; the key copied the chapter's answer wording "bot beaconing to C2". | New evidence: the provider says the sign player was one of about 2,000 devices at different businesses that all started and stopped one burst at the same minutes. Key "A bot acting on orders from a controller". |
| i2-4-648d087a.2 | PASS | PASS | PASS | Weak: "server not found" is the plain meaning of inaccessibility (calibration: not a tell); the decoys are real indicator neighbors. | none |
| i2-4-648d087a.5 | PASS | FAIL | PASS | Retold the chapter's .crypt9 example (files listed but unreadable, ransom message, a DoS ruled out because the share answers), solver flagged. | DROP. Ransomware as a cause is asked by .1, the response by .7, identification by the ransomware card. short.json reason extended. |
| i2-4-648d087a.8 | PASS | PASS | PASS | Inherent: each key maps to one stem clue (access denied, 23:10 with no ticket); lockout and blocked content need knowledge. | none |
| i2-4-65272121.2 | PASS | FAIL | PASS | Retold the chapter's fired admin example (a planted status check, inactive in place of disabled, wipes a database; worm the decoy) and the stem described the logic bomb outright; keylogger absurd. | Erase one minute after the shop's 100,000th order, from a routine a developer added two years earlier. Options: Worm, Ransomware, Virus, Logic bomb (key). |
| i2-4-734702c2.2 | PASS | FAIL | PASS | "No job is scheduled" ruled out the backup decoy; account lockout absurd. | Stem: a week at full load, network use at its usual level. Options: Ransomware encrypting files, Data theft over the network, Cryptomining (key), A denial of service. |
| i2-4-734702c2.9 | PASS | FAIL | PASS | Retold the chapter's exfiltration example (nightly outbound volume far over normal to an unknown address) with its DDoS rebuttal. | Database server to a well-known cloud file-sharing service, 1 to 40 GB a day in small daytime uploads; colleague calls it harmless because the destination is trusted. Key "The jump over its baseline still points to exfiltration". MITRE T1567.002 supports the explain. |
| i2-4-82e4104a.6 | PASS | PASS | PASS | Weak: the signer field rules out "signed only" by design; Secure Boot and updating drivers need knowledge. The run, driver, admin sequence echoes the chapter escalation example, but the decision is the defense for the driver step. | none |
| i2-4-845c48e2.2 | PASS | FAIL | PASS | The unrequested certificate repeated .7's scene; reflected DDoS and DNS tunneling were off-topic. | Donors in several countries reach a copy; registration lists a new owner contact and new name servers. Options: DNS cache poisoning, Domain hijacking (key), Hosts file poisoning, DNS tunneling. |
| i2-4-91be0d0b.9 | PASS | PASS | PASS | none (port 123 is in the chapter's indicators line; IANA confirms 53, 123, 161). | none |
| i2-4-96a9b23a.2 | PASS | FAIL | PASS | Key paraphrased the course Trojan definition, the maker-update decoy was absurd, and the worm rebuttal matched the chapter's font pack example. | Options: Something she installed lets an attacker in (key), A worm reached her PC from another clinic machine, The pop-up ad page is still running in her browser, Ransomware is preparing to lock her files. |
| i2-4-96a9b23a.5 | PASS | FAIL | PASS | Wrong lines read as plainly harmless, so a non-knower picks the two alarming lines. | Wrong lines are now alarming but unlisted: installer asked for admin rights, 90% CPU while cleaning 400 files, 1.4 GB of work files. Keys still the antivirus flag and the listening port. |

## Still weak (for the next blind solve)
- 96a9b23a.2: the key is the plain meaning (the new download let someone in); the decoys need knowledge to rule out.
- 845c48e2.2 and 29c672b8.2: keys are the plain meaning of their terms once the evidence is read (calibration: not a tell).
- 0690524d.2: "DDoS" sits inside two other options' names; the card's DoS versus DDoS decision makes that inherent.
- Short cards after this round: 2bbd7772 (8), 648d087a (7).
