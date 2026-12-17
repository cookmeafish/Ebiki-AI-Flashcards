// Writing an AI's suggested text into a card field (bulk edit Accept, feedback chat update_card, Leech Doctor,
// duplicate merges). Plan: docs/plans/2026-12-17-ai-edit-paths.md.
//
// The AI paths use the Deck editor's save rule (planFieldWrite): lines the AI left alone keep their HTML byte for
// byte, a changed line keeps its formatting only when the match is certain, and anything that would lose
// formatting is refused. One difference: the AI never SEES the card's recording. The text it reads has the
// [sound:] tag and its credit line stripped (noteText, the study snapshot), so its reply lacks them, and to the
// editor's rule a missing line is a line the learner deleted. An AI path never removes audio: every recording
// line and credit line of the field that the AI's text lacks is put back first, at its place.

import { fieldHtmlToPlain, hasUnkeepableMarkup, keepFieldImages } from './fieldHtml'
import { fieldSegments, planFieldWrite, hasRichFormatting } from './editorSave'

const CREDIT_PIECE = /^<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>$/u
const SOUND = /\[sound:[^\]]+\]/g // global: match / replace only (never .test: lastIndex)
const HAS_SOUND = /\[sound:[^\]]+\]/
// ALL trailing newlines: a credit Anki rewrote as <div>🔊&nbsp;<a>…</a><br></div> reads "🔊 Sp\n", and with one left on
// it never matched a line, so an unchanged suggestion rebuilt the whole field.
const plainOf = (html) => fieldHtmlToPlain(html).replace(/\n+$/, '')
const stripTags = (s) => String(s).replace(SOUND, '').trim()

// The editor's starting text for a field (what `before` is in the editor).
export const fieldPlain = (html) => fieldHtmlToPlain(String(html || '')).replace(/\n+$/, '')

// Longest common subsequence of two key lists ('' never matches): Map original index -> AI index, by POSITION
// (indexOf matched the first of two equal lines).
function alignLines(a, b) {
  const n = a.length, m = b.length
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    L[i][j] = a[i] !== '' && a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1])
  }
  const map = new Map()
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[i] !== '' && a[i] === b[j]) { map.set(i, j); i++; j++ } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++
  }
  return map
}

// The AI's text with the field's recordings put back where the AI left them out (it never saw them).
// - A line holding text AND a recording ("perro[sound:perro.mp3]") that the AI kept as text: that line gets its
//   original form back (the tag in place), never a second copy of the text.
// - A recording or credit line: after the nearest earlier text line the AI kept, else before the nearest later one
//   (by position); recordings that ended the field go back at the end. A blank line the AI was shown where the
//   recording was stripped is reused, not doubled.
export function restoreAudioLines(html, after) {
  const segs = fieldSegments(String(html || ''))
  const plains = segs.map((s) => plainOf(s.html))
  const credit = segs.map((s, i) => CREDIT_PIECE.test(s.html) || /^\u{1F50A}/u.test(plains[i]))
  const tagged = plains.map((p) => (p.match(SOUND) || []).length > 0)
  const pure = plains.map((p, i) => credit[i] || (tagged[i] && stripTags(p) === ''))
  if (!tagged.some(Boolean) && !credit.some(Boolean)) return String(after ?? '')
  const text = String(after ?? '')
  const creditPlains = new Set(plains.filter((p, i) => credit[i]))
  // A credit line the AI reworded is dropped (the field's own linked credit goes back): kept, it was a second credit.
  const lines = (text === '' ? [] : text.split('\n')).filter((l) => !(creditPlains.size && /^\u{1F50A}/u.test(l.trim()) && !creditPlains.has(l)))
  // Credit lines are keys too, so a recording whose credit the AI kept goes back BEFORE its credit.
  const map = alignLines(plains.map((p, i) => (credit[i] ? p : pure[i] ? '' : stripTags(p))), lines.map((l) => (/^\u{1F50A}/u.test(l) ? l : stripTags(l))))
  const out = [...lines]
  const missing = (p) => (p.match(SOUND) || []).some((t) => !text.includes(t))
  // Mixed lines first: the kept text line takes its original form back.
  const stillMissing = new Set()
  plains.forEach((p, i) => {
    if (!tagged[i] || pure[i] || !missing(p)) return
    if (map.has(i) && !HAS_SOUND.test(out[map.get(i)])) out[map.get(i)] = p
    else stillMissing.add(i) // its text was rewritten: the recording goes back as a line of its own
  })
  let lastText = -1
  plains.forEach((p, i) => { if (!pure[i] && p !== '') lastText = i })
  const after_ = new Map() // AI index -> lines to put after it (-1 = before the first line)
  const tail = []
  const used = new Set()
  const putAfter = (j, line) => after_.set(j, [...(after_.get(j) || []), line])
  const laterAnchor = (i) => { for (let k = i + 1; k < plains.length; k++) if (map.has(k)) return map.get(k) - 1; return null }
  plains.forEach((p, i) => {
    const restore = pure[i] ? (credit[i] ? !lines.includes(p) : missing(p)) : stillMissing.has(i)
    if (!restore) return
    const line = pure[i] ? p : (p.match(SOUND) || []).join('')
    if (i > lastText) { // recordings that ended the field: at the end, or before a credit line the AI kept
      const later = laterAnchor(i)
      if (later == null) { tail.push(line); return }
      putAfter(later, line); return
    }
    let at = null, fromLater = false
    for (let k = i - 1; k >= 0 && at == null; k--) if (map.has(k)) at = map.get(k)
    if (at == null) { at = laterAnchor(i); fromLater = at != null }
    if (at == null) at = Math.min(i, out.length) - 1
    // The blank the AI echoed in place of the stripped recording (the original had none there): reuse it. It sits
    // right after an earlier anchor, or right before a later one.
    const blank = fromLater ? at : at + 1
    if (out[blank] === '' && !used.has(blank) && plains[i - 1] !== '' && !(after_.get(at) || []).length) used.add(blank)
    putAfter(at, line)
  })
  const res = [...(after_.get(-1) || [])]
  out.forEach((l, j) => { if (!used.has(j)) res.push(l); res.push(...(after_.get(j) || [])) })
  return [...res, ...tail].join('\n')
}

// The suggestion as the learner pastes it into Anki: recording tags and credit lines left out (the card keeps its own).
export function copyableText(text) {
  return String(text || '').split('\n')
    .filter((l) => !/^\u{1F50A}/u.test(l.trim()) && !(HAS_SOUND.test(l) && stripTags(l) === ''))
    .map((l) => l.replace(SOUND, '').replace(/\s+$/, '')).join('\n').trim()
}

// A duplicate merge's CHANGED field: the survivor's field is the base (planAiFieldWrite), the duplicates' lines come in
// as plain text, so a duplicate field holding formatting or markup is refused (it would be flattened); pictures and
// the recording that live only on a duplicate come over (one recording at most, keepFieldImages).
// { write: false } | { write: true, html } | { refuse: kind }.
export function planMergeField({ keepHtml, dupHtmls, after }) {
  const keep = String(keepHtml || '')
  const dups = (dupHtmls || []).map((h) => String(h || ''))
  if ([keep, ...dups].some(hasUnkeepableMarkup)) return { refuse: 'markup' }
  if (dups.some(hasRichFormatting)) return { refuse: 'formatting' }
  // A duplicate's recording tag or credit text in the merged text is not the survivor's: dropped here (a stray
  // unlinked credit line was written, and the duplicate's tag displaced the survivor's own recording);
  // keepFieldImages below brings a duplicate's recording over, linked, when the survivor has none.
  const keepText = fieldPlain(keep)
  const keepLines = new Set(keepText.split('\n'))
  const own = []
  for (const l of String(after ?? '').split('\n')) {
    if (/^\u{1F50A}/u.test(l.trim()) && !keepLines.has(l)) continue // a duplicate's credit text
    const kept = l.replace(SOUND, (t) => (keepText.includes(t) ? t : ''))
    if (kept.trim() === '' && HAS_SOUND.test(l)) continue // a line that was only a duplicate's recording
    own.push(kept === l ? l : kept.replace(/\s+$/, ''))
  }
  const r = planAiFieldWrite({ html: keep, after: own.join('\n') })
  if (r.refuse) return r
  const out = keepFieldImages(r.write ? r.html : keep, [keep, ...dups], { oneSound: true })
  return out === keep ? { write: false } : { write: true, html: out }
}

// planFieldWrite for an AI suggestion: { write: false } | { write: true, html } | { refuse: kind }.
export function planAiFieldWrite({ html, after }) {
  const before = fieldPlain(html)
  return planFieldWrite({ html: String(html || ''), before, after: restoreAudioLines(html, after) })
}
