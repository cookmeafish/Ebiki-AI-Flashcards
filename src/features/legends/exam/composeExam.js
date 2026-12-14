// Mock exam composition (plan D7.2): questions per domain by largest remainder over the package's weights, per
// objective by card count, then the pick (examPick), then the shuffle and the letter dealing. Pure module: never
// mutates its inputs; the same `rand` sequence always gives the same result.
import { largestRemainder, objectiveShares } from './examCounts.js'
import { pickExam } from './examPick.js'
import { balancedOrder } from './examQuestion.js'

// `shared` ({ cardId: [cardId, ...] }, the manifest's `shared`): a listed card's candidates are its own questions plus
// the listed cards' questions. A shared question counts toward the domain of the slot it filled and is returned as the
// original question object.
export function composeExam({ pkg, questions, used = new Set(), size = 0, rand = Math.random, shared = {} } = {}) {
  const areas = Array.isArray(pkg?.areas) ? pkg.areas : null
  if (!areas) return { questions: [], orders: [], domains: [], short: 0 }
  const qs = Array.isArray(questions) ? questions.filter((q) => q && typeof q === 'object') : []
  const wanted = largestRemainder(areas.map((a) => a?.weight), size)
  const slots = []
  const areaOf = new Map() // objective id → its area index (for counting the picked questions per domain)
  const seen = new Set() // a section id listed by two areas belongs to the first
  const slotOfCopy = new Map() // each shared question's copy → { orig, objective }
  areas.forEach((a, d) => {
    const terms = new Set(
      (Array.isArray(a?.items) ? a.items : [])
        .filter((it) => it && it.kind !== 'brief')
        .map((it) => it.id),
    )
    const sections = (Array.isArray(a?.sections) ? a.sections : [])
      .filter((s) => s && s.id != null && s.id !== '' && !seen.has(s.id) && seen.add(s.id))
    const cardCounts = []
    const cardsPerSection = []
    for (const s of sections) {
      // One card per item that has questions of this objective, in first-seen order.
      const byItem = new Map()
      for (const q of qs) {
        if (q.obj !== s?.id || !terms.has(q.item)) continue
        if (!byItem.has(q.item)) byItem.set(q.item, [])
        byItem.get(q.item).push(q)
      }
      // The share is by ALL the objective's cards (D7.2), so an objective without questions yet shows as short
      // instead of handing its share to its siblings.
      cardCounts.push((Array.isArray(a?.items) ? a.items : []).filter((it) => it && it.kind !== 'brief' && it.section === s.id).length)
      for (const [item, list] of byItem) {
        const targets = Array.isArray(shared?.[item]) ? shared[item] : []
        for (const q of qs) {
          if (!targets.includes(q.item)) continue
          const copy = { ...q }
          slotOfCopy.set(copy, { orig: q, objective: s.id })
          list.push(copy)
        }
      }
      cardsPerSection.push([...byItem].map(([item, list]) => ({ item, questions: list })))
    }
    const shares = objectiveShares(cardCounts, wanted[d])
    sections.forEach((s, i) => {
      areaOf.set(s?.id, d)
      slots.push({ objective: s?.id, count: shares[i], cards: cardsPerSection[i] })
    })
  })
  const picked = pickExam({ slots, used, rand })
  const got = wanted.map(() => 0)
  const chosen = picked.questions.map((q) => {
    const c = slotOfCopy.get(q)
    const d = areaOf.get(c ? c.objective : q?.obj)
    if (d !== undefined) got[d] += 1
    return c ? c.orig : q
  })
  const shuffled = [...chosen]
  const next = typeof rand === 'function' ? rand : () => 0
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1))
    const t = shuffled[i]
    shuffled[i] = shuffled[j]
    shuffled[j] = t
  }
  return {
    questions: shuffled,
    orders: balancedOrder(shuffled, next),
    domains: areas.map((a, d) => ({ id: a?.id, wanted: wanted[d], got: got[d] })),
    short: wanted.reduce((s, w) => s + w, 0) - shuffled.length,
  }
}