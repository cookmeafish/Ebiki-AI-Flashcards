# Giveaway re-judge: objective 1.3 (2026-11-26)

The 1.3 writers rewrote all 85 flagged questions without a per-id verdict. A fresh reader who never saw the rewrites
judged each on its SHIPPED text (commit eecaa66) against the line in [the calibration](2026-11-26-giveaway-calibration.md).
Non-STRONG questions were reverted byte for byte to their shipped text, so their existing stamps (every pass and
oversight) match again; only the STRONG rewrites go through the passes.

Counts: STRONG 74, INHERENT 6, WEAK 5.

| id | verdict | reason | action |
|---|---|---|---|
| i1-3-18150c04.0 | STRONG | Only the key reads as a process ('set formal steps') to match 'business processes'; the decoys are technical tasks from other topics. | rewritten, passes |
| i1-3-18150c04.1 | STRONG | Every decoy is plain bad practice to anyone (skip review, try in production, implementer alone decides), leaving the key. | rewritten, passes |
| i1-3-18150c04.2 | STRONG | The stem lists review, record and undo gaps on server changes and only the key (a change management process) covers 'all three'; it alone shares 'change'. | rewritten, passes |
| i1-3-18150c04.4 | STRONG | The requirements govern every 'production change' and only the key shares the word 'change'. | rewritten, passes |
| i1-3-18150c04.5 | STRONG | The stem is about reviewing every proposed 'change' and only the key names a change board; the others are not about changes. | rewritten, passes |
| i1-3-18150c04.7 | STRONG | The key 'repeatable set of steps for every change' restates the stem's 'business process' for changes; decoys are unrelated tasks. | rewritten, passes |
| i1-3-18150c04.8 | STRONG | The record comes from 'the change system' with ID 'CHG-', and only the key names change management. | rewritten, passes |
| i1-3-33e7c006.1 | STRONG | Only the key is hedged ('sometimes afterward'); the decoys are absolutes, self-approval, or waiting, which 'emergency' rules out. | rewritten, passes |
| i1-3-33e7c006.3 | INHERENT | The board 'decides whether the upgrade may go ahead' is the plain meaning of approving; the owner is named separately. | reverted to shipped |
| i1-3-33e7c006.4 | STRONG | 'The board cannot meet until morning' points to after-the-fact approval; the decoys are exempt, self-approved or a rollback during an active attack. | rewritten, passes |
| i1-3-33e7c006.5 | INHERENT | 'Agrees ... provided' is the plain meaning of approval with conditions, the very term being tested. | reverted to shipped |
| i1-3-33e7c006.6 | INHERENT | A panel that decides whether the release may go live is the plain meaning of approval; 'Test results' remains a fair lure. | reverted to shipped |
| i1-3-33e7c006.7 | STRONG | The stem confirms the backout plan, test results and window and says nobody signed, excluding every option but approval. | rewritten, passes |
| i1-3-73536b57.1 | WEAK | The decoys lean absolute ('always', 'whoever', 'passes to IT') and the key is mild, but a non-knower could still find 'passes to IT' plausible. | reverted to shipped |
| i1-3-73536b57.2 | STRONG | 'IT will install it, but the head alone answers for the result' paraphrases the key and rules out each decoy. | rewritten, passes |
| i1-3-73536b57.6 | STRONG | The decoys are silly (no notice at all, IT decides alone, ownership moves) beside the common-sense 'tell the accountable person'. | rewritten, passes |
| i1-3-d1b328e1.1 | STRONG | Only the key is hedged ('can affect'); the decoys are absolutes ('only', 'only after', 'must all'). | rewritten, passes |
| i1-3-d1b328e1.3 | STRONG | The stem confirms impact analysis, tests and approval and says nobody asked the affected team, excluding every option but stakeholders. | rewritten, passes |
| i1-3-d1b328e1.7 | STRONG | The stem lists the groups that rely on the address and the key restates it; the decoys are careless absurdities. | rewritten, passes |
| i1-3-d1b328e1.9 | STRONG | The decoys are absurd or contradict the stem (tell only if it fails, limit to IT when store staff and customers are affected). | rewritten, passes |
| i1-3-abc0c1a4.6 | STRONG | 'Attackers are already using the flaw in the current version' restates the key, the risk of not changing. | rewritten, passes |
| i1-3-abc0c1a4.7 | STRONG | The stem confirms tests, approval and window, and 'nobody had asked what it might affect' names impact analysis. | rewritten, passes |
| i1-3-d3624c41.3 | STRONG | The stem confirms approval, owner and staff notice and says 'try it first on the live store', naming the key. | rewritten, passes |
| i1-3-d3624c41.5 | STRONG | 'Older database version than production' restates the key, and each decoy contradicts the stem. | rewritten, passes |
| i1-3-d3624c41.6 | STRONG | 'Reverts to the old firmware and confirms it works' is a plain paraphrase of checking a rollback. | rewritten, passes |
| i1-3-d3624c41.7 | STRONG | An admin page that opens with no password plainly weakens security; the other options are unsupported by the stem. | rewritten, passes |
| i1-3-d3624c41.8 | STRONG | The log marks the print FAIL and the decoys are approve anyway, skip backout or try live, so the artifact prints the verdict. | rewritten, passes |
| i1-3-f9c862ac.1 | WEAK | The key alone is hedged ('usually'), but the decoy 'Backups make it unnecessary' stays tempting, so it narrows to two. | reverted to shipped |
| i1-3-f9c862ac.5 | STRONG | The decoys are absolutes or absurd ('never', 'replaces all backups', 'only'), and the key alone is a reasonable claim. | rewritten, passes |
| i1-3-f9c862ac.6 | WEAK | The 'rules still apply' key is a test-wise pick, but 'skip it since undo is impossible' is a real lure to a non-knower. | reverted to shipped |
| i1-3-8e31ede5.6 | STRONG | Only the key is hedged ('may ... if recorded'); waiting five days on a failing disk, 'no record' and 'cancels all windows' are absurd. | rewritten, passes |
| i1-3-8e31ede5.9 | STRONG | The decoys are absurd (each technician picks on the day, the busiest sales weeks, only after a failure). | rewritten, passes |
| i1-3-388470f9.1 | STRONG | The decoys are absolutes or absurd (never revised, only emergencies, replaces approval). | rewritten, passes |
| i1-3-388470f9.6 | STRONG | 'Three different methods' points to 'a documented way', and the decoys are change-scheduling terms that do not fit a restore. | rewritten, passes |
| i1-3-ba3703a5.1 | STRONG | Only the key is hedged ('can hide'); the decoys are absolutes ('only', 'only after', 'never'). | rewritten, passes |
| i1-3-ba3703a5.4 | STRONG | The stem confirms approval, owner and window and says nobody looked beyond the server, leaving technical implications. | rewritten, passes |
| i1-3-ba3703a5.6 | STRONG | The stem confirms owner, tests and window and lists restarts, firewall and connections, naming technical side effects. | rewritten, passes |
| i1-3-e75812c9.2 | STRONG | 'Permits only addresses on its list and nobody added the new one' restates the key. | rewritten, passes |
| i1-3-e75812c9.5 | STRONG | Every decoy contradicts the setup the stem describes, so the key follows from reading the stem alone. | rewritten, passes |
| i1-3-e75812c9.9 | INHERENT | The wrong list statements are reversed by the plain meaning of 'allow' and 'deny', and 'needs no review' is the only other decoy. | reverted to shipped |
| i1-3-32194154.4 | STRONG | The stem's policy (a small extra step, recorded in the change) names the key exactly. | rewritten, passes |
| i1-3-32194154.9 | STRONG | 'Spends hours testing that setting' before learning the real edit restates the key. | rewritten, passes |
| i1-3-14ab29d1.2 | STRONG | An unannounced planned outage mistaken for an attack points straight to announcing it; the decoys are unrelated. | rewritten, passes |
| i1-3-14ab29d1.3 | INHERENT | A page saying sales return at 10:30 is plainly an outage notice; the purpose is its everyday meaning. | reverted to shipped |
| i1-3-14ab29d1.5 | STRONG | 'Never carried live traffic' points to testing it, and the decoys are absurd (the busiest hour, drop the backout, tell only on failure). | rewritten, passes |
| i1-3-14ab29d1.6 | STRONG | The decoys are absurd against 'keep the outage short' (restart all at once, bundle unrelated fixes, tell after). | rewritten, passes |
| i1-3-c5ebe818.2 | STRONG | 'Reads that file only when it starts' names the restart. | rewritten, passes |
| i1-3-c5ebe818.3 | STRONG | 'Checks every login' plus 'only one server' gives a sign-in break by logic; the decoys do not follow. | rewritten, passes |
| i1-3-c5ebe818.5 | STRONG | 'Restarted ... has sent no security events' restates the key. | rewritten, passes |
| i1-3-c5ebe818.8 | STRONG | The decoys are absurd (the busiest hour, skip planning, ask hotel guests to save their work). | rewritten, passes |
| i1-3-c5ebe818.9 | STRONG | The stem lists the other services on the server, so 'every other service stops too' restates it. | rewritten, passes |
| i1-3-b51cf78e.2 | STRONG | Closing the program on designers' machines points to saving drawings; the decoys are unrelated terms. | rewritten, passes |
| i1-3-b51cf78e.4 | STRONG | 'Agents type notes into it during every call' restates loss of unsaved work. | rewritten, passes |
| i1-3-b51cf78e.5 | STRONG | The stem's two requirements (this week, no lecture interruptions) exclude each decoy, leaving the key. | rewritten, passes |
| i1-3-b51cf78e.6 | STRONG | 'The setting had reverted to its default' restates the key. | rewritten, passes |
| i1-3-b51cf78e.9 | STRONG | 'Only needs the program closed and reopened' restates 'disrupts users more than needed'. | rewritten, passes |
| i1-3-734d6e30.1 | STRONG | The decoys are absurd ('always a daemon', 'must stay on the deny list', 'no users'), and the key is the plain meaning of legacy. | rewritten, passes |
| i1-3-734d6e30.3 | STRONG | 'No manual' points to recording how it works; the decoys are reckless or unrelated. | rewritten, passes |
| i1-3-734d6e30.4 | STRONG | With 'unsupported' and a freeze forever, only the key is about security; the decoys are unrelated terms. | rewritten, passes |
| i1-3-734d6e30.6 | STRONG | The decoys are absurd (skip testing, leave it out of the impact analysis, add unrelated fixes). | rewritten, passes |
| i1-3-734d6e30.7 | STRONG | The artifact marks 'Replacement: none planned' and excludes the other options (maker out of business, no further updates). | rewritten, passes |
| i1-3-734d6e30.8 | WEAK | 'Not rated' and 'No risk' are silly, but 'does not touch it directly' keeps 'lower risk' a fair lure, narrowing to two. | reverted to shipped |
| i1-3-734d6e30.9 | STRONG | The decoys are absurd ('cannot affect it', 'removed without notice', 'users never notice'), and the stem names a critical process. | rewritten, passes |
| i1-3-ad3cfe62.1 | STRONG | Only the key times the work before the decision; the decoys are after, only on failure, or mid-window. | rewritten, passes |
| i1-3-ad3cfe62.4 | STRONG | The board learns the feed passes through the firewall and only the key tests the feed with the rule; the others are weaker or silly. | rewritten, passes |
| i1-3-ad3cfe62.7 | STRONG | The keys echo 'systems that read from it' and 'affected'; the decoys are skip testing or unrelated fixes, with only 'standard change' fair. | rewritten, passes |
| i1-3-ad3cfe62.8 | STRONG | The stem says a partner pulls the file; the decoys contradict it ('only internal staff') or are silly. | rewritten, passes |
| i1-3-ad3cfe62.9 | STRONG | 'Used that account to reach the pass database' restates mapping which systems used it. | rewritten, passes |
| i1-3-49f9d06c.1 | STRONG | The decoys are plainly bad practice (once a year, only after an incident, in spare time). | rewritten, passes |
| i1-3-49f9d06c.6 | INHERENT | Outdated records giving a wrong picture is the plain meaning of 'outdated'; the decoys are unrelated. | reverted to shipped |
| i1-3-49f9d06c.8 | STRONG | 'The network map can be left as it is' restates 'would no longer match', and the decoys are absurd. | rewritten, passes |
| i1-3-49f9d06c.9 | STRONG | 'Find which records no longer match what is running' restates comparing the records with live systems. | rewritten, passes |
| i1-3-a44608df.5 | STRONG | Only the key speaks of data leaving, matching the stem's export to a partner with the data-flow drawings left stale. | rewritten, passes |
| i1-3-a44608df.8 | STRONG | Choosing a link to cut needs a current drawing; the decoys are silly (stored with backups, only internet links). | rewritten, passes |
| i1-3-a44608df.9 | STRONG | 'How the systems connect and where data flows' restates 'network and data flow drawings'. | rewritten, passes |
| i1-3-827980ed.3 | STRONG | 'The new way to call a technician' restates 'revised call-out procedure'; the decoys are about the old system. | rewritten, passes |
| i1-3-827980ed.4 | STRONG | 'They differ' restates 'practice and documents do not match'. | rewritten, passes |
| i1-3-827980ed.5 | STRONG | The decoys are absurd (skip review because he wrote them, tell staff nothing, delete history), leaving the process answer. | rewritten, passes |
| i1-3-827980ed.6 | STRONG | The stem's criterion 'changed how staff do their work' plainly sorts the options; the decoys are like-for-like hardware edits. | rewritten, passes |
| i1-3-827980ed.7 | STRONG | 'The log server it names was retired' restates steps that fail. | rewritten, passes |
| i1-3-827980ed.8 | STRONG | The stem says the photo rule stays the same and the decoys are unrelated, leaving the guide. | rewritten, passes |
| i1-3-827980ed.9 | STRONG | The decoys are absurd (wait for errors, keep both versions posted, revise only the map). | rewritten, passes |
| i1-3-1ff9c96c.5 | WEAK | The plain meaning of 'version control' rules out 'one earlier copy' and 'cannot restore', but 'without author or time' needs knowledge, so it narrows to two. | reverted to shipped |
| i1-3-1ff9c96c.8 | STRONG | 'Each laptop holds a full copy' restates restoring from any copy. | rewritten, passes |
| i1-3-1ff9c96c.9 | STRONG | The stem says the repository saves edits with their author, so the key restates it and 'cannot record who' contradicts it. | rewritten, passes |
