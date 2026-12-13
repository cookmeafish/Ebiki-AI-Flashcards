# Legends first-time walk, 2026-12-13

Setup: fresh install look, no AI key, deck "Security+", cheat mode appears to be ON in this build of the page (lightning buttons everywhere). Desktop 1400 wide and phone 390 wide. The dark shot is identical to the default because the page was already dark, so I never saw a light theme.
Screenshots are under desktop/, phone/, dark/ in this folder.

## Screens reached

### 1. Choice screen (desktop/start.png, phone/start.png)
- Understood in 5 seconds: two big cards, "Career mode" (a course) and "Choose your own adventure" (a map built for me). Two green or blue buttons.
- Overwhelming: Career card has a long sentence packing islands, regions, bosses, raid bosses and a final raid before I have played anything. Words "region", "raid" and "boss" are not explained.
- Hard: on phone only the Career card shows, the other choice is below the fold. Nothing says which to pick, or what happens to the other.
- Broke: nothing.

### 2. Career map, top (desktop/map-top.png, phone/map-top.png)
- Understood: "CONTINUE" with "Lesson: Categories (1/2)" is the clear next step.
- Overwhelming: under it come three buttons (My own adventure, Passport, More), three purple lightning buttons (Set level, Retake placement, Asset view), two info cards (Course library, Your deck), then 5 islands and a locked Final raid. That is about 15 clickable things before the first lesson. Header also has a streak flame, a 0/30 bolt, two deck pickers and Talk to Ebi.
- Hard: the lightning buttons look like real features but are test tools. "Passport" and "More" mean nothing yet. "Course library: 1143 cards" vs "Your deck: 0 course cards" is a hard idea (cards live in Legends, not in your deck) to take in on day one.
- Broke: nothing.

### 3. Islands list, scrolled (desktop/map-scroll1.png, phone/map-2.png, map-3.png)
- Understood: five domains with progress like 0/48 steps and exam share.
- Overwhelming: 48 to 102 "steps" per domain is a big number with no time estimate. The locked Final raid card has a tiny greyed picture and a lightning crown chip.
- Hard: "Start here" badge is the only hint of order; other islands do not say whether they are open.

### 4. Island page (desktop/island-top.png, island-scroll1.png, island-scroll2.png, phone/island-top.png, island-2/3/4.png)
- Understood: banner, a Story box, "Up next here" green button.
- Overwhelming: story box, Codex 0/181, Briefing, then "Regions (4)", each region with its own briefing, objectives, lesson tiles, a region boss, then Acronyms, Weak spots, a Domain raid boss. Lessons are 11 plus 9 plus 9 plus 14 tiles. Small lightning chips sit under every tile.
- Hard: lesson tiles show a lock but a locked lesson opened when clicked (locked-lesson-opens.png), so the lock tells me nothing (may be cheat mode). "Region boss" shows "Finish this region's lessons to face it" yet also an enabled-looking FIGHT THE BOSS button. Region R2 to R4 are collapsed with no hint they hold 9 to 14 lessons each.
- Broke: nothing visible.

### 5. Briefing (desktop/briefing.png)
- Understood: opens inline, short text, "Not quizzed". Fine. Label "Briefing" appears three times per island in two styles (domain, objective), which feels repetitive.

### 6. Lesson (desktop/lesson.png, card-open.png, phone/lesson.png, card-open.png)
- Understood: "Here are 3 new things. Tap each one to open it." Clear and friendly.
- Overwhelming: each card has two buttons (Learn it, Memory hook) before it is even opened, then an optional "Add to deck" and a fold-out "Add these to your deck". Plus "Win now / Fail now" at the top.
- Hard: tap triangle vs the two buttons, unclear which comes first. After opening, the card shows definition, example, key points, and then Learn it again (same content) which just repeats it.
- Broke: on phone the card text shrinks into a narrow inner box, tight but readable.

### 7. Learn it popup (desktop/learn-it.png)
- Repeats the card text, the Key Points list is cut off by the scroll area (last bullet fades), and a red "Could not reach the AI provider" toast covers the Got it button area.
- Broke: toast overlaps the dialog bottom.

### 8. Memory hook (desktop/memory-hook.png)
- Needs the AI. Only a red error toast, no hint that a key is needed or where to add one.

### 9. Start questions (desktop/questions-nokey.png)
- A shrimp bubble: "Could not reach the AI provider. Check your connection and try again." with Back and Try again.
- Hard: dead end. A new user with no key is told to check the connection, which is wrong. Nothing says "add an AI key in Settings". Try again can never work. This blocks every quiz, boss, checkpoint and raid, so the core loop is unreachable.

### 10. Boss button (desktop/boss-click.png)
- Same error screen as 9. A locked boss was clickable and led to the AI error.

### 11. Acronym track (desktop/acronym-open.png, island-scroll2.png)
- Understood: "60 acronyms, 32 core", Learn the sets, Drill the core.
- Overwhelming: three buttons plus a sub list (Core 0/4 sets, TLS AAA PKI 1/4). Drill needs the AI too (not tried past the list).

### 12. Passport (desktop/passport.png) and More (desktop/more.png)
- Passport: a modal listing "can do" goals per domain with empty checkboxes. Clear, a bit pointless on day one.
- More: contains only "Start over", a destructive action hidden behind a vague label.

### 13. Own adventure flow (desktop/own-q1.png, own-q2.png, own-q3.png, own-q4.png, own-q5.png, own-nokey-error.png; own-after-course.png)
- Understood: five friendly one-question screens (why, how much I know, daily goal, game or focus, starting point). Easy and clear.
- Hard: five steps before seeing anything, and CONTINUE stays disabled with no message until I pick an option. Last step offers "Use what Ebiki knows", which talks about chats I may not have had.
- Broke: after choosing the start, "Could not reach the AI provider" with only Try again. Again a dead end with no key advice, and I lost my answers? (Back arrow exists, not tested.)
- After starting the course, the choice screen changes to "Resume the course", good, but own adventure still offers "Build my map" with no word about how it relates to the course.

### 14. Dark (dark/map-dark.png)
- Same as the default look. Contrast fine. No light theme seen.

## Top 5 worst problems

1. No AI key means every quiz, boss, memory hook, acronym drill and own-adventure map ends in "Could not reach the AI provider. Check your connection" with no pointer to Settings (desktop/questions-nokey.png, desktop/own-nokey-error.png).
2. Map top has about 15 competing clickable things before the first lesson, including three lightning test buttons that look like features (desktop/map-top.png, phone/map-top.png).
3. Island page is a very long wall: regions, briefings, 11 to 14 lessons each, region boss, acronyms, raid boss, with unexplained words boss, region, raid, codex, briefing (desktop/island-scroll1.png, island-scroll2.png).
4. Locks and buttons lie: locked lessons open, a locked boss has a live FIGHT button, so I cannot trust what is next (desktop/locked-lesson-opens.png, boss-click.png).
5. First choice screen front-loads jargon (islands, regions, raid bosses) and hides the second option below the fold on phone (desktop/start.png, phone/start.png).
