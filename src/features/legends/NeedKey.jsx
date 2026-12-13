// "This needs an AI key" with the way to fix it: one button to Settings > AI & cost (the walk's judge: a small red
// line saying "Add one in Settings" left the learner to find Settings alone). `textKey` names what needs the key.
import { C, FONT, RADIUS } from '../../config/tokens'

export default function NeedKey({ ctx, textKey = 'lg_needKey', style }) {
  const { t } = ctx
  return (
    <div role="alert" data-need-key="" style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13, color: C.warning, fontWeight: 700, ...style }}>
      <span style={{ minWidth: 0 }}>{t(textKey)}</span>
      {ctx.openSettings && (
        <button type="button" onClick={() => ctx.openSettings('models')} style={{ flex: 'none', minHeight: 36, padding: '4px 12px', borderRadius: RADIUS.pill, border: `2px solid ${C.warning}`, background: 'transparent', color: C.ink, fontFamily: FONT.body, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
          ⚙️ {t('lg_addKeyBtn')}
        </button>
      )}
    </div>
  )
}
