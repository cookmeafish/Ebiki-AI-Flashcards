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
    expect(save(nested, swapLine(0, 'UNO'))).toEqual({ refuse: 'layout' })
    expect(save('Usos:<ul><li>uno</li><li>dos</li></ul>', swapLine(0, 'Usos del verbo:'))).toEqual({ refuse: 'layout' })
    expect(save('a<div>b', swapLine(1, 'B'))).toEqual({ refuse: 'layout' }) // a block never closed
    const nestedPlain = '<div>uno<br>dos</div>'
    expect(save(nestedPlain, swapLine(0, 'UNO'))).toEqual({ write: true, html: 'UNO<br>dos' })
  })
})

// The two independent reviews (2026-12-16): lines fused at the top, a bold that was not a label, wrong pairing.
describe('review cases', () => {
  it('a line added above the first line stays its own line (it was fused into it)', () => {
    expect(save('ventana', (p) => 'nueva\n' + p).html).toBe('nueva<br>ventana')
    expect(save('a<br>b', (p) => 'z\n' + p).html).toBe('z<br>a<br>b')
    expect(save(FIELDS.boldLabelInside, (p) => 'Nota: x\n' + p).html).toBe('<b>Nota:</b> x<br><b>Traducción:</b> window<br><b>Ejemplo:</b> abre la ventana')
    expect(save('a<br>b<br>c', () => 'c\na\nb').html).toBe('c<br>a<br>b')
    expect(save('perro<br>dog', (p) => '\n' + p)).toEqual({ write: true, html: '<br>perro<br>dog' })
  })
  it('removing the middle of three lines keeps the other two apart', () => {
    expect(save('a<div>b</div>c', () => 'a\nc').html).toBe('a<br>c')
  })
  it('a line added after a block in a mixed field adds no blank line', () => {
    expect(save('a<br>b<div>c</div>', (p) => p + '\nd').html).toBe('a<br>b<div>c</div>d')
  })
  it('a bold run that is not a label is formatting: changing its line is refused', () => {
    expect(save('<b>Verbos</b><br>comer', swapLine(0, 'Sustantivos'))).toEqual({ refuse: 'formatting' })
    expect(save('<b>perro</b> grande', () => 'el perro grande')).toEqual({ refuse: 'formatting' })
    expect(save('<b>Ejemplo:</b> <b>abre</b> la ventana', () => 'Ejemplo: abre la puerta')).toEqual({ refuse: 'formatting' })
    expect(save('<div><b>Verbos</b><br>comer</div>', swapLine(1, 'comida'))).toEqual({ refuse: 'layout' })
  })
  it('an edit pairs with the line it is like, never takes another line\'s label or picture', () => {
    expect(save('uno<br>dos<br><b>Ejemplo:</b> abre', () => 'UNO\nEjemplo: cierra').html).toBe('UNO<br><b>Ejemplo:</b> cierra')
    expect(save('<b>Traducción:</b> window<br>Ejemplo: abre', () => 'Ejemplo: cierra').html).toBe('Ejemplo: cierra')
    expect(save('uno<br><img src="a.jpg"><br><b>Ejemplo</b>: abre', () => 'UNO\nEjemplo: cierra').html).toBe('UNO<br><img src="a.jpg"><br><b>Ejemplo</b>: cierra')
  })
  it('removing the recording and its credit line removes both (audio deleted stays deleted)', () => {
    expect(save(FIELDS.soundCredit, () => 'window')).toEqual({ write: true, html: 'window' })
  })
  it('emptying a field with a picture at the end keeps only the picture', () => {
    expect(save(FIELDS.image, () => '')).toEqual({ write: true, html: '<img src="ventana.jpg">' })
  })
})

// The confirm passes of the two reviews (2026-12-17).
describe('confirm-pass cases', () => {
  it("Anki's blank line can be deleted or typed into", () => {
    expect(save('ventana<div><br></div><div>otra</div>', () => 'ventana\notra').html).toBe('ventana<div>otra</div>')
    expect(save('ventana<div><br></div><div>otra</div>', () => 'ventana\nnueva\notra').html).toBe('ventana<div>nueva</div><div>otra</div>')
    expect(save('<div>uno</div><div><br></div><div>dos</div>', () => 'uno\ndos').html).toBe('<div>uno</div><div>dos</div>')
    expect(save('<div>uno</div><div><br></div><div>dos</div>', () => 'uno\nmedio\ndos').html).toBe('<div>uno</div><div>medio</div><div>dos</div>')
  })
  it("a line rewritten in place keeps its own style and picture, even when no word is shared", () => {
    expect(save('<div style="text-align: center;">perro</div>', () => 'gato').html).toBe('<div style="text-align: center;">gato</div>')
    expect(save('<p class="big">perro</p>', () => 'gato').html).toBe('<p class="big">gato</p>')
    expect(save('<img src="perro.jpg">perro', () => 'gato').html).toBe('<img src="perro.jpg">gato')
    expect(save('<img src="x.png">uno<br>dos', () => 'otra cosa\ndos').html).toBe('<img src="x.png">otra cosa<br>dos')
  })
  it('removing a styled line is refused, never drops its style onto nothing', () => {
    expect(save('<div style="text-align: center;">perro</div><div>dos</div>', () => 'dos')).toEqual({ refuse: 'formatting' })
  })
  it('two lines with one label: the edit pairs with the one it is like, never takes the other\'s style', () => {
    expect(save('<div style="color:red">Ej: uno</div><div>Ej: dos</div>', () => 'Ej: dos!')).toEqual({ refuse: 'formatting' })
  })
  it('removing only the credit line while its recording stays is refused (the attribution link)', () => {
    expect(save(FIELDS.soundCredit, () => 'window\n[sound:ebiki-ventana.mp3]')).toEqual({ refuse: 'credit' })
    expect(save(FIELDS.soundCredit, () => 'window')).toEqual({ write: true, html: 'window' })
  })
  it('a renamed label is bolded whole, never half', () => {
    expect(save('<b>Ejemplo</b>: abre', () => 'Ejemplos: abre').html).toBe('<b>Ejemplos:</b> abre')
  })
  it('a bold label ending in a space before </b> is still a label', () => {
    expect(save('<b>Nota:&nbsp;</b>hola', () => 'Nota: adiós').html).toBe('<b>Nota:&nbsp;</b>adiós')
  })
})

// Third passes (2026-12-17): a line's formatting moves only where the pairing is certain.
describe('third-pass cases', () => {
  it('lines moved or rewritten together never give one line another line\'s style, label or picture', () => {
    expect(save('<b>Ejemplo:</b> abre<br>Nota: común', () => 'Nota: rara\nEjemplo: cierra').html).toBe('Nota: rara<br><b>Ejemplo:</b> cierra')
    expect(save('<div style="text-align: center;">Título</div><div>cuerpo</div>', () => 'cuerpo editado\nnueva')).toEqual({ refuse: 'formatting' })
    const pic = save('<img src="p.jpg">perro<br>una frase', () => 'una frase larga\ngato').html
    expect(pic).not.toMatch(/<img[^>]*>una frase/)
    expect(pic).toContain('<img src="p.jpg">')
    expect(save('<div style="color:red">rojo</div><div>azul</div>', () => 'azul oscuro\nrojo vivo')).toEqual({ refuse: 'formatting' })
    const moved = save('A<br><img src="i.jpg">B<br>C', () => 'B2\nA2\nC').html
    expect(moved).not.toMatch(/<img[^>]*>A2/)
    expect(moved).toContain('<img src="i.jpg">')
  })
  it('a label typed onto the other line of two rewritten ones keeps the field\'s bold label', () => {
    expect(save('<b>A:</b> a<br>plain', () => 'plain2\nA: a2').html).toBe('plain2<br><b>A:</b> a2')
  })
  it('deleting a blank line is never read as removing a credit', () => {
    expect(save('uno<br><br>dos', () => 'uno\ndos').html).toBe('uno<br>dos')
    expect(save('<b>A:</b> a<br><br><b>B:</b> b', () => 'A: a\nB: b').html).toBe('<b>A:</b> a<br><b>B:</b> b')
    expect(save('uno<br><br>dos<br>tres', () => 'uno\ndos\ntres').html).toBe('uno<br>dos<br>tres')
  })
  it('the credit goes with its recording wherever the recording sits on its line', () => {
    expect(save('w [sound:x.mp3]<div>\u{1F50A} <a href="u">S · CC</a></div>', () => '').html ?? '').toBe('')
    expect(save('w<br>w [sound:x.mp3]<div>\u{1F50A} <a href="u">S · CC</a></div>', () => 'w').html).toBe('w')
  })
})

// Fourth passes (2026-12-17).
describe('fourth-pass cases', () => {
  it('one label on several lines is never paired by a guess: a styled one is refused', () => {
    expect(save('<div style="color:red">Ej: rojo</div><div>Ej: azul</div><div>x</div>', () => 'Ej: verde\nx')).toEqual({ refuse: 'formatting' })
    expect(save('<b>Ej:</b> aaa<br><div style="color:red">Ej: bbb</div><b>Ej:</b> ccc', () => 'Ej: xxx\nEj: yyy')).toEqual({ refuse: 'formatting' })
  })
  it('a picture stays with the line that took its line\'s place (no extra blank line)', () => {
    const f = 'dog<br><img src="a.jpg"> a picture caption<br>hound'
    expect(save(f, () => 'dog x\n a picture caption x\nhound').html).toBe('dog x<br><img src="a.jpg"> a picture caption x<br>hound')
    expect(save(f, () => 'dog\n a picture caption x\nhound x').html).toBe('dog<br><img src="a.jpg"> a picture caption x<br>hound x')
    // A caption rewritten with no word in common is a guess: the picture keeps its own line at its place.
    expect(save('<img src="perro.jpg">perro<br>un animal', () => 'gato\nun felino').html).toBe('<img src="perro.jpg"><br>gato<br>un felino')
  })
  it('a near tie never carries a picture (fifth pass)', () => {
    expect(save('<img src="perro.jpg">perro<br>gato<br>pez', () => 'felino\ntrucha').html).not.toMatch(/<img[^>]*>felino/)
    expect(save('<div><img src="perro.jpg">perro</div><div>gato</div><div>pez</div>', () => 'felino\ntrucha').html).not.toMatch(/<img[^>]*>felino/)
    expect(save('<img src="perro.jpg">perro<br>animal', () => 'gato').html).not.toMatch(/<img[^>]*>gato/)
  })
  it('a line moved in from elsewhere is never a rewrite in place (fifth pass)', () => {
    const r = save('<img src="perro.jpg">perro<br>casa<br>Nota: algo', () => 'Nota: algo nuevo\ncasa').html
    expect(r).not.toMatch(/<img[^>]*>Nota/)
    expect(r).toContain('<img src="perro.jpg">')
  })
  it('a picture never joins a line moved from elsewhere', () => {
    const r = save('<img src="p.jpg">perro<br>una frase<br>fin', () => 'una frase larga\ngato\nfin').html
    expect(r).not.toMatch(/<img[^>]*>una frase/)
    expect(r).toContain('<img src="p.jpg">')
  })
  it('a credit stays while a copy of its recording stays', () => {
    expect(save('[sound:x.mp3]<br>[sound:x.mp3]<div>\u{1F50A} <a href="u">S</a></div>', () => '[sound:x.mp3]')).toEqual({ refuse: 'credit' })
  })
})

// Sixth pass (2026-12-17): a line edited while a look-alike elsewhere is deleted is still edited in place.
describe('sixth-pass cases', () => {
  it('editing a line while deleting a similar line elsewhere keeps its style, picture and label', () => {
    expect(save('<div style="text-align:center">Ej: uno</div><div>x</div><div>Ej: dos</div>', () => 'Ej: uno!\nx').html).toBe('<div style="text-align:center">Ej: uno!</div><div>x</div>')
    expect(save('<div style="text-align:center">casa</div><div>x</div><div>casas</div>', () => 'casa!\nx').html).toBe('<div style="text-align:center">casa!</div><div>x</div>')
    expect(save('<img src="a.jpg"><b>Ej:</b> uno<br>x<br><b>Ej:</b> dos', () => 'Ej: uno!\nx').html).toBe('<img src="a.jpg"><b>Ej:</b> uno!<br>x')
    expect(save('<img src="c.jpg">casa<br>x<br>casas', () => 'casa!\nx').html).toBe('<img src="c.jpg">casa!<br>x')
    expect(save('<b>Ej</b>: uno<br>x<br><b>Ej</b>: dos', () => 'Ej: uno!\nx').html).toBe('<b>Ej</b>: uno!<br>x')
  })
})

// Whatever is written reads back as exactly the text the learner typed (would have caught the fused lines).
describe('round trip: the written field reads back as the typed text', () => {
  const edits = (p) => {
    const ls = p.split('\n')
    const out = [(x) => x + '\nnueva línea', (x) => 'primera\n' + x, (x) => '\n' + x, () => ls.slice().reverse().join('\n'), () => [ls[ls.length - 1], ...ls.slice(0, -1)].join('\n')]
    ls.forEach((l, i) => {
      out.push(() => ls.map((x, k) => (k === i ? x + ' editado' : x)).join('\n'))
      out.push(() => ls.filter((_, k) => k !== i).join('\n'))
      out.push(() => [...ls.slice(0, i), 'insertada: sí', ...ls.slice(i)].join('\n'))
    })
    return out
  }
  for (const [kind, html] of Object.entries(FIELDS)) {
    if (/<img/.test(html)) continue // a picture keeps a line of its own the editor does not show
    it(kind, () => {
      for (const edit of edits(plain(html))) {
        const before = plain(html), after = edit(before)
        const r = planFieldWrite({ html, before, after })
        if (r.write) expect(plain(r.html), `${JSON.stringify(after)} -> ${r.html}`).toBe(after.replace(/\n+$/, ''))
      }
    })
  }
})

describe('fieldSegments', () => {
  it('one piece per line', () => {
    expect(fieldSegments('a<br>b').map((s) => s.html)).toEqual(['a', 'b'])
    expect(fieldSegments('a<div>b</div><div>c</div>').map((s) => s.html)).toEqual(['a', '<div>b</div>', '<div>c</div>'])
    expect([...fieldSegments('x<br><div>y</div>')]).toEqual([{ sep: '', html: 'x' }, { sep: '<br>', html: '<div>y</div>' }])
  })
})

// Anki writes a credit as <div>🔊&nbsp;<a>…</a><br></div>. That last <br> shows nothing, but it split the field's line
// matching, so an edit took the whole-field rebuild: the credit lost its link and the div layout was flattened.
// STATUS item 5 (b): a credit nested inside another block cannot be matched line by line; the whole-field rebuild
// wrote it as plain text, so the license link was lost. It keeps its link or the save is refused, never written without.
describe('a credit nested inside another block never loses its link', () => {
  const link = '<a href="https://example.org/a">Sp</a>'
  for (const html of [
    `<div>uno<div>\u{1F50A}&nbsp;${link}</div></div><div>tres</div>`,
    `<div>uno<br>[sound:a-invented.mp3]<div>\u{1F50A}&nbsp;${link}<br></div></div><div>tres</div>`,
  ]) {
    it(html, () => {
      const r = save(html, (p) => p.replace('tres', 'TRES'))
      expect(r.refuse === 'credit' || (r.write && r.html.includes(link))).toBe(true)
    })
  }
  it('two recordings sharing one credit link: both links kept, or refused', () => {
    const html = `<div>uno<br>[sound:a.mp3]<div>\u{1F50A}&nbsp;${link}</div>[sound:b.mp3]<br><div>\u{1F50A}&nbsp;${link}</div></div><div>tres</div>`
    const r = save(html, (p) => p.replace('tres', 'TRES'))
    expect(r.refuse === 'credit' || (r.write && r.html.split(link).length - 1 === 2)).toBe(true)
  })
  // A credit is let go only when its recording AND its own line are deleted: never written as text otherwise.
  const linkA = '<a href="https://example.org/a">Spa</a>'
  for (const [name, html, drop] of [
    ['a sound with no credit, then an unrelated credit: deleting the bare sound', `<div>uno<br>[sound:a.mp3]<br>texto<br>[sound:z.mp3]<br><div>\u{1F50A}&nbsp;${linkA}</div></div><div>tres</div>`, 'sound:z'],
    ['a credit before its sound: deleting the sound before it', `<div>uno<br>[sound:b.mp3]<br><div>\u{1F50A}&nbsp;${linkA}</div>[sound:a.mp3]</div><div>tres</div>`, 'sound:b'],
    ['deleting only the recording, keeping its credit line', `<div>uno<br>[sound:a.mp3]<div>\u{1F50A}&nbsp;${linkA}</div></div><div>tres</div>`, 'sound:a'],
  ]) {
    it(`${name}: link kept or refused`, () => {
      const r = save(html, (p) => p.split('\n').filter((l) => !l.includes(drop)).join('\n').replace('tres', 'TRES'))
      expect(r.refuse === 'credit' || (r.write && r.html.includes(linkA))).toBe(true)
    })
  }
  it('the learner deleting a nested recording AND its credit is written, as on the line-matched path', () => {
    const html = `<div>uno<br>[sound:a-invented.mp3]<div>\u{1F50A}&nbsp;${link}</div></div><div>tres</div>`
    const r = save(html, (p) => p.split('\n').filter((l) => !/sound:|\u{1F50A}/u.test(l)).join('\n'))
    expect(r.write).toBe(true)
    expect(r.html).not.toContain('sound:')
    expect(r.html).toContain('uno')
    expect(r.html).toContain('tres')
  })
})

describe('a credit Anki wrapped with a trailing <br> keeps its link', () => {
  const html = '<div>uno</div><div><b>Ej:</b> dos</div><div>[sound:a-invented.mp3]</div><div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a><br></div>'
  it('an edit to another line writes only that line', () => {
    const r = save(html, swapLine(0, 'UNO'))
    expect(r.write).toBe(true)
    expect(r.html).toContain('<a href="https://example.org/a">Sp</a>')
    expect(r.html).toContain('<div><b>Ej:</b> dos</div>')
    expect(r.html.startsWith('<div>UNO</div>')).toBe(true)
  })
  it('opened and saved unchanged, nothing is written', () => {
    expect(save(html, (p) => p).write).toBe(false)
  })
  it('a credit in the middle: the editor shows no blank line, and an edit after it adds none', () => {
    const mid = '<div>uno</div><div>[sound:a-invented.mp3]</div><div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a><br></div><div>dos</div>'
    expect(plain(mid)).toBe('uno\n[sound:a-invented.mp3]\n\u{1F50A} Sp\ndos')
    expect(save(mid, swapLine(3, 'DOS')).html).toBe('<div>uno</div><div>[sound:a-invented.mp3]</div><div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a></div><div>DOS</div>')
    expect(save(mid, swapLine(0, 'UNO')).html).not.toMatch(/<div><br><\/div>/)
  })
  it('<br> lines around the credit, and a real blank line after it, keep their count', () => {
    const br = 'uno<br>[sound:a-invented.mp3]<div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a><br></div>tres'
    expect(plain(br)).toBe('uno\n[sound:a-invented.mp3]\n\u{1F50A} Sp\ntres')
    expect(save(br, swapLine(0, 'UNO')).html).toBe('UNO<br>[sound:a-invented.mp3]<div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a></div>tres')
    const blank = '<div>uno</div><div>[sound:a-invented.mp3]</div><div>\u{1F50A}&nbsp;<a href="https://example.org/a">Sp</a><br></div><div><br></div><div>tres</div>'
    expect(plain(blank)).toBe('uno\n[sound:a-invented.mp3]\n\u{1F50A} Sp\n\ntres')
    expect((save(blank, swapLine(0, 'UNO')).html.match(/<div><br><\/div>/g) || []).length).toBe(1)
  })
})
