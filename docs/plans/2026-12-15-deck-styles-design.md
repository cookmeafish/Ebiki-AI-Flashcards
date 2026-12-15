# Deck teaching styles: the judged design (2026-12-15)

Follows [question delivery](2026-12-15-question-delivery-design.md) section 9. Judged from the raw list and two
critiques against `utils/questionGoal.js`, `deckRecords.js` and the question reuse signature. Nothing built.

**Style vs goal.** The card's GOAL (built) says WHAT to reach: `word`, `phrase`, `rule`, `concept`, `fact`,
`procedure`, `formula`. The deck's STYLE says HOW it is framed: situation, hint, option source, grading, choice-only
form. A style never chooses what is asked. Critic A's Word, Rule and Procedure styles are dropped (they repeat goals
and clash with goal ids); its Case and Locate thinking is kept. No style name equals a goal id. The field is
`teachStyle`, never `style` (taken by the reuse signature's `questionStyleKey` and every JSX `style` prop, which would
break the scan test below).

## 1. The styles
Typed first, one fresh question per review, no letter counts, choices at most Good. "Choice only" is the
token-saving mode: no typing, no AI grading, a plain comparison over the 2 pre-made variants per stage; the option
check runs once when a variant is written, never per review; small-deck and hint rules still apply.

**`language`** (every language mode; the goal picks word, phrase or rule)
- Early / middle / mature: meaning plus example, type it / fresh context gap forcing it / collocation, register or the other direction.
- Hint: the prefix hint (built). Options: past errors, studied same-kind cards sharing the prefix, forms only in a forcing sentence.
- Grading: an equally correct word counts. Trap: a synonym fits the cue; reciting a rule.
- Choice only: pick the word for the gap; with too few fair options, the meaning form.

**`scenario`** (certifications, medicine, law, soft skills, driving and pilot theory)
- Early / middle / mature: what it does, or identify from features / which applies to this two-line case / decide or prioritise when one detail changes, or troubleshoot.
- Hint: a class cue (layer, body system, area of law). Options: deck siblings and differentials (`sameFamily`, `numbersDiffer`), plausible but worse actions; never "other jurisdictions".
- Grading: meaning; soft skills on the principle. Trap: two defensible answers (pin to the deck's stated standard); parroting the definition past tier 1.
- Choice only: pick the best action or the item that applies.

**`worked`** (maths, physics, chemistry, programming, accounting, music spelling)
- Early / middle / mature: which formula or next step / compute with easy numbers, predict the output / word problem or find the bug.
- Hint: the quantity asked for, or the first step. Options: classic slips (swapped variable, off by one, sign), past errors.
- Grading: on the result, numbers checked in code. Trap: arithmetic becomes the test.
- Choice only: pick the result; every wrong option is a named slip's result.

**`identify`** (history, geography, biology, birds, art, wine, signs)
- Early / middle / mature: name it from a description or the card's image or audio / the reverse (feature to name, event to era) / cause, effect, order or contrast.
- Hint: region or era. Options: neighbours in space or time, far enough apart to tell.
- Grading: meaning; an exact year only when the card IS a date. Trap: isolated trivia; options too close.
- Choice only: pick among neighbours.

**`exact`** (scripture, poems, quotes, play lines, fixed definitions)
- Early / middle / mature: next phrase with its opening words shown / cue line, type the next line / the whole chunk from its reference. Built from fields, no AI call.
- Hint: preceding WHOLE words (context, not letters). Options: neighbouring lines of the same text.
- Grading, the conflict decided: on passage questions wording is the point, so a different word is a miss (Again) with a word diff; a spelling slip making no other word is Hard; case and punctuation free; the appeal judges wording. Other questions in the deck (who wrote it, meaning) keep the equal-word rule. Trap: accepting a paraphrase; opening on "who said it".
- Choice only: pick the true next line among neighbouring lines.

**`general`** (fallback, today's ladder unchanged): what it is / which fits this need / tell siblings apart or apply it; sense cue only; existing pool; meaning grading. Choice only: today's pool.

**`custom`**: designed by the AI for a topic none of the above fits (section 4).

## 2. Subject to style
| Subject | Style |
|---|---|
| Foreign vocabulary, grammar, kanji | language |
| Test-prep vocab | language if "teaches a language" is ticked, else general |
| IT certifications; medicine, nursing, pharmacology; law; first aid | scenario |
| Soft skills, management, sales; driving, pilot, sailing theory; chess | scenario |
| Maths, statistics; physics; chemistry; programming; accounting | worked |
| Music theory (spelling, intervals) | worked |
| History; geography, flags; biology; anatomy; art history | identify |
| Birds, plants, wine; music by ear and sign language (with media) | identify |
| Scripture, poems, quotes, play lines | exact |
| Cooking; philosophy, economics, psychology; vague text | general |
| A niche the AI finds no fit for (an invented craft, a game's rules) | custom |

That is 30 kinds of study.

## 3. Fallback
`general`: exactly today's behaviour, never worse than now.

## 4. Picking, custom styles, changing, older decks
One pure resolver, `deckTeachStyle(record)`: a language record is `language` (never stored); a valid stored pick wins;
else `guessTeachStyle({ description, name, deck })` (keyword table, four locales); nothing found is `general`. Stored
picks carry `teachStyleSource`: `ai` or `user`. Guesses are never written.

Creation paths:
- **`createMode`, Studio (`buildModeFromSpec`)**: `"teachStyle"` joins the JSON they already request (no extra call). The prompt carries the style catalogue as examples. EDIT keeps the pick unless the spec names another.
- **`createCourseMode`**: `course.json` declares it (the security course: `scenario`).
- **`selectDeck` / `newDeckRecord` / `seedRecord`** (no AI): a child copies its parent's stored pick. Else, with a key and a 4+ word description, one cheap fail-soft background call (job `deck.style`, same catalogue) stores an `ai` pick; without a key the guess applies.
- **The description box ("Tell Ebi what this deck is about")**: a changed description drops an `ai` pick and re-picks once; a `user` pick is never touched.
- **`deckTypePatch`**: language reads as `language`; the stored pick returns if switched back.

`exact` comes only from the AI, a strong keyword (verbatim, recite, poem, scripture) or the user.

**Custom style.** When no built-in fits, the same creation call returns `teachStyle: "custom"` and `customStyle`:
`{ name, early, middle, mature, hint, options, grading, trap, choiceOnly }`. Made ONCE, stored on the record, never per
review. `shapeCustomStyle` (pure): each text capped at 200 characters, dashes stripped; `grading` from a closed list
(`meaning`, `result`, `wording`); a hint naming letters or a length is dropped; any missing or bad part is filled
from `general`; nothing usable means `general`. Its text sits in the style slot as deck notes, after which the fixed
rules (goal, leak, hint, teaching style) still apply and win. Editing its fields in the picker makes it `user`.
Fallback: a failed call or no key gives the guess, else `general`; "Let Ebi design one" retries by hand.

**User change:** tiles for the six styles, the custom one if any, and "Let Ebi choose", each with one example
question and a line saying who picked it. Help action `set_deck_style` with a receipt.

**Older decks:** read through the resolver, nothing written, so no storage conversion. A whole-list save from an
older build may drop the field; the guess returns, limited harm.

## 5. Prompts and review, without duplicating goals
`utils/teachStyle.js` (pure): `styleLine(style, goal, tier, custom)` follows `goalLine` in Study, raid and Legends
prompts with framing, hint and option rules only; '' for `general` and wherever the goal line says enough.
`buildQuestionReviewPrompt({ goal, style })` judges the goal first, then the style's trap. `styleGrading(style)`
changes the grader only for `exact` or a custom `wording`. `styleChoiceForm(style)` feeds choice-only generation.
The reuse signature adds `|ts:<style>` (custom: plus a hash of its fields) only when not `general`.

## 6. Checks and tests
- `teachStyle.test.js`: every style x goal x tier line dash-free; `general` '' everywhere; every style has a choice-only form; unknown or newer values read as `general`, never written back; resolver fuzz always returns a known style.
- Guess table: 25+ invented descriptions, four locales; vague is `general`; `exact` never from a weak word.
- Custom: an invented unknown topic with a stubbed reply stores a shaped custom style; a junk reply, a failed call and no key give `general`; a letter-count hint is dropped; a second read makes no call.
- Scans: `.teachStyle` read only in `teachStyle.js`; every file calling `goalLine(` calls `styleLine(`; every `buildQuestionReviewPrompt` call passes `style`; every `mintModeId(` call site is in `DECK_CREATION_PATHS`, whose test proves each output resolves to a valid style. A new path fails until listed.
- Paths: child inherits; description change re-picks only non-user picks; createMode and Studio prompts name `teachStyle` and carry the catalogue; every `course.json` is valid.
- Grading: `exact` rejects a synonym on passage questions; others keep the equal-word rule; choice-only makes no grader call.
- Real app: create a deck by each path (stubbed AI), read the record and first prompt; an independent judge reads real questions per style in the owner's setup.

Runbook `new-deck-style`, "Done when":
- The path resolves through `deckTeachStyle` and is in `DECK_CREATION_PATHS`.
- Scan, path and custom tests green; `npx vitest run` and `npx vite build` pass.
- The picker shows the style, its choice-only form and who picked it.
- A judge passed real questions of each touched style, typed and choice only.

## 7. Build list
1. `teachStyle.js`: constants, shaper, resolver, guess table, tests.
2. `styleLine`, `styleGrading`, `styleChoiceForm`, tests.
3. `shapeCustomStyle` and the unknown-topic test.
4. Wire Study, raid, Legends prompts and the review pass; scans.
5. `exact` grader branch and appeal wording.
6. `createMode` and Studio fields with the catalogue.
7. Inheritance, `deck.style` job, description re-pick, `DECK_CREATION_PATHS`.
8. `course.json` field.
9. Picker and Help action, four locales, desktop and phone screenshots.
10. Reuse signature suffix; runbook, real-app check, judge.

## 8. Rejected
- **A's seven styles**: Word, Rule, Procedure repeat goals; Function's climb is `general`; Case and Locate kept as `scenario`, `identify`.
- **The planned `certification`, `fact`, `concept`**: one names a learner, two clash with goals.
- **B's derive-only pick**: the owner wants the pick at creation; a keyword guess is too weak alone. Kept for no key and older decks.
- **Per-card styles**: the goal varies per card. **Per-review custom design**: costly, unstable.
- **From the raw list**: letter counts; an acronym's first letter; options from other jurisdictions; invented error sentences; "spot the anachronism"; code golf; "who said it" first; "why it matters".
