// LEGENDS: the per-mode adventure map. First visit: a short questionnaire, then "I'm new" or a placement exam;
// Ebi plans the map; areas are detailed lazily as the learner climbs. This screen only orchestrates: rules in
// ./map.js and ./placement.js, AI in ./generate.js, storage in ./store.js.
import { ctxErrorText } from '../kit/aiError'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { poseFile, shrimpUrl } from '../../config/shrimp'
import { useFeatureCtx, useIntent, featureCfg, useNavEntry, navPushUnder, activityBusyNow, useActivityBusy } from '../registry'
import { islandFor, stepIsland, resultBack } from './courseNav'
import { islandNumber } from './careerProgress'
import { setLegendsLive, legendsLive, onLegendsLive, legendsSecretHeld } from './helpContext'
import { EVENTS } from '../events'
import { ChunkyButton, EbiSays, Card } from '../ui'
import { useLearner, updateLearner } from '../kit/learnerStore'
import { newLearner, applyLearnerDelta, deltaFor, bandFor, LEVEL_MAX } from '../kit/learner'
import { recordPractice } from '../kit'
import { readEvidence, judgeLevelFromEvidence } from '../kit/evidenceJudge'
import { knownTile, knownThinText } from './knownReason'
import { useLegendsMap, updateMap, configureLegends, clearStep, claimReward, rewardKeyFor, LEGENDS_ID, useParkedMaps, switchMapKind, moveCourse, convertCourseMids } from './store'
import { applyLegendaryResult, createMap, applyNodeResult, needsDetail, needsMoreAreas, starsFor, logDay, journeyDay, OPTIONAL_KINDS, regradeItem, nextAdventureStep } from './map'
import { recheckStrike, fightCtx } from '../kit'
import DeckNote from '../kit/DeckNote'
import LearnItPanel from '../kit/LearnItPanel'
import { gradeFromStrike } from '../../config/grading'
import { MissTools, useFightWords } from './FightExtras'
import { FIGHT_EXTRAS, isWrongish, appealOpen, learnItemFor } from './fightCheck'
import { planMap, detailAreas, extendIfNeeded, detailAreaNow, forgetRunning } from './generate'
import Questionnaire from './Questionnaire'
import { SourceStart, readDeckNotes, deckNames } from './CardSourceChoice'
import { cardSourceOf, deckNeedsMore, appendDeckAreas, genIsDefault } from './cardSource'
import Placement from './PlacementExam'
import MapView, { adventureStepLabel } from './MapView'
import { loadCareer, availableCareers, regionBossName, careerStepLabel } from './CareerMap'
import { CAREERS, buildCareerMap, careerMatches, careerSampleMax, isCareerMap, careerFor, courseCtx, courseModes, clearsIsland, careerFight, careerHasProgress, raidLook, addAcronymTrack, refreshCourseText, needsMids, CAREER_LAYOUT, ACRONYM_ORDER, nextCareerStep } from './career'
import { chooseCourseDeck, prepareCourseDeck } from './deck'
import NodeRun, { ItemAddList, NewQuestionsButton, ScrollTop } from './NodeRun'
import EditPanel from './EditPanel'
import NeedKey from './NeedKey'
import AssetView from './AssetView'
import RaidRun from './RaidRun'
import ExamScreen from './exam/ExamScreen'
import { BossArt, LegendsArt } from './art'
import { BossStyle } from './BossArena'
import { cheatsOn } from './CheatUI'
import { cheatCompleteNode, cheatCompleteArea, cheatUnlockTo, cheatResetNode, cheatResetArea, cheatClearArea } from './cheats'

import { LEGENDS_INTENT } from './store'
export { LEGENDS_INTENT }
// A learner who picks "I'm new" starts near the bottom whatever they rated; the rating still nudges it.
const NEW_LEVEL = [0, 0, 3, 8, 14, 20]
// An exam code ("SY0-701") never breaks at its hyphen on a narrow screen (display only: a non-breaking hyphen).
const keepCodesWhole = (text) => String(text || '').replace(/([A-Za-z0-9])-(?=[0-9])/g, '$1‑')
const RESULT_HOLD_MS = 5000 // a result screen holds celebrations this long, so it is read first
// Steps whose teaching is already saved (a course lesson, a rule): they open without an AI key, and only their quiz
// asks for one (the walk's judge: with no key even a ready-made lesson refused to open).
const readyMade = (node) => node?.kind === 'learn' || node?.kind === 'rule'
const PLACEMENT_SOURCE = 'legends-placement' // the game gives the placement XP for this source

function Stars({ n }) {
  return <div aria-hidden="true" style={{ fontSize: 40, letterSpacing: 6 }}>{[1, 2, 3].map((i) => <span key={i} style={{ filter: i <= n ? 'none' : 'grayscale(1) opacity(.3)' }}>⭐</span>)}</div>
}

// Every question of the step with the learner's answer: the right ones too (only the misses were listed before).
// After a fight it is also the DEBRIEF ("What tripped you up"): each miss or glancing answer shows the note, what the
// second look found, and Appeal / Learn it / Make a rule card. A won appeal here fixes the item's tally (regradeItem),
// never the fight's outcome.
function AllAnswers({ ctx: rawCtx, modeId, area, answers, fight }) {
  // A fight spoke the fight's language (its setup panel): its answers, appeals and Learn it keep speaking it.
  const ctx = fight ? fightCtx(rawCtx) : rawCtx
  const { t } = ctx
  const w = useFightWords(ctx)
  const [rows, setRows] = useState(() => answers.map((a) => ({ ...a, answer: a.answered })))
  const tripped = FIGHT_EXTRAS.debrief && fight && rows.some((a) => a.aid && isWrongish(a.first))
  const [open, setOpen] = useState(!!tripped)
  const [learn, setLearn] = useState(null)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const setRow = (aid, p) => setRows((list) => list.map((r) => (r.aid === aid ? { ...r, ...p } : r)))
  const appeal = async (aid, reason) => {
    const a = rows.find((r) => r.aid === aid)
    if (!appealOpen(a)) return
    setRow(aid, { appeal: 'pending' })
    const r = await recheckStrike(ctx.ai, ctx.subject, a.q || { prompt: a.asked, accepted: [a.expected] }, a.answered, { verdict: a.verdict || a.first, reason })
    if (!alive.current) return
    if (!r) { setRow(aid, { appeal: 'failed' }); return }
    if (!r.overturned) { setRow(aid, { appeal: 'lost', appealWhy: r.why }); return }
    const grade = gradeFromStrike(r.verdict, { choice: a.mode === 'choice' })
    setRow(aid, { appeal: 'won', appealWhy: r.why, overturned: true, by: 'appeal', afterFight: true, correct: true, verdict: r.verdict, grade })
    if (a.itemId && area?.id) updateMap(modeId, (m) => (m ? regradeItem(m, area.id, a.itemId, a.grade, grade, true) : m))
  }
  const openLearn = (a) => {
    setLearn(learnItemFor((area?.items || []).find((x) => x.id === a.itemId), null, { noteKey: 'cardNoteId', fallback: { front: a.asked, back: a.expected } }))
  }
  return (
    <div style={{ width: '100%', textAlign: 'left' }}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        style={{ fontFamily: FONT.body, border: 'none', background: 'transparent', color: C.info, fontWeight: 800, fontSize: 14, cursor: 'pointer', padding: 0 }}>
        {open ? '▾' : '▸'} {t('lg_allAnswers', { n: rows.length })}{tripped ? ` · 🧩 ${t('lg_debriefTitle')}` : ''}
      </button>
      {open && (
        <Card style={{ marginTop: 8, boxSizing: 'border-box' }}>
          <div data-debrief={tripped ? '' : undefined} style={{ display: 'grid', gap: 10 }}>
            {rows.map((a, i) => {
              const wrongish = a.aid && isWrongish(a.first)
              return (
                <div key={a.aid || i} style={{ fontSize: 13.5, lineHeight: 1.45, borderBottom: `1px solid ${C.border}`, paddingBottom: 8, display: 'grid', gap: 3 }}>
                  <div dir="auto" style={{ fontWeight: 800, color: C.ink, whiteSpace: 'pre-wrap' }}>{a.correct ? (a.overturned ? '✅' : a.first === 'glancing' ? '🟠' : '✅') : '❌'} {w.text(a.asked, `all-${i}-q`)}</div>
                  {w.popup(`all-${i}-q`)}
                  {a.answered && <div dir="auto" style={{ color: a.correct ? C.success : C.danger }}>{a.correct ? '✓' : '✗'} {a.answered}</div>}
                  {(!a.correct || a.first === 'glancing') && a.expected && <div dir="auto" style={{ color: C.success }}>✓ {w.text(a.expected, `all-${i}-x`)}</div>}
                  {(!a.correct || a.first === 'glancing') && a.expected && w.popup(`all-${i}-x`)}
                  {wrongish && a.note && <div dir="auto" style={{ color: C.inkDim }}>{w.text(a.note, `all-${i}-n`)}</div>}
                  {wrongish && a.note && w.popup(`all-${i}-n`)}
                  {wrongish && <MissTools ctx={ctx} entry={a} onAppeal={appeal} onLearn={() => openLearn(a)} rule after expected={a.expected} />}
                </div>
              )
            })}
          </div>
        </Card>
      )}
      {learn && <LearnItPanel ctx={ctx} item={learn} onClose={() => setLearn(null)} />}
    </div>
  )
}

function Result({ ctx, modeId, result, onBack, onRetry, onNewQuestions, next = null, backLabel = '' }) {
  const { t } = ctx
  const { node, area, res, passed, stars, areaDone, nextTitle, earnedLife, firstLegend, helper, flawless, nudgeIds = [] } = result
  const fight = node.kind === 'boss' || node.kind === 'legendary'
  const pose = areaDone ? 'party' : passed ? 'happy' : 'confused'
  // The result is read FIRST: celebrations (the streak popup) wait RESULT_HOLD_MS (the walk's judge: the popup came
  // before "Step cleared!" and covered it).
  const [holding, setHolding] = useState(true)
  useEffect(() => { const id = setTimeout(() => setHolding(false), RESULT_HOLD_MS); return () => clearTimeout(id) }, [])
  useActivityBusy(holding)
  const bossWin = node.kind === 'boss' && passed
  const regionN = node.stage === 'region' ? (area.regions || []).find((r) => r.id === node.region)?.n || null : null
  const bossName = node.stage === 'region' || node.stage === 'mid' ? regionBossName(t, area, node) : node.stage === 'final' ? '' : area.bossName || ''
  const actions = (
    <div data-toast-avoid="" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      {!passed && <ChunkyButton onClick={onRetry} color={C.warning}>↻ {t('lg_tryAgain')}</ChunkyButton>}
      {/* The next step straight from here (every lesson meant a trip back through a long map to find it). */}
      {passed && next && <ChunkyButton onClick={next.run} color={C.success} data-next-step="" aria-label={next.text}><span aria-hidden="true">▶</span> {next.text}</ChunkyButton>}
      <ChunkyButton onClick={onBack} color={C.success} variant={passed && next ? 'ghost' : 'solid'} data-result-back="">{backLabel || t('lg_toMap')}</ChunkyButton>
    </div>
  )
  // A pass with a next step: the buttons sit right under the score, on the first phone screen (they were about two
  // screens down, under the add-missed box and every answer). Otherwise they stay at the end, after the review.
  const actionsUp = passed && !!next
  return (
    <div style={{ maxWidth: 600, margin: '24px auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)' /* never wider than the screen: a phone cut the title */, gap: 16, justifyItems: 'center', textAlign: 'center', overflowWrap: 'break-word' }}>
      {node.kind === 'boss' ? (
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 18, width: '100%' }}>
          {/* Ebi gives way on a narrow phone (the boss keeps its size); he was cut at the screen's left edge. */}
          <img src={shrimpUrl(poseFile(pose))} alt="" width={120} style={{ flex: '0 1 120px', minWidth: 0, height: 'auto' }} />
          {raidLook(node)
            ? <LegendsArt kind="raids" motif={node.motif} height={110} width={110} round={0} room style={passed ? { filter: 'grayscale(.6) opacity(.7)', transform: 'rotate(-8deg)' } : undefined} />
            : <BossArt area={area} size={110} room style={passed ? { filter: 'grayscale(.6) opacity(.7)', transform: 'rotate(-8deg)' } : undefined} />}
        </div>
      ) : <img src={shrimpUrl(poseFile(pose))} alt="" width={130} />}
      <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 30, color: passed ? C.success : C.warning, lineHeight: 1.1 }}>
        {areaDone ? `🏆 ${t('lg_areaCleared', { area: area.title })}` : bossWin && regionN ? t('lg_regionCleared', { n: regionN }) : passed ? t('lg_stepCleared') : t('lg_stepFailed')}
      </div>
      {/* A boss win says WHAT was won (the walk's judge: "Step cleared!" after a boss fight said nothing). */}
      {bossWin && bossName && <div style={{ fontSize: 17, fontWeight: 800, color: C.ink }}>⚔️ {t('lg_bossBeatenNamed', { boss: bossName })}</div>}
      {passed && <Stars n={stars} />}
      {res.total > 0 && <div style={{ fontSize: 16, fontWeight: 800, color: C.inkDim }}>{t('lg_score', { c: res.correct, n: res.total })}</div>}
      {(flawless || (fight && passed && res.power)) && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {flawless && !OPTIONAL_KINDS.has(node.kind) && <span style={{ fontWeight: 900, color: C.warning, fontSize: 14 }}>✨ {t('lg_badgeFlawless')}</span>}
          {fight && passed && res.power && <span style={{ fontWeight: 900, color: C.danger, fontSize: 14 }}>💥 {t('lg_badgePower')}</span>}
        </div>
      )}
      {actionsUp && actions}
      {helper && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: RADIUS.lg, border: `2px solid ${C.purple}`, background: `color-mix(in srgb, ${C.purple} 10%, ${C.surface})` }}>
          <span style={{ fontSize: 30 }}>{helper === 'shield' ? '🛡' : '📜'}</span>
          <span style={{ textAlign: 'left', fontSize: 14, fontWeight: 800, color: C.ink }}>{helper === 'shield' ? t('lg_helperShield') : t('lg_helperScroll')}</span>
        </div>
      )}
      {node.kind === 'boss' && !passed && area.nemesis?.itemIds?.length > 0 && <div style={{ fontSize: 14, fontWeight: 800, color: C.danger }}>👿 {t('lg_nemesisSet')}</div>}
      {nudgeIds.length > 0 && (
        <Card style={{ width: '100%', boxSizing: 'border-box', textAlign: 'left', display: 'grid', gap: 10 }}>
          <EbiSays pose={poseFile('book')}>{t('lg_nudgeMissed')}</EbiSays>
          <ItemAddList ctx={ctx} modeId={modeId} areaId={area.id} itemIds={nudgeIds} />
        </Card>
      )}
      {areaDone && result.bossPaid !== false && <div style={{ fontSize: 15, fontWeight: 800, color: C.info }}>❄ {t('lg_bossFreeze')}</div>}
      {earnedLife && <BossStyle />}
      {earnedLife && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: RADIUS.lg, border: `2px solid ${C.warning}`, background: `color-mix(in srgb, ${C.warning} 10%, ${C.surface})`, animation: 'lgPopIn .5s cubic-bezier(.3,1.6,.5,1) both' }}>
          <span style={{ fontSize: 34 }}>💖</span>
          <span style={{ textAlign: 'left' }}>
            <span style={{ display: 'block', fontFamily: FONT.display, fontWeight: 900, fontSize: 20, color: C.warning }}>{t('lg_weakEarned')}</span>
            <span style={{ fontSize: 13.5, color: C.inkDim, fontWeight: 700 }}>{t('lg_weakEarnedSub')}</span>
          </span>
        </div>
      )}
      {node.kind === 'weak' && passed && !earnedLife && area.bonusLife && <div style={{ fontSize: 13.5, fontWeight: 700, color: C.inkDim }}>💖 {t('lg_weakAlready')}</div>}
      {node.kind === 'legendary' && passed && <div style={{ fontFamily: FONT.display, fontSize: 20, fontWeight: 900, color: C.purple }}>🏅 {firstLegend ? t('lg_legendaryWon') : t('lg_legendaryAgainWon')}</div>}
      {areaDone && nextTitle && <div style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>{t('lg_nextArea', { area: nextTitle })}</div>}
      {/* A boss's cards: a course's region boss offers ITS region's, the final raid none (the whole course). */}
      {node.kind === 'boss' && passed && node.stage !== 'final' && (
        <Card style={{ width: '100%', boxSizing: 'border-box', textAlign: 'left' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 8 }}>{t('lg_bossCards')}</div>
          <ItemAddList ctx={ctx} modeId={modeId} areaId={area.id} itemIds={node.stage === 'region' || node.stage === 'mid' ? [...(node.mixIds || []), ...(node.itemIds || [])] : area.items.map((it) => it.id)} folded />
        </Card>
      )}
      {res.answers?.length > 0 && <AllAnswers ctx={ctx} modeId={modeId} area={area} answers={res.answers} fight={fight} />}
      {!passed && res.misses?.length > 0 && (
        <Card title={t('lg_review')} style={{ width: '100%', boxSizing: 'border-box', textAlign: 'left' }}>
          <div style={{ display: 'grid', gap: 10 }}>
            {res.misses.slice(0, 12).map((m, i) => (
              <div key={i} style={{ fontSize: 13.5, lineHeight: 1.45, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
                <div style={{ fontWeight: 800, color: C.ink, whiteSpace: 'pre-wrap' }}>{m.asked}</div>
                {m.answered && <div style={{ color: C.danger }}>✗ {m.answered}</div>}
                {m.expected && <div style={{ color: C.success }}>✓ {m.expected}</div>}
              </div>
            ))}
          </div>
        </Card>
      )}
      {!actionsUp && actions}
      {node.kind !== 'talk' && node.kind !== 'adventure' && <NewQuestionsButton t={t} onClick={onNewQuestions} />}
    </div>
  )
}

// How long a mode switch keeps the previous screen while the new mode's map is read, before "Loading" shows.
const HOLD_MS = 400

// 'result' and 'placed' too: an edit applied there replaced the result screen (stars, answers, the cards offer) unseen.
// Back (src/nav) asks before leaving these: something is being answered or fought right now.
const RUNNING_VIEWS = new Set(['node', 'placement', 'raid'])
// The history entry a view belongs to: the map, the asset view, the edit panel, or 'activity' (a step, fight, raid,
// test, questionnaire or a result screen, which cannot be reopened later).
const navPage = (view) => (view === 'map' || view === 'intro' ? 'map' : view === 'assets' || view === 'edit' ? view : 'activity')
const BUSY_VIEWS = new Set(['node', 'placement', 'inferring', 'questionnaire', 'source', 'raid', 'edit', 'result', 'placed', 'exam'])
export default function LegendsScreen() {
  const rawCtx = useFeatureCtx()
  const modeId = rawCtx?.subject?.modeId
  const { map, loaded, failed, retry } = useLegendsMap(modeId)
  // A course runs as a GENERAL subject in the app language, whatever mode holds it (never graded as the mode's language).
  const ctx = courseCtx(rawCtx, map)
  const parked = useParkedMaps(modeId) // the course or adventure waiting while the other is on screen
  // A course saved in an older layout (objective checkpoints and one boss per island) and never played is rebuilt in
  // the current one (regions with their bosses, island raids, the final raid). One with progress keeps its layout.
  // A course saved before the acronym track gets it added (progress untouched).
  const careerCheckedRef = useRef(new Set())
  const guideCheckedRef = useRef(new Set())
  const midsTriedRef = useRef(new Set())
  const midsToldRef = useRef(false)
  useEffect(() => {
    if (!isCareerMap(map)) return undefined
    const rebuild = (map.career?.layout || 1) < CAREER_LAYOUT && !careerHasProgress(map)
    // An up-to-date map is still checked ONCE per mode and page life against the shipped package (a newer one may add
    // acronyms: addAcronymTrack appends them); nothing is written when nothing changed.
    const current = map.career?.acronyms && (map.career.acronymOrder || 0) >= ACRONYM_ORDER && map.career.acronymCount
    const checkKey = `${modeId}|${map.career?.id}`
    // MINI GUARDIANS (the conversion 'career-mid-bosses', store.js convertCourseMids): a course saved before them gets
    // them once, backed up first. Tried once per open of the screen; a failed write says so once and is tried again
    // at the next open.
    if (needsMids(map) && !midsTriedRef.current.has(checkKey)) {
      midsTriedRef.current.add(checkKey)
      const pinnedMids = modeId
      convertCourseMids(pinnedMids).then((r) => {
        if (r === 'failed' && pinnedMids === modeIdRef.current && !midsToldRef.current) { midsToldRef.current = true; rawCtx.warn?.(rawCtx.t('lgc_midsNotSaved')) }
      })
    }
    if (!rebuild && current && careerCheckedRef.current.has(checkKey)) return undefined
    // The course's STUDY GUIDE in the mode's knowledge base (Ebi reads it everywhere), once per mode and page life:
    // installed on the first visit, updated when a newer one ships, never brought back after the learner deleted it
    // (src/server/courseKnowledge.js). In the background; a failure says so once and never blocks the course.
    if (!guideCheckedRef.current.has(checkKey) && rawCtx?.modes?.installCourseKnowledge) {
      guideCheckedRef.current.add(checkKey)
      rawCtx.modes.installCourseKnowledge(modeId, map.career.id).then((r) => {
        if (r && !r.ok && r.error !== 'no study guide') rawCtx.warn?.(rawCtx.t('lg_guideInstallFailed'))
      })
    }
    careerCheckedRef.current.add(checkKey)
    let alive = true
    const pinned = modeId
    loadCareer(map.career.id).then((pkg) => {
      // A check of an up-to-date map runs once, so it finishes even if the map changed meanwhile (the write below
      // re-reads); only a mode switch drops it.
      if ((!alive && !current) || pinned !== modeIdRef.current || !pkg) return
      const rebuildNow = (m) => (m.career?.layout || 1) < CAREER_LAYOUT && !careerHasProgress(m)
      const refresh = (m) => addAcronymTrack(refreshCourseText(m, pkg), pkg)
      if (!rebuildNow(map) && refresh(map) === map) return // nothing new: no write
      updateMap(pinned, (m) => {
        if (!isCareerMap(m)) return m
        if (rebuildNow(m)) return buildCareerMap(pkg, { modeId: pinned, subject: m.subject, start: m.start })
        return refresh(m)
      })
    })
    return () => { alive = false; if (!current) careerCheckedRef.current.delete(checkKey) }
  }, [map, modeId])
  const { model: learner } = useLearner(modeId)
  const [view, setView] = useState('map') // map | intro | questionnaire | placement | node | result | edit
  const [openStep, setOpenStep] = useState(null) // { area, node, misses }
  const [result, setResult] = useState(null)
  const [edit, setEdit] = useState({ text: '', auto: false })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [startAnswers, setStartAnswers] = useState(null)
  // What Ebiki has already seen of this learner (kit/evidence.js): offered instead of the placement exam when enough.
  // Courses installed here (career mode, ./career.js): offered on the start screen.
  const [careers, setCareers] = useState([])
  useEffect(() => { let alive = true; availableCareers(CAREERS).then((list) => { if (alive) setCareers(list) }); return () => { alive = false } }, [])
  const [evidence, setEvidence] = useState(null) // null | { status: 'loading' } | { status: 'ready', ok, sum }
  const evidenceSeq = useRef(0)
  const knownRunRef = useRef(false) // one "Use what Ebiki knows" at a time
  const workSeq = useRef(0)
  const held = useRef(null) // the last screen shown (see the end)
  // The live mode (an await that finishes after a mode switch must not show its screen under the new mode) and a
  // claim on finishing a step (a double click on "See the result" recorded the step and paid its XP twice).
  const modeIdRef = useRef(modeId)
  modeIdRef.current = modeId
  const finishingRef = useRef(false)
  const [slow, setSlow] = useState(false)
  if (ctx) configureLegends(ctx)
  useEffect(() => {
    setSlow(false)
    if (loaded) return undefined
    const id = setTimeout(() => setSlow(true), HOLD_MS)
    return () => clearTimeout(id)
  }, [loaded, modeId])

  // A mode switch starts this screen over (the map and learner hooks follow the new mode by themselves).
  // Only on a REAL mode change: StrictMode re-runs this effect on mount, and that second run wiped the edit Help had
  // just asked for ("change my map" from another screen opened the map and never showed the edit).
  const resetModeRef = useRef(modeId)
  useEffect(() => {
    if (resetModeRef.current === modeId) return
    resetModeRef.current = modeId
    setView('map'); setOpenStep(null); setResult(null); setError(''); setBusy(''); setPendingEdit(null)
    setIsland(null); setFocusReq(null); regionMemoRef.current = {}; overviewScrollRef.current = 0; lastStepRef.current = null
  }, [modeId])
  // A COURSE: the overview, or one island's own page (docs/plans/2026-11-24-course-island-page.md). In memory only (no
  // saved state); a Back/Forward slice below. Validated on every render: an id this map no longer holds (Start over,
  // the adventure switched in, a rebuild) shows the overview.
  const [island, setIsland] = useState(null)
  const islandArea = islandFor(map, island)
  const islandId = islandArea?.id || null
  useEffect(() => { if (island && !islandArea) setIsland(null) }, [island, islandArea])
  // Where focus and scroll land next (CareerMap.jsx consumes it, then clears it): { on: 'island', island, mode, step }
  // or { on: 'overview', island | final }.
  const [focusReq, setFocusReq] = useState(null)
  const regionMemoRef = useRef({})      // { [islandId]: { chosen, atCurrent } }: the learner's own region toggle
  const overviewScrollRef = useRef(0)   // the overview's scroll place, for Back from an island page
  const lastStepRef = useRef(null)      // { areaId, nodeId }: the step last opened (focus on return)
  // Change the island page (null = the overview) with the focus that goes with it.
  const goIsland = (id, how = {}) => {
    if (id) setFocusReq({ on: 'island', island: id, mode: how.mode || 'top', step: how.step || null })
    else if (islandId) setFocusReq({ on: 'overview', island: islandId })
    setIsland(id || null)
  }
  // Help's "change my map" waits until there IS a map (on a first visit it was dropped) and until no step, exam or
  // fight is running (it used to throw a boss fight away without asking).
  const [pendingEdit, setPendingEdit] = useState(null)
  // What is on screen, for Ebi's Help (helpContext.js keeps answers out while a step runs). Back to the map when the
  // screen closes (a step left by navigation is gone).
  // A course also says which page of it is shown (the overview, or an island page), so Help names the right place.
  const courseOn = isCareerMap(map)
  useEffect(() => { setLegendsLive({ view, area: openStep?.area ? { id: openStep.area.id, title: openStep.area.title } : null, node: openStep?.node ? { kind: openStep.node.kind, title: openStep.node.title } : null, result, course: courseOn, island: islandArea ? { id: islandArea.id, title: islandArea.title, number: islandArea.number } : null }) }, [view, openStep, result, courseOn, islandArea?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => setLegendsLive(null), [])
  useIntent(LEGENDS_INTENT, (p) => { if (p?.edit) setPendingEdit(String(p.edit)) })
  const liveSnap = useSyncExternalStore(onLegendsLive, legendsLive) // re-checks the edit gate when a modal closes
  useEffect(() => {
    // A Gold blitz or the chest runs in a modal over the map (the view stays 'map'): it holds the edit too.
    if (pendingEdit == null || !map?.areas?.length || BUSY_VIEWS.has(view) || legendsSecretHeld()) return
    // A course is never rewritten by Ebi (it would replace checked cards with AI ones): the request is refused, said once.
    if (isCareerMap(map)) { setPendingEdit(null); ctx?.notify?.(ctx.t('lg_careerNoEdit')); return }
    // Nor is a map built from the deck's own cards (it grows from the deck: ./cardSource.js).
    if (cardSourceOf(map) === 'deck') { setPendingEdit(null); ctx?.notify?.(ctx.t('lg_deckNoEdit')); return }
    setEdit({ text: pendingEdit, auto: true }); setView('edit'); setPendingEdit(null)
  }, [pendingEdit, map, view, liveSnap])

  const ready = !!map?.areas?.length
  // The level is still to be found (the exam, or Ebiki's read of what it has seen).
  const levelPending = !!map && (map.start?.path === 'place' || map.start?.path === 'known') && !map.start?.placement
  const wantEvidence = view === 'questionnaire' || (levelPending && !ready && view === 'map')
  // Read again when Anki starts answering (the screen opened before Anki finished starting, and the one read made at
  // that moment said "could not read your cards" for good), and on "Check again" (`evidenceTick`).
  const [evidenceTick, setEvidenceTick] = useState(0)
  const ankiUp = ctx?.ankiConnected === true
  useEffect(() => {
    if (!ctx || !wantEvidence) return
    const my = ++evidenceSeq.current
    setEvidence({ status: 'loading' })
    readEvidence(ctx, { fresh: evidenceTick > 0 || ankiUp })
      .then((ev) => { if (my === evidenceSeq.current) setEvidence({ status: 'ready', ...ev }) })
      .catch(() => { if (my === evidenceSeq.current) setEvidence({ status: 'ready', ok: false, sum: null }) })
  }, [wantEvidence, modeId, ankiUp, evidenceTick]) // eslint-disable-line react-hooks/exhaustive-deps
  const recheckEvidence = () => setEvidenceTick((n) => n + 1)

  // Background work while the map is on screen: plan the map when it has no areas, detail the next areas,
  // plan more near the end, draw banners. One pass at a time; the mode id is pinned for every write.
  useEffect(() => {
    if (!ctx || !loaded || !map || view !== 'map' || !ctx.ai.hasKey) return
    if (levelPending) return // the map is planned for the level, once it is known
    const my = ++workSeq.current
    const pinned = modeId
    const live = () => my === workSeq.current
    const run = async () => {
      try {
        if (!map.areas.length) { setBusy(ctx.t('lg_planning')); await planMap(ctx, pinned) }
        if (!live()) return
        setBusy(needsDetail(map).length || !map.areas.length ? ctx.t('lg_preparingArea') : '')
        await detailAreas(ctx, pinned)
        if (!live()) return
        if (needsMoreAreas(map)) { setBusy(ctx.t('lg_planningMore')); await extendIfNeeded(ctx, pinned) }
        if (live()) { setBusy(''); setError('') }
      } catch (e) { if (live()) { setBusy(''); setError(ctxErrorText(ctx, e)) } }
    }
    run()
  // hasKey: a key added while this screen waits on "needs a key" starts the planning (it waited for a revisit).
  }, [loaded, map?.updatedAt, map?.areas?.length, view, modeId, ctx?.ai?.hasKey]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { workSeq.current++ }, [])
  // A map built from the deck's own cards (./cardSource.js) GROWS from the deck: when the learner nears its end, the
  // cards not on it yet (new ones, or the next part of a big deck) become new areas. Read at map open, no AI call; the
  // areas already there are never touched. Once per mode, map size and visit.
  const deckGrowRef = useRef('')
  useEffect(() => {
    if (!ctx || !loaded || !map || view !== 'map' || cardSourceOf(map) !== 'deck' || ctx.ankiConnected === false || !deckNeedsMore(map)) return
    const deck = ctx.subject.modeDeck || map.deckSource?.deck
    const key = `${modeId}|${map.areas.length}|${deck}`
    if (!deck || deckGrowRef.current === key) return
    deckGrowRef.current = key
    const pinned = modeId
    const skip = [...map.areas.flatMap((a) => (a.items || []).map((it) => it.cardNoteId)).filter((x) => x != null), ...(map.deckSource?.skipped || [])]
    readDeckNotes(ctx, deck, { skip }).then((notes) => {
      if (pinned !== modeIdRef.current || !notes.length) return
      updateMap(pinned, (m) => (m && cardSourceOf(m) === 'deck' ? appendDeckAreas(m, notes, { names: deckNames(ctx.t) }) : m))
    }).catch(() => { /* Anki closed: the next visit reads again */ })
  }, [loaded, map?.updatedAt, map?.areas?.length, view, modeId, ctx?.ankiConnected]) // eslint-disable-line react-hooks/exhaustive-deps
  // "Generate new cards" options picked on the start screen, until the questionnaire saves the map's start.
  const genRef = useRef(null)
  // Back / Forward (src/nav). A step, fight, raid or test is one entry ('activity'): Back from it returns to the map, but
  // asks first while one is running (it is never thrown away silently); from a result screen it simply goes back. A
  // finished activity cannot be reopened by Forward (skipped). 'map' is home: leaving an activity for the map by its own
  // buttons steps back instead of adding an entry.
  useNavEntry('legends.view', navPage(view), (to) => {
    if (to === 'assets') { setView('assets'); return }
    // Back from a step onto a course's island page: the step just played is centred and focused there.
    if (navPage(view) === 'activity' && islandId && lastStepRef.current?.areaId === islandId) setFocusReq({ on: 'island', island: islandId, mode: 'return', step: lastStepRef.current.nodeId })
    setOpenStep(null); setResult(null); setView('map')
  }, {
    enabled: !!ctx, rest: 'map',
    guard: async (to) => {
      if (to === 'activity' || to === 'edit') return 'skip'
      if (to === 'assets' && !cheatsOn(ctx)) return 'skip'
      if (view === 'inferring') return false // a level is being worked out: it finishes by itself
      // A raid (and a test fight in the asset view) reports what it is doing: only a fight or its aftermath asks.
      // A mock exam asks with its own words: the answers stay saved in this window and it can be resumed.
      if (view === 'exam') return activityBusyNow() ? !!(await ctx.confirm(ctx.t('lgx_examLeaveAsk'))) : true
      if (view === 'raid' || view === 'assets' ? activityBusyNow() : RUNNING_VIEWS.has(view)) return !!(await ctx.confirm(ctx.t('nav_leaveRun')))
      return true
    },
  })
  // A course's island page is its own entry: Back from it shows the overview, Forward opens it again. Live in EVERY view
  // while a course is loaded (a step opened from the island page keeps it in its entry, so the way back finds it).
  // Region toggles are not entries. The id is checked again here: an entry can outlive a Start over or a switch.
  useNavEntry('legends.island', islandId, (v) => {
    const a = islandFor(map, v)
    if (a) { setFocusReq({ on: 'island', island: a.id, mode: 'top', step: null }); setIsland(a.id) } else goIsland(null)
  // Registered on every map (null off a course): unregistered for a while (a mode switch to a non-course mode), it came
  // back restoring the island page from the old entry instead of the overview.
  }, { enabled: !!ctx, rest: null })

  if (!ctx) return null
  const { t, ai, subject } = ctx

  const screen = () => {
    if (failed && !map) {
      return (
        <div style={{ maxWidth: 520, margin: '40px auto', display: 'grid', gap: 14 }}>
          <EbiSays pose={poseFile('confused')}>{t('lg_readFailed')}</EbiSays>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><ChunkyButton onClick={retry} color={C.success}>{t('lg_retry')}</ChunkyButton></div>
        </div>
      )
    }

    // "Make a <course> mode and open it" (a mode the course does not fit, a fresh install): ONE click to the open course
    // (the owner: it must land on the course's own mode and deck). The deck is made ready in the card store first
    // (an empty one of the course's name, or created; never one holding cards), the mode made with it but NOT switched
    // to, the course map written into that mode, THEN the switch: switched first, the new mode opened on its choice
    // screen and needed a second click, and a deck saved on the mode before it existed was never created.
    const makeCourseMode = async (c) => {
      setBusy(t('lg_moving')); setError('')
      try {
        const pkg = await loadCareer(c.id)
        if (!pkg) { setError(t('lg_careerLoadFailed')); return }
        const deck = (await prepareCourseDeck(ctx, c.deck)) || c.deck
        const description = t(c.titleKey)
        const id = await rawCtx.modes.createForCourse({ name: c.deck, description, deck, activate: false, style: c.style })
        if (id == null) { setError(t('lg_errSave')); return }
        const start = { reason: 'school', selfRating: 1, goal: 'normal', path: 'career', placement: null }
        const built = await updateMap(id, (m) => (m && m.areas?.length ? m : buildCareerMap(pkg, { modeId: id, subject: { name: c.deck, description }, start })))
        if (!built) { setError(t('lg_errSave')); return }
        await updateLearner(ctx, id, (m) => m || newLearner({ level: NEW_LEVEL[1] || 0, confidence: 0.2, source: 'self' }))
        if (!(await rawCtx.modes.switchTo(id))) setError(t('lg_switchFailed', { mode: c.deck }))
      } finally { setBusy('') }
    }

    // ── First visit ──
    const saveStart = async (a) => {
      // A resumed start ({ ...map.start }) keeps the options it was saved with.
      const gen = a.path === 'career' ? {} : genRef.current && !genIsDefault(genRef.current) ? { gen: genRef.current } : a.gen ? { gen: a.gen } : {}
      const start = { reason: a.reason, selfRating: a.selfRating, goal: a.goal, path: a.path, placement: null, ...gen }
      // CAREER MODE: the whole course as a ready map (no plan, no placement: every objective is open). The package is
      // loaded FIRST and the course written in one go: an empty plain map written before it made the background effect
      // pay for an AI plan, and a failed load left that AI map in place of the course.
      if (a.path === 'career') {
        const pinned = modeId
        const pkg = await loadCareer(a.career)
        if (pinned !== modeIdRef.current) return
        if (!pkg) { setError(t('lg_careerLoadFailed')); setView('map'); return } // no map yet: the welcome screen shows it, with the offer to retry
        // THE COURSE IS A LIBRARY, THE DECK IS YOURS (the owner): every course card lives in Legends; the deck holds only
        // what the learner adds. A mode with a deck keeps it. One without gets an EMPTY deck named after the course
        // (a deck of that name that already holds cards gets a "(my cards)" sibling instead). Fail soft: no Anki = later.
        await chooseCourseDeck(ctx, subject, careerFor(a.career)?.deck)
        if (pinned !== modeIdRef.current) return
        const built = await updateMap(pinned, (m) => (m && m.areas?.length ? m : buildCareerMap(pkg, { modeId: pinned, subject, start })))
        if (pinned !== modeIdRef.current) return
        if (!built) { setError(t('lg_errSave')); setView('map'); return }
        setError('')
        await updateLearner(ctx, pinned, (m) => m || newLearner({ level: NEW_LEVEL[a.selfRating] || 0, confidence: 0.2, source: 'self' }))
        if (pinned === modeIdRef.current) setView('map')
        return
      }
      const saved = await updateMap(modeId, (m) => (m ? { ...m, start } : createMap({ modeId, subject, start, plan: [] })))
      const pinned = modeId
      // A failed save leaves the questionnaire (it shows no errors: its buttons just did nothing) for the map
      // screen, which shows the error with its retry.
      if (!saved) { if (pinned === modeIdRef.current) { setError(t('lg_errSave')); setView('map') } return }
      if (pinned !== modeIdRef.current) return
      if (a.path === 'place') { setStartAnswers(a); setView('placement'); return }
      if (a.path === 'known') { setStartAnswers(a); knownFromEvidence(a); return }
      await updateLearner(ctx, pinned, (m) => m || newLearner({ level: NEW_LEVEL[a.selfRating] || 0, confidence: 0.2, source: 'self' }))
      if (pinned === modeIdRef.current) setView('map')
    }
    // "Use what Ebiki knows": the level read from the mode deck's reviews, study sessions and slips (no exam).
    const knownFromEvidence = async (a) => {
      if (knownRunRef.current) return
      knownRunRef.current = true
      try { await knownFromEvidenceNow(a) } finally { knownRunRef.current = false }
    }
    const knownFromEvidenceNow = async (a) => {
      const pinned = modeId
      setError(''); setView('inferring')
      // Gathered FRESH at the click: the deck's studied and new cards, study sessions, slips, chats, Discover, practice.
      const r = await judgeLevelFromEvidence(ctx, { selfRating: a?.selfRating || map?.start?.selfRating || 0, fresh: true })
      if (pinned !== modeIdRef.current) return
      if (r.sum) setEvidence({ status: 'ready', ok: true, sum: r.sum }) // the resume screen shows what was just read
      if (r.error) {
        setError(r.error === 'thin' || r.error === 'read' ? knownThinText(t, r.error, r.sum) : t('lg_knownFailed'))
        setView('map')
        return
      }
      const saved = await updateMap(pinned, (m) => (m ? { ...m, start: { ...(m.start || {}), path: 'known', placement: { level: r.level, from: 'evidence', at: Date.now() } } } : m))
      if (!saved) { if (pinned === modeIdRef.current) { setError(t('lg_errSave')); setView('map') } return }
      await updateLearner(ctx, pinned, (m) => ({ ...newLearner({ level: r.level, confidence: r.confidence, strengths: r.strengths, gaps: r.gaps, source: 'evidence' }), peak: Math.max(m?.peak ?? m?.level ?? 0, r.level) }), { quiet: true })
      if (pinned !== modeIdRef.current) return
      setResult({ placement: { level: r.level, why: r.why, fromEvidence: true } })
      setView('placed')
    }
    const placementDone = async (r) => {
      const pinned = modeId
      const saved = await updateMap(pinned, (m) => (m ? { ...m, start: { ...(m.start || {}), placement: { level: r.level, answered: r.answered.length, at: Date.now() } } } : m))
      // A placement that did not save is not shown or paid (the map still asked "Find my level" and the one-time XP was
      // gone): the map screen shows the error with its retry.
      if (!saved) { if (pinned === modeIdRef.current) { setError(t('lg_errSave')); setView('map') } return }
      // Quiet (the placement has its own one-time reward; a LEVEL_UP paid again on a retake), and the best level ever
      // reached is kept (a lower placement reset it, and climbing back paid LEVEL_UP again).
      await updateLearner(ctx, pinned, (m) => ({ ...newLearner({ level: r.level, confidence: r.confidence, strengths: r.strengths, gaps: r.gaps, source: 'placement' }), peak: Math.max(m?.peak ?? m?.level ?? 0, r.level) }), { quiet: true })
      // The placement XP is paid once per mode (a retake after Start over pays nothing more).
      if (await claimReward(pinned, rewardKeyFor('placement'))) ctx.emit(EVENTS.PRACTICE_DONE, { source: PLACEMENT_SOURCE, mode: pinned, total: r.answered.length, correct: r.answered.filter((x) => x.correct).length })
      if (pinned !== modeIdRef.current) return
      setResult({ placement: r })
      setView('placed')
    }

    if (view === 'questionnaire') {
      // The style step's answers are settings (focus mode, accent grading), saved as soon as the questionnaire ends.
      const done = (answers) => {
        ctx.setFeatureSettings(LEGENDS_ID, { focus: answers.style === 'focus' })
        if (subject.accents && typeof answers.accents === 'boolean' && answers.accents !== (subject.strictAccents !== false)) subject.setStrictAccents?.(answers.accents)
        return saveStart(answers)
      }
      return <Questionnaire t={t} subject={subject} evidence={evidence} careers={[]} onRecheck={recheckEvidence} focus={featureCfg(ctx, LEGENDS_ID).focus === true} onBack={() => setView(map ? 'map' : 'source')} onDone={done} />
    }
    // WHERE THE CARDS COME FROM (Task 10), the adventure's first screen: generate (on to the questionnaire) or the deck's
    // own cards (the map is built right here, no AI call, no key needed; no questionnaire: the deck is the plan).
    if (view === 'source') {
      return <SourceStart ctx={ctx} onBack={() => setView('map')}
        onGenerate={(g) => { genRef.current = g; setView('questionnaire') }}
        onBuilt={async () => {
          const pinned = modeId
          await updateLearner(ctx, pinned, (m) => m || newLearner({ level: NEW_LEVEL[1] || 0, confidence: 0.2, source: 'self' }))
          if (pinned === modeIdRef.current) { setError(''); setView('map') }
        }} />
    }
    if (view === 'placement') {
      return <Placement ctx={ctx} selfRating={startAnswers?.selfRating || map?.start?.selfRating || 1} onDone={placementDone} onQuit={() => setView('map')} />
    }
    if (view === 'inferring') {
      return (
        <div style={{ maxWidth: 560, margin: '50px auto', display: 'grid', gap: 14, justifyItems: 'center' }}>
          <EbiSays pose={poseFile('book')}>{t('lg_knownReading')}</EbiSays>
        </div>
      )
    }
    if (view === 'placed' && result?.placement) {
      const band = bandFor(result.placement.level, subject.isLanguage)
      return (
        <div style={{ maxWidth: 560, margin: '30px auto', display: 'grid', gap: 16, justifyItems: 'center', textAlign: 'center' }}>
          <img src={shrimpUrl(poseFile('party'))} alt="" width={130} />
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 28, color: C.ink }}>{t('lg_placedTitle')}</div>
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 44, color: C.purple, lineHeight: 1 }}>{result.placement.level}</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: C.ink }}>{t(`lg_band_${band.key}`)}</div>
          {result.placement.why && <div style={{ fontSize: 15, color: C.ink, lineHeight: 1.5, maxWidth: 480 }}>{result.placement.why}</div>}
          <div style={{ fontSize: 14, color: C.inkDim }}>{t(result.placement.fromEvidence ? 'lg_placedFromEvidence' : 'lg_placedBody')}</div>
          <ChunkyButton color={C.success} onClick={() => { setResult(null); setView('map') }}>{t('lg_seeMap')}</ChunkyButton>
        </div>
      )
    }

    if (!map) {
      return (
        <div style={{ maxWidth: 600, margin: 'clamp(8px, 4vw, 30px) auto', display: 'grid', gap: 'clamp(10px, 3vw, 18px)' }}>
          {/* FIRST CHOICE (the owner: "make it an option of what to choose to load"): a ready COURSE (career mode) or
              Ebi builds your own map (choose your own adventure). A course is offered only to a mode it fits. */}
          {/* A smaller Ebi stays BESIDE the bubble on a phone (at 96 px the bubble wrapped under him and pushed the
              course button below the bottom bar). */}
          <EbiSays pose={poseFile('king')} size={64} basis={140}>{subject.modeDeck ? t('lg_pickTitle', { subject: subject.modeDeck }) : t('lg_pickTitleNoDeck')}</EbiSays>
          {!subject.modeDeck && <DeckNote ctx={ctx} label="" />}
          {error && <div role="alert" style={{ color: C.danger, fontSize: 13 }}>{error}</div>}
          {(() => {
            const fit = careers.filter((c) => careerMatches(c, subject))
            const other = careers.filter((c) => !careerMatches(c, subject))
            const waiting = parked.course && fit.some((c) => c.id === parked.course.career?.id) ? parked.course : null
            const tile = { display: 'grid', gap: 8, alignContent: 'start', padding: '16px 18px', borderRadius: RADIUS.lg, background: C.surface, textAlign: 'left', fontFamily: FONT.body, color: C.ink }
            return (
              <div style={{ display: 'grid', gridTemplateColumns: careers.length ? 'repeat(auto-fit, minmax(240px, 1fr))' : '1fr', gap: 14 }}>
                {fit.length > 0 && <div data-pick="career" style={{ ...tile, border: `2px solid ${C.success}` }}>
                  <div style={{ fontSize: 30 }}>🏝️</div>
                  <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 19 }}>{t('lg_pickCareer')}</div>
                  <div style={{ fontSize: 13.5, color: C.inkDim, lineHeight: 1.5 }}>{t('lg_pickCareerDesc')}</div>
                  {fit.map((c) => (
                    <div key={c.id} style={{ display: 'grid', gap: 6, marginTop: 4 }}>
                      <div style={{ fontWeight: 900, fontSize: 15 }}>{keepCodesWhole(t(c.titleKey))}</div>
                      {waiting?.career?.id === c.id
                        ? <ChunkyButton color={C.success} onClick={async () => { if (!(await switchMapKind(modeId, 'course'))) setError(t('lg_errSave')) }}>▶ {t('lg_resumeCourse')}</ChunkyButton>
                        : <ChunkyButton color={C.success} onClick={() => saveStart({ reason: 'school', selfRating: 1, goal: 'normal', path: 'career', career: c.id })}>▶ {t('lg_startCourseShort')}</ChunkyButton>}
                      {c.noticeKey && <div style={{ fontSize: 11, color: C.inkFaint }}>{t(c.noticeKey)}</div>}
                    </div>
                  ))}
                </div>}
                {/* A course this mode does not fit (a language mode, a fresh install): the SAME course tile, first, with
                    the one step that gets there (the owner: the course should land on its own mode and deck; a small
                    link below the fold, or none at all on a fresh install, hid it). A fitting mode: open the course there.
                    None: make the course's own mode (no AI, works without a key) and open it. */}
                {!fit.length && other.length > 0 && <div data-pick="career" data-elsewhere style={{ ...tile, border: `2px solid ${C.success}` }}>
                  {/* Icon on the heading's line (its own row kept a phone's button too close to the bottom bar). */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONT.display, fontWeight: 900, fontSize: 19 }}><span aria-hidden="true" style={{ fontSize: 26 }}>🏝️</span>{t('lg_pickCareer')}</div>
                  {other.map((c) => {
                    const m = courseModes(c, rawCtx.modes?.list?.())[0]
                    return (
                      <div key={c.id} style={{ display: 'grid', gap: 6, marginTop: 4 }}>
                        <div style={{ fontWeight: 900, fontSize: 15 }}>{keepCodesWhole(t(c.titleKey))}</div>
                        {m
                          ? <ChunkyButton color={C.success} onClick={async () => { if (!(await rawCtx.modes.switchTo(m.id))) setError(t('lg_errSave')) }}>▶ {t('lg_courseOpenIn', { mode: m.ankiDeck || m.name })}</ChunkyButton>
                          : <ChunkyButton color={C.success} disabled={!rawCtx.modes?.createForCourse || !!busy} onClick={() => makeCourseMode(c)}>▶ {busy || t('lg_courseMakeMode', { mode: c.deck })}</ChunkyButton>}
                      </div>
                    )
                  })}
                  {/* Below the button (on a phone the button sat under the bottom bar). */}
                  <div style={{ fontSize: 13.5, color: C.inkDim, lineHeight: 1.5 }}>{t('lg_courseOwnMode')}</div>
                </div>}
                <div data-pick="adventure" style={{ ...tile, border: `2px solid ${fit.length ? C.border : C.info}` }}>
                  <div style={{ fontSize: 30 }}>🗺️</div>
                  <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 19 }}>{t('lg_pickAdventure')}</div>
                  <div style={{ fontSize: 13.5, color: C.inkDim, lineHeight: 1.5 }}>{t('lg_pickAdventureDesc', { subject: subject.label || subject.name })}</div>
                  {/* An adventure put aside for the course comes back as it was (a new one would be written over nothing). */}
                  {/* One parked map (generated, or built from the deck): it resumes. None, or both: the card-source choice
                      first (it resumes whichever is picked). No key is needed to get there: "Only my deck" works without one. */}
                  {(parked.adventure ? 1 : 0) + (parked.deck ? 1 : 0) === 1
                    ? <ChunkyButton color={C.info} variant={fit.length ? 'ghost' : undefined} onClick={async () => { if (!(await switchMapKind(modeId, parked.deck ? 'deck' : 'adventure'))) setError(t('lg_errSave')) }}>▶ {t('lg_resumeAdventure')}</ChunkyButton>
                    : <ChunkyButton color={C.info} variant={fit.length ? 'ghost' : undefined} data-adventure-go="" onClick={() => setView('source')}>▶ {t('lg_pickAdventureGo')}</ChunkyButton>}
                </div>
              </div>
            )
          })()}
          {/* Under the choices (above them it pushed a phone's course button below the bottom bar). */}
          {!ai.hasKey && <NeedKey ctx={ctx} textKey="lg_needKeyStart" />}
        </div>
      )
    }

    // Answers saved, "Find my level" chosen, exam not finished (left midway, or the app closed).
    if (!ready && levelPending) {
      // Offered whenever Ebiki has anything for the mode: the click reads again and says what is missing, if anything.
      const knownOk = knownTile(t, evidence).enabled
      return (
        <div style={{ maxWidth: 600, margin: '30px auto', display: 'grid', gap: 18 }}>
          <EbiSays pose={poseFile('book')}>{t('lg_resumePlacement')}</EbiSays>
          {error && <div role="alert" style={{ color: C.danger, fontSize: 13 }}>{error}</div>}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <ChunkyButton variant="ghost" color={C.inkDim} onClick={() => saveStart({ ...map.start, path: 'new' })}>🌱 {t('lg_startNew')}</ChunkyButton>
            {knownOk && <ChunkyButton variant="ghost" color={C.purple} onClick={() => knownFromEvidence(map.start)} disabled={!ai.hasKey}>🧠 {t('lg_startKnown')}</ChunkyButton>}
            <ChunkyButton color={C.success} onClick={() => setView('placement')} disabled={!ai.hasKey}>🧭 {t('lg_startPlace')}</ChunkyButton>
          </div>
        </div>
      )
    }

    if (!ready) {
      return (
        <div style={{ maxWidth: 560, margin: '50px auto', display: 'grid', gap: 14, justifyItems: 'center' }}>
          <EbiSays pose={poseFile('artist')}>{error ? error : busy || t('lg_planning')}</EbiSays>
          {error && <ChunkyButton color={C.success} onClick={() => { setError(''); updateMap(modeId, (m) => (m ? { ...m, updatedAt: Date.now() } : m)) }}>{t('lg_retry')}</ChunkyButton>}
          {!ai.hasKey && <NeedKey ctx={ctx} textKey="lg_needKeyStart" />}
          {/* Switched to "Generate new cards" and the plan can't be written (no key, the provider down): the map built from
              the deck waits parked, one click away (this screen has no More row to switch back from). */}
          {parked.deck && <ChunkyButton variant="ghost" color={C.info} data-source-back="" onClick={async () => { ai.clearError?.(); setError(''); if (!(await switchMapKind(modeId, 'deck'))) setError(t('lg_errSave')) }}>{t('lg_srcBackToDeck')}</ChunkyButton>}
        </div>
      )
    }

    // ── A step ──
    // Open a step (remembered for the focus when the learner comes back to the island page).
    const openStepNow = (area, node) => {
      if (!ai.hasKey && !readyMade(node)) { setError(<NeedKey ctx={ctx} textKey="lg_stepNeedsKey" alert />); return false }
      lastStepRef.current = { areaId: area.id, nodeId: node.id }
      setOpenStep({ area, node }); setView('node')
      return true
    }
    // A course step opened from somewhere else than its island page (the overview's Continue, the result's Next onto
    // another island): its island page goes UNDER the step's history entry (src/nav pushUnder), so every way back from
    // the step (Quit, the result's Back, device Back) lands on that page; then the overview.
    const openOnIsland = (step) => {
      if (!ai.hasKey && !readyMade(step.node)) { setError(<NeedKey ctx={ctx} textKey="lg_stepNeedsKey" alert />); return }
      const to = stepIsland(step)
      if (isCareerMap(map) && to !== islandId) navPushUnder({ 'legends.view': 'map' })
      if (isCareerMap(map)) setIsland(to)
      openStepNow(step.area, step.node)
    }
    // Back to the map from a step (Quit, the result's Back): a course returns to the island page it belongs to (or the
    // overview for the final raid), the step just played centred and focused.
    const backToMap = (toIsland = islandId) => {
      setOpenStep(null); setResult(null); setView('map')
      if (!isCareerMap(map)) return
      const last = lastStepRef.current
      if (toIsland) setFocusReq({ on: 'island', island: toIsland, mode: 'return', step: last?.areaId === toIsland ? last.nodeId : null })
      else if (last?.areaId && !islandFor(map, last.areaId)) setFocusReq({ on: 'overview', final: true })
      setIsland(toIsland || null)
    }
    const finishStep = async (res) => {
      if (finishingRef.current) return
      finishingRef.current = true
      try { await finishStepNow(res) } finally { finishingRef.current = false }
    }
    const finishStepNow = async (res) => {
      const { area: stored, node } = openStep
      // A course's final raid owns no items: logging, nudges and the result read every island's (careerFight).
      const area = stored.final && isCareerMap(map) ? careerFight(stored, node, map.areas, { finalName: t('lg_finalRaidName') }).area : stored
      const pinned = modeId
      let outcome = null
      const cheating = cheatsOn(ctx)
      let hadLife = false
      let replays = 0
      let nudgeIds = []
      const nudgeOn = featureCfg(ctx, LEGENDS_ID).nudge !== false
      const today = journeyDay()
      // After the result lands: the day goes on the journey heatmap, and items missed for the FIRST time (not in the
      // deck yet) are offered as cards once on the result screen (then marked, so it never nags about them again).
      const after = (m) => {
        let next = logDay(m, today)
        const missed = [...new Set((res.items || []).filter((x) => !x.correct).map((x) => x.itemId))]
        const la = next.areas.find((a) => a.id === area.id)
        nudgeIds = nudgeOn ? missed.filter((id) => { const it = la?.items?.find((x) => x.id === id); return it && !it.missNudged && !it.cardNoteId }) : []
        if (nudgeIds.length) next = { ...next, areas: next.areas.map((a) => (a.id !== area.id ? a : { ...a, items: a.items.map((it) => (nudgeIds.includes(it.id) ? { ...it, missNudged: true } : it)) })) }
        return next
      }
      const savedMap = await updateMap(pinned, (m) => {
        if (!m) return m
        const live = m.areas.find((a) => a.id === area.id)
        hadLife = !!live?.bonusLife
        const before = live?.nodes?.find((n) => n.id === node.id)
        // Replays of a step already cleared pay less XP each time (game engine replayFactor).
        replays = before?.status === 'done' ? Math.max(1, before.attempts || 1) : node.kind === 'legendary' && live?.legendary ? 1 : 0
        // A Legendary run is not a node of the map: a pass marks the area legendary.
        if (node.kind === 'legendary') { outcome = applyLegendaryResult(m, area.id, res); outcome.map = after(outcome.map); return outcome.map }
        const liveNode = live?.nodes?.find((n) => n.id === node.id)
        if (cheating && liveNode?.status === 'locked') {
          // Cheat mode opened a locked step: a win still counts (the normal rules refuse a locked step).
          const stars = res.total ? starsFor(Math.min(1, res.correct / res.total), node.kind) : 0
          if (!stars) { outcome = { map: m, passed: false, stars: 0, areaDone: false, nextAreaId: null }; return m }
          let next = cheatCompleteNode(m, area.id, node.id)
          // A Weak spots win pays its life here too (the screen says so).
          if (node.kind === 'weak') next = { ...next, areas: next.areas.map((a) => (a.id === area.id ? { ...a, bonusLife: true } : a)) }
          const i = next.areas.findIndex((a) => a.id === area.id)
          const areaDone = clearsIsland(node) && live.status !== 'done'
          const nextArea = areaDone ? next.areas.slice(i + 1).find((a) => !a.final || a.status === 'open') : null
          outcome = { map: after(next), passed: true, stars, areaDone, nextAreaId: nextArea?.id || null }
          return outcome.map
        }
        outcome = applyNodeResult(m, area.id, node.id, res)
        outcome.map = after(outcome.map)
        return outcome.map
      })
      // undefined = the write failed (folder switching, share down): nothing was saved, so nothing is paid or shown
      // as cleared (it paid the step and the boss's one-time reward, and the step stayed open on the map).
      // (Only on the mode it was for: after a switch the other mode's map showed this step's save error.)
      if (!outcome || savedMap === undefined) { if (pinned === modeIdRef.current) { setError(t('lg_errSave')); setView('map') } return }
      const { passed, stars, areaDone, nextAreaId } = outcome
      const earnedLife = node.kind === 'weak' && passed && !hadLife // the Weak spots heart, once per island
      const source = node.kind === 'boss' ? 'boss' : 'legends'
      const bossTopics = node.kind === 'boss' ? (passed ? { strengths: [area.title] } : { gaps: [area.title] }) : {}
      await updateLearner(ctx, pinned, (m) => (m ? applyLearnerDelta(m, deltaFor(source, res.total, res.correct), 'legends', { strengths: res.strengths || bossTopics.strengths, gaps: res.gaps || bossTopics.gaps }) : m))
      // Clearing a step counts for the "Legends" quest (XP grows with the area); a failed try still earns practice
      // XP. The FIRST win over an area's boss also earns a streak freeze (replays never do).
      ctx.emit(EVENTS.PRACTICE_DONE, { source: passed ? LEGENDS_ID : `${LEGENDS_ID}-try`, mode: pinned, total: res.total, correct: res.correct })
      // (A course's islands are all open: none pays more for its place in the list.)
      const areaNo = isCareerMap(outcome.map) ? 0 : Math.max(0, outcome.map.areas.findIndex((a) => a.id === area.id))
      if (passed) ctx.emit(EVENTS.LEGENDS_STEP, { mode: pinned, kind: node.kind, area: areaNo, effort: res.effort ?? 1, replays })
      // A boss's first-win reward (XP + a streak freeze) is paid once per island topic, even across Start over.
      const bossPaid = areaDone && (await claimReward(pinned, rewardKeyFor('boss', area.title)))
      if (bossPaid) ctx.emit(EVENTS.BOSS_BEATEN, { mode: pinned, area: areaNo })
      // The items it practiced too (Listen and Scenes pick other cards for a while), not only the topic.
      // Weak spots lists every item of the area but asks only the weakest: the ones it really asked are logged.
      // A course's checkpoint and fights ask a SAMPLE of a whole objective or island: only those are logged.
      const askedIds = node.kind === 'weak' || (careerSampleMax(node.kind) && isCareerMap(outcome.map)) ? [...new Set((res.items || []).map((x) => x.itemId).filter(Boolean))] : (node.itemIds || [])
      const stepItems = askedIds.map((id) => (area.items || []).find((it) => it.id === id)).filter(Boolean)
      recordPractice(ctx, LEGENDS_ID, [{ kind: 'topic', label: area.title }, ...stepItems.map((it) => ({ kind: 'card', label: it.front }))])
      // Its wrong answers go to the Mistake Gym like Study's.
      const lgMisses = (res.misses || []).filter((m) => m && m.asked).map((m) => ({ front: area.title, question: String(m.asked), answer: String(m.answered || ''), expected: String(m.expected || '') }))
      if (lgMisses.length) ctx.emit(EVENTS.PRACTICE_MISSED, { source: LEGENDS_ID, mode: pinned, misses: lgMisses })
      const liveStored = outcome.map.areas.find((a) => a.id === area.id) || area
      const liveArea = stored.final ? { ...area, status: liveStored.status } : liveStored
      if (pinned !== modeIdRef.current) return // recorded for its own mode; the screen now shows another one
      setResult({ node, area: liveArea, res, passed, stars, areaDone, bossPaid, earnedLife, firstLegend: !!outcome.firstLegend, helper: outcome.helper || '', flawless: !!outcome.flawless, nudgeIds, nextTitle: nextAreaId ? outcome.map.areas.find((a) => a.id === nextAreaId)?.title : '' })
      setView('result')
    }

    // Bad questions: forget the step's saved set and open it again (a new set is made). For everyone, not a cheat.
    const newQuestions = async (area, node) => {
      // A fight is written fresh every time and its step file holds the questions already asked (never repeated):
      // it is only reopened, never cleared.
      const fight = node.kind === 'boss' || node.kind === 'legendary'
      if (!fight && !(await clearStep(modeId, area.id, node.id))) { ctx.warn?.(t('lg_errSave')); return }
      ctx.notify?.(t('lg_newQuestionsDone'))
      const liveArea = map.areas.find((a) => a.id === area.id) || area
      const liveNode = liveArea.nodes.find((n) => n.id === node.id) || node
      setResult(null)
      setOpenStep({ area: liveArea, node: liveNode, misses: [], try: (openStep?.try || 0) + 1 })
      setView('node')
    }

    if (view === 'node' && openStep) {
      // A course's fights (career.js careerFight): a region boss named after its region, a raid in raid art, the final
      // raid over every island. The map still records the step on its own area and node.
      const run = isCareerMap(map) ? careerFight(openStep.area, openStep.node, map.areas, { regionName: regionBossName(t, openStep.area, openStep.node), finalName: t('lg_finalRaidName') }) : openStep
      return (
        <NodeRun key={`${openStep.area.id}:${openStep.node.id}:${openStep.try || 0}`} cheat={cheatsOn(ctx)} ctx={ctx} modeId={modeId} area={run.area} node={run.node} misses={openStep.misses || []}
          onFinish={finishStep} onQuit={() => backToMap()} backLabel={islandArea ? t('lg_toIsland', { n: islandNumber(map, islandArea) }) : ''}
          onNewQuestions={() => newQuestions(openStep.area, openStep.node)} />
      )
    }
    if (view === 'result' && result?.node) {
      // The step to take next, by the same rule the map's Up next card uses (never the step just finished).
      const step = isCareerMap(map) ? nextCareerStep(map.areas) : nextAdventureStep(map)
      // A replay (the step was already done) or a cheat win on a locked step: the open step may lie BEFORE it, so the
      // button says Continue, never Next.
      const replay = result.node.status === 'done' || result.node.status === 'locked'
      const next = step?.node && step.node.id !== result.node.id ? {
        text: replay ? `${t('lg_continue')}: ${isCareerMap(map) ? careerStepLabel(t, step, { icon: false }) : adventureStepLabel(t, step.area, step.node, { icon: false })}`
          : t('lg_nextStep', { title: isCareerMap(map) ? careerStepLabel(t, step, { icon: false }) : adventureStepLabel(t, step.area, step.node, { icon: false }) }),
        run: () => { if (!ai.hasKey && !readyMade(step.node)) { setError(<NeedKey ctx={ctx} textKey="lg_stepNeedsKey" alert />); backToMap(); return } setResult(null); openOnIsland(step) },
      } : null
      // A course: Back goes to the island page of the step ("Back to Domain N"), the final raid's to the overview.
      const rb = isCareerMap(map) ? resultBack(map, result) : null
      return (
        <Result ctx={ctx} modeId={modeId} result={result} next={next} onNewQuestions={() => newQuestions(result.area, result.node)}
          backLabel={rb ? t(rb.labelKey, { n: rb.n }) : t('lg_toMap')}
          onBack={() => { if (rb) backToMap(rb.island); else { setResult(null); setOpenStep(null); setView('map') } }}
          onRetry={() => { const area = map.areas.find((a) => a.id === result.area.id) || result.area; const node = area.nodes.find((n) => n.id === result.node.id) || result.node; setOpenStep({ area, node, misses: (result.res.misses || []).map((m) => m.expected || m.asked).filter(Boolean), try: (openStep?.try || 0) + 1 }); setResult(null); setView('node') }} />
      )
    }
    if (view === 'raid') return <RaidRun key={modeId} ctx={ctx} onExit={() => setView('map')} />
    if (view === 'exam' && isCareerMap(map)) return <ExamScreen key={`${modeId}:${map.career?.id}`} ctx={ctx} map={map} modeId={modeId} onExit={() => setView('map')} />
    // Cheat mode only: every stage's drawings (AssetView.jsx). Turning cheats off while it is open goes back to the map.
    if (view === 'assets' && cheatsOn(ctx)) return <AssetView ctx={ctx} onBack={() => setView('map')} />
    if (view === 'edit') {
      return <EditPanel key={edit.text} ctx={ctx} modeId={modeId} initial={edit.text} autoRun={edit.auto} onClose={(saved) => { setEdit({ text: '', auto: false }); setView('map'); if (saved) ctx.notify?.(t('lg_editSaved')) }} />
    }

    const restart = async () => {
      if (!(await ctx.confirm(t('lg_restartConfirm')))) return
      workSeq.current++
      forgetRunning(`:${modeId}`) // the old map's planning and detail work never lands on the new map
      const ok = await updateMap(modeId, () => null)
      if (ok === undefined) setError(t('lg_errSave'))
      setView('map')
    }
    // Cheat mode (hidden; CheatUI.jsx): skip, unlock and regenerate, for testing. Map changes here pay no rewards.
    const saveCheat = async (fn) => { if ((await updateMap(modeId, (m) => (m ? fn(m) : m))) === undefined) setError(t('lg_errSave')) }
    const cheat = !cheatsOn(ctx) ? null : {
      busy: !!busy,
      completeStep: (a, n) => saveCheat((m) => cheatCompleteNode(m, a, n)),
      resetStep: (a, n) => saveCheat((m) => cheatResetNode(m, a, n)),
      newQuestions: async (a, n) => { if (await clearStep(modeId, a, n)) ctx.notify?.(t('lg_cheatNewQsDone')); else ctx.warn?.(t('lg_errSave')) },
      completeArea: (a) => saveCheat((m) => cheatCompleteArea(m, a)),
      resetArea: (a) => saveCheat((m) => cheatResetArea(m, a)),
      unlockTo: (a) => saveCheat((m) => cheatUnlockTo(m, a)),
      regenArea: async (a) => {
        if (!(await ctx.confirm(t('lg_cheatRegenConfirm')))) return
        await saveCheat((m) => cheatClearArea(m, a))
        cheat.detailNow(a)
      },
      detailNow: async (a) => {
        const pinned = modeId
        setBusy(t('lg_preparingArea')); setError('')
        try { await detailAreaNow(ctx, pinned, a) } catch (e) { setError(ctxErrorText(ctx, e)) } finally { setBusy('') }
      },
      assets: () => setView('assets'),
      setLevel: async () => {
        const v = await ctx.prompt?.(t('lg_cheatLevelAsk', { max: LEVEL_MAX }))
        const n = Number(String(v ?? '').replace(',', '.'))
        if (v == null || String(v).trim() === '' || !Number.isFinite(n)) return
        const level = Math.max(0, Math.min(LEVEL_MAX, n))
        await updateLearner(ctx, modeId, (m) => (m ? { ...m, level, peak: Math.max(m.peak ?? m.level, level) } : newLearner({ level, source: 'cheat' })), { quiet: true })
      },
      placement: () => { setStartAnswers(null); setView('placement') },
    }
    // A course sitting in a mode it does not fit (a language mode: saved before courses were limited to fitting modes)
    // is never played there: it moves, with its progress, to the mode it belongs to, or waits parked.
    const course = isCareerMap(map) ? careerFor(map.career?.id) : null
    if (course && !careerMatches(course, rawCtx.subject)) {
      const homes = courseModes(course, rawCtx.modes?.list?.())
      const move = async (m) => {
        setBusy(t('lg_moving')); setError('')
        const ok = await moveCourse(modeId, m.id)
        setBusy('')
        if (!ok) { setError(t('lg_errSave')); return }
        if (!(await rawCtx.modes.switchTo(m.id))) setError(t('lg_switchFailed', { mode: m.ankiDeck || m.name }))
      }
      return (
        <div data-misplaced style={{ maxWidth: 600, margin: '30px auto', display: 'grid', gap: 16 }}>
          <EbiSays pose={poseFile('book')}>{t('lg_courseMisplaced', { course: map.career?.title || t(course.titleKey), mode: rawCtx.subject.modeDeck || rawCtx.subject.name })}</EbiSays>
          {error && <div role="alert" style={{ color: C.danger, fontSize: 13 }}>{error}</div>}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <ChunkyButton variant="ghost" color={C.info} disabled={!!busy} onClick={async () => { if (!(await switchMapKind(modeId, 'adventure'))) setError(t('lg_errSave')) }}>🗺️ {t('lg_toAdventure')}</ChunkyButton>
            {homes.map((m) => <ChunkyButton key={m.id} color={C.success} disabled={!!busy} onClick={() => move(m)}>▶ {t('lg_courseMoveTo', { mode: m.ankiDeck || m.name })}</ChunkyButton>)}
          </div>
          {/* No fitting mode yet: make the course's own mode and carry this course (with its progress) there. */}
          {!homes.length && rawCtx.modes?.createForCourse && course && <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <ChunkyButton color={C.success} disabled={!!busy} onClick={async () => {
              setBusy(t('lg_moving')); setError('')
              const from = modeId
              // Made WITHOUT switching, the course moved in, THEN the switch (switched first, the new mode opened on an
              // empty map before the move landed).
              const id = await rawCtx.modes.createForCourse({ name: course.deck, description: t(course.titleKey), deck: course.deck, activate: false, style: course.style })
              const ok = id != null && (await moveCourse(from, id))
              setBusy('')
              if (!ok) { setError(t('lg_errSave')); return }
              if (!(await rawCtx.modes.switchTo(id))) setError(t('lg_switchFailed', { mode: course.deck }))
            }}>▶ {t('lg_courseMakeMode', { mode: course.deck })}</ChunkyButton>
          </div>}
          {!homes.length && !rawCtx.modes?.createForCourse && <div style={{ fontSize: 13, color: C.inkDim }}>{t('lg_courseNoMode', { course: map.career?.title || t(course.titleKey) })}</div>}
        </div>
      )
    }
    const kindSwitch = isCareerMap(map)
      ? { label: `🗺️ ${t('lg_toAdventure')}`, to: 'adventure' }
      : parked.course && careers.some((c) => c.id === parked.course.career?.id && careerMatches(c, subject)) ? { label: `🏝️ ${t('lg_backToCourse')}`, to: 'course' }
      // An adventure in a mode a course fits: the course is one click away (the adventure waits parked, never deleted).
      : careers.some((c) => careerMatches(c, subject)) ? { label: `🏝️ ${t('lg_tryCourse')}`, to: 'course' } : null
    return (
      <MapView ctx={ctx} map={map} learner={learner} busy={busy} error={error} cheat={cheat} onRaid={() => setView('raid')}
        kindSwitch={kindSwitch && { label: kindSwitch.label, run: async () => { if (!(await switchMapKind(modeId, kindSwitch.to))) setError(t('lg_errSave')) } }}
        onRetry={() => { setError(''); updateMap(modeId, (m) => (m ? { ...m, updatedAt: Date.now() } : m)) }}
        onOpen={openStepNow}
        onLegendary={openStepNow}
        course={isCareerMap(map) ? {
          island: islandArea,
          onIsland: (id, how) => goIsland(id, how),
          onContinue: openOnIsland,
          // "Show on Domain N": that island's page at the step; the final raid is on the overview.
          onShow: (step) => { const to = stepIsland(step); if (to) goIsland(to, { mode: 'show', step: step.node.id }); else setFocusReq({ on: 'overview', final: true, smooth: true }) },
          onUpNext: (step) => openStepNow(step.area, step.node),
          onExam: () => setView('exam'),
          focus: focusReq,
          onFocusDone: () => setFocusReq(null),
          scrollMemo: overviewScrollRef,
          regionMemo: (id) => regionMemoRef.current[id] || null,
          onRegionMemo: (id, memo) => { regionMemoRef.current = { ...regionMemoRef.current, [id]: memo } },
        } : null}
        onEdit={() => { setEdit({ text: '', auto: false }); setView('edit') }}
        onRestart={restart} />
    )
  }

  // Switching to a mode whose map is not read yet: keep what was on screen (the SAME elements, so nothing
  // remounts or restarts) instead of flashing "Loading" for the few milliseconds a read takes. A slow read
  // (a shared folder) shows the loading line after HOLD_MS. A failed read is not "loading": it shows its retry.
  if (!loaded && !failed) {
    if (held.current && !slow) return held.current
    return <div style={{ padding: 30, color: C.inkDim, fontWeight: 700 }}>{t('lg_loading')}</div>
  }
  // A new view starts at its top (a step's result opened scrolled down by the quiz before it; the map centers itself).
  const out = <><ScrollTop on={view} skip={view === 'map'} />{screen()}</>
  held.current = out
  return out
}

