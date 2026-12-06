# Bank 1.2: rewrites of the 50 scenario copies

Follows [bank-1-x-scenario-copy-sweep.md](bank-1-x-scenario-copy-sweep.md) (its 1.2 COPY rows) and the way the same job
was done for 2.4 ([bank-2-4-fixes-copy.md](bank-2-4-fixes-copy.md), judged in [review r9](bank-2-4-review-r9.md)).
Each of the 50 was judged against d1.md section 1.2 (every **Scenario:**, example, worked example and common confusion).
Verdict: all 50 COPY, the 26 borderline ones included (each keeps the chapter scene's setting shape, actor role,
sequence and deciding clue with only names, numbers or places changed). None kept as CLOSE, none dropped.

Every rewrite keeps its id, card (`item`), level, kind and pick; `rev` is raised by the apply script only. New wrong
options name only cards the original question already named, or `null`. Level 1 rewrites stay at 4 sentences or fewer
and are answerable from the card text. Fixes: `/tmp/claude-1000/s/787807346055/scratchpad/cw2/fixes-1-2.mjs` (format of
`.scratch/bank-2-4/r9-fixes.mjs`, no drops).

Proof: applied with `.scratch/bank-2-4/apply-fixes.mjs` to a fresh copy of the repo source
(`/tmp/claude-1000/s/787807346055/scratchpad/cw2src`); `build-bank.mjs --preview --allow-short --src <copy> --package
dev/careers/out/next/security-plus-sy0-701.json` prints "2375 questions ... no problems" (C10 warnings left on rewritten
ids fall only on wrong options). The preview was then rebuilt from the repo source: "no problems". A word-overlap scan of
every new stem, bullet and artifact against bank/1-1.json to 2-4.json found no reused scene (highest matches share only
generic words). The repo bank was not edited.

## Rewrites

| id | verdict | chapter passage it retold | new situation | departure |
|---|---|---|---|---|
| i1-2-dddf60a9.5 | COPY (borderline) | Mini-example row: customer list emailed to a personal account | Cruise booking agent sends a passport list to the wrong hotel, whose staff read it | Mistake, not theft; stem no longer rules out integrity and availability by name |
| i1-2-b6050128.2 | COPY (borderline) | Manager denies approving a payment; prove it | Highway department requires outside inspectors' bridge reports to carry proof a court can check | A filing rule set in advance, no denial |
| i1-2-b6050128.8 | COPY (borderline) | Email shown as "Signed by ..., verified" | Seed bank auditor runs a verification tool on an exported lab report | Tool output on a file, not a mail client |
| i1-2-0a8d33e2.3 | COPY (borderline) | Contractor logs in and is denied the finance share | Airline dispatcher signed in sees the approve-fuel button greyed out | Ask now names the blocked action |
| i1-2-f3ff4328.3 | COPY | Password then a first-pet question | Dock terminal asks a six-digit passcode then a memorized swipe pattern | Two knowledge items that look like two different things |
| i1-2-bcae1bd8.3 | COPY (borderline) | Only company laptops on the wireless network even with valid passwords | Dialysis center: only its own infusion pumps may upload; a vendor's demo pump refused | No people or passwords; decoys rebuilt (shared password, model check, address allowlist) |
| i1-2-bcae1bd8.4 | COPY | Company laptops only; MAC filtering spoofable | Pen test at a container terminal got a laptop on by copying a scanner's hardware address | Clue is a test finding; decoys passphrase and hidden network name |
| i1-2-bcae1bd8.8 | COPY | Certificate lines Subject, Issuer, EKU, key in TPM | Switch log: radio console presents a certificate, signs a challenge, is admitted | Admission log, not a certificate dump |
| i1-2-218c54fb.4 | COPY | Nurse and pharmacist job functions, inherited by job | Ski resort portal: one rights set per title on the offer letter | Clue form is the hiring step |
| i1-2-218c54fb.5 | COPY | 2,000 users and 500 shares, nobody can say who has what | Water board auditor's list of chemical-order approvers takes three days | Clue is an audit request |
| i1-2-ffabbe55.6 | COPY (borderline) | Compare with the standard before certification or an audit | Pipeline operator's own team gives the board a ranked, costed list after six weeks | No audit in the stem; the audit stays a wrong option |
| i1-2-11f54fd8.4 | COPY (borderline) | Already on the VPN, still checked per request | Translation agency shuts its VPN; every request judged from any network | Network removed rather than kept |
| i1-2-d7797bd7.5 | COPY (borderline) | Gateway in front of payroll receives an allow instruction | Stadium: agent on each laptop holds traffic until a risk service says go | Client-side agent instead of a gateway |
| i1-2-b7e50561.2 | COPY (borderline) | Sign-in from a new country at an unusual hour | Museum guide on a borrowed tablet in the gift shop gets a phone code prompt | Same building, device is the only signal |
| i1-2-b7e50561.4 | COPY (borderline) | Policy table low allow, medium MFA, high block | Ride-hailing driver app: usual phone, new phone with face match, impossible travel refused | Signals are phone and travel speed |
| i1-2-380bde66.2 | COPY (borderline) | contractor-vpn whole network to one host | Stock photo agency replaces a whole-server login with a per-freelancer upload page | One folder, not one app |
| i1-2-380bde66.3 | COPY | Phished sales account reaches only its regional CRM | Malware on a parking garage pay station can reach only the payment service | A device, not an account |
| i1-2-380bde66.8 | COPY | Rule before/after: any range and port to one host, 443, 8 h | Cinema chain narrows a service account's database grant to read on one schema | Database grant, not a network rule |
| i1-2-479731d1.2 | COPY (borderline) | Finance role, compliant devices, business hours | Ferry operator: crew open the cargo manifest only while on shift and with a healthy tablet | Duty roster instead of clock hours |
| i1-2-2ba8977f.2 | COPY (borderline) | The chapter's own PA question | Observatory design review traces an approval to the component that sets up the gateway and a client credential | Credential to the client |
| i1-2-2ba8977f.8 | COPY | open session ... ttl=3600, close an hour later | Forensic lab: messages to a laptop agent and a gateway, then a teardown when approval is withdrawn | Withdrawal, two enforcement parts |
| i1-2-d12236b3.8 | COPY | PE log with trust score and GRANT | Dispatch center log: request checked against an hours rule, DENY, logged and passed on | Deny on a time rule; no posture or threat inputs (kept apart from card question .7) |
| i1-2-0b9395bf.3 | COPY (borderline) | Any device past the gateway reaches every data center server | Brewery network drawing: brewing controls, orders and email behind one gateway | Read from a drawing, three named systems |
| i1-2-0b9395bf.4 | COPY | One gateway, a segment of servers, fix in line with Zero Trust | Red team hops from a vet hospital kiosk to billing, pharmacy and imaging | Clue is a red team result |
| i1-2-0b9395bf.8 | COPY | Before/after PEP layout with hr-app, payroll, git | Hydro utility reachability test before and after | Test output, not a layout |
| i1-2-b241c9e1.2 | COPY (borderline) | Backup service calling an API is a subject | Data logger script asks the forecasting service for upload permission | Script on a field device |
| i1-2-b241c9e1.4 | COPY (borderline) | Valid account on a personal tablet gets read-only | Harbor pilot, two port-issued tablets, one missing disk encryption | Both company-owned; key is the device state |
| i1-2-b241c9e1.8 | COPY | svc-backup record, managed and patched host, write | Zoo ticketing record: valid service account refused because its host is unpatched | DENY instead of GRANT |
| i1-2-2dbfd6d2.8 | COPY | PEP terminate line, reason PA_revoke | Concert hall: box holds a connection, passes it on, opens it, counts traffic | Holding and metering, no termination |
| i1-2-4464ac34.2 | COPY | Keep vehicles from the glass entrance, staff walk in | Service station cash machine at risk of ram raids, customers walk up | Target is a machine; decoy is an alarm |
| i1-2-a47c7ca5.2 | COPY | Staff let others through the data center door | Exchange visitors squeeze through a turnstile two at a time | Turnstile bypass |
| i1-2-a47c7ca5.7 | COPY | Interlock rule set for the outer and inner doors | Film archive vestibule event log: occupancy sensor counts two, inner door held | Events, not settings |
| i1-2-bbe3e8cc.6 | COPY | Mark the campus edge, cameras see in from outside | Car auction yard must stay visible to police patrols on the street | Observers are passing patrols |
| i1-2-bbe3e8cc.7 | COPY (borderline) | Perimeter spec: mesh fence, gates, cameras, lighting | Scrap yard walk-through findings: vestibule, bollards, low fence, unlit gate | Findings list; wrong options now vestibule and bollards instead of cameras and badges |
| i1-2-0b16de98.7 | COPY | motion, object=person, clip under a case number | Concert arena gate camera face match to a banned list, clip saved | Face recognition |
| i1-2-7daeebda.3 | COPY (borderline) | Remove a former employee's access to every door | Hospice night nurse loses her badge on the bus | Lost badge, not a leaver |
| i1-2-1d27ddab.2 | COPY | Rear lot footage after dark too poor | Police ask a plant nursery for a night clip that shows only dark shapes | Clue is a police request |
| i1-2-92e8e207.6 | COPY (borderline) | Glass wall onto a corridor or shop floor | Hotel luggage room shares a thin plywood wall with a 24-hour lobby | Wood instead of glass |
| i1-2-b1e0e898.7 | COPY (borderline) | Panel event PIR storeroom active, restored, dispatch | Restaurant wine cellar PIR alarm; guard finds a space heater switched on | False alarm; every option now names the heater |
| i1-2-1227072e.3 | COPY | Floor directly in front of a display case | Fishing port: only the bottom step of the radio mast ladder | A ladder step |
| i1-2-cd158454.3 | COPY (borderline) | People in the hallway beyond the glass wall | Rowing club shed sensor sees people on the dock through a wooden wall | Wood, outdoors |
| i1-2-cd158454.6 | COPY (borderline) | Warehouse floor including behind plywood partitions | Theme park shop unit must also cover the stockroom behind drywall, no cabling | Two rooms, a wiring constraint |
| i1-2-cd158454.7 | COPY (borderline) | Installer note: range reduced, re-aimed | Print shop alarm log: van moving beyond a drywall wall, range limited to 6 m | Log with its cause; key reworded so it does not echo the stem (C25) |
| i1-2-16c4c6d2.7 | COPY | Honeypot SSH login alert, investigate the address at once | Shipyard decoy print server port sweep | Scan, no login |
| i1-2-16c4c6d2.8 | COPY (borderline) | Montage of the four chapter decoy scenes | Pet insurer alerts: decoy remote desktop login, decoy file copied to USB, scam call to a directory-only number, decoy hopping | Key is the third alert; the copied file is now a trap |
| i1-2-36635eb8.2 | COPY | Researchers watch web to database to domain controller | Satellite operator records credential hunting from machine to machine | Purpose is the hunt for passwords |
| i1-2-36635eb8.7 | COPY | Three-hop decoy design, isolated, full capture | Dairy cooperative build list of six decoy hosts with fake traffic | Inventory, not a path |
| i1-2-2b388cf0.2 | COPY (borderline) | admin_passwords spreadsheet opened on a share | Perfume maker's fake VPN key archive alerts when copied | Copy trigger |
| i1-2-2b388cf0.7 | COPY (borderline) | File server audit event for a decoy .xlsx | Labor union decoy document's beacon hit at a separate alert service | Key changed from file auditing to the callback (same decision: which watch mechanism recorded it) |
| i1-2-1d176e79.5 | COPY | Know if the customer database is stolen though unnoticed | Genealogy site worries a research partner resells exports | Per-partner tracing |

## Still weak (for the reviewers)
- i1-2-b1e0e898.7 now shows a heater false alarm. Card question i1-2-92e8e207.5 (warm ovens, a dual-technology unit)
  is near in theme but asks another decision; please judge.
- i1-2-218c54fb.5, i1-2-4464ac34.2 and i1-2-a47c7ca5.2 keep the original's decoy design (process fixes, a barrier that
  blocks walkers, a sign and a camera); a non-knower may narrow to two but not land on the key alone.
- i1-2-7daeebda.3 at level 1: the card text names lost badges as a risk but not disabling a badge; the original key
  was the same and passed.
- Not blind solved; the usual review passes (p1 to p4) still have to run on all 50.
