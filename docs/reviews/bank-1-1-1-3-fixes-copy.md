# Bank 1.1 and 1.3: rewrites of the 46 scenario copies

Follows [bank-1-x-scenario-copy-sweep.md](bank-1-x-scenario-copy-sweep.md) (rows for 1.1 and 1.3). Each question was
judged against the chapter (knowledge d1.md sections 1.1 and 1.3) and the card example first. All 46 were judged COPY
(the chapter's scene with only the details renamed) and rewritten; none was kept as CLOSE and none was dropped. Each
keeps its id, card (`item`), level, kind and pick, and moves to a different setting, actor, system and clue form.
Level 1 questions stay answerable from the card text, at most 4 sentences, with options from this or earlier lessons.

Fixes: `/tmp/claude-1000/s/787807346055/scratchpad/cw1/fixes-1-1.mjs` (21) and `.../cw1/fixes-1-3.mjs` (25), in the
format of `.scratch/bank-2-4/r9-fixes.mjs`.

Proof: applied to a fresh copy of the current source with `.scratch/bank-2-4/apply-fixes.mjs`;
`build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/...` prints "no problems" (2375
questions; C10 warnings on the changed ids are only on wrong options). The preview was then rebuilt from the repo
source ("no problems"). Every new scene word was searched in the stems, artifacts and asks of bank/1-1.json to 2-4.json;
no scene or decision is reused (near ones noted below).

## 1.1

| id | verdict | chapter passage it retold | new situation | departure |
|---|---|---|---|---|
| i1-1-7215172d.5 | COPY | Policy line requiring full-disk encryption, then the encryption itself | Transit authority standard for 14-character ticket machine passwords; the vendor's software rejects shorter ones | None |
| i1-1-172e8ab8.5 | COPY | Written rule to deny inbound RDP, applied by the firewall | Translation company upload rule (over 2 GB or .exe) applied by the client file store | None |
| i1-1-172e8ab8.7 | COPY | VPN gateway rejecting a revoked certificate | Weather service database refusing every unencrypted connection, even with the right password | None |
| i1-1-172e8ab8.8 | COPY | Firewall permit/deny lines shown for categorizing | Quarry company scheduling portal settings file (second factor, allowed network, password length) | Artifact type changed from rule to config |
| i1-1-867b6c50.2 | COPY | Night check of desks for papers | Dental group IT lead's monthly account review with each department head | None |
| i1-1-867b6c50.4 | COPY | A person reading firewall logs each morning | Care home senior nurse comparing the medicine cabinet's dispensing report with paper drug charts | None |
| i1-1-17eb1a96.2 | COPY | Concrete posts in front of the lobby glass | Coin dealer bolting the stock safe to the concrete floor | None |
| i1-1-e1ccd45a.5 | COPY | Lockout after five wrong passwords | Tutoring company booking system closing sessions idle for ten minutes | None |
| i1-1-e1ccd45a.8 | COPY | Permit one port, deny the rest on a server | Mortgage broker print queue holding jobs until the owner taps a badge (plus a job log line) | Artifact type changed to config |
| i1-1-88dabb74.2 | COPY | Login notice warning of monitoring and prosecution | Scrapyard "Guard dogs on patrol" signs with no dogs kept | None |
| i1-1-88dabb74.8 | COPY | Same login notice, shown as a message | Property label on logistics firm laptops warning of tracing and police reports | None |
| i1-1-88dabb74.5 | COPY | Door sign naming cameras and prosecution (deterrent vs directive) | Dashboard note in delivery vans: carrying passengers costs the yearly bonus | Edge rewritten for the new note |
| i1-1-3ded6b7b.8 | COPY | SIEM alert after failed logins and a success | Broadcaster switch log: unknown device on a staff port, traffic allowed, alert sent | None |
| i1-1-02a955cb.2 | COPY | Ransomware, server rebuilt, last night's backup restored | Garden shop clerk changing 40 tampered delivery addresses back before shipping | None |
| i1-1-02a955cb.8 | COPY | Same restore told as a log | Housing association incident record: outside forwarding rule found, then deleted and sessions signed out | None |
| i1-1-e28fd41b.2 | COPY | Unpatchable machine moved to an isolated VLAN | Cider maker's unpatchable bottling line computer locked to one program until replaced | Edge rewritten |
| i1-1-e28fd41b.3 | COPY | Extra logging and review where duties cannot be split | Hospital lab manager's daily HR leavers list check, standing in for automatic account closing | Edge rewritten |
| i1-1-e28fd41b.5 | COPY | Jump server with MFA for a system that cannot do MFA | Legal aid charity turning on database logging because the case app cannot log record views | One wrong option changed from detective to preventive ("stops staff from opening records"), since a logging stem would make a detective decoy partly right |
| i1-1-55fcb3b6.2 | COPY | "Authorized personnel only" sign | Office cleaning firm card telling night cleaners to leave papers untouched and report unlocked doors | None |
| i1-1-55fcb3b6.4 | COPY | Sign pair: instruction vs prosecution warning | Hospital pharmacy notices by the drug fridge: lock it after use / missing vials investigated | None |
| i1-1-55fcb3b6.5 | COPY | Signed rule against unapproved software, then an allow list | Landscaping firm handbook forbidding taking trucks home, later a device that blocks engine starts out of hours | None |

## 1.3

| id | verdict | chapter passage it retold | new situation | departure |
|---|---|---|---|---|
| i1-3-33e7c006.5 | COPY | Change approved on condition of extra monitoring | Theme park ride control switches approved as long as a second engineer reviews each switch's settings | Stem worded to clear the private phrase check |
| i1-3-33e7c006.8 | COPY | Board minutes deferring one change and approving another | Hospital trust ticket history: one rejected for a clash with a cutover, one approved on a condition | Decisions are reject and conditional approve, not defer and approve |
| i1-3-73536b57.2 | COPY | Business manager requests a change that another team performs | Hotel general manager answerable for new guest wireless; an outside installer does the work | None |
| i1-3-73536b57.4 | COPY | Requester who is both affected and accountable | Dental chain head of patient services named as answerable for a reminder text service | None |
| i1-3-d1b328e1.3 | COPY | Working update that moves a button the users were not told about | City council permit form now needs uploaded plans; builders and the uninformed help line are caught out | None |
| i1-3-d1b328e1.4 | COPY | Shared database layout used by several departments and an outside firm | County tax notices moved from paper to email; homeowners, counter staff and the slip-processing bank | None |
| i1-3-d3624c41.2 | COPY | New antivirus engine tried on lab terminals | Ferry company firewall rule tried on a lab firewall before the board meets | None |
| i1-3-f9c862ac.4 | COPY | Failed migration undone by restoring the pre-change snapshot | Law school email filter change holding all mail, undone by loading the exported rule set | None |
| i1-3-8e31ede5.3 | COPY | Retail holiday change freeze | University registrar allowing only emergency changes during exams and grading | None |
| i1-3-8e31ede5.7 | COPY | Same work moved from business hours to a quiet window | School bus route planning update moved from 07:00 sign-in time to 13:00 between runs | None |
| i1-3-388470f9.2 | COPY | New staff follow the written steps to do a task as seniors do | Staffing agency help desk wiping returned laptops by the same eight written steps | None |
| i1-3-e75812c9.3 | COPY | Broad allow-list edit to unblock an updated app | Dental lab technician adds an any-address, any-port outbound rule to fix a vendor tool | List is a firewall rule set (the card covers addresses and traffic) |
| i1-3-e75812c9.8 | COPY | Upgraded app blocked because its hash has no allow entry (log) | Garden center's replacement barcode scanners blocked by device control, keyboard still permitted | None |
| i1-3-32194154.3 | COPY | Extra unrecorded tweak during an approved upgrade | Radio station cabling contractor also moves two servers while replacing approved patch cables | None |
| i1-3-14ab29d1.7 | COPY | Rolling patch behind a load balancer, zero outage | Ticket seller change log: site down 23:12 to 23:19, then slower but serving | Key moves from 0 to 7 minutes; still reading customer downtime from a log |
| i1-3-c5ebe818.6 | COPY | Restart the database before the job daemon that connects at startup | Engineering firm: license service before the design software service that asks it for a license | None |
| i1-3-b51cf78e.3 | COPY | Close and reopen the email client after an update | Road maintenance crew leads see old timesheet screens until they close and reopen the program | None |
| i1-3-b51cf78e.7 | COPY | Notice telling staff to save before a program closes itself | Veterinary practice deployment console: update pending until open copies close, one with an unsaved note | Artifact type changed from message to output |
| i1-3-734d6e30.5 | COPY | New print server breaking a 1990s program | Water park relay requiring sender sign-in breaks a never-updated 2003 maintenance log program | None |
| i1-3-ad3cfe62.5 | COPY | Moved queue server forces restarts of systems using it | Bakery order database move; the plan lists three systems that stop until it is back | Partly right runner is now Downtime (was Service restart) |
| i1-3-a44608df.4 | COPY | Outage, only a two-year-old drawing in the repository | Hosting technician pulls the wrong server because no rack drawing was saved after a move | None |
| i1-3-827980ed.2 | COPY | Payroll checklist still pointing at a retired time clock server | Food bank walk-in steps still describe a paper receipt book after emailed receipts start | None |
| i1-3-827980ed.7 | COPY | Incident runbook naming a retired log server | Newspaper leaver procedure that disables only the on-site account while access moved to a cloud directory | Risk is open accounts, not lost time |
| i1-3-1ff9c96c.3 | COPY | Running router config compared with the last approved copy | Pension fund officer reads the retention policy as of 1 March and each later edit's author | Version control of a document, not a configuration |
| i1-3-1ff9c96c.7 | COPY | git log and diff, revert the newest commit | Parking operator switch history: undo middle revision r47 while keeping the later r48 route | Not git; the faulty change is not the newest |

## Near scenes checked and kept apart

- 1-1 e1ccd45a.8 print queue vs no other print hold in the bank; 1-1 3ded6b7b.8 switch port alert vs i2-2-3daafe07.7
  (802.1X port report): different card and decision.
- 1-3 e75812c9.8 handheld scanners vs i1-3-827980ed.9 and i2-4 scanner questions: different card and decision.
- 1-3 1ff9c96c.7 VLAN change vs i1-3-a44608df.7 (map vs change log): different card, and the cameras theme was not used.

## Still weak

- No blind solve or independent review was run on the 46 new texts; the build checks (C1 to C25, private phrases,
  tells) pass, but pass 3 review is still owed.
- 73536b57.2 and 73536b57.3 now both have a manager owning a change another party performs; the scene differs
  (hotel wireless vs the earlier card question) but the decision is the same, as the card asks.
- 14ab29d1.7 now needs a small time subtraction; the slower period is the intended trap.
