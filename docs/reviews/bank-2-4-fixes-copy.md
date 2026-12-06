# Bank 2.4: rewrites of the 54 scenario copies

Follows [bank-2-4-scenario-copy-sweep.md](bank-2-4-scenario-copy-sweep.md). Each question keeps its id, card, level,
kind and pick, and moves to a situation the chapter (d2b.md section 2.4) and the card example do not show: a different
setting, actor, system and clue form. All 54 were rewritten, including the 12 borderline ones; none was kept as CLOSE
and none was dropped. Fixes: `/tmp/claude-1000/s/787807346055/scratchpad/copyw/fixes.mjs` (format of r6-fixes.mjs).

Proof: applied to a fresh copy of the current source (after review r7, commit ec63524) with
`.scratch/bank-2-4/apply-fixes.mjs`; `build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/...`
prints "no problems" (C10 warnings left only on wrong options). The preview was then rebuilt from the repo source.
A word-overlap scan against every stem in bank/1-1.json to 2-4.json found no reused scene; the 9 r7 rewrites were read
and none repeats.

| id | chapter passage it retold | new situation | departure |
|---|---|---|---|
| i2-4-0e97f8b5.4 | Comparison: cracked video editor, then encrypted documents | Free microscope camera plug-in from a file sharing site; the PC then locks itself and demands crypto payment | Ransomware shown as a system lock, not renamed files |
| i2-4-0e97f8b5.5 | Montage of the ransomware, worm, rootkit and payroll logic bomb scenes | Four new findings: locked kiosk, program on 64 servers with no sessions, disk space no listing explains, invoice tables set to drop on a date | Logic bomb trigger is a date, not an account |
| i2-4-cf13f8ad.2 | Shared drive, `.crypt9`, note per folder | Backup operator sees 52,000 changed files from one laptop, new ending, payment wallpaper | Clue is the backup report and wallpaper |
| i2-4-96a9b23a.2 | Free font pack, then outbound connections | Free screensaver from a pop-up; pointer moves and folders open on their own | Clue is a user report of remote control |
| i2-4-96a9b23a.5 | Font pack connecting every 60 s | Audio tool record: antivirus warning at download, new listening port | Keys are the installer flag and the port, not beaconing |
| i2-4-2b3c7b1d.2 | 300 servers, same unknown service, no logons | 40 warehouse temperature sensors with a flawed remote service, traffic spike | Devices with no users at all |
| i2-4-2b3c7b1d.4 | One host to 2,000 addresses in five minutes | Flow summary: each reached host repeats the connections within 60 s | Clue is the self-copying chain |
| i2-4-dae45351.2 | Coupon helper extension posting URLs | Free flashlight phone app sending contacts and messages nightly; battery and data jump | Phone, not a browser |
| i2-4-dae45351.6 | Same extension scene as a proxy log | EDR record of a process saving screenshots, reading form data, uploading megabytes | Endpoint view, screenshots |
| i2-4-2110785a.5 | Outdated vendor tool with system rights, never used | New rack server inventory: expired trial suite, unconfigured support console, a preinstalled utility that is spyware | "Preinstalled" now also on a decoy |
| i2-4-2110785a.9 | Same vendor tool scene | Smart TV's factory shopping app exploited to enter a law firm | Device is a TV |
| i2-4-c096651a.2 | Budget spreadsheet macro spreading | Forum build script; each script she runs gains the same code | Script virus, not macro; source card set to definition |
| i2-4-c096651a.6 | Same macro scene as an AV log | File integrity log: programs grow by 8 KB as each is run | File infector |
| i2-4-bfab7689.2 | Hotel business center adapter on the keyboard cable | Desk audit finds a USB device between keyboard and dock after a contractor visit | Found by inspection, no account takeovers |
| i2-4-bfab7689.9 | Hotel guests' webmail accessed after using one PC | Factory paint line terminal; outsiders' sign-ins used correct passwords first try | Internal shared terminal |
| i2-4-65272121.2 | DBA fired, payroll erased when account disabled | Stock database wiped when a supplier is marked inactive | Trigger is a business record event |
| i2-4-1cc7ed5a.2 | Firewall sees traffic, Task Manager shows nothing | Disk 40 gigabytes fuller than any listing, antivirus skips it, recordings leaked | Hidden files, not a hidden connection |
| i2-4-1cc7ed5a.6 | Boot media scan finds a hidden driver | Timeline: signature checks off, unsigned driver, EDR stopped, driver absent from lists | No outside scan |
| i2-4-cd6298dd.2 | Loading dock forced, cage lock cut (and the card's fire door example) | Self-storage cash kiosk pried open, lock drilled, tamper alarm | Equipment, not a door |
| i2-4-e8724fb2.2 | Engineer's badge used while on a flight | Nurse's badge read at 03:15 at a closed clinic while she had it at home | Odd hours clue |
| i2-4-0690524d.2 | Ticket site, 80,000 addresses at the search page | Hosting provider email: 40 Gbps of connection requests to a game port from 25,000 addresses | Network flood reported by the provider |
| i2-4-91be0d0b.9 | 200 Gbps of DNS responses from resolvers | Packet capture of UDP replies from source port 123 | Key is now NTP, not DNS |
| i2-4-2bbd7772.2 | Resolvers answering forged queries | Museum receives abuse complaints that its address sends lookups, while replies swamp it | Clue is the reflectors' complaints |
| i2-4-2bbd7772.4 | One server, forged queries to 5,000 NTP servers | A directory server owner reports 52-byte forged requests and 3,000-byte answers, 12,000 servers | Told by a reflector's owner |
| i2-4-845c48e2.2 | MX record changed, DNS account login from a new country | Charity sees an unrequested certificate and a new owner contact on the registration | Registration change, certificate clue |
| i2-4-fc7c77b6.2 | Expo-WiFi drops and rejoins a same-named network | Technician finds a box under a chair sending disconnects and broadcasting the clinic's name | Device found, no login page |
| i2-4-f9828ba1.5 | `arp -a`, two IPs one MAC | Switch log: gateway MAC changes through 400 unsolicited replies, certificate warnings | Switch view, gratuitous ARP |
| i2-4-347bdabe.2 | Admin NTLM logons to 25 servers from a laptop | Cloud access token leaked in a posted code file, reused with no sign-in | Token replay, not pass the hash |
| i2-4-018cc75e.5 | Checkout skimmer, spyware rebuttal | Recipe blog script mining in visitors' browsers | Departure: BEST removed (word "", runner null), since no partly true option fits |
| i2-4-b842e26b.7 | 6,000 A's in a username, crash | Barcode feed sends a 30,000-digit code; asks about the "inventory alert", not "the first" | Other two alerts also new |
| i2-4-3a55667f.2 | File transfer service, 6,000 A's | Document viewer crashes on an invoice with an oversized field, then a program runs | Code execution indicator |
| i2-4-a3fe1e40.4 | Payment request resent, "not session hijacking" | Radio poll vote resent 3,000 times; trainee says DDoS | Mislabel is now DDoS |
| i2-4-290bfb08.3 | Import image from URL, metadata address | Chat link preview fetches an internal billing console | Different feature and target |
| i2-4-0f55604e.2 | Encoded dot-dot-slash download in a log | Uploaded file name with backslashes writes into the web folder | Write, not read |
| i2-4-3bd9a87b.5 | Hotel Wi-Fi bank page as HTTP | Depot guest network: payroll site HTTP there, HTTPS from the office, a laptop relaying | Help desk ticket plus capture |
| i2-4-f97f4f0b.2 | Millions of contracts, 64-bit hash | Tester's script stops at the first two tickets sharing a 32-bit label | No forgery |
| i2-4-f97f4f0b.3 | 23 people, shared birthday | Two of 5,000 parcels share a random 6-digit code | New analogy |
| i2-4-f97f4f0b.4 | Why 128 bits gives 64 | Pick the shortest output that resists collisions to 2 to the 128th | Decision is choosing a length |
| i2-4-f97f4f0b.6 | 64-bit needs 2 to the 32nd, 256-bit out of reach | Codes of 48, 96 and 192 bits | New numbers |
| i2-4-d1d7e5a4.8 | 9,400 failures on `jlee`; spraying `Autumn2026!` | Keypad code tried 0000 upward; student accounts tried once with the mascot name | Brute force against a keypad |
| i2-4-eb10f97f.3 | 1,800 accounts failing once over 40 minutes | 450 accounts, one failure each spread over six hours, under a five-failure lockout | Lockout limit clue |
| i2-4-eb10f97f.4 | Autumn then Winter an hour later | Seized attacker script configuration: two common passwords, one try per round, 70-minute wait | Evidence is the tool's settings |
| i2-4-e1e9db1e.2 | VPN, 9,400 failures, lockout | Bank customer's account locked after 200 wrong passcode tries from an unknown phone | Customer report |
| i2-4-ceb40b27.4 | Impossible travel plus a log gap | Server's own firewall blocks its AV updates, then 30 GB leaves | Two other indicators (blocked content, consumption) |
| i2-4-bfcdba56.6 | Payroll clerk, office PC plus unknown Linux via gateway | HR portal: registered desktop plus unregistered tablet, badge shows her in the office | Badge evidence |
| i2-4-f6d365d2.2 | DNS filter, 900 blocked lookups to a feed domain | Web filter blocks one idle laptop's download of one file 300 times | Blocked downloads |
| i2-4-734702c2.2 | Cloud VM at 98% for six days | Law office reception PC at full load all night, fans roaring | Office PC |
| i2-4-734702c2.9 | 60 GB out at night, "not a DDoS" | Workstation upload 50 times normal with normal processor; colleague says cryptomining | Mislabel is cryptomining |
| i2-4-648d087a.2 | Shared drive files unreadable | Taxi booking app shows "server not found" on every tablet | A service, not files |
| i2-4-648d087a.5 | `.crypt9` plus RESTORE_FILES.txt | Server check: files listed but unreadable, all modified in ten minutes, new logon message | No ransom note file |
| i2-4-e44962e3.2 | Firewall rule Sunday, changes on Wednesdays | Payroll export job (25th only) ran on the 9th | Scheduled job |
| i2-4-00db4edb.4 | Event 1102 names an admin | Central log server stops receiving, host up, auth.log emptied | Linux, forwarding gap |
| i2-4-51bdc35c.2 | Badge printer HTTPS every 300 s | Hotel sign player beacons every 10 minutes, then floods an outside site once | Beacon followed by an order |
| i2-4-c52ec2d9.2 | Expo-WiFi and the card's airport example | Field engineer's laptop joins the company's own name at a substation with no company AP | Company network name, remote site |

## Still weak
- i2-4-bfcdba56.6 and the r7 rewrite i2-4-bfcdba56.3 both ask to name concurrent session usage (different scenes and
  forms); a reviewer may want one to ask a different decision.
- i2-4-91be0d0b.9 depends on the chapter's port numbers (53, 123); the memcached and SNMP whys are fair but plain.
- i2-4-d1d7e5a4.8 puts a keypad code under password brute force; physical brute force is not an option, so it stays
  single answer.
- No blind solve or independent review was run on the rewrites.
