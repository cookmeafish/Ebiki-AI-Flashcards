// Settings > Anki & audio: the answer outbox (card store Phase 3, plan docs/plans/2026-12-16-card-store-phase3-outbox.md).
// The per-computer switch (off by default), what waits, and the answers that need the learner: a review done
// elsewhere meanwhile (conflict) or one Anki would not take (refused). Nothing changes without a click.
import { C } from '../config/tokens'
import { S } from '../styles/theme'

const when = (ms) => { try { return new Date(ms).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) } catch { return '' } }

// The rating buttons' own word, in sentence case inside a sentence ("GOOD" read as shouting).
function ratingWord(t, r) {
  const word = t(`study_rate${String(r || '').charAt(0).toUpperCase()}${String(r || '').slice(1)}`)
  return word.charAt(0) + word.slice(1).toLowerCase()
}

function rowText(t, a) {
  const card = a.front ? `"${a.front}"` : t('outbox_thisCard')
  const rating = ratingWord(t, a.rating)
  if (a.state === 'conflict') return t('outbox_conflictLine', { card, rating, when: when(a.otherReview?.id || a.answeredAt) })
  if (a.reason === 'notDue') return t('outbox_notDueLine', { card, rating })
  if (a.reason === 'deleted') return t('outbox_deletedLine', { card, rating })
  if (a.reason === 'noPreSchedule') return t('outbox_noPreScheduleLine', { card, rating })
  return t('outbox_refusedLine', { card, rating, reason: a.reason || '' })
}

export default function AnswerQueueCard({ t, card, fieldLabel, hint, on, status, problem, setOn, resolve }) {
  const counts = status?.counts || {}
  const waiting = (counts.pending || 0) + (counts.sending || 0) + (counts.uncertain || 0)
  const attention = Array.isArray(status?.attention) ? status.attention : []
  const btn = (color) => ({ ...S.ghostBtn, fontSize: 11, color, borderColor: `color-mix(in srgb, ${color} 35%, transparent)` })
  return (
    <div style={card} data-answer-queue>
      {fieldLabel(t('outbox_title'))}
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
        <input type="checkbox" checked={!!on} onChange={(e) => setOn(e.target.checked)}
          style={{ width: 16, height: 16, accentColor: C.brand, cursor: 'pointer' }} />
        <span style={{ fontSize: 12, color: C.ink, fontWeight: 600 }}>{t('outbox_toggle')}</span>
      </label>
      <div style={hint}>{t('outbox_desc')}</div>
      {/* Answers saved before the switch went off still go in (and still need the learner): shown either way. */}
      {(on || waiting > 0 || attention.length > 0 || status?.damaged > 0) && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {problem === 'collectionChanged' && <div style={{ fontSize: 12, color: C.warning, fontWeight: 600 }}>{t('outbox_collectionChanged')}</div>}
          {/* Above the count, so it never reads as one of the answers that need the learner. */}
          {status?.damaged > 0 && <div style={{ fontSize: 12, color: C.warning }}>{t(status.damaged === 1 ? 'outbox_damagedOne' : 'outbox_damaged', { n: status.damaged })}</div>}
          {problem === 'noDeviceId' &&<div style={{ fontSize: 12, color: C.warning, fontWeight: 600 }}>{t('outbox_noDeviceId')}</div>}
          <div style={{ fontSize: 12, color: C.ink }}>
            {waiting ? t(waiting === 1 ? 'outbox_waitingOne' : 'outbox_waiting', { n: waiting }) : attention.length ? t(attention.length === 1 ? 'outbox_needsYouListOne' : 'outbox_needsYouList', { n: attention.length }) : t('outbox_none')}
          </div>
          {waiting > 0 && Array.isArray(status?.waitingList) && status.waitingList.length > 0 && (
            <ul data-outbox-waiting-list style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: C.inkDim, lineHeight: 1.6, maxHeight: 160, overflowY: 'auto' }}>
              {status.waitingList.map((w) => (
                <li key={`${w.cardId}-${w.answeredAt}`}>{t('outbox_waitingItem', { card: w.front ? `"${w.front}"` : t('outbox_thisCard'), rating: ratingWord(t, w.rating), when: when(w.answeredAt) })}</li>
              ))}
            </ul>
          )}
          {waiting > 0 && <div style={hint}>{t('outbox_dontReviewElsewhere')}</div>}
          {status?.waitingAnkiWeb && waiting > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, color: C.inkDim }}>{t('outbox_waitingAnkiWeb')}</span>
              <button style={btn('var(--c-warning)')} onClick={() => resolve(null, 'sendAnyway')}>{t('outbox_sendAnyway')}</button>
            </div>
          )}
          {status?.wrongCollection && <div style={{ fontSize: 12, color: C.warning }}>{status.liveProfile ? t('outbox_wrongCollectionNamed', { n: status.wrongCollection.waiting, profile: status.liveProfile }) : t('outbox_wrongCollection')}</div>}
          {attention.map((a) => (
            <div key={a.key} data-outbox-row={a.state} style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
              <div style={{ fontSize: 12, color: C.ink, lineHeight: 1.5 }}>{rowText(t, a)}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                {a.state === 'conflict' && <button style={btn('var(--c-success)')} onClick={() => resolve(a.key, 'drop')}>{t('outbox_keepAnkis')}</button>}
                {a.state === 'conflict' && <button style={btn('var(--c-ink-dim)')} onClick={() => resolve(a.key, 'recordAnyway')}>{t('outbox_addMine')}</button>}
                {a.state === 'refused' && a.reason === 'notDue' && <button style={btn('var(--c-success)')} onClick={() => resolve(a.key, 'keepForLater')}>{t('outbox_keepForLater')}</button>}
                {a.state === 'refused' && <button style={btn('var(--c-ink-dim)')} onClick={() => resolve(a.key, 'drop')}>{t('outbox_drop')}</button>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
