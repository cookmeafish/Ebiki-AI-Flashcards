// screen-lib.mjs — the pure half of the question pre-screen. Node built-ins only.
// Pure functions: questionText, parseVerdict, pendingIds.

function yesNo(value) {
  if (typeof value !== 'string') return ''
  const v = value.trim().toLowerCase()
  if (v === 'yes') return 'YES'
  if (v === 'no') return 'NO'
  return ''
}

function textOf(value) {
  return typeof value === 'string' ? value : ''
}

export function questionText(q) {
  const q0 = q || {}
  const field = (v) => (v == null ? '' : String(v))
  const lines = ['Stem: ' + field(q0.stem)]
  if (Array.isArray(q0.bullets) && q0.bullets.length > 0) {
    lines.push('Bullets: ' + q0.bullets.join(' | '))
  }
  if (q0.artifact && Array.isArray(q0.artifact.lines) && q0.artifact.lines.length > 0) {
    lines.push('Exhibit: ' + q0.artifact.lines.join(' | '))
  }
  lines.push('Ask: ' + field(q0.ask))
  lines.push('Options:')
  for (const opt of Array.isArray(q0.options) ? q0.options : []) {
    if (opt == null) continue
    lines.push(opt.ok
      ? '- [CORRECT] ' + field(opt.t) + ' (why: ' + field(opt.why) + ')'
      : '- ' + field(opt.t) + ' (why: ' + field(opt.why) + ')')
  }
  lines.push('Explanation: ' + (q0.explain || ''))
  return lines.join('\n')
}

// Finds the first JSON object in text (plain, fenced, or in prose), trying each '{' in turn
// (at most 64 starting '{' positions, so pathological replies stay fast):
// from that '{', track string literals and depth; if the balanced text does not parse into a
// plain object, try the next '{'. Returns null when there is none.
function firstJsonObject(text) {
  if (typeof text !== 'string') return null
  const s = text
  let start = s.indexOf('{')
  let attempts = 0
  while (start !== -1 && attempts < 64) {
    attempts++
    let depth = 0
    let inString = false
    let escaped = false
    for (let i = start; i < s.length; i++) {
      const ch = s[i]
      if (inString) {
        if (escaped) escaped = false
        else if (ch === '\\') escaped = true
        else if (ch === '"') inString = false
        continue
      }
      if (ch === '"') inString = true
      else if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) {
          try {
            const parsed = JSON.parse(s.slice(start, i + 1))
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
          } catch { /* not a valid object here; try the next '{' */ }
          break
        }
      }
    }
    start = s.indexOf('{', start + 1)
  }
  return null
}

const EMPTY_VERDICT = {
  negate: '', negate_text: '',
  complete: '', complete_text: '',
  offtype: '', offtype_text: '',
}

export function parseVerdict(text) {
  let obj = null
  try {
    obj = firstJsonObject(text)
  } catch {
    obj = null
  }
  if (!obj) return { ...EMPTY_VERDICT }
  return {
    negate: yesNo(obj.negate),
    negate_text: textOf(obj.negate_text),
    complete: yesNo(obj.complete),
    complete_text: textOf(obj.complete_text),
    offtype: yesNo(obj.offtype),
    offtype_text: textOf(obj.offtype_text),
  }
}

export function pendingIds(questions, doneLines) {
  const done = Array.isArray(doneLines) ? doneLines : []
  // Collect ids answered with a usable verdict.
  const answered = new Set()
  for (const line of done) {
    if (typeof line !== 'string' || line.trim() === '') continue
    const obj = firstJsonObject(line)
    if (!obj || typeof obj.id !== 'string' || obj.id === '') continue
    if (yesNo(obj.negate) !== '') answered.add(obj.id)
  }
  const out = []
  for (const q of questions || []) {
    if (q && !answered.has(q.id)) out.push(q.id)
  }
  return out
}