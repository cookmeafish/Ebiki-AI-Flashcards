// No question shows another question's key text before an answer (plan D4.3 (a); fights and the mock exam, D7.2).
// Pure module: never mutates its inputs.
import { fold, PLAIN_CAPS } from './examChecks.js'

const list = (x) => (Array.isArray(x) ? x : typeof x === 'string' ? [x] : [])
const options = (q) => (Array.isArray(q?.options) ? q.options : [])
const ARTICLE = /^(?:the|a|an) /

// A key: a right option's folded text with 4 or more letters and digits, or a short ALL-CAPS single word (an
// acronym like a module or protocol name: a stem naming it gives the answer away) that is not a plain word (IT, OK).
const isKey = (raw, f) => {
  if ((f.match(/[\p{L}\p{N}]/gu) || []).length >= 4) return true
  const t = String(raw ?? '').trim()
  return f.length >= 2 && !/\s/.test(t) && /\p{Lu}/u.test(t) && !/\p{Ll}/u.test(t) && !PLAIN_CAPS.has(t)
}

export const keyTexts = (q) => options(q).filter((o) => o && o.ok)
  .map((o) => [o.t, fold(o.t)]).filter(([raw, f]) => isKey(raw, f)).map(([, f]) => f)

// Each question folded once (a whole bank compared pair by pair refolded every text: 17 s for about 1,700).
const cache = new WeakMap()
const folded = (q) => {
  let v = cache.get(q)
  if (!v) {
    const shown = [q.stem, ...list(q.bullets), q.ask, ...list(q.artifact?.lines)].filter((t) => t != null)
      .map((t) => ` ${fold(t)} `)
    const opts = options(q).filter(Boolean).map((o) => fold(o.t))
    v = { shown, opts, bare: opts.map((f) => f.replace(ARTICLE, '')), keys: keyTexts(q) }
    cache.set(q, v)
  }
  return v
}

// True when what a SHOWS before an answer (stem, bullets, ask, artifact lines, option texts; never why lines)
// contains one of b's keys as a whole phrase. An own option equal to the key (a leading the/a/an aside) is allowed.
export const revealsAnother = (a, b) => {
  if (!a || !b || a === b || typeof a !== 'object' || typeof b !== 'object') return false
  const { keys } = folded(b)
  if (!keys.length) return false
  const fa = folded(a)
  return keys.some((key) => {
    const k = ` ${key} `
    const bare = key.replace(ARTICLE, '')
    return fa.shown.some((t) => t.includes(k))
      || fa.opts.some((f, i) => f !== key && fa.bare[i] !== bare && ` ${f} `.includes(k))
  })
}

// Walk in order, skipping missing entries; drop a question that clashes (either way) with one already KEPT. The
// dropped one is never compared again. Both arrays hold the original objects.
export const dropRevealing = (questions) => {
  const kept = []
  const dropped = []
  for (const q of Array.isArray(questions) ? questions : []) {
    if (q == null) continue
    if (kept.some((k) => revealsAnother(q, k) || revealsAnother(k, q))) dropped.push(q)
    else kept.push(q)
  }
  return { kept, dropped }
}
