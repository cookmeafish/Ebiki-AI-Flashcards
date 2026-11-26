# Giveaway sweep: bank objectives 1.1 to 1.3

Date: 2026-11-26. Files: `dev/careers/sources/security-plus-sy0-701/bank/1-1.json` (120), `1-2.json` (360), `1-3.json` (210). **690 questions screened.**

Question asked of each: could a reader who knows no security pick the key from wording or option shapes alone? Method: a script pre-screened all 690 (key length against the wrong options, content words shared between ask/stem and each option, absolute words in wrong options, hedged keys, a lead word the key does not share); every one of its 77 hits and every other question in the three files was then read by hand. The verdicts below are a reader's judgment, not the script's.

Kinds: (a) the ask names a group and only the key belongs to it by plain wording; (b) the key alone shares a distinctive word with the ask or stem; (c) the key differs in form (lead, ending, hedge, length); (d) wrong options are absolutes or obvious bad practice; (e) wrong options are ruled out by plain everyday wording or by facts the stem itself confirms; (f) the stem paraphrases the key.

## Summary

- Real tells: **148** of 690 (1-1: 1, 1-2: 62, 1-3: 85).
- By kind (a question can carry two): a 2, b 17, c 14, d 50, e 44, f 57.
- Borderline cases rejected: **83** (listed at the end).
- Patterns worth a generator-level fix: (1) "which step was skipped" stems that confirm every other step, leaving the key by elimination (33e7c006.7, d1b328e1.3, abc0c1a4.7, ba3703a5.4, ba3703a5.6, d3624c41.3); (2) stems that state the effect in the same words as the key (a long run of (f) rows); (3) "statements are accurate" items whose wrong options carry only/never/always/every; (4) scenario distractors that are not just wrong but absurd ("Schedule it for the busiest check-in hour", "A pressure mat under the file server").

## Real tells

| id | kind | evidence | suggested fix (keep the deciding detail in the stem) |
|---|---|---|---|
| i1-1-e28fd41b.9 | d, c | Wrong: "It is any cheaper control chosen to save money", "It only tells staff what they should do"; one key hedged "It is often temporary..." | Drop "any"/"only" ("It is chosen mainly because it costs less", "It tells staff what they should do"); state the key flat ("It usually stays until the ideal control is possible" vs equally qualified wrongs) |
| i1-2-b6050128.1 | c, b | Three wrong start "Symmetric keys..."; key "Either key holder could have made the output" follows from "shared" in the ask; wrong "cannot detect any changes", "only protect stored data" | Vary the leads, drop "any"/"only"; ask "why a symmetric key..." so the shared-ness is the knowledge |
| i1-2-b6050128.6 | c | Three wrong start "Their..."; key alone starts "The signer can credibly deny..." | Give wrong options the same lead as the key ("The signer's ...") |
| i1-2-bcae1bd8.3 | c, b | Three wrong end "for every user"; key "Device certificates from the CA" is the only device option after "personal laptops" | Make two distractors device-side too ("MAC address filtering", "A device health checklist") and drop the shared ending |
| i1-2-218c54fb.5 | c, b | Wrong "Require MFA for all users", "Log every file users open", "Encrypt the contents of every share"; key "Move permissions onto roles" is the only option about the stated problem (rights granted one by one) | Use permission-side distractors ("Grant rights per share owner", "Copy rights from a template user") |
| i1-2-ffabbe55.7 | b | Stem "A risk analyst ... rates each likely threat"; key "Risk assessment" | Make the role "A security analyst" |
| i1-2-ffabbe55.9 | c | Keys hedged: "It is often measured against a framework", "It can take weeks or months"; wrongs flat or absolute ("It proves that attacks would fail") | Hedge two wrongs or state keys flat |
| i1-2-d12236b3.1 | d, e | Wrong: "Only the user's network address", "Only the server's uptime figures", "The printed employee handbook" | Plausible inputs from other components ("The PEP's session counts", "The Policy Administrator's tokens") |
| i1-2-14edb9e6.4 | d | Wrong: "The data plane makes all decisions", "Every user shares one trust zone" (bad practice) beside key "The two planes are kept apart" | Replace with plausible designs ("Rules are encrypted at rest", "Each PEP keeps a signed copy of the rules") |
| i1-2-b241c9e1.5 | f, d | Stem: checking only the user misses the laptop and checking only the laptop misses the account; key "The account and the laptop together"; wrongs "Only the account...", "Only the laptop...", "Only the app..." | Stem states the risk (a stolen account on a clean laptop) without naming both checks; distractors not built on "Only" |
| i1-2-b241c9e1.4 | e | Stem says "the same account" and same app; only the device changed; key "The device the request came from" | Change two factors at once (device and time of day) so the reader must know which one ZT weighs |
| i1-2-b7e50561.7 | e | Stem: "same managed workstation, in the same office, at the same hour" rules out three options; key "The tie each person has to the company" | Let one of the other factors differ in a way that should not matter, so elimination by "same" fails |
| i1-2-11f54fd8.7 | f, d | Stem "still uses firewalls"; wrong "They are removed from the network", "They make the inside fully trusted"; key "They remain, but are not the only gate" | Drop "still" from the stem; replace the removed/fully-trusted options |
| i1-2-479731d1.5 | d | Wrong: "Users no longer need to authenticate", "Traffic no longer passes through a gateway", "Device health no longer matters" | Plausible benefits of other designs ("Fewer PEPs are needed", "Sign-in prompts drop") |
| i1-2-479731d1.7 | f | Stem: every other app "checks role and device health"; key "A central rule on identity and posture" | Drop the line about the other apps |
| i1-2-2dbfd6d2.3 | f | Stem: gateway cuts the session "right after receiving an instruction to do so"; key "It carried out a decision it was given" | Say only that the gateway cut the session and ask which component decided |
| i1-2-2dbfd6d2.5 | e | Stem: component "allows or blocks traffic"; key "In the path between users and the app"; wrongs "Inside the ticketing database", "On a backup server off site" | Distractors that are also in a traffic path ("At the internet edge only", "Beside the Policy Engine") |
| i1-2-4810105c.1 | d | Wrong: "One strong control can then replace all the others", "No ring then needs to be watched or tested", "Each control can then serve only a single goal" | Plausible wrong reasons ("Each ring can then use cheaper controls", "Guards are then not needed") |
| i1-2-4810105c.2 | f | Stem: middle ring needs "a control that checks each person who comes into the building"; key "A guard checking IDs at the door" | Stem names the ring only; ask which control fits the building entrance |
| i1-2-4810105c.3 | f, d | Stem describes fence, entrance, vestibule; key "Several rings of controls around one asset"; wrongs "One control chosen to cover every threat", "Controls added only after an incident" | Ask for the term (defense in depth / layered) with term distractors |
| i1-2-4810105c.8 | c, f | Stem: "slowed or caught if any one control fails"; key is the only multi-control option "A fence, a badge door and motion sensors" | All options list several controls (e.g. "Two steel doors and a lock", "Cameras and a recorder") |
| i1-2-4464ac34.3 | f | Stem: posts spaced "so that riders move in an orderly line"; key "Guiding the movement of people on foot" | Drop the spacing purpose from the stem |
| i1-2-4464ac34.5 | c, e | Three wrong end "the whole plaza" and block the van the stem needs; key "Fixed bollards with one that can be lowered" | Distractors that also let the van through but fail another need ("A gate arm at the plaza entrance") |
| i1-2-4464ac34.8 | f | Stem: only one supplier's posts were "tested against a vehicle of a stated weight"; key "They may not hold against a heavy truck" | Name the rating (crash-rated vs decorative) without saying what it was tested against |
| i1-2-4464ac34.9 | d, e | Wrong: "They hold each person for an identity check", "They alert staff when someone climbs over", "They record who enters the playground" | Distractors about bollard properties a non-knower can't rule out ("They must be removable", "They stop motorbikes too") |
| i1-2-bbe3e8cc.5 | d | Wrong: "A fence detects only people who climb it", "A fence works only when it is opaque", "A fence protects only against vehicles" | Drop the three "only" forms |
| i1-2-bbe3e8cc.8 | f | Stem: "every visitor must arrive through one staffed gate"; key "Funnels all arrivals to one checkpoint" | Stem says only that the boundary is fenced and there is one staffed gate; ask for the fence's second role among other plausible roles |
| i1-2-0b16de98.3 | b | Stem: alert "whenever anyone moves"; key "Cameras with motion detection" (only option naming motion) | Distractors that also detect movement ("Infrared sensors", "Pressure mats") so the clip requirement decides |
| i1-2-0b16de98.4 | b | Stem: "a list of the plates"; key "Cameras with plate reading" | Ask for the control without echoing "plate" ("which control records each car"), with camera-feature distractors |
| i1-2-0b16de98.8 | f | Stem: footage "kept in one place"; key "Sending all footage to central storage" | Stem states the investigators' need (search across schools) without "one place" |
| i1-2-84be52e0.3 | e | Wrong: "A car being driven into the room's wall", "Poor camera images in a dark corridor", "A badge being lost on the street"; key "One insider acting alone" | Insider-adjacent distractors ("An officer forgetting to log out", "Evidence mislabeled") |
| i1-2-84be52e0.6 | f | Stem asks for an intrusion "dealt with while it is happening"; key "Posting a guard who responds at once" | Drop "who responds at once" from the key |
| i1-2-84be52e0.8 | e | Stem: "The badge was still valid" rules out the reader; others "Steel posts...", "A fence around the parking area" | Distractors that look like identity checks but are not ("A badge with a printed photo", "A reader that logs the badge number") |
| i1-2-7daeebda.1 | a | Ask "relying on access badges"; key "Cards that are lost, shared or cloned" is the only card option; wrongs vehicles, climbing, footage | Distractors about badges that are not the main risk ("Readers that log each entry", "Cards that expire") |
| i1-2-7daeebda.2 | e | Wrong: "The perimeter fence plan", "The bollard layout drawing" | Record distractors ("Camera footage of the lobby", "The help desk ticket log") |
| i1-2-7daeebda.3 | e | Stem: "No locks may be changed" rules out "Re-key every lock"; guard and photo do not remove access | Distractors that remove access some other way ("Collect the badge at exit") |
| i1-2-7daeebda.5 | e | Ask: stop a found badge "from opening the door by itself"; only key adds something to the badge; camera, log, photo do not stop | One more stopping option that fails another way ("Shorter badge expiry") |
| i1-2-1d27ddab.1 | a, e | Ask "makes camera footage harder to use"; key "Deep shadows and strong glare" is the only negative condition | Distractors that sound like problems but are fine ("Low-wattage even light", "Warm-colored lamps") |
| i1-2-1d27ddab.2 | f | Stem: "too dark to identify anyone"; key "Brighter, even lighting" | Make infrared cameras a distractor and add a constraint that decides |
| i1-2-1d27ddab.5 | f, d | Stem: floodlights "pointed straight at the cameras", "white bloom"; key "Glare ... blinding the cameras"; wrongs "Cameras cannot record under artificial light", "Brighter areas make cameras switch off" | Stem gives the footage symptom only; plausible distractors |
| i1-2-1d27ddab.6 | f | Stem: "lit only when someone comes near it"; key "A motion-activated light" | Ask for the control by the goal (draw attention, save power) without describing it |
| i1-2-1d27ddab.9 | e | Wrong: "It physically blocks entry", "It records who walks past", "It stops vehicles" (plainly not what light does) | Distractors light could plausibly be claimed to do ("It replaces the need for cameras") |
| i1-2-92e8e207.5 | b | Stem: alarms "only when its heat sensing and its microwave sensing both trigger"; key "Dual-technology detector" | Describe the false-alarm fix without "both"; or test which two technologies it pairs |
| i1-2-1227072e.6 | f | Stem: mat "shows as a raised bump"; key "Conceal the mat so no bump shows"; wrong "Move the mat into plain view" | Stem says the tester spotted the mat; distractors not opposites of the key |
| i1-2-3fd5834e.6 | e | Stem: false alarms "only on windy nights", door "has a wide gap under it"; key "Seal the gap under the door" | Drop the gap detail; ask why ultrasonic reacts to air movement |
| i1-2-16c4c6d2.1 | d | Wrong: "Decoys block every attacker on contact", "Decoys are placed only outside the network" | Drop "every"/"only" |
| i1-2-16c4c6d2.2 | d, f | Stem: "watch for anyone who touches them"; key "Learning how attackers operate"; wrong "Stopping every attack on real systems" | Drop "watch"; replace the absolute |
| i1-2-16c4c6d2.3 | f | Stem: intruders "spent two days exploring fake servers before they found anything real"; key "Wasting attackers' time"; wrongs unrelated (encrypting, proving sender, restoring) | Decoy-benefit distractors ("Revealing tools", "Catching insiders") |
| i1-2-16c4c6d2.7 | f | Artifact line "NOTE decoy-hr-db serves no business users"; key "No legitimate user ever contacts the decoy" | Remove the NOTE line |
| i1-2-16c4c6d2.9 | d | Wrong: "Decoys must hold real data to work", "Decoys need no isolation from production" | Plausible wrong claims ("Decoys stop lateral movement") |
| i1-2-f7da1d02.2 | f, e | Stem: fake server, "every connection to it is recorded"; key "Watching and studying attackers"; wrong "Serving real customers" | Drop "recorded"; replace the real-customers option |
| i1-2-f7da1d02.4 | f | Stem: "trap-01", default settings, no traffic, tester "ignores it"; key "A poorly built decoy can be spotted"; wrong "A decoy can only sit outside the network" | Give the symptoms without the tester's reaction; drop "only" |
| i1-2-f7da1d02.5 | e | Stem: "open routes between them"; key "An attacker could use it to reach real systems"; wrong "Every login would need legal approval" | Drop "open routes" phrase; plausible distractors |
| i1-2-36635eb8.3 | e | Wrong: "Real data for attackers to take", "Fewer systems to keep isolated", "A lower cost than one decoy" (contradict the stem's added systems) | Distractors not contradicted by the stem |
| i1-2-36635eb8.6 | f | Stem: she wants production "to catch the same steps"; key "Build detection rules from what it saw" | Stem states only what the honeynet recorded |
| i1-2-36635eb8.8 | f, d | Stem: "no route to the production network"; key "Malware brought in cannot reach real systems"; wrongs "The decoys then run faster", "The honeynet then needs no logging", "cannot discover the honeynet at all" | Plausible wrong reasons; keep the isolation in the stem |
| i1-2-2b388cf0.3 | f | Stem: a decoy "that no task at the firm requires" was opened by a paralegal; key "Someone browsed for data they did not need" | Drop "no task requires" |
| i1-2-2b388cf0.6 | d, e | Wrong: "A pressure mat under the file server", "A camera aimed at the server rack", "Renaming the file once a week" | File-side distractors ("A hash of the file", "Read-only permissions") |
| i1-2-2b388cf0.8 | e | Intruder hunts through the network; wrongs "On an isolated server no one can reach", "On the public website", "Only on the security team's own laptops" | Placement options an attacker would also visit |
| i1-2-2b388cf0.9 | d | Wrong: "A honeyfile alerts only when its data is sold", "A honeytoken is always a whole document" | Drop "only"/"always" |
| i1-2-1d176e79.2 | f | Stem: "Only the florist's own systems ever send mail to it"; key "Outsiders sending mail to that inbox" | Drop the "only own systems" line |
| i1-2-1d176e79.4 | e | Stem: card number "belongs to no customer" rules out "A real customer's card was charged"; decoy file/server options unrelated | Distractors about leak source ("A payment processor breach") |
| i1-2-1d176e79.8 | f, e | Stem: "looked real and sat beside the real passwords" rules out two options; "three weeks before anyone noticed"; key "An alert raised on any attempt" | Do not confirm the other properties in the stem |
| i1-3-18150c04.0 | b | Ask "business processes side of change management"; key "Taking every change through set formal steps" (only option with change/process wording) | Distractors that are also process steps of other disciplines |
| i1-3-18150c04.1 | d | Wrong: "Urgent changes skip review entirely", "Each change is first tried in production", "The implementer alone picks the timing" | Plausible but wrong statements |
| i1-3-18150c04.2 | c | Ask "addresses all three gaps"; key "A formal change management process" is the only whole-process option | Distractors that are also processes ("A patch management process", "Version control for configs") |
| i1-3-18150c04.4 | b | Stem "every production change must meet"; key "Change management" | Stem "every production update" or "every modification" |
| i1-3-18150c04.5 | b | Stem "every proposed production change reviewed by one group"; key "Change advisory board" | Reword the stem without "change" |
| i1-3-18150c04.7 | f | Stem: each team handles changes its own way; key "A repeatable set of steps for every change" | Distractors that also give consistency ("One shared ticket queue") |
| i1-3-18150c04.8 | b | Stem "from the change system", record CHG-5120; key "Change management" | Call it "the ticket system" and use a neutral record id |
| i1-3-33e7c006.1 | c, d | Key hedged "It still gets approval, sometimes afterward"; wrong "It needs no approval at all", "Its implementer approves it alone" | Plausible wrong treatments ("It is approved by the requester's manager") |
| i1-3-33e7c006.3 | f | Stem: the board "decides whether the upgrade may go ahead"; key "Approving the change" | Describe the board without its decision role |
| i1-3-33e7c006.4 | d | Wrong: "It is exempt from any review", "It is rolled back until the board meets" (undoes the attack fix), "approved by the database administrator alone" | Plausible but wrong handling |
| i1-3-33e7c006.5 | f | Stem: board agrees "provided the security team watches the gateway logs"; key "Approval with conditions" | Give the decision record and ask what it is, without "provided" |
| i1-3-33e7c006.6 | f | Stem: panel "decides whether the release may go to the live servers"; key "Approval process" | Same as above |
| i1-3-33e7c006.7 | f, e | Stem confirms logged, tested, undo plan, agreed hours; "Nobody ever reviewed or signed it"; key "Approval process" | Do not confirm the other steps; give symptoms only |
| i1-3-73536b57.1 | d | Wrong: "The owner always does the technical work", "Ownership passes to IT once work begins" | Drop "always"; plausible wrongs |
| i1-3-73536b57.2 | f | Stem: "IT will install it, but the head ... alone answers for the result"; key "An owner who does not do the work" | Ask for the role name instead |
| i1-3-73536b57.6 | d | Wrong: "IT decides alone and reports later", "The work goes on without any notice", "Ownership moves to the IT team" | Plausible wrongs ("The change board decides") |
| i1-3-d1b328e1.1 | d | Wrong: "Only the owner counts as a stakeholder", "They are told only after the change", "They must all hold technical roles" | Drop the absolutes |
| i1-3-d1b328e1.3 | f, e | Stem confirms impact analysis, tests and approval; "nobody had" told the packing team; key "Stakeholders" | Do not confirm the other steps |
| i1-3-d1b328e1.7 | d | Wrong: "Make it and watch for complaints", "Ask only his own team", "Skip review because it is small" | Plausible wrongs ("Test it in staging") |
| i1-3-d1b328e1.9 | d | Wrong: "Tell them only if the change fails", "Limit them to the IT department", "Let them sign off in place of the board" | Plausible wrongs |
| i1-3-abc0c1a4.6 | f | Stem: attackers "already using the flaw in the current version"; key "The risk of not making the change" | Ask which part of impact analysis the delay ignores, without the attacker line |
| i1-3-abc0c1a4.7 | f, e | Stem confirms tests, approval, window; "Nobody had asked beforehand what the update might affect"; key "Impact analysis" | Do not confirm the others; drop the paraphrase |
| i1-3-d3624c41.3 | f, e | Stem confirms approval and owner informed staff; plan is "try the setting first on the live store"; key "It tests the change in production" | Do not confirm the other steps |
| i1-3-d3624c41.5 | f | Stem: staging "runs an older database version than production"; key "The staging setup did not match production" | Give the symptom; let the reader find the version mismatch in an artifact |
| i1-3-d3624c41.6 | f | Stem: she "reverts one lab router to the old firmware and confirms it works"; key "To check that a rollback succeeds" | Ask which plan the step tests (backout plan) with plan-name options |
| i1-3-d3624c41.7 | e | Stem: admin page "opens without asking for a password"; key "The change weakens a security control"; wrong "The change is ready for production" | Subtler security effect (a log setting) and plausible distractors |
| i1-3-d3624c41.8 | d | Wrong: "Approve the update for all kiosks", "Approve it and skip the backout plan", "Try the update on live kiosks first" beside a FAIL line | Plausible wrongs ("Approve for kiosks without printers") |
| i1-3-f9c862ac.1 | c, d | Key hedged "It usually depends on good backups"; wrong "Only large changes need one", "Backups make it unnecessary" | Drop "only"; plausible wrongs |
| i1-3-f9c862ac.5 | d | Wrong: "Backups are never used for undo", "A backout plan replaces all backups", "Backups only serve disaster recovery" | Drop the absolutes |
| i1-3-f9c862ac.6 | d | Wrong: "It can be skipped", "It can be written after the update fails", "It can be replaced by the release notes" | Plausible wrongs |
| i1-3-8e31ede5.6 | c, d | Key hedged "It may go outside the window if recorded"; wrong "It needs no record", "It cancels all future windows" | Plausible wrongs |
| i1-3-8e31ede5.9 | d | Wrong: "Chosen by each technician on the day", "Placed in the busiest sales weeks", "Used only after a change fails" | Plausible wrongs |
| i1-3-388470f9.1 | d | Wrong: "It is written once and never revised", "It covers only emergency changes" | Drop the absolutes |
| i1-3-388470f9.6 | b, e | Stem "how they restore"; key "A documented way to restore"; others window, backout, freeze | Ask for the term (SOP) with document-type distractors |
| i1-3-ba3703a5.1 | d | Wrong: "Only hardware changes have side effects", "They are checked only after the change is live", "Restarts never interrupt anyone" | Drop the absolutes |
| i1-3-ba3703a5.4 | f, e | Stem: "approved, owned upgrade ... inside its maintenance window"; "Nobody had looked at effects"; key "The technical implications" | Do not confirm the others |
| i1-3-ba3703a5.6 | f, e | Stem confirms owner, tests, window; "says nothing about restarts, firewall list entries or the systems that"; key "A review of the technical side effects" | Same |
| i1-3-e75812c9.2 | f | Stem: firewall permits only listed addresses "and nobody added the new one"; key "An update to the allow list" | Drop "nobody added the new one" |
| i1-3-e75812c9.5 | f, e | Stem: "lets everything else run"; key "A new unwanted program runs until listed"; wrong "It cannot block any program at all" | State only "blocks five programs"; plausible wrongs |
| i1-3-e75812c9.9 | b, c | Stem "moves the partner VPN to a new gateway"; key hedged "The new gateway address may need adding"; wrong "List edits need no review" | Plausible wrongs; key not echoing the stem |
| i1-3-32194154.4 | f | Stem: policy allows a small extra step "recorded in the change"; key "Raise the quota and log that step in the change" | Drop the policy line or make the recording rule the knowledge |
| i1-3-32194154.9 | f | Stem: team "spends hours testing that setting before a technician admits"; key "The investigators chase the wrong cause" | Stop the stem at the failure |
| i1-3-14ab29d1.2 | e | False alarm from an unannounced outage; key "Announcing the outage in advance"; others scope, allow list, undo | Distractors that also touch communication |
| i1-3-14ab29d1.3 | f | Stem: page "saying sales will return at 10:30"; key "Telling visitors about a planned outage" | Ask which implication the page handles (downtime) |
| i1-3-14ab29d1.5 | d | Wrong: "Book the upgrade for the busiest hour", "Drop the backout since traffic moves", "Tell users only if the switch fails" | Plausible wrongs |
| i1-3-14ab29d1.6 | d | Wrong: "Restart every server at once", "Add unrelated fixes", "Tell users about the work only after it is done" | Plausible wrongs |
| i1-3-c5ebe818.2 | f | Stem: daemon "reads that file only when it starts"; key "Restart it so it loads the new file" | Drop the "only when it starts" line |
| i1-3-c5ebe818.3 | e | Restarting the only login service; key "A brief break in signing in"; wrong "No effect", "Loss of their unsaved documents" | Plausible wrongs |
| i1-3-c5ebe818.5 | f | Stem: "sent no security events since the update"; key "That the agent came back and is running" | Plausible check distractors; trim the symptom |
| i1-3-c5ebe818.8 | d | Wrong: "Schedule it for the busiest check-in hour", "Skip planning, since restarts are routine", "Ask guests to save their work" | Plausible wrongs |
| i1-3-c5ebe818.9 | e | Stem lists other services on the server; key "Every other service on it stops too" | Keep the services but give distractors about reboots that sound right |
| i1-3-b51cf78e.2 | e | Program closes; key "Warn staff to save their drawings first"; others daemons, deny list, network map | Plausible user-side distractors |
| i1-3-b51cf78e.4 | e | Stem: agents "type notes into it during every call"; key "Loss of unsaved work" | Same |
| i1-3-b51cf78e.5 | e | Stem: "lectures must not be interrupted" rules out forced close; key "Let users restart it themselves before a deadline"; wrong "Wait until next semester" | Plausible wrongs |
| i1-3-b51cf78e.6 | f | Stem: "no longer asks for a second sign-in factor ... reverted to its default"; key "Confirming its security settings were kept" | Give a symptom without naming the reverted setting |
| i1-3-b51cf78e.9 | f | Stem: "the update only needs the program closed and reopened"; key "It disrupts users more than needed" | Drop "only needs" |
| i1-3-734d6e30.1 | c, d | Key hedged "It may be fragile, undocumented and unsupported"; wrong "It always runs as a background daemon", "It has no users who could be affected" | Plausible wrongs |
| i1-3-734d6e30.3 | f, d | Stem "has no manual"; key "Record how it works and what it connects to"; wrong "Make the change and watch for errors" | Plausible wrongs |
| i1-3-734d6e30.4 | b | Ask "the flaw in the director's plan"; key "Known flaws stay open with no fix" | Key without "flaws" ("Its security holes are never patched") and nearer distractors |
| i1-3-734d6e30.6 | d | Wrong: "Skip testing", "Leave the program out of the impact analysis", "Add unrelated fixes" | Plausible wrongs |
| i1-3-734d6e30.7 | e | Artifact rules out three: maker out of business (support contract), no further updates (latest updates), "Change risk: high" (lower rating); key "A target date to retire it" | Distractors not contradicted by the record |
| i1-3-734d6e30.8 | d | Wrong: "No risk, since only a driver changes", "Not rated, since drivers need no analysis" | Plausible wrongs |
| i1-3-734d6e30.9 | d | Wrong: "changes cannot affect it", "can be removed without notice", "users never notice" | Plausible wrongs |
| i1-3-ad3cfe62.1 | d | Wrong: "After the change is closed", "Only if the change fails", "During the maintenance window" | Plausible wrong timing ("During testing") |
| i1-3-ad3cfe62.4 | b | Stem names the results feed; key "A test of the feed with the new rule in place"; wrong "A plan to fix the feed later if it breaks" | Distractors that also mention the feed |
| i1-3-ad3cfe62.7 | d | Wrong: "Treat it as a pre-approved standard change", "Skip testing the systems", "Fix other servers found during the work" | Plausible wrongs |
| i1-3-ad3cfe62.8 | d, e | Wrong: "Moving it quietly, since only internal staff use it" (stem says a partner), "Changing the address only on the network map" | Plausible wrongs |
| i1-3-ad3cfe62.9 | f | Stem: scanners "used that account"; key "Mapping which systems used it" | Ask for the step by name (dependencies) |
| i1-3-49f9d06c.1 | d, b | Wrong: "Once a year", "Only after an incident", "Whenever there is spare time"; key "As a step of the change itself" echoes the ask | Plausible wrong timing |
| i1-3-49f9d06c.6 | e | Outdated records; keys "misled" / "wrong picture"; wrongs restart, vendor support, scheduling | Plausible wrongs |
| i1-3-49f9d06c.8 | d | Wrong: "A change request cannot be stored for long", "Network maps must be redrawn every month", "Procedures only matter during an audit" | Plausible wrongs |
| i1-3-49f9d06c.9 | f | Stem: "find which network maps and procedures no longer match what is running"; key "A check of the records against the live systems" | Name the goal (an audit) without the paraphrase |
| i1-3-a44608df.5 | f | Stem: export to "a partner's storage", flow drawings left as they were; key "Reviewers miss that data now leaves the company" | Plausible wrongs; trim the stem |
| i1-3-a44608df.8 | d | Wrong: "It is stored with the laptop's backups", "It shows only the internet links", "approved by the change board long ago" | Plausible wrongs |
| i1-3-a44608df.9 | f | Stem: "how the cargo systems connect and where shipment data flows"; key "The current network and data flow drawings" | Ask without the paraphrase |
| i1-3-827980ed.3 | b | Stem "the new way to call a technician"; key "A revised call-out procedure" | Key without "call" ("A revised staff procedure") |
| i1-3-827980ed.4 | f | Stem: "They differ"; key "A finding that practice and documents do not match"; wrong "A passed control, since a working method exists" | Plausible wrongs |
| i1-3-827980ed.5 | d | Wrong: "The old steps are deleted", "skip review since the engineer wrote them", "Staff are told nothing until problems arise" | Plausible wrongs |
| i1-3-827980ed.6 | e | Ask: which "changed how staff do their work"; keys replace a form and a paper book; wrongs disk, memory, label | Server-side changes that do touch staff steps as distractors |
| i1-3-827980ed.7 | e | Stem: log server "retired last spring"; key "The responders lose time on steps that fail"; wrong "The log server restarts during an incident" | Plausible wrongs |
| i1-3-827980ed.8 | f, e | Stem: "The rule ... stays the same" rules out the rule; key "The front desk's guide for making badges"; others board list, last year's backout plan | Plausible wrongs; drop "stays the same" |
| i1-3-827980ed.9 | d | Wrong: "Keep the old steps posted", "Wait for errors before telling anyone", "Revise only the network map" | Plausible wrongs |
| i1-3-1ff9c96c.5 | e | Wrong: "It can store only one earlier copy", "records changes without the author or time", "cannot restore an earlier version" (contradict "version control") | Plausible limits ("It needs a network link") |
| i1-3-1ff9c96c.8 | f | Stem: "Each engineer's laptop holds a full copy"; key "Restore it from any one of the full copies" | Say "distributed" only |
| i1-3-1ff9c96c.9 | e, d | Stem: edits saved "with its author" rules out "Repositories cannot record who made an edit"; wrong "can store only network drawings" | Plausible wrongs |

## Borderline cases rejected (83)

Rejected because a reader still needs the tested idea, the giveaway is the plain meaning of the term under test, or the deciding fact is in an artifact the reader must read. Examples:

- `i1-1-17eb1a96.1`: "Which of the following controls belongs to the physical category?" key "Bollards" among firewall rules, log reviews, a risk assessment. Knowing that bollards are physical is the meaning of the category itself; every physical-category item in 1.1 has the same shape, so this is inherent to the topic, not a slip.
- `i1-2-bbe3e8cc.3`: drivers must be "unable to see" the yard; key "An opaque fence". "Opaque" is the plain meaning of the property being taught (opaque vs see-through fencing); same for `i1-2-bbe3e8cc.1` "see-through mesh fence".
- `i1-3-d3624c41.4`: test results from build 7.2.1 while the request installs 7.2.4; key "They tested a different change than planned". The reader must notice the mismatch and know that tests must match the change, which is the point of the item.

All rejected ids: `i1-1-17eb1a96.1`, `i1-1-17eb1a96.9`, `i1-1-6e4e84fd.9`, `i1-1-88dabb74.9`, `i1-1-e1ccd45a.9`, `i1-1-3ded6b7b.9`, `i1-1-02a955cb.9`, `i1-1-e28fd41b.1`, `i1-2-dddf60a9.0`, `i1-2-dddf60a9.2`, `i1-2-0a8d33e2.4`, `i1-2-bcae1bd8.9`, `i1-2-bcae1bd8.1`, `i1-2-b6050128.3`, `i1-2-b6050128.7`, `i1-2-380bde66.1`, `i1-2-380bde66.4`, `i1-2-2ba8977f.7`, `i1-2-0b9395bf.5`, `i1-2-0b9395bf.8`, `i1-2-0b9395bf.9`, `i1-2-0b9395bf.1`, `i1-2-0b9395bf.3`, `i1-2-4810105c.5`, `i1-2-4810105c.4`, `i1-2-4464ac34.0`, `i1-2-4464ac34.2`, `i1-2-4464ac34.4`, `i1-2-a47c7ca5.1`, `i1-2-a47c7ca5.2`, `i1-2-a47c7ca5.4`, `i1-2-a47c7ca5.5`, `i1-2-a47c7ca5.9`, `i1-2-bbe3e8cc.1`, `i1-2-bbe3e8cc.3`, `i1-2-bbe3e8cc.6`, `i1-2-84be52e0.1`, `i1-2-7daeebda.0`, `i1-2-1d27ddab.0`, `i1-2-1d27ddab.3`, `i1-2-92e8e207.1`, `i1-2-cd158454.9`, `i1-2-3fd5834e.4`, `i1-2-2b388cf0.7`, `i1-2-1d176e79.0`, `i1-2-1d176e79.7`, `i1-2-36635eb8.9`, `i1-2-16c4c6d2.5`, `i1-2-2b388cf0.4`, `i1-2-f7da1d02.8`, `i1-2-f7da1d02.9`, `i1-2-0b16de98.5`, `i1-2-0b16de98.6`, `i1-2-218c54fb.9`, `i1-2-11f54fd8.9`, `i1-2-479731d1.9`, `i1-3-18150c04.3`, `i1-3-18150c04.9`, `i1-3-33e7c006.2`, `i1-3-33e7c006.8`, `i1-3-33e7c006.9`, `i1-3-73536b57.3`, `i1-3-73536b57.9`, `i1-3-d1b328e1.8`, `i1-3-abc0c1a4.3`, `i1-3-abc0c1a4.9`, `i1-3-d3624c41.4`, `i1-3-d3624c41.9`, `i1-3-f9c862ac.7`, `i1-3-f9c862ac.8`, `i1-3-f9c862ac.9`, `i1-3-8e31ede5.4`, `i1-3-734d6e30.0`, `i1-3-ad3cfe62.2`, `i1-3-49f9d06c.7`, `i1-3-e75812c9.3`, `i1-3-e75812c9.6`, `i1-3-e75812c9.7`, `i1-3-32194154.5`, `i1-3-32194154.6`, `i1-3-a44608df.1`, `i1-3-1ff9c96c.6`, `i1-3-ba3703a5.8`.

## Not checked

- Whether each fix keeps the item accurate and inside its objective: the fixes are sketches for the writer, not reviewed rewrites.
- Option order was not judged (keys sit in varied positions).
