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
  const lines = ['Stem: ' + q.stem]
  if (Array.isArray(q.bullets) && q.bullets.length > 0) {
    lines.push('Bullets: ' + q.bullets.join(' | '))
  }
  if (q.artifact && Array.isArray(q.artifact.lines) && q.artifact.lines.length > 0) {
    lines.push('Exhibit: ' + q.artifact.lines.join(' | '))
  }
  lines.push('Ask: ' + q.ask)
  lines.push('Options:')
  for (const opt of q.options || []) {
    lines.push(opt.ok
      ? '- [CORRECT] ' + opt.t + ' (why: ' + opt.why + ')'
      : '- ' + opt.t + ' (why: ' + opt.why + ')')
  }
  lines.push('Explanation: ' + (q.explain || ''))
  return lines.join('\n')
}

// Finds the first balanced JSON object in text (plain, fenced, or in prose),
// respecting string literals. Returns null when there is none.
function firstJsonObject(text) {
  if (typeof text !== 'string') return null
  let depth = 0
  let start = -1
  let inString = false
  let escaped = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (inString) {
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') { inString = true; continue }
    if (ch === '{') {
      if (depth === 0) start = i
      depth++
    } else if (ch === '}') {
      if (depth > 0) {
        depth--
        if (depth === 0 && start >= 0) {
          try {
            const parsed = JSON.parse(text.slice(start, i + 1))
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
          } catch { /* keep scanning for a later object */ }
          start = -1
        }
      }
    }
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