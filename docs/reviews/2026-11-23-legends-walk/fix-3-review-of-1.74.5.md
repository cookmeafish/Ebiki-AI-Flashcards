# Review of 1.74.5 and what changed after it (2026-11-24)

An independent agent read commit 0613348 and drove it in the real app (agent server, bundled Chromium, stubbed AI and
writes, its harness in the session scratchpad `review/`). Verdict: no blockers; it worked on a phone boss fight with a
long note ("Not quite" stayed 12 px under the pinned arena through 9 s), the raid screen with Anki down (desktop,
phone, no-deck), and the course result's Next and Continue (after a replay).

| Finding | Severity | Done in 1.74.8 |
|---|---|---|
| Growth ABOVE the feedback (a taunt in the pinned arena) pushed Appeal/Continue below the window on desktop (33 px) | should-fix | The arena pins and the scroll box's content are observed too. Re-run 3 times: the box now ends inside the window (bottom 888 to 894 of 900). |
| "Anki is closed" claims more than the app knows (AnkiConnect missing, a dialog) | should-fix | Now "Anki isn't connected. Open Anki to fight a raid." in four locales. |
| "Open Anki and pick a deck" shown where the mode has a deck (codex, chest, deck picker, add tooltip) | nit | New `lg_noAnki` ("Anki isn't connected. Open Anki to add cards.") when the mode has a deck. |
| Next label had two icons; a screen reader read the book emoji | nit | Step labels take `{ icon: false }`; the Next/Continue text and the Up next aria-label use it. |
| Space, Shift+Space and dragging the scrollbar did not count as the learner scrolling | nit | Added (space key; a pointerdown on the scroll box itself). |
| A read failure hidden when setup is also missing | nit | Not changed (Try again retries the read). |

Not verified by anyone yet: the no-key self-grade box; a real raid with Anki open; real AI timing; zoom levels other
than the default; light theme for the boss fight.
