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
const CREDIT_TRAILING_BR = /(<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>)<br\s*\/?>(<\/div>)/giu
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

// Per line of a field: does it hold a recording tag; is it a credit. A credit is the linked credit piece, or a 🔊
// line right after a recording; any other 🔊 line (a pronunciation line "🔊 /pe.ro/") is the learner's text.
function audioShape(segs, plains) {
  const tagged = plains.map((p) => (p.match(SOUND) || []).length > 0)
  const credit = segs.map((s, i) => CREDIT_PIECE.test(s.html) || (/^\u{1F50A}/u.test(plains[i]) && i > 0 && tagged[i - 1]))
  return { tagged, credit }
}
const creditLinesOf = (html) => {
  const segs = fieldSegments(String(html || ''))
  const plains = segs.map((s) => plainOf(s.html))
  const { credit } = audioShape(segs, plains)
  return plains.filter((p, i) => credit[i]).map((p) => p.trim())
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
  const { tagged, credit } = audioShape(segs, plains)
  const ownSpeakerLines = plains.some((p, i) => !credit[i] && /^\u{1F50A}/u.test(p))
  const pure = plains.map((p, i) => credit[i] || (tagged[i] && stripTags(p) === ''))
  if (!tagged.some(Boolean) && !credit.some(Boolean)) return String(after ?? '')
  const text = String(after ?? '')
  const creditPlains = new Set(plains.filter((p, i) => credit[i]))
  // A credit line the AI reworded is dropped (the field's own linked credit goes back): kept, it was a second credit.
  // Reworded = a 🔊 line naming a credit's speaker (its first word); any other 🔊 line is the AI's own text.
  const speakers = [...creditPlains].map((c) => c.replace(/^\u{1F50A}\s*/u, '').split(/[\s·,]+/)[0]).filter((w) => w.length > 1)
  const reworded = (l) => /^\u{1F50A}/u.test(l.trim()) && !creditPlains.has(l) && speakers.some((w) => l.includes(w))
  const lines = (text === '' ? [] : text.split('\n')).filter((l) => !(!ownSpeakerLines && reworded(l)))
  // Credit lines are keys too, so a recording whose credit the AI kept goes back BEFORE its credit.
  const map = alignLines(plains.map((p, i) => (credit[i] ? p : pure[i] ? '' : stripTags(p))), lines.map((l) => (/^\u{1F50A}/u.test(l) ? l : stripTags(l))))
  const out = [...lines]
  // Only the tags the AI's text LACKS go back: a tag it kept, put back again, played twice.
  const lacking = (p) => (p.match(SOUND) || []).filter((t) => !text.includes(t))
  const missing = (p) => lacking(p).length > 0
  // Mixed lines first: the kept text line takes its original form back.
  const stillMissing = new Set()
  plains.forEach((p, i) => {
    if (!tagged[i] || pure[i] || !missing(p)) return
    if (map.has(i)) {
      const j = map.get(i)
      if (!HAS_SOUND.test(out[j])) out[j] = p // the AI kept the text and dropped every tag: the original line
      else out[j] = out[j] + lacking(p).join('') // it kept some tags: only the others are added
      return
    }
    // Its text was rewritten. When exactly ONE new line took its place (the kept neighbours around it are one AI line
    // apart, and nothing else of the field was between them), the tag goes onto that line, at the same end as before;
    // else the recording goes back as a line of its own.
    let k0 = i - 1; while (k0 >= 0 && !map.has(k0)) k0--
    let k1 = i + 1; while (k1 < plains.length && !map.has(k1)) k1++
    const a = k0 >= 0 ? map.get(k0) : -1
    const b = k1 < plains.length ? map.get(k1) : out.length
    const onlyThis = plains.every((q, k) => k <= k0 || k >= k1 || k === i || pure[k])
    const j = a + 1
    if (onlyThis && b - a === 2 && out[j] !== undefined && out[j].trim() !== '') {
      const tags = lacking(p).join('')
      const lead = p.trimStart().startsWith('[sound:')
      out[j] = lead ? tags + (/^\s*\[sound:[^\]]+\]\s/.test(p) ? ' ' : '') + out[j] : out[j] + (/\s\[sound:[^\]]+\]\s*$/.test(p) ? ' ' : '') + tags
    } else stillMissing.add(i)
  })
  let lastText = -1
  plains.forEach((p, i) => { if (!pure[i] && p !== '') lastText = i })
  const after_ = new Map() // AI index -> lines to put after it (-1 = before the first line)
  const tail = []
  const used = new Set()
  const putAfter = (j, line) => after_.set(j, [...(after_.get(j) || []), line])
  const laterAnchor = (i) => { for (let k = i + 1; k < plains.length; k++) if (map.has(k)) return map.get(k) - 1; return null }
  const placed = new Map() // original index -> where it went (an AI index, or 'tail')
  plains.forEach((p, i) => {
    const restore = pure[i] ? (credit[i] ? !lines.includes(p) : missing(p)) : stillMissing.has(i)
    if (!restore) return
    const line = credit[i] ? p : lacking(p).join('')
    // A credit follows the recording it credits, wherever that went.
    if (credit[i] && placed.has(i - 1)) {
      const where = placed.get(i - 1)
      placed.set(i, where)
      if (where === 'tail') tail.push(line); else putAfter(where, line)
      return
    }
    if (i > lastText) { // recordings that ended the field: at the end, or before a credit line the AI kept
      const later = laterAnchor(i)
      if (later == null) { tail.push(line); placed.set(i, 'tail'); return }
      putAfter(later, line); placed.set(i, later); return
    }
    let at = null, fromLater = false
    for (let k = i - 1; k >= 0 && at == null; k--) if (map.has(k)) at = map.get(k)
    if (at == null) { at = laterAnchor(i); fromLater = at != null }
    if (at == null) at = Math.min(i, out.length) - 1
    // The blank the AI echoed in place of the stripped recording (the original had none there): reuse it. It sits
    // right after an earlier anchor, or right before a later one.
    const blank = fromLater ? at : at + 1
    let next = i + 1; while (next < plains.length && pure[next]) next++ // a real blank right after the recording stays
    // Anchored on the next kept line with a blank before it that the original had AFTER the recording: in front of it.
    if (fromLater && plains[next] === '' && out[at] === '' && !used.has(at)) at -= 1
    if (out[blank] === '' && !used.has(blank) && plains[i - 1] !== '' && plains[next] !== '' && !(after_.get(at) || []).length) used.add(blank)
    putAfter(at, line); placed.set(i, at)
  })
  const res = [...(after_.get(-1) || [])]
  out.forEach((l, j) => { if (!used.has(j)) res.push(l); res.push(...(after_.get(j) || [])) })
  return [...res, ...tail].join('\n')
}

// The suggestion as the learner pastes it into Anki: recording tags and credit lines left out (the card keeps its own).
export function copyableText(text) {
  const raw = String(text || '').split('\n')
  return raw
    .filter((l, i) => !(/^\u{1F50A}/u.test(l.trim()) && i > 0 && HAS_SOUND.test(raw[i - 1])) && !(HAS_SOUND.test(l) && stripTags(l) === ''))
    .map((l) => l.replace(SOUND, '').replace(/ {2,}/g, ' ').replace(/\s+$/, '')).join('\n').trim()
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
  const dupCredits = new Set(dups.flatMap(creditLinesOf))
  const own = []
  for (const l of String(after ?? '').split('\n')) {
    if (dupCredits.has(l.trim()) && !keepLines.has(l)) continue // a duplicate's credit text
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
  // Anki writes a credit as <div>🔊&nbsp;<a>…</a><br></div>; that last <br> shows nothing but reads as a second line,
  // and the field then failed line matching: a CHANGED suggestion took the whole-field rebuild and lost the credit's
  // link. Dropped from credit pieces only (the card looks the same).
  const field = String(html || '').replace(CREDIT_TRAILING_BR, '$1$2')
  return planFieldWrite({ html: field, before: fieldPlain(field), after: restoreAudioLines(field, after) })
}
