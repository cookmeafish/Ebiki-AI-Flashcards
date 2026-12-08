# Security+ practice exam: what shipping would change (draft, nothing shipped)

Written 2026-12-08 for the owner's decision. Every number below was counted from the files today.

## The decision

Shipping means three things together:
1. The **corrected course text** replaces what learners see today.
2. **Sections 2.3 and 2.4** of the practice exam appear for the first time.
3. **Every section already shipped** (1.1 to 2.2) is replaced by its reviewed version.

The new 2.3 and 2.4 questions were written against the corrected course text. Without step 1, they can't ship.

## 1. The corrected course text (what learners read in Legends)

- **26 cards change, none added or removed:** 1 in 2.2, 10 in 2.3, 15 in 2.4. The other 829 of the 855 cards are unchanged.
- **Two study guide chapters change:** d2a (38 lines) and d2b (46 lines). The other six chapters are unchanged.
- **The changes are corrections, mostly softening claims that were too absolute.** Examples:
  - "the sender name on a text is not proven" becomes "in most places, the sender name ... is not proven".
  - "Only the manufacturer can fix firmware" becomes "Fixes normally come from the device or component manufacturer".
  - "detected by EDR behavior monitoring" becomes "EDR behavior monitoring can detect it".
- **Learner progress is safe.** A card a learner already added to their Anki deck keeps the text it was added with. Only the Legends lesson shows the new wording.
- **Where the corrected text lives:** the built copy is in `dev/careers/out/next/`. Git ignores that folder on purpose: since career mode began (commit 3f7936f), `dev/careers/out/` has held build outputs that stay local, and only the finished course ships.
- **It can be rebuilt.** Its sources are all tracked and committed: `cards/d2-cards.r18.json`, `cards/d2-extras.r7.json`, `knowledge/d2a-knowledge.r21.md` and `knowledge/d2b-knowledge.r11.md` under `dev/careers/sources/security-plus-sy0-701/`.
- **A dated copy of the build is kept too**, in `dev/careers/private/backups/out-next-2026-12-08/` (also ignored, local to this machine), checked identical to the original. Shipping copies the text into the tracked course file.

## 2. The practice exam, section by section

| Section | Questions now | Shipped today | What shipping does |
|---|---|---|---|
| 1.1 | 116 | 120 | 4 retired questions leave; edited ones update |
| 1.2 | 350 | 360 | 10 retired questions leave; edited ones update |
| 1.3 | 206 | 210 | 4 retired questions leave; edited ones update |
| 1.4 | 460 | 464 | 4 retired questions leave; edited ones update |
| 2.1 | 187 | 187 | edited ones update |
| 2.2 | 321 | 330 | 9 retired questions leave; edited ones update |
| 2.3 | 233 | not shipped | new section |
| 2.4 | 465 | not shipped | new section |

- **Every question passed four checks:**
  - a fact check
  - a blind solve, where a solver who never saw the answers picks the right one
  - a clarity review
  - a final review by a second, independent Claude session ("oversight")

  None is waiting.
- **Retired** means a question failed its last allowed round of review and was removed rather than shipped. 31 shipped questions leave this way. Each card still has its required mix of question types.
- **Short cards:** a card normally has 10 questions. Some have 6 to 9 because questions were retired or never written. Each short card has a written reason on file, and the build allows it only with that reason.
- **Edited questions** carry a raised version number so the app knows they changed. All 165 the build asked for are raised.
- **Ready to ship:** a trial build of all eight sections with the corrected course text passes every check (no failures, no warnings), and oversight has stamped all 2,338 questions.

## 3. The known test failure

- One automated check fails today: questions must not say "marked" or "highlighted" when the highlight only shows after answering.
- It fails on the **copies of 1.4 and 2.1 the app ships right now**. The reviewed source of both is already fixed.
- Shipping replaces those copies, and the check then passes.
- Until shipping, learners see a handful of 1.4 and 2.1 questions that mention a "marked" line before the line is shown.

## What shipping takes (once you say yes)

1. Copy the corrected course text and the two chapters into the shipped course.
2. Build the practice exam for all eight sections, then run the full test suite and the app build.
3. Look at a practice exam in the running app (desktop and phone, both themes).
4. Bump the app version and commit locally. Nothing is pushed.

## Not covered here

- A background screen by the local AI over 2.4 is still running. Anything it finds goes through the same two readers and checks before it changes a question.
