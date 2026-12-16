// The Deck editor's save rule (editorSave.js): an unchanged field is never written, a changed field keeps the
// HTML of every line it did not change, and formatting a plain-text rebuild would lose is refused, never dropped.
import { describe, it, expect } from 'vitest'
import { planFieldWrite, fieldSegments } from './editorSave.js'
import { fieldHtmlToPlain } from './fieldHtml.js'

const plain = (html) => fieldHtmlToPlain(html).replace(/\n+$/, '')
// The editor's round trip: open (plain text), change it with `edit`, save.
const save = (html, edit) => { const before = plain(html); return planFieldWrite({ html, before, after: edit(before) }) }
const swapLine = (i, text) => (p) => p.split('\n').map((l, k) => (k === i ? text : l)).join('\n')

// Every kind of field the editor meets (invented content).
const FIELDS = {
  plain: 'ventana',
  brLines: 'Traducción: window<br>Ejemplo: abre la ventana',
  divLines: '<div>Traducción: window</div><div>Ejemplo: abre la ventana</div>',
  ankiBlank: 'ventana<div><br></div><div>otra línea</div>',
  boldLabelInside: '<b>Traducción:</b> window<br><b>Ejemplo:</b> abre la ventana',
  boldLabelOutside: 'Traducción: window<br><b>Ejemplo</b>: abre la ventana',
  inline: 'la <b>ventana</b> es <i>grande</i> y <u>azul</u><br><span style="color: rgb(200, 0, 0);">rojo</span>',
  image: 'window<br><img src="ventana.jpg">',
  imageBeforeSound: 'Traducción: window<br><b>Ejemplo</b>: abre la ventana<br><img src="ventana.jpg"><br>[sound:ventana.mp3]',
  soundCredit: 'window<br>[sound:ebiki-ventana.mp3]<div>\u{1F50A} <a href="https://example.org/f">Speaker · CC BY-SA</a></div>',
  cloze: '{{c1::ventana::noun}} abierta',
  mathjax: '\\(x^2 + y\\) es la fórmula',
  link: 'ver <a href="https://example.org">la página</a>',
  entities: 'caf&eacute; &amp; t&eacute; &nbsp;ok',
  escapedText: 'a &lt; b y &lt;stdio.h&gt;',
  table: '<table><tr><td>ser</td><td>estar</td></tr></table>',
  ruby: '<ruby>窓<rt>まど</rt></ruby>',
  empty: '',
}

describe('an unchanged field is never written', () => {
  for (const [kind, html] of Object.entries(FIELDS)) {
    it(kind, () => { expect(save(html, (p) => p)).toEqual({ write: false }) })
  }
  it('a field changed and changed back is not written', () => {
    const html = FIELDS.imageBeforeSound
    expect(planFieldWrite({ html, before: plain(html) + '\nx', after: plain(html) })).toEqual({ write: false })
  })
})

describe('a changed field keeps every line it did not change', () => {
  it('editing one line keeps a bold label written "<b>Label</b>:" and the image before the sound', () => {
    const r = save(FIELDS.imageBeforeSound, swapLine(0, 'Traducción: windowpane'))
    expect(r).toEqual({ write: true, html: 'Traducción: windowpane<br><b>Ejemplo</b>: abre la ventana<br><img src="ventana.jpg"><br>[sound:ventana.mp3]' })
  })
  it('editing the labelled line keeps its label bold, in its own form', () => {
    const r = save(FIELDS.imageBeforeSound, swapLine(1, 'Ejemplo: cierra la ventana'))
    expect(r.html).toBe('Traducción: window<br><b>Ejemplo</b>: cierra la ventana<br><img src="ventana.jpg"><br>[sound:ventana.mp3]')
    expect(save(FIELDS.boldLabelInside, swapLine(1, 'Ejemplo: cierra')).html).toBe('<b>Traducción:</b> window<br><b>Ejemplo:</b> cierra')
  })
  it("Anki's <div> lines stay <div> lines, and a new line is one too", () => {
    expect(save(FIELDS.divLines, swapLine(1, 'Ejemplo: cierra')).html).toBe('<div>Traducción: window</div><div>Ejemplo: cierra</div>')
    expect(save(FIELDS.divLines, (p) => p + '\nNota: sí').html).toBe('<div>Traducción: window</div><div>Ejemplo: abre la ventana</div><div>Nota: sí</div>')
  })
  it('a blank line in Anki\'s form is kept when another line changes', () => {
    expect(save(FIELDS.ankiBlank, swapLine(2, 'nueva')).html).toBe('ventana<div><br></div><div>nueva</div>')
  })
  it('editing a plain line next to inline formatting keeps that formatting', () => {
    const html = 'Traducción: window<br>la <b>ventana</b> es <i>grande</i>'
    expect(save(html, swapLine(0, 'Traducción: pane')).html).toBe('Traducción: pane<br>la <b>ventana</b> es <i>grande</i>')
  })
  it('the sound and its credit link stay as they were when another line changes', () => {
    expect(save(FIELDS.soundCredit, swapLine(0, 'windows')).html).toBe(FIELDS.soundCredit.replace(/^window/, 'windows'))
  })
  it('adding a line to a labelled field bolds its label like a new card back; removing a line removes only it', () => {
    expect(save(FIELDS.boldLabelInside, (p) => p + '\nNota: común').html).toBe('<b>Traducción:</b> window<br><b>Ejemplo:</b> abre la ventana<br><b>Nota:</b> común')
    expect(save(FIELDS.brLines, (p) => p.split('\n')[1]).html).toBe('Ejemplo: abre la ventana')
  })
  it('a removed line holding a picture keeps the picture', () => {
    const html = 'uno<br><img src="a.jpg">dos<br>tres'
    expect(save(html, (p) => 'uno\ntres').html).toBe('uno<br><img src="a.jpg"><br>tres')
  })
  it('a changed line keeps its picture where it was', () => {
    expect(save('<img src="a.jpg">dos<br>tres', swapLine(0, 'DOS')).html).toBe('<img src="a.jpg">DOS<br>tres')
  })
  it('typed text that looks like HTML is written as text', () => {
    expect(save(FIELDS.escapedText, () => 'a < b y <stdio.h> y <div>').html).toBe('a &lt; b y &lt;stdio.h&gt; y &lt;div&gt;')
  })
  it('a plain field is rebuilt from its text, as before', () => {
    expect(save(FIELDS.plain, () => 'ventanas\nplural')).toEqual({ write: true, html: 'ventanas<br>plural' })
    expect(save(FIELDS.empty, () => 'nuevo')).toEqual({ write: true, html: 'nuevo' })
  })
})

describe('formatting that plain text cannot keep is refused, never dropped', () => {
  it('changing a line that holds italic, bold words, underline or a colored span', () => {
    expect(save(FIELDS.inline, swapLine(0, 'la ventana es pequeña'))).toEqual({ refuse: 'formatting' })
    expect(save(FIELDS.inline, swapLine(1, 'azul'))).toEqual({ refuse: 'formatting' })
  })
  it('removing a line that holds formatting', () => {
    expect(save(FIELDS.inline, (p) => p.split('\n')[1])).toEqual({ refuse: 'formatting' })
  })
  it('a link, a table, furigana: refused as before', () => {
    expect(save(FIELDS.link, () => 'ver otra')).toEqual({ refuse: 'markup' })
    expect(save(FIELDS.table, () => 'x')).toEqual({ refuse: 'markup' })
    expect(save(FIELDS.ruby, () => 'x')).toEqual({ refuse: 'markup' })
  })
  it('lines that cannot be matched to the HTML are rebuilt only when nothing would be lost', () => {
    const nested = '<div>uno<br><i>dos</i></div>'
    expect(save(nested, swapLine(0, 'UNO'))).toEqual({ refuse: 'formatting' })
    const nestedPlain = '<div>uno<br>dos</div>'
    expect(save(nestedPlain, swapLine(0, 'UNO'))).toEqual({ write: true, html: 'UNO<br>dos' })
  })
})

describe('fieldSegments', () => {
  it('one piece per line', () => {
    expect(fieldSegments('a<br>b').map((s) => s.html)).toEqual(['a', 'b'])
    expect(fieldSegments('a<div>b</div><div>c</div>').map((s) => s.html)).toEqual(['a', '<div>b</div>', '<div>c</div>'])
    expect(fieldSegments('x<br><div>y</div>')).toEqual([{ sep: '', html: 'x' }, { sep: '<br>', html: '<div>y</div>' }])
  })
})
