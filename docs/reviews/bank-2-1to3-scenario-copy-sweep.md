# Bank 2.1 to 2.3: scenario copy sweep (writer brief rule 8)

Read-only sweep of `dev/careers/sources/security-plus-sy0-701/bank/2-1.json` (187), `2-2.json` (330) and `2-3.json`
(238) against `dev/careers/out/next/knowledge/d2a.md` sections 2.1 to 2.3 (every **Scenario:** paragraph, worked
example, decision path list, "Common confusions" example and comparison table). Same standard as
[the 2.4 sweep](bank-2-4-scenario-copy-sweep.md), with the line drawn as in [review r9](bank-2-4-review-r9.md):

- COPY: the question's scene and decision retell a specific chapter scenario or worked example (same setting, actor,
  sequence and deciding clue), with only names, numbers or places changed. A question that also restates the
  chapter's own rebuttal of the closest wrong answer counts as a copy.
- CLOSE: same idea and the same kind of evidence the card teaches, but a recognizably different situation, or a
  different decision asked about a similar scene (a method, a control, a first step). Acceptable.
- NONE: everything else, including every definition question with no scene.

## Summary

| Objective | Questions | COPY (of which borderline) | CLOSE | NONE |
|---|---|---|---|---|
| 2.1 | 187 | 17 (5) | 44 | 126 |
| 2.2 | 330 | 25 (7) | 106 | 199 |
| 2.3 | 238 | 17 (5) | 92 | 129 |
| Total | 755 | 59 (17) | 242 | 454 |

Borderline COPY rows: the retold scene is clear, but one detail differs enough that a second reader could call them
CLOSE. They still fail the rule as written, because the deciding clue and the answer are the chapter's. All 168
definition questions are NONE.

## 2.1 COPY

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i2-1-765d31b4.8 | 2 | Nation-state: "an intruder that has sat inside a defense contractor's design network for two years"; espionage: "quietly copies a defense contractor's aircraft designs over many months, never demanding anything"; threat actor: "custom tools that antivirus never flagged" | A summary of 22 months' dwell, a custom implant unknown to antivirus, defense contractors, no demands, design files taken. A montage of three chapter scenes with the same answer. |
| i2-1-75573ecf.8 | 2 | Unskilled worked example: "a web server log shows thousands of identical requests per second from a single tool user agent with no attempt to vary them" | The worked example drawn as a web server log: identical requests from one address with a tool user agent "FloodKit/1.0 (default)". Same clue, same answer. |
| i2-1-b0dd9537.8 (borderline) | 2 | Organized crime: "a city's servers are encrypted overnight and a note demands cryptocurrency" | A county library system's servers are encrypted with a note demanding cryptocurrency. The note adds a support desk instead of the leak threat, so one clue differs; the scene and answer are the chapter's. |
| i2-1-2cf358a6.2 | 1 | Shadow IT: "an audit finds the sales team storing customer lists in a free online spreadsheet tool linked to personal accounts" | An internal auditor finds instructors keeping student medical notes in a free note-taking app linked to their personal accounts. Team, data and app swapped; same finding, same answer. |
| i2-1-34d297c4.3 | 1 | Attributes: "why a disgruntled clerk could copy payroll files that a skilled outside group failed to reach. Answer: internal or external position ... the outsider was more skilled and still did not get in" | A receptionist exports the patient list that an outside crew with custom malware failed to reach; asks the same attribute question with the same answer. |
| i2-1-be91575f.2 | 1 | Exfiltration worked example: "a workstation that normally sends a few megabytes a day uploading 40 gigabytes to an unfamiliar cloud address overnight. That pattern is an exfiltration indicator; the motive still has to be inferred" | A drawing workstation that sends a few megabytes a day uploads 30 GB to an unknown storage site at 02:00, "nothing else known yet". Numbers changed only. |
| i2-1-7441fae3.2 (borderline) | 1 | Nation-state: "sat inside a defense contractor's design network for two years, deleting its own logs ... motivated by espionage" | An aerospace parts maker, an intruder hidden for 18 months deleting its own log entries, answer espionage. The hidden mail forwarding rule is new, the rest is the chapter scene. |
| i2-1-aacde5b1.2 | 1 | Blackmail: "attackers email an executive saying they hold copies of private board messages and will post them unless paid within 48 hours" | An email claims the sender holds the owner's private text messages and will pass them to a newspaper unless paid by Monday. Same scene, same answer. |
| i2-1-aacde5b1.5 | 1 | Blackmail: "The closest wrong answer, espionage, fails because the attacker announces the theft to extract payment instead of keeping it secret" | Intruder steals data, then emails the finance chief a price to keep it unpublished; the question asks why it is not espionage and keys the chapter's rebuttal. |
| i2-1-aacde5b1.6 (borderline) | 2 | Blackmail: "will post them unless paid ... Answer: blackmail, with financial gain as the end goal" | "We hold the member database. Pay us, or we sell it and tell the press." Keys the chapter's exact answer pair (blackmail and financial gain). |
| i2-1-aacde5b1.4 (borderline) | 2 | Organized crime: "servers are encrypted overnight and a note demands cryptocurrency, adding that stolen records will be posted if the city does not pay ... using blackmail as leverage" | A note on encrypted hospital servers adds that copied records go public unless paid; asks what the added line contributes (blackmail). Same note, asked one step narrower. |
| i2-1-32e687a4.4 | 2 | Motivation comparison: "a group takes a bank's website offline and posts a manifesto against its lending policy. Answer: philosophical or political beliefs" | An operator's investor site is flooded offline while a statement condemning its contracts is posted; same answer. Company and policy swapped. |
| i2-1-a602bca1.2 | 1 | Revenge: "two days after being fired, a former engineer's still-active remote access account is used to delete project files ... with no cause or public message" | Three days after a demotion, the technician's still-valid admin account wipes schedules, "no message or demand follows". Same sequence and deciding clue. |
| i2-1-a602bca1.4 | 2 | Revenge: same scenario | Log at an engineering consultancy: employee terminated, two days later a VPN login by that user deletes /projects/bridge. The chapter scene written as a log. |
| i2-1-065ea13c.2 | 1 | War: "during an armed conflict, malware shuts down parts of one country's power grid, and officials link it to the other side's military" | Two days after troops cross a border, malware wipes the largest phone carrier's routers, traced to the invading military. Power grid swapped for telecom. |
| i2-1-065ea13c.4 | 2 | War: same scenario | A government advisory during an armed conflict: the neighboring state's armed forces, destructive malware against rail signaling. Same scene as an advisory. |
| i2-1-065ea13c.3 (borderline) | 1 | War, common confusions: "War requires a nation-state behind it; a criminal outage of a power company is not war" | A criminal group locks a power company's control systems; why it is not war. The chapter's one-line example turned into the scene with its own reason as the key. |

Also noted, not counted (they reproduce the 2.1 comparison table rather than a scenario): i2-1-34d297c4.8 (the
profile "internal, department budget, usually low, unapproved file sync tool" is the table's shadow IT row) and
i2-1-f924dd16.8 (the matrix lines are the table's resources column with one value changed). Testing a table with its
own values is the card's evidence, but a reviewer applying rule 8's "reconstructing" strictly may want them reworded.

## 2.1 CLOSE (acceptable)

i2-1-595d0ac6.2, i2-1-595d0ac6.5, i2-1-595d0ac6.6, i2-1-765d31b4.2, i2-1-765d31b4.4, i2-1-765d31b4.6,
i2-1-75573ecf.2, i2-1-75573ecf.3, i2-1-75573ecf.5, i2-1-75573ecf.6, i2-1-75573ecf.7, i2-1-28f3af6b.2,
i2-1-28f3af6b.6, i2-1-28f3af6b.7, i2-1-28f3af6b.8, i2-1-5d300acf.2, i2-1-5d300acf.3, i2-1-5d300acf.4,
i2-1-5d300acf.6, i2-1-5d300acf.7, i2-1-5d300acf.8, i2-1-b0dd9537.3, i2-1-b0dd9537.5, i2-1-b0dd9537.7,
i2-1-2cf358a6.3, i2-1-2cf358a6.4, i2-1-2cf358a6.6, i2-1-2cf358a6.8, i2-1-d01a9792.4, i2-1-d01a9792.7,
i2-1-8023de74.4, i2-1-67047160.3, i2-1-7441fae3.4, i2-1-7441fae3.5, i2-1-33ce6508.4, i2-1-aacde5b1.3,
i2-1-32e687a4.2, i2-1-32e687a4.5, i2-1-a602bca1.3, i2-1-a602bca1.6, i2-1-cc44e0ba.2, i2-1-cc44e0ba.3,
i2-1-cc44e0ba.4, i2-1-2cf358a6.5

Notes on a few CLOSE calls: i2-1-28f3af6b.6 (an oil refiner's internal emails posted with environmental commentary)
is near the hacktivist pipeline scene but asks the method (hack and leak), not the actor; i2-1-28f3af6b.2 (site
flooded after a news story, a group names its cause) asks the actor, not the motive of the bank manifesto scene;
i2-1-2cf358a6.8 (proxy line "dept=Sales app=QuickSheets upload") echoes the sales team spreadsheet but as a different
piece of evidence among four lines; i2-1-cc44e0ba.4 (a boast after a tracker outage) is near the school website scene
but its deciding clue is the stated fun of watching complaints, and it asks the motive.

## 2.2 COPY

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i2-2-8b495cdb.6 | 1 | IM: "a chat message from a coworker's account with a 'shared budget file' link; the coworker later says they never sent it" | Chat log: a finance coworker asks to "check the tour budget sheet" with a link, then IT signs that account out after unusual sign-ins. Same scene as a log, same answer. |
| i2-2-691ab9ea.6 | 2 | Image-based: "opening an emailed 'invoice.svg' opened a browser tab showing a corporate sign-in page" | Endpoint log: mailed invoice_0912.svg opens in the browser, runs its script, loads a sign-in page. The chapter scene as a log. |
| i2-2-ca2f801f.6 | 2 | Voice call: "a caller claiming to be from the service desk asks an employee to approve 'a test push notification' ... used to defeat multifactor authentication" | Log: inbound call with caller ID "IT Service Desk", the user approves a push prompt, then a remote sign-in from a new device. Same sequence and answer. |
| i2-2-5e6ce1db.7 | 2 | Vector comparison: "malware reached a factory network that has no internet connection. Answer: a removable device vector" | Malware on the control network of a water treatment plant with no internet connection; removable device. Factory swapped for a plant. |
| i2-2-8b31aa6a.2 | 1 | Client-based: "a flaw is announced in a chat program installed on 3,000 laptops, and the patch must be pushed to each one" | A flaw in a note-taking app installed on all 900 laptops, key "each laptop's copy must be updated". Program and count changed. |
| i2-2-52b7c44c.2 | 2 | Unsupported: "a newly published flaw affects an old operating system still running on a lab workstation, and the vendor says no fix will be released" | "A newly published flaw affects the old operating system on the ticket kiosks ... The vendor says no fix will be released." Near word for word. |
| i2-2-3daafe07.6 | 2 | Wired: "a contractor's small device found behind a printer has been sending data out for weeks; it was plugged into an active wall jack" | A small computer taped under the reception desk, cabled to the wall jack, "sending data out for weeks". Printer swapped for a desk. |
| i2-2-e2b7ce9e.3 | 2 | Bluetooth: "a manager's phone contacts appear on a stranger's laptop after a train journey, though the manager never paired with anything. Answer: bluesnarfing" | A sales rep's contacts and calendar posted online after a conference; she never paired her phone with anything. Same clue and answer, journey swapped. |
| i2-2-0ea4ef17.9 | 2 | Open ports: "an internet scan of the company's range shows a remote administration service answering on a branch router, though no one administers it from outside ... default credentials fails because the clue describes the exposed service" | An internet scan of the range shows a remote desktop login answering on a kiosk nobody manages from outside, "no sign-in attempts have been seen yet" (the chapter's rebuttal of default credentials built in). |
| i2-2-d05d1d80.2 (borderline) | 1 | Default credentials: "lobby cameras ... installed them with factory settings ... an unsupported system, fails because the cameras are current models" | Warehouse sensors installed last spring still accept the quick start guide login, "current models with vendor support". No traffic to an unknown network, but the deciding clue and the built-in rebuttal are the chapter's. |
| i2-2-de32c64f.2 | 1 | Supply chain: "ransomware hits forty small businesses on the same night; all use the same IT support company, whose remote management tool launched the malware" | Thirty accounting offices; the same remote access tool of their shared IT support firm runs a script that deletes every office's backups on one night. |
| i2-2-867735a5.2 (borderline) | 1 | Social engineering: "a caller who sounds like a senior manager pressures a new help desk worker to reset a password 'before the board meeting starts.' Answer: ... authority and urgency" | A caller claiming to be the regional director needs the salary file in ten minutes "for a board meeting"; keys authority and urgency. The request differs, the scene and levers do not. |
| i2-2-867735a5.6 (borderline) | 1 | Social engineering: "a technical exploit, fails because no system flaw was used; the worker was persuaded"; voice call: approving a push for a caller from the service desk | A clerk approves a sign-in prompt after a caller says IT needs it, "No software flaw was used at any point"; answer human vectors. Restates the chapter's rebuttal over its voice scene. |
| i2-2-9587385b.2 | 2 | Spear phishing: "only the finance director receives an email that mentions her real upcoming audit and links to a 'shared audit folder' sign-in page" | Only one lab technician receives an email naming her real paper under review with a "reviewer portal" sign-in; "she is not an executive" removes the chapter's whaling aside. |
| i2-2-9587385b.8 | 2 | Spear phishing: same scenario, "(and, as she is a senior executive, whaling fits too)" | Only the chief executive receives an email naming her real board vote date, linking to a sign-in page for the board papers; whaling. |
| i2-2-9587385b.4 | 1 | Phishing worked example: "the link text reads 'portal.examplecorp.com' but hovering shows the real target 'examplecorp-portal.sign-in-check.net'" | Shown text portal.harvestline.example, real target harvestline.example.account-check.test/signin; mismatched destination. The worked example with the company renamed. |
| i2-2-ae80dcbc.7 | 2 | Vishing: "a call showing the bank's real number; the caller asks her to confirm her card PIN to 'stop a fraudulent charge'" | Call log: caller ID "Credit Union Fraud Desk", "a fraudulent charge must be stopped at once", member reads a code aloud. |
| i2-2-57f77aca.4 | 1 | Smishing: "texts saying 'Your road toll is overdue, pay within 24 hours to avoid a fine' with a short link"; worked example: "a link that hides its real destination" | "TOLL NOTICE: unpaid balance 4.75. Pay within 24 hours to avoid a 50.00 fine" plus a short link; asks which detail hides the destination. Scenario text and worked example point together. |
| i2-2-57f77aca.8 (borderline) | 1 | Smishing: the toll scenario and the worked example "Parcel held: customs fee 1.99 due" | The two keyed lures among five are "a text about a parcel held for a small fee" and "a text saying a toll is unpaid": the chapter's two examples. |
| i2-2-95ceb31a.2 | 1 | Disinformation: "newly created accounts posts identical claims that a food company's product made children sick, citing a lab report that does not exist" | 200 accounts created last week post the same claim that a bottled water batch contains lead, "cite a lab report that does not exist". |
| i2-2-04f1fe75.2 (borderline) | 1 | Impersonation: "a person in a utility company vest says he must check the electrical panel in the server room ... and the receptionist lets him in. Answer: impersonation backed by a pretext" | A man in a courier uniform says he must hand a package to the director in person and the receptionist waves him through; impersonation. Uniform, errand and place swapped. |
| i2-2-127e20b6.2 | 1 | Watering hole: "engineers at several aerospace firms are infected after visiting a trade association's events page ... the site was the real association site, compromised" | Accountants at several credit unions infected after reading the real site of their trade association, altered by attackers, no message sent. Industry swapped. |
| i2-2-127e20b6.4 (borderline) | 2 | Watering hole: same scenario | Engineers at an aircraft parts maker and one other parts maker infected from a professional forum they visit daily; asks the strategy (watering hole) over the drive-by mechanism. Same industry and deciding clue. |
| i2-2-7c218a79.2 | 1 | Brand impersonation: "customers receive an email with a parcel company's exact logo and colors saying a delivery failed, linking to a page that asks for card details" | Customers of a streaming service get an email with the exact logo and colors saying a payment failed, linking to a card details page. |
| i2-2-3508513c.8 (borderline) | 2 | Web lure comparison: "users who type a supplier's address with one letter doubled land on a page ... Answer: typosquatting"; confusion: "A typosquatted page often uses brand impersonation too, but the misspelled address is the decisive clue" | Staff type the billing vendor's address with one letter doubled and land on a page with the vendor's logo; "MOST precisely" typosquatting. The logo is added to stage the chapter's confusion. |

## 2.2 CLOSE (acceptable)

i2-2-a91a6faa.5, i2-2-c4741f77.3, i2-2-c4741f77.6, i2-2-c4741f77.8, i2-2-1c5ae044.4, i2-2-1c5ae044.5,
i2-2-1c5ae044.8, i2-2-8b495cdb.2, i2-2-8b495cdb.8, i2-2-691ab9ea.3, i2-2-691ab9ea.4, i2-2-691ab9ea.5,
i2-2-691ab9ea.7, i2-2-05a2b6bb.2, i2-2-05a2b6bb.3, i2-2-05a2b6bb.5, i2-2-05a2b6bb.9, i2-2-ca2f801f.4,
i2-2-ca2f801f.7, i2-2-ca2f801f.9, i2-2-5e6ce1db.2, i2-2-5e6ce1db.3, i2-2-5e6ce1db.6, i2-2-5e6ce1db.9,
i2-2-4037b670.2, i2-2-4037b670.5, i2-2-8b31aa6a.3, i2-2-8b31aa6a.4, i2-2-8b31aa6a.5, i2-2-8b31aa6a.6,
i2-2-8b31aa6a.8, i2-2-8b31aa6a.9, i2-2-52b7c44c.4, i2-2-52b7c44c.5, i2-2-52b7c44c.7, i2-2-52b7c44c.8,
i2-2-307fa1c4.4, i2-2-14b90d03.2, i2-2-14b90d03.3, i2-2-14b90d03.5, i2-2-14b90d03.7, i2-2-3daafe07.2,
i2-2-3daafe07.9, i2-2-e2b7ce9e.2, i2-2-e2b7ce9e.4, i2-2-e2b7ce9e.6, i2-2-e2b7ce9e.9, i2-2-0ea4ef17.2,
i2-2-0ea4ef17.3, i2-2-0ea4ef17.4, i2-2-0ea4ef17.5, i2-2-d05d1d80.3, i2-2-d05d1d80.4, i2-2-d05d1d80.5,
i2-2-d05d1d80.7, i2-2-d05d1d80.8, i2-2-d05d1d80.9, i2-2-5e68d194.2, i2-2-5e68d194.4, i2-2-5e68d194.6,
i2-2-de32c64f.7, i2-2-de32c64f.9, i2-2-7ed0784b.2, i2-2-65e2fa17.5, i2-2-65e2fa17.8, i2-2-867735a5.7,
i2-2-867735a5.8, i2-2-9587385b.3, i2-2-9587385b.6, i2-2-9587385b.9, i2-2-ae80dcbc.2, i2-2-ae80dcbc.3,
i2-2-ae80dcbc.5, i2-2-ae80dcbc.6, i2-2-ae80dcbc.9, i2-2-57f77aca.2, i2-2-57f77aca.9, i2-2-95ceb31a.3,
i2-2-95ceb31a.4, i2-2-95ceb31a.5, i2-2-95ceb31a.6, i2-2-95ceb31a.8, i2-2-04f1fe75.3, i2-2-04f1fe75.5,
i2-2-04f1fe75.8, i2-2-04f1fe75.9, i2-2-fb0ca70e.2, i2-2-fb0ca70e.3, i2-2-fb0ca70e.5, i2-2-fb0ca70e.6,
i2-2-fb0ca70e.7, i2-2-56057007.6, i2-2-56057007.8, i2-2-56057007.9, i2-2-127e20b6.3, i2-2-127e20b6.7,
i2-2-127e20b6.9, i2-2-7c218a79.5, i2-2-7c218a79.7, i2-2-3508513c.2, i2-2-3508513c.4, i2-2-3508513c.9,
i2-2-27f7e27b.2, i2-2-27f7e27b.4, i2-2-27f7e27b.7, i2-2-27f7e27b.8

Notes on a few CLOSE calls: i2-2-127e20b6.7 (a proxy log: engineers at a medical device maker load their society's
events page and a script added two days ago) shares the watering hole scene's setting, but its deciding clue is the
newly added script, not who was infected; i2-2-14b90d03.7 (a survey shows the staff network's name broadcast open in
the parking lot) has the evil twin's clue but no victims or captured sign-ins; i2-2-5e6ce1db.2 (free branded drives
from a trade show) runs the baiting sequence on a giveaway, not found drives; i2-2-d05d1d80.5 (a kiosk router sending
traffic to an unknown network, telnet log of factory pairs) and i2-2-d05d1d80.8 (300 cameras on factory logins, asks
the best action) sit near the lobby camera scene but decide from a log or ask a fix; i2-2-fb0ca70e.3 keys the worked
example's call-back rule, which is also the card's main control; i2-2-27f7e27b.7 (one laptop, an ad script on a news
article, "user opened no file") keeps the drive-by rebuttal but not the scene of several laptops on one site.

## 2.3 COPY

| id | level | chapter passage it retells (short quote) | why it is a copy |
|---|---|---|---|
| i2-3-61f00942.5 | 2 | Memory injection: "a word processor opening a web browser process, writing into its memory and starting a thread there; the browser then connects to an unknown server" | A PDF reader reserves space in the chat client, writes a library path, starts a thread that loads it; the chat client then uploads to an unknown server. Same sequence and answer. |
| i2-3-703cc06a.2 (borderline) | 1 | Buffer overflow mechanism: "The program reserves, say, 64 bytes for a name and copies input into it with no length check" | A service reserves 64 bytes for each meter label and copies whatever arrives; key "a bounds check on the label's length". The chapter's own illustration, name swapped for label. |
| i2-3-703cc06a.5 | 2 | Buffer overflow: "crashes whenever a username of several thousand characters is submitted, and the crash log shows the return address overwritten with repeated letters"; worked example: "an instruction pointer of 0x41414141" | Crash report: field length 3000 starting with A, instruction pointer 0x41414141. Scenario and worked example together. |
| i2-3-5fd5cff8.4 | 2 | Race worked example: "a privileged program checks that a user may write to a temporary file, the attacker then replaces that file with a link to a protected system file" | A write-up: the attacker waits until a backup program confirms access to a temporary file, then replaces it with a link to a protected file; key "checking and using the file as two steps". |
| i2-3-5e42802a.5 | 2 | Malicious update: "a vendor-signed update for an IT monitoring tool begins making connections to an unknown domain two weeks after installation, at many unrelated companies" | A vendor-signed patch to a network management tool contacts an unknown domain ten days after install, "dozens of unrelated companies saw the same". |
| i2-3-1e85c350.6 (borderline) | 2 | OS-based: "a vendor bulletin describes a kernel flaw that lets any logged-in user gain full system rights; the fix has been released. Answer: an OS-based vulnerability ... to be patched after testing" | A kernel driver flaw gives system rights, the vendor has published a fix; key "OS-based; test and apply the patch". The flaw is remote rather than local, the rest and the two-part answer are the chapter's. |
| i2-3-ffadd305.9 (borderline) | 2 | Stored XSS: "a user posts a product review containing a script tag; afterwards, every visitor ... sends their session cookie to an outside address"; SQLi scenario "' OR 1=1 --" and worked example "UNION SELECT ... FROM users" | Four log lines: the keyed line posts a review with a script that fetches an outside address; the two decoy lines are the chapter's SQLi scenario and worked example. A montage of chapter examples. |
| i2-3-974dbcd5.4 | 1 | SQLi worked example: "GET /search?q=shoes%27%20UNION%20SELECT%20username,password%20FROM%20users--" shows "an encoded quote followed by UNION SELECT, a sign of an attempt to pull a second table" | Log: id=42%27 answered 500, then id=42 UNION SELECT email,pwd FROM users; "probing the query for injection". Same evidence and conclusion. |
| i2-3-974dbcd5.9 (borderline) | 2 | SQLi mechanism: "SELECT * FROM users WHERE name = '" + input + "'" ... "' OR 1=1 --" ... "the comment marks drop the rest" | The built query "SELECT * FROM staff WHERE name = '' OR 1=1 -- ' AND pin = '1234'"; key: the two hyphens. The chapter's worked query, table renamed, asking its own step 3. |
| i2-3-5aa8abf4.3 (borderline) | 1 | XSS worked example: "a tester types a script tag that calls alert(1) into a search box, and the results page shows a pop-up box ... demonstrates reflected XSS" | A tester's crafted link puts a script in the search term, the results page echoes it and a box pops up; reflected XSS. Delivered by link instead of typing. |
| i2-3-5aa8abf4.5 | 2 | XSS worked example: same, "The input was placed in the page without encoding and the browser ran it" | Typed into the store finder: a script tag that calls alert(1); a pop-up shows 1; key "the page placed the input without encoding it". The worked example and its explanation. |
| i2-3-8784cc77.2 | 1 | Firmware: "a server's remote management controller has a flaw that lets attackers control the machine even when the operating system is freshly reinstalled" | The OS is reinstalled on a compromised server and within an hour the attacker is back through the remote management controller. |
| i2-3-01cada93.3 | 1 | Cloud: "a search engine indexes a company's cloud storage container full of scanned passports; the container was set to public during a test" | A search engine indexed patient X-rays from the chain's hosted storage bucket, which its own team set to public for a vendor demo. |
| i2-3-9e632540.3 | 1 | Supply chain: "a newly announced flaw in a common open-source component affects hundreds of products, and the security team cannot tell which of its applications include it ... an SBOM would answer the question ... patches for the component already exist" | A newly announced flaw in a common open-source component; the team cannot tell which of its 300 applications include it, fixed versions are out; key SBOM. Near word for word. |
| i2-3-75b00eaa.6 | 2 | Crypto: "an audit finds a payment application that still allows TLS 1.0 ... and stores customer passwords as unsalted MD5 hashes ... misconfiguration, is partly right but less precise" | An audit finds a payment page that still allows TLS 1.1 and signs with SHA-1; "MOST precisely" cryptographic. Versions and hash swapped. |
| i2-3-7e2a523e.6 | 2 | Side loading: "an employee installs a game on a company Android phone from a forum link ... the phone then starts sending contacts to an unknown server ... jailbreaking, fails because the employee did not remove the OS restrictions" | Report on a company Android phone sending its contact list to an unknown server: integrity check pass, app "ScoreMax" from a downloaded file. The scene as a report with the rebuttal built in. |
| i2-3-602a2706.2 | 1 | Jailbreaking: "the MDM console reports that an executive's iPhone fails its integrity check and has a third-party package manager installed" | The MDM console reports a sales rep's iPhone fails its integrity check and apps run with root privileges. |

## 2.3 CLOSE (acceptable)

i2-3-5604c2bf.7, i2-3-5604c2bf.9, i2-3-61f00942.2, i2-3-61f00942.3, i2-3-61f00942.4, i2-3-61f00942.6,
i2-3-61f00942.7, i2-3-703cc06a.6, i2-3-703cc06a.7, i2-3-a57c6062.2, i2-3-a57c6062.3, i2-3-a57c6062.6,
i2-3-a57c6062.7, i2-3-a57c6062.8, i2-3-a57c6062.9, i2-3-5fd5cff8.3, i2-3-5fd5cff8.5, i2-3-e5f1bb9c.3,
i2-3-e5f1bb9c.4, i2-3-e5f1bb9c.5, i2-3-5e42802a.2, i2-3-5e42802a.4, i2-3-5e42802a.6, i2-3-5e42802a.8,
i2-3-1e85c350.3, i2-3-1e85c350.4, i2-3-1e85c350.5, i2-3-1e85c350.7, i2-3-1e85c350.9, i2-3-ffadd305.2,
i2-3-ffadd305.6, i2-3-974dbcd5.2, i2-3-974dbcd5.5, i2-3-974dbcd5.8, i2-3-5aa8abf4.2, i2-3-5aa8abf4.4,
i2-3-5aa8abf4.8, i2-3-61f4ddd4.8, i2-3-8784cc77.7, i2-3-8784cc77.9, i2-3-820fe2b5.2, i2-3-820fe2b5.3,
i2-3-820fe2b5.5, i2-3-820fe2b5.7, i2-3-820fe2b5.9, i2-3-e7fa81f3.2, i2-3-e7fa81f3.3, i2-3-e7fa81f3.4,
i2-3-e7fa81f3.5, i2-3-d7ef2ed9.2, i2-3-d7ef2ed9.4, i2-3-751d05b0.2, i2-3-751d05b0.3, i2-3-751d05b0.4,
i2-3-751d05b0.6, i2-3-751d05b0.7, i2-3-f980ec9a.2, i2-3-f980ec9a.4, i2-3-f980ec9a.5, i2-3-01cada93.2,
i2-3-01cada93.5, i2-3-01cada93.6, i2-3-01cada93.7, i2-3-1e399052.4, i2-3-1e399052.5, i2-3-72607afc.2,
i2-3-72607afc.4, i2-3-37a7857a.2, i2-3-37a7857a.4, i2-3-37a7857a.5, i2-3-9e632540.2, i2-3-9e632540.4,
i2-3-75b00eaa.2, i2-3-75b00eaa.3, i2-3-75b00eaa.4, i2-3-75b00eaa.5, i2-3-75b00eaa.7, i2-3-75b00eaa.8,
i2-3-75b00eaa.9, i2-3-ad6a05c1.2, i2-3-ad6a05c1.3, i2-3-ad6a05c1.4, i2-3-ad6a05c1.6, i2-3-4153d393.2,
i2-3-4153d393.4, i2-3-4153d393.5, i2-3-7e2a523e.4, i2-3-602a2706.5, i2-3-0a880ba1.2, i2-3-0a880ba1.3,
i2-3-0a880ba1.4, i2-3-0a880ba1.6

Notes on a few CLOSE calls. Four questions redraw a chapter scene or worked example as an artifact but ask a
different decision, which the 2.4 sweep counted as CLOSE: i2-3-61f00942.6 (the injection scene as sensor events;
asks which line makes the code run), i2-3-a57c6062.6 (the two withdrawals of 100 as a log; asks the fix),
i2-3-5fd5cff8.5 and i2-3-e5f1bb9c.3 (the temporary-file-to-link worked example as a trace; ask the attacker's line and
what time of use means), i2-3-5e42802a.8 (a signed monitoring agent calling out on day 9; asks what the matching hash
rules out). A stricter reader could move them to COPY, i2-3-a57c6062.6 first, since its log is the chapter's numbers
unchanged. i2-3-751d05b0.2 (guest code installs a host service and changes two other guests) and i2-3-f980ec9a.2 (a
new guest reads another tenant's keys from memory) test the card's defining evidence in a different form from the
chapter's test VM reading files and new disk holding invoices.

## Not verified

Judged from each question's stem, bullets, artifact, ask and keyed answer; the option "why" texts and explanations
were not read, so a retelling that sits only in an explanation would be missed. Chapter sections outside 2.1 to 2.3
were not compared, and no question was compared with other banks for reused settings.
