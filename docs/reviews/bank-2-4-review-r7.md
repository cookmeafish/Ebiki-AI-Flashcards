# Bank 2.4 review r7 (15 questions)

Scope: the 11 questions rewritten in r6 (docs/reviews/bank-2-4-review-r6.md) and 4 earlier passes that a blind solver
found close to the chapter's own scenarios (a3fe1e40.8, fb7f69a2.4, ef4f3aca.4, c38bb400.4). Every question was compared
with every **Scenario:** paragraph and example in dev/careers/out/next/knowledge/d2b.md section 2.4 and with the other
questions of its card. Blind solve notes weighed: docs/reviews/bank-2-4-r7-blind-solve.json and
bank-2-4-p2b2-solve.json.

## Totals
- Reviewed: 15. Passed p1, p3 and p4 as they stand: 0.
- p1 FAIL: 0 (all accurate with one defensible answer as written). p3 FAIL: 15. p4: no fact failed.
- Rewritten: 9 (00db4edb.3, 29c672b8.2, 648d087a.8, 82e4104a.6, a3fe1e40.8, bfcdba56.3, cb64fc0e.3, dde8a1a9.2,
  fb7f69a2.2). Dropped: 6 (bfcdba56.4, c38bb400.4, c52ec2d9.6, ef4f3aca.4, f6d365d2.7, fb7f69a2.4), reasons merged into
  short.json for those cards (and cb64fc0e's reason updated, since independent monitoring is no longer asked).
- C22 kept: every level 1 scenario stayed (rewritten); all drops are level 2.
- Proof: fixes applied to a private copy (/tmp/claude-1000/s/787807346055/scratchpad/r7src), build with
  `--preview --allow-short --package dev/careers/out/next/...`: "2377 questions ... no problems". The preview was then
  rebuilt from the repo source: "2383 questions ... no problems". The 15 ids hash the same at start and end
  (fc2cfe49...f374a4): the repo bank was not edited.
- Primary sources read this session (p4): OWASP Forgot Password Cheat Sheet (tokens single use, expire after an
  appropriate period, invalidated after use); Microsoft "Recommended driver block rules" (attackers exploit
  "legitimate and signed kernel drivers"; the blocklist is not guaranteed to block every vulnerable driver); Microsoft
  "Secure boot" (firmware checks the signatures of boot software when the PC starts; Windows loads other kernel drivers
  later); airline schedule listings for Toronto to Madrid nonstop (about 7 h 30 to 7 h 40). Everything else rests on the
  course text.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-00db4edb.3 | PASS | FAIL | PASS | All four options were the chapter's missing-logs Defenses line; "blocked" in the ask left the one preventive option (STRONG: key differs in timing). | New decision, alerting on log clearing (not asked elsewhere in the card). Stem: phished IT admin account, a file server records event 1102 at 02:10, logs forwarded live so earlier entries survived, nobody looked for three weeks. Ask "Which defense from the course would have flagged it that night?" All four options are alerts: on log clearing events (key), on failed admin sign-ins, on new members of admin groups, on a nearly full disk. Only a reader who knows 1102 maps it. Full text in fixes.mjs. |
| i2-4-29c672b8.2 | PASS | FAIL | PASS | "Present now" plus "reads it that morning" ruled out all three decoys, which were lifted from the advisory text (STRONG: stem rules out every wrong option). | Stem: a research team publishes a report on a botnet of hacked office routers with a list of infected addresses; an IT lead at a ski rental chain finds the head office router on it. Ask "Which indicator does this finding represent?" Decoys are live lures from the botnet (resource consumption, blocked content) plus out-of-cycle logging, each failing only because nothing on the chain's own systems shows it. |
| i2-4-648d087a.8 | PASS | FAIL | PASS | "Other shares open" and "the audit log shows" ruled out lockout and missing logs; the weekday-morning window re-told the chapter's out-of-cycle scenario (weekend change, stated change day). | Stem: Thursday access denied on the project share; permissions replaced 23:10 Wednesday by a help desk account with no ticket; the help desk works weekdays 08:00 to 17:00 (team hours, not a change day). "Other shares open" removed, so lockout is ruled out only by knowing lockout stops sign-in. Whys rewritten. |
| i2-4-82e4104a.6 | PASS | FAIL | PASS | "(2019), signed by its maker" ruled out D and hinted "old, vulnerable"; B targeted another line; C was ruled out by the Downloads path; the chapter's own BYOVD sentence. | Line 2 now "14:02:40 kernel driver loaded: rtkdrv.sys, signer: Corvane Devices Ltd" (no date, no path). Option B becomes "Secure Boot on the PC" (checks boot software at startup, per Microsoft's Secure Boot page). C why: the driver came with the tool, updating installed drivers does not stop a brought driver. Marks lines 1 and 2. |
| i2-4-a3fe1e40.8 | PASS | FAIL | PASS | Stem ruled out every decoy: "forwarded email" ruled out encrypted mail, a person ruled out the bot check, two hours ruled out the 24-hour runner. | Link copied from the browser history of a shared showroom PC; used at 10:05, opened again at 12:07. Decoys are two listed replay defenses that do not fit this case (shorter session timeouts: no one was signed in; HTTPS on the reset page: the copy came from history) plus the 24-hour runner with its edge. OWASP: reset tokens single use. |
| i2-4-bfcdba56.3 | PASS | FAIL | PASS | Retells the chapter's concurrent-session scenario (her PC plus an unknown machine at once); "also active" names the key; decoys were attacks beside an indicator ask. | Stem: dispatcher's account signs in on a ticket office PC at 14:05 after three failed tries; she has been signed in at the control desk two floors up since 07:00. No "session" or "active" in the stem. Ask "Which of the following does this show?" Options: concurrent session usage (key), application replay (this use began with a sign-in), account lockout (three failures did not lock), online brute force (three failures is not that). |
| i2-4-bfcdba56.4 | PASS | FAIL | PASS | The stem ruled out A (another address) and the ask ruled out C (a review lets no one in); its inference is the one .5 asks. | DROP. short.json reason added for i2-4-bfcdba56. |
| i2-4-c38bb400.4 | PASS | FAIL | PASS | Near copy of the chapter's fileless scenario (Office starts encoded PowerShell, nothing on disk, Trojan the runner, "no disguised program"). | DROP: identifying fileless malware from evidence is asked by .6 and .9. short.json reason extended. |
| i2-4-c52ec2d9.6 | PASS | FAIL | PASS | Line 1 literally names deauthentication and the ask says "made to leave" (key restates the artifact). | DROP: the deauthentication line and the defense that keeps clients on are the wireless card's decisions (fc7c77b6 .0 and .6); a line-choice for evil twin versus rogue repeats c52ec2d9.0. short.json reason extended. |
| i2-4-cb64fc0e.3 | PASS | FAIL | PASS | "Separate" answered "that system's own alarms"; only the key alerted at all; independent monitoring is plain logic (STRONG). | New decision: four records while servers shut down (request flood, badge of a worker on leave, cooling set point raised from a building login, firmware pushed outside the change window). Ask "Which record points to an environmental attack?" Each decoy is a real cause of outages pointing to another attack. Differs from .2 and .4, which name the attack from one scene. short.json reason for the card updated. |
| i2-4-dde8a1a9.2 | PASS | FAIL | PASS | Retells the chapter's stuffing scenario (thousands of accounts, one try each, small success share) with renamed numbers; the stem copied the indicator wording; ski resort scene also used by eb10f97f.4. | New decision: what separates stuffing from spraying. Stem names only the choice (fishing gear retailer). Ask "Which detail in the sign-in log would point to credential stuffing?" Key "A success rate well above normal"; decoys are shared by both attacks (thousands of accounts, one failure on most accounts, no lockouts). "Spread over many addresses" left out: the chapter ties spraying to one or few sources, so it would lean to stuffing. |
| i2-4-ef4f3aca.4 | PASS | FAIL | PASS | Near copy of the chapter's session hijacking scenario (account used from another place while the user is still active, same session, no login, stuffing the runner). | DROP: identifying hijacking is asked by .2 and read from evidence by .6. short.json reason extended. |
| i2-4-f6d365d2.7 | PASS | FAIL | PASS | Key repeats the course "Response:" line; the scene (proxy blocking one PC's calls to a threat feed domain) repeats .2 and the chapter scenario; the decision repeats 29c672b8.8. | DROP. short.json reason extended. |
| i2-4-fb7f69a2.2 | PASS | FAIL | PASS | Still the chapter's impossible travel shape (two cities about 20 minutes apart, she is at one); decoys were attacks beside an indicator ask and lockout was ruled out by "success". | Stem: she signs in at Toronto airport 18:05, signs out 18:20, boards a flight of about seven and a half hours to Madrid; her account signs in from Madrid at 19:40 Toronto time. A real trip makes it look plausible, which a knower checks against time. Options: impossible travel (key), account lockout, concurrent session usage (sessions never overlapped), application replay (began with a sign-in). |
| i2-4-fb7f69a2.4 | PASS | FAIL | PASS | Copy of the chapter's comparison scenario (log in, log out, log in far away 15 minutes later; concurrent the runner). | DROP: the distinction is asked by bfcdba56.9. short.json reason added for i2-4-fb7f69a2. |

## Still weak (for the next blind solve)
- Keys that are the plain meaning of their term remain in 29c672b8.2 (a report gives "published or documented"),
  a3fe1e40.8 (a spent link gives "single use") and fb7f69a2.2 (a flight gives "impossible travel"). The calibration
  counts that as no tell; the decoys were chosen so each needs course knowledge to rule out.
- 648d087a.8: missing logs is still ruled out by the stem (the change is logged); the other two decoys need knowledge.
- 82e4104a.6: "signed only" is ruled out by the signer field, by design; Secure Boot and updating drivers need knowledge.
- Short cards after this round: bfcdba56, c38bb400, ef4f3aca, f6d365d2 (8 each), c52ec2d9 (6), fb7f69a2 (9).
