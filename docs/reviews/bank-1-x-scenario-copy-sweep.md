# Bank 1.1 to 1.4: scenario copy sweep (writer brief rule 8)

Read-only sweep of `dev/careers/sources/security-plus-sy0-701/bank/1-1.json` (120), `1-2.json` (360), `1-3.json` (210) and
`1-4.json` (464) against `dev/careers/out/next/knowledge/d1.md` sections 1.1 to 1.4 (every **Scenario:** paragraph,
decision path, worked example and table, mini-example and "Common confusions"). Same standard as
[the 2.4 sweep](bank-2-4-scenario-copy-sweep.md), with the line drawn as in [review r9](bank-2-4-review-r9.md):

- COPY: the scene and decision retell a specific chapter scenario or worked example (same setting, actor, sequence and
  deciding clue) with only names, numbers or places changed. A learner who memorized the chapter answers it by recognition.
- CLOSE: same idea and the same kind of evidence the card teaches, in a recognizably different situation or asking a
  different decision. Acceptable.
- NONE: everything else, including definition questions with no scene. Using a card's defining evidence alone is not a copy.

How it was done: questions were judged in seven parallel parts (1.2 in two, 1.4 in three), each by a reader who read
the whole objective section of the chapter and every question of its part (stem, bullets, artifact, ask, options with
the key). Option "why" texts were not part of the judgment. Three COPY rows were spot-checked against the chapter and the
source question (i1-1-172e8ab8.8, i1-3-d3624c41.2, i1-4-c5a77381.2): all three hold. The other rows are each reader's
verdict and were not re-judged by a second reader. Rows marked (borderline) have a clear retold scene but one detail a second
reader could call CLOSE; under the rule as written they still fail.

Limits: the reader of the first third of 1.4 compared its questions with the chapter's first 619 lines of section 1.4
(every card those questions came from is inside them) but not with the later cards' scenarios (hashing onward). In 1.2,
Zero Trust component questions that only restate the chapter's one-sentence defining clue in a thin scene were judged
CLOSE; i1-2-2ba8977f.2 stayed COPY because it is the chapter's own question almost word for word. Questions that reuse a
chapter artifact but ask a different decision (i1-2-479731d1.8, i1-2-11f54fd8.8) were judged CLOSE.

## Summary

| Objective | Questions | COPY | of which borderline | CLOSE | NONE |
|---|---|---|---|---|---|
| 1.1 | 120 | 21 | 8 | 43 | 56 |
| 1.2 | 360 | 50 | 26 | 101 | 209 |
| 1.3 | 210 | 25 | 14 | 58 | 127 |
| 1.4 | 464 | 56 | 13 | 92 | 316 |
| Total | 1154 | 152 | 61 | 294 | 708 |

## 1.1 COPY (21)

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i1-1-7215172d.5 | L2 | Managerial controls: "a policy line "All laptops storing customer data must use full-disk encryption" is managerial (category) and directive (type). The encryption itself, once turned on, is a separate technical control." | Policy line becomes a retailer's standard; same laptops, same encryption turned on, same managerial-then-technical split asked |
| i1-1-172e8ab8.5 (borderline) | L2 | Technical controls: "a host firewall rule such as `deny inbound tcp any -> 10.0.5.20 port 3389` is a technical, preventive control" and "A written firewall policy is managerial, while the firewall applying it is technical." | Port 3389 rule becomes "blocks remote desktop"; same rule written once, firewall applies it, technical |
| i1-1-172e8ab8.7 | L2 | Categories compared, worked mini-example: ""VPN gateway rejects a revoked user certificate" (technical, preventive)." | Same VPN gateway refusing a revoked certificate; user certificate becomes device certificate; same category answer |
| i1-1-172e8ab8.8 | L2 | Preventive controls: "web server rule `allow tcp any -> 10.0.8.10:443; deny ip any -> 10.0.8.10` is a preventive technical control" | Same permit-443 then deny-all pair to one host, only the address changed; asks the category the example names |
| i1-1-867b6c50.2 (borderline) | L1 | Categories compared: "A clue lists "a clean desk policy, a shredder in every office and a cleaning crew that checks desks at night." The policy is managerial, the shredder physical, the nightly check operational." | Cleaning crew at night becomes a supervisor at end of shift; same desk check for left papers, same operational answer |
| i1-1-867b6c50.4 (borderline) | L1 | Technical controls, Common confusions: "A person reviewing firewall logs each morning is operational, even though the logs come from a technical control." | Firewall logs become login records; same person reviewing logs each morning, same operational answer and same "logs come from systems" reasoning |
| i1-1-17eb1a96.2 | L1 | Physical controls: "A clue says "concrete posts were installed in front of the lobby glass." The answer for the category is physical" | Concrete posts before lobby glass become steel posts before ticket office windows; same vehicle-stopping posts, same category asked |
| i1-1-e1ccd45a.5 | L2 | Preventive controls: "A clue says "after five wrong passwords, the account is locked for 30 minutes." The answer is preventive" | Same five wrong passwords and lockout, set on a clinic booking system; same type asked |
| i1-1-e1ccd45a.8 | L2 | Preventive controls: "web server rule `allow tcp any -> 10.0.8.10:443; deny ip any -> 10.0.8.10` is a preventive technical control" | Port 443 becomes 25, web server becomes mail server; same permit one port then deny ip any pair, preventive |
| i1-1-88dabb74.2 | L1 | Deterrent controls: "A clue says "every login screen shows a notice that activity is monitored and unauthorized use is subject to criminal penalties." The answer is deterrent. Preventive is the closest wrong answer and fails because the banner does not stop anyone from logging in." | Criminal penalties become dismissal; same notice on every login screen, same "can still sign in" clue |
| i1-1-88dabb74.8 | L2 | Deterrent controls: same login screen notice scenario ("activity is monitored and unauthorized use is subject to criminal penalties") | Same banner told as an artifact: sessions logged, misuse referred for prosecution, press Enter to continue |
| i1-1-88dabb74.5 | L2 | Control types compared: "A clue says "a sign at the data center door reads: Cameras in use, trespassers will be prosecuted." The best answer is deterrent; directive would fit "Authorized staff only"" | Same sign on a data center door naming a legal consequence ("reported to the police"), same deterrent vs directive choice |
| i1-1-3ded6b7b.8 | L2 | Detective controls: "SIEM alert `5 failed logins for admin from 198.51.100.7 in 60 s, then 1 success` is a detective control at work; locking the account afterwards would be a corrective step." | Same failed-then-success pattern on admin from one address firing an alert rule; explanation repeats the corrective follow-up |
| i1-1-02a955cb.2 (borderline) | L1 | Corrective controls: "A clue says "after the ransomware outbreak, the team rebuilt the file server and restored last night's backup." The answer is corrective. Compensating is the closest wrong answer" | Ransomware becomes malware wiping a database, last night's backup becomes Monday's copy; same restore after attack, compensating among distractors |
| i1-1-02a955cb.8 | L2 | Corrective controls: "after the ransomware outbreak, the team rebuilt the file server and restored last night's backup." | Ransom note on shared drive, drive restored from the 02:00 snapshot; same ransomware-then-overnight-backup restore, told as a log |
| i1-1-e28fd41b.2 | L1 | Compensating controls: "the lab's imaging machine runs an old operating system that cannot be patched, so it was moved to an isolated VLAN reachable only from one workstation." (and the exception record "allow list of two IP addresses") | Imaging machine becomes traffic signal controller; cannot be patched, isolated so only two engineering laptops reach it; same answer |
| i1-1-e28fd41b.3 (borderline) | L2 | Compensating controls, Examples: "adding extra logging and review where separation of duties is impossible in a two-person office" | Same two-person office that cannot separate duties, extra review stands in; only the trade named |
| i1-1-e28fd41b.5 (borderline) | L2 | Compensating controls, Examples: "requiring a jump server with MFA for a system that cannot support MFA itself" | Jump server becomes "gateway server"; same old app without MFA reached only through an MFA gateway |
| i1-1-55fcb3b6.2 (borderline) | L1 | Deterrent controls, Common confusions: "a directive control tells people what to do ("Authorized personnel only"), a deterrent warns of what happens if they do not" | "Authorized personnel only" becomes "Lab staff only beyond this point" on a door sign; same directive answer with deterrent as the foil |
| i1-1-55fcb3b6.4 (borderline) | L2 | Directive controls, Common confusions: "Directive vs deterrent: directive instructs ("Authorized personnel only"), deterrent warns of consequences ("Violators will be prosecuted")." | Same two-sign pair: "drivers only" instruction and "Violators will be fined"; asks which is directive |
| i1-1-55fcb3b6.5 | L2 | Directive controls: "A clue says "new hires sign a document agreeing not to install unapproved software." The answer is directive ... an application allow list would be the preventive version." | Signed document becomes an acceptable use policy forbidding unapproved apps, plus the allow list tool; same directive answer and same preventive contrast |

## 1.2 COPY (50)

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i1-2-dddf60a9.5 (borderline) | L2 | CIA triad worked mini-example: "Customer list emailed to a personal account \| Confidentiality" | customer list became a salary spreadsheet; still a list emailed to an outside personal account, keyed confidentiality, with "not changed, systems up" ruling out the other legs |
| i1-2-b6050128.2 (borderline) | L1 | Non-repudiation: "a manager claims she never approved a payment; the company must prove she did. The answer is a digital signature on the approval" | approval of a payment became sending a quote; same denial, same need to prove it to others, same digital signature answer |
| i1-2-b6050128.8 (borderline) | L2 | Non-repudiation example: "an email signed with the sender's certificate shows in the mail client as \"Signed by: a.rivera@example.org, verified\"" | same signed email status lines with a new address and an added "Encryption: none" line; asks what it provides (non-repudiation) |
| i1-2-0a8d33e2.3 (borderline) | L1 | AAA common confusions: "a contractor may log in successfully and still be denied the finance share" | contractor became a visiting researcher, finance share became the grants database; logs in, refused, authorization |
| i1-2-f3ff4328.3 | L1 | Authenticating people: "users enter a password and then answer a question about their first pet. The answer is single-factor authentication" | first pet became first school; password then a personal question, single-factor |
| i1-2-bcae1bd8.3 (borderline) | L1 | Authenticating systems: "only laptops issued by the company may join the corporate wireless network, even with valid user passwords" (and "a stolen user password typed on a personal laptop should not reach internal systems") | wireless network became back-office apps and a phone prompt was added; same "company devices only, even with valid credentials", device certificates |
| i1-2-bcae1bd8.4 | L2 | Authenticating systems: "only laptops issued by the company may join the corporate wireless network ... MAC address filtering is the closest wrong answer and fails because a MAC address can be spoofed" | laptops became tablets; same owned-devices-only wireless network, with the MAC spoof written into the requirement; device certificates |
| i1-2-bcae1bd8.8 | L2 | Authenticating systems example: "`Subject: CN=LT-04412.corp.example.org`, `Issuer: CN=Example Corp Device CA`, `Extended key usage: Client Authentication`, private key marked non-exportable in the TPM" | same four certificate lines with the host and CA renamed; asks what it is used for |
| i1-2-218c54fb.4 | L2 | Authorization models: "permissions are assigned to job functions such as nurse and pharmacist, and staff inherit them by job. The answer is role-based access control" | nurse and pharmacist became welding supervisor and quality inspector; nothing else changed |
| i1-2-218c54fb.5 | L2 | Authorization models: "with 2,000 users and 500 shares, nobody can say who has what. With roles, a new accountant gets the \"Accounts Payable\" role" | 2,000 users and 500 shares became 1,200 users and 300 shares; same "nobody can say", fix is roles |
| i1-2-ffabbe55.6 (borderline) | L2 | Gap analysis: "before seeking ISO/IEC 27001 certification, the company compares its current controls with the standard's requirements to see what is missing" (and "often done before an audit to prepare") | certification became an external audit; same compare-with-the-standard-before-the-assessment sequence, gap analysis |
| i1-2-11f54fd8.4 (borderline) | L2 | Zero Trust architecture: "a user who already logged in to the corporate VPN must still be re-authorized, with device health checked, before opening the HR application. The answer is Zero Trust" | HR app became every app; same "already on the VPN, still check identity and device per request", Zero Trust |
| i1-2-d7797bd7.5 (borderline) | L2 | Control vs data plane example: "a gateway in front of a payroll server (PEP, data plane) receives `allow session 7f3a ...` from the policy administrator (control plane)" | payroll server became the cargo app; same gateway receiving an allow-session instruction, asks the same plane placement |
| i1-2-b7e50561.2 (borderline) | L1 | Adaptive identity: "a sign-in from a new country at an unusual hour triggers an extra verification step" (and "suspicious from an unknown device abroad at 03:00") | new country became a hotel network with an unfamiliar laptop at 3 a.m.; same extra MFA step, adaptive identity |
| i1-2-b7e50561.4 (borderline) | L2 | Adaptive identity example: "policy table: `risk low: allow` / `risk medium: require MFA` / `risk high: block and alert`" | the example table told as a requirement (low/medium/high, medium MFA, high blocked); asks the concept |
| i1-2-380bde66.2 (borderline) | L1 | Threat scope reduction example: "before: `contractor-vpn -> 10.0.0.0/8 any`. After: `contractor-vpn -> 10.20.4.15:443 only, session 8h`" | the before/after told in prose: full network over the VPN reduced to one app; contractors became warehouse supervisors |
| i1-2-380bde66.3 | L1 | Threat scope reduction: "If a phished sales account can reach only the CRM for its own region, the incident is small" (and the scenario "the attacker could reach only the single project server") | sales account and regional CRM became an order clerk and the regional order app; phished, reach limited to one app |
| i1-2-380bde66.8 | L2 | Threat scope reduction example: "before: `contractor-vpn -> 10.0.0.0/8 any`. After: `contractor-vpn -> 10.20.4.15:443 only, session 8h`. The same stolen credential now reaches one service" | same rule rewrite (any range and port to one host, 443, 8 hours) for vendors; keyed "less reach for a stolen vendor login" |
| i1-2-479731d1.2 (borderline) | L1 | Policy-driven access control: "access to the finance app is allowed only for the Finance role, from compliant company devices, during business hours, as defined in a central rule set" | finance became loan officers, business hours became weekdays; same role + managed device + time rule |
| i1-2-2ba8977f.2 (borderline) | L1 | Policy Administrator: "after access is approved, which component issues the session token and instructs the gateway to allow the connection?" | the chapter's question nearly word for word with a bank teller added |
| i1-2-2ba8977f.8 | L2 | Policy Administrator example: "`open session id=c19e subject=pnair resource=git.corp:443 ttl=3600 token=...`, followed an hour later by `close session id=c19e`" | same open/close pair with ttl=3600 an hour apart, new id, subject and host; asks which component sent it |
| i1-2-d12236b3.8 | L2 | Policy Engine example: "`req=88213 subject=pnair device=LT-2290 cdm=patched threat=none policy=eng-git-rw trust=0.91 decision=GRANT`" | same log with req, subject, device, policy and trust value changed; asks which component decided |
| i1-2-0b9395bf.3 (borderline) | L1 | Implicit trust zones: "after passing the gateway, a workstation could freely reach every server in the data center segment; the architects want to fix this in line with Zero Trust" | data center became a plant; same any-device-past-the-gateway reaches every server, answer is shrink the zone |
| i1-2-0b9395bf.4 | L2 | Implicit trust zones: "after passing the gateway, a workstation could freely reach every server in the data center segment ... The answer is to shrink the implicit trust zone by placing enforcement points in front of each server" | data center segment became a 40-server segment at a data center provider; same fix "in line with Zero Trust", same answer |
| i1-2-0b9395bf.8 | L2 | Implicit trust zones example: "before: one PEP in front of `10.30.0.0/16`, every server trusted after it. After: one PEP per application (`hr-app`, `payroll`, `git`)" | same before/after with the same three apps (hr-app, payroll, source code); only the address range changed |
| i1-2-b241c9e1.2 (borderline) | L1 | Subject and system: "a backup service calling an API is a subject" and example "`subject=svc-backup (service account) ... resource=storage-api action=write`" | same backup service account writing to a storage interface, asks its role (subject) |
| i1-2-b241c9e1.4 (borderline) | L2 | Subject and system: "a valid employee account requesting access from a personal tablet with an outdated operating system is given read-only access to email only" | personal tablet became a personal phone, email became a quote app, a managed-laptop contrast added; same valid account + personal device = read-only |
| i1-2-b241c9e1.8 | L2 | Subject and system example: "`subject=svc-backup (service account) system=srv-bk-02 (managed, patched) resource=storage-api action=write`" | same record (service account, managed and patched host, API write) with names changed; asks what was evaluated with the account |
| i1-2-2dbfd6d2.8 | L2 | Policy Enforcement Point example: "`PEP gw-hr-01 session c22b subject=ttan action=terminate reason=PA_revoke device_noncompliant`" | same terminate line with the same reason, gateway and session renamed; asks which component wrote it |
| i1-2-4464ac34.2 | L1 | Bollards: "the company wants to keep vehicles from reaching the glass entrance while still letting staff walk in freely." The answer is bollards. A fence is the closest wrong answer | Company entrance becomes a garden center greenhouse front; same glass front, same "walk in freely" clue, same answer, chain-link barrier as the rival |
| i1-2-a47c7ca5.2 | L1 | Access control vestibule: "auditors observed staff letting others through the data center door behind them; management wants entry limited to one authorized person at a time." ... More cameras is the closest wrong answer | Data center becomes a genetics lab; staff holding the secure door for coworkers, each person checked alone, camera as the rival |
| i1-2-a47c7ca5.7 | L2 | Access control vestibule example: "`outer_door.open allowed only if inner_door.closed AND vestibule.occupancy == 0`; `inner_door.unlock only if badge.valid AND occupancy == 1`" | Same interlock rule set reworded (outer unlock when inner closed, inner unlock when outer closed and badge valid, occupancy 1); only key names changed |
| i1-2-bbe3e8cc.6 | L2 | Fencing: "clearly mark the edge of the campus, keep casual visitors out, and still let cameras see the grounds from outside the boundary." The answer is a transparent fence (such as chain link). An opaque wall is the closest wrong answer | Campus becomes a water treatment plant, cameras become tower guards; keep people out plus see beyond the barrier, chain link keyed, solid wall as rival |
| i1-2-bbe3e8cc.7 (borderline) | L2 | Fencing example: "perimeter spec: "2.4 m anti-climb mesh fence with topping, two gated entrances with badge readers, cameras every 50 m covering the fence line, lighting on the inside face."" | Same four-part perimeter spec with numbers changed (3 m mesh, barbed tape, inside-face lights every 25 m, cameras on the boundary, two badge gates); asks which line is the fence |
| i1-2-0b16de98.7 | L2 | Video surveillance example: "event list: `02:14:07 cam-07 motion zone=loading-dock`, `02:14:09 cam-07 object=person`, `02:14:30 alert sent to on-call guard` with a clip saved under the case number" | Same three-line camera event list (motion zone, object=person, clip under a case number); only times, camera number and zone changed |
| i1-2-7daeebda.3 (borderline) | L1 | Access badges: "the company must be able to remove one former employee's access to every door immediately ... Changing door locks is the closest wrong answer" | Former employee becomes a departing contractor; remove access to every door at once, re-keying locks as the rival; asks the action (disable badge) rather than the control |
| i1-2-1d27ddab.2 | L1 | Security lighting: "cameras cover the rear parking lot, but footage after dark is too poor to identify anyone." The answer is improving security lighting in the lot. Adding more cameras is the closest wrong answer | Rear parking lot becomes a rear yard; night footage too dark to identify anyone, lighting keyed, more cameras of the same model as rival |
| i1-2-92e8e207.6 (borderline) | L2 | Infrared sensors: "detect a person walking across a dark storage room by their body heat, without detecting movement in the corridor behind the glass wall" and Ultrasonic sensors: "must not react to people walking past the room's glass door" (decision path step 2: "PIR or ultrasonic, not microwave") | Pharmacy dispensary with a glass wall onto a shop floor; motion inside, people outside must not trigger; keys PIR and ultrasonic with microwave as rival, the two chapter scenes merged |
| i1-2-b1e0e898.7 (borderline) | L2 | Infrared sensors example: "alarm panel event: `zone 4 PIR storeroom ACTIVE 01:12:55`, `zone 4 restored 01:13:20`; with the system armed, this triggers a dispatch." | Same panel history (PIR storeroom alarm, return to normal, dispatch sent); only zone number and times changed |
| i1-2-1227072e.3 | L1 | Pressure sensors: "a museum wants an alarm when anyone steps on the floor directly in front of a display case, but not when people walk elsewhere in the hall." The answer is a pressure sensor (mat). An infrared sensor is the closest wrong answer | Museum display case becomes a stair landing at a brokerage; alarm only at the exact spot, not elsewhere on the floor; pressure keyed, infrared and other motion sensors as rivals |
| i1-2-cd158454.3 (borderline) | L1 | Physical sensors compared: "the alarm keeps going off at night because the sensor detects people in the hallway outside the office's glass wall." The likely fault is a microwave sensor | Glass wall becomes a drywall partition, hallway becomes the next room with cleaners; night false alarms from people beyond the wall, microwave keyed |
| i1-2-cd158454.6 (borderline) | L2 | Microwave sensors: "a large open warehouse needs motion detection over its whole floor area, including movement behind thin plywood partitions." The answer is a microwave sensor | Warehouse becomes three packing bays; one sensor must cover movement behind thin wooden partitions; microwave keyed, pressure among rivals |
| i1-2-cd158454.7 (borderline) | L2 | Microwave sensors example: "installer note: "Microwave unit MW-3 range reduced from 25 m to 15 m and aimed away from the steel loading door to stop wind-driven false alarms."" with Physical sensors compared: "replacing it with PIR or ultrasonic (or reducing range and re-aiming) fixes it" | Same installer note shape (MW-2, range reduced 30 m to 18 m, re-aimed away from the glass office front); asked cause is the comparison scenario's motion beyond the room |
| i1-2-16c4c6d2.7 | L2 | Honeypot example: "alert: `honeypot db-fin-07: SSH login attempt from 10.4.12.33 user=root (3 tries)`. Since nobody should ever connect to db-fin-07, host 10.4.12.33 is investigated at once." | Decoy DB login attempt by admin from one address; asks why investigate the address at once, answer is the example's own reason; names and address changed |
| i1-2-16c4c6d2.8 (borderline) | L2 | Honeytoken: "fake cloud access keys were placed in an internal code repository; an alert fired when someone tried to use one from an overseas IP address." | Keyed line is a fake cloud key sign-in from an outside address; the other lines retell the honeypot, honeyfile and honeynet scenes; a montage of chapter scenes |
| i1-2-36635eb8.2 | L1 | Honeynet: "researchers want to observe how an intruder moves from a web server to a database server and then to a domain controller, without risking real systems." The answer is a honeynet. A single honeypot is the closest wrong answer | Web, database, domain controller become mail, payroll, backup; researchers, three-hop movement, no real systems at risk, honeypot rival all kept |
| i1-2-36635eb8.7 | L2 | Honeynet example: "honeynet design: `decoy-web01 -> decoy-app01 -> decoy-dc01`, all on an isolated segment with no route to production, full packet capture and command logging on every decoy." | Same three-line design (decoy path of three hosts, isolated segment with no route to production, full packets and commands on every decoy); only host names changed |
| i1-2-2b388cf0.2 (borderline) | L1 | Honeyfile: "an alert fired when someone opened a spreadsheet named 'admin_passwords' on a file share; the spreadsheet contains no real passwords." The answer is a honeyfile. Honeytoken is the closest wrong answer | Tempting spreadsheet ("board-salaries", like the card's "salary-review-2026") on a share, fake contents, alert on opening, honeytoken as rival |
| i1-2-2b388cf0.7 (borderline) | L2 | Honeyfile example: "file server audit event: `\\fs02\it\admin_passwords.xlsx opened by CORP\svc-print from 10.9.3.41`." | Same file server audit entry: a decoy .xlsx opened by svc-print from one address; asks which mechanism recorded it, which the example labels (file server audit) |
| i1-2-1d176e79.5 | L2 | Deception compared: "the security team wants to know if their customer database is ever stolen and sold, even if the theft is never noticed internally." The answer is honeytokens | Customer database becomes employee records; learn of theft that is unnoticed inside and surfaces elsewhere; honeytoken keyed |

## 1.3 COPY (25)

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i1-3-33e7c006.5 (borderline) | L2 | Approval process (CAB), Example: "CHG-4471 approved with condition: security team to monitor api-gw logs for 48 h after change." | API gateway becomes a remote access gateway and 48 h becomes two weeks; same board decision (approve on condition the security team watches the gateway logs) and the asked answer is the example's own label |
| i1-3-33e7c006.8 (borderline) | L2 | Approval process (CAB), Example: "CAB minutes: `CHG-4471 approved with condition: ... CHG-4480 deferred: no backout plan provided.`" | Change board minutes artifact with one request deferred for lacking an undo plan and another approved; only the change names change, and the ask (which step produced these decisions) is answered by recognizing the example's minutes |
| i1-3-73536b57.2 (borderline) | L1 | Ownership, Scenario: "the HR department asks IT to upgrade the payroll application; HR is accountable for the change and must be told of any delay." | HR/payroll becomes call center/call recording; a business head asks IT to upgrade an application and answers for the outcome while IT installs; same deciding clue (accountability) and answer (owner) |
| i1-3-73536b57.4 | L2 | Ownership, Scenario: "the HR department asks IT to upgrade the payroll application; HR is accountable for the change ... Stakeholders is the closest wrong answer and fails because the clue stresses accountability, not merely being affected." | Finance director asks IT to replace the expense system, her department uses it, she answers for the outcome; same scene, same clue and the same stakeholders-vs-owner trap the chapter rebuts |
| i1-3-d1b328e1.3 (borderline) | L1 | Stakeholders, Scenario: "IT patched the inventory server; the next morning the warehouse could not print shipping labels because nobody told them about the downtime or the new printer driver. ... Approval process is the closest wrong answer" | Overnight update to the order system; next morning the packing team is thrown by a moved label reprint button because nobody told them; same sequence (IT change, warehouse/packing labels next morning, not told), same answer and approval distractor |
| i1-3-d1b328e1.4 | L2 | Stakeholders, Why it matters: "Updating a shared database may change reports used by finance, sales and an outside partner." | New layout for a shared customer database whose reports are used by sales, finance and an outside agency; the mini-example retold with "partner" renamed "agency" |
| i1-3-d3624c41.2 | L1 | Test results, Scenario: "before installing the new VPN client on 3,000 laptops, the team installs it on ten lab machines and confirms users can still connect and that the client logs to the SIEM. ... Impact analysis is the closest wrong answer" | VPN client on 3,000 laptops becomes an antivirus engine on 2,000 terminals, ten lab machines become six lab terminals, and the checks become sales and receipts; same answer and distractor |
| i1-3-f9c862ac.4 | L2 | Backout plan, Scenario: "the database upgrade failed halfway; the team restored the snapshot taken just before the change and the application worked again within 20 minutes. ... Disaster recovery is the closest wrong answer" | Database change fails halfway, snapshot from just before the change restored, back in fifteen minutes, disaster recovery as the trap; only the minutes and business change |
| i1-3-8e31ede5.3 (borderline) | L1 | Maintenance window, Example: "Change freeze: Nov 20 to Jan 5 (peak season), emergency changes only" | Blocks all non-emergency web store changes Dec 1 to Jan 2, the busiest weeks; the example's policy line with dates shifted, asked for its own label |
| i1-3-8e31ede5.7 | L2 | Maintenance window, Why it matters: "the same change can be harmless at 02:00 on Sunday and costly at 10:00 on Monday." | Request at 10:00 Monday turned down for 02:00 Sunday with identical work and risk; the chapter's mini-example with the very same times |
| i1-3-388470f9.2 | L1 | SOP, Scenario: "a new technician performs certificate renewals exactly like senior staff by following a documented step-by-step checklist." | New technician adds user accounts exactly as senior staff do by following a numbered written checklist; only the task changed |
| i1-3-e75812c9.3 (borderline) | L1 | Allow lists, Scenario: "after an approved upgrade, the accounting application will not start; logs show the application control tool blocked the new executable" and Why it matters: "an unreviewed edit (allowing "any" to fix a broken app) can quietly remove protection." | Approved update blocked by the application control tool, technician widens the rule to every program in the folder to fix it; asks the risk the chapter names (edit opens access) |
| i1-3-e75812c9.8 | L2 | Allow lists, Scenario: "after an approved upgrade, the accounting application will not start; logs show the application control tool blocked the new executable." (Example: "replacing the old `allow hash=9f2c...` for version 12.3") | Morning after an approved upgrade nobody can open the app; log shows the application control tool blocking the new version because the hash changed; same scene told as a log, same answer |
| i1-3-32194154.3 (borderline) | L1 | Restricted activities, Scenario: "while installing an approved patch, a technician also changed the server's DNS settings to fix a problem he noticed ... Backout plan is the closest wrong answer" | During an approved firmware upgrade the engineer also turns off a feature he spotted; same helpful extra fix inside approved work, same answer and backout distractor; only the failure afterward is dropped |
| i1-3-14ab29d1.7 | L2 | Downtime, Example: "`Node A drained 22:00, patched, returned 22:20; Node B drained 22:20, patched, returned 22:40. Expected customer-facing downtime: none.`" | Load balancer log: webA drained 22:00, back 22:14; webB drained 22:15, back 22:29; asks customer-facing outage (0); the worked example with minutes changed |
| i1-3-c5ebe818.6 (borderline) | L2 | Service restart, How it is handled: "Restart in the right order when services depend on each other (database before application service)." | Database engine and a dependent job daemon; asks the restart order, answer database first; the chapter's own example of the rule |
| i1-3-b51cf78e.3 (borderline) | L1 | Application restart, Scenario: "the update to the desktop accounting program takes effect only after users close and reopen it, and unsaved work will be lost. ... Service restart is the closest wrong answer" | Update to the email client takes effect after staff close and reopen it and unsaved drafts are lost; same clue, answer and distractor, program renamed |
| i1-3-b51cf78e.7 | L2 | Application restart, Example: "`The spreadsheet add-in update installs at 18:00. Save your work; the program will close and reopen automatically. Expected interruption: 2 minutes.`" | Notice: ledger program installs an update at 18:00, closes on its own, save first, reopens in about 3 minutes; the example notice reworded |
| i1-3-734d6e30.5 (borderline) | L2 | Legacy applications, Scenario: "a company disabled an old encryption protocol across its network; the next day a 15-year-old inventory system could no longer talk to its database." | Print server modernized; the next day a 1990s unsupported program cannot print because it only speaks the old protocol; same modernize-then-old-system-breaks sequence and age clue |
| i1-3-ad3cfe62.5 (borderline) | L2 | Dependencies, Scenario: "upgrading the directory service required the email server and the VPN to be restarted, because both rely on it for authentication. ... Service restart is the closest wrong answer" | Message queue server moved; two systems that send through it must restart; asks why (dependencies) with service restart as the trap; component names changed |
| i1-3-a44608df.4 (borderline) | L2 | Updating diagrams, Scenario: "the team isolated the wrong network segment because the network map did not show a link added during a project six months ago. ... Version control is the closest wrong answer and fails because the diagram was never revised at all; there was no newer version to find." | During an outage the drawing in the repository is two years old, links added since, never revised; same clue and same version control rebuttal |
| i1-3-827980ed.2 (borderline) | L1 | Updating policies and procedures, Scenario: "after the company moved from on-site backups to a cloud backup service, the restore instructions still told staff to fetch tapes from the safe. ... Updating diagrams is the closest wrong answer" | Move from an on-site time clock server to a cloud service; the checklist still says export from the old server; same on-site-to-cloud move, stale instructions, same answer and distractor |
| i1-3-827980ed.7 | L2 | Updating policies and procedures, Why it matters: "An incident runbook pointing at a decommissioned logging server costs precious time." | Incident runbook names a retired log server; asks the risk (responders lose time); the mini-example made into an artifact |
| i1-3-1ff9c96c.3 (borderline) | L1 | Version control, Why it matters: "a running configuration that differs from the last approved version is a warning sign." | Router running configuration compared with the last approved copy shows unrecorded lines; asks which practice made it possible; the chapter's mini-example |
| i1-3-1ff9c96c.7 | L2 | Version control, Example: "`git log --oneline fw-edge.conf` shows `a41c9e2 CHG-4471 allow partner range to api-gw`; `git diff 7be02d1 a41c9e2` shows the single added rule; `git revert a41c9e2` restores the earlier configuration." | Same git log / git diff on a firewall file with a CHG-tagged commit adding one allow rule, asks which commit to revert; hashes and rule changed |

## 1.4 COPY (56)

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i1-4-a61cad69.2 | L1 | PKI: "a company wants every laptop, server and employee to have a verifiable digital identity it can issue and revoke centrally." | Company becomes a vet clinic chain; every server and laptop gets a certificate the company itself signs, cancelled from one central place; same answer (PKI with internal CA). |
| i1-4-0208d295.2 (borderline) | L1 | Public key and private key: "Dana wants only Omar to be able to read a file she sends." | Dana and Omar become a clerk and a supplier's manager, file becomes a price sheet; same "only X can read what I send" decision, same key (recipient's public key). |
| i1-4-6f2d42bd.2 (borderline) | L1 | Key escrow: "an employee left the company and her encrypted project files must still be opened." | Departure becomes a long injury leave; the absent employee's encrypted files must be opened, answer key escrow. |
| i1-4-6f2d42bd.4 | L2 | Key escrow: "an employee left the company and her encrypted project files must still be opened ... Certificate revocation is the closest wrong answer and fails because revoking stops future trust in the certificate but does nothing to decrypt existing files." | Departed employee, certificate revoked, archived files still unreadable, answer escrow; the chapter's scenario plus its revocation rebuttal told as events. |
| i1-4-6f2d42bd.8 | L2 | Key escrow example: "escrow log: `2026-10-12 key recovery for user kpatel encryption cert serial 4A:19 approved by: HR director, security officer; released to: IT recovery agent; reason: employee departure`." | Same log fields in the same order (recover key, user, cert serial, two approvers, released to recovery agent, reason); only user, serial, approvers and reason changed; asks what it records. |
| i1-4-e6e8fe7f.7 | L2 | Encryption vs hashing vs encoding: "a developer stored API passwords in a configuration file as Base64 and called them encrypted." | API passwords become service passwords; same config file, Base64, labelled encrypted, same finding (no key, anyone can decode). |
| i1-4-415b3a42.9 | L2 | Encryption levels compared: "a stolen backup of the customer database must be useless, and separately the card number field must be unreadable to support staff who query the live database." | Customer database becomes subscriber database, card number field becomes security answers, support staff become call center agents; same two answers (database + record). |
| i1-4-75d0df84.4 | L2 | FDE: "sales staff carry laptops with customer data; the company must make sure a stolen laptop exposes nothing ... File encryption is the closest wrong answer and fails because users would have to remember to encrypt each file" | Sales staff become real estate agents; lost laptop, protection must not depend on users remembering per-file protection; answer FDE with file encryption as decoy. |
| i1-4-75d0df84.8 | L2 | FDE example: "laptop build standard: `OS drive: encrypted, protector = TPM plus startup PIN; recovery key backed up to the directory; encryption verified before the device is handed to the user`." | Same laptop build standard (OS drive encrypted, TPM + startup PIN, recovery key in the directory) with two lines added; asks the level. |
| i1-4-959d0133.8 (borderline) | L2 | Partition and volume example: "disk layout: `Disk 0: Partition 1 EFI (clear), Partition 2 OS (clear), Partition 3 DATA (encrypted)` is partition-level; `Volume D: spanning Disk 1 + Disk 2 (encrypted)` is volume-level." | Same Disk 0 clear sections plus encrypted section 3 and a volume spanning Disk 1 + Disk 2; a database line added; asks which is partition. |
| i1-4-c5a77381.2 | L1 | File encryption: "several staff share one workstation, and only the HR officer may open the salary spreadsheet stored on it." | HR officer becomes pharmacy manager, salary sheet becomes audit spreadsheet; same shared workstation, same answer with FDE as decoy. |
| i1-4-6b4f11cb.2 | L1 | Partition and volume: "a file server has storage spread over four disks presented as a single drive letter; only that logical drive must be encrypted." | Four disks become three; same file server, one drive letter, only it encrypted; answer volume with partition decoy. |
| i1-4-79e80afb.6 | L2 | Database encryption: "auditors require that if the database server's backup tapes are stolen, the data on them is unreadable, with no application changes." | Auditors become a CISO, stolen tapes become a backup lost in shipping; same clues (backups unreadable, no application change), record encryption decoy. |
| i1-4-79e80afb.8 | L2 | Database encryption example: "`CREATE DATABASE ENCRYPTION KEY WITH ALGORITHM = AES_256 ENCRYPTION BY SERVER CERTIFICATE MyServerCert;` then `ALTER DATABASE Sales SET ENCRYPTION ON;`." | Same statements with the certificate and database names changed (plus the CREATE CERTIFICATE line); asks what they encrypt. |
| i1-4-b7ab40d7.2 | L1 | Record encryption: "only the Social Security number column must be protected so that even database administrators cannot read it, while names and cities stay searchable." | SSN becomes tax ID, DBAs become staff who query, cities become schools; same answer with database encryption decoy. |
| i1-4-b7ab40d7.8 | L2 | Record encryption example: "table as seen by a DBA: `id=1041 \| name=R. Alvarez \| city=Tucson \| ssn=0x8F3A...C21E (ciphertext)`." | Same DBA query view (id, name, city Tucson kept, one hex ciphertext column); only the column and values changed; asks what explains it. |
| i1-4-bc32a6d5.2 | L1 | Transport encryption: "users at coffee shops submit orders to the company's web application; an attacker on the same Wi-Fi must not be able to read them." | Coffee shops become public hotspots, orders become delivery addresses; same attacker on the same network, answer transport encryption with database decoy. |
| i1-4-f0f88c9f.2 | L1 | Asymmetric encryption: "two companies with no prior contact need to set up encrypted communication over the internet without sending a shared secret by courier." | Companies become labs, courier becomes mail; same no-prior-contact, no-shared-secret clue; answer asymmetric with symmetric decoy. |
| i1-4-ebd23241.2 | L1 | Symmetric encryption: "a backup system must encrypt several terabytes every night as quickly as possible." | Several terabytes nightly becomes 40 TB weekly; same "as quickly as possible" bulk job, asymmetric decoy. |
| i1-4-ebd23241.8 (borderline) | L2 | Symmetric encryption example: "`AES-256 key K` encrypts a backup file; the same `K`, stored in a key management system, decrypts it during a restore." | Backup encrypt and restore decrypt with the same stored AES-256 key, told as two job lines; asks the kind. |
| i1-4-75941be9.2 (borderline) | L1 | Key exchange: "two branch firewalls must build an encrypted tunnel over the internet and agree on a session key without ever transmitting that key." | Firewalls become an imaging system and a remote reading service; same agree-a-session-key-over-the-internet-without-sending-it clue, answer Diffie-Hellman. |
| i1-4-75941be9.8 (borderline) | L2 | Key exchange, Example: "handshake summary: `key exchange: ECDHE (ephemeral elliptic curve Diffie-Hellman), authentication: server certificate signature, session cipher: AES-GCM`" | the artifact is the chapter's handshake summary line for line (ECDSA, AES-128 and a "session key sent: no" line added); asks what the ECDHE line does, which the example labels |
| i1-4-1cd176a8.2 | L1 | Encryption algorithms, Scenario: "a vendor claims its product is secure because its encryption algorithm is a company secret." The right response is to prefer a public, vetted algorithm such as AES" | company secret becomes trade secret, vendor becomes a sales rep; same claim, same answer word for word |
| i1-4-1cd176a8.8 | L2 | Encryption algorithms, Example: "configuration review finding: `VPN profile uses 3DES and MD5: replace with AES-256 and SHA-256`" | a VPN config with 3des/md5 and the keyed fix "Replace 3DES and MD5 with AES and SHA-256" is the example's finding |
| i1-4-17771215.4 | L2 | Key length, Scenario: "a mobile app needs public key strength equal to RSA-3072 but with the smallest possible keys." The answer is ECC with a 256-bit key" | mobile app becomes a smart lock with little memory; same RSA-3072 benchmark, same "ECC with a 256-bit key" |
| i1-4-9c84aaa9.6 | L2 | TPM vs HSM vs KMS vs secure enclave, Scenario: "the organization wants every database encryption key rotated automatically each quarter ... Answering only "TPM" fails" | same requirement (every database encryption key rotated automatically each quarter) and the same wrong answer (TPM) to rebut; only the company changes |
| i1-4-2c8a9b3f.2 | L1 | TPM, Scenario: "a laptop's disk encryption key must be released automatically at startup, but only if the boot files have not been altered, and must be useless if the drive is moved to another computer." The answer is a TPM" | near verbatim; only the county library setting is added |
| i1-4-ca308a3c.3 | L1 | HSM, Scenario: "a certificate authority must keep its root private key in tamper-resistant hardware so the key can sign but can never be exported." The answer is an HSM" | the key that signs the company's certificates (a CA key) in a tamper-resistant device that never releases it; same scene, same answer |
| i1-4-ca308a3c.5 (borderline) | L2 | KMS, Scenario: "must rotate them yearly, restrict which services can use each, and audit every use ... An HSM alone is the closest wrong answer and fails because secure storage does not by itself provide lifecycle rotation, per-service policy and central audit" | the same three needs (rotation, per-service rules, audit of every use) with an HSM assumed to cover them; the answer is the chapter's rebuttal |
| i1-4-bcc5302a.2 | L1 | KMS, Scenario: "a company uses dozens of encryption keys across cloud storage and databases and must rotate them yearly, restrict which services can use each, and audit every use." The answer is a key management system" | storage buckets and databases, yearly replacement, named services only, every use logged; only the company changes |
| i1-4-75cb4b03.2 | L1 | Secure enclave, Scenario: "a phone must store fingerprint data and payment keys so that even malware with kernel access cannot read them." The answer is a secure enclave" | near verbatim (fingerprint templates, payment keys, malware with kernel access) |
| i1-4-75cb4b03.8 | L2 | Secure enclave, Example: "unlock flow: sensor reads a fingerprint, the enclave compares it with the stored template and answers only `match` or `no match`; on a match the enclave releases the key that unlocks the user's data" | the log is the example's four steps in order; the keyed answer "A match or no match result" is the example's punchline |
| i1-4-7f91bf9e.8 | L2 | Steganography, Example: "two copies of `beach.png` look identical, yet differ in size or hash" plus Scenario: "an employee emailed vacation photos to a personal account" | team-photo.png copy mailed to a personal address, displays identically, differs in size and hash; both chapter clues with only the file name changed |
| i1-4-27320b93.5 (borderline) | L2 | Tokenization, Scenario: "an online store wants to keep customers' cards on file for repeat purchases without storing card numbers in its own database." The answer is tokenization" | online bookstore whose order system must not hold card numbers; refunds replace repeat purchases, "nothing to decrypt" restates the encryption rebuttal |
| i1-4-95a8f79d.5 | L2 | Data masking, Scenario: "call center agents must see only the last four digits of a customer's account number on screen, while the billing system uses the full number." The answer is data masking" | agent console, last four digits of the account number, billing uses the full number; same decision, tokenization still an option |
| i1-4-95a8f79d.6 (borderline) | L2 | Data masking, Common confusions: "users who can run their own queries may infer masked values by guessing (for example filtering on a salary range)" | masked salary column, users who write their own queries, keyed risk is inferring salaries from filters; the chapter's own example |
| i1-4-6f84eadd.2 | L1 | Hashing, Scenario: "an administrator wants to confirm that a firmware image downloaded from the vendor has not been modified in transit." The answer is to compare its hash with the vendor's published hash" | router update (firmware) from the vendor, compare with the vendor's published value; only the device changes |
| i1-4-78ec4275.2 | L1 | Salting, Scenario: "after a breach, analysts notice that 300 users with the same password all have different stored hashes." The answer is salting" | 300 users become two employees, breach becomes an audit; same clue and answer |
| i1-4-34d63450.2 | L1 | Key stretching, Scenario: "the company wants each password guess against a stolen hash database to take an attacker much longer, even though the hashes are already salted." The answer is key stretching" | already salts, wants each guess against a stolen hash to cost far more time; same wording and answer |
| i1-4-ad6185df.5 | L2 | Blockchain: "several competing shipping companies need a shared record of container handoffs that none of them can secretly alter and that no single company controls" | Shipping companies become three partner hospitals, handoffs become record access; same "no single party controls" plus "changes evident" clue, same answer against a central store |
| i1-4-6739a71b.2 (borderline) | L1 | Open public ledger: "any person can download the complete transaction history of the currency and confirm a given payment took place" | A news researcher confirms a charity's crypto transfer without trusting anyone; same decision (verify one payment independently), same answer; only a costume added |
| i1-4-4b849629.2 | L1 | CA and the chain of trust: "an organization wants to limit the damage if the CA that issues its user certificates is ever compromised" ... "an offline root CA with online intermediate (issuing) CAs" | A bank's issuing server breach must not force reissuing everything; same goal, same key, same "one online root" wrong answer |
| i1-4-f292beae.3 | L1 | OCSP: "a browser must learn immediately whether one certificate has been revoked, without downloading a large list" | Card terminals must learn "within seconds" and "cannot download large files"; same two clues, same answer OCSP against CRL |
| i1-4-126fb5a6.2 | L1 | Self-signed vs third-party: "a company launches a public online store and customers must not see certificate warnings" | Online store becomes a public ticket site, customers become fans; same clue, same answer, self-signed as decoy |
| i1-4-84899d00.2 | L1 | Root of trust: "a browser accepts a site's certificate because it chains up to a certificate already installed in the operating system's trusted store" | Browser becomes a banking app, OS store becomes the phone's store; same clue, same answer, intermediate CA as decoy |
| i1-4-84899d00.3 (borderline) | L1 | Root of trust example: "Boot ROM (root of trust) verifies boot loader, which verifies the OS kernel" | Read-only chip code checks the boot loader, which checks the OS; the example's chain told as a scene, asks what the first link is |
| i1-4-a0b65131.2 | L1 | CSR: "an administrator needs a certificate for a new web server and must ensure the private key never leaves that server" | Web server becomes a provisioning server; same requirement, same answer (CSR generated on the server) |
| i1-4-a0b65131.4 (borderline) | L1 | CSR: "Having the CA generate the keys and email a bundle is the wrong approach because the private key would be exposed in transit" | A provider website generates the keys and emails the private key; the chapter's wrong approach staged as the scene, same corrective answer |
| i1-4-956c9c37.5 | L2 | Wildcard: "a company keeps adding customer portals one level under portal.example.com ... and wants one certificate to cover them all without reissuing" | Portals under portal.example.com become conference sites under events.cedar.test; same clue, same wildcard answer, SAN as decoy |
| i1-4-78a01b95.5 (borderline) | L2 | HMAC: "a server and a client app share a secret; each API request must prove it was not modified and came from the app" | Client app and API requests become sensors and readings sent to a control server; shared secret plus unaltered plus origin, same HMAC answer |
| i1-4-78a01b95.8 | L2 | HMAC example: "request header `X-Signature: HMAC-SHA256(key, "POST/orders{...}") = 4f8a...c2`; the server recomputes it and rejects the request if the values differ" | Log of POST /v2/orders with tag 4f8a1c...c2, server recomputes a different tag and rejects; even the tag value and the orders path are kept |
| i1-4-79529e36.2 | L1 | PFS: "an attacker captured a year of encrypted traffic and then stole the web server's private key, yet could not decrypt any of the recordings" | Web server becomes a remote access gateway; a year of recordings, later key theft, nothing decrypts; key length still a decoy |
| i1-4-0efce9eb.2 | L1 | SAN: "one certificate must secure example.com, www.example.com and example.net, and nothing else" | birchhome.test, www.birchhome.test and birchhome-outlet.test "and for no other names"; same shape of names, same answer, wildcard as decoy |
| i1-4-4487277e.2 | L1 | RA: "the help desk confirms each employee's identity against HR records before a smart card certificate is issued by the central system" | Help desk becomes a shipyard security office checking ID and employment record, then the central issuing system signs; same answer RA |
| i1-4-4487277e.8 | L2 | RA example: "workflow log: `request #882 from kpatel: RA check (badge + HR record) = approved by helpdesk-03; forwarded to Issuing CA 2; certificate serial 5C:22 issued`" | Same log line by line: badge + HR record approved by records-desk-02, forwarded to Issuing CA 4, serial issued; asks the approver's role |
| i1-4-87d6f423.2 | L1 | IV: "two identical files encrypted with the same AES key produce identical ciphertext, revealing that they match" | Identical files become identical birth dates under the same AES key; same fix (unique IV), longer key as decoy |

## 1.1 CLOSE (43, acceptable)

- i1-1-7215172d.2: Near the mini-example "Requirement: badge in to the data center"; here a visitor badge rule approved by a COO, a different requirement
- i1-1-7215172d.6: Contrast with the help desk call back scenario: a self-service portal replaces the person, so the decision is the reverse (technical)
- i1-1-172e8ab8.3: Encryption is a listed example; paired with an analyst report as contrast, not a chapter scene
- i1-1-3aa6b30b.3: Near the annual risk assessment scenario, but an outside firm rating threats for the board
- i1-1-3aa6b30b.4: Uses the confusion note that a risk register is managerial; museum register with board decisions, no chapter scene
- i1-1-3aa6b30b.5: Uses the "decision to require training is managerial" note; CEO funding decision, no chapter scene
- i1-1-3aa6b30b.8: Near the risk assessment/security plan scenario; a yearly program review and funding decision instead
- i1-1-867b6c50.3: Guards checking ID is a listed example; receptionists checking a visitor list and phoning the host differ
- i1-1-867b6c50.5: Near the help desk call back scenario; here an admin phones the manager to confirm an access request, different request and person
- i1-1-867b6c50.6: Training delivered is operational per the notes; hands-on phishing sessions, not the worked-method training program question
- i1-1-867b6c50.8: Near the Domain Admins weekly checklist; here firewall changes checked against tickets in a shift log
- i1-1-17eb1a96.5: Guard booth is physical per the notes; a vehicle gate barrier arm, no chapter scene
- i1-1-17eb1a96.7: Uses the confusion note "a fence is physical in category and preventive"; a wire-topped yard fence asked on both axes
- i1-1-6e4e84fd.2: Guard as several types is in the notes; hotel guard turning away and logging, different setting
- i1-1-6e4e84fd.3: Near "door held open alarm" (detective) and after-hours access; a loading dock alarm asked as type vs category
- i1-1-6e4e84fd.4: Near the cabinet sticker example; van stickers saying no cash kept, a different message
- i1-1-6e4e84fd.5: Uses the "only preventive controls has no way to know when they fail" point as a design review, no scene retold
- i1-1-6e4e84fd.6: Near the "Cameras in use" sign scenario; here the visible cameras themselves with a stated deterrence reason
- i1-1-6e4e84fd.7: Near the new hire signed-document scenario; a handbook rule on pasting customer data in chat
- i1-1-6e4e84fd.8: Near the server room "badge plus PIN, alarm, camera" example; sign, lock and sensor on an engine room
- i1-1-e1ccd45a.3: Generic firewall block; not the chapter's rule pair or port
- i1-1-e1ccd45a.4: Uses the IDS vs IPS note; an inline sensor described, no chapter scene
- i1-1-e1ccd45a.6: Uses the encryption-is-preventive note; stolen law office laptop, no chapter scene
- i1-1-88dabb74.3: Visible guard at reception is a listed example; asks the stated reason among types
- i1-1-88dabb74.4: Threat of disciplinary action is a listed example; trading password demotion clause
- i1-1-88dabb74.7: Near the login banner scenario but asks which type would have stopped the sign-in
- i1-1-3ded6b7b.4: Near the camera notes; a hidden camera, so asks why it is detective only
- i1-1-3ded6b7b.5: Uses the IDS vs IPS note; passive sensor on a traffic copy
- i1-1-3ded6b7b.6: Uses the "discovering malware is detective, removing it is corrective" note on a scheduled removal
- i1-1-3ded6b7b.7: Near the file-changed-outside-release-window scenario; config fingerprint monitoring with no release window clue
- i1-1-02a955cb.3: Uses the patching-after-exploitation note; booking site files removed and fix installed
- i1-1-02a955cb.4: Resetting a compromised password is a listed example; professor account after a forum leak
- i1-1-02a955cb.5: Near the corrective vs compensating notes; asks to split cleaning from isolation in one stem
- i1-1-02a955cb.6: Near the reimage example and incident ticket; RAT found by a scan, reinstall asked
- i1-1-02a955cb.7: Revoking a stolen certificate is a listed example; impersonated customer site
- i1-1-e28fd41b.4: Near the imaging machine scenario; machine kept fully offline with files from one checked USB drive
- i1-1-e28fd41b.6: Different substitute: locked cabinets and a logged key safe instead of badge readers barred by a lease
- i1-1-e28fd41b.7: Different substitute: monitored alarm instead of an unaffordable night guard, approved by the insurer
- i1-1-e28fd41b.8: Same exception-record format as the SCADA example, but a kiosk without encryption and different stand-ins
- i1-1-55fcb3b6.3: Screen locking is a listed example; asks directive with self-locking as the contrast
- i1-1-55fcb3b6.6: Contract clause is a listed example kind; data residency clause rather than breach reporting
- i1-1-55fcb3b6.7: Asks why a sharing policy failed; no chapter scene
- i1-1-55fcb3b6.8: Visitor sign-in sign is a listed example; a staff notice requiring escort as well

## 1.2 CLOSE (101, acceptable)

- i1-2-dddf60a9.4: near the invoice-payee scenario (changed, never disclosed = integrity), but prescriptions with no payment detail; "changed, not disclosed" is integrity's own definition
- i1-2-dddf60a9.6: near the "Web shop down under traffic flood" row; flood = availability is the leg's defining evidence, ticket page and hijacked devices differ
- i1-2-b6050128.3: uses the "plain hash proves integrity only" confusion in a new download-hash scene
- i1-2-b6050128.4: near the HMAC-shared-key rebuttal, but a shared officer key and asks what should replace it
- i1-2-b6050128.6: applies the stolen-key confusion to a notary's laptop; no chapter scene
- i1-2-0a8d33e2.2: accounting like the switch-command scenario, but VPN session times and data volume
- i1-2-0a8d33e2.4: finance-share echo, but asks which function was missing (no session records)
- i1-2-0a8d33e2.7: TACACS+ per-command check like the RADIUS vs TACACS+ scenario, but asks the AAA function
- i1-2-0a8d33e2.8: AAA log like the jlee accounting record, but asks which function decided the login line
- i1-2-f3ff4328.5: "a username is public" confusion in a new email-signature scene
- i1-2-f3ff4328.6: near the "are and have" example, but smart card + fingerprint at control stations
- i1-2-f3ff4328.7: "a phished password alone is not enough"; asks which factor stopped the outsider
- i1-2-bcae1bd8.6: device vs user authentication confusion in a nurse/charting scene
- i1-2-218c54fb.2: near the "new accountant gets the role" line, but a picker role with three requirements
- i1-2-218c54fb.3: near "removing one membership removes all of it"; asks why, in a transfer scene
- i1-2-218c54fb.6: wrong-order confusion applied to a developer's token design
- i1-2-218c54fb.7: group-implements-role confusion in a new setup
- i1-2-218c54fb.8: role config like the HR-Viewer example, but asks what a removed member still holds
- i1-2-ffabbe55.2: gap analysis steps in a new compliance scene
- i1-2-ffabbe55.3: rating step (green/yellow/red); asks why
- i1-2-ffabbe55.4: whole-program vs NIST CSF; not the ISO certification scene
- i1-2-ffabbe55.5: step 1 (choose the framework) as a FIRST question
- i1-2-ffabbe55.7: risk assessment confusion, different decision
- i1-2-ffabbe55.8: gap table like the worked mini-example, but maturity scores and a different ranking decision
- i1-2-11f54fd8.2: on-site worker checked per request (chapter's is VPN); asks the principle
- i1-2-11f54fd8.3: per-request check at a ward workstation; asks the principle
- i1-2-11f54fd8.5: "not a product" confusion in a vendor scene
- i1-2-11f54fd8.6: near "one phished laptop inside the perimeter could reach everything"; asks what was missing
- i1-2-11f54fd8.7: "still uses firewalls" confusion
- i1-2-11f54fd8.8: same log format as the dkim example, but noncompliant and DENY; asks why
- i1-2-d7797bd7.2: control-plane scenario given a nurse scene; decider plus instruct described
- i1-2-d7797bd7.3: restates the "ways of DECIDING" confusion as a why question
- i1-2-d7797bd7.6: router-term confusion
- i1-2-d7797bd7.7: restates the chapter's definitional "which plane holds the grant/deny component" clue; no scene to retell
- i1-2-d7797bd7.8: module list mapping all control-plane parts; new artifact
- i1-2-b7e50561.1: why-it-matters contrast asked as a definition
- i1-2-b7e50561.3: office vs new device contrast like the scenario, but asks the benefit
- i1-2-b7e50561.5: step 4 clue (new location, download volume) in a new scene; defining evidence
- i1-2-b7e50561.6: SSO confusion
- i1-2-b7e50561.8: near the hosting-provider example, but the device is managed both times and it asks which signal
- i1-2-380bde66.4: not hunting or intel confusion
- i1-2-380bde66.5: segmentation + unused accounts steps combined
- i1-2-380bde66.6: just-in-time step
- i1-2-380bde66.7: attack surface step
- i1-2-479731d1.3: policy replacing a location rule; different decision
- i1-2-479731d1.4: handbook vs machine rule confusion
- i1-2-479731d1.5: central rule set benefit; new scene
- i1-2-479731d1.6: one change everywhere, partner breach scene
- i1-2-479731d1.7: Wi-Fi based grant to replace; new scene
- i1-2-479731d1.8: rule like the Finance example, but the learner must evaluate which request it allows
- i1-2-2ba8977f.3: revocation step; asks who signals the gateway
- i1-2-2ba8977f.4: session credentials step (defining evidence), no scene beyond it
- i1-2-2ba8977f.5: agent + gateway from why-it-matters; asks who configures both
- i1-2-2ba8977f.7: PE and PA as one service confusion
- i1-2-d12236b3.2: posture-based refusal; asks the decider
- i1-2-d12236b3.3: logging step, auditor scene
- i1-2-d12236b3.4: step 5 revoke clue (threat feed) in a clinic scene; defining evidence
- i1-2-d12236b3.5: PEP-decides confusion
- i1-2-d12236b3.6: HR input to PE; new decision
- i1-2-d12236b3.7: near the identity/device/threat-intel scenario clue, told as a trust score; defining evidence of the PE
- i1-2-14edb9e6.2: gateway placement; inverse of the chapter scenario
- i1-2-14edb9e6.3: data-plane parts from the table, new scene
- i1-2-14edb9e6.4: restates the plane-separation rationale
- i1-2-14edb9e6.6: PEP on the request path
- i1-2-0b9395bf.2: zone behind the gateway, branch scene
- i1-2-0b9395bf.6: screened subnet confusion
- i1-2-0b9395bf.7: malware spread inside one zone; new incident
- i1-2-b241c9e1.5: why-it-matters line turned into two new incidents
- i1-2-b241c9e1.6: non-human subject confusion
- i1-2-2dbfd6d2.2: PEP defining clue (in front, told to allow or drop) with a plant scene
- i1-2-2dbfd6d2.3: near the compared scenario (laptop out of compliance, gateway drops), but asks only the gateway's part
- i1-2-2dbfd6d2.4: client agent + resource gateway split from how-it-works; asks the shared role
- i1-2-2dbfd6d2.6: monitoring role, new need
- i1-2-4464ac34.5: Near the bollard example's "one retractable bollard at the delivery lane"; here a library plaza decision where the van needs passage, retractable mechanism is How-it-works step 3
- i1-2-4464ac34.7: Near the bollard site plan note (posts spaced for pedestrians); artifact hides the control and asks the threat
- i1-2-a47c7ca5.5: Near the data center tailgating scenario; the deciding clue is enforcement without staff refusing (Why it matters), a compliance rule not an observed incident
- i1-2-bbe3e8cc.2: Near the campus-edge fence scenario; asks fence vs other controls (mark boundary, slow hikers), not transparent vs opaque
- i1-2-bbe3e8cc.3: Inverse of the campus fence scenario: need is to hide the yard, answer opaque fence
- i1-2-0b16de98.3: Near the camera event-list example (motion, clip saved); asks the camera feature vs PIR in a storage site
- i1-2-0b16de98.5: Near the night warehouse evidence scenario (pressure sensor rival); retail shoplifting after the fact, no night or guard-budget clue
- i1-2-84be52e0.2: Near the guard scenario (delivery matching no order); here a visitor not on the list, same judgment decision
- i1-2-84be52e0.7: Near the guard post-orders example; a different duty sheet (fence walk, permit matching, monitors, alarms)
- i1-2-7daeebda.2: Takes only the history half of the former-employee badge scenario; asks which record answers it
- i1-2-7daeebda.6: Near the former-employee badge scenario (revoke, history) plus per-door rights; coworking leases, key-lock rival
- i1-2-7daeebda.7: Near the badge log example (DENIED outside_schedule); here no reason field, mixed entries, learner must infer the schedule
- i1-2-1d27ddab.7: Near the loading dock dark-gap example; a lighting plan with an unlit back wall, glare explicitly ruled out
- i1-2-1d27ddab.8: Near the dark parking lot scenario; guards and cameras both fail on a path, infrared cameras as rival
- i1-2-92e8e207.7: Zone list reuses example panel lines (ultrasonic records room, pressure mat zone); asks only the floor-mat line's type
- i1-2-b1e0e898.2: Near the dark storage room PIR scenario but without the glass-wall clue; decoys are non-sensors
- i1-2-b1e0e898.5: Near the comparison scenario (false alarms from outside the room); here PIR through a doorway, fix is re-aiming
- i1-2-b1e0e898.8: Near the dark storage room PIR scenario; adds a no-emission requirement and a plasterboard wall
- i1-2-cd158454.2: Near the large warehouse microwave scenario; hangar floor, no partition clue
- i1-2-cd158454.5: Near the installer note (steel door in wind); a spinning metal fan, asks the cause
- i1-2-3fd5834e.5: Near the ultrasonic records room scenario; deciding clues are a PIR zone gap and a plywood wall
- i1-2-3fd5834e.8: Near the glass-wall comparison scenario; two side-by-side offices contrast ultrasonic and microwave
- i1-2-f7da1d02.7: Near the honeypot example alert; a log with an uploaded tool, asks what can be learned
- i1-2-36635eb8.6: Near the honeynet movement scenario; asks how to use findings (detection rules)
- i1-2-2b388cf0.3: Near the admin_passwords honeyfile scenario; asks what an insider's open shows
- i1-2-2b388cf0.5: Near the honeyfile scenario's honeyfile-vs-honeytoken split; stated as a goal, not an alert
- i1-2-1d176e79.4: Near the comparison scenario (stolen and sold, unnoticed inside); the leak already happened, asks how it was learned
- i1-2-1d176e79.7: Near the honeytoken key example (planted in one repo); a decoy login planted in a vendor bundle, asks which copy leaked

## 1.3 CLOSE (58, acceptable)

- i1-3-18150c04.2: near the Friday firewall rule scenario (no request, version control trap), but a standing pattern of unreviewed edits and asks what to put in place
- i1-3-18150c04.5: uses the board make-up from Approval "networking, application, security and business members" as a policy, not the VPN review scene
- i1-3-33e7c006.3: owner vs approver distinction from the confusions, different scene from the HR payroll scenario
- i1-3-33e7c006.4: emergency path from the confusions; active attack scene not in the chapter
- i1-3-33e7c006.6: "the board reviews test results but does not run tests"; asks which step the panel does
- i1-3-73536b57.6: owner told of delay (HR scenario wording) but asks the action during a migration
- i1-3-73536b57.8: label printer owned by a business team, IT installs (Ownership confusions), but asks who confirms before close
- i1-3-d1b328e1.5: "stakeholders often know the risks implementers do not"; own wireless scene
- i1-3-d1b328e1.8: stakeholder list like the CHG-4490 example, but asks what a missed group shows
- i1-3-abc0c1a4.2: same could-break plus risk-of-not-changing structure as the OS upgrade scenario, different change (password rule)
- i1-3-abc0c1a4.6: risk of not changing, framed as a dispute; asks which part is stressed
- i1-3-abc0c1a4.8: impact section format like the chapter example, asks what part is missing
- i1-3-abc0c1a4.9: old protocol switch-off echoes the legacy scenario, but asks contents of the analysis
- i1-3-d3624c41.5: "test environment that differs from production gives false confidence"; own scene
- i1-3-d3624c41.6: testing the backout (step 4), own lab router scene
- i1-3-d3624c41.7: logging still on is a listed check; asks what the result shows
- i1-3-d3624c41.8: test log like the chapter example, but with a failure and asks the board's action
- i1-3-f9c862ac.7: backout timed to fit the window (step 3); numeric judgment
- i1-3-f9c862ac.8: trigger like the example's, but asks the next action after it is met
- i1-3-8e31ede5.2: low-use weekend hours like the Sunday web store scenario, but a standing schedule at a different business, downtime trap absent
- i1-3-8e31ede5.4: backout before the window closes (step 4), applied to a running clock
- i1-3-8e31ede5.5: per-region windows from the confusions, asks the term
- i1-3-8e31ede5.8: policy lines like the example, but asks when a routine change may run
- i1-3-388470f9.5: antivirus signature standard change from the process card; asks what makes pre-approval fit (SOP)
- i1-3-388470f9.8: certificate renewal SOP like the scenario topic, but asks how to handle an uncovered task
- i1-3-ba3703a5.3: old controller on a production line like the comparison scenario, but asks what activity is being done
- i1-3-ba3703a5.4: agent failing to start after restart (service restart card); asks which planning area
- i1-3-ba3703a5.5: "downtime is the result; restarts and dependencies are common causes"; own notes
- i1-3-e75812c9.6: remove the old server's address (step 3); asks the risk of leaving it
- i1-3-32194154.2: raise a separate change (step 3, example CHG-4502); asks the action
- i1-3-32194154.7: scope notes like the example, asks which entry is out of scope
- i1-3-32194154.9: unapproved extra edit then a failure, like the DNS scenario, but asks the effect on investigators
- i1-3-14ab29d1.2: "can look like an attack"; asks what would have prevented the false alarm
- i1-3-14ab29d1.4: failover to a standby (step 2), different method from the node-at-a-time scenario
- i1-3-14ab29d1.6: both avoidance methods from step 2, asked as a select-two
- i1-3-14ab29d1.8: window vs downtime confusion, own request text
- i1-3-c5ebe818.2: change applies only after restart like the certificate scenario, different service and asks the action
- i1-3-c5ebe818.3: restarting an authentication server stops sign-ins (Dependencies why it matters); asks the user effect
- i1-3-c5ebe818.5: silent security agent after restart (step 5); asks the missing post-change check
- i1-3-c5ebe818.7: systemctl check like the example, but the service failed
- i1-3-c5ebe818.9: service restart vs full reboot from the confusions; own podcast server scene
- i1-3-b51cf78e.5: user restart within a deadline (step 3); multi-constraint scene
- i1-3-b51cf78e.6: restart with weakened default settings (step 5); asks the missing check
- i1-3-734d6e30.7: asset record like the LEG-03 example, asks what to add (replacement)
- i1-3-734d6e30.8: indirect change like a database driver update (step 2); asks the risk rating
- i1-3-ad3cfe62.2: order the relied-on part first (step 2); own TLS library scene
- i1-3-ad3cfe62.6: dependency map like the auth-dir01 example, asks the cascade
- i1-3-ad3cfe62.8: pinned key breaking a partner integration (why it matters), asks the step to keep it working
- i1-3-49f9d06c.3: stale records misleading responders like the diagrams scenario, different failure (retired servers, lost time)
- i1-3-49f9d06c.5: version control vs documentation, own audit scene
- i1-3-a44608df.3: link missing from the map like the diagrams scenario, but troubleshooting, no version control trap
- i1-3-a44608df.8: responders use diagrams to choose what to isolate; asks the requirement
- i1-3-827980ed.4: stale procedure after a move to a cloud service, asked as an audit finding
- i1-3-1ff9c96c.2: see what changed like the router scenario, but no restore and a different system
- i1-3-1ff9c96c.4: restoring earlier settings like the router scenario, but asks what supplied the file (backout vs version control tool)
- i1-3-1ff9c96c.5: "not a backup of data" from the confusions; own proposal
- i1-3-1ff9c96c.8: distributed vs centralized from How it works; asks recovery option
- i1-3-1ff9c96c.9: "Version control ... change management decides whether a change may be made" applied to a claim

## 1.4 CLOSE (92, acceptable)

- i1-4-a61cad69.3: near the PKI chain example (root -> issuing CA -> site); asks for the whole trust system behind a portal, with revocation, not the chain itself
- i1-4-a61cad69.4: uses the PKI scenario's KMS-vs-PKI contrast, but a firm already has a KMS and partners need identity proof; different situation
- i1-4-08dbfa2e.5: near the Dana scenario's rebuttal ("anyone with Dana's public key could then read it"); here a developer's own report and the question asks why the approach fails
- i1-4-415b3a42.4: near "a server can use full-disk, database and record encryption together"; asks to justify layering to a manager
- i1-4-415b3a42.5: near the record encryption "Why it matters" (valid login defeats TDE); a breach outcome where the decision is explaining the difference
- i1-4-75d0df84.2: FDE scenario idea (swap and temp files) but discarded PCs going to a recycler, not stolen sales laptops
- i1-4-75d0df84.7: near the FDE scenario's swap rebuttal; a forensic finding after the fact with folder-only encryption
- i1-4-6b4f11cb.3: near the BitLocker To Go USB volume note; a field inspector's photos that must open on any office PC
- i1-4-6b4f11cb.8: layout resembles the partition/volume example, but asks what a signed-in intruder can read on mounted volumes
- i1-4-79e80afb.4: near the record scenario's rebuttal (admin queries return clear values); here TDE already on and the question asks why
- i1-4-bc32a6d5.8: near the HTTPS example's plain HTTP `POST /login user=...&password=...` capture; asks for the fix, not what it shows
- i1-4-f0f88c9f.5: near the hybrid email scenario (random AES key wrapped with a public key); a backup tool and the question asks why RSA only wraps the key
- i1-4-f0f88c9f.7: near the TLS handshake example (certificate key checks the server's signature); asks the key's job
- i1-4-ebd23241.7: near the symmetric scenario's "asymmetric is far too slow" and hybrid pattern; an RSA job already running for days and asks the fix
- i1-4-75941be9.6: out-of-band "slow and impractical at scale" from How it works; courier to 900 stores is a new situation, no chapter scenario
- i1-4-1cd176a8.3: DES named as legacy in confusions; a file transfer tool audit is not a chapter scene
- i1-4-1cd176a8.4: confusion "TLS is a protocol that uses AES"; a design document correction, no chapter scene
- i1-4-1cd176a8.6: How to choose step 5 (replace withdrawn algorithms); card readers, new situation
- i1-4-17771215.2: confusion "a 2048-bit RSA key is weaker than a 256-bit AES key"; analyst's 8x claim is a new framing
- i1-4-17771215.6: PFS scenario's "key length does not help once the key itself is stolen"; here stolen AES backup key, different setting
- i1-4-17771215.7: Why it matters "slows every connection, especially on small devices"; parking meter question, no scenario retold
- i1-4-9c84aaa9.2: Why it matters "KMS for policy, an HSM to hold the KMS's master keys, and TPMs ... on each endpoint"; described as a design to name, not a chapter scenario
- i1-4-9c84aaa9.3: How to choose steps 1 and 2 applied to two new keys
- i1-4-9c84aaa9.8: inventory built from the comparison table's clues; asks to pick the HSM line
- i1-4-2c8a9b3f.8: record echoes the TPM example inventory line ("TPM 2.0 present ... non-exportable"), but asks the moved-drive outcome, a different decision
- i1-4-ca308a3c.2: HSM for payment signing keys used by 30 servers; chapter scenario is a CA root key
- i1-4-ca308a3c.4: Why it matters "misuse the key only while they hold access"; payroll pay-file scene is new
- i1-4-ca308a3c.8: log has the HSM example's shape ("HSM cluster hsm-a/hsm-b ... sign operations today"), but asks what callers receive, which the example does not decide
- i1-4-bcc5302a.3: Why it matters "Keys pasted into configuration files"; dating app scene is new
- i1-4-bcc5302a.4: confusion KMS vs escrow; recovery-only service is a new framing
- i1-4-bcc5302a.5: confusion KMS vs PKI; DBA proposal is a new situation
- i1-4-bcc5302a.8: key record has the KMS example's shape ("rotation=365d ... allowed: svc-backup"), but asks a new decision (grant a new service)
- i1-4-75cb4b03.3: near the unlock-flow example, but a watch and a "which part" question with no example sequence
- i1-4-75cb4b03.6: confusion "mathematical representation, not as a plain image"; gym privacy worry is new
- i1-4-a5317701.2: tokenization and masking together, asks the category; no chapter scene
- i1-4-a5317701.4: masked phone number like the masking example, asks encrypted vs obfuscated
- i1-4-a5317701.6: steganography confusion "encrypt, then hide"; new game image scene
- i1-4-a5317701.8: combines token and mask examples in a new query output; asks which is vault-reversible
- i1-4-7f91bf9e.2: steganography exfiltration like the photo scenario, but audio to a public podcast page
- i1-4-7f91bf9e.3: Why it matters "smuggle ... commands in"; malware reading commands from pictures is new
- i1-4-7f91bf9e.4: exfiltration past filters, video frames; different from emailed photos
- i1-4-7f91bf9e.5: confusion "encrypt, then hide"; informant messaging is new
- i1-4-7f91bf9e.6: scenario's "photos looked normal and nothing appeared to be encrypted" asked as the general distinguishing clue
- i1-4-27320b93.2: "Systems that hold only tokens hold nothing worth stealing"; stolen membership db is new
- i1-4-27320b93.3: PCI scope reduction from Why it matters; hotel booking systems, new situation
- i1-4-27320b93.4: confusion's phone wallet mention; smartwatch tap-to-pay
- i1-4-27320b93.8: vault log with allowed and denied detokenize; new artifact
- i1-4-95a8f79d.3: static masking for a test database, How it works; no scenario
- i1-4-95a8f79d.7: masking names and addresses for demos; different values and setting from the call center scene
- i1-4-95a8f79d.8: masking config like the ALTER TABLE example but email function plus UNMASK grant; asks what one role sees
- i1-4-6f84eadd.3: Why it matters mentions forensic evidence; drive imaging scene is new
- i1-4-6f84eadd.4: confusion "A fast hash alone is too quick for password storage"; fitness app plan
- i1-4-6f84eadd.6: hash beside file, writable by others, like the download-site comparison scenario; shared drive with contractor and asks what a match proves
- i1-4-6f84eadd.8: sha256sum check like the firmware example, but a mismatch across a transfer
- i1-4-78ec4275.6: key stretching scenario's salting rebuttal turned into a correction of a manager after a breach
- i1-4-78ec4275.7: confusion's pepper description (HSM, database-only theft not enough); asks the term
- i1-4-78ec4275.8: salted record table like the example, but shows a reused salt
- i1-4-34d63450.4: Why it matters "too high slows logins and can be abused to overload the server"; new setting
- i1-4-34d63450.6: "Stretching does not fix a truly weak password"; manager's claim is new
- i1-4-34d63450.8: OWASP 600,000 iterations guidance applied to a 1000-iteration config
- i1-4-4aba3000.2: confusion "sign and also encrypt"; auditor email scene is new
- i1-4-4aba3000.3: confusion "signatures give no protection against replay"; resent transfer is new
- i1-4-4aba3000.5: same no-shared-secret clue as the software update scenario, but transcripts verified by employers
- i1-4-4aba3000.6: confusion "Signing does not hide the message"; bid email scene is new
- i1-4-4aba3000.8: signature output shaped like the example but with a digest mismatch
- i1-4-ad6185df.2: How it works step 6 (harder as more blocks are added); payment confirmation scene is new
- i1-4-ad6185df.3: Near the example "Editing block 1041 changes its hash, so block 1042's stored prev_hash no longer matches"; told as an auditor's test edit, asks the property, which is the card's defining mechanism
- i1-4-ad6185df.8: Validator output in the block-example format, but the rejection comes from a bad transaction signature, not a broken hash link
- i1-4-6739a71b.3: Independent servers holding the payment; asks the distribution property, not the chapter's "confirm a payment" decision
- i1-4-6739a71b.8: Block explorer output like the chapter example, but the decision (accepted, not pending; no names) is asked about a later block count
- i1-4-e020c49f.2: Near the "issued for a different host name" scenario, but the learner must spot that a subdomain is missing from the SAN list; the mismatch is not stated
- i1-4-e020c49f.7: Retells the confusion "Missing intermediate certificates on a server cause untrusted errors" as a law firm scene; no chapter scenario
- i1-4-4b849629.8: Chain output like the chapter's chain examples; asks to spot the self-signed root from subject equal to issuer
- i1-4-82dc7dfc.3: Built on the confusion that a stale CRL still accepts a newly revoked certificate; contrasted with an OCSP client, not a chapter scenario
- i1-4-82dc7dfc.8: CRL artifact in the chapter example's format, but the decision is that a "superseded" entry is still rejected
- i1-4-f292beae.5: Near the OCSP scenario's "avoid an extra connection from each visitor"; set as a requirements list that adds the CA signature
- i1-4-f292beae.8: OCSP response format like the example, but asks about a stale "good" answer past Next Update
- i1-4-0222463a.3: Retells the "why it matters" click-through line; asks the risk, not certificate choice
- i1-4-0222463a.8: Subject equals issuer like the self-signed example; asks the fix (CA-signed certificate), not identification
- i1-4-126fb5a6.4: Near the CRL key-exposure scenario; asks who can revoke a public certificate, a different decision
- i1-4-84899d00.5: Hardware root of trust for firmware verification; a new situation (rival's malicious updates) and a design choice
- i1-4-84899d00.8: Boot log after the hardware chain example; asks which stage failed, a different decision
- i1-4-a0b65131.6: Retells "intercepting a CSR gains an attacker nothing" as a hotel-network capture; explanation line, not a scenario
- i1-4-a0b65131.8: CSR decode like the chapter example (even RSA 3072), but asks what the issued certificate adds, a different decision
- i1-4-956c9c37.3: Like the example's two-level name failing (dev.api.example.com); asks the reason for a ski resort warning
- i1-4-956c9c37.6: Uses the matching rule example `www.*.example.com` with a new domain; rule, not a scene
- i1-4-78a01b95.2: Near the header-recompute example; webhook from a payment provider, asks the receiver's check
- i1-4-78a01b95.3: The HMAC scenario's wrong answer (plain hash recomputed) shown as an incident; asks why it failed
- i1-4-79529e36.5: Near the cipher suite example; asks a TLS 1.2 configuration choice among key exchanges
- i1-4-4487277e.4: RA as software confirming enrollment; different actor and evidence from the help desk scenario
- i1-4-4487277e.5: Badge-check-then-issue scene like the RA scenario, but asks which component signs (the CA)
- i1-4-87d6f423.8: Reused IV in stored records, opposite of the example's fresh IVs; asks the leak risk

## Copy ids only

- 1.1 (21): i1-1-7215172d.5, i1-1-172e8ab8.5, i1-1-172e8ab8.7, i1-1-172e8ab8.8, i1-1-867b6c50.2, i1-1-867b6c50.4, i1-1-17eb1a96.2, i1-1-e1ccd45a.5, i1-1-e1ccd45a.8, i1-1-88dabb74.2, i1-1-88dabb74.8, i1-1-88dabb74.5, i1-1-3ded6b7b.8, i1-1-02a955cb.2, i1-1-02a955cb.8, i1-1-e28fd41b.2, i1-1-e28fd41b.3, i1-1-e28fd41b.5, i1-1-55fcb3b6.2, i1-1-55fcb3b6.4, i1-1-55fcb3b6.5
- 1.2 (50): i1-2-dddf60a9.5, i1-2-b6050128.2, i1-2-b6050128.8, i1-2-0a8d33e2.3, i1-2-f3ff4328.3, i1-2-bcae1bd8.3, i1-2-bcae1bd8.4, i1-2-bcae1bd8.8, i1-2-218c54fb.4, i1-2-218c54fb.5, i1-2-ffabbe55.6, i1-2-11f54fd8.4, i1-2-d7797bd7.5, i1-2-b7e50561.2, i1-2-b7e50561.4, i1-2-380bde66.2, i1-2-380bde66.3, i1-2-380bde66.8, i1-2-479731d1.2, i1-2-2ba8977f.2, i1-2-2ba8977f.8, i1-2-d12236b3.8, i1-2-0b9395bf.3, i1-2-0b9395bf.4, i1-2-0b9395bf.8, i1-2-b241c9e1.2, i1-2-b241c9e1.4, i1-2-b241c9e1.8, i1-2-2dbfd6d2.8, i1-2-4464ac34.2, i1-2-a47c7ca5.2, i1-2-a47c7ca5.7, i1-2-bbe3e8cc.6, i1-2-bbe3e8cc.7, i1-2-0b16de98.7, i1-2-7daeebda.3, i1-2-1d27ddab.2, i1-2-92e8e207.6, i1-2-b1e0e898.7, i1-2-1227072e.3, i1-2-cd158454.3, i1-2-cd158454.6, i1-2-cd158454.7, i1-2-16c4c6d2.7, i1-2-16c4c6d2.8, i1-2-36635eb8.2, i1-2-36635eb8.7, i1-2-2b388cf0.2, i1-2-2b388cf0.7, i1-2-1d176e79.5
- 1.3 (25): i1-3-33e7c006.5, i1-3-33e7c006.8, i1-3-73536b57.2, i1-3-73536b57.4, i1-3-d1b328e1.3, i1-3-d1b328e1.4, i1-3-d3624c41.2, i1-3-f9c862ac.4, i1-3-8e31ede5.3, i1-3-8e31ede5.7, i1-3-388470f9.2, i1-3-e75812c9.3, i1-3-e75812c9.8, i1-3-32194154.3, i1-3-14ab29d1.7, i1-3-c5ebe818.6, i1-3-b51cf78e.3, i1-3-b51cf78e.7, i1-3-734d6e30.5, i1-3-ad3cfe62.5, i1-3-a44608df.4, i1-3-827980ed.2, i1-3-827980ed.7, i1-3-1ff9c96c.3, i1-3-1ff9c96c.7
- 1.4 (56): i1-4-a61cad69.2, i1-4-0208d295.2, i1-4-6f2d42bd.2, i1-4-6f2d42bd.4, i1-4-6f2d42bd.8, i1-4-e6e8fe7f.7, i1-4-415b3a42.9, i1-4-75d0df84.4, i1-4-75d0df84.8, i1-4-959d0133.8, i1-4-c5a77381.2, i1-4-6b4f11cb.2, i1-4-79e80afb.6, i1-4-79e80afb.8, i1-4-b7ab40d7.2, i1-4-b7ab40d7.8, i1-4-bc32a6d5.2, i1-4-f0f88c9f.2, i1-4-ebd23241.2, i1-4-ebd23241.8, i1-4-75941be9.2, i1-4-75941be9.8, i1-4-1cd176a8.2, i1-4-1cd176a8.8, i1-4-17771215.4, i1-4-9c84aaa9.6, i1-4-2c8a9b3f.2, i1-4-ca308a3c.3, i1-4-ca308a3c.5, i1-4-bcc5302a.2, i1-4-75cb4b03.2, i1-4-75cb4b03.8, i1-4-7f91bf9e.8, i1-4-27320b93.5, i1-4-95a8f79d.5, i1-4-95a8f79d.6, i1-4-6f84eadd.2, i1-4-78ec4275.2, i1-4-34d63450.2, i1-4-ad6185df.5, i1-4-6739a71b.2, i1-4-4b849629.2, i1-4-f292beae.3, i1-4-126fb5a6.2, i1-4-84899d00.2, i1-4-84899d00.3, i1-4-a0b65131.2, i1-4-a0b65131.4, i1-4-956c9c37.5, i1-4-78a01b95.5, i1-4-78a01b95.8, i1-4-79529e36.2, i1-4-0efce9eb.2, i1-4-4487277e.2, i1-4-4487277e.8, i1-4-87d6f423.2
