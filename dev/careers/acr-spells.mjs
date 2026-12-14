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
