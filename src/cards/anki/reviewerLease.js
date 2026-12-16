// One driver of Anki's review window at a time (card store Phase 3 review, 2026-12-16). The page records answers by
// driving Anki's reviewer through /api/anki (guiDeckReview, guiCurrentCard, guiAnswerCard...), a sequence of separate
// requests; the answer outbox's drain drives the same reviewer from the server. Interleaved, one side answers the card
// the other side brought up: a grade lands on the wrong card and a card is answered twice.
//   - Every reviewer request from the page TOUCHES the lease: it waits while the drain holds it, then marks the page
//     as driving for `holdMs` (a page sequence's requests come well inside that).
//   - The drain HOLDS the lease for its whole send: it starts only once the page has been quiet for `holdMs`, and
//     gives up (sends nothing this run) after `waitMs`.
// Pure of the server: time and sleep are injected (tested).

// AnkiConnect actions that move or answer through the reviewer, or rewrite a card's schedule.
const REVIEWER_ACTION = /^(gui(DeckReview|CurrentCard|ShowAnswer|ShowQuestion|AnswerCard|DeckBrowser|StartCardTimer)|answerCards|setDueDate|insertReviews|forgetCards|relearnCards)$/

export function drivesReviewer(bodyStr) {
  let req
  try { req = typeof bodyStr === 'string' ? JSON.parse(bodyStr) : bodyStr } catch { return false }
  const check = (r, depth) => {
    if (!r || typeof r !== 'object' || depth > 4) return false
    const action = typeof r.action === 'string' ? r.action : ''
    if (REVIEWER_ACTION.test(action)) return true
    if (action === 'multi' && Array.isArray(r.params?.actions)) return r.params.actions.some((a) => check(a, depth + 1))
    return false
  }
  return check(req, 0)
}

export function createReviewerLease({ now = () => Date.now(), sleep = (ms) => new Promise((r) => setTimeout(r, ms)), holdMs = 5000, waitMs = 60000, stepMs = 250 } = {}) {
  let pageUntil = 0
  let held = null // the drain's run, while it holds the lease
  return {
    // The page is about to drive the reviewer: wait out a drain send, then claim a short window.
    async pageTouch() {
      while (held) { try { await held } catch { /* its outcome is the drain's */ } }
      pageUntil = now() + holdMs
    },
    // The drain's send. Returns { ran: false } when the page kept driving the reviewer for `waitMs`.
    async drainRun(fn) {
      const giveUpAt = now() + waitMs
      while (held) { try { await held } catch { /* another drain run */ } }
      while (now() < pageUntil) {
        if (now() >= giveUpAt) return { ran: false }
        await sleep(Math.min(stepMs, Math.max(1, pageUntil - now())))
      }
      const run = (async () => fn())()
      held = run
      try { return { ran: true, value: await run } } finally { if (held === run) held = null }
    },
    pageBusy: () => now() < pageUntil || !!held,
  }
}
