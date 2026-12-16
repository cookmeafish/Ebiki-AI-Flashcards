// Settings > Data & updates: Undo of the one-time "mini guardians" conversion of saved courses (store.js
// convertCourseMids / undoCourseMids; src/server/dataConversions.js 'career-mid-bosses'). Shown only while a mode's
// course was converted and not undone. Undo keeps every lesson and guardian finished; the command
// scripts/undo-career-mids.mjs does the same when the app is not at hand.
import { useEffect, useState } from 'react'
import { C } from '../../config/tokens'
import { S } from '../../styles/theme'
import { useFeatureCtx } from '../registry'
import { midsConverted, undoCourseMids } from './store'

export default function MidsUndoCard({ card, fieldLabel, hint }) {
  const ctx = useFeatureCtx()
  const [state, setState] = useState(null) // null = hidden | { modes, failed? } | 'busy' | 'done' | 'none'
  useEffect(() => {
    let live = true
    midsConverted().then((r) => { if (live && r.ok && r.modes.length) setState({ modes: r.modes }) }).catch(() => {})
    return () => { live = false }
  }, [])
  if (!ctx || !state) return null
  const { t } = ctx
  const busy = state === 'busy'
  const finished = state === 'done' || state === 'none'
  const undo = async () => {
    if (busy || finished || !state.modes || ctx.isDataSwitching?.()) return
    if (!(await ctx.confirm(t('lgc_midsUndoConfirm')))) return
    const modes = state.modes
    setState('busy')
    let any = false
    for (const id of modes) {
      const r = await undoCourseMids(Number(id) || id)
      if (r === 'failed') { setState({ modes, failed: true }); return } // the button stays: try again
      if (r === 'done') any = true
    }
    setState(any ? 'done' : 'none')
  }
  return (
    <div style={card} data-mids-undo>
      {fieldLabel(t('lgc_midsUndoTitle'))}
      <div style={hint}>{t('lgc_midsUndoText')}</div>
      {finished
        ? <div role="status" style={{ fontSize: 12, color: C.success, fontWeight: 700, marginTop: 8 }}>{t(state === 'done' ? 'lgc_midsUndone' : 'lgc_midsUndoNone')}</div>
        : <button type="button" onClick={undo} disabled={busy}
            style={{ ...S.ghostBtn, fontSize: 11, marginTop: 8, color: C.warning, borderColor: 'color-mix(in srgb, var(--c-warning) 30%, transparent)', opacity: busy ? 0.5 : 1, cursor: busy ? 'default' : 'pointer' }}>
            ↩ {t('lgc_midsUndo')}
          </button>}
      {state?.failed && <div role="alert" style={{ fontSize: 12, color: C.danger, marginTop: 8 }}>{t('lgc_midsUndoFailed')}</div>}
    </div>
  )
}
