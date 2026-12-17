// An AI card suggestion that could not be written (it would lose the card's formatting) is never thrown away:
// it is shown beside the refusal with a Copy button, so the learner can apply it in Anki themselves (plan
// docs/plans/2026-12-17-ai-edit-paths.md, section 6). Used by bulk edit, duplicate merges, the feedback chat and the
// Leech Doctor. `parts` = [{ label, text }] (one per side or field); empty texts are left out.
import { useEffect, useRef, useState } from 'react'
import { C, RADIUS } from '../../config/tokens'
import { platform } from '../../platform'

const COPIED_MS = 2000

export default function CopySuggestion({ t, parts }) {
  const shown = (parts || []).filter((p) => p && typeof p.text === 'string' && p.text.trim())
  const [state, setState] = useState(null) // null | 'copied' | 'failed'
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  if (!shown.length) return null
  const text = shown.map((p) => (shown.length > 1 && p.label ? `${p.label}:\n${p.text}` : p.text)).join('\n\n')
  const copy = async () => {
    const ok = await platform.copyText(text)
    setState(ok ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState(null), COPIED_MS)
  }
  return (
    <div data-copy-suggestion style={{ marginTop: 8, border: `1px dashed ${C.border}`, borderRadius: RADIUS.sm, padding: '8px 10px', background: C.surface }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: C.inkDim }}>{t('ai_suggestionKept')}</span>
        <button onClick={copy} style={{ fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: RADIUS.sm, border: `1px solid ${C.border}`, background: 'transparent', color: C.ink, cursor: 'pointer' }}>
          {state === 'copied' ? t('ai_copied') : state === 'failed' ? t('ai_copyFailed') : t('ai_copySuggestion')}
        </button>
      </div>
      {shown.map((p, i) => (
        <div key={i} style={{ marginTop: 6 }}>
          {shown.length > 1 && p.label && <div style={{ fontSize: 11, fontWeight: 700, color: C.inkDim }}>{p.label}</div>}
          <div style={{ fontSize: 13, color: C.ink, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text' }}>{p.text}</div>
        </div>
      ))}
    </div>
  )
}
