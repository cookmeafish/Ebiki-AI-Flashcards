# Bank 2.4 review r8b (31 questions)

Scope: the 31 ids in r8b.ids (the scenario-copy rewrites of [bank-2-4-fixes-copy.md](bank-2-4-fixes-copy.md) and the r7
rewrites of [bank-2-4-review-r7.md](bank-2-4-review-r7.md) not given to reviewer r8a). Each was compared with every
**Scenario:**, worked example, decision path and common confusion of dev/careers/out/next/knowledge/d2b.md section 2.4,
with the other questions of its card, and with the blind solve notes in bank-2-4-r9-blind-solve.json and
bank-2-4-r8-blind-solve.json.

## Totals
- Reviewed: 31. PASS p1, p3 and p4 as they stand: 10. FAIL (any pass): 21, all rewritten. Dropped: 0.
- p1 FAIL: 3 (bfcdba56.3, d1d7e5a4.8, dde8a1a9.2). p3 FAIL: 20. p4: no fact failed.
- C22 and C16 kept: every level 1 scenario stays a level 1 scenario; level 1 wrong options name only cards of the same
  or an earlier 2.4 lesson (the build enforces it).
- Proof: fixes (/tmp/claude-1000/s/787807346055/scratchpad/r8bw/fixes.mjs, 21 entries, no drops; short-r8b.json is
  empty) applied with `.scratch/bank-2-4/apply-fixes.mjs` to a copy of the source
  (/tmp/claude-1000/s/787807346055/scratchpad/r8bsrc); `build-bank.mjs --preview --allow-short --src <copy> --package
  dev/careers/out/next/...`: "2377 questions ... no problems". C10 warnings left on these ids fall only on wrong
  options. The preview was then rebuilt from the repo source: "2377 questions ... no problems". The 31 ids hash the
  same at start and end: the repo bank was not edited.
- Primary sources read this session (p4): OWASP Forgot Password Cheat Sheet (reset tokens "single use and expire after
  an appropriate period", "invalidated after they have been used"); NIST CSRC Hash Functions project page ("The
  collision resistance strength in bits is equal to half of the output size of the hash function"). The birthday
  numbers were recomputed (square root of 10^6 is 1,000; 5,000 random codes give a shared code with probability about
  1 minus e^-12.5). The Toronto to Madrid flight length rests on r7's check of airline schedules. Everything else rests
  on the course text.

## Retelling judgments (strict but fair)
Kept as the card's own evidence, not a retelling: cf13f8ad.2 (renamed files plus a payment demand, read from a backup
report on a laptop), bfab7689.2 (a device in the keyboard line, found in an audit, no victims), bfab7689.9 (the listed
shared-machine indicator, no device found), c096651a.2 (a script virus, not the spreadsheet macro), c52ec2d9.2 (no
drop and rejoin; the clue is no company AP on site and no certificate check), f6d365d2.2 (one blocking pattern, no
missed updates), e44962e3.2, eb10f97f.3, f97f4f0b.2. Failed as retellings: e8724fb2.2 (valid read, holder elsewhere,
nothing forced, physical brute force the runner with the chapter's own why), fb7f69a2.2 (the comparison scenario: sign
in, sign out, sign in far away, concurrent fails for no overlap), cb64fc0e.3 (cooling set point by building login,
servers down, a traffic flood the runner).

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-a3fe1e40.4 | PASS | FAIL | PASS (course) | Key restated the stem ("byte for byte copy ... sent again" vs "a captured vote was sent again"); "from her own computer" ruled out both DDoS and hijacking. | Stem: 3,000 counts in an hour "all from her home address"; the log shows every request with the same vote token and signature as her 09:00 vote; the page stayed up. Options: "Application replay of her own valid vote" (key), "No change: a DDoS flooded the poll", "Session hijacking of her voting session", "Credential replay of her voter login hash"; detail = the token sentence. |
| i2-4-a3fe1e40.8 | PASS | FAIL | PASS (OWASP) | "opened the reset page for someone else" reads two ways (who opened it, whose page). | Stem: "someone copied a password reset link from the browser history of a shared showroom PC and opened it at 12:07; the reset page loaded and asked for a new password." Rest unchanged. |
| i2-4-b842e26b.7 | PASS | FAIL | PASS (course) | Two decoys map to the other two alerts and the third (credential replay) to none, so elimination left a 50:50 by plain reading. | Credential replay replaced by "Memory injection" (i2-3-61f00942): it puts code in a running process by other means; a crash right after an overlong input is a buffer overrun. |
| i2-4-bfab7689.2 | PASS | FAIL | PASS (course) | "Hardware keylogger" was the only physical option beside software decoys and an off-topic logic bomb. | Options: "Keylogger" (key), "Rootkit", "Bloatware", "Trojan" (a disguised program left by a contractor tempts a non-knower). Whys say what each is and that IT found a device. Level 1 rule allows only lessons 0 to 2, so no hardware card could be a decoy. |
| i2-4-bfab7689.9 | PASS | PASS | PASS (course) | Weak: tests the course's shared-machine indicator, a different setting from the hotel scenario, no device. | None. |
| i2-4-bfcdba56.3 | FAIL | PASS | PASS (course) | Three failed tries made online brute force partly fit; both blind solvers were unsure. | "after one failed try there"; lockout why "One failure did not lock the account"; brute force why "one failure before a success is not that". |
| i2-4-bfcdba56.6 | PASS | PASS | PASS (course) | Reads an artifact (registered vs unregistered device, badge log), a different decision form from .3's scene. | None. |
| i2-4-c096651a.2 | PASS | PASS | PASS (course) | Script virus; not the macro scenario. | None. |
| i2-4-c096651a.6 | PASS | PASS | PASS (course) | Trojan fits only the delivery line; the growing programs settle virus. | None. |
| i2-4-c52ec2d9.2 | PASS | PASS | PASS (course) | Weak: same name and password page are the evil twin's defining signs; setting and clue differ from Expo-WiFi. | None. |
| i2-4-cb64fc0e.3 | PASS | FAIL | PASS (course) | Retold the chapter's environmental scenario; only the key touched the room's conditions. | Stem: servers in a TV broadcaster's equipment room log condensation warnings overnight; four records. Options: "Humidity set point raised to 90% from a building login" (key), "Humidity sensor recalibrated under an approved ticket" (benign, also humidity), "A door-forced alarm on the equipment room", "A badge of a worker on leave used at the room door". |
| i2-4-cd6298dd.2 | PASS | FAIL | PASS (course) | Keylogger decoy off-topic; "no service key or code was used" ruled out RFID cloning by the stem; alarm time echoed the dock scenario. | Stem: "Staff opening up a self-storage site find the cash kiosk's front panel bent open with pry marks and its lock cylinder drilled out." Options: RFID cloning, Environmental attack, "Someone guessing the kiosk's service code", Physical brute force (key). |
| i2-4-ceb40b27.4 | PASS | FAIL | PASS (course) | The stem named the local firewall rule, ruling out the runner (vendor outage) and every decoy. | Stem: one server failed to download antivirus updates for a week; last night it sent 30 GB to a host it never contacted. Runner outage (partly), brute force, denial of service, key "Malware on the server, protecting itself and sending data"; edge: an outage explains the updates alone, not the transfer. |
| i2-4-cf13f8ad.2 | PASS | FAIL | PASS (course) | "A denial-of-service flood" decoy off-topic. | Replaced by "A bulk rename by a file sync tool" (benign, why: no odd ending on every file, no payment wallpaper). Worm is a later lesson, so not allowed at level 1. |
| i2-4-d1d7e5a4.8 | FAIL | PASS | PASS (course) | A keypad door lock is a "door or lock" clue, which the chapter files under physical attacks; the card is password attacks. | First incident: "the four-digit PIN of the timetable app's admin account was tried from 0000 upward, one PIN after another, until it matched at 3312"; whys and explain say account and PIN. |
| i2-4-dae45351.2 | PASS | PASS | PASS (course) | Phone app, not the extension scenario. | None. |
| i2-4-dae45351.6 | PASS | FAIL | PASS (course) | Stem frame nearly identical to bfab7689.6 ("reviews the activity of one unknown process", seed bank vs seed supplier). | Stem: "A security analyst at a regional bus company reads the EDR record for a program that a dispatcher's laptop started at logon." |
| i2-4-dde8a1a9.2 | FAIL | PASS | PASS (course) | Why "neither causes lockouts" is an absolute. | Why: "Both are built to stay under lockout thresholds, so lockouts are rare in either." Solver's echo of the course list is shared by the decoys too (WEAK). |
| i2-4-e1e9db1e.2 | PASS | FAIL | PASS (course) | Downgrade and replay decoys off-topic. | Options: Brute force (key), Password spraying, Credential replay (no failed guesses), Physical brute force (forces doors, not passcodes). |
| i2-4-e44962e3.2 | PASS | PASS | PASS (course) | Scheduled job, not the firewall-rule scenario. | None. |
| i2-4-e8724fb2.2 | PASS | FAIL | PASS (course) | Retold the RFID scenario (valid read, holder elsewhere, nothing forced, same runner and why). | Stem: lift footage shows a visitor holding a shoulder bag against nurses' badge pockets all morning; that night, clinic closed, the pharmacy door opens on a valid read of one of those badges. Options: Physical brute force, Environmental attack, Keylogger, RFID cloning (key). |
| i2-4-eb10f97f.3 | PASS | PASS | PASS (course) | Card's indicator; lockout limit clue is new. | None. |
| i2-4-eb10f97f.4 | PASS | PASS | PASS (course) | Seized script settings; runner and edge sound. | None. |
| i2-4-f6d365d2.2 | PASS | FAIL | PASS (course) | "while nobody is using the laptop" ruled out the user decoy; "filter is failing" ruled out by plain logic. | Stem: blocked 300 times "at regular intervals around the clock"; decoy "The laptop's security updates being blocked" (the other blocked-content pattern) replaces the failing filter; user decoy why: policy blocks are normal, one file around the clock is automated. |
| i2-4-f97f4f0b.2 | PASS | FAIL | PASS (course) | Decoys injection, replay, downgrade all off-topic (STRONG). | Options: Downgrade, Birthday (key), Physical brute force, Replay with whys tied to the tester's search. Collision left out (method vs outcome contest); brute force (password) is a later lesson. Still weak: lesson 9 offers no closer card. |
| i2-4-f97f4f0b.3 | PASS | FAIL | PASS (math) | Key restated the stem's surprise; decoys were plain false absolutes. | Ask "Which statement about the codes is accurate?" Options: "A pair is likely once about half the codes are used", "A pair shows that the code generator is faulty", "A pair is likely after about the square root of the codes" (key), "A pair shows that someone forged one of the codes"; explain gives 1,000 of a million. |
| i2-4-f97f4f0b.4 | PASS | PASS | PASS (NIST) | Half the output length confirmed. | None. |
| i2-4-f97f4f0b.6 | PASS | FAIL | PASS (NIST) | Ask said "tags" while stem and artifact say "codes". | Ask: "Which statement about a birthday search against these codes is accurate?" |
| i2-4-f9828ba1.5 | PASS | FAIL | PASS (course) | The key alone shared "ARP" with the artifact. | Options: "An evil twin posing as the library Wi-Fi", "Poisoned DNS answers for the catalog site", "A reflected flood hitting the switch", key "A local host posing as the router"; key why names ARP poisoning. |
| i2-4-fb7f69a2.2 | PASS | FAIL | PASS (r7 schedules) | Retold the account comparison scenario (sign in, sign out, sign in far away; concurrent fails for no overlap); the stem ruled out every decoy. | Sign-out removed: "She signed in at Toronto airport at 18:05 and then boarded a flight of about seven and a half hours to Madrid." Concurrent why: nothing shows two sessions open at once; Madrid sign-in long before she could land; 95 minutes in explain and key why. |
| i2-4-fc7c77b6.2 | PASS | FAIL | PASS (course) | Key copied the chapter's "evil twin, preceded by deauthentication" and was the only two-part option. | Every option two-part, each part used twice: "Jamming, then an evil twin", "Deauthentication, then an evil twin" (key), "Deauthentication, then DNS poisoning", "Jamming, then DNS poisoning". |

## Still weak
- f97f4f0b.2: level 1 decoys can come only from lessons 0 to 9; none is a close neighbor of birthday except collision,
  which is left out as contested.
- bfcdba56.3 and .6 both name concurrent session usage (scene vs artifact).
- fb7f69a2.2: concurrent is ruled out by absence of overlap evidence, not by a stated fact.
- No blind solve was run on these rewrites.
