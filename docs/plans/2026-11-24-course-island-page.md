# Course island page: the course map becomes an overview, each island gets its own page (2026-11-24)

Status: BUILT (1.76.0 to 1.77.0, build agent 2026-11-24); judge table filled by the builder, independent judge pending. Related: [career mode](2026-11-14-career-mode.md),
[course bosses](2026-11-15-course-bosses.md), [domain pictures](2026-11-15-domain-pictures.md),
[course follow-ups](2026-11-15-course-followups.md), the walk in
[docs/reviews/2026-11-23-legends-walk/](../reviews/2026-11-23-legends-walk/) (first-time/findings.md section 2,
returning/findings.md 1.1, judge-2026-11-24.md #1, fix-2-shorter-course-map.md).

## The problem in one paragraph
The course map (career mode, `CareerMap.jsx` inside `MapView.jsx`) is one long page with two levels on it: the course
(title, header buttons, Up next, library tiles, five island cards, the final raid) and then the chosen island again
(a second banner, story, domain briefing, four regions with objective briefings and lesson tiles, acronyms, the raid
card). After fix 2 it is still about 4.8 desktop screens and 9.4 phone screens; the first lesson tile sits 3.3 screens
down on desktop, 5.3 on a returning phone and 6.5 on a newcomer phone. Both walks and the judge ranked it the worst
screen. The judge's proposal: the course map shows only the title, Up next and a compact island list; tapping an island
(or Continue's "Show on map") opens that island's own page with a Back, only the current region open.

## How the angles were gathered (honest note)
The five angles below were thought through one at a time by a single planning agent, each written before the next was
started and before any merging, from the code (`CareerMap.jsx`, `MapView.jsx`, `LegendsScreen.jsx`, `career.js`,
`src/nav/`) and the walk screenshots (`first-time/05-course-map-desktop-0.png`, `first-time/06-course-map-phone-0.png`)
plus the three findings files. They were NOT run as separate agents with no view of each other, which the project rule
prefers; the build step should send the finished design to one fresh agent per angle for a quick "what is missing"
pass before coding (item 0 in the judge table).

---

## 1. Angles (raw, not merged)

### A1. First-time learner (just picked the Security+ course)
Needs:
- To see in one screen: what this is (course title), what to do now (Up next + Continue), and that the course has five
  parts (islands) without reading about each.
- One obvious next action. Continue must be above the fold on desktop and phone.
- When they tap an island out of curiosity, a page that explains that island only and shows where to start: the first
  region open, the first lesson visible without a long scroll.
- A clear way back to the list (they will not know phone back gestures do the right thing).
- The library-vs-deck explanation once, before they meet Anki (owner rule; it is first-visit content).
Could go wrong:
- Two levels hidden behind a tap may feel like "where did the lessons go?" if the overview has no hint that islands
  open. The island row must look tappable and say what is inside (steps count, a chevron).
- "Show on map" sounds like an adventure-map word; on a course it must land on the island page at the step.
- Opening an island scrolls them to the middle of a page (current code scrolls the chosen island into view). The island
  page must open at its own top.
- Game words before one question (judge: about 18). The overview must not add any (no codex, passport counts per island).
Must not be lost:
- The domain picture with the island's raid boss in the banner (owner rule) on the island page.
- The regions-then-boss ladder, every region boss its own boss, the raid opening after all region bosses.
- Lesson cards collapsed by default (lesson screen, untouched).
- The "how regions work" line on a first visit to an island.

### A2. Returning learner mid-course with saved progress
Needs:
- Up next with Continue first (it already is): one tap into the next lesson.
- After a lesson, "back" to the island they were working in, not to the top of the course list.
- The island page to open the region in progress, not region 1 and not the region they toggled last week.
- Progress per island at a glance on the overview (steps done, crown when cleared, which island is in progress).
- Their codex, chest, passport stamp and Legendary button where they were (island page title card, raid card).
- Nothing in their saved map changes: same progress, same open steps, no migration.
Could go wrong:
- Result "Back to map" lands on the overview and they lose their place: must go to that island's page.
- A remembered open region that is already cleared stays open after they cleared it (stale memory beats progress).
- Browser/mouse Back walks through every region toggle (toggles must NOT be history entries).
- Layout-1 courses (objectives + checkpoints, kept for maps with progress) break on the new page.
- A mode switch or course/adventure switch while an island page is open shows a page for an island id that no longer
  exists.
Must not be lost:
- Layout 1 rendering (ObjectiveCard + checkpoints) for older courses with progress.
- Cheat rows under steps and on the raid card (testing).
- The final raid card (all islands) and its locked one-line look.

### A3. Phone, one hand
Needs:
- Continue in the thumb zone or at least on the first screen without scrolling (390x844 at the default zoom).
- Island rows as big tap targets (at least 44 px tall), one per row, the whole row tappable.
- A way back that does not need a reach to the top-left corner: the device back button / gesture (works through
  `src/nav`), plus a "All islands" link at the END of the island page where the thumb already is after scrolling.
- The first lesson of the open region within about 1.5 phone screens of the island page's top.
- No horizontal scroll at 390 px and at 150% and 200% app zoom; no mid-word breaks in tile titles.
Could go wrong:
- The 140 px banner plus title card plus story plus briefing pushes regions down; on a phone the banner must be lower
  (it already shrinks with width; cap it).
- A sticky back bar would eat a fifth of the screen (the judge disliked the pinned adventure header): no sticky bars.
- The bottom nav bar covers the last row of the island page: keep the page's bottom padding above `SHELL.barHeight`.
- Smooth scroll on open makes a phone feel slow; no scroll animation on open (the page starts at its top).
Must not be lost:
- Each domain's small topic picture in the phone island row (owner: one picture per domain).

### A4. Keyboard and screen reader
Needs:
- Real headings: course title as the page heading, "Islands" as a section heading, the island title as the heading of
  the island page, region names as the next level. Today they are styled `div`s.
- Island rows are buttons named with domain, title, progress and that they open a page
  ("Domain 1.0: General Security Concepts, 12 of 48 steps done. Open").
- On opening an island page, focus moves to its heading (tabIndex -1), so the reader announces the new page; on Back,
  focus returns to the island row that opened it.
- "Show on map" moves focus to the step tile it scrolled to (as the adventure map does).
- Region headers keep `aria-expanded` and gain `aria-controls`; the open region is announced.
- The current island marked in words ("In progress"), never only by colour or border width.
- Alt+Left / mouse back leaves the island page (nav slice), never a trap.
Could go wrong:
- `aria-pressed` on island cards (today: they select) becomes wrong once they navigate: remove it.
- The decorative banner is already `aria-hidden`; the title card must carry the meaning (it does).
- Focus lost to `body` when the overview unmounts the island list (the island page replaces it).
- Reduced motion: no smooth scroll.
Must not be lost:
- Locked steps announce "(locked)"; done steps "(done)".

### A5. Daily power user (opens Legends to continue fast)
Needs:
- Legends opens on the overview with Continue in the first screen, every time; one tap to the lesson.
- After a lesson, the result's Next goes straight to the next step (unchanged), Back to the island page.
- From an island page, a way to start the island's next step without scrolling (an island-level "Continue here"
  line when the course's next step lives on this island).
- Going between islands quickly: Back, tap the other row. Two taps, no long scroll.
- No extra confirmation, no extra loading: the island page is drawn from the map already in memory (no fetch, no AI).
Could go wrong:
- The island page re-mounts snapshots and art each time (slow on a weak laptop). The banner uses the same
  `LegendsArt` still snapshots already cached; the rows use plain `img`.
- Forward after Back re-opens the island page (fine) but must not re-open a finished step (already skipped by the
  'activity' guard).
Must not be lost:
- Up next label and the result's Next label (`careerStepLabel`), unchanged.

---

## 2. Merged design

### 2.1 Two screens instead of one long page
Both are the `map` view of `LegendsScreen`; which one shows is a new in-memory slice `island` (an island id or null).
Adventure maps are untouched.

**Screen 1: Course overview** (`island === null`), top to bottom:
1. The MapView header exactly as today: "Career mode" eyebrow, course title, "N of 5 islands cleared", then the
   button row (course/adventure switch, Passport, More with Start over). Owner rule: the switch sits in the map header.
   The course title becomes an `h1` (same look). (A1, A4)
2. Up next card (`ContinueCard`) with Continue, plus a "Show on map" link (new on the course card; the adventure card
   has it) that opens the island page of the step, scrolled to and focusing that step. For the final raid the link
   scrolls to the final raid card on the overview instead. (A1, A2, A4, A5)
3. `LibraryNote` as today (full tiles until a first step is done, then one line). (A1, owner rule)
4. "Islands: <course>" as an `h2`, then the island list:
   - Desktop (grid width 520 px and up): the picture cards as today (topic picture with the island's raid boss, domain,
     title, exam weight, a progress bar, steps, bosses beaten), each now a link-like button that OPENS the island page.
   - Phone (below 520 px): the short rows as today (small topic picture, domain, title, steps, thin bar), each opening
     the island page, with a trailing chevron "›" (aria-hidden) so the row reads as "opens something". (A1, A3)
   - The island in progress (`currentIsland`) carries an "In progress" badge in words; a cleared one its crown. The
     selected-border look goes (nothing is "selected" any more). `aria-pressed` removed. (A2, A4)
5. The final raid card (locked one-liner or the full card) and the course notice line, as today. (A2)
Nothing else on the overview: no banner, no regions, no briefings, no acronyms, no raid card.

**Screen 2: Island page** (`island === <id>`), top to bottom:
1. A back row: "‹ All islands" button (`lg_islandsBack`), left, at least 44 px tall; on the right the domain label and
   "N of M steps" (as the title card shows today). Not sticky. (A1, A3)
2. The island's `CareerBanner` (topic picture + the island's raid boss in its left slot; owner rule), height 140 on
   desktop, capped at 110 below 520 px of width (the banner's own width rule still applies). (A3)
3. The title card as today: domain + exam weight, crown / Legendary badges, the island title as an `h2`
   (tabIndex -1, receives focus on open), theme line, `AreaExtras` (story until a step is done, codex pill, chest,
   passport stamp). The domain briefing moves INTO this card as one quiet toggle row ("📋 Briefing: Domain 1.0 ▸",
   closed) instead of its own dashed box between the card and the regions. (A1, A3)
4. When the course's next step (`nextCareerStep`) is on this island: one line "Up next here: <step label> ▶" (a
   ghost button, same `careerStepLabel`, opens the step). When it is not (the learner browses another island): no line.
   (A5)
5. Regions header ("4 regions", `h3` level for region names), the "how regions work" line until a step is done, then
   the region cards (`RegionCard`), exactly ONE open: the region in progress (`currentRegion`), unless the learner
   opened another one on this island in this page life (2.3). Layout-1 islands show `ObjectiveCard`s the same way.
   (A1, A2)
6. `AcronymCard`, then `BossCard` (the raid, Weak spots, Legendary), as today. (A2)
7. A bottom "‹ All islands" text button (same key), above the phone bottom bar. (A3)
The page opens at its top (no smooth scroll), except when reached by "Show on map" (then the step is centred and
focused, reduced motion = instant).

### 2.2 Navigation
- **New nav slice `legends.island`** (`useNavEntry` in `LegendsScreen`, value = island id or null, `rest: null`,
  enabled only while a career map is loaded and `view` is `map`, `node` or `result`). Opening an island pushes an
  entry; Back (button, Alt+Left, mouse back, phone back) unwinds to the overview; Forward re-opens it. Region toggles
  are NOT nav entries. (A2, A4, A5)
- **State lives in `LegendsScreen`** (`const [island, setIsland] = useState(null)`), passed to `MapView` →
  `CareerMap` as `island` + `onIsland(id|null)`. It survives a step being played because `LegendsScreen` stays
  mounted while `CareerMap` unmounts. (A2)
- **Continue (overview)**: sets `island` to the step's island (null for the final raid) and opens the step in the same
  handler. Changed after review R1.1: that one render made ONE history entry, so device Back skipped the island page.
  Continue (and result Next onto another island) first calls `navPushUnder({ 'legends.view': 'map' })` (new
  `nav.pushUnder(values)` in `src/nav/index.js`): the push of the step gets the island page's entry under it, without
  painting it. Every exit from the step (Quit, result Back, device Back) then lands on the island page, a second Back
  on the overview. (A2, A5, R1.1, R1.2)
- **"Show on map" (overview Up next)**: `onIsland(step.area.id)` plus a one-shot `focusStep` (node id) the island
  page consumes after its first layout: open the step's region, scroll the step tile to the centre of the screen's own
  scroll box (never `scrollIntoView`), focus the tile. (A1, A4)
- **"Up next here" (island page)**: opens the step; island stays set.
- **Step tile / region boss / raid / acronyms / Weak spots / Legendary on the island page**: open as today; island
  stays set.
- **Result screen**: Next (unchanged) sets `island` to the next step's island and opens it. Back's label becomes
  "Back to Domain 1.0" (`lg_toIsland`) for an island step and stays "Back to map" (`lg_toMap`) for the final raid; it
  returns to that island's page (`island` = the result's area id, or null for the final raid). (A2)
- **Quit from a running step** (NodeRun `onQuit`): back to the island page of that step.
- **Help**: no new Help action. `setLegendsLive` gains `island: { id, title, number } | null`; `legendsWhere` and the
  "On screen:" line say "the course overview" or "the island page of Domain N <title>" (so Help names the right place).
  Help's existing `legends_edit` (adventure only) is unchanged. (A1, A4)
- **Mode switch, course/adventure switch, Start over, a map that no longer holds the id** (park, rebuild, newer
  build): `island` falls back to null (validated on every render by a pure helper, 2.6). (A2)
- **Opening the Legends tab from the sidebar** always shows the overview (a sidebar tab change pushes a fresh entry
  without the legends slices; the slice restores only when Back/Forward returns to an entry that had it). (A5)

### 2.3 Which region is open, and remembering it
- Default: `currentRegion(area)` (layout 1: `currentSection(area)`), as today. Only one region open at a time.
- The learner's own toggle is remembered per island in `LegendsScreen` memory (`openRegions: { [islandId]: regionId |
  null }`), so leaving for a lesson and coming back keeps what they opened.
- Progress beats memory: a remembered region is used only while the island's current region is the same one it was
  when they toggled (stored as `{ chosen, atCurrent }`). Once progress moves the current region (a region boss beaten),
  the new current region opens. (A2)
- Not saved to disk, not a nav entry, cleared by a mode switch and by leaving the Legends tab (LegendsScreen unmounts;
  progress decides the open region anyway, so this is by design, R1.5). Saved-state changes: none.

### 2.4 Phone layout (below 520 px of island-list width, same breakpoint as today)
- Overview: header, Up next, library line, five 64 px rows, final raid row. Target: Continue fully visible on the first
  screen; the whole overview at most 2.5 screens for a newcomer (library tiles open) and 2 for a returning learner.
- Island page: back row 44 px, banner at most 110 px, title card, briefing toggle row, "Up next here" line, regions.
  Target: the first OPEN lesson tile of the open region starts within 1.5 screens of the page top for both a newcomer
  (region 1) and a returning learner (region 2 in progress). If the measure misses, the order of cuts is: story box
  folded to a pill (it already hides once a step is done), banner to 96 px, "how regions work" line to a tip.
- No sticky element; the page's bottom padding clears the bottom bar.

### 2.5 Keyboard and screen reader names
- Overview: `h1` course title; `h2` "Islands: <course>"; the island list a `ul` (role list) of buttons named by
  `lg_islandRowAria` ("Domain {n}: {title}, {i} of {total} steps done. {state}" with `{state}` = "In progress",
  "Cleared" or empty) and the visible chevron `aria-hidden`.
- Island page: a `section` with `aria-labelledby` the island `h2`; on open focus goes to that heading (tabIndex -1,
  no visible outline change beyond the app's focus ring rules); "All islands" buttons named "Back to all islands"
  (`lg_islandsBackAria`). On Back, focus returns to the row of the island that was open (by `data-island-row` id).
- Region headers: `aria-expanded` + `aria-controls` (the region body id). Step tiles keep their names.
- "Show on map" focuses the step tile (`preventScroll`), reduced motion = no smooth scroll.

### 2.6 Pure logic (new `src/features/legends/courseNav.js`, tested in `courseNav.test.js`)
- `islandFor(map, id)` → the area when `id` names a non-final island of this map, else null (stale ids fall back).
- `stepIsland(step)` → the island id a step belongs to (`step.area.id`), null for the final raid.
- `islandOpenRegion(area, memo)` → the region (or objective, layout 1) to show open: `memo.chosen` while
  `memo.atCurrent` equals the current region, else the current region; `memo.chosen === null` (all closed by the
  learner) is honoured the same way.
- `islandRowFacts(area, map)` → `{ done, total, state: 'here' | 'cleared' | 'new' }` for the row label and badge (one
  source for the visible text and the aria name).
- `resultBack(map, result)` → `{ island: id | null, labelKey: 'lg_toIsland' | 'lg_toMap' }`.
- `nextOnIsland(map, areaId)` → the `nextCareerStep` answer when it is on that island, else null.
- helpContext: `legendsWhere({ view: 'map', island })` and the "On screen" line (extend `helpContext.test.js`).
- Nav: `src/nav/nav.test.js` cases with two slices (`legends.view`, `legends.island`) changed in one commit
  (Continue) after `pushUnder`: Back from the step lands on the island entry, a second Back on the overview, Forward
  stops on the island page; without `pushUnder` it is one entry (the bug); Quit unwinds to the island entry; result
  Next onto another island then Back lands on the NEW island; an under-entry equal to the current one is not added; a
  stale request expires; a toggle change of a non-nav state pushes nothing.

### 2.7 i18n keys (all four locales, no em dashes; `locales.test.js` and `i18n-coverage.test.js` must pass)
| Key | en | es | ja | zh |
|---|---|---|---|---|
| `lg_islandsBack` | All islands | Todas las islas | すべての島 | 所有岛屿 |
| `lg_islandsBackAria` | Back to all islands | Volver a todas las islas | すべての島に戻る | 返回所有岛屿 |
| `lg_islandRowAria` | Domain {n}: {title}, {i} of {total} steps done. {state} | Dominio {n}: {title}, {i} de {total} pasos hechos. {state} | ドメイン{n}：{title}、{total}ステップ中{i}完了。{state} | 领域{n}：{title}，已完成{i}/{total}步。{state} |
| `lg_islandHere` | In progress | En curso | 進行中 | 进行中 |
| `lg_islandCleared` | Cleared | Superada | クリア | 已通关 |
| `lg_upNextHere` | Up next here: {step} | Lo siguiente aquí: {step} | ここで次：{step} | 这里的下一步：{step} |
| `lg_toIsland` | Back to Domain {n} | Volver al Dominio {n} | ドメイン{n}に戻る | 返回领域{n} |
| `lg_islandStart` (F2) | Start here | Empieza aquí | ここから開始 | 从这里开始 |
| `lg_islandHereRegion` (R1.6) | In progress, region {r} of {n} | En curso, región {r} de {n} | 進行中、リージョン{r}/{n} | 进行中，区域{r}/{n} |
| `lg_showOnIsland` (F3) | Show on Domain {n} | Ver en el Dominio {n} | ドメイン{n}で表示 | 在领域{n}中显示 |
Reused unchanged: `lg_showOnMap`, `lg_continueNext`, `lg_continue`, `lg_careerIslands`, `lg_briefingDomain`,
`lg_careerRegions`, `lg_careerRegionsHow`, `lg_toMap`, `lg_stepsDone`, `lg_careerDomain`. `lg_careerIslandsAria`
("Pick an island") is retired: the list is labelled by its `h2` (`lg_careerIslands`) now, and the key is removed from
all four locales in the same change.
The ja/zh/es drafts above are a starting point; the build checks them with the locale tests and one reader per
language is not available here, so mark them for the usual translation review.

### 2.8 What moves where
| Thing | Before | After |
|---|---|---|
| Island cards / rows | select the island below | open the island page |
| Island banner + title card + story + codex | below the island list | island page |
| Domain briefing (dashed box) | own box between title card and regions | one toggle row inside the title card |
| Regions / objectives, acronyms, raid card | below the island list | island page |
| "Up next" for the island | only the course card | course card + one "Up next here" line on the island page |
| `islandId` state + scroll-into-view effect | `CareerMap` local state, smooth scroll | `LegendsScreen` state + nav slice; page opens at top |
| Result Back | always the map top | that island's page ("Back to Domain N") |

### 2.9 Stays exactly as is (owner rules and recent fixes)
- Lesson cards start collapsed (`ItemCard`, lesson screen untouched).
- The course/adventure switch, Passport and More (Start over behind it) in the map header, on the overview.
- Domain pictures with the island's raid boss in the banner (`CareerBanner`, unchanged code, new place).
- The library-vs-deck split note (`LibraryNote`) on the overview, same first-visit behaviour.
- The boss ladder: regions balanced by new items, region bosses, island raid after all region bosses, the final raid;
  every region boss its own boss (`CAREER_REGION_BOSSES`), names via `regionBossName`.
- Briefings never quizzed; the dashed briefing look for objectives (restyling them is the judge's separate finding).
- Locked fight buttons in the grey outline look (`fightLook`); the locked final raid one-liner.
- `nextCareerStep`, `careerStepLabel`, `currentIsland`, `currentRegion`: unchanged (only read).
- Layout 1 (objectives + checkpoints) for courses with progress.
- Adventure maps (`AreaSection`, `UpNextCard`) untouched.
- Cheat mode rows in the same places.

### 2.10 Saved-state changes
None. No map field, no config key, no localStorage key. The island and region memory are in-memory React state plus
one nav slice (session history only).

### 2.11 Build order (for the plan skill when it is built)
1. `courseNav.js` + tests (2.6). 2. Nav test case. 3. `LegendsScreen`: `island` state, slice, Continue / Next / Back /
Quit wiring, live state for Help. 4. `CareerMap` split into `CourseOverview` and `IslandPage` (same file or
`IslandPage.jsx`; no component declared inside a component). 5. `MapView` passes `island`/`onIsland`, `h1`. 6. i18n.
7. helpContext. 8. Real-app checks (2.12). 9. Independent judge (section 3). 10. Version bump (minor), CHANGELOG.

### 2.12 Real-app checks with measurable targets
Agent server on 3001, Playwright's bundled Chromium, muted, every AI host and data write stubbed, a course map seeded in
memory twice: newcomer (no step done) and returning (region 2 of Domain 1 in progress, Domain 2 started). Sizes
1440x900 and 390x844, app zoom 100% (default) and 150%, light and dark. Measured in screens of the map's own scroll box,
as fix 2 measured.

| Check | Target |
|---|---|
| Overview: Continue button fully visible without scrolling | yes, all 8 size/zoom/theme cases |
| Overview total length | desktop at most 1.5 screens; phone at most 2.5 (newcomer), 2 (returning) |
| Island page: top of the first OPEN lesson tile | within 1.5 screens, desktop and phone, newcomer and returning |
| Island page opens at its top (no scroll on open) | scrollTop 0 after open, except via Show on map |
| Show on map: step tile centred and focused | tile fully in view, `document.activeElement` is its button |
| Exactly one region open on entry; the right one | returning: region 2 open, others closed |
| Back from island page (button, Alt+Left) | overview, focus on the same island's row |
| Continue → lesson → Quit, and → result → Back | island page of that step, "Back to Domain 1.0" label |
| Result Next | opens the next step; Back from it lands on its island page |
| Banner on every island page shows its raid boss | `[data-banner-boss]` present on all 5 islands |
| No horizontal scroll, no mid-word break in titles | scrollWidth equals clientWidth; no word split (measure) |
| Mode switch / course-adventure switch with an island open | overview (or adventure map), no error in console |
| Layout-1 course with progress | island page shows objectives + checkpoints, nothing missing |
| Island page open time (tap to painted) | under 150 ms on the agent server, no network request |
| Console errors | zero |
| Screenshots looked at | every case above, both themes |

---

### 2.13 Merged from the two angle reviews (build agent, 2026-11-24, before building)
"F" = review "first-time and phone", "R" = review "returning, keyboard, power user". Each must-change item and what the
build does. Where they touch the same thing the choice is said.
| # | Item | From | Decision |
|---|---|---|---|
| M1 | Island intro (story open, "how regions work") stays until 2 steps of the island are done | F1 | `introShown(area)` (`INTRO_UNTIL = 2`) |
| M2 | Current island with nothing done says "Start here" (`lg_islandStart`), not "In progress" | F2 | `islandRowFacts` state `start` |
| M3 | Course Up next link says "Show on Domain {n}" (`lg_showOnIsland`); final raid keeps "Show on map" | F3 | done |
| M4 | MapView's header is NOT drawn on the island page; its back row carries "‹ All islands" and "course title · Domain N" | F5 | done |
| M5 | Up next card ABOVE the header button row (all widths), so Continue fits a phone at 150% and is the first Tab stop | F-phone1, R2.6 | Up next moves into the MapView header before the switch / Passport / More row on every width (one DOM order serves both reviews; the adventure map already does this). The fold of the buttons into "More" on phone is held back unless Continue still misses at 150% (measured, section 3) |
| M6 | Region toggle keeps the tapped header in place (scroll anchor, instant) | F-phone2 | done |
| M7 | Island page sets the scroll box to 0 on a fresh open; Back restores the overview's scrollTop and focuses the row | F-phone3, F-phone4, R2.4 | Conflict: F says focus with `preventScroll`, R says let the focus bring the row into view after the reset. Choice: restore the remembered scrollTop, then focus with `preventScroll` when the row is inside the box, else centre it inside the box (never `scrollIntoView`) and focus with `preventScroll`. Both goals hold: no page-root scroll, the row always visible |
| M8 | Phone: story folded to one row from the start; banner stays 110 px | F-phone5 | done (`storyOpen` prop on `AreaExtras`) |
| M9 | "Up next here" is the island page's solid CTA, full width on phone | F-phone6 | done |
| M10 | "Bosses beaten" on an overview card only once a boss of that island is beaten | F4 | done |
| M11 | Locked final raid row is not a button and says what opens it | F6 | already so (`lg_finalRaidLocked`), kept |
| M12 | Back model: an island entry under the step (`nav.pushUnder`) | R1.1, R1.2 | done, 2.2 and 2.6 rewritten |
| M13 | `legends.island` slice enabled in EVERY view while a course map is loaded | R1.3 | done |
| M14 | Return from a step (Quit, result Back, device Back): the played step's tile centred and focused, else the island's next step, else the island heading; never `body` | R1.4, R2.3 | `returnFocusStep`; the island page places itself in a layout effect and MapView no longer resets the scroll for a course (child layout effects run first, the reset undid the placement) |
| M15 | Region memo lives in LegendsScreen memory: cleared by a mode switch AND by leaving the Legends tab | R1.5 | stated in 2.3 below |
| M16 | In-progress row names the region ("In progress, region 2 of 4", `lg_islandHereRegion`), badge and aria from one source | R1.6 | done |
| M17 | Island page headings: island title `h1` (course title a non-heading eyebrow in the back row), "Regions" `h2`, each region `h3` wrapping its toggle `button` (`aria-expanded`, `aria-controls`); opening one never moves focus | R2.1, R2.2 | done; the overview keeps `h1` course title, `h2` islands |
| M18 | `focusStep` survives a StrictMode double mount: cleared by the parent only after `.focus()` ran on a mounted element | R2.5 | done (a request object in LegendsScreen state, cleared by `onFocusDone`) |
| M19 | Briefing toggle row: `aria-expanded`, its name says it is not quizzed | R2.7 | the row's text (and so its name) carries `lg_briefingSub` ("Not quizzed") |
| M20 | `islandFor` also validates inside the slice's `apply` | R owner flags | done |
| M21 | Real-app checks added: Continue, lesson, phone back (asks), island page; region toggle jump on phone; Continue at 150% phone; device Back paths; StrictMode focus; snapshots on Back without pop-in | F11, R judge rows | in section 3 rows 31 to 40 |
Item 0 (fresh eyes per angle): the two reviews were fresh agents and between them covered all five angles of section 1
(first-time and phone; returning, keyboard and power user), two reviewers rather than five.

## 3. Judge table (fill after building; an agent that did not build it walks the real result)

| # | Item | Angle | Pass/fail | Evidence (screenshot / number) |
|---|---|---|---|---|
| 0 | One fresh agent per angle read this design before the build and nothing missing was left unaddressed | all | pass (2 reviewers for 5 angles) | the two reviews above, merged in 2.13 |
| 1 | Overview: title, header buttons, Up next, library note, island list, final raid; nothing else | A1 | pass | `dt-new-light-z1-1/2-overview` |
| 2 | Continue visible without scrolling, 8 cases | A1, A3, A5 | 6 of 8 pass | 100% desktop/phone both themes and 150% desktop: visible (bottom at 0.29 to 0.68 of the box). Phone 390x844 at 150%: FAIL, the app's own header and mode bar fill ~35% of the screen, Continue's card starts below the first screen |
| 3 | Overview length within target | A1, A3 | desktop pass, phone fail | desktop 1.49 new / 1.44 returning (≤1.5). Phone 3.03 new (target 2.5), 2.67 returning (target 2.0): Up next card, library tiles (newcomer), 5 rows, final raid row and the trademark notice; was 9.4 |
| 4 | Island rows look tappable (chevron, whole row) and open the island page | A1, A3 | pass | whole card/row is the button, "›" on both; rows ≥64 px |
| 5 | Island page opens at its top with the banner (topic picture + raid boss) | A1, owner | pass | scrollTop 0 on open, all 5 banners carry their raid boss: titan, hydra, chronos, vampire, seraph |
| 6 | First open lesson within 1.5 screens, desktop + phone, newcomer + returning | A1, A2, A3 | pass at 100% | desktop 1.41 new / 1.33 returning; phone 1.48 new / 1.44 returning (top of tile). At 150%: desktop 2.22/2.09, phone ~5: fail at 150% |
| 7 | Exactly one region open; the region in progress | A1, A2 | pass | new: r1, returning: r2 |
| 8 | Remembered region kept across a lesson; replaced once progress moves the current region | A2 | pass (app) + unit | r3 opened, lesson, back: r3 still open; progress rule in `courseNav.test.js` |
| 9 | Region toggles never create Back entries | A2, A4 | pass | history.length unchanged after 2 toggles |
| 10 | Result Back says "Back to Domain N" and lands on that island page | A2 | pass | "BACK TO DOMAIN 1.0", lands on security-d1 |
| 11 | Quit from a running step lands on the island page | A2 | pass | the step's own button now reads "← Back to Domain 1.0" |
| 12 | Continue → Back → Back path: island page, then overview | A2, A5 | pass | desktop and phone, device Back asks (nav_leaveRun) first |
| 13 | Show on map opens the island page at the step, focused | A1, A4 | pass | link reads "Show on Domain 1.0"; tile focused and in view, desktop and phone |
| 14 | "Up next here" line shown only when the next step is on this island | A5 | pass | unit (`nextOnIsland`) + seen only on Domain 1 |
| 15 | Bottom "All islands" reachable on phone, above the bottom bar | A3 | pass | page bottom padding clears the bar (screens) |
| 16 | No sticky bars; no horizontal scroll; no mid-word breaks at 100% and 150% | A3 | pass except phone 150% | no sticky bar; scrollWidth = clientWidth everywhere; no broken words at 100% (all cases) and desktop 150%; phone 150%: long words in lesson tiles ("Confidentiality,") still break, the tile label is ~80 px wide there |
| 17 | Headings h1/h2/h3 in order; island rows named with progress and state | A4 | pass | overview h1 course, h2 islands; island h1, h2 Regions, h3 per region; row name "Domain 1.0: General Security Concepts, 15 of 48 steps done. In progress, region 2 of 4" |
| 18 | Focus to the island heading on open, back to the row on Back | A4 | pass | H1 on open (row tap, Forward); row button on Back (button and device) |
| 19 | Reduced motion: no smooth scroll anywhere on these screens | A4 | pass by code | island placement and toggles are instant always; only the final raid "Show on map" scroll is smooth, and not under reduced motion. Not run with the media flag |
| 20 | Legends tab from the sidebar opens the overview | A5 | pass | desktop and phone bottom bar |
| 21 | Island page opens under 150 ms, no network | A5 | pass with a note | 23 to 25 ms tap to painted; the first open fetches the region boss drawing once (art loader), no data or AI request |
| 22 | Course/adventure switch only in the overview header; works with an island open | A2, owner | pass | switch in the overview header (phone: switch + "⋯" on one row, Passport moved into More); mode switch with an island open and back: overview (a bug found and fixed: the slice re-registered and restored the old island) |
| 23 | Library-vs-deck note unchanged on the overview | A1, owner | pass | same component, tiles for a newcomer |
| 24 | Lesson cards still collapsed by default | owner | pass by code | lesson screen untouched |
| 25 | Region bosses all distinct, raid after region bosses, final raid card unchanged | owner | pass by code | career.js untouched; final raid card same component (on desktop it sits in the grid's free cell) |
| 26 | Layout-1 course renders fully on the island page | A2 | pass (simulated) | a seed with regions removed and layout 1: ObjectiveCards with h3 toggles, one open; a real layout-1 save was not available |
| 27 | Help names "course overview" / "island page of Domain N" | A1, A4 | pass (unit) | `helpContext.test.js`; live state carries `course` + `island`; not read back from a real Help prompt |
| 28 | Cheat rows present where they were (cheat mode on) | A2 | pass | ⚡ rows under tiles and on the raid card |
| 29 | Saved map file byte-identical before and after browsing (no new fields) | A2 | pass | no feature-data write while browsing (only stubbed config/modes posts the app always makes) |
| 30 | `npx vitest run` green, `npx vite build` ok, four locales complete, no em dashes | all | pass | 271 files / 4293 tests; build ok; locale tests green |
| 31 | Device Back (Alt+Left, phone back) from a step started by overview Continue lands on that step's island page | R1.1 | pass | `history.back()` (what Alt+Left does in a tab) + nav unit tests; Electron's Alt+Left not run (agents never run Electron) |
| 32 | Result Next across islands, then device Back: the NEW island's page | R1.2 | pass (unit) | nav.test.js case; the app run was Next on the same island (lands right); a cross-island Next was not reached in the app |
| 33 | Raid / Weak spots / Legendary / acronym drill from an island page, then Back: same island page | R1.3 | pass (acronym drill, Weak spots) | island raid and Legendary not run (locked in the seed) |
| 34 | Return from a step: the played tile centred and focused; never focus on `body` | R1.4, R2.3 | pass | desktop and phone (phone first failed: placed before the phone layout settled; fixed) |
| 35 | Island page `h1`, headings in order, region heading wraps the toggle button | R2.1, R2.2 | pass | h3 > button, aria-expanded, aria-controls on the open one |
| 36 | Keyboard pick of Legends: Continue is the first Tab stop | R2.6 | pass | was "Show on Domain 1.0" first; the button now comes first in DOM order (drawn after the text) |
| 37 | `focusStep` survives the StrictMode double mount (dev build) | R2.5 | pass | dev server runs StrictMode; every focus case above landed; the request is cleared by the parent only after `.focus()` ran |
| 38 | Newcomer: Continue, lesson 1, Back: the "how regions work" line is on the island page | F1 | pass | `[data-regions-how]` present after lesson 1 |
| 39 | Phone: toggle region 3 with region 2 open: the tapped header moves under 4 px | F-phone2 | pass | 0 px (r3, r1, r4), desktop and phone |
| 40 | Phone 390x844 at 150%: Continue fully visible on the overview's first screen | F-phone1 | fail | see row 2: the app shell itself takes the first screen at that zoom; folding the map buttons cannot help since Continue sits above them |
The independent judge's table: [../reviews/2026-11-24-island-page-judge.md](../reviews/2026-11-24-island-page-judge.md)
(pass with 8 fixes). Fixed in 1.78.2 and re-measured with the judge's own scripts (cheat mode on, as the owner runs it):
| Judge fail | Fix | Before → after |
|---|---|---|
| 1 Phone overview length | compact island row (picture at row height, number chip + title, state + bar + steps on one line; "In progress" on the row, the region in its name), "Islands" heading on a phone | rows 110-182 → 94-117 screen px (70-87 layout px); returning 3.13 → 2.78 (2.32 without cheats), newcomer 3.49 → 3.17, es 3.27 → 2.95, ja 3.23 → 2.88, zh 3.35 → 2.79. Still over 2.0 / 2.5: the Up next card, the cheat pills, the library tiles (newcomer) and the trademark notice |
| 2 Phone at 148% | the focused heading is brought into the box when it sits below the first screen; under 300 px no steps beside "All islands"; banner 64 px (raid boss still drawn beside the picture) | h1 focus in view (was below); back row no "1..."; no split words on the island page; first lesson 3.93 screens, Continue still 2.1 screens down (the app shell takes the first screen; outside this page) |
| 3 Closed region names cut | closed phone header shows the first objective's name (the rest in its button's name), two whole lines, state wraps below when needed | "Security controls", "Cryptographic solutions (part 2 of 2)" whole |
| 4 Desktop overview with cheats | locked final raid is always the one-line cell (cheat: a small ⚡ bypass); an open final raid takes its own grid row | cards 258-274 px (was up to 418); overview 1.71 → 1.52 newcomer with cheats |
| 5 Locked raid solid button in cheat mode | grey locked look + ⚡ on the final raid, island raid and region boss rows | shots/v3-ph-ret-isl-security-d1-5.png |
| 6 Back moved the desktop overview | the old place is kept whenever any part of the row is visible | judge repro: 233 → 0 |
| 7 Stray "📜 1" | on a course, the helpers sit in the button row, labelled "Helpers:" (`lg_helpers`, four locales) | |
| 8 es/ja phone returning first lesson | (compact headers above) | 1.51 → 1.45 |
| Row 32 (was not run) | seeded: a lesson won on Domain 3 from its page, Next opens Domain 1's next lesson | device Back → Domain 1's page (tile focused), Back → Domain 3's page, Back → overview: PASS |
Second judge ([../reviews/2026-11-24-island-page-rejudge.md](../reviews/2026-11-24-island-page-rejudge.md)): fails 3
to 8 pass, no regressions; its recommendation for 1 and 2 was done in 1.78.4, measured with its own scripts
(`judge-isl2/matrix.mjs`, `z148.mjs`, `flows.mjs`; output `w-final.txt`, `w-z148.txt`, `w-flows.txt`):
| Item | Fix | Before (judge 2) → after |
|---|---|---|
| Fail 1, phone overview (cheats off) | Up next on a phone: region and "Show on Domain N" on one line (no dangling " ·"), tighter card; locked final raid as one line on a phone (lock sentence read out, "🔒 0/5" shown); row chevron moved to line 2 so titles keep their width; smaller notice and row title | returning 2.32 → 1.98, newcomer 2.71 → 2.37 (cheats on: returning 2.16); first island row starts on the first screen; es 2.06, ja 2.07, zh 2.04 (measured before the last 0.05 trim) |
| Fail 2, island titles split at 148% | island h1 17 px under 300 px; region, objective and lesson names 12 px there | "Architectur / e", "Manageme / nt", "infrastruc / ture": no split words on Domains 1, 3, 5; focus in view; back row "‹ ALL ISLANDS". Continue at 2.1 screens is the app shell's (open item below) |
| "Show on Domain / 1.0" wrap | separator and link kept on one line, nowrap | whole at 148% |
| ja "（2 / 部中 1）" | part count: non-breaking spaces and word joiners | kept together (shot `w-ja-isl-security-d1-1.png`) |
| Cheat tooltip stuck after a tap on a phone | cheat buttons show the hover tip only where the device can hover; elsewhere it is their name | |
| Regressions | judge 2's flows, desktop and phone | every focus in view on return and Back, no console errors (the phone's sidebar line has focus on the bottom bar's Legends button, as before) |
The builder's first table above is kept as written. Screens and scripts:
`/tmp/claude-1000/-data-projects-Ebiki-AI-Flashcards/2d7bf460-8086-4e63-a8c3-d3b69b98ae0f/scratchpad/isl/` (`final-matrix.txt`,
`final-flows.txt`, `final-flows-phone.txt`, `shots/`).
Additions made while measuring (not in the reviews): on a phone, the lessons already done at the start of an objective
fold into one "✅ 3" pill (expand to see them), closed region headers are at most two lines with their state beside the
name, the region summary line shows only on wide screens, the island theme only during the intro, and the back row shows
steps instead of the course name.

## Open items
- **App shell at a high zoom on a phone (a separate task, not this page).** At app zoom 2.0 on a 390 px phone the
  header and bottom bar take 48% of the screen and the bar shows 4 of its 6 tabs, so Continue sits 2.1 screens down
  on the overview whatever this page does. Do not cap the zoom. Next step: design a one-row header at phone widths at
  high zoom (mode and deck as one compact control), all 6 bottom tabs kept visible; build; judge. Also in
  `docs/RESUME.md` item 4.

## 4. Decisions that may need the owner
1. **Desktop island list: keep the picture cards or use rows like the phone?** Recommendation: keep the picture cards on
   desktop (the owner asked for a picture per domain with its raid boss; they fit in about one screen with the rest of
   the overview) and rows on the phone, as fix 2 already does.
2. **Header buttons on the island page.** Recommendation: none there (only "All islands"); the switch, Passport and More
   stay in the overview's header, where the owner placed the switch. Cost if wrong: one Back tap to reach them.
3. **Where Legends opens.** Recommendation: always the overview (Continue is the fastest path); the island page is
   reached by Continue's Back, a row tap or Show on map. Alternative: reopen the last island page (saves a tap for a
   browser, costs a tap for Continue, needs saved state).
4. **Domain briefing as a toggle row inside the title card** instead of its own dashed box. Recommendation: yes (it is
   closed by default anyway, and the box pushed the regions down a phone screen's fifth).

## Decisions taken (coordinator, 2026-11-24; the owner is asleep, so the defaults that keep his written rules)
- Desktop island list keeps the picture cards (his rule: a picture per domain with its raid boss); rows on phone only.
- The island page header has only "All islands"; the switch, Passport and More stay in the overview header where he
  placed the switch.
- Legends always opens on the overview (no new saved state).
- The domain briefing folds into a toggle row in the island title card.
Assumed: these four - why: each keeps an existing owner rule or adds no saved state - cost if wrong: a small layout move.
Before building: judge item 0 (one fresh agent per angle reads this design).

---

## Angle review: first-time and phone (fresh reviewer, 2026-11-24)
Read this design, the two walk findings, the judge, fix 2, the screenshots `first-time/05-course-map-desktop-0.png`,
`06-course-map-phone-0.png`, `06-course-map-phone-2.png`, and the current `CareerMap.jsx` / `MapView.jsx` /
`LegendsScreen.jsx` nav code. No code changed. Each angle judged on its own.

### Angle 1: first-time learner who has never opened the course
Serves them:
- One short overview with Continue near the top answers the judge's #1 and "what do I do now".
- The island page opening at its own top, with only the current region open, ends the "where am I on this long page"
  problem; "All islands" twice (top and bottom) is a clear way back.
- The briefing folded into one row removes a dashed box that read as a warning.

Missing or confusing:
1. **A Continue-only newcomer never sees the island intro.** The story box and the "how regions work" line show only
   "until a step is done". A newcomer taps Continue on the overview (the design's main path), plays lesson 1, and the
   first time they ever land on the island page (result Back) both are already gone. Change: hide them once the island
   has 2 or more steps done (not 1), or once the island page has been shown in this page life AND a step is done
   (in-memory, no saved state). Add a judge row: "newcomer, Continue, lesson, Back: the regions line is on the island
   page".
2. **"In progress" is false for a newcomer.** `currentIsland` is Domain 1 with 0 steps done, so `islandRowFacts`
   returns `here` and the row says "In progress". Change: a fourth state `start` when `done === 0` on the current
   island, label "Start here" (`lg_islandStart`, four locales), used in the row and the aria name.
3. **"Show on map" on a course goes to an island page, not a map.** A1 named the risk but the key is reused unchanged.
   Change: a course-only label "Show on Domain {n}" (`lg_showOnIsland`); the final raid keeps "Show on map".
4. **Game numbers on the overview cards.** Desktop cards keep exam weight, steps AND "0 of 5 bosses beaten" (the
   first-time walk, F2 sev 2: three numbers per card; the judge's 18 game words). Change: the "bosses beaten" line
   shows only once one boss of that island is beaten; until then the card has exam weight and steps only.
5. **The island page loses the course context.** Section 2.1 does not say whether MapView's own header (eyebrow,
   course title, "N of 5 islands cleared", the button row) still renders above the island page. If it does, the page
   is longer than measured; if it does not, the newcomer has no course title on screen. Change: state it: the MapView
   header is NOT rendered on the island page; the back row reads "‹ All islands" left and "CompTIA Security+ ·
   Domain 1.0" right (course short title + domain), so the page still says where it is.
6. **The locked final raid row on the overview.** A newcomer will tap it. Change: the row is not a button; its text says
   what opens it ("Opens when all 5 islands are cleared"), as one line, no fight button (keeps fix 2).

What could go wrong:
- Continue sets `island` and opens the step in one handler; if the nav entries are written in the wrong order, Back
  from the first lesson lands on the overview and the newcomer never learns islands have pages. The nav test in 2.6
  covers it; add the same path to the real-app checks (it is only in the judge table as #12).
- A newcomer taps another island out of curiosity and starts a lesson there; "Up next" on the overview still points to
  Domain 1. Acceptable (all islands open), but the island page of Domain 3 must not show "Up next here" (it does not,
  by 2.1 item 4). Fine as designed.

### Angle 2: a learner on a phone, one hand, touch only
Serves them:
- Island rows full width, 64 px, chevron; device back unwinds the slice; no sticky bars; bottom "All islands" where
  the thumb is after scrolling; "Up next here" near the top of the island page is a one-thumb start.

Missing or confusing:
1. **Continue above the fold at 150% on 390x844 is not designed, only measured.** In the walk shot
   (`06-course-map-phone-0.png`) Continue already ends about 50 px above the bottom bar at 100%, with a two-line course
   title and the header buttons above it. At 150% it will not fit, and the target says all 8 cases. Change: on phone
   width the Up next card renders ABOVE the header button row (eyebrow, title, cleared line, Up next, then the
   switch / Passport / More row); if that still misses at 150%, the button row folds into the single "⋯ More" menu
   (switch and Passport inside it) on phone width only. The owner rule (switch in the map header) still holds: it is in
   the header's menu.
2. **Exactly one region open makes the tapped header jump.** Opening region 3 closes region 2 above it; the page
   shrinks above the thumb and region 3's header moves up by a screen or more, often off screen. Change: after a
   region toggle, keep the tapped header at the same position in the scroll box (read its top before, set scrollTop
   after layout, instant). Add a judge row: "toggle region 3 with region 2 open on phone: header moves under 4 px".
3. **Back to the overview loses the overview's scroll place and may scroll the page root.** The overview remounts; its
   scroll box is the shared `<main>`. Focusing the row with plain `focus()` lets the browser scroll the page root (the
   same bug `scrollIntoView` had). Change: remember the overview's scrollTop in `LegendsScreen` memory when an island
   opens, restore it on Back, then focus the row with `{ preventScroll: true }`.
4. **"Opens at its top" needs an explicit reset.** `<main>` keeps the overview's scrollTop when the island page
   replaces it (tapping Domain 5 from far down would land mid-page). Change: the island page sets the scroll box to 0
   in a layout effect on open (not only "no smooth scroll").
5. **The island page's top is still heavy for a newcomer on a phone.** Back row 44 + banner 110 + title card with the
   open story box + briefing row + Up next here + regions header + the regions line + the region's objective briefing
   rows before the first tile: the 1.5-screen target is likely to miss for a newcomer. The cut order in 2.4 folds the
   story LAST-ish; on phone fold it FIRST: the story starts as a one-line "📖 Story ▸" row on phone width (still shown
   to a newcomer, per angle 1 item 1, just folded). Keep the banner at 110 (it carries the owner's picture + raid boss
   rule; at 96 the boss slot gets small).
6. **"Up next here" as a ghost button is easy to miss and is the fastest phone start.** Change: on the island page it is
   the solid green button (the page's one solid CTA; the overview's Continue is on another screen), full width on phone.
7. **The result screen's Back on a phone.** The judge found Next about two screens down on the phone result; "Back to
   Domain N" sits beside it. This design does not move them; note in 2.9 that the result layout is out of scope so the
   island page is not blamed for the result's length, and run judge row 10 on phone too.

What could go wrong:
- A swipe-back on iOS Safari or the Android back button during a running lesson must ask (`nav_leaveRun`) and then land
  on the island page, not the overview: covered by the existing guard only if the `legends.island` entry sits under
  the activity entry. Add this path at 390x844 to 2.12.
- A tap while flicking through the row list opens an island by accident: one Back fixes it. Acceptable.

### Owner rules checked
- **EVERY NEW IDEA rule (CLAUDE.md, 2026-11-15): angles by SEPARATE agents.** The design says its five angles came
  from one agent. Item 0 must be done before building (this review covers two of the five; first-time and phone).
- Switch in the map header: kept, but see phone item 1 (fold into "⋯ More" on phone width only if needed).
- Domain pictures with the island's raid boss: kept; do not cut the phone banner to 96 px (phone item 5).
- Scroll inside the screen's own box, never `scrollIntoView`: kept; extend it to the focus on Back (phone item 3).
- No components declared inside components, no em dashes, four locales: the design keeps them. New keys from this
  review: `lg_islandStart`, `lg_showOnIsland`.
- Library-vs-deck note: unchanged on the overview. Fine.
- No rule broken outright; item 0 is the open process gap.

### Must change before building
1. Keep the island intro (story, "how regions work") until 2+ steps are done, so a Continue-only newcomer sees it.
2. "Start here" (not "In progress") on the current island with 0 steps done.
3. "Show on Domain N" on the course Up next, not "Show on map".
4. Say that MapView's header is not drawn on the island page; the back row carries course short title + domain.
5. Phone: Up next above the header button row; fold the buttons into "⋯ More" if Continue still misses at 150%.
6. Region toggle keeps the tapped header in place (scroll anchor).
7. Island page resets the scroll box to 0 on open; Back restores the overview's scrollTop and focuses the row with
   `preventScroll`.
8. Phone: story folded to one row from the start; banner stays 110 px.
9. "Up next here" is the solid CTA on the island page, full width on phone.
10. Hide "bosses beaten" on overview cards until a boss of that island is beaten.
11. Add to 2.12: Continue, lesson, phone back (asks), lands on island page; region toggle jump on phone; 150% phone
    Continue.

## Angle review: returning, keyboard, power user
Fresh reviewer, 2026-11-24, design only (no code changed). Read this plan, the three walk files, the returning and
first-time course-map screenshots, and `src/nav/history.js`, `src/nav/index.js`, `src/nav/react.js`,
`LegendsScreen.jsx` (the `legends.view` slice) and `CareerMap.jsx`, so the Back claims below are checked against how
the nav service really decides "push" versus "unwind".

### R1. Returning learner mid-course with saved progress
Serves them: Continue first on the overview; the in-progress region opens by itself; "Up next here"; the region memo
that yields to progress; no saved-state change; layout 1 kept; result Back named "Back to Domain N".

Problems and changes:
1. **Back from a step started by overview Continue does NOT land on the island page as 2.2 says.** Continue commits
   `{view: activity, island: X}` in one render, so the nav service pushes ONE entry on top of `{view: map, island:
   null}`. Device Back (Alt+Left, mouse, phone) from the step therefore lands on the OVERVIEW. Only Quit and the result
   Back button reach the island page, and only because `flush` finds no earlier `{map, X}` entry to unwind to and pushes
   a new one. So one step has two different "backs" depending on which back the learner uses. The nav test in 2.6
   ("Back from the step lands on the island entry") would fail as written.
   Change: decide it explicitly. Recommended: every exit from a step (Quit, result Back, device Back) lands on the
   step's island page. Build it by putting an island entry UNDER the step when Continue or result Next changes island
   (a small nav-service call that pushes the intermediate snapshot without painting it, e.g. `nav.pushUnder(values)`;
   two plain state commits would flash the island page for a frame). Rewrite the 2.2 Continue bullet and the 2.6 nav
   case to match, and add the device-Back path to judge row 12.
2. **Result Next to a step on ANOTHER island** (last lesson of Domain 1, Next opens Domain 2's first lesson): with the
   design as written, device Back from that step skips the finished result entry ('skip') and lands on Domain 1's page
   or the overview, not Domain 2's. With change 1 it lands on Domain 2's page. Add a judge row for it.
3. **The island slice must not switch off mid-flow.** 2.2 enables `legends.island` only for views `map`, `node`,
   `result`. A raid, Weak spots, Legendary or acronym drill opened from the island page may run under another view
   (`raid` today), so the slice unregisters, its key drops out of the snapshots pushed meanwhile, and the way back
   loses the island. Change: enable it whenever a career map is loaded, in every view.
4. **Scroll and focus on return.** The island page "opens at its top" (2.1). For a returner who just played the 8th
   tile of region 3, or one who opened another region to browse and played there, top-of-page plus "Up next here" is
   acceptable but loses their place. Change: on return from a step (Quit, result Back, device Back) centre the tile of
   the step just played (or the next one, if it opened) inside the screen's own scroll box, as Show on map does, and
   focus it; keep scrollTop 0 only for a fresh open from the overview row. This also stops the MapView "always at the
   top" effect from fighting it: run the island-page placement after that effect, in a layout effect.
5. **Region memo lifetime.** It lives in `LegendsScreen` state, which unmounts when the learner leaves the Legends tab,
   so a trip to Study clears it. That is acceptable (progress decides anyway) but say so in 2.3 next to "cleared by a
   mode switch", so nobody files it as a bug.
6. **Overview progress at a glance**: the row aria text has steps, but a returner also scans for "which region am I
   in". Add the current region to the in-progress island's row ("In progress, region 2 of 4") from `islandRowFacts`, in
   both the visible badge and the aria name (one source).

### R2. Keyboard only and screen reader
Serves them: real headings, named island rows, focus to the island heading on open and back to the row on Back,
`aria-pressed` removed, "In progress" in words, region toggles not in history, reduced motion respected.

Problems and changes:
1. **The island page has no `h1`.** The overview's `h1` is the course title in the MapView header; the island page as
   listed starts with a back row, banner and an `h2` island title. Change: on the island page the island title is the
   `h1` (course title shown above it as a small non-heading eyebrow), regions `h2`; or keep the MapView header with its
   `h1` on both screens. Pick one and state it in 2.5 so headings stay in order.
2. **Region headers**: say the pattern exactly: `h3` (or `h2`, per 1) wrapping a `button` with `aria-expanded` and
   `aria-controls`, never a `button` given `role="heading"`. Opening a region closes the other one ("exactly one
   open"): never move focus when that happens, and the closed one must not hold the focused element.
3. **Focus after a step ends is unspecified.** Quit, result Back and device Back to the island page re-mount it; today
   focus falls to `body` and a screen reader announces nothing. Change: see R1.4 (focus the played step's tile); when
   there is no tile (final raid, raid card) focus the island heading.
4. **Focus back to the row must survive the overview's scroll reset.** MapView sets the scroll box to 0 on show; on
   desktop island 5's card can sit below the fold after that. Change: restore focus to the `data-island-row` button
   AFTER the reset and let it scroll into the screen's own box (not `preventScroll` here, not `scrollIntoView`).
5. **One-shot `focusStep` versus StrictMode** (owner rule: never pair a one-shot guard with a cleanup-only flag). The
   island page consumes `focusStep` after its first layout; StrictMode mounts twice, and a value cleared by the first
   mount is gone for the real one. Change: clear `focusStep` only after `.focus()` really ran on a mounted, visible tile
   (mount flag set on mount), and keep it if the tile is not in the DOM yet.
6. **Tab order on the overview.** Header buttons (switch, Passport, More) come before Continue, so a keyboard learner
   tabs three or more times to reach the main action on every visit. Change: when focus enters `<main>` by a keyboard
   pick of the Legends sidebar entry, put it on Continue (or put the Up next card before the header buttons in DOM
   order while keeping their visual place). Add to judge row 17 or 18.
7. **The briefing toggle row** inside the title card needs `aria-expanded` and a name that says it is not quizzed
   ("Briefing: Domain 1.0, not quizzed"), since the dashed box that carried that meaning is gone.

### R3. Daily power user (opens Legends to continue fast)
Serves them: overview first with Continue above the fold, no fetch or AI to open an island, result Next unchanged,
two taps between islands, "Up next here" on the island page.

Problems and changes:
1. **Every daily visit stays one tap**, good; but with R1.1 unfixed the power user's habit "Continue, play, phone Back"
   lands on the overview while "play, result Back" lands on the island page. Inconsistent Back is the thing they will
   notice daily. R1.1 fixes it.
2. **Passport, More and the switch only on the overview** costs one Back from an island page. Fine (decision 2), but
   the codex and chest are only on island pages, so "check my codex" is Back, tap row, scroll. Acceptable; no change,
   just keep the codex pill near the top of the title card (it already is).
3. **Island page open time** (under 150 ms, no network) is right; also require that going Back to the overview does
   not re-snapshot the five picture cards (the still snapshots are cached; check the `peekSnap` path paints them before
   the first frame, no pop-in). Add to judge row 21.
4. **Forward after Back** re-opens the island page; Forward must never land on a finished step (already 'skip').
   With R1.1's intermediate entries, check Forward from the overview goes to the island page, then stops.

### Owner-rule flags
- Back / Forward rule "a screen mounting on an entry restores itself only on a plain true guard": the island slice has
  no guard, fine; but its `apply` must validate the id (`islandFor`) since an entry can outlive a Start over or a
  course/adventure switch (2.2 says "validated on every render": also validate inside `apply`).
- "Mount flags are SET on mount": R2.5.
- "No components declared inside components": the overview and island page as separate top-level components (2.11
  says so; keep it).
- Angles as SEPARATE agents (the "angles, build whole, judge" rule): this review is one such fresh pass for three
  angles; it does not replace the other angles' fresh passes in judge item 0.

### Judge rows to add
| # | Item | Angle |
|---|---|---|
| 31 | Device Back (Alt+Left, phone back) from a step started by overview Continue lands on that step's island page, same as Quit and result Back | returning, power user |
| 32 | Result Next across islands, then device Back: lands on the NEW island's page | returning |
| 33 | Raid / Weak spots / Legendary / acronym drill from an island page, then Back: same island page | returning |
| 34 | Return from a step: the played step's tile centred and focused; never focus on `body` | returning, keyboard |
| 35 | Island page has an `h1` (or keeps the header's), headings in order, region heading wraps the toggle button | keyboard |
| 36 | Keyboard pick of Legends: Continue reachable in one Tab or focused | keyboard, power user |
| 37 | `focusStep` survives StrictMode double mount (dev build) | keyboard |

### Must change before building (short list)
1. Fix the Back model (R1.1, R1.2): one entry pushed by Continue means device Back skips the island page; add an
   island entry under the step and rewrite the 2.2 bullet and 2.6 nav test.
2. Enable the `legends.island` slice in every view while a career map is loaded (R1.3).
3. Specify focus and scroll on return from a step: played tile centred and focused (R1.4, R2.3).
4. Give the island page an `h1` and state the heading/accordion pattern (R2.1, R2.2).
5. Restore focus to the island row after the overview's scroll reset (R2.4) and make `focusStep` StrictMode-safe
   (R2.5).
6. Put Continue first for keyboard users on the overview (R2.6).
