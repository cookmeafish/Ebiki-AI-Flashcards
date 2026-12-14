// The acronym choice bank's code checks (plan docs/plans/2026-11-16-exam-format-questions.md D4.2a, A1 to A4, A6 and
// A7): pure, no browser APIs, inputs never mutated. dev/careers/build-acr.mjs runs these same checks on every
// build, so the build and the app always agree.

import { fnv } from '../hash.js'
import { expansionKey } from './acronymQuiz.js'

// The word-share leak limit (chance 25% plus 10 points).
export const ACR_LEAK_MAX = 0.35

// spellsAcronym(acronym, text): can the words of `text`, in order, spell every letter of the acronym the way an
// expansion does? Each word gives 0 or more letters: its first letter, then any later letters in order (a word can
// carry two: "Teleconferencing" gives T and C); a word may give none ("version", "on"... but the first word must
// give the first letter); a digit is given by a word that is that digit, or by its number word ("to" or "two" for 2,
// "for" or "four" for 4); "+" by "Plus".
const NUM = { 2: ['2', 'to', 'two'], 4: ['4', 'for', 'four'] }
export function spellsAcronym(acronym, text) {
  const letters = String(acronym).replace(/\+/g, 'P').toLowerCase().match(/\d+|[a-z]/g) || []
  const words = String(text).replace(/\([^)]*\)/g, ' ').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  if (!letters.length || !words.length) return false
  const memo = new Map()
  // can words[w..] spell letters[l..]?
  const go = (w, l) => {
    if (l === letters.length) return true
    if (w === words.length) return false
    const key = w * 100 + l
    if (memo.has(key)) return memo.get(key)
    const word = words[w]
    let ok = false
    const c = letters[l]
    if (/\d/.test(c)) {
      if ((NUM[c] || [c]).includes(word)) ok = go(w + 1, l + 1)
    } else if (word[0] === c || (c === 'x' && /^(ex|cross)/.test(word))) {
      // take the first letter, then any number of later letters in order
      const take = (pos, k) => {
        if (go(w + 1, k)) return true
        if (k >= letters.length || /\d/.test(letters[k])) return false
        const i = word.indexOf(letters[k], pos)
        return i >= 0 && take(i + 1, k + 1)
      }
      ok = take(1, l + 1)
    }
    if (!ok && !(w === 0 && l === 0)) ok = go(w + 1, l) // this word gives no letter
    memo.set(key, ok)
    return ok
  }
  return go(0, 0)
}

// The sig of a package entry: FNV over its expansions joined. A changed list changes the sig, which drops the
// question until passed again.
export const acrSig = (entry) => fnv((Array.isArray(entry?.expansions) ? entry.expansions : []).join('\u0001'))

// THE WORD-SHARE LEAK (A7): four guessing rules, ties split; each must pick the answer at most ACR_LEAK_MAX.
const fold = (s) => String(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
function shareRule(q, pickMax) {
  const opts = [q.answer, ...q.wrong].map((s) => new Set(fold(s)))
  const sc = opts.map((a, i) => opts.reduce((m, b, j) => (i === j ? m : m + [...a].filter((w) => b.has(w)).length), 0))
  const best = pickMax ? Math.max(...sc) : Math.min(...sc)
  const tied = sc.map((s, i) => (s === best ? i : -1)).filter((i) => i >= 0)
  return tied.includes(0) ? 1 / tied.length : 0
}
const oneSwap = (a, b) => { const x = a.split(/[\s,\-&]+/), y = b.split(/[\s,\-&]+/); return x.length === y.length && x.filter((w, i) => w !== y[i]).length === 1 }
function nbRule(q, pick) {
  const o = [q.answer, ...q.wrong]; const nb = o.map((a, i) => o.filter((b, j) => i !== j && oneSwap(a, b)).length)
  const tied = pick === 'hub' ? nb.map((v, i) => (v === Math.max(...nb) ? i : -1)) : nb.map((v, i) => (v === 1 ? i : -1))
  const t = tied.filter((i) => i >= 0); return t.length ? (t.includes(0) ? 1 / t.length : 0) : 0.25
}
// The share of questions where each rule picks the answer: { most, least, hub, end }.
export function wordShareLeak(questions) {
  const zero = { most: 0, least: 0, hub: 0, end: 0 }
  // only well-formed questions count (a direct caller may pass anything; null or a numeric answer crashed it)
  if (Array.isArray(questions)) questions = questions.filter((q) => typeof q?.answer === 'string' && Array.isArray(q.wrong) && q.wrong.length === 3 && q.wrong.every((w) => typeof w === 'string'))
  if (!Array.isArray(questions) || !questions.length) return zero
  const avg = (fn) => questions.reduce((m, q) => m + fn(q), 0) / questions.length
  return { most: avg((q) => shareRule(q, true)), least: avg((q) => shareRule(q, false)), hub: avg((q) => nbRule(q, 'hub')), end: avg((q) => nbRule(q, 'end')) }
}

// A7 per item: is the answer the ONLY option missing a word that the other three all have?
const wordSet = (s) => new Set(String(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean))
function soleOdd(answer, wrong) {
  const o = [answer, ...wrong].map(wordSet)
  const odd = o.map((own, i) => { const others = o.filter((_, j) => j !== i); return [...others[0]].some((t) => others.every((s) => s.has(t)) && !own.has(t)) })
  return odd[0] && odd.filter(Boolean).length === 1
}

const nonEmptyString = (x) => typeof x === 'string' && x.trim() !== ''
const wordCount = (s) => String(s).split(/[\s\-]+/).filter(Boolean).length
const contextWords = (s) => String(s).toLowerCase().split(/\W+/).filter(Boolean)

// The checks of D4.2a over a list of questions against the package entries. Returns findings
// `[{ code, id, msg }]`, empty when clean; `questions` and `acronyms` are never mutated. Each question is
// `{ id, acr, answer, context, wrong, sig }`; each entry is `{ id, acronym, expansions, listed? }`.
export function checkAcrQuestions(questions, acronyms) {
  const out = []
  const add = (code, id, msg) => out.push({ code, id, msg })
  const entries = (Array.isArray(acronyms) ? acronyms : []).filter((e) => e && typeof e === 'object')
  const qs = Array.isArray(questions) ? questions : []
  // A3: the key of EVERY expansion and listed spelling of EVERY entry.
  const realKeys = new Set()
  for (const e of entries) {
    for (const x of [...(Array.isArray(e.expansions) ? e.expansions : []), ...(Array.isArray(e.listed) ? e.listed : [])]) realKeys.add(expansionKey(x))
  }
  const seenIds = new Set()
  for (const q of qs) {
    const id = nonEmptyString(q?.id) ? q.id : ''
    const acr = nonEmptyString(q?.acr) ? q.acr : ''
    const answer = q?.answer
    const wrong = Array.isArray(q?.wrong) ? q.wrong : null
    const context = typeof q?.context === 'string' ? q.context : ''
    const entry = entries.find((e) => e.id === acr)

    // A1 shape (a context that is there but not text is a broken question, never read as "no context")
    if (q?.context !== undefined && q?.context !== null && q?.context !== '' && typeof q?.context !== 'string') add('A1', id, 'context must be text')
    if (!wrong || wrong.length !== 3 || !wrong.every((w) => nonEmptyString(w) && !/[‐-―<]/.test(w))) {
      add('A1', id, 'wrong must be exactly 3 non-empty strings without a dash or <')
    }
    if (!entry) {
      add('A1', id, `acr "${acr}" is not a package entry`)
    } else {
      const expansions = Array.isArray(entry.expansions) ? entry.expansions : []
      const at = expansions.indexOf(answer)
      if (at < 0) add('A1', id, `answer "${answer}" is not an expansion of ${acr}`)
      if (id !== `${acr}.${at}`) add('A1', id, `id must be "${acr}.${at}"`)
      if (seenIds.has(id)) add('A1', id, `id "${id}" is used twice`)
      // A1 context: required exactly when the acronym has 2+ meanings or another entry has its letters in another case
      const needCtx = expansions.length > 1 || entries.some((o) => o.id !== entry.id && String(o.acronym).toLowerCase() === String(entry.acronym).toLowerCase())
      if (needCtx && context.trim() === '') add('A1', id, 'context is required (2+ meanings or another acronym with these letters)')
      if (!needCtx && context !== '') add('A1', id, 'context only for 2+ meanings or a letter clash')
      if (context.trim() !== '' && at >= 0) {
        const cw = contextWords(context)
        const aw = String(answer).toLowerCase().split(/\W+/).filter((w) => w.length > 2)
        if (aw.some((w) => cw.includes(w))) add('A1', id, 'context names a word of the answer')
        if (cw.length < 2 || cw.length > 6) add('A1', id, 'context must be 2 to 6 words')
      }
    }
    seenIds.add(id)

    if (entry) {
      // A2 spells the acronym
      if (wrong) {
        for (const w of wrong) {
          if (typeof w === 'string' && !spellsAcronym(entry.acronym, w)) add('A2', id, `"${w}" cannot spell ${entry.acronym}`)
        }
      }
      // A3 never right (by meaning)
      if (typeof answer === 'string' && wrong) {
        const ak = expansionKey(answer)
        const seenKeys = new Set([ak])
        for (const w of wrong) {
          if (typeof w !== 'string') continue
          const k = expansionKey(w)
          if (k === ak) add('A3', id, `"${w}" means the answer`)
          else if (seenKeys.has(k)) add('A3', id, `"${w}" repeats an option`)
          else if (realKeys.has(k)) add('A3', id, `"${w}" is a real expansion or listed spelling`)
          seenKeys.add(k)
        }
      }
      // A4 parallel
      if (typeof answer === 'string' && wrong) {
        for (const w of wrong) {
          if (typeof w !== 'string') continue
          if (Math.abs(wordCount(w) - wordCount(answer)) > 1) add('A4', id, `"${w}" word count`)
          if (Math.abs(w.length - answer.length) > 0.4 * answer.length) add('A4', id, `"${w}" length ${w.length} vs ${answer.length}`)
        }
        // A4 case tell: at a word position, no option may be the only one capitalised, or the only one lower case, while
        // the other three agree. Only words starting with a letter count; options of different word counts are left to
        // the word-count rule (their positions shift).
        const opts = [answer, ...wrong]
        if (wrong.length === 3 && wrong.every((w) => typeof w === 'string')) {
          const ws = opts.map((s) => s.split(/[\s\-]+/).filter(Boolean))
          for (let i = 0; ws.every((w) => w.length === ws[0].length) && i < ws[0].length; i++) {
            const shape = ws.map((w) => (/^\p{Lu}/u.test(w[i]) ? 'U' : /^\p{Ll}/u.test(w[i]) ? 'L' : ''))
            if (shape.includes('')) continue
            const odd = shape.findIndex((s, k) => shape.filter((t, j) => j !== k && t !== s).length === 3)
            if (odd >= 0) add('A4', id, `"${opts[odd]}" is the only option ${shape[odd] === 'U' ? 'capitalised' : 'lower case'} at word ${i + 1}`)
          }
        }
      }
      // A6 sig
      if (q?.sig !== acrSig(entry)) add('A6', id, `sig must equal the package entry's (${acrSig(entry)})`)
    }
    // A7 per item: the answer is never the only option missing a word the other three share
    if (typeof answer === 'string' && wrong && wrong.every((w) => typeof w === 'string') && wrong.length === 3 && soleOdd(answer, wrong)) {
      add('A7', id, 'the answer is the only option missing a word the other three share')
    }
  }

  // A7 bank-wide: only over 20+ questions, one finding when any rule picks the answer over the limit
  if (qs.length >= 20) {
    const valid = qs.filter((q) => typeof q?.answer === 'string' && Array.isArray(q?.wrong) && q.wrong.length === 3 && q.wrong.every((w) => typeof w === 'string'))
    if (valid.length) {
      const l = wordShareLeak(valid)
      const over = Object.entries(l).filter(([, v]) => v > ACR_LEAK_MAX)
      if (over.length) add('A7', nonEmptyString(qs[0]?.id) ? qs[0].id : '', over.map(([k, v]) => `the ${k} rule picks the answer ${(100 * v).toFixed(1)}%`).join('; '))
    }
  }
  return out
}