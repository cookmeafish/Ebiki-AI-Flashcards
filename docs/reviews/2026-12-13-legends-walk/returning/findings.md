# Legends walk: the returning user

Setup: Security+ course started, testing mode used to finish Domain 1 Region 1 (11 lessons) and its region boss ("Win now").
No AI key, so every fight and quiz showed "Could not reach the AI provider" (environment, not judged as a bug, but see problem 5).
Folders: `desktop/` (1400 wide) and `phone/` (390 wide). Not reached on phone: codex, acronyms, passport, adventure switch (the run was spent on getting testing mode to open; desktop covers them).

## Screens reached

### 1. Legends start screen (first run only) - desktop/01-start.png
- Where am I / what next: clear. Two big choices.
- Overwhelming: nothing. Hard: nothing. Broke: nothing.

### 2. Course map, before and after progress - desktop/13-course-after.png, phone/06-course-top.png, phone/07-course-mid.png
- Where / what next: yes. The green "UP NEXT: Lesson: Physical security (1/4)" card with CONTINUE is the strongest thing on the page.
- Overwhelming: under it come four buttons (My own adventure, Passport, More, Helpers), a purple row of testing buttons, a library/deck note, then five island cards, then a locked final raid. A returning user wants one number: how far am I. The header says "0 of 5 islands cleared" while the island card says "1 of 5 bosses beaten" and "12/48 steps". Three different counts, none says "you finished a region".
- Hard: "Show on Domain 1.0" is a red underlined link that wraps awkwardly ("· Show on Domain 1.0" alone on a line). The island cards give no region or percent done, only "In progress, region 2 of 4".
- Broke: nothing.
- Phone: PASSPORT and START OVER are hidden behind an unlabeled "..." button. The island list is fine but loses the progress wording ("In progress" plus a tiny bar).

### 3. Domain page, fresh - desktop/03-domain-fresh.png, phone/01-domain-fresh.png
- Where: header and big picture say Domain 1.0. What next: "Up next here" button is under a Story box, a Codex chip and a Briefing row, so it sits below the fold on a laptop.
- Overwhelming: Story, Codex, Briefing, then 4 regions, each with sub-objectives, briefings and lesson grids.

### 4. Domain page after finishing region 1 - desktop/07-domain-after.png, phone/04-domain-after.png
- Where / what next: good. After "Back to domain" the page scrolls to Region 2 and the first lesson glows. Region 1 collapsed to one gold "Cleared" bar.
- Overwhelming: Region 2 shows every locked lesson (6 locked tiles, each with its own lightning button in testing mode). A returning user needs only the next one or two.
- Hard: to see what you finished you have to expand the cleared region (desktop/08-region1-expanded.png): then 11 lessons with three stars each appear, and "Briefing" rows keep taking space.
- Phone: the Region 1 title is cut to "Security controls" (the rest of the name is lost). The error toast covers the lower tiles.

### 5. Boss result and the interruptions after it - desktop/06-result.png, phone/03-result.png, desktop/05-bosswin-streak.png
- Where / what next: "Step cleared! NEXT: Lesson: Physical security (1/4)" and "Back to Domain" are clear.
- Overwhelming: before the result, a full-screen streak popup appears over everything. After it, a hint-scroll banner and a list of about 30 cards each with "+ Add to deck" under "Want this whole area in your flashcards?".
- Hard: the result says "Step cleared" for a region boss; it does not say "Region 1 cleared, the Trust Mirror is beaten". The big win moment of weeks of play is flat.
- Broke: the persistent red error toast covers the bottom buttons on phone (the green Next button is half hidden).

### 6. Re-opening a finished lesson - desktop/09-finished-lesson.png
- Where: the title is clear.
- What is wrong: it opens exactly like a new lesson: "Here are 3 new things. Tap each one to open it". Nothing says you already finished it with 3 stars, no "review" or "replay" label, and the only way forward is START QUESTIONS (which restarts the quiz).
- Hard: to reach it you must first expand the cleared region, because finished regions fold shut.

### 7. Codex - desktop/10-codex.png
- Header says "Codex 30/181" but the popup says "New 151, Bronze 30" and the dot-graph tiles have no legend. A returning user cannot tell what the dots (three joined dots) mean.
- Gold blitz is locked ("earn 3 gold items") with the reason, which is good.
- Closing it (Escape) works and leaves a tooltip stuck over the domain header (desktop/11-after-codex-close.png).

### 8. Passport - desktop/14-passport.png
- A list of 15 "can do" lines grouped by domain, all with empty boxes. The text says stamps come when you beat the area boss. After beating a region boss nothing changed, so a returning user sees no reward here. No progress shown.

### 9. More menu - desktop/15-more.png, phone/09-more.png
- "..." only reveals START OVER (a destructive button, same size as others) and nothing else. On phone the same button also hides Passport. The name "More" does not hint at either.

### 10. Weak spots, acronyms, domain raid - desktop/12-domain-bottom.png
- WEAK SPOTS sits inside the red DOMAIN RAID BOSS card beside FIGHT THE BOSS, so it reads as part of the raid. The raid is locked ("Region bosses left to beat: 3") but FIGHT THE BOSS looks the same as the active buttons.
- Acronyms (seen in the same run, expanded): good, tiers Core / Good to know / Rare, three buttons. It sits between the regions and the raid, far from the top.
- No weak spots count anywhere: a returning user cannot tell if they have any.

### 11. Switching to "My own adventure" and back - desktop/16-adventure.png, desktop/17-resumed.png
- Lands on the first-run choice screen with "RESUME THE COURSE" on the left and "BUILD MY MAP" on the right. Understandable, but it looks identical to a brand-new start, so the user cannot tell if their own map exists.
- Streak and XP are kept after the switch.
- Getting back: "RESUME THE COURSE" works.

### 12. Fight start without a key - desktop/04-fight-nokey.png
- A shrimp and "Could not reach the AI provider. Check your connection and try again." with Back and Try again. There is no hint to open Settings and add a key, and the same message also shows as a red toast that never goes away.

## Top 5 worst problems

1. Progress is told three ways and none is "where am I": "0 of 5 islands cleared", "1 of 5 bosses beaten", "12/48 steps", then "Cleared" on a region. After a region boss the result is a plain "Step cleared". (desktop/13-course-after.png, desktop/06-result.png)
2. A finished lesson reopens as a brand-new one ("Here are 3 new things") with no sign it was done or its 3 stars, and finished regions fold shut so you must expand them first. (desktop/09-finished-lesson.png, desktop/08-region1-expanded.png)
3. Too much stacked between the top and the real work: UP NEXT, four buttons, helper chips, library note, then islands; on a domain page Story, Codex and Briefing sit above "Up next here", and every locked lesson of the open region is listed. (desktop/13-course-after.png, desktop/07-domain-after.png)
4. Hidden or mislabeled things: Passport and Start Over hide behind "More" / unlabeled "..." (phone), Weak spots lives inside the raid card, and the codex dot-graphs have no legend. (phone/09-more.png, desktop/12-domain-bottom.png, desktop/10-codex.png)
5. Errors and pop-ups cover the actions: the never-closing red error toast sits over the Next / Continue buttons on phone, a streak popup interrupts the boss result, and the no-key error has no way forward. (phone/03-result.png, desktop/05-bosswin-streak.png)
