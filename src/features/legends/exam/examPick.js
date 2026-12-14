// Mock exam composition (plan D7.2): kind targets over the choice questions, one question per card, no repeat
// stem keys, at most NEG_MAX negative stems, and no two questions where one shows the other's key text.
// Pure module: never mutates its inputs; the same `rand` sequence always gives the same result.
import { stemKey } from './examChecks.js'
import { revealsAnother } from './reveals.js'

// Negative stems ("which is NOT ...") are at most this many in one exam.
export const NEG_MAX = 4

// Kind targets over n choice questions: about 15% definition, 10% artifact, 8% select-N, the rest scenarios.
export function kindTargets(n) {
  const total = Number.isFinite(n) ? n : 0
  const definition = Math.round(total * 0.15)
  const artifact = Math.round(total * 0.10)
  const selectN = Math.round(total * 0.08)
  const scenario = Math.max(0, total - definition - artifact - selectN)
  return { definition, artifact, selectN, scenario }
}

// The kind a question counts as: select-N by its pick count; an own kind when it is one of the three; else scenario.
export function kindOf(q) {
  if (q?.pick >= 2) return 'selectN'
  if (q?.kind === 'definition' || q?.kind === 'artifact' || q?.kind === 'scenario') return q.kind
  return 'scenario'
}

// Fisher-Yates on a copy; the input array is never touched.
function shuffle(list, rand) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const t = a[i]
    a[i] = a[j]
    a[j] = t
  }
  return a
}

// Pick the exam: walk the slots in order, shuffle a COPY of each slot's cards, and from each card take its first
// remaining question that is unused by stem key, not over the negative cap, and not clashing (either way) with a
// question already chosen. Within a card the questions are shuffled BEFORE filtering, then sorted stably: unused
// (by id) first, then the larger remaining kind target first. A card with no candidate is skipped. Returns the
// chosen questions in pick order and how many slots fell short.
// A slot's count as a whole number >= 0 (a fractional count over-picked, a string one broke the targets).
const countOf = (slot) => Math.max(0, Math.floor(Number(slot?.count) || 0))
const KIND_ORDER = ['definition', 'artifact', 'selectN', 'scenario']

export function pickExam({ slots, used, rand: given } = {}) {
  const rand = typeof given === 'function' ? given : () => 0
  const list = Array.isArray(slots) ? slots : []
  const total = list.reduce((s, slot) => s + countOf(slot), 0)
  const targets = kindTargets(total)
  const chosenKeys = new Set()
  const questions = []
  let negCount = 0
  let short = 0
  for (const slot of list) {
    const need = countOf(slot)
    let taken = 0
    for (const card of shuffle(Array.isArray(slot?.cards) ? slot.cards : [], rand)) {
      if (taken >= need) break
      const candidates = []
      for (const q of shuffle(Array.isArray(card?.questions) ? card.questions : [], rand)) {
        if (!q || typeof q !== 'object') continue
        const k = stemKey(q)
        if (chosenKeys.has(k)) continue
        if (q.neg && negCount >= NEG_MAX) continue
        if (questions.some((p) => revealsAnother(p, q) || revealsAnother(q, p))) continue
        candidates.push(q)
      }
      if (!candidates.length) continue
      const rank = (q) => (used?.has?.(q.id) ? 1 : 0)
      // The wanted kind is drawn at random, weighted by what is still wanted, so every objective gets its share of
      // each kind (filling the largest target first gave the first objectives only scenarios, the last the rest).
      const weights = KIND_ORDER.map((k) => Math.max(0, targets[k] ?? 0))
      let roll = rand() * weights.reduce((s, w) => s + w, 0)
      const want = KIND_ORDER.find((k, i) => (roll -= weights[i]) < 0) ?? null
      const fit = (q) => (kindOf(q) === want ? 0 : (targets[kindOf(q)] ?? 0) > 0 ? 1 : 2)
      candidates.sort((a, b) => rank(a) - rank(b) || fit(a) - fit(b))
      const q = candidates[0]
      questions.push(q)
      chosenKeys.add(stemKey(q))
      targets[kindOf(q)] = (targets[kindOf(q)] ?? 0) - 1
      if (q.neg) negCount++
      taken++
    }
    short += need - taken
  }
  return { questions, short }
}