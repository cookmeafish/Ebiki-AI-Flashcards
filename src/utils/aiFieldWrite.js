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
const SOUND = /\[sound:[^\]]+\]/g
const plainOf = (html) => fieldHtmlToPlain(html).replace(/\n$/, '')

// The editor's starting text for a field (what `before` is in the editor).
export const fieldPlain = (html) => fieldHtmlToPlain(String(html || '')).replace(/\n+$/, '')

// The AI's text with the field's recording lines put back where the AI left them out.
export function restoreAudioLines(html, after) {
  const segs = fieldSegments(String(html || ''))
  const plains = segs.map((s) => plainOf(s.html))
  const audio = plains.map((p, i) => (p.match(SOUND) || []).length > 0 || CREDIT_PIECE.test(segs[i].html))
  if (!audio.some(Boolean)) return String(after ?? '')
  const text = String(after ?? '')
  const lines = text === '' ? [] : text.split('\n')
  // A field whose recording lines are all at its end (with nothing after them but blank lines): they go back at the
  // end. Otherwise each goes after the nearest earlier line the AI kept as it was, else at its own index.
  let lastText = -1
  plains.forEach((p, i) => { if (!audio[i] && p !== '') lastText = i })
  const has = (p) => {
    const tags = p.match(SOUND)
    return tags ? tags.every((t) => text.includes(t)) : lines.includes(p)
  }
  const out = [...lines]
  const tail = []
  plains.forEach((p, i) => {
    if (!audio[i] || has(p)) return
    if (i > lastText) { tail.push(p); return }
    let at = -1
    for (let k = i - 1; k >= 0 && at < 0; k--) if (plains[k] !== '') at = out.indexOf(plains[k]) // a credit follows its recording
    out.splice(at >= 0 ? at + 1 : Math.min(i, out.length), 0, p)
  })
  return [...out, ...tail].join('\n')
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
  const r = planAiFieldWrite({ html: keep, after })
  if (r.refuse) return r
  const out = keepFieldImages(r.write ? r.html : keep, [keep, ...dups], { oneSound: true })
  return out === keep ? { write: false } : { write: true, html: out }
}

// planFieldWrite for an AI suggestion: { write: false } | { write: true, html } | { refuse: kind }.
export function planAiFieldWrite({ html, after }) {
  const before = fieldPlain(html)
  return planFieldWrite({ html: String(html || ''), before, after: restoreAudioLines(html, after) })
}
