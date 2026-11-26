# Giveaway rewrites 1.3, review B (passes 1, 3 and 4)

Date: 2026-11-26. Scope: the 37 rewritten questions in the blind-solve half 2 set (`b14/blind-h13-2.json` in the session
scratchpad), bank `dev/careers/sources/security-plus-sy0-701/bank/1-3.json`. Reviewer: an agent that did not write or
earlier review these. Brief: `dev/careers/briefs/bank-review-brief.md` applied to 1.3; pass 4 as in
[bank-1-3-pass4](bank-1-3-pass4.md). Related: [re-judge](2026-11-26-giveaway-rejudge-1-3.md),
[fixes](2026-11-26-giveaway-fixes-1-3.md), [calibration](2026-11-26-giveaway-calibration.md).

No question or stamp was edited; bank-stamp.mjs was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` for all 37 at start and end: identical (no change while reviewing).

## Sources read this session
- NIST SP 800-128 full text (PDF, text extracted): step vii "Change implementation includes ... updating system
  documentation to reflect the change(s). Stakeholders ... are notified"; step ix close out; configuration items include
  "documents, network diagrams"; inventory records "Relationships to/dependencies on other systems"; configuration test
  environment; monitoring "identifies undiscovered/undocumented system components ... and unauthorized changes";
  discovery of components against the authorized inventory.
- NIST SP 800-53 Rev. 5 full text: CM-3 a to f (approve with explicit consideration of impact analyses, document
  decisions, retain records); SA-22 Unsupported system components (replace, or provide alternative support such as
  in-house support; unsupported = no vendor patches or updates; exceptions for critical systems).
- NIST SP 800-40 Rev. 4 full text: "Examples include restarting patched software, rebooting the operating system or
  platform on which the patched software runs"; "The vendor may no longer support the vulnerable software, meaning that
  a patch for it will never be released"; "acquiring a replacement for a legacy asset that cannot be patched";
  verify "the patch is installed and has taken effect", controls "functioning as intended"; legacy OT example with
  network isolation as the mitigation.
- git-scm.com, Pro Git "About Version Control": DVCS clients "fully mirror the repository, including its full history
  ... any of the client repositories can be copied back up to the server to restore it".
- git-scm.com `git clone` docs: `--depth` "Create a shallow clone with a history truncated to the specified number of
  commits".
- chrony-project.org `chronyc` 4.6: `reload sources` re-reads only `*.sources` files in `sourcedir` directories (and
  `rekey` the key file); no command re-reads the main configuration file.
- Course: cards `i1-3-*` in `public/careers/security-plus-sy0-701.json`, `d1.md` section 1.3 (Downtime through Version
  control, read in full).

## Totals
- Checked 37. Pass 1: 32 PASS, 5 FAIL. Pass 3: 24 PASS, 13 FAIL. Pass 4: 32 PASS, 5 FAIL (CONTESTED: 1,
  i1-3-c5ebe818.3). PASS on all three: 22.
- Blind-solver flags: i1-3-734d6e30.1 upheld (form and length tell). i1-3-c5ebe818.9 upheld (key alone restates the
  stem's list of other services).
- Patterns: decoys ruled out by a plain stem word ("unsupported" rules out every vendor option); timing or lead-word
  form tells; why lines saying an unsupported program has "no vendor" (SP 800-40 r4: the vendor may exist and simply
  not support it); "each clone holds the full history" (git `--depth` makes shallow clones).
- Judged and kept: i1-3-c5ebe818.9 and i1-3-b51cf78e.9 both turn on "a reboot does more than the restart needed", but
  each tests its own card's key point (service restart vs application restart differs from a reboot); not counted as a
  reused decision. i1-3-827980ed.7 and i1-3-49f9d06c.3 share an outcome (stale records cost responders time) but ask
  different things (risk of a runbook vs which practice); kept, weak.

## Rows

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-3-14ab29d1.6 | PASS | PASS | PASS | Backup and notice are real steps that do not shorten an outage; narrows to three, not one. | none |
| i1-3-c5ebe818.2 | PASS | PASS | PASS | chronyc reloads only sourcedir files, not the settings file: restart is the one working option. | none |
| i1-3-c5ebe818.3 | FAIL | FAIL | FAIL | CONTESTED by the course itself: d1.md Dependencies says "restarting an authentication server logs out every application", so option C "Being signed out of open sessions" is defensible and its why ("Sessions already signed in usually carry on") contradicts the chapter. | Replace option C with t "Their passwords needing a reset", why "Restarting the service to load a certificate leaves stored passwords as they were." |
| i1-3-c5ebe818.5 | PASS | PASS | PASS | SP 800-40 r4 verify step supports the key; decoys are real post-change checks. | none |
| i1-3-c5ebe818.8 | PASS | PASS | PASS | | none |
| i1-3-c5ebe818.9 | PASS | FAIL | PASS | Blind flag upheld: the stem lists the archive and ad scheduler and only the key restates them; a non-knower picks it. | Option A t "The archive and ad scheduler go offline too", why "A reboot stops and starts every service on the server; a service restart touches only the streaming software." Replace option D with t "The ad scheduler loses its saved schedule", why "A reboot stops the scheduler but leaves its saved files on disk, so its schedule is there when it starts again." Keep B and C. |
| i1-3-b51cf78e.2 | PASS | PASS | PASS | Key is the plain meaning of closing a program (inherent). | none |
| i1-3-b51cf78e.4 | PASS | FAIL | PASS | Option B why asserts a fact the stem never states ("The phones run apart from the case notes program"); call software can be built into such a program. | Option B why: "The reason the supervisor gives is the typing, which puts unsaved notes at risk; nothing ties the phone line to the program." |
| i1-3-b51cf78e.5 | PASS | FAIL | PASS | Stem rules out every decoy by reading alone: C contradicts "needs the browser closed", B plainly hits lectures, D misses "this week". | Stem: "The desktop team at a university must apply a browser update to 3,000 lab and staff computers this week. The update needs the browser closed and reopened, lectures must not be interrupted, and staff often leave unsaved forms open in the browser overnight." Ask: "Which approach to the restart meets all three needs?" Replace option C with t "Force it closed on every computer at 3 a.m.", why "No lecture runs at 3 a.m., but a forced close loses the unsaved forms staff left open." Keep A, B, D. Explain: "Application restarts affect users directly and can lose unsaved work. Letting users restart at a convenient time within a deadline avoids interrupting them while still applying the update." |
| i1-3-b51cf78e.6 | PASS | PASS | PASS | Weak only (version number stays tempting). | none |
| i1-3-b51cf78e.9 | PASS | PASS | PASS | Reboot closing every program is everyday knowledge (inherent); SP 800-40 r4 separates restarting software from rebooting. | none |
| i1-3-734d6e30.1 | PASS | FAIL | PASS | Blind flag upheld: key is the longest, the only three-part list and the only "It is often" among "It often" options. | Options: A "It often holds more data than newer programs", B "It often needs a restart to apply settings", C (key) "It often breaks easily and lacks vendor help", D "It often has more users than newer programs". Key why: "Legacy applications are often fragile and unsupported, so a nearby change can break them and no vendor will help." |
| i1-3-734d6e30.3 | PASS | FAIL | PASS | Key restates "has no manual"; "unsupported" in the stem rules out the vendor option. | Stem: "A new systems engineer at a sawmill inherits an old, unsupported kiln control program that nobody now on staff set up. She must plan a change to the PC it runs on." Key t "A record of how it works and connects" (why unchanged). Replace option D with t "A list of the PC's installed patches", why "A patch list shows the PC's state, not how the program works or what it connects to." Explain: "With no vendor support and nobody who knows it, the team must write down how a legacy application works before changing anything around it." |
| i1-3-734d6e30.4 | FAIL | PASS | FAIL | Key why "An unsupported program gets no fixes" is absolute; SP 800-53 SA-22(b) allows in-house support. | Key why: "An unsupported program gets no vendor fixes, and a permanent freeze blocks any other, so its known weaknesses stay open." |
| i1-3-734d6e30.6 | FAIL | FAIL | FAIL | p3: "unsupported" rules out two decoys (vendor approval, latest release). p1/p4: why "there is no vendor to approve" overstates; SP 800-40 r4 "the vendor may no longer support". | Replace "Get the vendor's approval for the disk swap" with t "Record the new disks in the asset list", why "Any hardware swap updates the asset list; it does nothing for the fragile catalog program." Replace "Update the program to its latest release first" with t "Do the swap on a quiet weekend", why "A quiet time limits disruption for any change; it does not protect a program that may not survive the change." Keep the two keys and the cloud option. |
| i1-3-734d6e30.7 | PASS | PASS | PASS | SA-22 and SP 800-40 r4 (replacement of a legacy asset) support the key. | none |
| i1-3-734d6e30.9 | FAIL | FAIL | FAIL | p3: key is the only option not opening "It is ..." (A, C, D share it). p1/p4: option C why "has no vendor to sign off" overstates (the vendor may exist and not support it). | Key t "It is critical, so it needs extra care". Option C why: "An unsupported program gets no help from its vendor, so no sign-off will come, and the analysis is still needed." |
| i1-3-ad3cfe62.1 | PASS | FAIL | PASS | Timing tell: key alone "before"; the other three all after approval. | Key t "During the impact analysis", why "Dependencies are mapped as part of impact analysis, before approval, so the plan covers every affected system." Keep the other options. |
| i1-3-ad3cfe62.4 | PASS | PASS | PASS | | none |
| i1-3-ad3cfe62.7 | PASS | PASS | PASS | | none |
| i1-3-ad3cfe62.8 | PASS | FAIL | PASS | Near scene: ad3cfe62.5 (queue server moved to a new address, dependents) and .3 (server moved to a new name, a job fails) use the same move. | Stem: "Each night, a partner's system pulls a file from a retailer's SFTP server and checks the server's host key before connecting. The retailer's IT lead plans to replace that host key." Key why: "The partner's system relies on the old host key, so the partner must be told and the transfer tested." B why: "A restart does not give the partner's system the new key." Replace C with t "Recording the new key in the change log", why "The log records the change, but the partner's system still expects the old key." D t "Backing up the server before the change", why "A backup protects the files; it does not give the partner the new key." Explain: "Dependencies can reach outside the company: a partner's system that checks the server's key is affected when it changes, so the partner is told and the transfer tested." |
| i1-3-ad3cfe62.9 | PASS | PASS | PASS | Key word "dependency" is the card's own name (allowed). | none |
| i1-3-49f9d06c.1 | PASS | PASS | PASS | SP 800-128 step vii puts documentation updates inside the change; card says part of closing. | none |
| i1-3-49f9d06c.8 | PASS | FAIL | PASS | Key restates the stem ("map and procedures left as they are" becomes "would no longer match"). | Stem: "A network engineer at a pet food maker argues that once a change closes, its change request record is all the documentation it needs." Key t "The network map and procedures would fall out of date". Keep the other options and whys. |
| i1-3-49f9d06c.9 | PASS | PASS | PASS | SP 800-128 monitoring and discovery support the key. | none |
| i1-3-a44608df.5 | PASS | FAIL | PASS | Key alone concerns the drawings; the stem says the drawings were left, and two decoys are about the export job, so a non-knower rules them out. | Replace "The export runs without encryption" with t "The drawings stop showing the network's switches", why "The export adds a data path, not switches; the switch layout is unchanged." Replace "The partner receives more data than agreed" with t "The partner's storage is left off the asset list", why "An asset list holds the company's own assets; the gap named is in the data flow drawings." Keep the key and "Staff follow outdated restore steps". |
| i1-3-a44608df.8 | PASS | PASS | PASS | Inherent (a drawing used to act must be current). | none |
| i1-3-a44608df.9 | PASS | PASS | PASS | Inherent (diagram vs inventory is the term tested). | none |
| i1-3-827980ed.3 | PASS | PASS | PASS | Inherent; key slightly shorter, not decisive. | none |
| i1-3-827980ed.4 | PASS | FAIL | PASS | Key restates the stem's comparison ("practice and documents do not match"). | Ask: "What will the auditor record as the finding?" A (key) t "The setup steps were not revised after the change", why "Auditors compare practice with written procedure; the help desk follows the current method, so the stale document is the finding." B t "The help desk skips the required setup steps", why "The help desk uses the method that replaced the old server; what is out of date is the written steps, not the work." C t "The cloud enrollment service was never approved", why "Nothing in the scene says approval was missing." D t "The laptop network drawing is out of date", why "The evidence is about written setup steps; it shows nothing about any drawing." |
| i1-3-827980ed.5 | PASS | PASS | PASS | | none |
| i1-3-827980ed.6 | PASS | PASS | PASS | | none |
| i1-3-827980ed.7 | PASS | PASS | PASS | Weak: the risk is the plain meaning of a stale runbook; see note on 49f9d06c.3 above. | none |
| i1-3-827980ed.8 | PASS | PASS | PASS | Narrows to two (steps vs diagram). | none |
| i1-3-827980ed.9 | PASS | PASS | PASS | Weak only. | none |
| i1-3-1ff9c96c.8 | FAIL | PASS | FAIL | "Each clone holds the full history" and the key "any engineer's copy": git `--depth` makes shallow clones with truncated history (d1.md names this too); the stem only says "a clone". | Stem: "... and each engineer keeps a full clone on a laptop." Key why: "In a distributed system each full clone holds the whole history, so any one of them can restore the server." A why: "A full clone in a distributed system holds the whole history, so nothing is lost." B why: "Each full clone holds every revision, not only the newest one." Explain: "In distributed version control each full copy holds the whole history, so losing the central server loses nothing; a centralized system would be a single point of failure." |
| i1-3-1ff9c96c.9 | PASS | PASS | PASS | Chapter common confusion; decoys plausible to a non-knower. | none |

## What is still weak
- Several PASS rows are inherent rather than clean (b51cf78e.2, a44608df.8, a44608df.9, 827980ed.3, 827980ed.7): a
  non-knower narrows them, by the plain meaning of the term, which the calibration leaves.
- The b51cf78e.5 fix still narrows a non-knower to two (A and C); C needs the card's point that a forced close loses
  unsaved work.
- Fixed questions must go back through pass 1, a blind solve and pass 3 before stamping.
