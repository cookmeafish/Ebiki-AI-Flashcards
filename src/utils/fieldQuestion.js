// TIER 0 FROM THE CARD'S OWN FIELDS (question design step 1, owner 2026-12-15: the "instant question" is the card's
// FIRST normal review in Study, built from its fields with NO AI call). A card meets tier 0 once, so a fresh wording
// adds nothing; the card's meaning (and its own example, when the back has one) teaches, then the learner types the
// word. A card without a usable meaning (or a long term, a cloze) returns null: the generator writes it, as before.
// The wording comes from i18n through `t` (keys qf_*, in the "Ebi speaks" language); pure, no I/O.
import { cardMeaning, cardWord, MEANING_LABEL } from './choicePool'
import { expandSlashAnswers } from './answers'

const EXAMPLE_LABEL = /^(?:examples?|ejemplos?|exemples?|beispiele?|esempi[oi]|exemplos?|例句|例文|例|용례|예문|example sentence)$/iu
const LABELLED = /^[*_\s]*([\p{L}\p{M} ]{1,28})[:：][*_\s]*(.*)$/u
const MAX_EXAMPLE = 140
const MAX_TERM_WORDS = 6
const fold = (s) => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const undash = (s) => String(s ?? '').replace(/\s*[–—]\s*/g, ', ')
const plain = (s) => undash(String(s ?? '').replace(/\*\*|__/g, '')).replace(/\s+/g, ' ').trim()
const lines = (s) => String(s ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)

// The back line that shows the word in use: a labelled example first, else an unlabelled line of 3+ words holding the
// headword (accents and case folded). '' when none, or when it is too long to read at a glance.
export function cardExample(back, { head = '' } = {}) {
  const rows = lines(back).map((l) => { const m = l.match(LABELLED); return m ? { label: m[1].trim(), value: m[2].trim() } : { label: '', value: l } })
  const h = fold(cardWord(head))
  const ok = (v) => { const p = plain(v); return p && p.length <= MAX_EXAMPLE ? p : '' }
  const labelled = rows.find((r) => r.label && EXAMPLE_LABEL.test(r.label) && r.value)
  if (labelled) return ok(labelled.value)
  if (!h) return ''
  const used = rows.find((r) => !r.label && r.value.split(/\s+/).length >= 3 && fold(r.value).includes(h))
  return used ? ok(used.value) : ''
}

// → { type: 'recall', tier: 0, fromFields: true, question, acceptedAnswers } or null.
//   swap  the learned word is on the BACK (its first line); the front then holds the meaning.
//   label the mode's meaning label (choicePool meaningLabel of its back template).
export function fieldQuestion({ front = '', back = '', isLanguage = false, learnLang = '', label = '', swap = false, t } = {}) {
  if (typeof t !== 'function') return null
  if (/\{\{c\d+::/.test(`${front}\n${back}`)) return null
  const wordSide = swap ? lines(back)[0] || '' : front
  const w = cardWord(wordSide)
  if (!w || w.split(/\s+/).length > MAX_TERM_WORDS) return null
  // Which side holds the learned word is only KNOWN for a language card whose back labels its meaning line (the mode's
  // own label or a meaning label in any language: the app's card shape, front = the word). Anything else (a plain
  // "perro" back, a meaning-to-word first template) is left to the generator, which reads the card as a whole.
  if (isLanguage && !swap && !lines(back).some((l) => { const mm = l.match(LABELLED); return mm && (MEANING_LABEL.test(mm[1].trim()) || (label && mm[1].trim().toLowerCase() === String(label).trim().toLowerCase())) })) return null
  const m = plain(swap ? cardMeaning(front, { head: w }) || plain(front) : cardMeaning(back, { head: w, label }))
  if (!m) return null
  const accepted = [...new Set(expandSlashAnswers([w]).map((a) => String(a).trim()).filter(Boolean))]
  if (!accepted.length) return null
  let question
  if (isLanguage) {
    const ex = cardExample(back, { head: w })
    question = ex ? t('qf_meetLang', { L: learnLang, ex, m }) : t('qf_meetLangNoEx', { L: learnLang, m, w })
  } else {
    question = t('qf_meetTerm', { m, w })
  }
  return { type: 'recall', tier: 0, fromFields: true, question: undash(question), acceptedAnswers: accepted }
}
