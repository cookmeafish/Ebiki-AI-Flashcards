// THE ACRONYM TRACK'S TYPED RECALL (pure; docs/plans/2026-11-16-exam-format-questions.md D4.2 form 1): the learner
// types what an acronym stands for, graded by code alone (fold equality against the entry's accepted spellings),
// no AI, no key. Inputs are never mutated; no browser APIs.

import { fold } from './examChecks.js'

const nonEmptyString = (x) => typeof x === 'string' && x !== ''

// True only when the answer folds to a non-empty value equal to some expansion's folded form. A non-array
// `expansions` never matches.
export function matchExpansion(answer, expansions) {
  if (!Array.isArray(expansions)) return false
  const a = fold(answer)
  if (!a) return false
  return expansions.some((e) => fold(e) === a)
}

// A QuizRunner question for one acronym entry, or null when the entry cannot make one (not an object, no non-empty
// string id or acronym, or `expansions` not a non-empty array). No `choices` field: the learner types the answer.
export function acronymRecall(entry) {
  if (!entry || typeof entry !== 'object') return null
  const { id, acronym, expansions, listed } = entry
  if (!nonEmptyString(id) || !nonEmptyString(acronym)) return null
  if (!Array.isArray(expansions) || expansions.length === 0) return null
  const explanation = expansions.length === 1
    ? `${acronym} stands for ${expansions[0]}.`
    : `${acronym} stands for ${expansions.map((e, i) => `(${i + 1}) ${e}`).join(', ')}.`
  return {
    kind: 'typed',
    prompt: `What does ${acronym} stand for?`,
    accepted: [...expansions, ...(listed || [])],
    target: id,
    explanation,
  }
}

// Grade one typed answer against a question from acronymRecall: correct when it matches any accepted spelling,
// otherwise the explanation comes back as the note.
export function acronymJudge(q, answer) {
  const correct = matchExpansion(answer, q?.accepted)
  return Promise.resolve(correct ? { correct: true } : { correct: false, note: q?.explanation })
}

// The questions for a set of items, in `items` order: each item whose kind is 'acronym' finds the entry with the
// same id in `entries`, and unknown ids, unusable entries and ids already used are skipped (each id at most once).
// Missing or non-array `items` / `entries` give [].
export function acronymRecallSet(items, entries) {
  if (!Array.isArray(items) || !Array.isArray(entries)) return []
  const out = []
  const used = new Set()
  for (const item of items) {
    if (!item || item.kind !== 'acronym' || !nonEmptyString(item.id) || used.has(item.id)) continue
    const entry = entries.find((e) => e && typeof e === 'object' && e.id === item.id)
    if (!entry) continue
    const q = acronymRecall(entry)
    if (!q) continue
    used.add(item.id)
    out.push(q)
  }
  return out
}