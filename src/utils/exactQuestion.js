// WORD-FOR-WORD QUESTIONS FROM THE CARD'S OWN FIELDS (deck styles design, the `exact` style: "built from fields, no AI
// call"). A deck learned word for word (a poem, lines for a play, a fixed definition) is asked about its own words only,
// so the app writes the question itself: no model can invent a neighbouring line, accept a paraphrase, or repeat the
// shown words as a hint (four judged rounds of model-written questions failed on exactly that).
// The card: front = its reference (a title and line number, a verse reference), back = the words to learn.
// The ladder decides how much of the text is shown:
//   tiers 0-1: most of it, the last words missing ("type the rest");
//   tiers 2-3: only the first word or two;
//   tiers 4-5: nothing but the reference.
// Accepted: the whole text AND (when some is shown) only the missing words. Hints: the next whole word not shown yet,
// then the next two; never letters. Wording through `t` (keys qx_finish, qfb_exactLine). Pure, no I/O.

const MAX_WORDS = 60 // longer than a passage anyone types in one go: left to the generator
const undash = (s) => String(s ?? '').replace(/\s*[–—]\s*/g, ', ')
// The text as the learner types it: no markup, no sound tags, one line.
export const exactText = (back) => undash(String(back ?? '')
  .replace(/\[sound:[^\]]*\]/g, ' ')
  .replace(/<\s*\/?\s*(?:br|div|p|li)\b[^>]*>/gi, ' ') // a line break is a space; an inline tag (<b>) is nothing
  .replace(/<[^>]+>/g, '')
  .replace(/\*\*|__/g, ''))
  .replace(/\s+/g, ' ').trim()
// Trailing punctuation never decides a typed answer.
const bare = (s) => String(s).replace(/[\s.,;:!?¡¿…"'“”‘’)»]+$/u, '').replace(/^[\s"'“”‘’(«¡¿]+/u, '').trim()

// How many words stay shown at a tier (of n words).
export function shownWords(n, tier) {
  const t = Number.isFinite(Number(tier)) ? Math.round(Number(tier)) : 2
  if (n < 2) return 0
  if (t <= 1) return n === 2 ? 1 : Math.max(1, Math.min(n - 2, Math.ceil(n * 0.6))) // two words left to type, a two-word line one
  if (t <= 3) return n <= 4 ? 1 : 2
  return 0
}

export function exactQuestion({ front = '', back = '', tier = 0, t } = {}) {
  if (typeof t !== 'function') return null
  if (/\{\{c\d+::/.test(`${front}\n${back}`)) return null // a cloze card asks itself
  const ref = undash(String(front ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
  const text = exactText(back)
  if (!ref || !text) return null
  const words = text.split(' ')
  if (words.length > MAX_WORDS) return null
  let k = shownWords(words.length, tier)
  // Past the teaching tiers a one-word gap at the end of a short line is too easy: ask for all of it. At tiers 0-1 the
  // line is shown (a first meeting must be answerable from the screen), so a two-word line keeps its first word.
  if (words.length - k < 2 && Number(tier) > 1) k = 0
  const shown = words.slice(0, k).join(' ')
  const missing = words.slice(k).join(' ')
  const accepted = [...new Set([bare(text), ...(k ? [bare(missing)] : [])].map((a) => a.toLowerCase()).filter(Boolean))]
  const hintAt = (n) => bare(words.slice(k, k + n).join(' '))
  return {
    type: 'recall',
    tier: Number.isFinite(Number(tier)) ? Math.round(Number(tier)) : 0,
    fromFields: true,
    exact: true,
    goal: 'fact',
    question: k ? t('qx_finish', { ref, shown }) : t('qfb_exactLine', { front: ref }),
    acceptedAnswers: accepted,
    hint1: words.length - k > 2 ? hintAt(1) : null,
    hint2: words.length - k > 3 ? hintAt(2) : null,
  }
}
