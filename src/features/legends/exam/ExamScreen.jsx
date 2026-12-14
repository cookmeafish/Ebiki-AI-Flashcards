// THE MOCK EXAM SCREEN (docs/plans/2026-11-16-exam-format-questions.md D7, with the D7.9 journey gaps): the start
// screen, the runner and the result. Questions come from the built-in bank only (no AI call, ready at once). While a
// domain has too few questions the full exam is not offered: a practice set over what is ready, with every domain's
// count listed before Start (oversight's rule, D7.9). A running exam is saved in THIS WINDOW (platform.kv) on every
// change and resumes after a reload. Nothing here changes the map or records a review in the learner's deck.
// Pure parts: composeExam (what is asked), examRun (the run state), examClock (the time), examScore (the score).
// Not built yet (open in the plan, D7.10): history and trend (D7.8), the review's per-question links, the cross-window marker
// (G-R1/G-R2), used-slot rotation (D7.2), task items.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { C, FONT, RADIUS, SHADOW } from '../../../config/tokens'
import { ChunkyButton, Card, Modal, tCount } from '../../ui'
import { useActivityBusy, useNavEntry } from '../../registry'
import { useHelpEntry } from '../../kit/useHelp'
import { platform } from '../../../platform'
import { loadCareer, useNarrow } from '../CareerMap'
import { composeExam } from './composeExam'
import { shapeExamQuestion } from './examQuestion'
import { newRun, runReducer, runSummary, isAnswered, upgradeRun, runAgeDays, isStale } from './examRun'
import { createExamClock, startClock, tickClock, pauseClock, timeLeft, isTimeUp, dueWarnings, restoreClock } from './examClock'
import { scoreRun } from './examScore'
import ExamReview from './ExamReview'
import { objectiveBreakdown } from './examBreakdown'
import { shapeReports, addReport, isReported, mergeReports } from './examReports'
import { featureStore } from '../../storage'
import { LEGENDS_ID } from '../store'

// Reported questions (D2.6), in the shared data folder, keyed by COURSE (question ids belong to the course, and a
// course moved to another mode keeps them, like its runs: G-R8). Read before every write; a failed read writes nothing.
const reportKey = (courseId) => `xq-report-${String(courseId || '').toLowerCase().replace(/[^a-z0-9-]/g, '')}`
let reportStore = null
const reportsIO = (ctx) => (reportStore ||= featureStore(LEGENDS_ID, { isBlocked: () => !!ctx?.isDataSwitching?.() }))
async function readReports(ctx, courseId) {
  const r = await reportsIO(ctx).read(reportKey(courseId))
  return r.ok ? { ok: true, reports: shapeReports(r.value) } : { ok: false, reports: {} }
}
// → the saved reports, or null when the report could not be saved (nothing changed).
async function saveReport(ctx, courseId, q, reason) {
  const fresh = await readReports(ctx, courseId)
  if (!fresh.ok) return null
  const next = addReport(fresh.reports, q, reason, Date.now())
  if (next === fresh.reports) return null
  return (await reportsIO(ctx).write(reportKey(courseId), next)) ? next : null
}
// The ids of a run's questions that are reported now (rev unchanged), for the score.
const reportedIn = (run, reports) => (run?.items || []).map((it) => it?.q).filter((q) => q && isReported(reports, q)).map((q) => q.id)

export const EXAM_SIZE = 90
const MINUTE = 60_000
const TIME_MODES = [{ id: 'standard', mul: 1 }, { id: 'x15', mul: 1.5 }, { id: 'x2', mul: 2 }, { id: 'none', mul: null }]
const TIME_KEY = 'ebiki-exam-time'
const LETTERS = 'ABCDEFG'
const SAVE_EVERY_MS = 5000
const PEEK_MS = 5000 // how long "Time left" shows the time when the timer is hidden
const runKey = (course) => `ebiki-exam-run-${course}`
const stateKey = (course) => `${runKey(course)}-state`
const resultKey = (course) => `${runKey(course)}-result`
const budgetFor = (n, mode) => {
  const m = TIME_MODES.find((x) => x.id === mode) || TIME_MODES[0]
  return m.mul === null ? null : Math.round(n * MINUTE * m.mul)
}
const clockText = (ms) => {
  if (!Number.isFinite(ms)) return ''
  const s = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`
}
// An area's domain number as the objective ids start ('1.0' → '1'); the score is keyed the same way.
const domainNo = (a, i) => String(parseInt(a?.number, 10) || i + 1)
const newId = () => `${Date.now().toString(36)}-${platform.randomId ? String(platform.randomId()).slice(0, 4) : Math.random().toString(36).slice(2, 6)}`

// The bank of one course, shaped (a question that fails the shape is left out). → { questions } or null (none).
async function loadBank(courseId) {
  try {
    const base = `/careers/${courseId}/bank/`
    const r = await fetch(`${base}manifest.json`, { cache: 'no-cache' })
    if (!r.ok) return null
    const man = await r.json()
    const files = Object.values(man?.objectives || {}).map((o) => o?.file).filter((f) => typeof f === 'string' && /^q-[\d-]+\.json$/.test(f))
    const out = []
    for (const f of files) {
      const fr = await fetch(base + f, { cache: 'no-cache' })
      if (!fr.ok) continue
      const body = await fr.json()
      for (const raw of body?.questions || []) { const s = shapeExamQuestion(raw); if (s.ok) out.push(s.q) }
    }
    return out.length ? { questions: out } : null
  } catch { return null }
}

// The saved run of this course in this window: { run } (resumable), { other: run } (another copy of the course),
// { newer } (saved by a newer Ebiki), { damaged } or {} (none).
function readSaved(courseId, map) {
  const base = platform.kv.getJson(runKey(courseId), null)
  if (base == null) return {}
  const state = platform.kv.getJson(stateKey(courseId), null)
  const merged = base && typeof base === 'object' && state && typeof state === 'object' ? { ...base, ...state } : base
  const u = upgradeRun(merged)
  if (!u.ok) return u.reason === 'newer' ? { newer: true } : { damaged: true }
  if (u.run.course !== courseId || u.run.mapCreatedAt !== map?.createdAt) return { other: u.run }
  return { run: u.run }
}
// The last finished result of this course on this map, or null (none, damaged, or from a course since started over).
function readLastResult(courseId, map) {
  const v = platform.kv.getJson(resultKey(courseId), null)
  if (!v || typeof v !== 'object' || !Number.isInteger(v.total) || !Number.isInteger(v.right) || !Number.isFinite(v.at)) return null
  if (v.mapCreatedAt !== undefined && map?.createdAt !== undefined && v.mapCreatedAt !== map.createdAt) return null
  const rv = v.review
  const okReview = rv && Array.isArray(rv.items) && rv.items.every((it) => it && it.q && Array.isArray(it.order)) && rv.answers && typeof rv.answers === 'object'
  return { ...v, review: okReview ? { items: rv.items, answers: rv.answers, struck: rv.struck || {}, flags: rv.flags || {} } : null }
}
const clearSaved = (courseId) => { platform.kv.remove(runKey(courseId)); platform.kv.remove(stateKey(courseId)) }
// The nearest box that scrolls vertically goes back to its top (never scrollIntoView: it also moved the page root).
function scrollBoxTop(el) {
  for (let n = el?.parentElement; n; n = n.parentElement) {
    const oy = getComputedStyle(n).overflowY
    if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) { n.scrollTop = 0; return }
  }
  if (typeof window !== 'undefined') window.scrollTo(0, 0)
}
const saveState = (run) => platform.kv.setJson(stateKey(run.course), { answers: run.answers, struck: run.struck, flags: run.flags, current: run.current, at: run.at, clock: run.clock })

export default function ExamScreen({ ctx, map, modeId, onExit }) {
  const t = ctx.t
  const courseId = map?.career?.id
  const [phase, setPhase] = useState('loading') // loading | start | run | result | none
  const [pkg, setPkg] = useState(null)
  const [bank, setBank] = useState(null)
  const [saved, setSaved] = useState({})
  const [run, setRun] = useState(null)
  const [score, setScore] = useState(null)
  // The finished run, kept in memory for the review (D7.7); `reviewing` is a Back step of its own.
  const [doneRun, setDoneRun] = useState(null)
  const [lastResult, setLastResult] = useState(null)
  const [reports, setReports] = useState({})
  // A report from the review: saved first, then the score is worked out again without it (D2.6, D7.7).
  const report = async (q, reason) => {
    const saved = await saveReport(ctx, courseId, q, reason)
    if (!alive.current) return false
    if (!saved) { ctx.notify?.(t('lgx_revReportFailed')); return false }
    setReports((cur) => mergeReports(cur, saved))
    return true
  }
  const [reviewing, setReviewing] = useState(false)
  useNavEntry('legends.examReview', phase === 'result' && reviewing ? 'review' : null, (v) => setReviewing(v === 'review'), { rest: null })
  // Set once the review opens on this result, so the result shown after it puts focus back on its button.
  const reviewedRef = useRef(false)
  if (reviewing) reviewedRef.current = true
  const [saveFailed, setSaveFailed] = useState(false)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  // Loads once per course and map identity. The map OBJECT changes on every map write (a background save, another
  // computer), and keying on it reloaded the screen mid-exam: it read the live map through a ref instead.
  const mapRef = useRef(map)
  mapRef.current = map
  const mapCreatedAt = map?.createdAt
  const load = useCallback(async () => {
    setPhase('loading')
    const [p, b, rep] = await Promise.all([loadCareer(courseId), loadBank(courseId), readReports(ctx, courseId)])
    if (!alive.current) return
    setReports(rep.reports)
    setPkg(p); setBank(b); setSaved(readSaved(courseId, mapRef.current)); setLastResult(readLastResult(courseId, mapRef.current))
    setPhase(p && b ? 'start' : 'none')
  }, [courseId, mapCreatedAt])
  useEffect(() => { load() }, [load])

  const begin = async (composed, kind, timeMode) => {
    // An unfinished run is never replaced without asking (only one run is kept per course).
    if (saved.run && !(await ctx.confirm(t('lgx_examReplaceAsk')))) return
    if (!alive.current) return
    const items = composed.questions.map((q, i) => ({ q, order: composed.orders[i] }))
    const r = newRun({ id: newId(), course: courseId, mapCreatedAt: map.createdAt, kind, opts: { time: timeMode, domains: composed.domains }, items, startedAt: Date.now(), clock: createExamClock(budgetFor(items.length, timeMode)) })
    clearSaved(courseId)
    const ok = platform.kv.setJson(runKey(courseId), r) && saveState(r)
    setSaveFailed(!ok)
    setRun(r); setPhase('run')
  }
  const resume = (r) => { setSaveFailed(false); setRun(r); setPhase('run') }
  const discard = async () => {
    if (!(await ctx.confirm(t('lgx_examDiscardAsk')))) return
    clearSaved(courseId); setSaved({})
  }
  const finish = (r, { timedOut = false } = {}) => {
    const s = scoreRun(r)
    const res = { kind: r.kind, timeMode: r.opts?.time, usedMs: r.clock?.usedMs || 0, pauses: r.clock?.pauses || 0, timedOut, at: Date.now(), ...s, rows: undefined }
    // The last result is kept WITH its questions as asked, so the start screen can reopen it and its review (the
    // run was already this size in the same store while it ran). Keyed to this map: a course started over drops it.
    const review = { items: r.items, answers: r.answers, struck: r.struck, flags: r.flags }
    platform.kv.setJson(resultKey(courseId), { ...res, mapCreatedAt: r.mapCreatedAt, review })
    clearSaved(courseId)
    setDoneRun(r); setReviewing(false); reviewedRef.current = false
    setScore(res); setRun(null); setSaved({}); setPhase('result')
  }

  if (phase === 'loading') return <div role="status" style={{ padding: 30, textAlign: 'center', color: C.inkDim }}>{t('lgx_examLoading')}</div>
  if (phase === 'none') return (
    <Card style={{ maxWidth: 600, margin: '30px auto', display: 'grid', gap: 14 }}>
      <h2 style={titleStyle}>{t('lgx_examTitle')}</h2>
      <div role="alert" style={{ color: C.ink }}>{t('lgx_examNoBank')}</div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <ChunkyButton variant="ghost" color={C.info} onClick={load}>{t('lgx_examRetry')}</ChunkyButton>
        <ChunkyButton color={C.info} onClick={onExit}>{t('lgx_examBack')}</ChunkyButton>
      </div>
    </Card>
  )
  if (phase === 'run' && run) return <ExamRun ctx={ctx} pkg={pkg} initial={run} saveFailed={saveFailed} onSaveFailed={() => setSaveFailed(true)} onFinish={finish} onLeave={onExit} />
  // The score without the questions reported since (D2.6: "the question leaves the score at once").
  const shownScore = score && doneRun ? { ...score, ...scoreRun(doneRun, { reported: reportedIn(doneRun, reports) }), rows: undefined } : score
  if (phase === 'result' && score && reviewing && doneRun) {
    return <ExamReview t={t} ctx={ctx} map={map} modeId={modeId} run={doneRun} pkg={pkg} onBack={() => setReviewing(false)}
      isReported={(q) => isReported(reports, q)} onReport={report}
      domainName={(d) => { const i = pkg.areas.findIndex((a, k) => domainNo(a, k) === d); return i < 0 ? d : t('lgx_examDomainName', { n: d, title: pkg.areas[i].title }) }} />
  }
  if (phase === 'result' && score) return <ExamResult t={t} pkg={pkg} score={shownScore} onBack={onExit} onReview={doneRun ? () => setReviewing(true) : null} returnToReview={reviewedRef.current} onAgain={() => { reviewedRef.current = false; setScore(null); setDoneRun(null); setReviewing(false); load() }} />
  return <ExamStart t={t} pkg={pkg} bank={bank} saved={saved} reports={reports} last={lastResult}
    onLast={() => { reviewedRef.current = false; setScore(lastResult); setDoneRun(lastResult.review || null); setReviewing(false); setPhase('result') }} onBegin={begin} onResume={resume} onDiscard={discard} onBack={onExit} />
}

// The way in, on the course overview (D7: one tap to the card, one to Start; no island needs to be cleared).
export function ExamEntryCard({ t, onOpen }) {
  return (
    <Card style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 10 }} data-exam-entry>
      <div style={{ flex: '1 1 240px', display: 'grid', gap: 2 }}>
        <strong style={{ color: C.ink, fontSize: 16 }}>📝 {t('lgx_examCardTitle')}</strong>
        <span style={{ color: C.inkDim, fontSize: 13 }}>{t('lgx_examCardLine')}</span>
      </div>
      <ChunkyButton color={C.info} onClick={onOpen}>{t('lgx_examCardOpen')}</ChunkyButton>
    </Card>
  )
}

const titleStyle = { margin: 0, fontFamily: FONT.display, fontSize: 24, color: C.ink }
const lineStyle = { margin: 0, fontSize: 14, color: C.inkDim, lineHeight: 1.5 }

function ExamStart({ t, pkg, bank, saved, reports, last, onLast, onBegin, onResume, onDiscard, onBack }) {
  const [timeMode, setTimeMode] = useState(() => { const v = platform.kv.get(TIME_KEY); return TIME_MODES.some((m) => m.id === v) ? v : 'standard' })
  const pickTime = (v) => { setTimeMode(v); platform.kv.set(TIME_KEY, v) }
  // Composed once per visit, so the counts on screen are the questions Start gives.
  // A reported question is never picked again while its rev is unchanged (D2.6).
  const composed = useMemo(() => composeExam({ pkg, questions: bank.questions.filter((q) => !isReported(reports, q)), size: EXAM_SIZE }), [pkg, bank, reports])
  const full = composed.short === 0 && composed.questions.length === EXAM_SIZE
  const n = composed.questions.length
  const budget = budgetFor(n, timeMode)
  const r = saved.run
  const now = Date.now()
  const resumeLine = r && (() => {
    const s = runSummary(r)
    const left = timeLeft(restoreClock(r.clock), 0)
    const base = Number.isFinite(left) ? t('lgx_examResumeTimed', { n: s.answered, total: s.total, time: clockText(left) }) : t('lgx_examResumeUntimed', { n: s.answered, total: s.total })
    return isStale(r, now) ? `${base} ${t('lgx_examResumeOld', { days: runAgeDays(r, now) })}` : base
  })()
  return (
    <div style={{ maxWidth: 720, margin: '20px auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }} data-exam-start>
      <Card style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 12, padding: 'clamp(12px, 3vw, 18px)' }}>
        <h2 style={titleStyle}>{full ? t('lgx_examTitle') : t('lgx_examPartialTitle')}</h2>
        {last && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', padding: 10, borderRadius: RADIUS.md, border: `1px solid ${C.border}` }} data-exam-last>
            <span style={{ ...lineStyle, color: C.ink }}>{t('lgx_examLastLine', { right: last.right, total: last.total, date: new Date(last.at).toLocaleDateString() })}</span>
            <ChunkyButton variant="ghost" color={C.info} onClick={onLast}>{t('lgx_examLastOpen')}</ChunkyButton>
          </div>
        )}
        {r && (
          <div role="region" aria-label={t('lgx_examResumeHead')} style={{ display: 'grid', gap: 10, padding: 12, borderRadius: RADIUS.md, border: `2px solid ${C.info}` }} data-exam-resume>
            <strong style={{ color: C.ink }}>{t('lgx_examResumeHead')}</strong>
            <p style={lineStyle}>{resumeLine}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <ChunkyButton variant="ghost" color={C.danger} onClick={onDiscard}>{t('lgx_examDiscard')}</ChunkyButton>
              <ChunkyButton color={C.success} onClick={() => onResume(r)}>▶ {t('lgx_examResume')}</ChunkyButton>
            </div>
          </div>
        )}
        {(saved.other || saved.newer || saved.damaged) && (
          <div role="status" style={{ display: 'grid', gap: 10, padding: 12, borderRadius: RADIUS.md, border: `2px solid ${C.warning}` }}>
            <p style={{ ...lineStyle, color: C.ink }}>{saved.newer ? t('lgx_examSavedNewer') : saved.damaged ? t('lgx_examSavedDamaged') : t('lgx_examSavedOther')}</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}><ChunkyButton variant="ghost" color={C.danger} onClick={onDiscard}>{t('lgx_examDiscard')}</ChunkyButton></div>
          </div>
        )}
        <p style={{ ...lineStyle, color: C.ink }}>{full ? t('lgx_examIntroFull', { n }) : t('lgx_examIntroPartial', { n, full: EXAM_SIZE })}</p>
        <div style={{ overflowX: 'auto' }}><table style={{ borderCollapse: 'collapse', fontSize: 13, color: C.ink, width: '100%', overflowWrap: 'break-word' }} data-exam-domains>
          <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 6 }}>{t('lgx_examDomainsHead')}</caption>
          <thead><tr style={{ color: C.inkDim, textAlign: 'left' }}><th scope="col" style={cell}>{t('lgx_examColDomain')}</th><th scope="col" style={cell}>{t('lgx_examColWeight')}</th><th scope="col" style={cell}>{t('lgx_examColQuestions')}</th></tr></thead>
          <tbody>
            {pkg.areas.map((a, i) => {
              const d = composed.domains[i] || { wanted: 0, got: 0 }
              const ready = d.got >= d.wanted && d.wanted > 0
              return (
                <tr key={a.id} style={{ borderTop: `1px solid ${C.border}` }}>
                  <th scope="row" style={{ ...cell, fontWeight: 600 }}>{t('lgx_examDomainName', { n: domainNo(a, i), title: a.title })}</th>
                  <td style={cell}>{a.weight}%</td>
                  <td style={cell}>{ready ? t('lgx_examReady', { n: d.got }) : <span style={{ color: C.warning, fontWeight: 700 }}>{d.got ? t('lgx_examNotReadySome', { got: d.got, wanted: d.wanted }) : t('lgx_examNotReadyNone', { wanted: d.wanted })}</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table></div>
        {!full && <p style={{ ...lineStyle, color: C.ink }}>{t('lgx_examPartialWhy')}</p>}
        <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'grid', gap: 6 }}>
          <legend style={{ fontWeight: 700, color: C.ink, paddingBottom: 6 }}>{t('lgx_examTimeHead')}</legend>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {TIME_MODES.map((m) => (
              <label key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 44, padding: '0 12px', borderRadius: RADIUS.md, border: `2px solid ${timeMode === m.id ? C.info : C.border}`, cursor: 'pointer', color: C.ink }}>
                <input type="radio" name="exam-time" checked={timeMode === m.id} onChange={() => pickTime(m.id)} />
                {t(`lgx_examTime_${m.id}`)}
              </label>
            ))}
          </div>
          <p style={lineStyle}>{budget === null ? t('lgx_examUntimedLine', { n }) : t('lgx_examTimedLine', { n, time: clockText(budget) })}</p>
        </fieldset>
        <ul style={{ ...lineStyle, paddingLeft: 18, display: 'grid', gap: 4 }}>
          <li>{t('lgx_examPauseRule')}</li>
          <li>{t('lgx_examThisWindow')}</li>
          <li>{t('lgx_examNoChanges')}</li>
          <li>{t('lgx_examFromBank')}</li>
          <li>{t('lgx_examHonesty')}</li>
        </ul>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <ChunkyButton variant="ghost" color={C.info} onClick={onBack}>{t('lgx_examBack')}</ChunkyButton>
          <ChunkyButton color={C.success} disabled={!n} onClick={() => onBegin(composed, full ? 'full' : 'partial', timeMode)}>
            ▶ {full ? t('lgx_examStartFull', { n }) : t('lgx_examStartPartial', { n })}
          </ChunkyButton>
        </div>
      </Card>
    </div>
  )
}
const cell = { padding: '8px 6px 8px 0', verticalAlign: 'top', textAlign: 'left' }

// The state of one question in words (G-K2), for the screen reader when the learner arrives on it.
function questionState(t, run, i) {
  const parts = [t('lgx_examQOf', { n: i + 1, total: run.items.length })]
  if (run.flags[i]) parts.push(t('lgx_examStFlagged'))
  const a = run.answers[i] || []
  parts.push(a.length ? t('lgx_examStAnswered', { letters: a.map((p) => LETTERS[p]).join(', ') }) : t('lgx_examStUnanswered'))
  const s = run.struck[i] || []
  if (s.length) parts.push(t('lgx_examStStruck', { letters: s.map((p) => LETTERS[p]).join(', ') }))
  return parts.join(', ')
}

function ExamRun({ ctx, pkg, initial, saveFailed, onSaveFailed, onFinish, onLeave }) {
  const t = ctx.t
  const [run, setRun] = useState(() => ({ ...initial, clock: restoreClock(initial.clock) }))
  const runRef = useRef(run)
  runRef.current = run
  const [now, setNow] = useState(() => performance.now())
  const [paused, setPaused] = useState(false)
  const [gridOpen, setGridOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [hideTime, setHideTime] = useState(false)
  const [peek, setPeek] = useState(false)
  const peekTimer = useRef(null)
  useEffect(() => () => clearTimeout(peekTimer.current), [])
  const peekTime = () => { setPeek(true); clearTimeout(peekTimer.current); peekTimer.current = setTimeout(() => setPeek(false), PEEK_MS) }
  const [warn, setWarn] = useState('')
  const [announce, setAnnounce] = useState('')
  const doneRef = useRef(false)
  const headRef = useRef(null)
  const barRef = useRef(null)
  const menuRef = useRef(null)
  const moreBtnRef = useRef(null)
  const compact = useNarrow(barRef, 560)
  // The More menu closes on Esc (handled, so nothing behind it reacts) and on a click outside it.
  useEffect(() => {
    if (!moreOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setMoreOpen(false); moreBtnRef.current?.focus() } }
    const onDown = (e) => { if (!menuRef.current?.parentElement?.contains(e.target)) setMoreOpen(false) }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onDown, true)
    requestAnimationFrame(() => menuRef.current?.querySelector('button')?.focus())
    return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('pointerdown', onDown, true) }
  }, [moreOpen])
  useActivityBusy(true)
  useHelpEntry(ctx, 'quiz', t('lgx_examHelp'), ctx.activeTab || 'legends')

  const persist = (r) => { if (!saveState(r)) onSaveFailed() }
  const act = (a) => setRun((r) => { const n = runReducer(r, a, Date.now()); if (n !== r) persist(n); return n })
  const setClock = (fn) => setRun((r) => { const c = fn(r.clock); return c === r.clock ? r : { ...r, clock: c } })

  // The clock runs only while the question is on screen and the page is visible (D7.4).
  const visible = () => typeof document === 'undefined' || !document.hidden
  useEffect(() => {
    if (!paused && visible()) setClock((c) => startClock(c, performance.now()))
    else setClock((c) => pauseClock(c, performance.now()))
  }, [paused])
  useEffect(() => {
    const onVis = () => {
      const p = performance.now()
      if (document.hidden) { setClock((c) => pauseClock(c, p)); persist({ ...runRef.current, clock: tickClock(runRef.current.clock, p) }) }
      else if (!paused) setClock((c) => startClock(c, p))
    }
    document.addEventListener('visibilitychange', onVis)
    const offHide = platform.onPageHide?.(() => persist({ ...runRef.current, clock: tickClock(runRef.current.clock, performance.now()) }))
    return () => { document.removeEventListener('visibilitychange', onVis); if (typeof offHide === 'function') offHide() }
  }, [paused])
  useEffect(() => {
    let lastSave = performance.now()
    const id = setInterval(() => {
      const p = performance.now()
      setNow(p)
      const cur = runRef.current
      if (doneRef.current || cur.clock.runningSince === null) return
      const w = dueWarnings(cur.clock, p)
      if (w.warnings.length) {
        const key = w.warnings[0]
        setWarn(key === 'half' ? t('lgx_examWarnHalf') : tCount(t, 'lgx_examWarnMin', Number(key)))
        setClock(() => w.clock)
      }
      if (isTimeUp(cur.clock, p)) { timeUp(); return }
      if (p - lastSave >= SAVE_EVERY_MS) { lastSave = p; persist({ ...cur, clock: tickClock(cur.clock, p) }) }
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const submit = (r, opts) => {
    if (doneRef.current) return
    doneRef.current = true
    const p = performance.now()
    onFinish({ ...r, clock: pauseClock(tickClock(r.clock, p), p, { away: false }) }, opts)
  }
  const timeUp = () => {
    // Every layer closes first (G-P5), then what was answered is graded; the result says time ran out.
    setGridOpen(false); setMoreOpen(false)
    setAnnounce(t('lgx_examTimeUp'))
    submit(runRef.current, { timedOut: true })
  }
  const askSubmit = async () => {
    setMoreOpen(false)
    const s = runSummary(runRef.current)
    const text = [t('lgx_examSubmitAsk'), tCount(t, 'lgx_examSubmitUnanswered', s.unanswered), tCount(t, 'lgx_examSubmitFlagged', s.flagged)].join(' ')
    const fromGrid = gridOpen
    setGridOpen(false)
    // Submitting ends nothing badly: a neutral go-ahead named for what it does, never the red OK.
    if (await ctx.confirm(text, { tone: 'neutral', okLabel: t('lgx_examSubmit') })) submit(runRef.current)
    else if (fromGrid && !doneRef.current) setGridOpen(true) // Cancel goes back to where Submit was pressed
  }
  const askLeave = async () => {
    setMoreOpen(false)
    if (!(await ctx.confirm(t('lgx_examLeaveAsk')))) return
    const p = performance.now()
    persist({ ...runRef.current, clock: tickClock(runRef.current.clock, p) })
    doneRef.current = true
    onLeave()
  }

  const i = run.current
  const item = run.items[i]
  const q = item?.q
  const order = item?.order || []
  const opts = order.map((k) => q?.options?.[k]).filter(Boolean)
  const pick = Math.max(1, q?.pick || 1)
  const chosen = run.answers[i] || []
  const struck = run.struck[i] || []
  const s = runSummary(run)
  const left = timeLeft(run.clock, now)
  const timed = Number.isFinite(left)
  const behind = timed && run.clock.budgetMs && (run.clock.usedMs / run.clock.budgetMs) > ((s.answered + 1) / s.total) + 0.1

  // Arriving on a question: its state is said and focus goes to its heading (never on a pick).
  const first = useRef(true)
  useEffect(() => {
    setAnnounce(questionState(t, runRef.current, i))
    // Every question (the first too) opens at the top of its scroll box: on a phone the old position hid the stem.
    scrollBoxTop(barRef.current)
    if (first.current) { first.current = false; return }
    headRef.current?.focus({ preventScroll: true })
  }, [i])

  // Shortcuts by PHYSICAL key (G-K1): 1 to 7 or A to G pick, Shift + 1 to 7 strikes. Never while a layer is open.
  useEffect(() => {
    const onKey = (e) => {
      if (gridOpen || moreOpen || paused || e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return
      if (document.querySelector('[data-app-dialog]')) return
      const tag = e.target?.tagName
      if (tag === 'TEXTAREA' || (tag === 'INPUT' && e.target.type !== 'radio' && e.target.type !== 'checkbox')) return
      // Esc on the question asks to leave (D7.3); nothing is lost, the run waits to be resumed.
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); askLeave(); return }
      const dm = /^Digit([1-7])$/.exec(e.code || '')
      const km = /^Key([A-G])$/.exec(e.code || '')
      const at = dm ? Number(dm[1]) - 1 : km && !e.shiftKey ? LETTERS.indexOf(km[1]) : -1
      if (at < 0 || at >= opts.length) return
      e.preventDefault()
      act({ type: dm && e.shiftKey ? 'strike' : 'pick', index: i, option: at })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gridOpen, moreOpen, paused, i, opts.length])

  const last = i === run.items.length - 1
  const pickLine = pick > 1 ? tCount(t, 'lgx_pickChosen', chosen.length, { of: pick }) : ''
  const barBtn = { minHeight: 44, minWidth: 44, padding: '0 12px', borderRadius: RADIUS.md, border: `2px solid ${C.border}`, background: C.surface, color: C.ink, fontWeight: 700, cursor: 'pointer' }

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12, paddingBottom: 24 }} data-exam-run>
      <div aria-live="polite" style={srOnly}>{announce}</div>
      <div aria-live="polite" style={srOnly}>{warn}</div>
      {saveFailed && <div role="status" style={{ fontSize: 13, color: C.warning, fontWeight: 700 }}>{t('lgx_examSaveFailed')}</div>}
      {/* ONE row at any width (G-P1): on a narrow screen the buttons keep their icon and their name for a screen
          reader, and the counter shortens to "2/18". */}
      <div ref={barRef} style={{ position: 'sticky', top: 0, zIndex: 2, background: C.bg, display: 'flex', gap: compact ? 6 : 8, alignItems: 'center', padding: '6px 0', borderBottom: `1px solid ${C.border}`, boxShadow: `0 -40px 0 ${C.bg}` }} data-exam-bar>
        {/* The shadow paints the page colour ABOVE the stuck bar too, so no question text shows over it. */}
        {timed && hideTime ? (
          // Timer hidden: one tap shows the time left for a few seconds, then it hides again (D7.10 item 3).
          <button type="button" onClick={() => { peekTime(); setAnnounce(t('lgx_examTimeLeftIs', { time: clockText(left) })) }} data-exam-time data-exam-peek
            aria-label={peek ? t('lgx_examTimeLeftIs', { time: clockText(left) }) : t('lgx_examTimeLeft')}
            style={{ ...barBtn, fontWeight: 800, whiteSpace: 'nowrap', minWidth: compact ? 0 : 64 }}>
            {peek ? clockText(left) : (compact ? '⏱' : t('lgx_examTimeLeft'))}
          </button>
        ) : (
          <span style={{ fontWeight: 800, color: C.ink, minWidth: compact ? 0 : 64, whiteSpace: 'nowrap' }} data-exam-time
            aria-label={!timed ? t('lgx_examNoTimer') : undefined}>{!timed ? (compact ? '∞' : t('lgx_examNoTimer')) : clockText(left)}</span>
        )}
        <span style={{ color: C.inkDim, fontWeight: 700, flex: '1 1 auto', whiteSpace: 'nowrap' }} aria-label={t('lgx_examQOf', { n: i + 1, total: run.items.length })}>{compact ? `${i + 1}/${run.items.length}` : t('lgx_examQOf', { n: i + 1, total: run.items.length })}</span>
        <button type="button" style={{ ...barBtn, borderColor: run.flags[i] ? C.warning : C.border, color: run.flags[i] ? C.warning : C.ink }} aria-pressed={!!run.flags[i]} aria-label={t('lgx_examFlag')} onClick={() => act({ type: 'flag', index: i })}>⚑{compact ? '' : ` ${t('lgx_examFlag')}`}</button>
        <button type="button" style={barBtn} aria-label={t('lgx_examGrid')} onClick={() => setGridOpen(true)}>▦{compact ? '' : ` ${t('lgx_examGrid')}`}</button>
        <div style={{ position: 'relative' }}>
          <button ref={moreBtnRef} type="button" style={barBtn} aria-label={t('lgx_examMore')} aria-expanded={moreOpen} onClick={() => setMoreOpen((v) => !v)}>⋯{compact ? '' : ` ${t('lgx_examMore')}`}</button>
          {moreOpen && (
            <div role="menu" ref={menuRef} style={{ position: 'absolute', right: 0, top: 'calc(100% + 4px)', zIndex: 3, background: C.surfaceRaised, boxShadow: SHADOW.lg, border: `2px solid ${C.border}`, borderRadius: RADIUS.md, padding: 6, display: 'grid', gap: 4, width: 'max-content', maxWidth: 'calc(100vw / var(--app-zoom, 1) - 24px)' }}>
              <button type="button" role="menuitem" style={menuItem} onClick={() => { setMoreOpen(false); setPaused(true) }}>{t('lgx_examPause')}</button>
              {timed && <button type="button" role="menuitem" style={menuItem} onClick={() => { setMoreOpen(false); setHideTime((v) => !v); setAnnounce(hideTime ? clockText(left) : t('lgx_examTimerHidden')) }}>{hideTime ? t('lgx_examShowTimer') : t('lgx_examHideTimer')}</button>}
              <button type="button" role="menuitem" style={menuItem} onClick={askSubmit}>✓ {t('lgx_examSubmit')}</button>
              <button type="button" role="menuitem" style={menuItem} onClick={askLeave}>↩ {t('lgx_examLeave')}</button>
            </div>
          )}
        </div>
      </div>
      {timed && hideTime === false && behind && <div style={{ fontSize: 13, color: C.inkDim }}>{t('lgx_examBehind')}</div>}
      {warn && <div style={{ fontSize: 13, color: C.warning, fontWeight: 700 }}>{warn}</div>}

      {paused ? (
        <Card style={{ display: 'grid', gap: 12, textAlign: 'center' }}>
          <h2 style={titleStyle}>{t('lgx_examPausedHead')}</h2>
          <p style={lineStyle}>{t('lgx_examPausedLine')}</p>
          <div><ChunkyButton color={C.success} onClick={() => setPaused(false)}>▶ {t('lgx_examResumeNow')}</ChunkyButton></div>
        </Card>
      ) : (
        <Card style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 12, ...(compact ? { padding: 12 } : {}) }}>
          {/* The bar shows the number; this heading is the focus target and names the question for a screen reader. */}
          <h2 ref={headRef} tabIndex={-1} style={srOnly}>{t('lgx_examQOf', { n: i + 1, total: run.items.length })}{run.flags[i] ? `, ${t('lgx_examStFlagged')}` : ''}</h2>
          {run.flags[i] && <div style={{ fontSize: 13, fontWeight: 700, color: C.warning }}>⚑ {t('lgx_examStFlagged')}</div>}
          {q?.stem && <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: C.ink }}>{q.stem}</p>}
          {q?.bullets?.length > 0 && <ul style={{ margin: 0, paddingLeft: 20, color: C.ink, lineHeight: 1.5 }}>{q.bullets.map((b, k) => <li key={k}>{b}</li>)}</ul>}
          {q?.artifact?.lines?.length > 0 && (
            <figure style={{ margin: 0 }}>
              <figcaption style={{ fontSize: 12, fontWeight: 700, color: C.inkDim, marginBottom: 4 }}>{t('lgx_examExhibit')}</figcaption>
              <pre style={{ margin: 0, padding: 10, borderRadius: RADIUS.sm, border: `1px solid ${C.border}`, background: C.bg, color: C.ink, fontSize: 13, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{q.artifact.lines.join('\n')}</pre>
            </figure>
          )}
          <p id={`exam-ask-${i}`} style={{ margin: 0, fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: C.ink }}>{q?.ask}</p>
          {pick > 1 && <div aria-live="polite" style={{ fontSize: 13, color: C.info, fontWeight: 700 }}>{pickLine}</div>}
          <div role={pick > 1 ? 'group' : 'radiogroup'} aria-labelledby={`exam-ask-${i}`} style={{ display: 'grid', gap: 8 }}>
            {opts.map((o, k) => {
              const on = chosen.includes(k)
              const off = struck.includes(k)
              return (
                <div key={k} style={{ display: 'flex', gap: compact ? 4 : 8, alignItems: 'stretch' }} data-exam-option={k}>
                  <label style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', gap: compact ? 6 : 10, alignItems: 'center', minHeight: 44, padding: compact ? '8px 8px' : '8px 12px', fontSize: compact ? 15 : undefined, borderRadius: RADIUS.md, border: `2px solid ${on ? C.info : C.border}`, background: on ? 'color-mix(in srgb, var(--c-info) 10%, transparent)' : C.surface, cursor: 'pointer', color: off ? C.inkDim : C.ink, forcedColorAdjust: 'auto' }}>
                    <input type={pick > 1 ? 'checkbox' : 'radio'} name={`exam-q-${i}`} checked={on} onChange={() => act({ type: 'pick', index: i, option: k })} style={{ width: 20, height: 20, flex: 'none' }} />
                    <span style={{ fontWeight: 800, minWidth: 18 }}>{LETTERS[k]}</span>
                    <span style={{ display: 'grid', minWidth: 0 }}>
                      {/* Course questions are English: hyphenate a long word; break it bare only when nothing else fits. */}
                      <span lang="en" style={{ textDecoration: off ? 'line-through' : 'none', lineHeight: 1.45, hyphens: 'auto', overflowWrap: 'anywhere' }}>{o.t}</span>
                      {off && <span style={{ fontSize: 12, fontWeight: 700 }}>{t('lgx_examStruckWord')}</span>}
                    </span>
                  </label>
                  <div aria-hidden="true" style={{ width: 1, background: C.border }} />
                  <button type="button" aria-pressed={off} aria-label={t('lgx_examStrikeLabel', { letter: LETTERS[k] })} title={t('lgx_examStrikeLabel', { letter: LETTERS[k] })}
                    onClick={() => act({ type: 'strike', index: i, option: k })}
                    style={{ flex: 'none', width: 44, minHeight: 44, borderRadius: RADIUS.md, border: `2px solid ${off ? C.inkDim : C.border}`, background: C.surface, color: C.inkDim, fontWeight: 800, fontSize: 18, cursor: 'pointer' }}><span aria-hidden="true">{off ? '↺' : '✕'}</span></button>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" style={{ ...barBtn, opacity: chosen.length ? 1 : 0.5, cursor: chosen.length ? 'pointer' : 'default' }} disabled={!chosen.length} onClick={() => act({ type: 'clear', index: i })}>{t('lgx_examClear')}</button>
            <span style={{ flex: '1 1 auto' }} />
            <button type="button" style={{ ...barBtn, opacity: i ? 1 : 0.5, cursor: i ? 'pointer' : 'default' }} disabled={!i} onClick={() => act({ type: 'prev' })}>← {t('lgx_examPrev')}</button>
            {!last && !isAnswered(run, i) && <button type="button" style={barBtn} onClick={() => act({ type: 'next' })}>{t('lgx_examSkip')}</button>}
            <ChunkyButton color={C.info} onClick={() => (last ? setGridOpen(true) : act({ type: 'next' }))}>{last ? `▦ ${t('lgx_examReviewAll')}` : `${t('lgx_examNext')} →`}</ChunkyButton>
          </div>
          {!compact && <div style={{ fontSize: 12, color: C.inkDim }}>{t('lgx_examKeys')}</div>}
        </Card>
      )}
      <ExamGrid t={t} open={gridOpen} run={run} onClose={() => setGridOpen(false)} onGo={(k) => { setGridOpen(false); act({ type: 'go', index: k }) }} onSubmit={askSubmit} />
    </div>
  )
}
const srOnly = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }
const menuItem = { minHeight: 44, textAlign: 'left', padding: '0 12px', borderRadius: RADIUS.sm, border: 0, background: 'transparent', color: C.ink, fontWeight: 700, cursor: 'pointer' }

// The question grid (D7.3): one Tab stop, arrows move, Home/End jump, Enter opens; Submit lives here, away from Next.
function ExamGrid({ t, open, run, onClose, onGo, onSubmit }) {
  const [filter, setFilter] = useState('all')
  const [focus, setFocus] = useState(run.current)
  const boxRef = useRef(null)
  const s = runSummary(run)
  const all = run.items.map((_, k) => k)
  const shown = filter === 'unanswered' ? all.filter((k) => !isAnswered(run, k)) : filter === 'flagged' ? all.filter((k) => run.flags[k]) : all
  useEffect(() => {
    if (!open) return
    setFilter('all'); setFocus(run.current)
    // Focus starts on the CURRENT question's cell (G-K3), after the Modal has placed its own focus.
    const id = setTimeout(() => boxRef.current?.children[run.current]?.focus(), 60)
    return () => clearTimeout(id)
  }, [open])
  const cols = () => {
    const el = boxRef.current
    if (!el || !el.children.length) return 1
    const top = el.children[0].offsetTop
    let n = 0
    for (const c of el.children) { if (c.offsetTop !== top) break; n++ }
    return Math.max(1, n)
  }
  const move = (to) => {
    const at = Math.max(0, Math.min(shown.length - 1, to))
    setFocus(shown[at])
    requestAnimationFrame(() => boxRef.current?.children[at]?.focus())
  }
  const onKey = (e) => {
    const at = Math.max(0, shown.indexOf(focus))
    const n = cols()
    const k = { ArrowRight: at + 1, ArrowLeft: at - 1, ArrowDown: at + n, ArrowUp: at - n, Home: 0, End: shown.length - 1 }[e.key]
    if (k === undefined) return
    e.preventDefault()
    move(k)
  }
  const mark = (k) => (isAnswered(run, k) ? '●' : '○') + (run.flags[k] ? '⚑' : '')
  const label = (k) => [t('lgx_examQOf', { n: k + 1, total: run.items.length }), isAnswered(run, k) ? t('lgx_examStAnsweredShort') : t('lgx_examStUnanswered'), run.flags[k] ? t('lgx_examStFlagged') : '', k === run.current ? t('lgx_examStCurrent') : ''].filter(Boolean).join(', ')
  const fb = (id, text) => (
    <button type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={filter === id ? 'ui-tab-current' : undefined}
      style={{ minHeight: 44, padding: '0 12px', borderRadius: RADIUS.md, border: `2px solid ${filter === id ? C.info : C.border}`, background: C.surface, color: C.ink, fontWeight: 700, cursor: filter === id ? 'default' : 'pointer' }}>{text}</button>
  )
  return (
    <Modal open={open} onClose={onClose} label={t('lgx_examGrid')} width={640}>
      <div style={{ display: 'grid', gap: 12 }} data-exam-grid>
        <h2 style={{ ...titleStyle, fontSize: 20 }}>{t('lgx_examGrid')}</h2>
        <p style={{ ...lineStyle, color: C.ink }}>{t('lgx_examGridSummary', { answered: s.answered, unanswered: s.unanswered, flagged: s.flagged })}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {fb('all', t('lgx_examFilterAll', { n: s.total }))}
          {fb('unanswered', t('lgx_examFilterUnanswered', { n: s.unanswered }))}
          {fb('flagged', t('lgx_examFilterFlagged', { n: s.flagged }))}
        </div>
        <div style={{ fontSize: 12, color: C.inkDim }}>{t('lgx_examGridLegend')}</div>
        <div ref={boxRef} role="group" aria-label={t('lgx_examGrid')} onKeyDown={onKey} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxHeight: '45vh', overflowY: 'auto', padding: 2 }}>
          {shown.map((k) => (
            <button key={k} type="button" tabIndex={k === focus ? 0 : -1} aria-label={label(k)} aria-current={k === run.current ? 'true' : undefined}
              onClick={() => onGo(k)} onFocus={() => setFocus(k)}
              style={{ width: 52, height: 44, borderRadius: RADIUS.sm, border: `2px solid ${k === run.current ? C.info : run.flags[k] ? C.warning : C.border}`, background: isAnswered(run, k) ? 'color-mix(in srgb, var(--c-info) 12%, transparent)' : C.surface, color: C.ink, fontWeight: 700, fontSize: 12, cursor: 'pointer', lineHeight: 1.1, outlineOffset: 2 }}>
              {/* The current question is also UNDERLINED, not told by colour alone. */}
              <span style={k === run.current ? { textDecoration: 'underline', textDecorationThickness: 2, textUnderlineOffset: 2, fontWeight: 900 } : undefined}>{k + 1}</span><br /><span aria-hidden="true">{mark(k)}</span>
            </button>
          ))}
          {!shown.length && <div style={{ color: C.inkDim, fontSize: 14 }}>{t('lgx_examFilterEmpty')}</div>}
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap', borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <ChunkyButton variant="ghost" color={C.info} onClick={onClose}>{t('lgx_examBackToQuestion')}</ChunkyButton>
          <ChunkyButton color={C.success} onClick={onSubmit}>✓ {t('lgx_examSubmit')}</ChunkyButton>
        </div>
      </div>
    </Modal>
  )
}

const band = (pct) => (pct >= 80 ? 'high' : pct >= 60 ? 'mid' : 'low')

function ExamResult({ t, pkg, score, onBack, onAgain, onReview, returnToReview = false }) {
  const pct = score.total ? Math.round((score.right / score.total) * 100) : 0
  const headRef = useRef(null)
  const reviewBtnRef = useRef(null)
  // Back from the review lands on the button the learner left from; a fresh result starts at its heading.
  useEffect(() => {
    const btn = returnToReview ? reviewBtnRef.current?.querySelector('button') : null
    if (btn) btn.focus()
    else { scrollBoxTop(headRef.current); headRef.current?.focus({ preventScroll: true }) }
  }, [])
  const domains = pkg.areas.map((a, i) => {
    const d = score.byDomain[domainNo(a, i)] || { asked: 0, right: 0 }
    return { a, i, ...d, pct: d.asked ? Math.round((d.right / d.asked) * 100) : null }
  }).filter((d) => d.asked).sort((x, y) => x.pct - y.pct)
  const byObjective = objectiveBreakdown(score.byObj, pkg)
  // What to study next (D7.6): the weakest objectives with a miss, named as the course names them, at most 3.
  const objName = new Map(pkg.areas.flatMap((a) => (a.sections || []).map((s) => [String(s.id), s.short || s.title])))
  const studyNext = Object.entries(score.byObj || {})
    .filter(([, o]) => o.asked > o.right)
    .map(([id, o]) => ({ id, ...o, pct: Math.round((o.right / o.asked) * 100) }))
    .sort((x, y) => x.pct - y.pct || y.asked - x.asked || x.id.localeCompare(y.id, undefined, { numeric: true }))
    .slice(0, 3)
  return (
    <div style={{ maxWidth: 720, margin: '20px auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }} data-exam-result>
      <Card style={{ display: 'grid', gap: 10 }}>
        <h2 ref={headRef} tabIndex={-1} style={{ ...titleStyle, outline: 'none' }}>{score.kind === 'full' ? t('lgx_resTitleFull') : t('lgx_resTitlePartial')}</h2>
        <div style={{ fontSize: 30, fontWeight: 800, color: C.ink, fontFamily: FONT.display }}>{t('lgx_resScore', { right: score.right, total: score.total, pct })}</div>
        {score.reported > 0 && <p style={lineStyle}>{tCount(t, 'lgx_resReported', score.reported)}</p>}
        {score.timedOut && <p role="status" style={{ ...lineStyle, color: C.warning, fontWeight: 700 }}>{t('lgx_resTimedOut')}</p>}
        <p style={lineStyle}>{t('lgx_resTime', { time: clockText(score.usedMs), mode: t(`lgx_examTime_${score.timeMode || 'standard'}`) })}{score.pauses ? ` ${tCount(t, 'lgx_resPauses', score.pauses)}` : ''}</p>
        <ul style={{ margin: 0, paddingLeft: 18, color: C.ink, display: 'grid', gap: 2 }}>
          <li>{tCount(t, 'lgx_resWrong', score.wrong)}</li>
          <li>{tCount(t, 'lgx_resUnanswered', score.unanswered)}</li>
          <li>{tCount(t, 'lgx_resFlagged', score.flagged)}</li>
        </ul>
        <p style={{ ...lineStyle, color: C.ink }}>{t(`lgx_resBand_${band(pct)}`)} {t('lgx_examHonesty')}</p>
        {onReview && <div ref={reviewBtnRef}><ChunkyButton color={C.info} onClick={onReview}>{t('lgx_revOpen')}</ChunkyButton></div>}
      </Card>
      <Card style={{ display: 'grid', gap: 8 }}>
        <div style={{ overflowX: 'auto' }}><table style={{ borderCollapse: 'collapse', fontSize: 13, color: C.ink, width: '100%', overflowWrap: 'break-word' }} data-exam-result-domains>
          <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 6 }}>{t('lgx_resByDomain')}</caption>
          <thead><tr style={{ color: C.inkDim, textAlign: 'left' }}><th scope="col" style={cell}>{t('lgx_examColDomain')}</th><th scope="col" style={cell}>{t('lgx_examColWeight')}</th><th scope="col" style={cell}>{t('lgx_resColScore')}</th></tr></thead>
          <tbody>
            {domains.map((d) => (
              <tr key={d.a.id} style={{ borderTop: `1px solid ${C.border}` }}>
                <th scope="row" style={{ ...cell, fontWeight: 600 }}>{t('lgx_examDomainName', { n: domainNo(d.a, d.i), title: d.a.title })}</th>
                <td style={cell}>{d.a.weight}%</td>
                <td style={cell}>{t('lgx_resDomainScore', { right: d.right, asked: d.asked, pct: d.pct })}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
        {/* Each domain opens to its objectives (D7.6); under TOO_FEW questions says so and shows no percentage. */}
        <div style={{ display: 'grid', gap: 6 }} data-exam-result-objectives>
          {domains.map((d) => {
            const rows = byObjective[domainNo(d.a, d.i)] || []
            if (!rows.length) return null
            return (
              <details key={d.a.id} style={{ border: `1px solid ${C.border}`, borderRadius: RADIUS.sm, padding: '6px 10px' }}>
                <summary style={{ cursor: 'pointer', fontSize: 13, fontWeight: 700, color: C.ink }}>{t('lgx_resObjToggle', { n: domainNo(d.a, d.i), title: d.a.title })}</summary>
                <ul style={{ margin: '6px 0 2px', paddingLeft: 18, color: C.ink, fontSize: 13, display: 'grid', gap: 3, lineHeight: 1.45 }}>
                  {rows.map((o) => (
                    <li key={o.id}>{t(o.tooFew ? 'lgx_resObjRowFew' : 'lgx_resObjRow', { id: o.id, name: o.short, right: o.right, asked: o.asked, pct: o.pct })}</li>
                  ))}
                </ul>
              </details>
            )
          })}
        </div>
        {score.kind !== 'full' && <p style={lineStyle}>{t('lgx_resPartialNote')}</p>}
      </Card>
      {studyNext.length > 0 && (
        <Card style={{ display: 'grid', gap: 6 }}>
          <h3 style={{ margin: 0, fontSize: 15, color: C.ink }}>{t('lgx_resStudyNext')}</h3>
          <ul style={{ margin: 0, paddingLeft: 18, color: C.ink, display: 'grid', gap: 4 }} data-exam-study-next>
            {studyNext.map((o) => (
              <li key={o.id}>{t('lgx_resObjLine', { id: o.id, name: objName.get(o.id) || '', right: o.right, asked: o.asked })}</li>
            ))}
          </ul>
          <p style={lineStyle}>{t('lgx_resStudyHow')}</p>
        </Card>
      )}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <ChunkyButton variant="ghost" color={C.info} onClick={onAgain}>{t('lgx_resAgain')}</ChunkyButton>
        <ChunkyButton color={C.info} onClick={onBack}>{t('lgx_examBack')}</ChunkyButton>
      </div>
    </div>
  )
}
