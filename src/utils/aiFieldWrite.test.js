import { describe, it, expect } from 'vitest'
import { restoreAudioLines, planAiFieldWrite, fieldPlain } from './aiFieldWrite'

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
