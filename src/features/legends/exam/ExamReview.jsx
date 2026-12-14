// THE MOCK EXAM REVIEW (docs/plans/2026-11-16-exam-format-questions.md D7.7, D2.5): every question of a finished
// exam with the learner's answer, the right answer and the explanation, shown only AFTER Submit (never during the
// exam). Filters: all, missed, not answered, flagged, and one domain. The entries come from examReview.js (pure);
// letters are the ones the learner saw (display order), never the stored order.
// Not built yet (plan D7.10): the lesson link, Learn it, Add to deck and Report on each question.
import { useEffect, useMemo, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../../config/tokens'
import { ChunkyButton, Card } from '../../ui'
import { reviewEntry, reviewIndexes, reviewCounts } from './examReview'

const FILTERS = [
  { id: 'all', key: 'lgx_revFilterAll', count: 'all' },
  { id: 'missed', key: 'lgx_revFilterMissed', count: 'missed' },
  { id: 'unanswered', key: 'lgx_revFilterUnanswered', count: 'unanswered' },
  { id: 'flagged', key: 'lgx_revFilterFlagged', count: 'flagged' },
]
const STATUS_COLOR = { right: C.success, wrong: C.danger, unanswered: C.warning }
const STATUS_MARK = { right: '✓', wrong: '✗', unanswered: '○' }

export default function ExamReview({ t, run, pkg, domainName, onBack, startShow = 'missed' }) {
  const counts = useMemo(() => reviewCounts(run), [run])
  // Open on the misses when there are any (what a learner came for), else on everything.
  const [show, setShow] = useState(() => (counts[startShow] ? startShow : 'all'))
  const [domain, setDomain] = useState('')
  const list = useMemo(() => reviewIndexes(run, { show, domain }), [run, show, domain])
  const headRef = useRef(null)
  useEffect(() => { headRef.current?.focus({ preventScroll: false }) }, [])
  const domains = Object.keys(counts.byDomain).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  return (
    <div style={{ maxWidth: 760, margin: '20px auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14 }} data-exam-review>
      <Card style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 10, minWidth: 0 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <h2 ref={headRef} tabIndex={-1} style={{ margin: 0, fontFamily: FONT.display, fontSize: 24, color: C.ink, outline: 'none' }}>{t('lgx_revTitle')}</h2>
          {/* Back at the top too: with many questions shown the bottom one is a long scroll away. */}
          <ChunkyButton variant="ghost" color={C.info} onClick={onBack}>{t('lgx_revBack')}</ChunkyButton>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: C.inkDim, lineHeight: 1.5 }}>{t('lgx_revIntro')}</p>
        <div role="group" aria-label={t('lgx_revFilterLabel')} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FILTERS.map((f) => {
            const on = show === f.id
            return (
              <button key={f.id} type="button" aria-pressed={on} onClick={() => setShow(f.id)}
                className={on ? 'ui-tab ui-tab-current' : 'ui-tab'}
                style={{ padding: '8px 12px', borderRadius: RADIUS.md, border: `1.5px solid ${on ? C.info : C.border}`, background: on ? C.surfaceRaised : 'transparent', color: C.ink, fontWeight: on ? 800 : 600, fontSize: 13, cursor: on ? 'default' : 'pointer' }}>
                {t(f.key, { n: counts[f.count] })}
              </button>
            )
          })}
        </div>
        {domains.length > 1 && (
          <label style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 8, alignItems: 'center', fontSize: 13, color: C.inkDim }}>
            {t('lgx_revDomainLabel')}
            <select value={domain} onChange={(e) => setDomain(e.target.value)}
              style={{ padding: '6px 8px', borderRadius: RADIUS.sm, border: `1px solid ${C.border}`, background: C.surface, color: C.ink, fontSize: 13, width: '100%', minWidth: 0, maxWidth: 420, textOverflow: 'ellipsis' }}>
              <option value="">{t('lgx_revDomainAll')}</option>
              {domains.map((d) => <option key={d} value={d}>{domainName(d)} ({counts.byDomain[d]})</option>)}
            </select>
          </label>
        )}
        <p role="status" style={{ margin: 0, fontSize: 13, color: C.inkDim }}>{t('lgx_revShowing', { n: list.length, total: counts.all })}</p>
      </Card>
      {list.length === 0 && <Card><p style={{ margin: 0, color: C.inkDim }}>{t('lgx_examFilterEmpty')}</p></Card>}
      {list.map((i) => <ReviewQuestion key={i} t={t} e={reviewEntry(run, i)} total={counts.all} pkg={pkg} />)}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ChunkyButton color={C.info} onClick={onBack}>{t('lgx_revBack')}</ChunkyButton>
      </div>
    </div>
  )
}

function ReviewQuestion({ t, e, total, pkg }) {
  if (!e) return null
  const color = STATUS_COLOR[e.status]
  const right = e.options.filter((o) => o.ok)
  const others = e.options.filter((o) => !o.ok)
  const objTitle = objectiveTitle(pkg, e.obj)
  const statusText = t(`lgx_revStatus_${e.status}`)
  // `runner` is the STORED index of the closest wrong option: shown by the letter the learner saw, never the number.
  const close = Number.isInteger(e.runner) ? e.options.find((o) => o.stored === e.runner && !o.ok) || null : null
  // Select-N: which of the learner's picks were right and which were wrong (D2.5).
  const pickedRight = e.options.filter((o) => o.picked && o.ok).map((o) => o.letter)
  const pickedWrong = e.options.filter((o) => o.picked && !o.ok).map((o) => o.letter)
  return (
    <Card style={{ display: 'grid', gap: 10, minWidth: 0, borderLeft: `4px solid ${color}` }}>
      <section aria-labelledby={`rev-h-${e.index}`} style={{ display: 'grid', gap: 10, minWidth: 0 }} data-exam-review-q={e.status}>
        <h3 id={`rev-h-${e.index}`} style={{ margin: 0, fontSize: 14, color: C.inkDim, fontWeight: 700, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
          <span>{t('lgx_examQOf', { n: e.index + 1, total })}</span>
          <span style={{ color, fontWeight: 800 }}><span aria-hidden="true">{STATUS_MARK[e.status]} </span>{statusText}</span>
          {e.flagged && <span style={{ color: C.warning }}><span aria-hidden="true">⚑ </span>{t('lgx_examStFlagged')}</span>}
        </h3>
        {e.stem && <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: C.ink }}>{e.stem}</p>}
        {e.bullets.length > 0 && <ul style={{ margin: 0, paddingLeft: 20, color: C.ink, lineHeight: 1.5 }}>{e.bullets.map((b, k) => <li key={k}>{b}</li>)}</ul>}
        {e.artifact?.lines?.length > 0 && <Artifact t={t} artifact={e.artifact} />}
        <p style={{ margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.5, color: C.ink }}>{e.ask}</p>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
          {e.options.map((o) => (
            <li key={o.letter} style={{
              display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 8, padding: '8px 10px', borderRadius: RADIUS.md,
              border: `1.5px solid ${o.ok ? C.success : o.picked ? C.danger : C.border}`, color: C.ink, fontSize: 14, lineHeight: 1.45,
            }}>
              <span style={{ fontWeight: 800 }}>{o.letter}</span>
              <span style={{ minWidth: 0, display: 'grid', gap: 2 }}>
                <span lang="en" style={{ hyphens: 'auto', overflowWrap: 'anywhere', textDecoration: o.struck && !o.ok ? 'line-through' : 'none' }}>{o.t}</span>
                <span style={{ fontSize: 12, fontWeight: 700, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {o.ok && <span style={{ color: C.success }}><span aria-hidden="true">✓ </span>{t('lgx_revRightAnswer')}</span>}
                  {o.picked && <span style={{ color: o.ok ? C.success : C.danger }}>{t('lgx_revYourAnswer')}</span>}
                  {o.struck && <span style={{ color: C.inkDim }}>{t('lgx_revYouStruck')}</span>}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <div style={{ display: 'grid', gap: 8, padding: 12, borderRadius: RADIUS.md, background: C.bg, border: `1px solid ${C.border}`, minWidth: 0 }} data-exam-review-explain>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: C.ink }}>
            {t(right.length > 1 ? 'lgx_revAnswerMany' : 'lgx_revAnswer', { answer: right.map((o) => `${o.letter}, ${o.t}`).join('; ') })}
          </p>
          {e.pick > 1 && e.pickedLetters.length > 0 && (
            <p style={{ margin: 0, fontSize: 13, color: C.ink }}>
              {t('lgx_revPicks', { right: pickedRight.join(', ') || t('lgx_revNone'), wrong: pickedWrong.join(', ') || t('lgx_revNone') })}
            </p>
          )}
          {e.status === 'unanswered' && <p style={{ margin: 0, fontSize: 13, color: C.warning, fontWeight: 700 }}>{t('lgx_revNotAnswered')}</p>}
          {e.neg && <p style={{ margin: 0, fontSize: 13, color: C.inkDim }}>{t('lgx_revNegAsked')}</p>}
          {e.explain && <p style={{ margin: 0, fontSize: 14, color: C.ink, lineHeight: 1.55 }}>{e.explain}</p>}
          {e.detail && <p style={{ margin: 0, fontSize: 13, color: C.ink }}>{t('lgx_revDetail')} <b>"{e.detail}"</b></p>}
          {close && <p style={{ margin: 0, fontSize: 13, color: C.ink }}>{t('lgx_revRunner', { letter: close.letter, text: close.t })}{e.edge ? ` ${e.edge}` : ''}</p>}
          {others.some((o) => o.why) && (
            <div style={{ display: 'grid', gap: 4 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{t('lgx_revWhyOthers')}</div>
              <ul style={{ margin: 0, paddingLeft: 18, color: C.ink, fontSize: 13, lineHeight: 1.5, display: 'grid', gap: 3 }}>
                {others.filter((o) => o.why).map((o) => <li key={o.letter}><b>{o.letter}, {o.t}:</b> {o.why}</li>)}
              </ul>
            </div>
          )}
          {e.obj && <p style={{ margin: 0, fontSize: 12, color: C.inkDim }}>{t('lgx_revWhere', { id: e.obj, name: objTitle })}</p>}
        </div>
      </section>
    </Card>
  )
}

function Artifact({ t, artifact }) {
  const marks = new Set(Array.isArray(artifact.mark) ? artifact.mark : [])
  return (
    <figure style={{ margin: 0, minWidth: 0 }}>
      <figcaption style={{ fontSize: 12, fontWeight: 700, color: C.inkDim, marginBottom: 4 }}>{t('lgx_examExhibit')}</figcaption>
      <pre style={{ margin: 0, padding: 10, borderRadius: RADIUS.sm, border: `1px solid ${C.border}`, background: C.bg, color: C.ink, fontSize: 13, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
        {artifact.lines.map((line, k) => (
          <div key={k} style={marks.has(k) ? { background: C.surfaceRaised, fontWeight: 700 } : undefined}>
            {line}{marks.has(k) ? <span style={{ color: C.info, fontFamily: FONT.body, fontSize: 11 }}> ← {t('lgx_revKeyLine')}</span> : null}
          </div>
        ))}
      </pre>
    </figure>
  )
}

function objectiveTitle(pkg, obj) {
  for (const a of pkg?.areas || []) for (const s of a.sections || []) if (String(s.id) === String(obj)) return s.short || s.title || ''
  return ''
}
