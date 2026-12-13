# Owner fixes, 2026-11-15

The owner tested the new features on their own setup, and much of it did not work or was hard to use. QA failed: these paths were never driven as the owner uses them. Each item below closes only with its proof: a test, an end-to-end run on a fake device or fake CLI, or screenshots from a FRESH profile played as a new user (desktop and phone, looked at).

## 1. Broken things
1. [ ] (2026-12-09: the code exists, `src/speech/local/`, `dev/voice/check-voice.mjs`; no record of the check run was found. Next: run the voice check on 3001 and keep its output in docs/reviews/) **Voice mode works.**
   - Root cause: the free browser recognizer returns nothing in most Chromium browsers.
   - Fix: free on-device Whisper, ranked before the browser recognizer.
   - A live mic-level bar.
   - "I can't hear you" when no sound arrives within 4 s.
   - Proof: real spoken audio through a fake mic, then transcript, reply and voice (`dev/voice/check-voice.mjs`).
2. [x] (2026-12-09: SUPERSEDED for the deck part by the owner's later decision "the course is a library, the deck is yours", 2026-11-15, CLAUDE.md:2027-2033, commit 34bcf3c: starting a course keeps the mode's deck or gives an empty deck named after the course; the mode part is `createCourseMode` in App.jsx) **Course mode and deck.** The Security+ course runs on the Security+ mode and its default "Security+" deck: starting the course sets the mode's deck. Proof: a run on a fresh profile.
3. [x] (2026-12-09: SUPERSEDED by the same owner decision, CLAUDE.md:2033, commit 34bcf3c: the course delete lock was removed, the learner owns the deck) **Course cards can't be deleted.** Cards that belong to a course are refused in the deck browser, so a course can't break. Proof: a test plus a screenshot.

## 2. First run as a new user
4. [x] (2026-11-24: seen in the first-time walk, `docs/reviews/2026-11-23-legends-walk/first-time/01-first-screen-desktop.png`) **Start choice.** The first Legends screen chooses between "Career mode" and "Choose your own adventure"; it no longer defaults to the intro.
5. [x] (2026-12-09: `careerMatches` refuses every language mode, tested in `src/features/legends/career.test.js` lines 44 to 48) **No CompTIA in Spanish.** A course is offered only to a mode it fits; the questionnaire never offers one.
6. [ ] (2026-12-09: Continue card done, `nextCareerStep`; map shortened, `docs/reviews/2026-11-23-legends-walk/fix-2-shorter-course-map.md`. Open: the start-to-finish play on a fresh profile) **Calmer map.**
   - A big "Continue: next step" button.
   - The island page lighter.
   - Played start to finish on a fresh profile: start, island, lesson, checkpoint, boss.

## 3. Readability and learning
7. [x] (2026-12-09: the item sections module in the kit folder plus its 6 tests; seen in `docs/reviews/2026-11-23-legends-walk/lesson-phone-learnit-hook.png`) **Formatted lesson cards:** 📖 meaning, 💡 example box, ⭐ key points as bullets, category tag. Few emoji, only where they help.
8. [x] (2026-12-13: done. Qwen4 read all 855 examples (10 flags) and an independent Claude reader read all 855 blind (13 flags); Claude judged every flag and seven examples were rewritten and second-reviewed, see docs/reviews/2026-12-13-card-examples-local-read.md. The package rebuild ships with the next bank ship. 2026-12-09: the course build requires an example field, `dev/careers/build-career.mjs` line 96. Open: no record of the abstract-example rewrite. 2026-12-09 scan of all 855 cards (the newest revision of each of the 12 card files): every card has an example; a pattern scan for short or generic-actor examples flagged 52, and all 52, read one by one, are concrete scenarios (named systems, numbers, people doing something), so no rewrite was needed among them. Two are bare fragments rather than sentences ("Unlocking a phone with facial recognition."), concrete but not wrong. Still open: a full read of all 855 by a reader that did not write them; next step is a local-AI pass after the Qwen4 benchmark frees the GPU, its flags checked by Claude) **An example on every card:** fluff free, organized, accurate. Proof: the coverage test plus a rewrite of abstract examples (separate agent).
9. [x] **📖 Learn it and 🧠 Memory hook on every lesson card**, usable before the quiz. Proof: screenshot.
   (2026-11-24, 1.74.13: every card has both when opened; the first card opens by itself so they are in view.
   `docs/reviews/2026-11-23-legends-walk/lesson-phone-learnit-hook.png`.)
10. [ ] (2026-11-24: an independent judge did this, `docs/reviews/2026-11-23-legends-walk/judge-2026-11-24.md`: "better,
   not solved"; fixes 1 to 4 followed, a re-judge is next) **Easy to understand:** an independent reviewer reads the screens and answers that question.

## 4. Performance
11. [ ] (2026-12-09: the empty grid is hidden, `src/features/legends/Extras.jsx` lines 306 to 309. Open: no record of the map's load measurement) **The faint grid at the top of the map:** it is the empty practice calendar, not a slowdown. It is hidden while empty, and the map's load is measured.

## 5. Subscriptions
12. [x] (2026-12-09: ChatGPT plan sign-in exists, `src/components/ChatGptSignIn.jsx`; the other companies' rules were checked 2026-11-14, CLAUDE.md "ChatGPT plan". Screenshots taken and looked at: Settings > AI & cost and onboarding "Connect an AI", each of the 4 company tabs, desktop 1440x900 and phone 390x844, writes stubbed, no key. OpenAI shows "API key / ChatGPT plan (sign in)"; Anthropic, Google and xAI each show one line with a "Their rules" link. Found on the way: on a phone the onboarding step text showed through a strip below the pinned Back / Next footer; fixed, proof `node dev/onboarding/check-footer.mjs`, which fails before the fix (39px gap) and passes after at 4 sizes and zooms) **Sign-in per company:**
    - One tab per company, each with its own subscription option if that company allows one.
    - OpenAI: "API key / ChatGPT plan".
    - Claude, Gemini, Grok: re-checked, with the companies' own words quoted.
    - Proof: screenshots, Settings and onboarding.
13. [ ] (2026-12-09: no later owner decision found; still a question for the owner, yes or no) **"My Claude Code" (uses your own Claude subscription), opt-in.** Runs the user's installed, signed-in Claude Code with no tools.
    - Waits on the owner's yes: it is a gray area in Anthropic's terms, and it reverses an earlier CLAUDE.md rule.
    - Proof: a fake-CLI test (signed in, signed out, missing) plus a real run.

## Card-content fixes (separate agent, feeds 8)
- The outside fact-check's 5 issues.
- A review of the 4.2 cards.
- Every sub-item has a card.
