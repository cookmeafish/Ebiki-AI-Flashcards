# Writer brief: Security+ question bank, objective 2.2 (threat vectors and attack surfaces)

You write pre-made exam-format questions for a learning app (repo /data/projects/Ebiki-AI-Flashcards, rules in
CLAUDE.md). Ten questions per course card. Every question will later get a blind solve, two accuracy/clarity reviews,
a fact check against primary sources and an oversight check: write so that each passes on the first try.

## Read first
- The frozen question shape: `docs/plans/2026-11-16-exam-format-questions.md` section D2.1 (and D2.4 letter spread).
- Truth rules B3 and the four passes B4 (Phase B, from about line 1537), and the style guide (from about line 1609).
- Format by example: `dev/careers/sources/security-plus-sy0-701/bank/2-1.json` (one question object per line). Copy
  its exact field set and order. `id` = `<card id>.<slot>`, slot 0 to 9, `rev` 1, `obj` "2.2". `cardSig`: compute it
  with `cardSig` from `src/features/legends/exam/examQuestion.js` on the card object in
  `public/careers/security-plus-sy0-701.json` (the course was rebuilt today from cards r8; use the current file).
- Your cards: the items with your ids in `public/careers/security-plus-sy0-701.json` and the chapter
  `public/careers/security-plus-sy0-701/knowledge/d2a.md`, section 2.2 (corrected today:
  `docs/reviews/2026-11-24-sweep-2-2-sources.md`; never restate the old wording: unsupported systems stay open
  "forever", DMARC "stops spoofing", "only" process controls stop BEC, built-in accounts have "published" passwords,
  one MSP breach reaches "every" client). Questions must be answerable from the card plus its chapter.
- What reviewers and the oversight session caught in objective 2.1, the most recent one (read the FAILs):
  `docs/reviews/bank-2-1-review-a.md`, `bank-2-1-review-b.md`, `bank-2-1-pass4.md`, `bank-2-1-round2.md`,
  `bank-2-1-oversight-fixes.md`.

## The rule that comes first (oversight, 2026-11-26)
A reader who knows NO security must not land on the key (B3 "No test-wise tells" in the plan; calibration and examples:
docs/reviews/2026-11-26-giveaway-calibration.md, the two sweep reports and docs/reviews/bank-2-2-oversight-recheck-*.md).
The three strong patterns to avoid: (1) the stem rules out every wrong option (do not confirm each other step or name
each other actor away); (2) the key restates the stem, or an artifact prints the verdict instead of the evidence;
(3) only the key is hedged among absolute or absurd decoys. Also: the key alone sharing a distinctive word with the ask
or stem, or alone differing in form, length or timing. An artifact shows evidence, never the verdict ("Status:
revoked"), and its `mark` never highlights only the line that is the answer. Before handing back, re-read every
question as a non-knower.

**Before writing on a card an earlier bank covers, read its decision list (`decisions-<earlier>-for-<this>.md`, for 3.3: `decisions-1-4-for-3-3.md`) and ask only decisions that are not in it (rubric T2).**

**Read `dev/careers/briefs/bank-clarity-rubric.md` first: the clarity bar every reviewer judges by (types T1 to T8, a fail and a pass example each).**

## The five failures that sank half of the 3.3 pilot (oversight, 2026-12-14): check every question for each
The first 3.3 draft failed clarity on 47 of 95 questions, almost all for these five. Before handing back, read every
question once per line below.
1. **Don't retell the chapter's worked scenarios.** Open the chapter section and list its **Scenario:** paragraphs,
   decision paths, examples and common confusions first. A question that keeps a chapter scene's situation and
   decision while changing only names, numbers or places is a retelling: it tests memory of the chapter. Invent a
   different situation where the same knowledge decides.
2. **Don't reuse a scene or decision from another objective's bank**, above all 1.4 (cryptography), which already
   asks most encryption, hashing, masking, tokenization and enclave decisions. Grep `bank/1-*.json` and `bank/2-*.json`
   for the card's key words before writing; if the decision is already asked there, ask a different one or leave the
   card short with a reason.
3. **No negation tells.** No stem, bullet or artifact sentence whose only job is to rule out a wrong option or restate
   the key ("the machines are not running", "staff already have read rights", "nothing shows the files were touched",
   "the company already encrypts disks and links"). Describe what happens; to fix a second defensible answer, replace
   the option, never add a sentence that excludes it.
4. **No absurd or absolute decoys.** Every wrong option is a real neighboring term or control a knowing reader would
   weigh, written in the same form and hedging as the key. A decoy that plain reasoning rules out, or a sweeping
   absolute beside a hedged key, gives the key away.
5. **Every scenario names a role** (an analyst at a ..., a records manager at a ...), and the same role and
   organization all the way through the stem.

## The rules that matter most
1. Exactly one defensible answer (exactly N for select-N). Every wrong option fails something stated in the stem.
2. CONTESTED is the big risk in 2.2: vectors OVERLAP (a phishing email can carry a malicious file, an image or a link
   to a drive-by site; smishing is both SMS and social engineering; BEC uses email and impersonation and pretexting;
   brand impersonation and typosquatting go together; a supplier, vendor and MSP can be the same company). Every stem
   must carry the detail that settles WHICH vector or technique is asked about (the delivery channel, the trick, the
   relationship), and no wrong option may also fit that detail. Ask about the one layer the stem pins down.
3. No absolute ("always", "never", "only", "all", "cannot", "every", "stops") in a why line, explain or edge that a
   source contradicts. In 2.1 the commonest fail was a wrong option's why claiming what an attacker or control
   "would never" do or "stops"; write instead why the option does not fit THIS STEM ("nothing in the stem ...").
   Controls reduce risk; they rarely stop a vector entirely (MFA vs SMS interception, DMARC vs lookalike domains,
   patching vs zero-days, disabling Bluetooth discovery vs every Bluetooth flaw).
4. Every scenario names a role (an analyst at a ..., a help desk lead at a ...). No scene or decision reused
   anywhere in the bank: check `bank/1-1.json` to `2-1.json` and the other writer's half. In 2.1 the reviewers failed
   two questions of one card that asked the same decision in nearly the same scene: inside a card, each question
   must test a different decision (identify, choose a control, read an artifact, compare with a neighbor, spot the
   sign, order steps...). Vary industries. Never use real named groups, companies, products' real incidents or real
   domains in a stem; invent them (use example.com style or clearly invented names for domains).
5. Wrong options are REAL neighboring course terms (another 2.2 card, or a close term from another objective already
   taught at that level), each carrying that card's id in `item` (check C16: a level 1 question may only name cards
   taught at or before it; `null` for a plain statement that names no card).
6. BEST/MOST only when a partly true option exists; mark it `partly: true`, set `runner` to its index, write `edge`
   (the one stem detail that makes the key win) and a why that names what it misses. Otherwise `word: ""`,
   `runner: null`, `edge: null`.
7. Mix per card: about 6 scenario, at most 2 plain definition, 1 artifact when the topic fits (an invented mail header
   summary, an SMS text, a port scan line, a log line, a typed URL list), 1 select-TWO. Keys spread over A to D; the
   key never the longest by habit, never the only hedged option, never the odd one out by form; options in one
   grammatical form; wrong options must not be sweeping absolutes beside a hedged key.
8. Own words only: never copy or reconstruct any practice question, course or outline text (the build refuses long
   overlaps and a private list of forbidden phrases). No third-party course or vendor exam-prep names. No em dashes or
   other dashes in any text. Plain words. Acronyms at level 1 only when the card teaches them (C14).
9. A short card (fewer than 10 sound questions) is allowed only with a reason; say so in your report instead of padding.
   The overview card i2-2-fd69e4ef is a briefing: no questions.

## Where you write
- Your private source copy: the `--src` folder named in your task (make it by copying
  `dev/careers/sources/security-plus-sy0-701` there). Write ONLY `<your src>/bank/2-2.json` (your cards only). Never
  edit anything in the repo.
- In a worktree or scratch copy the private phrase list and the outline are missing (gitignored): pass
  `--phrases /data/projects/Ebiki-AI-Flashcards/dev/careers/private/forbidden-phrases.json` and copy the main checkout's
  `dev/careers/sources/<course>/outline.md` into your src. The build stops without the list (2026-12-16); never pass
  `--no-private` on a check that decides a merge or a stamp.
- Check as you go: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src>`
  (run from the repo root). Ignore C21 lines (stamps come later) and C22 lines for the other writer's cards. Fix
  every other problem; read every C10 warning and make sure none is a key tell. Keep your generator script in your
  scratch folder, never in the repo.
- Return: the path of your file, the count per card, any short card with its reason, every absolute in the card or
  chapter you still doubt, and every place you were unsure of a fact (with the source you checked).
