// Recording answers in Anki: the ONE engine (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task C). Moved
// unchanged from index.js so the page (index.js, through /api/anki) and the server's outbox drain (straight to
// AnkiConnect) run the same at-most-once rules. Injected: `ask(action, params)` (the AnkiConnect call), `sleep`, and
// `revlogId(cs, n)` for the review-log rows the fallback paths write (the page keeps Date.now()+n; the outbox derives
// it from the item key). No window, storage or network of its own.
import { oneStepInterval } from '../contract.js'
import { compileQuery } from './query.js'

// ─── Recording ratings ───────────────────────────────────────────────────────
// Contract: recordRatings. The strategy, in order:
//  0. An earlier run's answer call that threw may have been RECORDED: Anki's review log decides.
//  1. PRIMARY: drive Anki's real reviewer. `answerCards` only works on the card at the TOP of the
//     scheduler queue ("not at top of queue" otherwise, e.g. for a brand-new card), so start a review
//     on the deck and answer each card the scheduler presents with our rating. Anki computes the
//     correct SM-2/FSRS interval for every rating.
//  2. FALLBACK per card the reviewer never presented: skip if Anki says it is not due (already
//     recorded); try answerCards; a NEW card gets an approximate first interval + revlog row; a REVIEW
//     card is nudged due and answered by the reviewer; if still blocked, one SM-2 step from its own
//     interval.
export const RATING_NAMES = ['again', 'hard', 'good', 'easy']
// The 1-4 button a rating stands for. A text "3" fell through every `=== 3` test (a new card then got
// the Again interval), and 0 or 5 reached Anki's answer calls as is.
const easeNum = (e) => Math.min(4, Math.max(1, Math.round(Number(e)) || 1))
// The rating as Anki RECORDED it. Capped to the card's buttons (Easy on a 3-button learning card is Good)
// and reported back as sent: the app locks the card showing this, and it used to show Easy for a Good.
const asSent = (cs, e) => (e === cs.ease ? cs : { ...cs, ease: e, rating: RATING_NAMES[e - 1] })
const realSleep = (ms) => new Promise((r) => setTimeout(r, ms))

export async function recordRatingsWith(ankiRequest, { deck, ratings, preSchedule = () => undefined, hooks, sleep = realSleep, revlogId }) {
  const wanted = new Map(ratings.map((cs) => [cs.cardId, Number.isInteger(cs.ease) && cs.ease >= 1 && cs.ease <= 4 ? cs : { ...cs, ease: easeNum(cs.ease) }]))
  let recordedCount = 0
  const recorded = (cs) => { recordedCount++; wanted.delete(cs.cardId); hooks.recorded(cs) }
  const syncStartedAt = Date.now()
  const uncertain = [] // cards whose answer call threw: not sent again in this run
  // The review-log id a fallback row gets. Unique within the run (+n), as before, unless the caller derives it.
  const rowId = (cs) => (revlogId ? revlogId(cs, failed.length + recordedCount) : Date.now() + failed.length + recordedCount)

  const unsure = [...wanted.keys()].filter((id) => hooks.uncertainSince(id) !== undefined)
  if (unsure.length) {
    try {
      const log = (await ankiRequest('getReviewsOfCards', { cards: unsure })) || {}
      for (const id of unsure) {
        const since = hooks.uncertainSince(id)
        const rows = Array.isArray(log[id]) ? log[id] : Array.isArray(log[String(id)]) ? log[String(id)] : []
        // A real ANSWER only (button 1-4): the nudge's setDueDate writes a manual row (button 0) just before the
        // answer call, and that row alone locked the card "Synced" though its rating never reached Anki.
        // Locked with the grade Anki RECORDED (the card's rating may have changed since the call that threw).
        const hit = rows.filter((r) => Number(r?.ease) >= 1 && Number(r?.id) >= since - 1000).sort((a, b) => Number(b.id) - Number(a.id))[0]
        if (hit) { const cs = wanted.get(id); const e = easeNum(hit.ease); if (cs) recorded(asSent(cs, e)) }
        hooks.forgetUncertain(id)
      }
    } catch {
      for (const id of unsure) { const cs = wanted.get(id); if (cs) { wanted.delete(id); uncertain.push(cs) } } // still unknown: not this run
    }
  }

  // Anki may queue these cards in a different order than we studied them, so each presented card is
  // looked up by id rather than assuming an order.
  try {
    const started = await ankiRequest('guiDeckReview', { name: deck })
    if (started) {
      let guard = ratings.length * 4 + 8
      while (wanted.size > 0 && guard-- > 0) {
        let cur
        try { cur = await ankiRequest('guiCurrentCard') } catch { cur = null }
        if (!cur || !cur.cardId) break          // queue exhausted
        const cs = wanted.get(cur.cardId)
        if (!cs) break                           // a card we didn't study is up next: stop, don't touch it
        // guiCurrentCard returns `buttons` as an ARRAY of the valid ease values (e.g. [1,2,3] for a
        // new/learning card, [1,2,3,4] for review), NOT a count. Cap our ease to the highest available.
        const validEases = Array.isArray(cur.buttons) ? cur.buttons.filter((n) => typeof n === 'number') : []
        const maxEase = validEases.length ? Math.max(...validEases) : 4
        const ease = Math.min(cs.ease, maxEase)
        console.log('[Anki sync] gui-answering card', cur.cardId, 'ease', ease, 'rating', cs.rating, 'buttons', cur.buttons)
        try {
          await ankiRequest('guiShowAnswer')
          hooks.markUncertain(cs.cardId, Date.now()) // before the call: see clearUncertain
          const ok = await ankiRequest('guiAnswerCard', { ease })
          if (ok !== false) recorded(asSent(cs, ease))
          else { hooks.clearUncertain(cs.cardId); break } // a clean refusal: nothing recorded
        } catch {
          // Anki may have RECORDED it before the reply was lost (a timeout): the fallback below would then
          // answer it a second time (a fresh learning card still reads as due). Left for a later retry.
          wanted.delete(cs.cardId); uncertain.push(cs)
          hooks.markUncertain(cs.cardId, syncStartedAt)
          break
        }
      }
    }
  } catch (err) {
    console.error('[Anki sync] gui review failed', err.message)
  } finally {
    // Leave Anki on the deck list rather than stuck mid-review.
    try { await ankiRequest('guiDeckBrowser') } catch {}
  }

  // answerCards returns an ARRAY of booleans (one per card), or throws "not at top of queue".
  const ansOk = (r) => Array.isArray(r) ? r[0] !== false : r !== false
  // Map our 1-4 ease onto a due-date interval (days) for the last-resort path. Approximate, but it
  // records SOMETHING so a brand-new card (the common "not at top of queue" case) still syncs.
  const easeToDueDays = (ease) => ease >= 4 ? '4' : ease === 3 ? '2' : ease === 2 ? '1' : '0'
  const failed = [...uncertain]
  const find = (q) => ankiRequest('findCards', { query: compileQuery(q) })
  for (const cs of Array.from(wanted.values())) {
    // ANKI-SCHEDULE GUARD: never record a review for a card Anki does not consider due/new RIGHT
    // NOW (most often: its review was already recorded earlier today). The reviewer path above is
    // inherently schedule-respecting; this fallback wasn't, and force-recording off-schedule
    // reviews is exactly how a week of studying compounded intervals into years.
    try {
      const stillDue = await find({ cardId: cs.cardId, state: 'dueOrNew', excludeSuspended: true, excludeBuried: true })
      if (Array.isArray(stillDue) && stillDue.length === 0) {
        console.warn('[Anki sync] card', cs.cardId, `("${cs.front}") is not due in Anki: its review was already recorded. Skipping to protect the schedule.`)
        hooks.notOurs(cs.cardId) // nothing of OURS was recorded: a later correction must not add a review to it
        recorded(cs)
        continue
      }
    } catch { /* if the check itself fails, continue: answerCards fails safely for non-top cards */ }
    try {
      console.log('[Anki sync] answering card (fallback)', cs.cardId, 'ease', cs.ease, 'rating', cs.rating)
      let result
      let sentEase = cs.ease
      try {
        hooks.markUncertain(cs.cardId, Date.now()) // before the call: see clearUncertain
        result = await ankiRequest('answerCards', { answers: [{ cardId: cs.cardId, ease: cs.ease }] })
        // Retry once with a capped ease in case it was out of range (a new card with only 3 buttons).
        if (!ansOk(result)) { sentEase = Math.min(cs.ease, 3); result = await ankiRequest('answerCards', { answers: [{ cardId: cs.cardId, ease: sentEase }] }) }
        if (!ansOk(result)) hooks.clearUncertain(cs.cardId) // refused both times: nothing recorded
      } catch (eAns) {
        // "Not at top of queue" is a clean refusal (the fallbacks below). Anything else (a timeout: Anki
        // still has the change queued) may have been RECORDED: the nudge would then answer it again.
        if (!/top of|queue/i.test(String(eAns?.message || ''))) {
          hooks.markUncertain(cs.cardId, syncStartedAt)
          failed.push(cs)
          continue
        }
        hooks.clearUncertain(cs.cardId) // "not at top of queue": refused, nothing recorded
        throw eAns
      }
      if (ansOk(result)) { recorded(asSent(cs, sentEase)); continue }
      throw new Error('not at top of queue')
    } catch {
      try {
        const isNew = await find({ cardId: cs.cardId, state: 'new' }).then((r) => r.length > 0).catch(() => false)
        if (isNew) {
          // Brand-new card: approximate first interval + revlog row. No existing schedule to corrupt.
          const days = easeToDueDays(cs.ease)
          const ease = cs.ease
          console.log('[Anki sync] setDueDate+insertReviews fallback (new card)', cs.cardId, 'days', days, 'ease', ease)
          // "!" also sets the interval (not just the due date) so the new card graduates with the
          // right interval instead of staying ivl=0 (which Anki would then reschedule oddly).
          await ankiRequest('setDueDate', { cards: [cs.cardId], days: days + '!' })
          // setDueDate reschedules but writes no revlog row, so Anki would show "0 studied". Add the
          // revlog entry so the card counts in Cards Today / streak / accuracy.
          // Revlog 9-tuple: [id(ms), cardId, usn(-1), ease(1-4), ivl, lastIvl, factor, timeMs, type(0 learn, 1 review)]
          const ivl = Math.max(0, parseInt(days, 10) || 0)
          await ankiRequest('insertReviews', { reviews: [[rowId(cs), cs.cardId, -1, ease, ivl, 0, 2500, 0, 0]] })
            .catch((e) => console.warn('[Anki sync] insertReviews failed (rating still rescheduled):', e.message))
          recorded(cs)
          continue
        }
        // REVIEW card the reviewer didn't present: a bare setDueDate "0" nudges it due NOW but keeps its
        // interval (only "!" would change it), then Anki's own reviewer answers it. (1) leave the reviewer
        // FIRST (a stale queue won't rebuild), (2) give Anki a beat, (3) poll a few times.
        console.log('[Anki sync] nudge-due + reviewer fallback (review card)', cs.cardId, 'ease', cs.ease)
        await ankiRequest('setDueDate', { cards: [cs.cardId], days: '0' })
        try { await ankiRequest('guiDeckBrowser') } catch {}
        await sleep(350)
        let answered = false
        const started2 = await ankiRequest('guiDeckReview', { name: deck })
        if (started2) {
          for (let poll = 0; poll < 3 && !answered; poll++) {
            let cur2 = null
            try { cur2 = await ankiRequest('guiCurrentCard') } catch { cur2 = null }
            if (cur2?.cardId === cs.cardId) {
              const validEases2 = Array.isArray(cur2.buttons) ? cur2.buttons.filter((n) => typeof n === 'number') : []
              const maxEase2 = validEases2.length ? Math.max(...validEases2) : 4
              await ankiRequest('guiShowAnswer')
              let ok2
              const ease2 = Math.min(cs.ease, maxEase2)
              hooks.markUncertain(cs.cardId, Date.now()) // before the call: see clearUncertain
              try { ok2 = await ankiRequest('guiAnswerCard', { ease: ease2 }) }
              catch { hooks.markUncertain(cs.cardId, syncStartedAt); answered = 'uncertain'; break } // may be recorded (see above)
              if (ok2 !== false) { recorded(asSent(cs, ease2)); answered = true; break }
              hooks.clearUncertain(cs.cardId) // refused: nothing recorded
            }
            if (cur2?.cardId && cur2.cardId !== cs.cardId) break // a different card is genuinely ahead: polling won't change that
            await sleep(300) // no card yet (queue still rebuilding): try again
          }
        }
        if (answered === 'uncertain') { failed.push(cs); continue } // checked against the revlog next run
        if (answered) continue
        // Reviewer still would not present it (an UNRELATED due card is ahead, or a daily limit). Record
        // ONE SM-2 step from the card's OWN interval + factor, from BEFORE this sync (else a live read).
        // With neither, do not guess (a failed read once meant "interval 1": a 300-day Good became 3 days).
        const info = preSchedule(cs.cardId) || await ankiRequest('cardsInfo', { cards: [cs.cardId] }).then((r) => r && r[0]).catch(() => null)
        if (!info) throw new Error('could not read the card\'s schedule from Anki')
        const { curIvl, factor, next: newIvl } = oneStepInterval(cs.ease, info.interval, info.factor)
        console.log('[Anki sync] computed-interval fallback (reviewer blocked)', cs.cardId, 'ivl', curIvl, '→', newIvl, 'ease', cs.ease)
        // "!" makes setDueDate ALSO set the interval, so the rating actually takes effect.
        await ankiRequest('setDueDate', { cards: [cs.cardId], days: newIvl + '!' })
        await ankiRequest('insertReviews', { reviews: [[rowId(cs), cs.cardId, -1, cs.ease, newIvl, curIvl, factor, 0, curIvl > 0 ? 1 : 0]] }) // type 1 = Review: a Learning (0) row on a mature card made FSRS drop its history
          .catch((e) => console.warn('[Anki sync] insertReviews failed (rating still rescheduled):', e.message))
        recorded(cs)
        continue
      } catch (err2) {
        console.error('[Anki sync] fallback failed for card', cs.cardId, err2.message)
        failed.push(cs)
      }
    }
  }
  // The nudge fallback may have left Anki mid-review: return it to the deck list.
  try { await ankiRequest('guiDeckBrowser') } catch {}
  return { failed }
}

// Contract: correctRating. The recorded review stays in history and a FOLLOW-UP corrected review is
// added, one SM-2 step from the PRE-sync interval (what a real mis-tap recovery looks like in Anki).
// `onCorrection(id)` hears the row's id (the page keeps it so today's stats count a correction, not a second answer).
export async function correctRatingWith(ankiRequest, { cardId, ease, preSchedule }, { revlogId, onCorrection } = {}) {
  const { curIvl, factor, next: newIvl } = oneStepInterval(ease, preSchedule.interval, preSchedule.factor)
  // "!" makes setDueDate ALSO set the interval (not just the due date).
  await ankiRequest('setDueDate', { cards: [cardId], days: newIvl + '!' })
  const revId = revlogId ? revlogId() : Date.now()
  await ankiRequest('insertReviews', { reviews: [[revId, cardId, -1, Math.min(Math.max(ease, 1), 4), newIvl, curIvl, factor, 0, curIvl > 0 ? 1 : 0]] }) // Review, not Learning (see recordRatings)
    .then(() => onCorrection?.(revId))
    .catch((e) => console.warn('[Anki correct] insertReviews failed (schedule still corrected):', e.message))
  console.log('[Anki correct] post-lock correction', cardId, 'pre-ivl', curIvl, '→', newIvl, 'ease', ease)
  return newIvl
}
