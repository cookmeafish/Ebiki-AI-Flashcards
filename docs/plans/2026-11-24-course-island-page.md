# Course island page: the course map becomes an overview, each island gets its own page (2026-11-24)

Status: DESIGN ONLY, nothing built. Related: [career mode](2026-11-14-career-mode.md),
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
  handler, so the step's entry already carries the island. Back from the step (or its Quit) returns to that island's
  page, a second Back to the overview. (A2, A5)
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
- Not saved to disk, not a nav entry, cleared by a mode switch. Saved-state changes: none.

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
- Nav: one `src/nav/nav.test.js` case with two slices (`legends.view`, `legends.island`) changed in one commit
  (Continue): Back from the step lands on the island entry, a second Back on the overview; a toggle change of a
  non-nav state pushes nothing.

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

## 3. Judge table (fill after building; an agent that did not build it walks the real result)

| # | Item | Angle | Pass/fail | Evidence (screenshot / number) |
|---|---|---|---|---|
| 0 | One fresh agent per angle read this design before the build and nothing missing was left unaddressed | all | | |
| 1 | Overview: title, header buttons, Up next, library note, island list, final raid; nothing else | A1 | | |
| 2 | Continue visible without scrolling, 8 cases | A1, A3, A5 | | |
| 3 | Overview length within target | A1, A3 | | |
| 4 | Island rows look tappable (chevron, whole row) and open the island page | A1, A3 | | |
| 5 | Island page opens at its top with the banner (topic picture + raid boss) | A1, owner | | |
| 6 | First open lesson within 1.5 screens, desktop + phone, newcomer + returning | A1, A2, A3 | | |
| 7 | Exactly one region open; the region in progress | A1, A2 | | |
| 8 | Remembered region kept across a lesson; replaced once progress moves the current region | A2 | | |
| 9 | Region toggles never create Back entries | A2, A4 | | |
| 10 | Result Back says "Back to Domain N" and lands on that island page | A2 | | |
| 11 | Quit from a running step lands on the island page | A2 | | |
| 12 | Continue → Back → Back path: island page, then overview | A2, A5 | | |
| 13 | Show on map opens the island page at the step, focused | A1, A4 | | |
| 14 | "Up next here" line shown only when the next step is on this island | A5 | | |
| 15 | Bottom "All islands" reachable on phone, above the bottom bar | A3 | | |
| 16 | No sticky bars; no horizontal scroll; no mid-word breaks at 100% and 150% | A3 | | |
| 17 | Headings h1/h2/h3 in order; island rows named with progress and state | A4 | | |
| 18 | Focus to the island heading on open, back to the row on Back | A4 | | |
| 19 | Reduced motion: no smooth scroll anywhere on these screens | A4 | | |
| 20 | Legends tab from the sidebar opens the overview | A5 | | |
| 21 | Island page opens under 150 ms, no network | A5 | | |
| 22 | Course/adventure switch only in the overview header; works with an island open | A2, owner | | |
| 23 | Library-vs-deck note unchanged on the overview | A1, owner | | |
| 24 | Lesson cards still collapsed by default | owner | | |
| 25 | Region bosses all distinct, raid after region bosses, final raid card unchanged | owner | | |
| 26 | Layout-1 course renders fully on the island page | A2 | | |
| 27 | Help names "course overview" / "island page of Domain N" | A1, A4 | | |
| 28 | Cheat rows present where they were (cheat mode on) | A2 | | |
| 29 | Saved map file byte-identical before and after browsing (no new fields) | A2 | | |
| 30 | `npx vitest run` green, `npx vite build` ok, four locales complete, no em dashes | all | | |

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
