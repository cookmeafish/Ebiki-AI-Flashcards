// What the Deck editor writes for ONE field (pure, tested in editorSave.test.js).
//
// The editor is plain text. A changed field used to be rebuilt WHOLE from it, so every formatting on the field
// was lost except a "<b>Label:</b>" in one form (a "<b>Label</b>:" back went plain), with no warning, and kept
// images moved to the end (after the sound). The rule now:
// 1. A field whose text did not change is never written (byte-identical in Anki).
// 2. A changed field is merged LINE BY LINE: every line whose text is unchanged keeps its original HTML exactly
//    (bold, italic, images, sound, in place); only changed and new lines are built from the plain text. A changed
//    line keeps its leading bold label (a bold run ending in, or followed by, a colon) and its images.
// 3. Never a silent loss: a changed or removed line holding other formatting (any other bold, italic, a colored
//    span, a link...), or a field whose HTML lines cannot be matched to its plain lines while it holds such
//    formatting, is refused ('formatting'). Furigana, tables, formulas and embeds stay refused as before ('markup').
// The text of what is written always reads back as exactly what the learner typed (tested).
// Returns { write: false } | { write: true, html } | { refuse: 'markup' | 'formatting' | 'layout' | 'credit' } ('layout':
// a list or nested blocks whose lines cannot be matched, holding formatting; 'credit': a recording's credit line
// removed while the recording stays).
import { fieldHtmlToPlain, escapePlainHtml, hasUnkeepableMarkup, keepFieldImages, fieldImages, dropCreditTrailingBr } from './fieldHtml.js'
import { splitCardLabel } from './cardLabel.js'

const IMG = /<img\b[^>]*>/gi
const CREDIT = /<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>/gu
// A bold LABEL: "<b>Ejemplo:</b>" or "<b>Ejemplo</b>:" (also <strong>, full-width colon). Any other bold is formatting.
const LABEL_BOLD = String.raw`<(b|strong)>(?:[^<]{1,30}[:：](?:\s|&nbsp;)*<\/\2>|[^<]{1,30}<\/\2>(?=\s*[:：]))`
const BOLD_LEAD = new RegExp(String.raw`^(\s*${LABEL_BOLD})`, 'i')
const WRAP = /^(<(div|p)\b[^>]*>)([\s\S]*)(<\/\2>)$/i
const isBlock = (html) => WRAP.test(html)

// A plain line with its leading "Label:" bolded (the line is already HTML-escaped), as cardBackToHtml does.
const labelize = (line) => { const m = splitCardLabel(line); return m ? `<b>${m.label}${m.sep}</b>${m.rest}` : line }
const plainOf = (html) => fieldHtmlToPlain(html).replace(/\n$/, '')
const linesOf = (plain) => String(plain ?? '').split('\n')
const hasTag = (html) => /<[a-z!/]/i.test(String(html || ''))

// The field's HTML cut into one piece per line: on top-level <br>, and around top-level <div>/<p> blocks.
// `sep` is what stood before the piece ('' or the <br> tag). Nested blocks stay inside their piece.
// `open`: a block was never closed (the cut is not trusted).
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
  out.open = depth > 0
  return out
}

// Formatting a plain-text rebuild would lose: any tag left after the images, the audio credit, bold LABELS at a
// line start and plain line structure (<br>, attribute-free <div>/<p>) are taken out.
export const hasRichFormatting = (html) => hasTag(String(html || '')
  .replace(CREDIT, '').replace(IMG, '')
  .replace(new RegExp(String.raw`(^|<br\s*\/?>|<(?:div|p)>)(\s*)${LABEL_BOLD.replace('\\2', '\\3').replace('\\2', '\\3')}`, 'gi'), '$1$2')
  .replace(/<br\s*\/?>|<\/?(?:div|p)>/gi, ''))

// How alike two lines are (0..1): the same "Label:" counts as alike; else the shared start and end.
function likeness(a, b) {
  const la = splitCardLabel(a), lb = splitCardLabel(b)
  // The same label is alike; two lines with that label are told apart by the text after it.
  if (la && lb && la.label.trim().toLowerCase() === lb.label.trim().toLowerCase()) return 0.5 + 0.5 * likeness(la.rest, lb.rest)
  const x = a.toLowerCase(), y = b.toLowerCase()
  const max = Math.max(x.length, y.length)
  if (!max) return 1
  let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++
  let q = 0; while (q < x.length - p && q < y.length - p && x[x.length - 1 - q] === y[y.length - 1 - q]) q++
  return (p + q) / max
}

const PAIR_MIN = 0.3 // "clearly alike": the share of a line kept at its start and end

// Line diff (LCS): ops 'eq' (orig i = new j), 'chg' (orig i became new j), 'del' (orig i), 'ins' (new j), in order.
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
  // Between unchanged lines, a removed line and an added one are a CHANGE only when they are alike (the same label, or
  // most of the text), paired in order: paired by position, an edit took another line's bold label or picture.
  const out = []
  const allDels = ops.filter((o) => o.op === 'del').map((o) => o.i)
  const labelOf = (t) => { const l = splitCardLabel(t); return l ? l.label.trim().toLowerCase() : null }
  // A new line that looks like a line removed in ANOTHER stretch was moved there, not written in place of its neighbour.
  // Only when MORE like that line than like its own (a sibling sharing its label, deleted meanwhile, is no move).
  const movedIn = (j, own) => {
    const mine = Math.max(0, ...own.map((i) => likeness(a[i], b[j])))
    return allDels.some((i) => !own.includes(i) && likeness(a[i], b[j]) >= PAIR_MIN && likeness(a[i], b[j]) > mine)
  }
  for (let k = 0; k < ops.length;) {
    if (ops[k].op === 'eq') { out.push(ops[k++]); continue }
    const dels = [], ins = []
    while (k < ops.length && ops[k].op !== 'eq') (ops[k].op === 'del' ? dels : ins).push(ops[k++])
    // A changed line takes its original's style, label and picture only when the pairing is CERTAIN (three reviews
    // found every guess, by likeness or by position, giving a line another line's formatting): exactly one line
    // rewritten here, or lines sharing a "Label:" (wherever they moved, the closest text after the label first).
    // Anything else is a removal plus an addition: a removed line with formatting is refused, its picture is kept.
    const pairOf = new Map() // del index -> ins index
    if (dels.length === 1 && ins.length === 1) { if (!movedIn(ins[0].j, [dels[0].i])) pairOf.set(0, 0) }
    else {
      // A label pairs only when it is on ONE removed and ONE added line here (with more, which one was edited is
      // a guess: a review found the guess giving a line another line's style).
      const key = (t) => { const l = splitCardLabel(t); return l ? l.label.trim().toLowerCase() : null }
      const count = (list, f) => list.reduce((m, x) => { const k = key(f(x)); if (k != null) m.set(k, (m.get(k) || 0) + 1); return m }, new Map())
      const delKeys = count(dels, (d) => a[d.i]), insKeys = count(ins, (s) => b[s.j])
      dels.forEach((d, p) => {
        const k = key(a[d.i])
        if (k == null || delKeys.get(k) !== 1 || insKeys.get(k) !== 1) return
        pairOf.set(p, ins.findIndex((s) => key(b[s.j]) === k))
      })
    }
    // New lines in the new text's order; a removed line (it leaves only a kept picture, on a line of its own) goes at
    // its own place in the stretch: before the new line at its offset, and before any line changed from a later one.
    const delOf = new Map([...pairOf].map(([p, q]) => [q, p]))
    // A removed line's picture joins the new line at its offset (its caption rewritten) unless that new line is more
    // like another removed line (a moved line: the picture would land beside the wrong text) or is itself paired.
    const unpaired = dels.map((_, p) => p).filter((p) => !pairOf.has(p))
    unpaired.forEach((p) => {
      if (p >= ins.length || delOf.has(p)) return
      // Only a clear match carries it (a tie, or a shared last letter, is a guess: the picture keeps its own line).
      const mine = likeness(a[dels[p].i], b[ins[p].j])
      if (mine >= PAIR_MIN && !movedIn(ins[p].j, dels.map((d) => d.i)) && unpaired.every((o) => o === p || likeness(a[dels[o].i], b[ins[p].j]) < mine)) { dels[p] = { ...dels[p], into: ins[p].j }; ins[p] = { ...ins[p], from: dels[p].i } }
    })
    const done = new Set()
    const flush = (upTo) => dels.forEach((d, p) => { if (p < upTo && !pairOf.has(p) && !done.has(p)) { done.add(p); out.push(d) } })
    ins.forEach((s, q) => {
      flush(Math.max(q + 1, delOf.has(q) ? delOf.get(q) : 0))
      out.push(delOf.has(q) ? { op: 'chg', i: dels[delOf.get(q)].i, j: s.j } : s)
    })
    flush(dels.length)
  }
  return out
}

// A changed line built on its original piece: wrapper, leading bold label and images kept; null = refuse.
function changedLine(html, line) {
  const w = html.match(WRAP)
  const open = w ? w[1] : '', close = w ? w[4] : ''
  const inner = w ? w[3] : html
  const imgs = inner.match(IMG) || []
  const lead = (inner.match(/^(?:\s*<img\b[^>]*>)+/i) || [''])[0]
  const leadImgs = lead.match(IMG) || []
  const tailImgs = imgs.slice(leadImgs.length)
  const body = inner.replace(IMG, '')
  const bold = body.match(BOLD_LEAD)
  const rest = bold ? body.slice(bold[1].length) : body
  if (hasTag(rest.replace(/^<br\s*\/?>$/i, ''))) return null // any other tag (a second bold, italic, a span...) would be lost; Anki's blank line is <div><br></div>
  let text
  if (bold) {
    const label = fieldHtmlToPlain(bold[1]).trimStart()
    // The same label: "Ejemplos: abre" is a new label, not "Ejemplo" + "s" (half bold).
    const same = line.startsWith(label) && (/[:：]\s*$/.test(label) || /^\s*[:：]/.test(line.slice(label.length)))
    text = same ? bold[1] + escapePlainHtml(line.slice(label.length)) : labelize(escapePlainHtml(line))
  } else text = escapePlainHtml(line) // a line that had no bold label keeps its plain look
  return open + leadImgs.join('') + text + tailImgs.join('') + close
}

// A credit's hidden trailing <br> (fieldHtml.js dropCreditTrailingBr) is dropped before planning: kept, it read as a second
// line, the field failed line matching and an edit took the whole-field rebuild (credit link lost, layout flattened).
export { dropCreditTrailingBr }

export function planFieldWrite({ html, before, after }) {
  const orig = dropCreditTrailingBr(html)
  const edited = String(after ?? '')
  if (edited === String(before ?? '')) return { write: false }
  if (hasUnkeepableMarkup(orig)) return { refuse: 'markup' }
  const labeled = new RegExp('()' + LABEL_BOLD, 'i').test(orig) // '()' makes the tag group number 2, as LABEL_BOLD refers to it
  const segs = fieldSegments(orig)
  const plains = segs.map((s) => plainOf(s.html))
  // Trailing pieces with no text (a picture or an empty line at the end) are not in the editor: kept as they are.
  let end = segs.length
  while (end > 0 && plains[end - 1] === '') end--
  const base = String(fieldHtmlToPlain(orig)).replace(/\n+$/, '')
  const aligned = !segs.open && plains.slice(0, end).every((p) => !p.includes('\n')) && plains.slice(0, end).join('\n') === base
  if (!aligned) {
    // Lines that cannot be matched (a list, nested blocks): the whole-field rebuild, only when it loses nothing.
    if (hasRichFormatting(orig) || segs.open) return { refuse: 'layout' }
    const rebuilt = labeled ? linesOf(edited).map((l) => labelize(escapePlainHtml(l))).join('<br>') : escapePlainHtml(edited).replace(/\n/g, '<br>')
    const out = keepFieldImages(rebuilt, [orig], { sounds: false })
    if (out === orig) return { write: false }
    // A recording's credit link (CC-BY-SA) the rebuild could not put back (a credit nested inside another block):
    // refused, never written as plain text.
    // Counted per link (two recordings may share one), and only for a credit whose own recording is still in the
    // field: a recording the learner deleted takes its credit with it, as on the line-matched path.
    const need = new Map()
    for (const m of orig.matchAll(/(\[sound:[^\]]+\])?(?:\s|&nbsp;|<br\s*\/?>|<\/?div[^>]*>)*<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*(<a[^>]*>[^<]*<\/a>)/gu)) {
      // Let go only when the learner deleted BOTH: the recording AND the credit's own line (its text gone from the
      // edited text). A kept credit line, or a recording still on the card, keeps the link required.
      const creditText = fieldHtmlToPlain(m[2]).trim()
      const creditLineKept = edited.split('\n').some((l) => /\u{1F50A}/u.test(l) && creditText && l.includes(creditText))
      if (m[1] && !out.includes(m[1]) && !creditLineKept) continue
      need.set(m[2], (need.get(m[2]) || 0) + 1)
    }
    for (const [link, n] of need) if (out.split(link).length - 1 < n) return { refuse: 'credit' }
    return { write: true, html: out }
  }
  const editable = segs.slice(0, end)
  const divStyle = editable.some((s) => isBlock(s.html)) && !editable.some((s) => /^<br/i.test(s.sep))
  const newLines = edited === '' ? [] : linesOf(edited) // an emptied field has no lines (not one empty one)
  // Each part: its HTML and, when it is an original piece, its index (its separator is kept only beside its
  // original neighbour; anywhere else it is worked out: none next to a block, else a <br>).
  const parts = []
  const ops = diffLines(plains.slice(0, end), newLines)
  const carried = new Map() // new line index -> pictures of the removed line it replaced
  const kept = new Set(ops.filter((o) => o.op === 'eq' || o.op === 'chg').map((o) => o.i)) // original lines still there
  for (const d of ops) {
    if (d.op === 'eq') parts.push({ idx: d.i, html: editable[d.i].html })
    else if (d.op === 'chg') {
      const h = changedLine(editable[d.i].html, newLines[d.j])
      if (h == null) return { refuse: 'formatting' }
      parts.push({ idx: d.i, html: h })
    } else if (d.op === 'del') {
      const seg = editable[d.i]
      // The audio credit line goes with its recording when the learner removes both (audio deleted stays deleted).
      // Alone, it is refused ('credit'): a recording kept without its credit link would break its CC-BY-SA attribution.
      if (seg.html !== '' && seg.html.replace(CREDIT, '') === '') { // (an empty piece is a blank line, not a credit)
        // ...and only when no copy of that recording is left on the card.
        const tags = d.i > 0 ? plains[d.i - 1].match(/\[sound:[^\]]+\]/g) || [] : []
        if (tags.length && !kept.has(d.i - 1) && !tags.some((t) => edited.includes(t))) continue
        return { refuse: 'credit' }
      }
      const w = seg.html.match(WRAP)
      // A line's own style (centred, a class) would go with it: refused, never dropped.
      if (w && !/^<(div|p)>$/i.test(w[1])) return { refuse: 'formatting' }
      const inner = (w ? w[3] : seg.html).replace(IMG, '')
      if (hasTag(inner.replace(BOLD_LEAD, '').replace(/<br\s*\/?>/gi, ''))) return { refuse: 'formatting' } // Anki's blank line is <div><br></div>
      const imgs = fieldImages(seg.html)
      // A picture stays (the editor cannot show it, so removing its line is not removing it).
      if (imgs.length && d.into != null) carried.set(d.into, imgs.join('')) // to the start of the line that took its place
      else if (imgs.length) parts.push({ idx: null, html: (w ? w[1] : '') + imgs.join('') + (w ? w[4] : '') })
    } else {
      const text = (carried.get(d.j) || '') + (labeled ? labelize(escapePlainHtml(newLines[d.j])) : escapePlainHtml(newLines[d.j]))
      parts.push({ idx: null, html: divStyle ? `<div>${text || '<br>'}</div>` : text })
    }
  }
  segs.slice(end).forEach((s, k) => parts.push({ idx: end + k, html: s.html }))
  let out = ''
  parts.forEach((p, k) => {
    if (k === 0) { out += p.html; return }
    const prev = parts[k - 1]
    const sep = prev.idx != null && p.idx === prev.idx + 1 ? segs[p.idx].sep : (isBlock(prev.html) || isBlock(p.html) ? '' : '<br>')
    out += sep + p.html
  })
  return out === orig ? { write: false } : { write: true, html: out }
}
