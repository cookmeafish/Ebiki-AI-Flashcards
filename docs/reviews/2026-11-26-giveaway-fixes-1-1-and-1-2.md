# Giveaway fixes: bank objectives 1.1 and 1.2

Date: 2026-11-26. Files: `dev/careers/sources/security-plus-sy0-701/bank/1-1.json`, `1-2.json`. Related:
[re-judge](2026-11-26-giveaway-rejudge-1-1-and-1-2.md), [sweep](2026-11-26-giveaway-sweep-1-1-to-1-3.md),
[calibration](2026-11-26-giveaway-calibration.md), [1.3 fixes](2026-11-26-giveaway-fixes-1-3.md).

One writer, 53 STRONG ids from the re-judge. 52 rewritten (rev +1 each, nothing else touched), 1 kept. Every key keeps
its meaning, slot, kind, level and pick; facts were checked against `d1.md` 1.1 and 1.2 and no absolute was added to
a key or a why. Build preview (`--preview --allow-short`): no problems; no C24 or C25 on any rewritten id; the C10
warnings left on these ids are stem words in wrong options (deliberate lures). Exam tests: 130 passed.

| id | result | tell | what changed |
|---|---|---|---|
| i1-1-e28fd41b.9 | rewritten | key the only hedged statement beside "any"/"only" decoys | Wrongs: repairs after an incident, records an accepted risk, "often a weaker control picked to save money" (hedged); no absolutes left |
| i1-2-b6050128.1 | rewritten | "shared" in the ask mapped to "either key holder"; two absolute decoys | Ask drops "shared"; all four options now start "Symmetric", key "Symmetric keys are held by both parties"; decoys plain claims, no absolutes |
| i1-2-bcae1bd8.3 | rewritten | only the key was about devices; decoys shared "for every user" | Wrongs are device or access ideas a personal laptop passes: VPN client app, OS version check, workday sign-in hours |
| i1-2-218c54fb.5 | rewritten | MFA, logging, encryption named away by "rights" | Wrongs are access-process changes that keep per-user grants: share owner approves, copy a coworker's rights, ticket per grant |
| i1-2-ffabbe55.9 | rewritten | keys the only hedged options | Wrongs hedged too ("often tests attacks", "can stand in for a formal audit", "often a scan of hosts") |
| i1-2-11f54fd8.7 | rewritten | stem said firewalls were still used | Stem now asks what happens to firewalls; wrongs: phased out, mark a trusted inside, take the place of identity checks |
| i1-2-b7e50561.7 | rewritten | stem ruled out device, office and hour | Stem now carries three differences (password length, show edited, contract tie); only the tie is a context signal; device decoy kept |
| i1-2-479731d1.5 | rewritten | key restated "one central rule set"; "no longer" absolutes | Wrongs are other centralizing ideas: sign in once (SSO), fewer accounts, passwords in one place; explain names them |
| i1-2-479731d1.7 | rewritten | key restated what "every other app" checks | Stem drops the other apps; wrongs are all network-location grants: Wi-Fi passphrase, VPN, office IP allow list |
| i1-2-d12236b3.1 | rewritten | two "Only" absolutes and an absurd handbook | Wrongs: session tokens from the administrator (an output), backup schedules, uptime figures |
| i1-2-b241c9e1.4 | rewritten | stem ruled out account and app | Stem adds which quote she opened; wrongs: account (still excluded), the quote opened, the gateway (enforces, does not decide) |
| i1-2-b241c9e1.5 | kept | stem states both risks; decoys "Only" | Kept: the principle tested is "evaluate both, since either can be compromised", so any fair stem names both risks; options without the two risks would repeat .3 (subject/system labels). Inherent, not fixable by wording |
| i1-2-2dbfd6d2.3 | rewritten | stem said "after receiving an instruction" | Stem now says the laptop failed a health check; wrongs: judged the laptop itself, wrote the rule, issued the session token (PA) |
| i1-2-2dbfd6d2.5 | rewritten | stem described "allows or blocks traffic"; absurd decoys | Stem names the PEP; wrongs are control-plane or sign-in places: beside the PE, on the PA server, on the identity provider |
| i1-2-4810105c.1 | rewritten | decoys absurd or absolute | Wrongs: spreads cost across budgets, keeps controls hidden, one guard covers the site; all options start "It" |
| i1-2-4810105c.2 | rewritten | stem said the ring control "checks each person" | Stem names the rings only; options lose place words (anti-climb fence, floodlights on poles, guard checking badges, dye stock cabinets) |
| i1-2-4810105c.3 | rewritten | key restated the fence, entrance, vault layering | Options are named approaches: two-person integrity, defense in depth (key), security through obscurity, separation of duties |
| i1-2-4810105c.8 | rewritten | only the key listed more than one control | Every option now pairs two items; wrongs pair a control with something that neither slows nor catches (sign, recorder, visitor book) |
| i1-2-4464ac34.3 | rewritten | stem said the posts make riders move in a line | Stem gives only the vehicle purpose; wrongs are other people controls: stop following, hold for a ticket check (vestibule), keep people off (fence) |
| i1-2-4464ac34.5 | rewritten | van need excluded every "whole plaza" option | Stem adds a vehicle driven on purpose and visitors walking freely; wrongs all let the van in: chain, fence with gate, guard |
| i1-2-4464ac34.8 | rewritten | stem said one set was tested against vehicle weight and speed | Stem says only "a test rating"; key "They may give way when a truck hits them"; all options hedged "may" |
| i1-2-bbe3e8cc.5 | rewritten | "no one knew" mapped to "detects nothing"; "only" decoys | Now asks what would have revealed it, with no one on site; wrongs: barbed wire, cameras recording on site, motion lights |
| i1-2-bbe3e8cc.8 | rewritten | stem's "arrive through one staffed gate" restated by the key | Stem plans a fence with one staffed gate; wrongs: records crossings, detects climbing, stops vehicles |
| i1-2-0b16de98.3 | rewritten | no decoy sensed or recorded anything | Wrongs each meet one need only: infrared sensor (alert, no clip), cameras recording around the clock (clip, no alert), pressure mats |
| i1-2-0b16de98.4 | rewritten | only the key shared "plates"; no decoy recorded | Wrongs: gate fobs, resident badges, cameras that film each plate (footage, no list) |
| i1-2-0b16de98.8 | rewritten | "kept in one place" restated as central storage | Need is now one search across 14 schools; wrongs: recorder per school, bigger camera cards, guards on feeds |
| i1-2-84be52e0.3 | rewritten | decoys were unrelated mishaps | Wrongs are door and badge risks: a stranger following in (vestibule), dark footage, a former officer's badge still working |
| i1-2-84be52e0.6 | rewritten | ask's "dealt with while it is happening" restated by the key | Ask "closes this gap"; wrongs: louder sirens, cameras recording each alarm, motion lights |
| i1-2-84be52e0.8 | rewritten | stem excluded the reader; posts and fence absurd | Wrongs: schedule-checking reader, badge use log, turnstile behind the reader |
| i1-2-7daeebda.2 | rewritten | fence plan and bollard drawing absurd | Wrongs: lobby camera footage, guard patrol log, visitor book |
| i1-2-7daeebda.3 | rewritten | "No locks may be changed" excluded re-keying | Stem says the badge was not returned; wrongs: re-key doors he used, guard at main entrance, ask him to mail it back |
| i1-2-7daeebda.5 | rewritten | ask's "by itself" pointed to requiring something else | Ask "close this weakness"; wrongs: camera, yearly badge expiry, larger photos |
| i1-2-1d27ddab.2 | rewritten | fence and badge readers unrelated to dark footage | Wrongs are camera fixes that fail in the dark: more cameras, higher resolution, longer storage |
| i1-2-1d27ddab.5 | rewritten | "pointed straight at" restated glare; an absolute decoy | Stem says facing the cameras; wrongs: too even, too dim, too many cameras per recorder |
| i1-2-1d27ddab.6 | rewritten | "lit only when someone comes near" restated the key | Need is dark to save power yet light on anyone approaching; wrongs: timer light, infrared night vision camera, dusk-to-dawn light |
| i1-2-1227072e.6 | rewritten | "bump shows" echoed by "no bump shows" | Stem says she saw where it was; key "Install it where it cannot be seen"; wrongs include raising and lowering the trigger weight |
| i1-2-3fd5834e.6 | rewritten | stem planted "a wide gap under" the door | Gap removed from the stem; key "Seal the drafts around the door" |
| i1-2-16c4c6d2.1 | rewritten | decoys absurd or absolute | Wrongs: hold copies of real records, sit at the edge, log more detail |
| i1-2-16c4c6d2.2 | rewritten | "watch for anyone who touches them" mapped to learning | Stem drops it; wrongs: test staff with fakes, encrypt real data, spare file server |
| i1-2-16c4c6d2.3 | rewritten | "watched every step" and unrelated decoys | Stem drops the watching line; wrongs are real decoy benefits the stem does not show (tracing data, low false alarms, tools seen) |
| i1-2-16c4c6d2.7 | rewritten | NOTE line printed the key | NOTE line replaced by "RESULT login failed"; wrongs: real HR copies, login succeeded, address outside the network |
| i1-2-f7da1d02.2 | rewritten | "every connection recorded" mapped; decoys contradicted "fake" | Wrongs: failover testing, staff training, blocking at the edge |
| i1-2-f7da1d02.4 | rewritten | decoys absurd | Wrongs are real honeypot weaknesses the stem does not show: launch point, legal review, upkeep cost |
| i1-2-f7da1d02.5 | rewritten | "open routes between them" named the risk | Stem says same flat segment only; wrongs: draws too few attackers, needs a public IP, slows queries |
| i1-2-36635eb8.3 | rewritten | "realistic traffic" restated "more convincing"; absurd cost decoy | Stem says fake traffic; key "A setup that looks like a real network"; wrongs: less isolation work, lower cost, blocks attacks |
| i1-2-36635eb8.6 | rewritten | stem's goal restated building detection rules | Goal is now general benefit to production; D "Connect to production" replaced by "Rebuild the decoys with new names"; runner and edge kept (edge reworded) |
| i1-2-36635eb8.8 | rewritten | absolute and absurd decoys | Wrongs: hides decoys from attackers, keeps staff off them, lets them hold real data |
| i1-2-2b388cf0.3 | rewritten | "a decoy that no task requires" restated the key | Stem calls it a honeyfile on the shared drive; options unchanged |
| i1-2-2b388cf0.6 | rewritten | pressure mat and camera absurd | File auditing ruled out in the stem; wrongs: nightly scan for edited files, nightly hash check, weekly rename |
| i1-2-2b388cf0.8 | rewritten | unreachable server, public site, "only" decoys | Wrongs: offline archive, public website, guest Wi-Fi network (no "only") |
| i1-2-1d176e79.2 | rewritten | "only the florist's own systems send mail to it" | Stem drops it; new wrong "The florist's own newsletter sent to it" (expected mail) |
| i1-2-1d176e79.4 | rewritten | decoys were other decoy types | Wrongs: real card copied, fraudster spent money, decoy server probed. The leak reading stays plain from the stem (see doubts) |
| i1-2-1d176e79.8 | rewritten | stem said it looked real and sat beside real passwords | Stem drops both; the wrongs now need reasoning (it was tried, so it looked real; a deployment script is where secrets live) |

## Doubts for the reviewer
- Still close to inherent after the rewrite: 1d176e79.4 (a planted number on a criminal forum reads as a leak), 16c4c6d2.3
  (two days in fake servers reads as lost time), 1227072e.6 (she saw it, so hide it), 84be52e0.6 (no one on site, so a
  guard), 36635eb8.8 (no route, so nothing reaches production). Each now has same-family decoys; the remaining pull is
  the concept itself.
- 11f54fd8.7: the key is the moderate option among three extremes; a test-wise reader may still lean to it.
- 4810105c.2: with place words removed, everyday sense still puts a guard at a door.
- 1d27ddab.2 "Higher-resolution cameras" and 4464ac34.5 "A chain across the plaza entry" rest on plain resolution and a
  plain chain; a low-light camera or a crash-rated barrier would be another matter, so the wording keeps them plain.

## Review fixes
Date: 2026-11-27. The 17 FAILs of [the review](2026-11-26-giveaway-review-1-1-and-1-2.md), applied with its exact text
in `1-2.json` (rev +1 each, nothing else touched). Each id's history in `bank-1-2-*.md` and `bank-final-*.md` was read
first; no clause an earlier fix added was dropped (1d27ddab.2 keeps "same model" on B; 84be52e0.6 keeps the facilities
manager; b241c9e1.4 stays one user on two devices, clear of b7e50561.7 and 11f54fd8.8). Build preview: no problems, no
C24 or C25 on these ids; the C10 warnings left on them are stem words in wrong options (lures).

| id | what changed |
|---|---|
| i1-2-218c54fb.5 | Key text "Grant rights to job roles" (no longer restates "one by one"); why unchanged |
| i1-2-11f54fd8.7 | Wrongs now all start "They stay," like the key: inside traffic trusted, stay only until identity checks replace them, stand in for identity checks |
| i1-2-b7e50561.7 | Stem: employee at home 10:00 on a managed laptop, contractor in the newsroom 10:05 on a managed workstation; wrongs location, time, kind of device; explain and detail per review |
| i1-2-479731d1.7 | Wrongs VPN (why kept), shared password, approved-staff list kept inside the app; key stays second |
| i1-2-d12236b3.1 | Backup schedules and uptime replaced by "Commands the administrator sends to each PEP" and "Approvals from the change advisory board" |
| i1-2-b241c9e1.4 | Stem: the same quote opened on both devices (closes the per-resource reading of C); C now "Which of the two requests came first" |
| i1-2-bbe3e8cc.5 | B now "Cameras recording to a server at head office" (off site, but no one reviews it) |
| i1-2-84be52e0.6 | New scene: alarms reach a monitoring center at once, police take about 40 minutes, intruders gone within 10; wrongs backup center, cameras, sirens; explain and detail per review |
| i1-2-1d27ddab.2 | C now "Higher recording resolution on the same cameras" (closes the new-camera second answer) |
| i1-2-1227072e.6 | Stem: the rug over the mat was the only rug in the corridor; key "Hide it so nothing gives away its position"; detail per review |
| i1-2-3fd5834e.6 | B "Arm the system later in the night", D "Add a camera to check each alarm" |
| i1-2-16c4c6d2.7 | Artifact mark emptied (lines unchanged) |
| i1-2-f7da1d02.2 | Stem: made the easiest target an outside scan would find; ask, key "Drawing attacks away from the real gateway", explain, detail per review |
| i1-2-f7da1d02.5 | New decision (legal review of an internet-facing honeypot that collected names and emails); adapted: ask "Which of the following should be done before the honeypot is deployed?" (the review's ask hit the forbidden phrase list), key "It is reviewed by legal counsel first" (same meaning, worded like the three "It is" wrongs so it is not the odd one out); key kept fourth |
| i1-2-2b388cf0.6 | C now "A warning shown to whoever opens it" (also acts at the moment of opening) |
| i1-2-1d176e79.4 | Stem adds "No system inside the issuer raised any alert."; ask how the issuer still learned; key "The planted data is watched for wherever it turns up" (kept first); wrongs encrypted, decoy server logged, card system blocked; explain and detail per review |
| i1-2-1d176e79.8 | D now "A log entry for each attempt" (parallel to the key) |

Still weak (non-knower reread): 1227072e.6 (the key is the only placement option beside weight and arming settings),
1d176e79.4 (the new stem sentence rules out both system wrongs, so the forum sighting points to the key), 84be52e0.6
and f7da1d02.5 (on-site guard, legal review of personal data read plainly) lean on the concept itself; b7e50561.7 and
b241c9e1.4 still lean on their deciding detail. All want a fresh blind solve. The 1d176e79.8 D why says the try was
found in the logs, which the stem implies (an incident review found it) but does not state.
