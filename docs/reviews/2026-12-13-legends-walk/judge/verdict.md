# Legends usability walk: the judge's verdict (2026-12-13)

How I checked: the fixed driver (testing mode OFF at start), desktop 1400 wide and phone 390 wide, light and dark. Testing mode was turned on only to reach a finished region and a beaten region boss (folders `returning-*`); its bolt buttons are ignored below. I did not read the app's code.

Important correction about the "no key" state: the walk page is NOT a no-key page. This computer has a key saved; the driver blocks the AI hosts, so every AI call fails as if offline. That is why every screen said "Could not reach the AI provider. Check your connection". I added a second run where the page sees no key at all (`desktop-truly-nokey/`, `own-truly-nokey/`). There the app says plainly "Legends needs an AI key. Add one in Settings > AI & cost.", shows a top banner "Add a key for Anthropic (Claude)", and disables Build my map. So the testers' "it never tells you to add a key" is not what a real fresh install sees. What a no-key user does see is below (A, no-key items).

Screenshot folders (all under this `judge/` folder): `desktop-light/`, `desktop-dark/`, `phone-light/` (fresh course), `desktop-light-b/`, `phone-light-b/` (lesson, Learn it, questions), `desktop-light-c/` (locked clicks), `desktop-light-d/` (passport, more, switch), `returning-desktop/`, `returning-phone/`, `returning-dark/` (after region 1), `own/`, `own-truly-nokey/`, `desktop-truly-nokey/`, `misc/` (briefing, acronyms, codex close).

## A) Every tester finding

### First-time tester

| # | Finding | Verdict | My screenshot |
|---|---|---|---|
| 1 | Choice screen: Career card packs islands, regions, bosses, raid bosses, final raid into one sentence before play | CONFIRMED | desktop-light/01-start.png |
| 2 | Phone: only the Career card shows; the other choice is below the fold, nothing says which to pick | CONFIRMED | phone-light/01-start.png |
| 3 | Map top: about 15 clickable things, including 3 lightning test buttons that look like features | Partly TESTING-MODE ARTIFACT. Without testing mode the top has UP NEXT, 3 buttons (My own adventure, Passport, More), 2 info cards, then islands. Still busy (the two library/deck cards are a hard idea on day one), but not 15 things | desktop-light/02-map-top.png |
| 4 | Course library vs Your deck is a hard idea on day one | CONFIRMED (the cards fold into one line after progress, which is good) | desktop-light/02-map-top.png, returning-desktop/09-course-after.png |
| 5 | 48 to 102 steps per domain, no time estimate | CONFIRMED | desktop-light/03-map-scroll1.png |
| 6 | Only "Start here" hints order; other islands do not say if they are open | CONFIRMED | desktop-light/03-map-scroll1.png |
| 7 | Island page is a long wall: story, codex, briefing, 4 regions, objective briefings, 11 to 14 lesson tiles each, region boss, acronyms, raid card | CONFIRMED (R2 to R4 start collapsed, which helps; R1 alone is two screens) | desktop-light/05 to 10 |
| 8 | "Up next here" sits under Story, Codex and Briefing, at the fold on a laptop | CONFIRMED (its top edge is at 835 of 900 px before "Got it" is pressed) | desktop-light/05-island-top.png |
| 9 | Lightning chips under every tile | TESTING-MODE ARTIFACT | desktop-light/06-island-s1.png (none) |
| 10 | A locked lesson opens when clicked | TESTING-MODE ARTIFACT. With testing mode off, clicking "Control types (2/2)" does nothing | desktop-light-c/01-locked-lesson-click.png |
| 11 | Locked region boss has a live FIGHT THE BOSS button that leads to the AI error | TESTING-MODE ARTIFACT for "live". The button is greyed and clicking it does nothing. Minor leftover: a greyed button beside "Finish this region's lessons" still invites a click | desktop-light/07-island-s2.png, desktop-light-c/02-locked-boss-click.png |
| 12 | "Briefing" label appears three times per island in two styles | CONFIRMED | desktop-light/06-island-s1.png |
| 13 | Lesson cards: Learn it + Memory hook on every card before it is opened; triangle vs buttons unclear | CONFIRMED | desktop-light-b/01-lesson.png, phone-light-b/01-lesson.png |
| 14 | Win now / Fail now at the top of a lesson | TESTING-MODE ARTIFACT | desktop-light-b/01-lesson.png (absent) |
| 15 | Learn it repeats the card's own content | CONFIRMED (the popup shows the same definition, example and key points as the opened card) | desktop-light-b/02-learn-it.png |
| 16 | Learn it: last key point fades out under the scroll edge | CONFIRMED (desktop and phone; on phone the example is cut too) | desktop-light-b/02-learn-it.png, phone-light-b/02-learn-it.png |
| 17 | Error toast sits over the Learn it dialog's bottom | NO-KEY ONLY (offline here). Still matters: on phone the toast covers GOT IT completely, and any real error will do the same | phone-light-b/02-learn-it.png |
| 18 | Memory hook: only a red toast, no hint a key is needed | NO-KEY ONLY. With a truly missing key the lesson cannot even be opened (see 20), and a banner points to Settings, so the hook case does not arise | desktop-truly-nokey/01-nokey-hook.png |
| 19 | Start questions: "Check your connection" with Try again, wrong advice for a no-key user | NOT REPRODUCED for no key: the real no-key page says "Legends needs an AI key. Add one in Settings > AI & cost." and shows an "Add a key" banner. The offline screen itself is accurate | desktop-light-b/04-questions-nokey.png, desktop-truly-nokey/01-nokey-hook.png |
| 20 | (new, found by the judge) Without a key, CONTINUE does not open even the lesson, although lessons are ready-made course text that needs no AI. The fix message is a line of small red text plus Try again, with no button that opens Settings | NEW, real no-key state | desktop-truly-nokey/01-nokey-hook.png |
| 21 | Acronym track: three buttons plus sub lists | CONFIRMED, mild; the tiers and "start with Core" read well | misc/02-acronyms.png |
| 22 | Passport: a list of can-do goals with no progress, pointless on day one | CONFIRMED | desktop-light-d/01-passport.png |
| 23 | More holds only Start over, a destructive action behind a vague label | CONFIRMED | desktop-light-d/02-more.png |
| 24 | Own adventure: five question screens before anything is shown; Continue is disabled with no message | CONFIRMED | own/01 to 06 |
| 25 | "Use what Ebiki knows" talks about chats the user may not have had | CONFIRMED | own/06-own-q5.png |
| 26 | Own adventure build failure is a dead end with only Try again | NO-KEY ONLY (offline here; with no key Build my map is blocked up front with a clear message). Still matters: the failure screen has no Back button, only Try again | own/07-own-built.png, own-truly-nokey/01-own-q1.png |
| 27 | After the course starts, the choice screen offers "Build my map" with no word about how it relates to the course | CONFIRMED | desktop-light-d/03-adventure-switch.png |
| 28 | Dark looks the same as default; light never seen | Explained: the tester's page was dark. Both themes now checked; contrast fine in both | desktop-light/02, desktop-dark/02-map-top.png |

### Returning tester

| # | Finding | Verdict | My screenshot |
|---|---|---|---|
| 1 | Progress told three ways: "0 of 5 islands cleared", "1 of 5 bosses beaten", "12/48 steps", "In progress, region 2 of 4" | CONFIRMED. "5 bosses" (4 region bosses plus the raid) sits beside "region 2 of 4", which reads as a contradiction | returning-desktop/09-course-after.png |
| 2 | Beating a region boss says only "Step cleared!" | CONFIRMED | returning-desktop/03-result.png |
| 3 | "Show on Domain 1.0" wraps alone onto its own line | CONFIRMED after progress | returning-desktop/09-course-after.png |
| 4 | Phone: Passport and Start over hide behind an unlabeled "..." | CONFIRMED | phone-light/02-map-top.png |
| 5 | Domain page: "Up next here" below Story, Codex, Briefing | CONFIRMED (same as first-time 8) | desktop-light/05-island-top.png |
| 6 | Region 2 lists every locked lesson; a returning user needs one or two | CONFIRMED (lightning chips under them are testing mode) | returning-desktop/05-domain-after.png |
| 7 | Cleared region folds shut; finished lessons and stars only after expanding | CONFIRMED (and it is reasonable) | returning-desktop/06-r1-expanded.png |
| 8 | Phone: Region 1 title cut to "Security controls" | CONFIRMED (shortened, not clipped; acceptable) | returning-phone/05-domain-after.png |
| 9 | A full-screen streak popup comes before the boss result | CONFIRMED | returning-desktop/02-bosswin.png |
| 10 | After the result: hint scroll banner plus about 30 "+ Add to deck" rows | CONFIRMED | returning-desktop/03-result.png, 04-result-scroll.png |
| 11 | Red error toast covers the Next button on phone and never goes away | CONFIRMED for layout (offline here, so NO-KEY/offline cause). The toast sits over the green Next button on phone and stayed on every screen for the whole run | returning-phone/03-result.png |
| 12 | A finished lesson reopens as "Here are 3 new things", no sign it was done | CONFIRMED (the Win now / Fail now row in my shot is testing mode) | returning-desktop/07-finished-lesson.png |
| 13 | Codex: "30/181" on the chip vs "New 151, Bronze 30" in the popup; dot graphs have no legend | CONFIRMED | returning-desktop/08-codex.png |
| 14 | Tooltip stays stuck after closing the codex with Escape | CONFIRMED (focus returns to the Codex chip and its tooltip shows) | misc/03-after-codex-close.png |
| 15 | Passport does not change after a region boss | CONFIRMED (the text says areas stamp on the area boss, so it is by design, but nothing shows progress) | desktop-light-d/01-passport.png |
| 16 | More reveals only Start over at the same size as other buttons | CONFIRMED | desktop-light-d/02-more.png |
| 17 | Weak spots sits inside the red raid card, beside a locked Fight button; no weak spot count | CONFIRMED | desktop-light/09-island-s4.png |
| 18 | Locked raid Fight button looks the same as active ones | NOT REPRODUCED: it is greyed out, like Weak spots | desktop-light/09-island-s4.png |
| 19 | Switching to My own adventure lands on the first-run choice screen, so the user cannot tell if their own map exists | CONFIRMED | desktop-light-d/03-adventure-switch.png |
| 20 | Fight without a key: "check your connection", no way to Settings, toast stays | NO-KEY ONLY / offline (see first-time 19 and 20) | desktop-light-b/04-questions-nokey.png |
| 21 | Map top: four buttons plus a purple row of test buttons | Partly TESTING-MODE ARTIFACT (the purple row and its bolt). "Helpers: 1" is real and appears after a win | returning-desktop/09-course-after.png |

## B) Every Legends screen, worst to best for "overwhelming and hard to use"

1. **Domain (island) page.** The longest screen by far: banner, intro, story, codex, briefing, a region intro paragraph, then region 1 with two objective briefings, 11 lesson tiles and a boss, then 3 more regions, acronyms, and a raid card. The one action ("Up next here") starts at the fold. Change: put "Up next here" directly under the domain title, and in the open region show only the next lesson plus a "Show all 11 lessons" line instead of every locked tile.
2. **Boss result screen.** A streak popup first, then "Step cleared!", stars, two buttons, a helper banner and about 30 "+ Add to deck" rows. Change: say what was won ("Region 1 cleared. The Control Sensei is beaten.") and fold the card list into one "Add these 30 to your deck" button.
3. **No-key / AI-failure states.** No key: CONTINUE silently refuses even ready-made lessons and the fix is a small red line. Offline: a toast that never leaves and sits over the main button on phone, and the own-map failure has only Try again. Change: let course lessons open without a key (lock only the quiz), and make the no-key line a real button "Add an AI key" that opens Settings > AI & cost.
4. **Course map (all islands).** UP NEXT is strong, but three progress counts disagree and day one adds two explainer cards and three buttons. Change: replace the three counts with one line per island ("Region 2 of 4") and drop "1 of 5 bosses beaten".
5. **Lesson screen.** Every card has Learn it and Memory hook before it is opened, and Learn it repeats what the card already shows; a finished lesson looks brand new. Change: remove the Learn it button from cards (the card opens in place), keep Memory hook inside the opened card, and show "Done, 3 stars. Replay?" on a finished lesson.
6. **Choice screen.** Jargon in the career card; on phone the second choice is off screen. Change: shorten the career text to "A ready course for CompTIA Security+, one island per exam domain." and put both choices as two short rows on phone.
7. **Own adventure questions.** Five gentle steps; disabled Continue with no hint, a fourth choice that assumes chats. Change: make tapping a choice move on by itself (no Continue), which also removes the "why is it grey" problem.
8. **Codex popup.** Chip says 30/181, popup says New 151, Bronze 30; dot graphs unexplained. Change: one line under the counts saying what a dot is, and the chip text "30 learned of 181".
9. **More menu / Passport.** More hides only Start over; Passport shows no progress. Change: rename "More" to "Start over" behind a confirm (or move it to Settings), and on phone show Passport as its own button.
10. **Raid card with Weak spots.** Weak spots looks like part of the raid. Change: move Weak spots to its own small row above the raid card with a count ("3 weak spots").
11. **Learn it popup.** Clear, but repeats the card and cuts the last key point; on phone the toast covers GOT IT. Change: let the dialog grow to fit its content on desktop and keep toasts above the dialog's buttons.
12. **Acronyms.** Clear tiers, start-with-Core guidance. Change: show one main button "Learn Core set 1" and put the two drills behind it.
13. **Briefing.** Fine alone; the repetition across levels is the issue. Change: drop the word "Briefing" from objective rows and show them as a small "Read first" link.

## C) Top 5 fixes to do first (most relief for the least change)

1. **Domain page: move "Up next here" to just under the domain title and collapse locked lessons of the open region behind "Show all N lessons".** Cuts the worst screen to one obvious action. (Domain page)
2. **Lesson screen: remove the Learn it and Memory hook buttons from closed cards; the opened card shows the content once with Memory hook inside.** Halves the buttons on the screen every user sees most, and stops the repeat. (Lesson, Learn it popup)
3. **Result screen: name the win ("Region 1 cleared, the Control Sensei is beaten") and fold the 30 "+ Add to deck" rows into one button; show the streak popup after the result, not before.** (Boss result)
4. **No key: let ready-made course lessons open without a key, and turn "Legends needs an AI key" into a button that opens Settings > AI & cost; keep error toasts clear of the main button on phone and let them close on their own.** (No-key / failure states, all screens)
5. **Course map: one progress line per island ("Region 2 of 4, 12 of 48 steps") and remove "1 of 5 bosses beaten" and the header count that disagrees.** (Course map)

Not verified: the real fight and quiz screens with a working AI (the walk has no reachable AI), raid flow beyond its locked card, and the own-adventure map once built.
