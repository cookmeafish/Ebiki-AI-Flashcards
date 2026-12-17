import { describe, it, expect } from 'vitest'
import { restoreAudioLines, planAiFieldWrite, planMergeField, fieldPlain } from './aiFieldWrite'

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
})
