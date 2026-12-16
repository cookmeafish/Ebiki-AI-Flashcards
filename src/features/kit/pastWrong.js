// THE LEARNER'S OWN PAST WRONG ANSWERS, per card (question delivery design, step 3 and section 7: "the learner's own
// past wrong answer returns as the trap to beat"). A feature that keeps misses (the Mistake Gym) registers a source;
// Study reads them by the card's front when it plans options (utils/choicePool.js `pastWrong`, which still runs every
// guard over them). Loaded once per mode in the background (`warmPastWrong`), read synchronously after
// (`pastWrongFor`): planning options never waits for a read. Platform-neutral, no I/O of its own.

import { closeForm } from '../../utils/choicePool'
import { questionAnswerLeak } from '../../utils/leak'

const MAX_ANSWER_WORDS = 6

const sources = new Map() // id -> async (modeId) => [{ front, answer, at }]
const rows = new Map()    // modeId -> the last rows read

export function registerPastWrongSource(id, load) {
  if (typeof load === 'function') sources.set(String(id), load)
}

// Read once per mode and page life (one read in flight at a time); waits at most `ms` for it, then answers with what
// is there (a slow store never holds up a question).
const inflight = new Map()
export async function readyPastWrong(modeId, ms = 1500) {
  const k = String(modeId)
  if (rows.has(k)) return
  if (!inflight.has(k)) inflight.set(k, warmPastWrong(modeId).finally(() => inflight.delete(k)))
  await Promise.race([inflight.get(k), new Promise((r) => setTimeout(r, ms))])
}

export async function warmPastWrong(modeId) {
  const out = []
  for (const load of sources.values()) {
    try { const r = await load(modeId); if (Array.isArray(r)) out.push(...r) } catch { /* one source failing never empties the others */ }
  }
  rows.set(String(modeId), out)
  return out
}

const norm = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
// Not an answer at all: nothing typed, a give-up marker, or the app's own placeholders.
const NOT_AN_ANSWER = /^(?:\(.*\)|\?+|i\s*don'?t\s*know|idk|no\s*s[eé]|不知道|わかりません|わからない)$/iu
const MAX_LEN = 80

// Pure: the distinct wrong answers typed for one card, newest first.
export function pastWrongAnswers(list, front, { max = 4 } = {}) {
  const f = norm(front)
  if (!f || !Array.isArray(list)) return []
  const seen = new Set(), out = []
  const sorted = list.filter((r) => r && norm(r.front) === f).sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0))
  for (const r of sorted) {
    const a = String(r.answer ?? '').replace(/\s+/g, ' ').trim()
    const k = norm(a)
    if (!k || k.length > MAX_LEN || NOT_AN_ANSWER.test(k) || seen.has(k)) continue
    seen.add(k)
    out.push(a)
    if (out.length >= max) break
  }
  return out
}

export function pastWrongFor(modeId, front, opts) {
  return pastWrongAnswers(rows.get(String(modeId)) || [], front, opts)
}

// "FIX YOUR OLD ANSWER" (design step 12, section 7): for a card missed before, an occasional tier 3+ review asks the
// SAME question again beside what the learner wrote then. It cannot leak (the learner wrote it) and needs no AI call.
export const FIX_OLD = { minTier: 3, every: 3, maxAgeDays: 90 }
const DAY_MS = 24 * 60 * 60 * 1000

// Pure: the newest usable miss of a card (its question, the wrong answer, the accepted answers), or null.
export function lastMiss(list, front, { now = Date.now() } = {}) {
  const f = norm(front)
  if (!f || !Array.isArray(list)) return null
  // Dated and recent only (an undated row would never expire), and not already worked off in the gym (`cleared`).
  const fresh = list.filter((r) => r && norm(r.front) === f && Number(r.at) > 0 && now - Number(r.at) <= FIX_OLD.maxAgeDays * DAY_MS && !(Number(r.cleared) > 0))
    .sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0))
  for (const r of fresh) {
    const answer = String(r.answer ?? '').replace(/\s+/g, ' ').trim()
    const question = String(r.question ?? '').trim()
    const accepted = String(r.expected ?? '').split(' / ').map((a) => a.trim()).filter(Boolean)
    if (!question || !accepted.length || !answer || answer.length > MAX_LEN || NOT_AN_ANSWER.test(norm(answer))) continue
    // A sentence-long expected answer (an explanation) is no exact answer to type back.
    if (accepted.some((a) => a.split(/\s+/).length > MAX_ANSWER_WORDS)) continue
    // A teaching question (tier 0) shows its own answer: replayed later it would give it away.
    if (questionAnswerLeak({ question, acceptedAnswers: accepted, type: 'recall' })) continue
    // Not a miss after all, or so near one (an accent slip, one letter off) that showing it would show the answer.
    if (accepted.some((a) => norm(a) === norm(answer) || closeForm(a, answer))) continue
    return { question, answer, accepted }
  }
  return null
}

// Pure: is today one of this card's "fix it" days? One review in FIX_OLD.every, chosen by the card and the date, so
// it is stable within a day and never every review.
export function fixOldDue(id, day) {
  let h = 2166136261
  for (const ch of `${id}|${day}`) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return h % FIX_OLD.every === 0
}

// Pure: the question, worded through `t` (key qx_fixOld), or null.
export function fixOldQuestion(miss, { t, tier = FIX_OLD.minTier } = {}) {
  if (!miss || typeof t !== 'function') return null
  return { type: 'recall', tier, fixOld: true, question: t('qx_fixOld', { a: miss.answer, q: miss.question }), acceptedAnswers: miss.accepted, hint1: null, hint2: null }
}

export function lastMissFor(modeId, front, opts) {
  return lastMiss(rows.get(String(modeId)) || [], front, opts)
}
