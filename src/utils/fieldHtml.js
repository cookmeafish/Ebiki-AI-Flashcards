// A card field's HTML and the plain text the Deck editor, bulk edit and merges work on (moved out of App.jsx
// so the editor's save rule, src/utils/editorSave.js, and its tests use the same converters).
import { cardHtmlForText, isHtmlTagName } from '../cards/html.js'

// A card field's HTML as the plain text the editor and the AI work on. Line breaks come from <br> AND
// block ends (</div>, </p>, …): Anki's own editor writes each line as a <div>, and converting only
// <br> fused those lines, which a bulk edit or a merge then wrote back. The basic entities are
// decoded so "&nbsp;" and "&lt;" are not shown or sent as literal text (the Anki write layer
// escapes a stray "<" again on the way back).
// Lines: a block that STARTS after text ("word<div>example</div>", older Anki and shared decks) breaks too
// (it fused into "wordexample"), a block boundary is one break, and "<div><br></div>" is one blank line.
// Only REAL tags are removed: a literal "<stdio.h>" or "a < b > c" stored unescaped was deleted by one save.
// Every entity is decoded ("caf&eacute;", "&#233;", "&rsquo;"), not just six: the rest showed as text and
// were saved back double-escaped.
export const decodeEntities = (s) => {
  if (!/&[#a-z0-9]+;/i.test(s)) return s
  try {
    // Inert parse of TEXT only (every "<" escaped first): no markup can come back out of it.
    const doc = new DOMParser().parseFromString('<!doctype html><body>' + s.replace(/</g, '&lt;'), 'text/html')
    return doc.body.textContent
  } catch {
    return s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  }
}
// Anki writes a recording's credit as <div>🔊&nbsp;<a>…</a><br></div>. That last <br> shows nothing, but it read as a
// blank line: the editor showed one Anki never does, and the save rule (utils/editorSave.js planFieldWrite) could not
// match the field line by line. Both read the field through this.
export const CREDIT_TRAILING_BR = /(<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>)<br\s*\/?>(<\/div>)/giu
export const dropCreditTrailingBr = (html) => String(html || '').replace(CREDIT_TRAILING_BR, '$1$2')

export const fieldHtmlToPlain = (v) => decodeEntities(cardHtmlForText(dropCreditTrailingBr(v)) // script bodies, furigana, table cells: see cardHtmlForText
  .replace(/<(div|p)>\s*<br\s*\/?>\s*<\/\1>/gi, '<$1></$1>')
  // Lists and nested blocks ("<ul><li>", "</div></div><div>"): one break per run, not a blank line per tag.
  .replace(/(?:<\/(?:div|p|li|tr|ul|ol)>\s*){2,}/gi, '</div>')
  .replace(/(?:<(?:div|p|li|tr|ul|ol)\b[^>]*>\s*){2,}/gi, '<div>')
  .replace(/<\/?(?:ul|ol)\b[^>]*>/gi, (t) => (t[1] === '/' ? '</div>' : '<div>'))
  .replace(/<\/(?:div|p|li|tr)>\s*<(?:div|p|li|tr)\b[^>]*>/gi, '\n')
  .replace(/<(?:br|hr)\b[^>]*>|<\/(?:div|p|li|tr)>/gi, '\n')
  .replace(/([^\n])<(?:div|p|li|tr)\b[^>]*>/gi, '$1\n')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<\/?([a-zA-Z][\w-]*)(?:\s[^<>]*)?\/?>/g, (m, name) => (isHtmlTagName(name) ? '' : m)))
  .replace(/\u00a0/g, ' ')

// The editor, bulk edit and merges hold PLAIN text (fieldHtmlToPlain decoded the entities), so it goes
// back HTML-escaped: a card about "&lt;div&gt;" was otherwise written as a real <div> and the text vanished.
export const escapePlainHtml =(v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// What that plain text cannot hold. Images are carried over (appended when the new text lost them: a typo
// fix on a back with a picture deleted the picture, and a merge deleted the only copy with the duplicate).
// Furigana, SVG, MathML and tables cannot be rebuilt from plain text, so a CHANGED field holding them is
// refused. Audio: see keepFieldImages.
export const fieldImages = (html) => String(html || '').match(/<img\b[^>]*>/gi) || []
export const hasUnkeepableMarkup = (html) => {
  const h = String(html || '')
  // Sub/superscripts carry MEANING (H2O, mc2): flattened, a typo fix on another line changed the formula.
  if (/<(ruby|svg|math|table|sub|sup)\b/i.test(h)) return true
  // Shared-deck markup plain text hides (a script, a style block, an embed or player): saved, it was deleted.
  if (/<(script|style|template|noscript|iframe|object|embed|audio|video)\b/i.test(h)) return true
  // A link (not our audio credit, which keepFieldImages restores): the edit kept its text and lost the address.
  // (The credit as Anki's own editor may rewrite it: "&nbsp;" after the speaker, a trailing <br>.)
  return /<a\b/i.test(h.replace(/<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>/gu, ''))
}
// A card's audio too: a rewrite that dropped the "[sound:...]" line left the card silent, so a missing sound
// tag comes back WITH its credit link (the CC-BY-SA attribution must stay a link).
// `{ blocks: true }`: in div layout the recording is its own block ("<div>[sound:x]</div>") and the credit the next
// one: paired too, returned without that block's closing tag. ONLY for bringing a duplicate's recording over (it
// arrived without its credit link): the flattened-credit restore keeps the plain pairing, since on a div field it
// turned safe refusals into writes the rebuild got wrong (recording moved, a blank line, the credit twice).
export const fieldSounds = (html, { blocks = false } = {}) => [...String(html || '').matchAll(blocks
  ? /(\[sound:[^\]]+\])(?:(?:<\/div>)?(<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>))?/gu
  : /(\[sound:[^\]]+\])(<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*<a[^>]*>[^<]*<\/a>(?:<br\s*\/?>)?<\/div>)?/gu)]
  .map((m) => m[1] + (m[2] || ''))
export const keepFieldImages = (newHtml, origHtmls, { sounds: keepSounds = true, oneSound = false } = {}) => {
  const have = new Set(fieldImages(newHtml))
  const add = [...new Set(origHtmls.flatMap(fieldImages))].filter((m) => !have.has(m))
  const origSounds = [...new Set(origHtmls.flatMap(fieldSounds))]
  // A recording whose credit was flattened to text ("[sound:x]🔊 Author · License", or on the next line) gets
  // its ORIGINAL sound + credit link back, in place: saved as text, the CC-BY-SA link was lost. Real HTML (the
  // credit is a <div> with a link) never matches, so an untouched field stays byte-identical.
  let text = String(newHtml || '').replace(/\[sound:([^\]]+)\](?:<br\s*\/?>|\n)?\u{1F50A} (?!<a)[^<\n]*/gu,
    (m, n) => {
      // Only when the line IS the original credit, word for word: a line the learner added to or edited is theirs
      // (it was swapped for the original and their words were lost); left as text, the write paths refuse it.
      const flat = (s) => s.replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ').trim()
      const line = flat(decodeEntities(m.slice(`[sound:${n}]`.length).replace(/^(?:<br\s*\/?>|\n)/i, '')))
      const orig = origSounds.find((x) => x.startsWith(`[sound:${n}]`) && x.length > `[sound:${n}]`.length)
      return orig && flat(fieldHtmlToPlain(orig.slice(`[sound:${n}]`.length))) === line ? orig : m
    }) // no linked original: keep the credit TEXT (it was deleted)
  // A MERGE keeps one recording: both notes' audio lines used to play back to back.
  if (oneSound) {
    let seen = false
    // credit matched as loosely as fieldSounds. A removed recording that was a line of its own (a <br> before it, or its
    // credit block after it) separated the text around it: that break is kept, else "dos" and "tres" fused into one word.
    // In div layout the recording is a block of its own and its credit the next block: both go together (left behind,
    // an empty line and a credit for a recording no longer on the card).
    const credit = '<div[^>]*>\u{1F50A}(?:\\s|&nbsp;)*<a[^>]*>[^<]*<\\/a>(?:<br\\s*\\/?>)?<\\/div>'
    const re = new RegExp(`<div>\\[sound:[^\\]]+\\]<\\/div>(?:${credit})?|(?:<br\\s*\\/?>)?\\[sound:[^\\]]+\\](?:${credit})?`, 'gu')
    text = text.replace(re, (m, at, s) => {
      if (!seen) { seen = true; return m }
      const before = s.slice(0, at), after = s.slice(at + m.length)
      const separated = /^<br|^<div|<\/div>$/i.test(m)
      const lineBefore = before !== '' && !/(?:<br\s*\/?>|<\/?(?:div|p)\b[^>]*>)$/i.test(before)
      const lineAfter = after !== '' && !/^(?:<br\s*\/?>|<\/?(?:div|p)\b[^>]*>)/i.test(after)
      if (separated) return lineBefore && lineAfter ? '<br>' : ''
      // Inline, glued between two words ("dos[sound:b]tres", the play button between them): they stay two words.
      // Only letters or digits on both sides, never a script written without spaces (Han, kana, Thai...), nor next
      // to punctuation or an entity, where the old join was right.
      const noSpaces = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u
      const l = before.slice(-1), r = after.slice(0, 1)
      return /[\p{L}\p{N}]/u.test(l) && /[\p{L}\p{N}]/u.test(r) && !noSpaces.test(l) && !noSpaces.test(r) ? ' ' : ''
    })
  }
  // Only when the new text holds NO audio: a merge stacked the duplicate's own recording next to the survivor's.
  // The recording comes with its credit link in either layout; a credit the field already shows is not added again.
  const bring = [...new Set(origHtmls.flatMap((h) => fieldSounds(h, { blocks: true })))][0]
  // "Already shows" compares what a reader sees: the same credit written with &nbsp; or a trailing <br> is the same.
  const tag = bring ? bring.slice(0, bring.indexOf(']') + 1) : ''
  const creditOf = (h) => [...String(h).matchAll(/<div[^>]*>\u{1F50A}(?:\s|&nbsp;)*(<a[^>]*>[^<]*<\/a>)/gu)].map((m) => fieldHtmlToPlain(m[1]).trim())
  const shown = bring && bring.length > tag.length && creditOf(text).includes(creditOf(bring)[0])
  const sounds = keepSounds && !/\[sound:/.test(text) && bring ? [shown ? tag : bring] : []
  let out = add.length ? text + (text ? '<br>' : '') + add.join('') : text
  if (sounds.length) out = out + (out ? '<br>' : '') + sounds.join('<br>')
  return out
}
