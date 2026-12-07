# Bank 1.1 and 1.3 review of the 46 scenario-copy rewrites (rv13)

Scope: the 46 ids rewritten in [bank-1-1-1-3-fixes-copy.md](bank-1-1-1-3-fixes-copy.md) after the
[scenario copy sweep](bank-1-x-scenario-copy-sweep.md). Each was compared with every **Scenario:**, example, worked
example and common confusion of dev/careers/out/next/knowledge/d1.md sections 1.1 and 1.3, with the other questions
of its card, and (by its scene words) with bank/1-1.json to 2-4.json. Blind solve notes weighed:
[1.1](bank-1-1-copy-blind-solve.json), [1.3](bank-1-3-copy-blind-solve.json). The line for retelling follows
[bank-2-4-review-r9.md](bank-2-4-review-r9.md): a question FAILS when it keeps the chapter passage's own beats or
its decisive clue with only names changed; using the card's defining evidence in a new scene is WEAK, not a fail.
Tells are judged by the [calibration](2026-11-26-giveaway-calibration.md) (inherent keys are left).

## Totals
- Reviewed 46. Pass p1, p3 and p4 as they stand: 30. FAIL: 16 (p1 1, p3 15, p4 0).
- Fixed: 11 (rewritten or one part replaced). Dropped: 5, each because its decision is already asked on the card:
  i1-1-e28fd41b.5, i1-1-55fcb3b6.5, i1-3-73536b57.4, i1-3-734d6e30.5, i1-3-a44608df.4 (reasons in the short.json
  additions below). Cards keep C22 (no level 1 question removed) and C16 (new wrong options name only cards already
  named on the question, earlier cards, or null).
- The three unsure blind solves are settled: 867b6c50.2 rewritten (it also retold the chapter's account-review
  example), 88dabb74.5 now says the ban itself sits in the handbook, 73536b57.4 dropped (retold the chapter's
  ownership scenario; the owner versus stakeholder contrast is asked by .0 and .3).
- Proof: fixes `/tmp/claude-1000/s/787807346055/scratchpad/rv13/fixes-1-1.mjs` and `fixes-1-3.mjs`, drop reasons
  `.../rv13/short-add.json`, applied by `.../rv13/prove.sh` to a fresh copy (`.../rv13src`, re-copied for the final
  run): `.scratch/bank-2-4/apply-fixes.mjs`, drops removed, short.json reasons added, then
  `build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json`:
  "2370 questions ... no problems", no C10 warning on any fixed id. The preview was then rebuilt from the repo
  source: "2375 questions ... no problems". The repo bank was not edited. After the 2026-12-07 resume the proof was
  run again on a fresh copy of the current source (2.1 to 2.3 had changed): "2370 questions ... no problems", then
  the repo preview again: "2375 ... no problems".
- Whole-question read (new rule, 2026-12-07): every fixed question was read as applied, checking that its ask and
  every option name what the new stem and artifact show. Three gaps were found and fixed: e75812c9.3's ask "this"
  also covered the first change, which did block the tool (option A was then also true), so the ask now names the
  technician's rule; e75812c9.8's stem and ask now name the policy line as well as the log entries; f9c862ac.4 and
  827980ed.2 now name a role in the stem (the mail engineer, the volunteer coordinator).
- p4 (facts beyond the course text): undoing a middle revision while keeping a later one (1ff9c96c.7) checked
  against the git-revert manual page (git help revert: "record some new commits to reverse the effect of some
  earlier commits (often only a faulty one)"). An idle timeout as preventive (e1ccd45a.5) rests on the course's
  definition of preventive; the NIST control text (SP 800-53 AC-11/AC-12) did not load, so that is n/v as a
  primary-source fact. Everything else rests on the cards and chapter.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-1-7215172d.5 | PASS | FAIL | n/a | key was the intersection of the repeated parts (Managerial first in two options, technical second in two): a test-wise pick, as failed in r9. Scene is new (the policy plus its setting is the card's concept, WEAK) | options: "Technical, then managerial" (why unchanged), KEY "Managerial, then technical" (unchanged), "Operational, then physical" (The standard is a governing document, not a routine task people perform, and the length check is done by software, not by a barrier.), "Physical, then operational" (A published standard is not a barrier around a space, and no person checks each password; the software rejects short ones.) |
| i1-1-172e8ab8.5 | PASS | PASS | n/a | WEAK: "a person writes the rule, the system applies it" is the definition of the category; scene and object are new | none |
| i1-1-172e8ab8.7 | PASS | FAIL | n/a | retells the chapter's technical Scenario (a server rejecting any connection that lacks a credential), only the credential changed | stem: "A network engineer at a weather service installs a firewall appliance in a locked rack in the server room. The appliance drops every connection to the forecast database that comes from outside the office network." ask: "Which of the following control categories describes the appliance's filtering?" KEY Technical (The appliance's software decides each connection by itself, which is a technical control even though the appliance is hardware.), Physical/17eb1a96 (The locked rack is physical, but the filtering works on network connections, not on access to a room or equipment.), Operational/867b6c50 (No person looks at each connection; the appliance decides on its own.), Managerial/3aa6b30b (No policy or risk decision is described; the appliance applies a rule.). detail "drops every connection to the forecast database". explain: "A technical control is enforced by hardware, software or firmware rather than by a person. The appliance is a box in a rack, but filtering connections is technical; the locked rack around it is a separate physical control." |
| i1-1-172e8ab8.8 | PASS | PASS | n/a | none | none |
| i1-1-867b6c50.2 | PASS | FAIL | n/a | retells the chapter's operational Example (review the account list, confirm each with its owner); blind solver weighed Managerial (department heads, access governance) | stem: "Every Monday morning, an IT technician at a tile importer reads the list of failed sign-ins from the past week and phones the staff member behind any account that failed more than ten times." ask: "Which of the following control categories describes the Monday task?" Physical (Nothing tangible guards a space; a person reads a list and makes calls.), Managerial (A rule requiring the task would be managerial, but the task itself is work a person does.), Technical (The sign-in system produced the list, but a person reads it and follows up.), KEY Operational (A person carrying out a routine review as part of the week's work is operational.). detail "reads the list of failed sign-ins from the past week". explain: "Operational controls are tasks people carry out in their regular work. A weekly review of failed sign-ins by a technician is one, even though the list comes from a system." |
| i1-1-867b6c50.4 | PASS | PASS | n/a | WEAK: a person reading a system report is the card's own evidence; close in kind to .7 but asks the category, not why | none |
| i1-1-17eb1a96.2 | PASS | PASS | n/a | INHERENT: a bolted safe is the plain meaning of physical | none |
| i1-1-e1ccd45a.5 | PASS | PASS | n/v | none; idle timeout as preventive rests on the course definition (NIST text not loaded) | none |
| i1-1-e1ccd45a.8 | PASS | PASS | n/a | none; mark covers both lines | none |
| i1-1-88dabb74.2 | PASS | PASS | n/a | none | none |
| i1-1-88dabb74.5 | PASS | FAIL | n/a | blind solver torn between Directive and Deterrent: nothing said the note was not itself the instruction | stem adds: "The passenger ban itself is set out in the driver handbook." Directive why: "The ban itself is the handbook's instruction; the note adds only the penalty, a warning of consequences." edge: "The instruction is the handbook's ban, a directive control; the note only names what a driver loses, which makes it deterrent." Rest unchanged. |
| i1-1-88dabb74.8 | PASS | PASS | n/a | WEAK: a warning label is the card's evidence; it resembles the chapter's cabinet sticker example (separate detective control behind it) but the object and claim differ | none |
| i1-1-3ded6b7b.8 | PASS | PASS | n/a | WEAK: an alert log line is the card's evidence; scene differs from the chapter's SIEM example | none |
| i1-1-02a955cb.2 | PASS | PASS | n/a | none | none |
| i1-1-02a955cb.8 | PASS | PASS | n/a | WEAK: an incident record of corrective actions, as in the chapter's ticket example, but detect then correct and a different attack | none |
| i1-1-e28fd41b.2 | PASS | PASS | n/a | WEAK: unpatchable system with a stand-in until replaced is the card's defining case; runner Preventive differs from the chapter's Corrective | none |
| i1-1-e28fd41b.3 | PASS | PASS | n/a | none | none |
| i1-1-e28fd41b.5 | PASS | FAIL | n/a | key "covers for a missing safeguard" paraphrases the stem's "cannot ... instead", and each decoy is contradicted by the stem; the decision is .8's (substitute for a missing safeguard) | DROP. short.json: "What a compensating control does is asked by .0, .8 and .9 (it reduces the same risk as the missing control); a further logging stand-in scene only paraphrased its key." |
| i1-1-55fcb3b6.2 | PASS | PASS | n/a | none | none |
| i1-1-55fcb3b6.4 | PASS | FAIL | n/a | retells the chapter's directive vs deterrent sign pair (one instructs, one warns) with names changed | stem: "The facilities manager at a fruit packer fixes a plate to the cold store door that reads 'Keep this door fully closed.'" ask: "Which of the following classifies the plate correctly?" KEY "Physical category, directive type" (A sign is physical by category, and telling people what to do while relying on them to comply is directive.), "Physical category, detective type" null (The plate is physical, but it records nothing and raises no alert; it tells people what to do.), "Managerial category, directive type" null (Directive fits, but a plate on a door is a physical object, not a policy or risk decision.), "Managerial category, detective type" null (A plate on a door is not a governing document, and it detects nothing.). detail "fixes a plate to the cold store door". explain: "A control gets a category and a type. A sign is physical in category; one that tells people what to do, with nothing enforcing it, is directive in type." (2 by 2 options: no intersection tell) |
| i1-1-55fcb3b6.5 | PASS | FAIL | n/a | rule plus later blocking device retells the chapter's directive Scenario and "do not prop the door" confusion; directive vs preventive is .3's decision | DROP. short.json: "Directive versus preventive is asked by .3, .6 and .8; a scene pairing a written rule with a later blocking device retold the chapter's directive example." |
| i1-3-33e7c006.5 | PASS | PASS | n/a | INHERENT: "yes, as long as" is the plain meaning of a conditional approval; the condition differs from the chapter's minutes | none |
| i1-3-33e7c006.8 | PASS | FAIL | n/a | retells the chapter's CAB minutes (one approved with a condition, one other decision); key "Approval process" alone shared "approv" with the artifact | stem: "A change coordinator at a hospital trust checks last month's closed changes below." ask: "Which entry shows a change that went ahead outside the approval process?" artifact log: "Change 5520 Ward tablet app update \| normal \| approved Oct 14 \| done Oct 16", "Change 5527 Lobby guest wireless \| normal \| approved Oct 22 \| done Oct 19", "Change 5531 Lab server repair \| emergency \| approved Oct 25 \| done Oct 24", mark [1,2]. Options: "The 5520 entry" null (It was approved on Oct 14, before the work on Oct 16.), KEY "The 5527 entry" 33e7c006 (A normal change needs sign-off before the work, but it was done on Oct 19 and approved only on Oct 22.), "The 5531 entry" null (An emergency change may be made first and approved after the fact, as happened here.), "None of the entries" null (Change 5527 was a normal change done three days before it was approved.). detail "normal \| approved Oct 22 \| done Oct 19". explain: "Changes are approved before they are made. An emergency change can be approved after the fact, but a normal change done before its sign-off went around the approval process." |
| i1-3-73536b57.2 | PASS | PASS | n/a | WEAK: mirrors .3 (requester accountable, another party works) from the role side; on a narrow card both level 1 scenes identify the owner | none |
| i1-3-73536b57.4 | PASS | FAIL | n/a | retells the chapter's ownership Scenario (accountable, kept informed, also affected; Stakeholders runner); blind solver found Stakeholders defensible | DROP. short.json: "The owner versus stakeholder contrast is asked by .0 and .3 and on the stakeholders card; a person both accountable and affected retold the chapter's ownership scenario." |
| i1-3-d1b328e1.3 | PASS | PASS | n/a | WEAK: an uninformed affected group is the card's failure itself; .8 asks it from an artifact | none |
| i1-3-d1b328e1.4 | PASS | PASS | n/a | WEAK: Dependencies runner holds since it cannot cover the homeowners | none |
| i1-3-d3624c41.2 | PASS | PASS | n/a | WEAK: a lab copy tried before the board is the card's example; .7 shares the "before the board meets" frame but asks what the results show | none |
| i1-3-f9c862ac.4 | PASS | FAIL | n/a | retells the chapter's backout Scenario beat for beat (failed change, pre-change copy loaded, working in 20 minutes, Disaster recovery runner) | stem: "During a planned change to the email filtering rules at a shipping agency, the mail engineer sees every incoming message being held, though the mail server itself runs normally. Two documents could get mail flowing again: one rebuilds the whole mail service at the agency's second office from last night's backups, the other loads the rule set exported just before the change." ask: "Which of the following is the BEST action for the mail engineer?" KEY "Follow the backout plan" f9c862ac (Loading the rule set saved just before the change undoes the one failed change and keeps the rest of the service as it is.), "Start the disaster recovery plan" i5-1-eb961d99 partly, runner 1 (It would also get mail flowing, but it rebuilds the whole service, which is running fine, and takes it back to last night.), "Wait for the next maintenance window" 8e31ede5 (Mail is held now; the window decides when changes are made, not how to undo a failed one.), "Run a new impact analysis" abc0c1a4 (Impact analysis predicts effects before a change; mail is already held and the change needs undoing.). detail "though the mail server itself runs normally". edge: "Both would get mail flowing, but only one change failed and the server runs normally; undoing that change is the backout, while rebuilding the whole service is disaster recovery." explain: "A backout plan undoes one change that failed. Disaster recovery is for losing a whole site or system, which did not happen here." |
| i1-3-8e31ede5.3 | PASS | PASS | n/a | WEAK: emergency-only period is the definition of a freeze | none |
| i1-3-8e31ede5.7 | PASS | PASS | n/a | none | none |
| i1-3-388470f9.2 | PASS | PASS | n/a | INHERENT: same written steps every time is the plain meaning of an SOP | none |
| i1-3-e75812c9.3 | FAIL | PASS | n/a | CONTESTED: "A change that skipped approval" also fits, since the technician's any-any rule added "to fix it fast" may itself have skipped approval | ask: "Which risk of list changes does the technician's rule show?" (the old "this" also covered the first change, which did block the tool). Replace "A change that skipped approval" with "A deny list missing new threats" null (Nothing here depends on a deny list; the new rule lets that computer reach everything outbound.). Rest unchanged. |
| i1-3-e75812c9.8 | PASS | FAIL | n/a | artifact printed the verdict ("reason: no matching allow entry") and the key restated it; stem and log ruled out every decoy; also the chapter's blocked-new-version scenario | stem: "After an approved change at a garden center replaces the checkout barcode scanners with a different make, the scanners do nothing when plugged in. A desktop engineer finds the policy line and log entries below." ask: "Which of the following do these lines show?" artifact log: "policy usb-checkout: block any device not listed", "09:02:31 DEVCTL BLOCK usb vid=1a2b pid=7c01 class=scanner", "09:04:10 DEVCTL PERMIT usb vid=0d2e pid=4410 class=keyboard", mark [0,1]. Options: "The scanners depend on a stopped service" (The log shows the device control tool blocking the scanner, not a service failing.), KEY "The new scanners are not on the allow list" (The policy blocks any device not listed, which is an allow list, and the new scanner's IDs are not on it.), "The new scanners were put on a deny list" (A deny list blocks only what it names; this policy blocks any device that is not listed, so the scanners were simply left off.), "The change ran outside its window" (unchanged). detail "block any device not listed". explain: "A policy that blocks every device not listed is an allow list. The new scanners have different device IDs, and the list was not updated as part of the change, so they are blocked while listed devices still work." |
| i1-3-32194154.3 | PASS | PASS | n/a | WEAK: extra unapproved work is the card's definition; .9 asks the consequence | none |
| i1-3-14ab29d1.7 | PASS | PASS | n/a | none; 23:12 to 23:19 is 7 minutes | none |
| i1-3-c5ebe818.6 | PASS | PASS | n/a | WEAK: restart order follows from the stated startup request (reasoning, not a tell) | none |
| i1-3-b51cf78e.3 | PASS | FAIL | n/a | decisive clue was the chapter Scenario's own sentence ("takes effect only after users close and reopen it") | stem: "After an overnight update to the timesheet program at a road maintenance contractor, crew leads who left the program open still see the old screens." detail "who left the program open still see the old screens". explain: "An update to a program that users have open takes effect only once they close and reopen it, which is an application restart." |
| i1-3-b51cf78e.7 | PASS | PASS | n/a | none | none |
| i1-3-734d6e30.5 | PASS | FAIL | n/a | retells the chapter's legacy Scenario (security upgrade, next day an old program fails), only names and year changed; identification is .2's decision | DROP. short.json: "Naming a legacy program as the implication is asked by .2; every other legacy fact is tested once, and a further old-program-breaks-after-an-upgrade scene retold the chapter's example." |
| i1-3-ad3cfe62.5 | PASS | PASS | n/a | none | none |
| i1-3-a44608df.4 | PASS | FAIL | n/a | retells the chapter's diagrams Scenario (wrong action from a stale drawing; version control fails because no newer version exists); .3 asks the same identification | DROP. short.json: "A skipped diagram update after a stale drawing misled someone is asked by .3; the diagram versus version control contrast is tested from the other side on the version control card (.4)." |
| i1-3-827980ed.2 | PASS | FAIL | n/a | retells the chapter's procedures Scenario (system moved, written steps still describe the old one) and repeats .4's decision | stem: "The volunteer coordinator at a food bank lets volunteers take donation calls on their own phones from home. The volunteer handbook, written when the food bank opened, still says donation calls are taken only on the office line." Options: Updating diagrams a44608df (Nothing about how systems connect is described; a written rule is out of date.), Backout plan f9c862ac (Nothing failed that needs undoing; the handbook is out of date.), KEY Updating policies/procedures (The handbook still states the old rule, so the written policy was never revised after the change.), Restricted activities 32194154 (No one did work outside an approved change.). detail "still says donation calls are taken only on the office line". explain: "A change to how people work needs the written policies and procedures revised to match. A handbook that still states the old rule was left out of the change." |
| i1-3-827980ed.7 | PASS | PASS | n/a | none | none |
| i1-3-1ff9c96c.3 | PASS | PASS | n/a | none | none |
| i1-3-1ff9c96c.7 | PASS | PASS | PASS | git revert of an earlier faulty commit keeps later ones (git-revert manual) | none |

## Still weak (for the next blind solve)
- The 11 fixed questions have had no blind solve.
- 33e7c006.8 (new): a non-knower narrows to the two late entries; only the normal vs emergency rule settles it.
- 55fcb3b6.4 (new): "Managerial, directive" is the near miss; the chapter places a sign in the physical category.
- f9c862ac.4 (new): the stem describes both documents in plain words; the key needs the backout vs disaster recovery
  mapping.
- 172e8ab8.7 (new): weather service also appears in i1-2-0b9395bf.7 and i1-4-e020c49f.4, different decisions.
- e75812c9.8 (new): the USB vendor and product numbers are invented; not checked against the public USB ID list.
- Several kept questions are WEAK because they use the card's defining evidence the chapter also uses (listed above);
  they were judged by the r9 line, not as retellings.

## Round 2 (after the blind solve of the 11 fixes)
The blind solver got all 11 right and confident but named six tells. Each flagged question was read whole from the
repo (commit a19f507). Fixes: `fix2-1-1.mjs`, `fix2-1-3.mjs`, drop reasons `short-add2.json` (scratchpad rv13).
Proof on a fresh copy of the repo source: 2367 questions, no problems; the repo preview rebuilt: 2370, no problems.
C10 on the changed ids names only wrong options (lures), never the key. New scene words checked against bank 1-1 to 2-4:
no reuse.

| id | flag | action | why |
|---|---|---|---|
| i1-1-55fcb3b6.4 | STRONG retell | dropped | Classifying a door sign is the chapter's directive confusion line with only the setting changed; directive vs preventive and vs deterrent are asked by .2, .3, .6, .8. C22 and C16 hold. |
| i1-1-88dabb74.5 | mild | dropped | The handbook sentence ruled directive out and matched the chapter's deterrent vs directive sign; a stated penalty as deterrent is .4's decision. |
| i1-3-e75812c9.8 | STRONG | dropped | The policy line printed the list type; any artifact version retold the chapter's "approved change, then the control tool blocks the new item" scenario. The missed list update is asked by .2 and .7. |
| i1-3-e75812c9.3 | STRONG | fixed | Key no longer repeats the chapter's wording ("That computer can now send traffic nobody reviewed"); the stem shows the rule `permit 192.0.2.17 any any` (documentation range); B and D replaced by on-topic effects of adding the rule (tool still blocked, other computers lose access, approved change undone). |
| i1-3-f9c862ac.4 | STRONG | fixed | The stem no longer describes both documents or says the server runs normally; it says only that mail flowed until the new rules were loaded. Disaster recovery stays the partly true runner (it would also restore mail). |
| i1-3-b51cf78e.3 | moderate | fixed | "left the program open" replaced by a contrast: clerks who start it each morning see the new screens; crew leads whose copies have run since yesterday see the old ones. |
| i1-3-33e7c006.8 | lure check | kept | The card's key point and .4 say an emergency change may be approved after the fact, so 5531 (emergency, approved after) is correctly wrong and 5527 (normal, done before approval) is the one defensible answer. B is a fair lure for a non-knower, not a second answer. |

Still weak: the three rewrites have had no blind solve; 33e7c006.8 still splits a non-knower between the two late
entries by design.
