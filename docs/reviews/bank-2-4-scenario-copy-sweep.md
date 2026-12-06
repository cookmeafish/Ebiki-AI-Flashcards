# Bank 2.4: scenario copy sweep (writer brief rule 8)

Read-only sweep of `dev/careers/sources/security-plus-sy0-701/bank/2-4.json` (474 questions) against
`dev/careers/out/next/knowledge/d2b.md` section 2.4 (every **Scenario:** paragraph, mini-example, worked example,
"Common confusions" and the 2.4 decision path). The 15 ids in the r7 review list were left out, so 459 were judged.

- COPY: a question whose scene and decision retell a chapter scenario or worked example with only names, numbers,
  places or file names changed. A learner who memorized the chapter answers it without understanding.
- CLOSE: same scene type and deciding clue as a chapter example, but the learner has to apply it in a recognizably
  different situation, or the question asks a different decision (a defense, a first step, a correction). Acceptable.
- NONE: everything else, including all 112 definition questions (none retells a scene).

## Summary

| Verdict | Count |
|---|---|
| COPY | 54 |
| CLOSE | 55 |
| NONE | 350 |

12 COPY rows are marked (borderline): the retold scene is clear, but one detail differs enough that a second reader
could call them CLOSE. They still fail the rule as written, because the deciding clue and the answer are the chapter's.

## COPY

| id | chapter passage it retells | why it is a copy |
|---|---|---|
| i2-4-0e97f8b5.4 | Malware comparison: "arrived inside a cracked video editor, then encrypted the user's documents ... Trojan (delivery) and ransomware (payload)" | Cracked video editor becomes a cracked PDF editor; same encryption, same two answers. |
| i2-4-0e97f8b5.5 | Logic bomb: "payroll tables are erased ... by a script that checked whether his account was disabled" (the other lines retell the worm "300 servers ... same unknown service" and rootkit boot-media scenes) | The keyed line is the payroll-deleted-on-account-disabled scene; the whole artifact is a montage of chapter scenarios. |
| i2-4-cf13f8ad.2 | Resource inaccessibility: "staff cannot open any file on the shared drive; every file ends in `.crypt9` and each folder has `HOW_TO_DECRYPT.html`" | Shared files will not open, new ending, recovery note in each folder; only the extension and note name change. |
| i2-4-96a9b23a.2 | Trojan: "installs a 'free font pack' ... The fonts work, but the firewall log shows the machine connecting ... to an unknown address on a high port" | Free font pack becomes a free invoice template tool; works, then connects to an unknown host on a high port. |
| i2-4-96a9b23a.5 (borderline) | Trojan: same scenario, "connecting every 60 seconds to an unknown address on a high port" | Downloaded tool that works plus a connection every 60 s; the keyed lines are the chapter's clue. |
| i2-4-2b3c7b1d.2 | Worm: "300 servers in a branch office show the same unknown service, and none of their users logged in over the weekend" | 300 servers over a weekend become 150 PCs overnight; same unknown process, no user action, worm. |
| i2-4-2b3c7b1d.4 | Worm mini-example: "one internal host contacting 2,000 other internal addresses on the same port within five minutes" | 1,980 internal hosts, one port, within 5 min. Numbers rounded differently, same clue and answer. |
| i2-4-dae45351.2 | Spyware: "a 'coupon helper' extension nobody approved, and the proxy shows it posting every visited URL to a foreign domain every ten minutes" | "Coupon helper" becomes "translation helper"; unapproved add-on, proxy shows visited pages uploaded on a timer. |
| i2-4-dae45351.6 | Spyware: same scenario ("A sales laptop ... the proxy shows it posting every visited URL") | Proxy entries for a sales laptop posting URL counts to one host on a timer; same scene as a log. |
| i2-4-2110785a.5 (borderline) | Bloatware: "an outdated vendor support tool that runs as a service with system rights; users never use it" | Keyed line "VendorAssist 2.1 service, system rights, known flaw, never used" is the chapter's tool. |
| i2-4-2110785a.9 | Bloatware: same scenario | Preinstalled vendor support tool, system rights, never used; the scan finding becomes an exploited flaw, same answer. |
| i2-4-c096651a.2 | Virus: "After a shared budget spreadsheet is opened, every spreadsheet the finance team saves that afternoon contains the same unexpected macro" | Shared quote template opened; every quote saved since carries the same macro. |
| i2-4-c096651a.6 | Virus: same scenario | Finance PC opens a shared budget spreadsheet, then the same macro shows up in each spreadsheet saved after it. |
| i2-4-bfab7689.2 | Keylogger: "guests who used a hotel business center PC report their webmail accounts were accessed ... a small adapter between the keyboard cable and the PC" | Hotel business center becomes a library public PC; plug on the keyboard cord, users' accounts taken over. |
| i2-4-bfab7689.9 (borderline) | Keylogger: same scenario ("Three guests who used a hotel business center PC report their webmail accounts were accessed the next day") | Airport lounge PC; several users of one shared public PC have accounts taken over soon after. The device is left out, the scene is the same. |
| i2-4-65272121.2 | Logic bomb: "A week after a database administrator is fired, the payroll tables are erased at midnight by a script that checked whether his account was disabled" | Two weeks after a developer leaves, a nightly job erases order history after checking whether his account exists. |
| i2-4-1cc7ed5a.2 | Rootkit: "The firewall sees a server sending traffic to an unknown address, but Task Manager and netstat on that server show no process or connection responsible" | Network monitor sees a server uploading; its own process and connection lists show nothing. |
| i2-4-1cc7ed5a.6 (borderline) | Rootkit: "a scan from boot media finds a hidden driver" and mini-example "scan from trusted media outside the running system" | Live system lists no driver, boot-media scan finds an extra one; the chapter's deciding clue told as output. |
| i2-4-cd6298dd.2 | Physical brute force: "reports 'door forced open' on the loading dock at 03:10 with no badge read, and a server cage lock is found cut" | Rear fire door forced at 01:25 with no badge read, wiring closet door splintered. |
| i2-4-e8724fb2.2 | RFID cloning: "an engineer's badge opening the lab door at 22:40 while the engineer was on a flight, and no door was forced" | Buyer's badge opens the parts cage while the buyer is at a wedding; door undamaged. |
| i2-4-0690524d.2 | DDoS: "A ticket site goes down minutes after sales open; the logs show 80,000 different addresses each sending a few requests per second to the search page" | Tax portal on deadline morning; 60,000 addresses each sending several login page requests per second. |
| i2-4-91be0d0b.9 (borderline) | Reflected/amplified DDoS: "receives 200 Gbps of DNS responses from 15,000 open resolvers, though its own servers sent no DNS queries" | Large UDP replies from port 53 from 9,000 servers, none of the queries sent; the asked service (DNS) is named in the chapter scene. |
| i2-4-2bbd7772.2 (borderline) | Reflected/amplified DDoS: same scenario, "legitimate resolvers answering forged queries" | Replies from 3,000 time servers the firm never queried; asks the forged-sender reasoning the chapter gives. |
| i2-4-2bbd7772.4 | DoS comparison: "An attacker with one server sends forged 60-byte queries to 5,000 ... NTP servers, each returning a reply hundreds of times larger" | One server, forged 50-byte queries to 4,000 memcached servers, replies thousands of times larger; same "reflected, amplified DDoS". |
| i2-4-845c48e2.2 | DNS: "a company's mail exchanger record points to an unknown provider, and the DNS hosting account shows a login from a new country" | Name servers changed at 03:00 by a registrar login from an unfamiliar country; domain hijacking. |
| i2-4-fc7c77b6.2 | Wireless: "attendees keep dropping off 'Expo-WiFi' and rejoin a network of the same name that asks them to sign in with their corporate email password ... evil twin, preceded by deauthentication" | Phones keep dropping off "Cafe-Guest" and rejoin a same-named network asking for a login; same two-part answer. |
| i2-4-f9828ba1.5 | On-path mini-example: "`arp -a` showing `192.0.2.1 aa-bb-cc-11-22-33` and `192.0.2.57 aa-bb-cc-11-22-33` (two IPs, one MAC)" | `arp -a` output with the gateway 192.0.2.1 and other hosts on one MAC, same address range. |
| i2-4-347bdabe.2 | Credential replay: "the help desk admin account authenticating with NTLM from a marketing laptop to 25 servers in ten minutes, and that admin never signed in on the laptop" | Domain admin from a reservations PC to 40 servers in a burst, NTLM, no failures, admin's own laptop locked away. |
| i2-4-018cc75e.5 | Malicious code: "checkout page starts loading `.../c.js` ... card fraud ... Spyware is the closest wrong answer, but the code runs on the store's page in customers' browsers, not as installed software" | Card data from a booking page sent out by code running in the page, "nothing was installed"; restates the chapter's spyware rebuttal. |
| i2-4-b842e26b.7 (borderline) | Buffer overflow: "each crash follows a login request whose username field is 6,000 bytes of the letter A" | Keyed alert is "a service crash right after a 7,000-character username"; the other two alerts are distractors. |
| i2-4-3a55667f.2 | Buffer overflow: "A file transfer service restarts every few minutes, and each crash follows a login request whose username field is 6,000 bytes of the letter A" | Label printing service keeps restarting; each restart follows a request with about 8,000 copies of the letter Z. |
| i2-4-a3fe1e40.4 | Interception comparison: "records a payment request ... sends it again ... the payment is made twice ... Session hijacking fails because no session was taken over" | Signed seat purchase processed twice from a resent copy; trainee says session hijacking, correction is replay. Same scene and same wrong answer rebutted. |
| i2-4-290bfb08.3 | Request forgery: "A web app's 'import image from URL' feature is given the cloud metadata address ... and returns text containing access keys" | "Imports artwork from a web address"; tester gives an internal localhost admin address and the app shows it. |
| i2-4-0f55604e.2 | Traversal: "`GET /download?file=..%2f..%2f..%2fapp%2fconfig%2fsecrets.yml 200`" | `/schedule?file=%2e%2e%2f%2e%2e%2fsecrets.txt` answered 200; same encoded dot-dot-slash to a secrets file. |
| i2-4-3bd9a87b.5 | Downgrade: "On hotel Wi-Fi, a user's banking session loads as plain HTTP with no padlock, while the bank only serves HTTPS" | Trade show Wi-Fi; bank site that only serves HTTPS loads as plain HTTP with no padlock. |
| i2-4-f97f4f0b.2 | Birthday: "an attacker generated millions of slightly different contracts, hashed them with a 64-bit hash and found a pair with the same value" | Thousands of near-identical leases hashed with a short hash, first matching pair kept. |
| i2-4-f97f4f0b.3 | Birthday worked example: "in a room of 23 people there is about a 50% chance that two share a birthday, though there are 365 days" | Quotes the worked example nearly word for word and asks the chapter's point. |
| i2-4-f97f4f0b.4 | Crypto comparison: "A team asks why their 128-bit hash gives only 64 bits of collision resistance ... about the square root of the output space" | Same question, same numbers, same answer. |
| i2-4-f97f4f0b.6 (borderline) | Birthday worked example: "a 64-bit hash is expected to collide after roughly 2 to the 32nd hashes ... A 256-bit hash pushes this to 2 to the 128th" | Tags of 32, 64 and 256 bits; the keyed answer is the worked example's "64-bit needs about 2 to the 32nd". |
| i2-4-d1d7e5a4.8 | Brute force: "9,400 failed logins for the account `jlee` from one address ... then a lockout" plus spraying: "1,800 accounts each failing once with `Autumn2026!`" | Two incidents, each a retold chapter scene (8,000 failures on one account then lock; 700 accounts one failure with one password). |
| i2-4-eb10f97f.3 (borderline) | Spraying: "1,800 accounts each failing once ... from one address range over 40 minutes" | 900 accounts, one failure each, one small address range, 30 minutes. |
| i2-4-eb10f97f.4 | Spraying: "failing once with `Autumn2026!` ... then the same accounts failing once with `Winter2026!` an hour later" | 2,000 accounts once with Winter2026!, an hour later once with Snow2026!. |
| i2-4-e1e9db1e.2 | Brute force: "The VPN log shows 9,400 failed logins for the account `jlee` from one address in 20 minutes" | 6,200 failed SSH logins for root from one address in 15 minutes. |
| i2-4-ceb40b27.4 | IoC: "an admin account sign in from two countries 20 minutes apart and, an hour later, the security log on a server it touched has a two-hour gap ... credential compromise followed by log tampering" | Service account on two continents 15 minutes apart; an hour later the log on a server it touched is cleared. |
| i2-4-bfcdba56.6 | Concurrent session: "A payroll clerk's account is active on her office PC and, at the same moment, on an unknown Linux machine connected through the remote access gateway" | Claims clerk's sessions include an unregistered Linux device via the remote gateway beside her office PC. |
| i2-4-f6d365d2.2 | Blocked content: "The DNS filter logs 900 blocked lookups in a day from one accounting PC to a domain on a threat intelligence feed" | Proxy logs 640 blocked connections in a day from one reception PC to a domain on a C2 list. |
| i2-4-734702c2.2 | Resource consumption mini-example: "a cloud virtual machine (VM) at 98% CPU for six days ... and no workload assigned is cryptojacking" | VM with no workload at a constant 98% for six days; same numbers. |
| i2-4-734702c2.9 (borderline) | Resource consumption: "sends 60 GB to an unknown cloud storage address between 01:00 and 03:00 ... A DDoS is the closest wrong answer, but a DDoS floods traffic toward the victim, not out of it" | Outbound traffic jumps at night, colleague says DDoS, correction is that data is leaving. |
| i2-4-648d087a.2 (borderline) | Resource inaccessibility: "staff cannot open any file on the shared drive ... the drive is reachable; its contents are" unreadable | Files on the shared drive give errors, the drive answers normally; same indicator answer. |
| i2-4-648d087a.5 | Ransomware: "a text file named 'RESTORE_FILES.txt' in each folder" and inaccessibility "every file ends in `.crypt9`" | Shared drive listing with a new extension and a note named RESTORE_FILES.txt. |
| i2-4-e44962e3.2 | Out-of-cycle: "A firewall rule ... is added at 02:14 on a Sunday ... and there is no change ticket; changes happen on Wednesday evenings" | Maintenance is the first Saturday; a change lands on a Wednesday with no ticket. Days swapped, same clue. |
| i2-4-00db4edb.4 (borderline) | Missing logs: "event 1102 at 03:01 names an admin account" | Event 1102, log cleared by an admin account after its logon; asks how to treat it (missing logs). |
| i2-4-51bdc35c.2 | Botnet: "A badge printer on the office network sends a small HTTPS request to the same foreign domain every 300 seconds, day and night" | A parking gate controller sends a small HTTPS connection to one unfamiliar domain every 15 minutes, around the clock. |
| i2-4-c52ec2d9.2 | Wireless: "rejoin a network of the same name that asks them to sign in with their corporate email password" | Laptop broadcasting the terminal's free Wi-Fi name, stronger than the real one, sign-in page asking for the email password. |

## CLOSE (acceptable)

i2-4-0e97f8b5.2, i2-4-0e97f8b5.6, i2-4-0e97f8b5.8, i2-4-cf13f8ad.3, i2-4-cf13f8ad.4, i2-4-cf13f8ad.5,
i2-4-cf13f8ad.6, i2-4-cf13f8ad.9, i2-4-96a9b23a.8, i2-4-2b3c7b1d.9, i2-4-dae45351.8, i2-4-2110785a.3,
i2-4-c096651a.4, i2-4-bfab7689.4, i2-4-bfab7689.5, i2-4-65272121.4, i2-4-65272121.6, i2-4-65272121.7,
i2-4-1cc7ed5a.3, i2-4-7f6b3bb0.4, i2-4-7f6b3bb0.8, i2-4-cd6298dd.5, i2-4-cd6298dd.8, i2-4-e8724fb2.5,
i2-4-e8724fb2.9, i2-4-cb64fc0e.2, i2-4-cb64fc0e.4, i2-4-cb64fc0e.6, i2-4-182a478a.4, i2-4-182a478a.7,
i2-4-91be0d0b.2, i2-4-91be0d0b.5, i2-4-2bbd7772.6, i2-4-845c48e2.4, i2-4-fc7c77b6.6, i2-4-f9828ba1.4,
i2-4-347bdabe.4, i2-4-018cc75e.8, i2-4-3a55667f.3, i2-4-3a55667f.7, i2-4-a3fe1e40.5, i2-4-82e4104a.2,
i2-4-290bfb08.5, i2-4-0f55604e.5, i2-4-3bd9a87b.7, i2-4-f4fdf530.2, i2-4-e1e9db1e.5, i2-4-e1e9db1e.6,
i2-4-eb10f97f.5, i2-4-e44962e3.3, i2-4-e44962e3.8, i2-4-00db4edb.2, i2-4-ef4f3aca.2, i2-4-c38bb400.6,
i2-4-fb7f69a2.5

Notes on a few CLOSE calls: i2-4-fc7c77b6.6 (convention Wi-Fi with deauth and a same-named network) and
i2-4-2bbd7772.6 (DNS reflection log) retell the chapter scene but ask for a defense or first response, not the attack
name; i2-4-ef4f3aca.2 reuses the XSS comment-box scene but asks what the later cookie use is (session hijacking);
i2-4-c38bb400.6 keys one chapter clue (Office starting encoded PowerShell) plus a WMI persistence line the scenario
does not give.

## Not verified

Judged from each question's stem, artifact, ask and keyed answer; option "why" text was not read. Chapter sections
outside 2.4 (for example the Windows event ID reference) were not compared.
