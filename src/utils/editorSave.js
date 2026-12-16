// What the Deck editor writes for ONE field (pure, tested in editorSave.test.js).
//
// The editor is plain text. A changed field used to be rebuilt WHOLE from it, so every formatting on the field
// was lost except a "<b>Label:</b>" in one form (a "<b>Label</b>:" back went plain), with no warning, and kept
// images moved to the end (after the sound). The rule now:
// 1. A field whose text did not change is never written (byte-identical in Anki).
// 2. A changed field is merged LINE BY LINE: every line whose text is unchanged keeps its original HTML exactly
//    (bold, italic, images, sound, in place); only changed and new lines are built from the plain text. A changed
//    line keeps its leading bold label (either form) and its images.
// 3. Never a silent loss: a changed or removed line holding other formatting (italic, a colored span, a link...),
//    or a field whose HTML lines cannot be matched to its plain lines while it holds such formatting, is refused
//    ('formatting'). Furigana, tables, formulas and embeds stay refused as before ('markup').
// Returns { write: false } | { write: true, html } | { refuse: 'markup' | 'formatting' }.
import { fieldHtmlToPlain, escapePlainHtml, hasUnkeepableMarkup, keepFieldImages, fieldImages } from './fieldHtml.js'
import { splitCardLabel } from './cardLabel.js'

const IMG = /<img\b[^>]*>/gi
const CREDIT = /<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>/gu
const BOLD_LEAD = /^(\s*<(b|strong)>([^<]{1,30})<\/\2>)/i
const WRAP = /^(<(div|p)\b[^>]*>)([\s\S]*)(<\/\2>)$/i

// A plain line with its leading "Label:" bolded (the line is already HTML-escaped), as cardBackToHtml does.
const labelize = (line) => { const m = splitCardLabel(line); return m ? `<b>${m.label}${m.sep}</b>${m.rest}` : line }
const plainOf = (html) => fieldHtmlToPlain(html).replace(/\n$/, '')
const linesOf = (plain) => String(plain ?? '').split('\n')

// The field's HTML cut into one piece per line: on top-level <br>, and around top-level <div>/<p> blocks.
// `sep` is what stood before the piece ('' or the <br> tag). Nested blocks stay inside their piece.
export function fieldSegments(html) {
  const s = String(html || '')
  const out = []
  let depth = 0, cur = '', sep = '', last = 0, m
  const re = /<br\s*\/?>|<\/?(?:div|p)\b[^>]*>/gi
  const push = () => { out.push({ sep, html: cur }); sep = ''; cur = '' }
  while ((m = re.exec(s))) {
    const tag = m[0]
    cur += s.slice(last, m.index)
    last = re.lastIndex
    if (/^<br/i.test(tag)) {
      if (depth === 0) { push(); sep = tag } else cur += tag
    } else if (tag[1] !== '/') {
      if (depth === 0 && cur !== '') push() // an empty piece after a <br> gives its <br> to the block
      depth++
      cur += tag
    } else {
      cur += tag
      depth = Math.max(0, depth - 1)
      if (depth === 0) push()
    }
  }
  cur += s.slice(last)
  if (cur !== '' || sep) push()
  return out
}

// Formatting a plain-text rebuild would lose: any tag left after the images, the audio credit, a leading bold
// label and plain line structure (<br>, attribute-free <div>/<p>) are taken out.
export const hasRichFormatting = (html) => /<[a-z!/]/i.test(String(html || '')
  .replace(CREDIT, '').replace(IMG, '')
  .replace(/(^|<br\s*\/?>|<(?:div|p)>)\s*<(b|strong)>[^<]{1,30}<\/\2>/gi, '$1')
  .replace(/<br\s*\/?>|<\/?(?:div|p)>/gi, ''))

// Line diff (LCS): ops 'eq' (orig i = new j), 'del' (orig i), 'ins' (new j).
function diffLines(a, b) {
  const n = a.length, m = b.length
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const ops = []
  let i = 0, j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push({ op: 'eq', i, j }); i++; j++ } else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push({ op: 'del', i: i++ })
    else ops.push({ op: 'ins', j: j++ })
  }
  while (i < n) ops.push({ op: 'del', i: i++ })
  while (j < m) ops.push({ op: 'ins', j: j++ })
  // A run of removed lines followed by added ones (or the reverse) is a CHANGE, paired in order.
  const out = []
  for (let k = 0; k < ops.length;) {
    if (ops[k].op === 'eq') { out.push(ops[k++]); continue }
    const dels = [], ins = []
    while (k < ops.length && ops[k].op !== 'eq') (ops[k].op === 'del' ? dels : ins).push(ops[k++])
    const pairs = Math.min(dels.length, ins.length)
    for (let p = 0; p < pairs; p++) out.push({ op: 'chg', i: dels[p].i, j: ins[p].j })
    for (let p = pairs; p < dels.length; p++) out.push(dels[p])
    for (let p = pairs; p < ins.length; p++) out.push(ins[p])
  }
  return out
}

// A changed line built on its original piece: wrapper, leading bold label and images kept; null = refuse.
function changedLine(seg, line) {
  const w = seg.html.match(WRAP)
  const open = w ? w[1] : '', close = w ? w[4] : ''
  const inner = w ? w[3] : seg.html
  const imgs = inner.match(IMG) || []
  const lead = (inner.match(/^(?:\s*<img\b[^>]*>)+/i) || [''])[0]
  const leadImgs = lead.match(IMG) || []
  const tailImgs = imgs.slice(leadImgs.length)
  const body = inner.replace(IMG, '')
  const bold = body.match(BOLD_LEAD)
  const rest = bold ? body.slice(bold[1].length) : body
  if (hasRichFormatting(rest)) return null
  let text
  if (bold) {
    const label = fieldHtmlToPlain(bold[1]).trimStart()
    text = line.startsWith(label) ? bold[1] + escapePlainHtml(line.slice(label.length)) : labelize(escapePlainHtml(line))
  } else text = escapePlainHtml(line) // a line that had no bold label keeps its plain look
  return { sep: seg.sep, html: open + leadImgs.join('') + text + tailImgs.join('') + close }
}

export function planFieldWrite({ html, before, after }) {
  const orig = String(html || '')
  const edited = String(after ?? '')
  if (edited === String(before ?? '')) return { write: false }
  if (hasUnkeepableMarkup(orig)) return { refuse: 'markup' }
  const labeled = /<(b|strong)>[^<]{1,30}(?:[:：]<\/\1>|<\/\1>\s*[:：])/i.test(orig)
  const segs = fieldSegments(orig)
  const plains = segs.map((s) => plainOf(s.html))
  // Trailing pieces with no text (a picture or an empty line at the end) are not in the editor: kept as they are.
  let end = segs.length
  while (end > 0 && plains[end - 1] === '') end--
  const editable = segs.slice(0, end), tail = segs.slice(end)
  const base = String(fieldHtmlToPlain(orig)).replace(/\n+$/, '')
  const aligned = plains.slice(0, end).every((p) => !p.includes('\n')) && plains.slice(0, end).join('\n') === base
  if (!aligned) {
    // Lines that cannot be matched: the whole-field rebuild, only when it loses nothing.
    if (hasRichFormatting(orig)) return { refuse: 'formatting' }
    const rebuilt = labeled ? linesOf(edited).map((l) => labelize(escapePlainHtml(l))).join('<br>') : escapePlainHtml(edited).replace(/\n/g, '<br>')
    const out = keepFieldImages(rebuilt, [orig], { sounds: false })
    return out === orig ? { write: false } : { write: true, html: out }
  }
  const divStyle = editable.some((s) => WRAP.test(s.html)) && !editable.some((s) => /^<br/i.test(s.sep))
  const newLines = linesOf(edited)
  const parts = []
  for (const d of diffLines(plains.slice(0, end), newLines)) {
    if (d.op === 'eq') parts.push(editable[d.i])
    else if (d.op === 'chg') {
      const p = changedLine(editable[d.i], newLines[d.j])
      if (!p) return { refuse: 'formatting' }
      parts.push(p)
    } else if (d.op === 'del') {
      const seg = editable[d.i]
      const w = seg.html.match(WRAP)
      const inner = w ? w[3] : seg.html
      if (hasRichFormatting(inner.replace(BOLD_LEAD, ''))) return { refuse: 'formatting' }
      const imgs = fieldImages(seg.html)
      // A picture stays (the editor cannot show it, so removing its line is not removing it).
      if (imgs.length) parts.push({ sep: seg.sep, html: (w ? w[1] : '') + imgs.join('') + (w ? w[4] : '') })
    } else {
      const text = labeled ? labelize(escapePlainHtml(newLines[d.j])) : escapePlainHtml(newLines[d.j])
      parts.push(divStyle ? { sep: '', html: `<div>${text || '<br>'}</div>` } : { sep: '<br>', html: text })
    }
  }
  if (parts.length) parts[0] = { ...parts[0], sep: '' }
  const out = [...parts, ...tail].map((p, k) => (k === 0 && !parts.length ? p.html : p.sep + p.html)).join('')
  return out === orig ? { write: false } : { write: true, html: out }
}
