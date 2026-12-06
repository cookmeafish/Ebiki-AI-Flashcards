# Bank 2.4 review R6

Reviewer: independent pass on the 27 ids on the p1 line of `node .scratch/bank-2-4/lacks.mjs 2-4 p1` (bank/2-4.json).
I weighed every tell in the blind solve (docs/reviews/bank-2-4-r6-blind-solve.json, 27 of 27 right and confident)
against d2b.md (chapter r12). Hash of the 27 questions in the repo bank (start and end, unchanged; no repo bank file
edited): 20a1040f01f90220a291b026d9ddc61cb8d40e6a3153774c9410ff5ae7b86494.

## Totals

- Reviewed: 27
- PASS as they stand (p1, p3, p4): 4 (91be0d0b.6, 2bbd7772.2, 3a55667f.4, ef4f3aca.7)
- FAIL: 23. Rewritten: 11 (one of them, bfcdba56.4, has an ask fix only). Dropped: 12.
- p1 FAIL: 1 (bfcdba56.4: option C was also a step left out, so the old ask had two answers).
- Every level 1 scenario kept and rewritten, never dropped: each card needs two (C22), and each card has exactly two.
- Drops only where the card already asks the decision elsewhere; the new counts are 7 to 9, each with a short.json reason.
- Facts unverified: none. p4 rests on d2b.md, except two facts checked on primary pages this session: Microsoft
  "Microsoft recommended driver block rules" (attackers exploit legitimate signed kernel drivers, so signing alone does
  not stop them: 82e4104a.6 option D) and the OWASP Session Management Cheat Sheet (absolute timeout "regardless of
  session activity", idle timeout counted from the last request: ef4f3aca.7).

Fixes: /tmp/claude-1000/s/787807346055/scratchpad/r6w/fixes.mjs (11 entries in the r5-fixes.mjs format, plus a
`drops` list). short.json reasons: /tmp/claude-1000/s/787807346055/scratchpad/r6w/short-r6.json (merged over the
existing entries by drop.mjs in the same folder).

## Drops (short.json reasons)

- i2-4-bfab7689.7 (new entry, card to 9): forms of a keylogger are asked by .2 and .5 (hardware device on the keyboard cable) and .6 (software process); a list question over the same forms is a recall the key words give away.
- i2-4-cb64fc0e.5 (card to 8): the out-of-window cooling change is the chapter's own scenario and .6 reads the same kind of log; every version kept an odd-one-out line or a stem that ruled out the decoys.
- i2-4-845c48e2.8 (new, card to 9): the hijacking indicators are asked by .2 (name servers changed) and .7 (valid certificate); the ask's "the domains themselves" sorted the options by scope.
- i2-4-018cc75e.6 (new, card to 9): card data to an unknown host is asked by .5, the indicator by .9; the log version adds only an odd-one-out reading.
- i2-4-f3225132.6 (card to 8): the source of the failures is applied by .3 and .5; the key was the course's step 1 with policy settings as decoys.
- i2-4-bfcdba56.7 (new, card to 9): normal versus abnormal session pairs are asked by .2 and .6; the keys were the course's own list.
- i2-4-648d087a.9 (card to 8): effect versus attack is .0 and the blocked content card's .9; any correction echoes the course line.
- i2-4-e44962e3.4 and .6 (card to 7): the stem had to state the cycle, which ruled out every decoy line (.4); .6 asked the course's list back. Naming the indicator is .2, the records .1, sanctioned work .3.
- i2-4-29c672b8.4 (new, card to 9): the deciding part ("codes the chain's own system issues") repeats the ask; the point is also .5.
- i2-4-51bdc35c.4 (card to 8): uses of a botnet are covered by .8; the list has no fair wrong options (volume attacks not on the list, such as distributed cracking, would be contested).
- i2-4-c38bb400.7 (new, card to 9): the PowerShell pair can only have file controls as fair decoys, which "little on disk" rules out; other listed fileless defenses would also fit.

## Build proof

I copied dev/careers/sources/security-plus-sy0-701 to /tmp/claude-1000/s/787807346055/scratchpad/r6src and applied the
fixes with `.scratch/bank-2-4/apply-fixes.mjs` ("applied 11"). Then I removed the 12 drops and merged the short.json
reasons (`r6w/drop.mjs`, "dropped 12"). Then I ran `build-bank.mjs security-plus-sy0-701 --preview --allow-short --src
<copy> --package dev/careers/out/next/security-plus-sy0-701.json`. The first run found C1 (82e4104a.6 line 2 over 100
characters) and C5 (29c672b8.2 ask opener). After both were fixed: "2383 questions ... no problems". The only warnings
left on these ids are C10 echoes of stem words in WRONG options, which make the decoys more tempting and are not key
tells. I then rebuilt the preview from the real repo source: "2395 questions ... no problems".

## Rows

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-bfab7689.7 | PASS | FAIL | PASS | Keys paraphrase the course's own form list (option B is the hotel scenario's "adapter between the keyboard cable and the PC"); the decoys are other attacks, so "keyboard/input" picks both keys. The decision repeats .2, .5 and .6. | DROP (reason above). |
| i2-4-cb64fc0e.3 | PASS | FAIL | PASS | Near copy of the chapter's colocation cooling scenario and its "listed with physical attacks" sentence; the key restates the correction. Level 1 scenario, so it must stay. | New decision (independent monitoring, which no other question asks): the drill takes over the building system and turns its alarms off; key "Sensors on a separate monitoring system". Decoys: failed sign-in alerts (a working password was used), standby chillers, multifactor sign-in. Full text in fixes.mjs. |
| i2-4-cb64fc0e.5 | PASS | FAIL | PASS | Only line 3 is "by user", the stem says routine tasks run by schedule, and line 4 is a 1 degree change: an odd one out. | DROP. |
| i2-4-91be0d0b.6 | PASS | PASS | PASS | INHERENT: the only UDP service open to the internet is the key, but nothing in the stem or the options says UDP matters; only a reader who knows amplification needs no handshake can choose among the three internet-facing lines. | none |
| i2-4-2bbd7772.2 | PASS | PASS | PASS | WEAK: "sent no requests" is the evidence itself. Mapping it to a forged sender takes the spoofing idea, and option A (the servers are bots) is a live wrong answer for a non-knower. | none |
| i2-4-845c48e2.8 | PASS | FAIL | PASS | STRONG: the ask's "the domains themselves" sorts the options (every decoy names the office or a PC), and keys A and C copy the course's indicator list. Repeats .2 and .7. | DROP. |
| i2-4-018cc75e.6 | PASS | FAIL | PASS | Card fields posted to a "cdn-fonts" host is the only odd line, and the mark covers two lines only. Repeats .5 and .9. | DROP. |
| i2-4-3a55667f.4 | PASS | PASS | PASS | p4 wording fix checked ("segmentation fault" is a normal crash of an overflowed worker). Line 5 cannot show code ran on its own (it names no process). Only line 4 ties a new shell to the crashed worker. | none |
| i2-4-82e4104a.6 | PASS | FAIL | PASS | The stem sentence "The driver file came inside the downloaded tool" ruled out C, and D (object-level checks) was off topic, which left the only "driver" option standing. | Stem sentence removed. Line 2 now shows the evidence: "14:02:40 kernel driver loaded from Downloads: rtkdrv.sys v2.1 (2019), signed by its maker" (detail too). D becomes "Allowing only signed kernel drivers" (this driver is signed, so a signing rule lets it load; Microsoft driver block rules page). C why: loaded from Downloads with the tool. Three options now name drivers. |
| i2-4-f3225132.6 | PASS | FAIL | PASS | Key is the course's step 1 word for word; every decoy is a policy setting that "does not show who". | DROP. |
| i2-4-bfcdba56.3 | PASS | FAIL | PASS | All three decoys are failure-based in a stem with no failures. Level 1 scenario, so it stays. | Stem: a help desk analyst unlocks the dispatcher after she mistypes at her console, then sees her account also active on a desktop she never uses. Ask "Which indicator of compromise does this show?". The lockout and the failures are now live lures, explained by her own typing. Whys rewritten (fixes.mjs). |
| i2-4-bfcdba56.4 | FAIL | PASS | PASS | p1: "Which step from the course response was missed?" also fits C (reviewing what the second session did was also left out). WEAK tell otherwise: the fresh sign-in means the password is known, which is the tested analysis. | Ask: "Which left-out step from the course response let the attacker back in?" |
| i2-4-bfcdba56.7 | PASS | FAIL | PASS | Keys are the course's step 1 list (device, address); the decoys are not. Repeats .2 and .6. | DROP. |
| i2-4-f6d365d2.7 | PASS | FAIL | PASS | Decoy A was the stem's own wrong proposal. | Stem drops the proposal: "...the web proxy has blocked a register PC's requests to a domain on the retailer's threat feed about 40 times a day all week." The misbelief is now one decoy ("Leave it in use, since the proxy blocks each call"). Key "Isolate it, then investigate and clean it". |
| i2-4-fb7f69a2.2 | PASS | FAIL | PASS | Copied the chapter's impossible travel scenario ("never used a VPN", still at her desk). Level 1 scenario. | VPN and "has not left" sentences removed. Stem: Seoul success at 10:12 after two failed tries, then the Porto office (where she works) at 10:31. The explain says a VPN or proxy is checked next. The indicator is the same whether or not a VPN explains it. |
| i2-4-648d087a.8 | PASS | FAIL | PASS | Copied the chapter's "Sunday 02:14 svc-backup" example. "All of them sign in normally" ruled out lockout explicitly. | Stem: Tuesday access denied on the project share while other shares open, permissions rewritten 13:40 Saturday by a help desk account, changes made on weekday mornings. Whys follow (fixes.mjs). |
| i2-4-648d087a.9 | PASS | FAIL | PASS | Key paraphrases the course's "effect, not the attack" line. The two "attack" options contradict a correction, which leaves B or C. | DROP. |
| i2-4-e44962e3.4 | PASS | FAIL | PASS | The stem states the Thursday window and the nightly 02:00 job, which rules out every decoy line. | DROP. |
| i2-4-e44962e3.6 | PASS | FAIL | PASS | Keys copy the course's list of the normal cycle. | DROP. |
| i2-4-29c672b8.2 | PASS | FAIL | PASS | Ask "the report itself" maps straight to "documented". Level 1 scenario. | Stem says "advisory". New ask: "Which indicator is present now for this hospital?" The three behaviors the advisory describes stay as decoys (not yet seen in this hospital's logs). |
| i2-4-29c672b8.4 | PASS | FAIL | PASS | Echo of the chapter's CRM-only-fields scenario; "the chain's own pharmacy system" repeats the ask's "the chain's own systems". | DROP. |
| i2-4-00db4edb.3 | PASS | FAIL | PASS | "Nothing was deleted or cleared" ruled out the clearing alert explicitly. Level 1 scenario. | Sentence removed. Option B why: "The attacker changed what gets recorded rather than clearing a log, so this alert has nothing to catch." |
| i2-4-51bdc35c.4 | PASS | FAIL | PASS | Off-topic decoys (registrar hijack, one replay, an evil twin) around the course's list. | DROP. |
| i2-4-ef4f3aca.7 | PASS | PASS | PASS | INHERENT: "even if the attacker keeps using it" is the requirement that separates an absolute timeout from an idle one (OWASP Session Management Cheat Sheet). Both are listed defenses, and the reader must know which one activity resets. | none |
| i2-4-c52ec2d9.6 | PASS | FAIL | PASS | Key paraphrases the course sentence ("can reject the twin") and D is its inverse. | New decision on the same alert: line 4 now "INFO 11:43 channel noise level normal on all CareNet channels". Ask: "Which line shows how the clients were made to leave the real access points?" Key line 1 (deauthentication burst). Lines 2 and 3 show the twin and the rejoin; line 4 rules out jamming. |
| i2-4-c38bb400.7 | PASS | FAIL | PASS | Only the keys name PowerShell controls; the decoys are file controls that "little on disk" rules out, plus an icon removal. | DROP. |
| i2-4-dde8a1a9.2 | PASS | FAIL | PASS | Near copy of the chapter's stuffing scenario (counts, home addresses, rate), plus the giveaway "a database was sold online". Level 1 scenario. | Stem: a ski resort's booking site, about 9,000 accounts each tried once with its own password, about 300 succeed, and opened customers say they reuse the password elsewhere. No breach sentence, no address count. |
