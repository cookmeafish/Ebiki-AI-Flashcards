import { describe, it, expect } from 'vitest'
import { restoreAudioLines, planAiFieldWrite, planMergeField, fieldPlain, copyableText } from './aiFieldWrite'
import { keepFieldImages, fieldHtmlToPlain } from './fieldHtml'
import { planFieldWrite } from './editorSave'

// Invented cards (never the owner's).
const CREDIT = '<div>\u{1F50A} <a href="https://example.org/f">Speaker · CC BY-SA</a></div>'
const BACK = '<b>Traducción:</b> boat<br><b>Ejemplo:</b> el barco navega<br>[sound:ebiki-barco.mp3]' + CREDIT
// What an AI path reads of that back: no recording, no credit (noteText, the study snapshot).
const AI_READS = 'Traducción: boat\nEjemplo: el barco navega'

describe('the recording step: an AI path never removes audio', () => {
  it('puts the recording and its credit back at the end when the AI text lacks them', () => {
    expect(restoreAudioLines(BACK, 'Traducción: ship\nEjemplo: el barco navega'))
      .toBe('Traducción: ship\nEjemplo: el barco navega\n[sound:ebiki-barco.mp3]\n\u{1F50A} Speaker · CC BY-SA')
  })
  it('an AI rewrite of a back with a recording keeps the recording and credit byte for byte', () => {
    const r = planAiFieldWrite({ html: BACK, after: 'Traducción: ship\nEjemplo: el barco navega' })
    expect(r).toEqual({ write: true, html: '<b>Traducción:</b> ship<br><b>Ejemplo:</b> el barco navega<br>[sound:ebiki-barco.mp3]' + CREDIT })
  })
  it('the AI text exactly as it read the card writes nothing', () => {
    expect(planAiFieldWrite({ html: BACK, after: AI_READS })).toEqual({ write: false })
  })
  it('a recording the AI text already carries is not added twice', () => {
    const withTag = 'Traducción: ship\nEjemplo: el barco navega\n[sound:ebiki-barco.mp3]\n\u{1F50A} Speaker · CC BY-SA'
    expect(restoreAudioLines(BACK, withTag)).toBe(withTag)
  })
  it('a recording in the middle goes back after the line before it', () => {
    const mid = 'perro<br>[sound:ebiki-perro.mp3]' + CREDIT + 'dog'
    expect(restoreAudioLines(mid, 'perro\ncan')).toBe('perro\n[sound:ebiki-perro.mp3]\n\u{1F50A} Speaker · CC BY-SA\ncan')
    const r = planAiFieldWrite({ html: mid, after: 'perro\ncan' })
    expect(r.html).toContain('[sound:ebiki-perro.mp3]' + CREDIT)
  })
  it('a field with no recording is left to the AI text', () => {
    expect(restoreAudioLines('uno<br>dos', 'uno\ntres')).toBe('uno\ntres')
  })
  it('fieldPlain is the editor\'s starting text', () => {
    expect(fieldPlain('uno<br>dos<br>')).toBe('uno\ndos')
  })
})

// What every single-note AI path (bulk Accept, feedback chat, Leech Doctor) writes: the plan's "Done when" fields.
describe('an AI suggestion keeps what it did not change', () => {
  it('a bold label stays bold when its line is rewritten; other lines byte for byte', () => {
    expect(planAiFieldWrite({ html: BACK, after: 'Traducción: ship\nEjemplo: el barco navega' }).html)
      .toBe('<b>Traducción:</b> ship<br><b>Ejemplo:</b> el barco navega<br>[sound:ebiki-barco.mp3]' + CREDIT)
  })
  it('an italic word on a line the AI left alone stays italic', () => {
    const html = 'ventana<br>una <i>ventana</i> grande'
    expect(planAiFieldWrite({ html, after: 'window\nuna ventana grande' })).toEqual({ write: true, html: 'window<br>una <i>ventana</i> grande' })
  })
  it('a line with formatting the AI changed is refused, never flattened', () => {
    expect(planAiFieldWrite({ html: 'ventana<br>una <i>ventana</i> grande', after: 'ventana\nuna ventana pequeña' })).toEqual({ refuse: 'formatting' })
  })
  it("Anki's <div> lines keep their layout", () => {
    expect(planAiFieldWrite({ html: '<div>uno</div><div>dos</div><div>tres</div>', after: 'uno\nDOS\ntres' }).html).toBe('<div>uno</div><div>DOS</div><div>tres</div>')
  })
  it('a picture in the middle stays where it is', () => {
    expect(planAiFieldWrite({ html: 'uno<br><img src="p.jpg">dos<br>tres', after: 'uno\ndos\nTRES' }).html).toBe('uno<br><img src="p.jpg">dos<br>TRES')
  })
  it('furigana, a table or a link is refused as before', () => {
    expect(planAiFieldWrite({ html: '<ruby>漢<rt>かん</rt></ruby>', after: 'x' })).toEqual({ refuse: 'markup' })
  })
})

describe('a duplicate merge (the survivor is the base)', () => {
  it('the survivor keeps its labels, recording and credit; the duplicate\'s picture comes over', () => {
    const r = planMergeField({ keepHtml: BACK, dupHtmls: ['<img src="barco.jpg">boat, ship'], after: 'Traducción: boat, ship\nEjemplo: el barco navega' })
    expect(r.html).toContain('<b>Traducción:</b> boat, ship<br><b>Ejemplo:</b> el barco navega<br>[sound:ebiki-barco.mp3]' + CREDIT)
    expect(r.html).toContain('<img src="barco.jpg">')
  })
  it('a duplicate holding formatting is refused (its lines would come in flattened)', () => {
    expect(planMergeField({ keepHtml: 'boat', dupHtmls: ['<i>ship</i>'], after: 'boat\nship' })).toEqual({ refuse: 'formatting' })
  })
  it('markup on either side is refused', () => {
    expect(planMergeField({ keepHtml: 'boat', dupHtmls: ['<table><tr><td>x</td></tr></table>'], after: 'boat\nx' })).toEqual({ refuse: 'markup' })
  })
  it('one recording at most: a duplicate\'s second recording does not come over', () => {
    const r = planMergeField({ keepHtml: BACK, dupHtmls: ['ship<br>[sound:ebiki-ship.mp3]'], after: 'Traducción: boat\nEjemplo: el barco navega\nship' })
    expect((r.html.match(/\[sound:/g) || []).length).toBe(1)
  })
  it("a duplicate's credit text and recording tag in the merged text do not displace the survivor's", () => {
    const keep = 'boat<br>[sound:a.mp3]' + CREDIT
    const r = planMergeField({ keepHtml: keep, dupHtmls: ['ship<br>[sound:b.mp3]<div>\u{1F50A} <a href="u2">Other · CC</a></div>'], after: 'boat, ship\n[sound:b.mp3]\n\u{1F50A} Other · CC' })
    expect(r.html).toBe('boat, ship<br>[sound:a.mp3]' + CREDIT)
  })
})

// The review rounds' inputs (docs/reviews/2026-12-17-ai-edit-paths-review-*.md).
describe('recordings the AI never saw go back without harm', () => {
  const write = (html, after) => planAiFieldWrite({ html, after })
  it('a recording on a text line: the line takes its tag back, its text is never doubled', () => {
    expect(write('perro[sound:perro.mp3]', 'perro')).toEqual({ write: false })
    expect(write('perro[sound:perro.mp3]', 'el perro').html).not.toMatch(/perro<br>.*perro/)
    expect(write('perro[sound:perro.mp3]', 'el perro').html).toContain('[sound:perro.mp3]')
    expect(write('dog[sound:d.mp3]<br>Ejemplo: el perro', 'dog\nEjemplo: el perro ladra').html).toBe('dog[sound:d.mp3]<br>Ejemplo: el perro ladra')
    expect(write('<div>perro [sound:p.mp3]</div><div>dog</div>', 'perro\nhound').html).toBe('<div>perro [sound:p.mp3]</div><div>hound</div>')
    expect(write('[sound:a.mp3]perro<br>dog', '[sound:a.mp3]perro\nhound').html).toBe('[sound:a.mp3]perro<br>hound')
  })
  it('an unchanged suggestion over a credit Anki wrapped in a div writes nothing', () => {
    const html = '<div>uno</div><div><b>Ej:</b> dos</div><div>[sound:a.mp3]</div><div>\u{1F50A}&nbsp;<a href="u">Sp</a><br></div>'
    expect(write(html, 'uno\nEj: dos')).toEqual({ write: false })
    expect(write('uno<br>dos<br>[sound:a.mp3]<div>\u{1F50A}&nbsp;<a href="u">Sp</a><br></div>', 'uno\ndos')).toEqual({ write: false })
  })
  it('the recording is anchored on the nearest kept line after it when the lines before changed', () => {
    expect(write('a<br>b<br>[sound:x.mp3]' + CREDIT + '<i>c</i>', 'B\nc').html).toBe('B<br>[sound:x.mp3]' + CREDIT + '<i>c</i>')
    expect(restoreAudioLines('a<br>[sound:x.mp3]<br>c', 'new1\nnew2\nA\nc')).toBe('new1\nnew2\nA\n[sound:x.mp3]\nc')
  })
  it('equal lines are matched by position, not the first copy', () => {
    expect(restoreAudioLines('a<br>x<br>b<br>x<br>[sound:s.mp3]<br>c', 'a\nx\nb\nx\nC')).toBe('a\nx\nb\nx\n[sound:s.mp3]\nC')
  })
  it('the blank the AI was shown in place of the recording is reused, not doubled', () => {
    expect(write('uno<br>[sound:a.mp3]' + CREDIT + 'dos', 'UNO\n\ndos').html).toBe('UNO<br>[sound:a.mp3]' + CREDIT + 'dos')
  })
  it('a kept credit line keeps its recording before it; a reworded credit is not kept twice', () => {
    expect(restoreAudioLines('a<br>[sound:x.mp3]' + CREDIT, 'A\n\u{1F50A} Speaker · CC BY-SA')).toBe('A\n[sound:x.mp3]\n\u{1F50A} Speaker · CC BY-SA')
    expect(restoreAudioLines('a<br>[sound:x.mp3]' + CREDIT, 'A\n[sound:x.mp3]\n\u{1F50A} Speaker, CC')).toBe('A\n[sound:x.mp3]\n\u{1F50A} Speaker · CC BY-SA')
  })
})

describe('copyableText', () => {
  it('leaves out recording tags and credit lines, no double space where a tag was', () => {
    expect(copyableText('perro[sound:p.mp3]\nEjemplo: x\n[sound:a.mp3]\n\u{1F50A} Sp · CC')).toBe('perro\nEjemplo: x')
    expect(copyableText('perro [sound:p.mp3] dog')).toBe('perro dog')
    expect(copyableText('\u{1F50A} /pe.ro/\ndog')).toBe('\u{1F50A} /pe.ro/\ndog') // a pronunciation line is text
  })
})

describe('review round 2 (reviewer 2)', () => {
  const write = (html, after) => planAiFieldWrite({ html, after }).html
  it('a credit stays right after its recording when the lines around it are rewritten', () => {
    expect(write('perro<br>[sound:a.mp3]' + CREDIT + 'dog', 'PERRO\ncan')).toBe('PERRO<br>[sound:a.mp3]' + CREDIT + 'can')
    expect(write('[sound:a.mp3]' + CREDIT + 'uno<br>dos', 'UNO\nDOS')).toMatch(/^\[sound:a\.mp3\]<div>\u{1F50A}[^]*<\/div>UNO<br>DOS$/u)
    const two = write('a<br>[sound:1.mp3]' + CREDIT + 'b<br>[sound:2.mp3]<div>\u{1F50A} <a href="u2">Other · CC</a></div>c', 'A\nB\nC')
    expect(two).toMatch(/\[sound:1\.mp3\]<div>\u{1F50A} <a href="https:\/\/example\.org\/f">/u)
    expect(two).toMatch(/\[sound:2\.mp3\]<div>\u{1F50A} <a href="u2">/u)
  })
  it('a CHANGED suggestion keeps a credit Anki wrapped with a trailing <br> as a link, layout kept', () => {
    const html = '<div>uno</div><div><b>Ej:</b> dos</div><div>[sound:a.mp3]</div><div>\u{1F50A}&nbsp;<a href="u">Sp</a><br></div>'
    const r = planAiFieldWrite({ html, after: 'UNO\nEj: dos' })
    expect(r.html).toContain('<a href="u">Sp</a>')
    expect(r.html).toContain('<div><b>Ej:</b> dos</div>')
    expect(r.html.startsWith('<div>UNO</div>')).toBe(true)
  })
  it('a rewritten line that held a recording keeps its tag on that line', () => {
    expect(write('perro [sound:perro.mp3]', 'Perro')).toBe('Perro [sound:perro.mp3]')
    expect(write('uno<br>dos [sound:a.mp3]<br>tres', 'uno\nDOS\ntres')).toBe('uno<br>DOS [sound:a.mp3]<br>tres')
    expect(write('[sound:a.mp3]perro<br>dog', 'el perro\ndog')).toBe('[sound:a.mp3]el perro<br>dog')
  })
  it("the AI's own 🔊 line is kept beside the field's credit; a real blank after a recording stays", () => {
    expect(restoreAudioLines('uno<br>[sound:a.mp3]' + CREDIT, 'UNO\n\u{1F50A} escucha dos veces')).toBe('UNO\n\u{1F50A} escucha dos veces\n[sound:a.mp3]\n\u{1F50A} Speaker · CC BY-SA')
    expect(restoreAudioLines('uno<br>[sound:a.mp3]' + CREDIT + '<br>dos', 'UNO\n\ndos')).toBe('UNO\n[sound:a.mp3]\n\u{1F50A} Speaker · CC BY-SA\n\ndos')
  })
})

describe('STATUS item 6: a duplicate recording brought over keeps its credit link', () => {
  const credit = '<div style="font-size:smaller">\u{1F50A} <a href="https://example.org/d">D · CC BY-SA 4.0</a></div>'
  it('div layout: the recording and its credit arrive together', () => {
    const r = planMergeField({ keepHtml: '<div>uno</div><div>dos</div>', dupHtmls: [`<div>uno</div><div>[sound:d.mp3]</div>${credit}`], after: 'uno\ndos\nmas' })
    expect(r.html).toContain('[sound:d.mp3]')
    expect(r.html).toContain('<a href="https://example.org/d">D · CC BY-SA 4.0</a>')
    expect(r.html).not.toMatch(/\[sound:d\.mp3\]<\/div>/) // no stray closing tag carried over
  })
  it('<br> layout keeps working', () => {
    const r = planMergeField({ keepHtml: 'uno<br>dos', dupHtmls: [`uno<br>[sound:d.mp3]${credit}`], after: 'uno\ndos\nmas' })
    expect(r.html).toContain(`[sound:d.mp3]${credit}`)
  })
})

// A credit LINE the learner added words to or edited is theirs: the credit restore never swaps it for the original
// (their words were lost); it is written as they typed it with the link, or refused, on every write path.
describe('item 6 review: words on a credit line are never thrown away', () => {
  const C = '<div>\u{1F50A} <a href="https://example.org/x">A · CC BY-SA 4.0</a></div>'
  const html = `<div>perro<br>gato</div><div>[sound:a.mp3]</div>${C}`
  for (const after of [
    'perro\ngato\n[sound:a.mp3]\n\u{1F50A} A · CC BY-SA 4.0 plus my note',
    'perro\ngato\n[sound:a.mp3]\n\u{1F50A} A edited credit',
    'perro\ngato\n[sound:a.mp3]\u{1F50A} A · CC BY-SA 4.0 my words',
  ]) {
    const words = after.split('\u{1F50A} ')[1]
    const keeps = (r) => !!r.refuse || (r.write === false) || fieldPlain(r.html).includes(words)
    it(`editor: ${words}`, () => {
      const before = fieldHtmlToPlain(html).replace(/\n+$/, '')
      expect(keeps(planFieldWrite({ html, before, after }))).toBe(true)
    })
    it(`AI: ${words}`, () => expect(keeps(planAiFieldWrite({ html, after }))).toBe(true))
    it(`merge: ${words}`, () => expect(keeps(planMergeField({ keepHtml: html, dupHtmls: [], after }))).toBe(true))
  }
})

// The div pairing is for bringing a duplicate's recording over only: elsewhere a div field still refuses what the
// whole-field rebuild would get wrong (each of these was written wrong while the restore used the div pairing).
describe('item 6 review: div fields the rebuild would get wrong are still refused', () => {
  const C = '<div>\u{1F50A} <a href="https://example.org/x">A · CC BY-SA 4.0</a></div>'
  const plainOk = (r, want) => !r.write || fieldPlain(r.html) === want
  it('AI edit: a recording inside a line never moves to the top', () => {
    const r = planAiFieldWrite({ html: `<div>perro<br>gato [sound:a.mp3]</div>${C}`, after: 'perro\ngato' })
    expect(!r.write || !r.html.startsWith('[sound:')).toBe(true)
  })
  const O = '<div><div>uno</div><div>dos</div></div><div>[sound:a.mp3]</div><div style="font-size:smaller">\u{1F50A}&nbsp;<a href="https://example.org/A">A · CC BY-SA</a></div><div>tres</div>'
  it('editor: no blank line appears after a restored credit', () => {
    const before = fieldPlain(O)
    const after = before.replace('dos', 'DOS')
    expect(plainOk(planFieldWrite({ html: O, before, after }), after)).toBe(true)
  })
  it('merge: no blank line appears after a restored credit', () => {
    const after = fieldPlain(O) + '\nmas'
    expect(plainOk(planMergeField({ keepHtml: O, dupHtmls: [], after }), after)).toBe(true)
  })
  it("merge: the survivor's own credit text is never swapped for a duplicate's", () => {
    const keep = '[sound:a.mp3]<br>\u{1F50A} Keeper · CC0'
    const out = keepFieldImages(keep, [keep, `<div>[sound:a.mp3]</div><div>\u{1F50A} <a href="https://example.org/o">Other · CC BY</a></div>`], { oneSound: true })
    expect(out).toBe(keep)
  })
  it('a credit naming "Ana & Luis" is restored with its link, not refused (the line is compared decoded)', () => {
    const f = '<div><div>uno</div><div>dos</div></div>[sound:a.mp3]<div>\u{1F50A}&nbsp;<a href="https://example.org/x">Ana &amp; Luis · CC BY-SA</a></div>tres'
    const before = fieldPlain(f), after = before.replace('dos', 'DOS')
    const r = planFieldWrite({ html: f, before, after })
    expect(r.write).toBe(true)
    expect(r.html).toContain('<a href="https://example.org/x">Ana &amp; Luis · CC BY-SA</a>')
  })
  it('merge: the same credit written another way (&nbsp;, a trailing <br>) is not added twice', () => {
    const keep = `<div>perro</div>${C}`
    const dupCredit = '<div>\u{1F50A}&nbsp;<a href="https://example.org/x">A · CC BY-SA 4.0</a><br></div>'
    const out = keepFieldImages(keep, [keep, `<div>perro</div><div>[sound:a.mp3]</div>${dupCredit}`], { oneSound: true })
    expect(out.split('example.org/x').length - 1).toBe(1)
    expect(out).toContain('[sound:a.mp3]')
  })
  it('merge: a credit the survivor already shows is not added twice', () => {
    const keep = `<div>perro</div>${C}`
    const out = keepFieldImages(keep, [keep, `<div>perro</div><div>[sound:a.mp3]</div>${C}`], { oneSound: true })
    expect(out.split('example.org/x').length - 1).toBe(1)
    expect(out).toContain('[sound:a.mp3]')
  })
})

describe('STATUS item 5: a merge dropping a second recording', () => {
  const c = (n) => `<div>\u{1F50A}&nbsp;<a href="https://example.org/${n}">Sp${n}</a></div>`
  it('(a) div layout: the dropped recording goes WITH its credit, and leaves no empty line', () => {
    const keepHtml = `<div>uno</div><div>[sound:a.mp3]</div>${c(1)}<div>dos</div><div>[sound:b.mp3]</div>${c(2)}<div>tres</div>`
    const r = planMergeField({ keepHtml, dupHtmls: ['uno'], after: 'uno\ndos\ntres' })
    expect(r.html).toBe(`<div>uno</div><div>[sound:a.mp3]</div>${c(1)}<div>dos</div><div>tres</div>`)
  })
  it('(c) a recording glued between two words leaves them two words', () => {
    const keepHtml = `uno<br>[sound:a.mp3]${c(1)}dos[sound:b.mp3]tres`
    const r = planMergeField({ keepHtml, dupHtmls: ['uno'], after: 'uno\ndostres' })
    expect(r.html).not.toContain('dostres')
    expect(r.html).toContain('dos tres')
  })
  // Only between two words: punctuation, scripts written without spaces and entities join as before.
  for (const [glued, joined] of [['(dos[sound:b.mp3])', '(dos)'], ['dos[sound:b.mp3].', 'dos.'], ['今日[sound:b.mp3]は', '今日は'], ['dos&nbsp;[sound:b.mp3]tres', 'dos&nbsp;tres']]) {
    it(`(c) ${glued} gets no space`, () => {
      expect(keepFieldImages(`[sound:a.mp3]${c(1)}${glued}`, [], { oneSound: true, sounds: false })).toBe(`[sound:a.mp3]${c(1)}${joined}`)
    })
  }
})

describe('a merge dropping a second recording never fuses the lines around it', () => {
  it('<br> layout: the words on either side stay on their own lines', () => {
    const c = (n) => `<div>\u{1F50A}&nbsp;<a href="https://example.org/${n}">Sp${n}</a><br></div>`
    const keepHtml = `uno<br>[sound:a.mp3]${c(1)}dos<br>[sound:b.mp3]${c(2)}tres`
    for (const after of ['uno\ndos\ntres', 'uno\ndos\ntres\ncuatro']) {
      const r = planMergeField({ keepHtml, dupHtmls: ['uno'], after })
      expect(r.html).not.toContain('dostres')
      expect(r.html).toMatch(/dos<br>tres/)
      expect(r.html).toContain('<a href="https://example.org/1">Sp1</a>') // the kept recording keeps its credit
    }
  })
})

describe('review round 3 (reviewer 2)', () => {
  it('a recording tag the AI kept is never written twice; only the lacking ones come back', () => {
    const r = planAiFieldWrite({ html: 'perro [sound:a.mp3] [sound:b.mp3]<br>dog', after: 'Perro [sound:a.mp3]\ndog' }).html
    expect((r.match(/\[sound:a\.mp3\]/g) || []).length).toBe(1)
    expect((r.match(/\[sound:b\.mp3\]/g) || []).length).toBe(1)
    expect(restoreAudioLines('uno<br>[sound:a.mp3][sound:b.mp3]<br>dos', 'UNO\n[sound:a.mp3]\ndos').match(/\[sound:a\.mp3\]/g).length).toBe(1)
  })
})

describe('review round 2 (reviewer 1, minor)', () => {
  it('a 🔊 pronunciation line that is not a credit can be edited', () => {
    expect(planAiFieldWrite({ html: '\u{1F50A} /pe.ro/<br>dog', after: '\u{1F50A} /ˈpe.ro/\ndog' }).html).toBe('\u{1F50A} /ˈpe.ro/<br>dog')
  })
  it('a credit stays beside its recording when every text line is rewritten', () => {
    expect(restoreAudioLines('perro<br>[sound:p.mp3]' + CREDIT + 'dog', 'X\nY')).toBe('X\n[sound:p.mp3]\n\u{1F50A} Speaker · CC BY-SA\nY')
  })
  it("a merge keeps a duplicate's pronunciation line", () => {
    const r = planMergeField({ keepHtml: 'boat', dupHtmls: ['\u{1F50A} /ʃɪp/<br>ship'], after: 'boat\n\u{1F50A} /ʃɪp/\nship' })
    expect(r.html).toBe('boat<br>\u{1F50A} /ʃɪp/<br>ship')
  })
})
