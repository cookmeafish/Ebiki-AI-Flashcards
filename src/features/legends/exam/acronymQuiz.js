// THE ACRONYM TRACK'S TYPED RECALL (pure; docs/plans/2026-11-16-exam-format-questions.md D4.2 form 1): the learner
// types what an acronym stands for, graded by code alone against the entry's accepted spellings, no AI, no key.
// Inputs are never mutated; no browser APIs; text comes from the caller's `t` (features carry no strings).

import { fold } from './examChecks.js'

const nonEmptyString = (x) => typeof x === 'string' && x.trim() !== ''
const strings = (list) => (Array.isArray(list) ? list.filter(nonEmptyString) : [])

// What a learner means is compared, not how it is spelled: a note in brackets ("(FTP over TLS)") is never required,
// "&" and "and" are the same and "and" itself is optional (lists with or without it), a leading "the" is optional,
// spacing and hyphens never count ("Wi-Fi" = "WiFi", "Pre-shared" = "Preshared"), and a final plural "s" on a word of
// 4+ letters is optional ("Drive" = "Drives"). Numbers stay exact ("Cipher 4" never equals "Cipher 5").
export function expansionKey(text) {
  const words = fold(String(text ?? '').replace(/\([^)]*\)/g, ' ').replace(/&/g, ' and '))
    .split(' ').filter(Boolean).filter((w) => w !== 'and')
  if (words[0] === 'the') words.shift()
  return words.map((w) => (w.length >= 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)).join('')
}

// True only when the answer means one of the expansions by expansionKey (or by plain fold, for an expansion that is
// all brackets). A non-array `expansions` never matches; an empty answer never matches.
export function matchExpansion(answer, expansions) {
  if (!Array.isArray(expansions)) return false
  const a = fold(answer)
  if (!a) return false
  const k = expansionKey(answer)
  return expansions.some((e) => nonEmptyString(e) && (fold(e) === a || (k !== '' && expansionKey(e) === k)))
}

// A QuizRunner question for one acronym entry, or null when the entry cannot make one (not an object, no non-empty
// string id or acronym, no non-empty string expansion). `t` gives the wording (lg_acrAsk, lg_acrStands). No
// `choices` field: the learner types the answer.
export function acronymRecall(entry, t) {
  if (!entry || typeof entry !== 'object' || typeof t !== 'function') return null
  const { id, acronym } = entry
  const expansions = strings(entry.expansions)
  if (!nonEmptyString(id) || !nonEmptyString(acronym) || !expansions.length) return null
  const meaning = expansions.length === 1 ? expansions[0] : expansions.map((e, i) => `(${i + 1}) ${e}`).join(', ')
  return {
    kind: 'typed',
    prompt: t('lg_acrAsk', { acronym }),
    accepted: [...expansions, ...strings(entry.listed)],
    target: id,
    explanation: t('lg_acrStands', { acronym, meaning }),
  }
}

// Grade one typed answer against a question from acronymRecall. A miss carries no note: QuizRunner already shows the
// expected answer and the question's explanation.
export function acronymJudge(q, answer) {
  return Promise.resolve({ correct: matchExpansion(answer, q?.accepted) })
}

// The questions for a set of items, in `items` order: each item whose kind is 'acronym' finds the entry with the
// same id in `entries`; unknown ids, unusable entries and ids already used are skipped (each id at most once).
// Missing or non-array `items` / `entries` give [].
export function acronymRecallSet(items, entries, t) {
  if (!Array.isArray(items) || !Array.isArray(entries)) return []
  const out = []
  const used = new Set()
  for (const item of items) {
    if (!item || item.kind !== 'acronym' || !nonEmptyString(item.id) || used.has(item.id)) continue
    const entry = entries.find((e) => e && typeof e === 'object' && e.id === item.id)
    const q = entry ? acronymRecall(entry, t) : null
    if (!q) continue
    used.add(item.id)
    out.push(q)
  }
  return out
}
