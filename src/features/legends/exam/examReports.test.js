import { describe, it, expect } from 'vitest'
import { REPORT_REASONS, shapeReports, addReport, isReported, mergeReports, reportedCount } from './examReports.js'

// Invented ids; a question id is "<item>.<slot>", rev an integer.
describe('examReports', () => {
  it('REPORT_REASONS lists the four reasons in order', () => {
    expect(REPORT_REASONS).toEqual(['wrong-key', 'two-fit', 'unclear', 'other'])
  })
  it('shapeReports keeps only well-formed entries', () => {
    const raw = {
      'x1.2': { reason: 'unclear', at: 100, rev: 1 },
      'x1.3': { reason: 'nonsense', at: 100, rev: 1 },
      'x1.4': { reason: 'other', at: 'soon', rev: 1 },
      'x1.5': { reason: 'two-fit', at: 5, rev: 1.5 },
      '': { reason: 'other', at: 5, rev: 1 },
      'x1.6': null,
      'x1.7': { reason: 'wrong-key', at: 7, rev: 2, extra: 'dropped' },
    }
    expect(shapeReports(raw)).toEqual({ 'x1.2': { reason: 'unclear', at: 100, rev: 1 }, 'x1.7': { reason: 'wrong-key', at: 7, rev: 2 } })
    expect(shapeReports(null)).toEqual({})
    expect(shapeReports([1, 2])).toEqual({})
    expect(shapeReports('x')).toEqual({})
  })
  it('addReport returns a NEW object with the entry; refuses bad input by returning the same object', () => {
    const a = {}
    const b = addReport(a, { id: 'q9.1', rev: 3 }, 'two-fit', 50)
    expect(b).toEqual({ 'q9.1': { reason: 'two-fit', at: 50, rev: 3 } })
    expect(a).toEqual({})
    expect(addReport(b, { id: 'q9.1', rev: 3 }, 'bad', 60)).toBe(b)
    expect(addReport(b, { id: '', rev: 3 }, 'other', 60)).toBe(b)
    expect(addReport(b, null, 'other', 60)).toBe(b)
    // a question without rev counts as rev 0
    expect(addReport({}, { id: 'q2.2' }, 'other', 1)).toEqual({ 'q2.2': { reason: 'other', at: 1, rev: 0 } })
  })
  it('isReported only while the question rev is unchanged', () => {
    const r = { 'q9.1': { reason: 'unclear', at: 1, rev: 3 } }
    expect(isReported(r, { id: 'q9.1', rev: 3 })).toBe(true)
    expect(isReported(r, { id: 'q9.1', rev: 4 })).toBe(false)
    expect(isReported(r, { id: 'q9.2', rev: 3 })).toBe(false)
    expect(isReported(r, { id: 'q9.1' })).toBe(false)
    expect(isReported({ 'q2.2': { reason: 'other', at: 1, rev: 0 } }, { id: 'q2.2' })).toBe(true)
    expect(isReported(null, { id: 'q9.1', rev: 3 })).toBe(false)
    expect(isReported(r, null)).toBe(false)
  })
  it('mergeReports unions two copies; for one id the newer `at` wins; junk is dropped', () => {
    const a = { 'a.1': { reason: 'unclear', at: 10, rev: 1 }, 'b.1': { reason: 'other', at: 30, rev: 1 } }
    const b = { 'b.1': { reason: 'two-fit', at: 20, rev: 1 }, 'c.1': { reason: 'wrong-key', at: 5, rev: 2 }, bad: 7 }
    expect(mergeReports(a, b)).toEqual({ 'a.1': { reason: 'unclear', at: 10, rev: 1 }, 'b.1': { reason: 'other', at: 30, rev: 1 }, 'c.1': { reason: 'wrong-key', at: 5, rev: 2 } })
    expect(mergeReports(b, a)).toEqual(mergeReports(a, b))
    expect(mergeReports(null, undefined)).toEqual({})
  })
  it('reportedCount counts well-formed entries', () => {
    expect(reportedCount({ 'a.1': { reason: 'unclear', at: 10, rev: 1 }, x: 1 })).toBe(1)
    expect(reportedCount(undefined)).toBe(0)
  })
})
