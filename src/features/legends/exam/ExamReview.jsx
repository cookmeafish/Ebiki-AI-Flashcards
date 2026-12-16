// THE MOCK EXAM REVIEW (docs/plans/2026-11-16-exam-format-questions.md D7.7, D2.5): every question of a finished
// exam with the learner's answer, the right answer and the explanation, shown only AFTER Submit (never during the
// exam). Filters: all, missed, not answered, flagged, and one domain. The entries come from examReviewRows.js (pure);
// letters are the ones the learner saw (display order), never the stored order.
// Each question opens the course card it tests in a layer (Back or Esc closes only the layer, focus returns to its
// button): the lesson card itself, with Learn it, a memory hook and Add to deck. Not built yet: Report (D2.6).
import { useEffect, useMemo, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../../config/tokens'
import { ChunkyButton, Card, Modal } from '../../ui'
import { reviewEntry, reviewIndexes, reviewCounts } from './examReviewRows'
import { ItemCard } from '../NodeRun'
import { liveItems } from '../deck'
import { learnNeighbours } from '../career'
import { useNarrow } from '../CareerMap'

// The course card a question tests: its area and the card as the map holds it now (with its note id once added).
function cardFor(map, modeId, itemId) {
  if (!itemId) return null
  const area = (map?.areas || []).find((a) => (a.items || []).some((it) => it.id === itemId))
  if (!area) return null
  const it = liveItems(modeId, area.id, [itemId])[0] || area.items.find((x) => x.id === itemId)
  return it ? { area, it } : null
}

const FILTERS = [
  { id: 'all', key: 'lgx_revFilterAll', count: 'all' },
  { id: 'missed', key: 'lgx_revFilterMissed', count: 'missed' },
  { id: 'unanswered', key: 'lgx_revFilterUnanswered', count: 'unanswered' },
  { id: 'flagged', key: 'lgx_revFilterFlagged', count: 'flagged' },
]
const STATUS_COLOR = { right: C.success, wrong: C.danger, unanswered: C.warning }
const STATUS_MARK = { right: '✓', wrong: '✗', unanswered: '○' }

export default function ExamReview({ t, ctx, map, modeId, run, pkg, domainName, onBack, startShow = 'missed', isReported = () => false, onReport = null }) {
  // The card layer (D7.7): one at a time; closing it puts focus back on the button that opened it.
  const [cardOf, setCardOf] = useState(null) // { area, it, opener }
  const closeCard = () => { const el = cardOf?.opener; setCardOf(null); setTimeout(() => el?.focus?.(), 0) }
  const counts = useMemo(() => reviewCounts(run), [run])
  // Open on the misses when there are any (what a learner came for), else on everything.
  const [show, setShow] = useState(() => (counts[startShow] ? startShow : 'all'))
  const [domain, setDomain] = useState('')
  const list = useMemo(() => reviewIndexes(run, { show, domain }), [run, show, domain])
  const headRef = useRef(null)
  useEffect(() => { headRef.current?.focus({ preventScroll: false }) }, [])
  const domains = Object.keys(counts.byDomain).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  // Phone: the header shrinks to the title, a small Back and two dropdowns, so a question shows on the first screen.
  const rootRef = useRef(null)
  const compact = useNarrow(rootRef, 560)
  const selectStyle = { padding: '6px 8px', borderRadius: RADIUS.sm, border: `1px solid ${C.border}`, background: C.surface, color: C.ink, fontSize: 13, width: '100%', minWidth: 0, maxWidth: 420, textOverflow: 'ellipsis' }
  return (
    <div ref={rootRef} style={{ maxWidth: 760, margin: compact ? '8px auto' : '20px auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: compact ? 10 : 14 }} data-exam-review>
      <Card style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: compact ? 8 : 10, minWidth: 0, ...(compact ? { padding: 12 } : {}) }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: compact ? 'nowrap' : 'wrap' }}>
          <h2 ref={headRef} tabIndex={-1} style={{ margin: 0, fontFamily: FONT.display, fontSize: compact ? 19 : 24, color: C.ink, outline: 'none', minWidth: 0 }}>{t('lgx_revTitle')}</h2>
          {/* Back at the top too: with many questions shown the bottom one is a long scroll away. */}
          {compact
            ? <button type="button" onClick={onBack} aria-label={t('lgx_revBack')} style={{ minHeight: 44, padding: '0 12px', borderRadius: RADIUS.md, border: `2px solid ${C.border}`, background: C.surface, color: C.info, fontWeight: 800, whiteSpace: 'nowrap', cursor: 'pointer' }}>← {t('lgx_revBackShort')}</button>
            : <ChunkyButton variant="ghost" color={C.info} onClick={onBack}>{t('lgx_revBack')}</ChunkyButton>}
        </div>
        {!compact && <p style={{ margin: 0, fontSize: 14, color: C.inkDim, lineHeight: 1.5 }}>{t('lgx_revIntro')}</p>}
        {compact && (
          <label style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 8, alignItems: 'center', fontSize: 13, color: C.inkDim }}>
            {t('lgx_revFilterLabel')}
            <select value={show} onChange={(e) => setShow(e.target.value)} style={selectStyle}>
              {FILTERS.map((f) => <option key={f.id} value={f.id}>{t(f.key, { n: counts[f.count] })}</option>)}
            </select>
          </label>
        )}
        {!compact && <div role="group" aria-label={t('lgx_revFilterLabel')} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
        </div>}
        {domains.length > 1 && (
          <label style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 8, alignItems: 'center', fontSize: 13, color: C.inkDim }}>
            {t('lgx_revDomainLabel')}
            <select value={domain} onChange={(e) => setDomain(e.target.value)} style={selectStyle}>
              <option value="">{t('lgx_revDomainAll')}</option>
              {domains.map((d) => <option key={d} value={d}>{domainName(d)} ({counts.byDomain[d]})</option>)}
            </select>
          </label>
        )}
        <p role="status" style={{ margin: 0, fontSize: 13, color: C.inkDim }}>{t('lgx_revShowing', { n: list.length, total: counts.all })}</p>
      </Card>
      {list.length === 0 && <Card><p style={{ margin: 0, color: C.inkDim }}>{t('lgx_examFilterEmpty')}</p></Card>}
      {list.map((i) => (
        <ReviewQuestion key={i} t={t} e={reviewEntry(run, i)} total={counts.all} pkg={pkg}
          card={ctx ? cardFor(map, modeId, run.items[i]?.q?.item) : null}
          onOpenCard={(c, opener) => setCardOf({ ...c, opener })}
          reported={isReported(run.items[i]?.q)} onReport={onReport && run.items[i]?.q?.id ? (reason) => onReport(run.items[i].q, reason) : null} />
      ))}
      <Modal open={!!cardOf} onClose={closeCard} label={cardOf ? cardOf.it.front : ''}>
        {cardOf && (
          <div style={{ display: 'grid', gap: 12 }} data-exam-review-card>
            <ItemCard it={cardOf.it} t={t} ctx={ctx} modeId={modeId} areaId={cardOf.area.id} startOpen related={learnNeighbours(cardOf.area, cardOf.it)} />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <ChunkyButton color={C.info} onClick={closeCard}>{t('lgx_revCardClose')}</ChunkyButton>
            </div>
          </div>
        )}
      </Modal>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ChunkyButton color={C.info} onClick={onBack}>{t('lgx_revBack')}</ChunkyButton>
      </div>
    </div>
  )
}

function ReviewQuestion({ t, e, total, pkg, card, onOpenCard, reported = false, onReport = null }) {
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
          {(card || onReport || reported) && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              {/* The card this question tests, with Learn it, a memory hook and Add to deck (the lesson card itself). */}
              {card && (
                <button type="button" onClick={(ev) => onOpenCard(card, ev.currentTarget)} className="ui-btn"
                  style={{ ...smallBtn, color: C.brandText, borderColor: C.brandText, textAlign: 'left', maxWidth: '100%' }}>
                  <span aria-hidden="true">📖 </span>{t('lgx_revOpenCard', { front: card.it.front })}
                </button>
              )}
              {!reported && onReport && <ReportControl t={t} index={e.index} onReport={onReport} />}
            </div>
          )}
          {reported && <p role="status" style={{ margin: 0, fontSize: 13, color: C.inkDim, fontWeight: 700 }}><span aria-hidden="true">⚑ </span>{t('lgx_revReported')}</p>}
        </div>
      </section>
    </Card>
  )
}

// Report a problem with a question (D2.6): a reason, then Send. The question then leaves the score and is never
// asked again while it is unchanged. Nothing is sent anywhere: the report is kept in the learner's data folder.
const REASONS = ['wrong-key', 'two-fit', 'unclear', 'other']
// The per-question actions: small outline buttons in normal case (a chunky all-caps one took four lines on a phone).
const smallBtn = { minHeight: 40, padding: '6px 12px', borderRadius: RADIUS.md, border: `1.5px solid ${C.border}`, background: 'transparent', fontWeight: 700, fontSize: 13, lineHeight: 1.35, cursor: 'pointer' }
function ReportControl({ t, index, onReport }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const openerRef = useRef(null)
  const firstRef = useRef(null)
  useEffect(() => { if (open) firstRef.current?.focus() }, [open])
  const close = () => { setOpen(false); setReason(''); setTimeout(() => openerRef.current?.focus(), 0) }
  const send = async () => {
    if (!reason || busy) return
    setBusy(true)
    const ok = await onReport(reason)
    setBusy(false)
    if (!ok) return
    setOpen(false)
  }
  if (!open) {
    return (
      <button ref={openerRef} type="button" onClick={() => setOpen(true)} className="ui-btn" style={{ ...smallBtn, color: C.inkDim }}>
        <span aria-hidden="true">⚑ </span>{t('lgx_revReport')}
      </button>
    )
  }
  return (
    <fieldset style={{ margin: 0, padding: 10, border: `1.5px solid ${C.border}`, borderRadius: RADIUS.md, display: 'grid', gap: 6, minWidth: 0, flex: '1 1 260px' }}
      onKeyDown={(ev) => { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); close() } }}>
      <legend style={{ fontSize: 13, fontWeight: 800, color: C.ink, padding: '0 4px' }}>{t('lgx_revReportAsk')}</legend>
      {REASONS.map((r, k) => (
        <label key={r} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: C.ink, cursor: 'pointer' }}>
          <input ref={k === 0 ? firstRef : undefined} type="radio" name={`rev-report-${index}`} value={r} checked={reason === r} onChange={() => setReason(r)} />
          {t(`lgx_revReason_${r.replace('-', '_')}`)}
        </label>
      ))}
      <p style={{ margin: 0, fontSize: 12, color: C.inkDim }}>{t('lgx_revReportNote')}</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <button type="button" onClick={close} className="ui-btn" style={{ minHeight: 40, padding: '0 12px', borderRadius: RADIUS.md, border: `1.5px solid ${C.border}`, background: 'transparent', color: C.inkDim, fontWeight: 700, cursor: 'pointer' }}>{t('cancel')}</button>
        <button type="button" onClick={send} disabled={!reason || busy} className="btn-press"
          style={{ minHeight: 40, padding: '0 14px', borderRadius: RADIUS.md, border: 'none', background: C.infoFill, color: C.white, fontWeight: 800, cursor: !reason || busy ? 'default' : 'pointer', opacity: !reason || busy ? 0.5 : 1 }}>
          {busy ? t('lgx_revReportSending') : t('lgx_revReportSend')}
        </button>
      </div>
    </fieldset>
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
