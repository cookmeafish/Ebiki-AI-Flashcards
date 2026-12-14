// The map: a vertical scroll of areas (the first at the bottom), each an illustrated banner over a winding
// ladder of round steps climbed bottom to top, the boss on top. Drawn by the app, never by the AI: the banner
// and the boss are the hand-made files in public/assets/legends (./art.jsx). Opens at the top; the Up next card
// leads to the next step.
import { useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { bandFor, bandProgress } from '../kit/learner'
import { ChunkyButton, ProgressBar, depthBorder, shade } from '../ui'
import { AreaArt, BossArt, paletteColors } from './art'
import { mapProgress, nextAdventureStep } from './map'
import { LevelChip } from './LevelChip'
export { LevelChip }
import { CheatButton, CheatRow, useCheatToggle } from './CheatUI'
import { AreaExtras, Journey, PassportModal } from './Extras'
import { CourseOverview, IslandPage, ContinueCard, useNarrow } from './CareerMap'
import { isCareerMap } from './career'
import { ExamEntryCard } from './exam/ExamScreen'

export const KIND_ICON = { learn: '📘', practice: '✏️', scene: '📖', rule: '📐', talk: '💬', adventure: '🧭', checkpoint: '🚩', weak: '🎯', boss: '👑' }
const NODE = { size: 66, boss: 88, swing: 72, gap: 26 }  // px: step button, boss button, sideways swing, vertical gap
const MAX_W = 620

function Stars({ n, size = 14 }) {
  return (
    <span aria-hidden="true" style={{ display: 'inline-flex', gap: 1, fontSize: size, lineHeight: 1 }}>
      {[1, 2, 3].map((i) => <span key={i} style={{ filter: i <= n ? 'none' : 'grayscale(1) opacity(.35)' }}>⭐</span>)}
    </span>
  )
}

// `cheat` (cheat mode): locked steps open too, and a row of ⚡ buttons sits under the label.
function StepButton({ t, area, node, colors, onOpen, index, focusRef, cheat }) {
  const boss = node.kind === 'boss'
  const size = boss ? NODE.boss : NODE.size
  const locked = node.status === 'locked'
  const done = node.status === 'done'
  // The boss shows its picture on the area's light sky (its own colors would vanish on the deep tone).
  const face = locked ? C.surfaceSunken : done ? C.warning : boss ? colors.sky : colors.deep
  const edge = boss && !done ? colors.deep : face
  const x = boss ? 0 : Math.round(Math.sin(index * 0.95) * NODE.swing)
  const label = node.title || t(`lg_kind_${node.kind}`)
  return (
    <div ref={focusRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', alignSelf: 'center', maxWidth: '100%', transform: `translateX(${x}px)`, gap: 4 }}>
      <button type="button" disabled={locked && !cheat} onClick={() => onOpen(node)} className={locked && !cheat ? undefined : 'btn-press'}
        aria-label={`${label}${locked ? ` (${t('lg_locked')})` : done ? ` (${t('lg_done')})` : ''}`}
        style={{
          width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: boss ? 36 : 28,
          background: face, ...depthBorder(locked ? C.border : edge, { width: 3, depth: 6, bottomColor: locked ? C.border : shade(edge, 30) }),
          cursor: locked && !cheat ? 'default' : 'pointer', opacity: locked ? 0.75 : 1,
          boxShadow: !locked && !done ? `0 0 0 6px color-mix(in srgb, ${face} 22%, transparent)` : undefined,
          animation: !locked && !done && !node.optional ? 'lgPulse 1.8s ease-in-out infinite' : undefined,
        }}>
        {boss
          ? <BossArt area={area} size={Math.round(size * 0.8)} locked={locked} />
          : <span style={{ filter: locked ? 'grayscale(1)' : 'none' }}>{locked ? '🔒' : KIND_ICON[node.kind] || '⭐'}</span>}
      </button>
      {done && <Stars n={node.stars} size={boss ? 16 : 13} />}
      {(node.flawless || node.allPower) && (
        <span style={{ display: 'flex', gap: 4, fontSize: 11, fontWeight: 900 }}>
          {node.flawless && <span className="tip" data-tip={t('lg_badgeFlawless')} style={{ color: C.warning }}>✨</span>}
          {node.allPower && <span className="tip" data-tip={t('lg_badgePower')} style={{ color: C.danger }}>💥</span>}
        </span>
      )}
      {node.kind === 'weak' && !locked && (
        // The reward, visible before it is earned: one extra life for this island's boss (once).
        <span className="tip" data-tip={area.bonusLife ? t('lg_weakEarnedTip') : t('lg_weakRewardTip')}
          style={{ fontSize: 12, fontWeight: 900, color: area.bonusLife ? C.success : C.warning, border: `2px solid ${area.bonusLife ? C.success : C.warning}`, borderRadius: RADIUS.pill, padding: '1px 8px', background: C.surface }}>
          💖 +1{area.bonusLife ? ' ✓' : ''}
        </span>
      )}
      <div style={{ fontSize: 12, fontWeight: 800, color: locked ? C.inkFaint : C.ink, maxWidth: 150, textAlign: 'center', lineHeight: 1.25 }}>
        {boss ? (area.bossName || t('lg_boss')) : label}{node.optional ? <span style={{ color: C.inkFaint, fontWeight: 700 }}> · {t('lg_optional')}</span> : null}
      </div>
      {cheat && (
        <CheatRow>
          {!done && <CheatButton tip={t('lg_cheatCompleteStep')} onClick={() => cheat.completeStep(area.id, node.id)}>⚡✓</CheatButton>}
          {(done || node.attempts > 0) && <CheatButton tip={t('lg_cheatResetStep')} onClick={() => cheat.resetStep(area.id, node.id)}>⚡↺</CheatButton>}
          {node.kind !== 'talk' && node.kind !== 'adventure' && <CheatButton tip={t('lg_cheatNewQuestions')} onClick={() => cheat.newQuestions(area.id, node.id)}>⚡🔄</CheatButton>}
        </CheatRow>
      )}
    </div>
  )
}

function AreaSection({ ctx, t, area, index, onOpen, onLegendary, preparing, refFor, stepRef, cheat }) {
  const colors = paletteColors(area.palette)
  const locked = area.status === 'locked'
  const nodes = area.nodes || []
  const done = nodes.filter((n) => !n.optional && n.status === 'done').length
  const total = nodes.filter((n) => !n.optional).length
  const nextStep = nodes.find((n) => !n.optional && n.status === 'open')
  return (
    <section ref={refFor} aria-label={area.title} style={{ display: 'flex', flexDirection: 'column-reverse', gap: 18, padding: '18px 0' }}>
      {/* column-reverse: the banner (first child) sits at the BOTTOM of the area, the boss at the top */}
      <div style={{ position: 'relative' }}>
        <AreaArt area={area} height={132} locked={locked} />
        <div style={{
          position: 'relative', margin: '-34px 16px 0', padding: '10px 14px', borderRadius: RADIUS.lg, background: C.surface,
          ...depthBorder(locked ? C.border : colors.deep, { bottomColor: locked ? C.border : shade(colors.deep) }),
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', color: locked ? C.inkFaint : colors.deep }}>{t('lg_areaN', { n: index + 1 })}</span>
            {area.status === 'done' && <span style={{ fontSize: 11.5, fontWeight: 800, color: C.warning }}>👑 {t('lg_areaDone')}</span>}
            {area.legendary && <span style={{ fontSize: 11.5, fontWeight: 800, color: C.purple }}>🏅 {t('lg_legendaryDone')}</span>}
            {locked && <span style={{ fontSize: 11.5, fontWeight: 800, color: C.inkFaint }}>🔒 {t('lg_locked')}</span>}
            {!locked && total > 0 && <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 800, color: C.inkDim }}>{t('lg_stepsDone', { i: done, n: total })}</span>}
          </div>
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 20, color: locked ? C.inkDim : C.ink, lineHeight: 1.2 }}>{area.title}</div>
          {area.theme && !locked && <div style={{ fontSize: 13, color: C.inkDim, lineHeight: 1.4 }}>{area.theme}</div>}
          {area.nemesis?.itemIds?.length > 0 && area.status !== 'done' && <div style={{ fontSize: 12.5, fontWeight: 800, color: C.danger, marginTop: 4 }}>👿 {t('lg_nemesisWaiting', { boss: area.bossName || t('lg_boss') })}</div>}
          <AreaExtras ctx={ctx} modeId={ctx.subject.modeId} area={area} />
          {area.status === 'done' && area.detailed && (
            // No key: disabled with the reason in its tip (it was active and said "needs a key" only after the click).
            <button type="button" onClick={() => onLegendary(area)} disabled={!ctx.ai.hasKey} className="tip" data-tip={ctx.ai.hasKey ? t('lg_legendaryTip') : t('lg_needKey')}
              style={{ marginTop: 8, fontFamily: FONT.body, fontWeight: 900, fontSize: 13, color: C.purple, background: 'transparent', border: `2px solid color-mix(in srgb, ${C.purple} 45%, transparent)`, borderRadius: RADIUS.pill, padding: '4px 12px', cursor: ctx.ai.hasKey ? 'pointer' : 'default', opacity: ctx.ai.hasKey ? 1 : 0.5 }}>
              🏅 {area.legendary ? t('lg_legendaryAgain') : t('lg_legendaryStart')}
            </button>
          )}
          {cheat && (
            <CheatRow style={{ justifyContent: 'flex-start', marginTop: 8 }}>
              {locked && <CheatButton onClick={() => cheat.unlockTo(area.id)}>⚡ {t('lg_cheatUnlock')}</CheatButton>}
              {area.status !== 'done' && <CheatButton onClick={() => cheat.completeArea(area.id)}>⚡ {t('lg_cheatCompleteArea')}</CheatButton>}
              {(area.frozen || area.status === 'done') && <CheatButton onClick={() => cheat.resetArea(area.id)}>⚡ {t('lg_cheatResetArea')}</CheatButton>}
              {area.detailed && <CheatButton onClick={() => cheat.regenArea(area.id)}>⚡ {t('lg_cheatRegenArea')}</CheatButton>}
              {!area.detailed && <CheatButton disabled={cheat.busy} onClick={() => cheat.detailNow(area.id)}>⚡ {t('lg_cheatDetailNow')}</CheatButton>}
            </CheatRow>
          )}
        </div>
      </div>
      {(!locked || cheat) && !area.detailed && (
        <div style={{ textAlign: 'center', color: C.inkDim, fontWeight: 700, fontSize: 14 }}>{preparing ? `⏳ ${t('lg_areaPreparing')}` : t('lg_areaWaiting')}</div>
      )}
      {(!locked || cheat) && area.detailed && nodes.map((n, i) => <StepButton key={n.id} cheat={cheat} t={t} area={area} node={n} index={i} colors={colors} onOpen={(node) => onOpen(area, node)} focusRef={stepRef && n === nextStep ? stepRef : undefined} />)}
    </section>
  )
}

// THE NEXT STEP, first thing on the adventure map (a returning learner could not tell which circle was next, and the
// map opened mid-path with its title off screen): one card, one Continue button, and a link that shows the step on the
// path. Same look as the course map's card.
// The name of an adventure's next step (nextAdventureStep's node), shared by the Up next card and the result's Next.
export const adventureStepLabel = (t, area, node, { icon = true } = {}) => {
  const text = node.kind === 'boss' ? (area.bossName || t('lg_boss')) : (node.title || t(`lg_kind_${node.kind}`))
  return icon ? `${KIND_ICON[node.kind] || '⭐'} ${text}` : text
}

function UpNextCard({ t, map, onOpen, onShow, preparing }) {
  const next = nextAdventureStep(map)
  if (!next) return null
  const { area, index, node } = next
  const colors = paletteColors(area.palette)
  const label = node ? adventureStepLabel(t, area, node) : (preparing ? `⏳ ${t('lg_areaPreparing')}` : t('lg_areaWaiting'))
  return (
    <div data-up-next="" role="region" aria-label={t('lg_continueNext')} style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', marginTop: 12, padding: '12px 14px', borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(C.success, { bottomColor: shade(C.success, 30) }) }}>
      <div style={{ flex: '1 1 200px', minWidth: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.06em', textTransform: 'uppercase', color: C.success }}>{t('lg_continueNext')}</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.ink, lineHeight: 1.25, overflowWrap: 'break-word' }}>{label}</div>
        <div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 700 }}>
          <span style={{ color: colors.deep }}>{t('lg_areaN', { n: index + 1 })}</span> · {area.title}
          {/* A real tap target (24 px tall at least): as bare text it was a thin word on a phone. */}
          {node && <> · <button type="button" onClick={onShow} style={{ display: 'inline-block', minHeight: 28, lineHeight: '28px', padding: '0 6px', margin: '0 -6px', fontFamily: FONT.body, fontSize: 12.5, fontWeight: 800, color: C.brandText, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>{t('lg_showOnMap')}</button></>}
        </div>
      </div>
      {node && <ChunkyButton color={C.success} aria-label={`${t('lg_continue')}: ${adventureStepLabel(t, area, node, { icon: false })}`} onClick={() => onOpen(area, node)}>▶ {t('lg_continue')}</ChunkyButton>}
    </div>
  )
}

// `cheat`: cheat mode's actions (LegendsScreen), or null when it is off.
// `course` (a course map only, from LegendsScreen; docs/plans/2026-11-24-course-island-page.md): { island (the island
// whose page is shown, or null for the overview), onIsland(id|null), onContinue(next), onShow(next), onUpNext(next),
// focus, onFocusDone, scrollMemo, regionMemo(id), onRegionMemo(id, memo) }. An island page draws no header.
export default function MapView({ ctx, map, learner, busy, error, onRetry, onOpen, onLegendary, onEdit, onRestart, onRaid, kindSwitch = null, cheat = null, course = null }) {
  const { t, subject } = ctx
  const career = isCareerMap(map) // a course (./career.js): an overview of islands, each with its own page; never re-planned
  const islandPage = career && course?.island ? course.island : null
  const [passport, setPassport] = useState(false)
  const [more, setMore] = useState(false) // the "More" row (Change my map, Start over)
  const titleClick = useCheatToggle(ctx)
  // A course on a phone keeps the switch and More on one row (Passport moves into More): three buttons took two rows
  // and pushed the islands down.
  const outerRef = useRef(null)
  const narrow = useNarrow(outerRef, undefined, !!islandPage)
  const passportInMore = career && narrow
  const currentRef = useRef(null)
  const stepRef = useRef(null)
  // The header starts at the very top of the screen's scroll box: it is pulled up by that box's padding.
  const headRef = useRef(null)
  const [headTop, setHeadTop] = useState(0)
  // The header scrolls away with the page (pinned, it covered about a third of a desktop screen and the steps slid
  // under it); the Up next card in it is the way back to the path.
  // The map always opens at its top: coming back from a long result screen kept that screen's scroll and landed
  // mid-path.
  // A course places itself (CareerMap.jsx: the overview at its top or its old place, an island page at a step): child
  // layout effects run first, and a reset here undid that.
  useLayoutEffect(() => {
    let p = headRef.current?.parentElement
    while (p && !/(auto|scroll)/.test(getComputedStyle(p).overflowY)) p = p.parentElement
    if (!p) return
    setHeadTop(-(parseFloat(getComputedStyle(p).paddingTop) || 0))
    if (!career) p.scrollTop = 0
  }, [!!islandPage]) // eslint-disable-line react-hooks/exhaustive-deps
  const current = map.areas.findIndex((a) => a.status === 'open')
  // The map opens at its top (title + Up next). "Show on map" centers the next step inside the SCREEN's own scroll
  // box (scrollIntoView also scrolled the page root). The old automatic scroll on open landed a phone mid-path with
  // the title and the next step's name off screen.
  const showStep = () => {
    const el = stepRef.current || currentRef.current
    if (!el) return
    let box = el.parentElement
    while (box && !(/(auto|scroll)/.test(getComputedStyle(box).overflowY) && box.scrollHeight > box.clientHeight)) box = box.parentElement
    if (!box) return
    const z = (typeof ctx.getZoom === 'function' && ctx.getZoom()) || 1
    const r = el.getBoundingClientRect(); const b = box.getBoundingClientRect()
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    box.scrollTo({ top: box.scrollTop + (r.top - b.top - (b.height - Math.min(r.height, b.height)) / 2) / z, behavior: calm ? 'auto' : 'smooth' })
    // Focus the step itself (never another button of the area, such as Legendary or a cheat button).
    if (stepRef.current) stepRef.current.querySelector('button')?.focus({ preventScroll: true })
  }
  const p = mapProgress(map)
  const helpers = (map.helpers?.scroll > 0 || map.helpers?.shield > 0) ? (
    <span className="tip" data-tip={t('lg_helpersTip')} style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>
      {career ? `${t('lg_helpers')}: ` : ''}{map.helpers.scroll > 0 ? `📜 ${map.helpers.scroll} ` : ''}{map.helpers.shield > 0 ? `🛡 ${map.helpers.shield}` : ''}
    </span>
  ) : null
  const reversed = map.areas.map((a, i) => ({ a, i })).reverse()
  if (islandPage) {
    return (
      <div ref={outerRef} style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <IslandPage key={`${map.modeId}:${islandPage.id}`} ctx={ctx} map={map} area={islandPage} cheat={cheat} error={error} busy={busy}
          onOpen={onOpen} onLegendary={onLegendary} onUpNext={course.onUpNext} onBack={() => course.onIsland(null)}
          regionMemo={course.regionMemo?.(islandPage.id) || null} onRegionMemo={course.onRegionMemo} focus={course.focus} onFocusDone={course.onFocusDone} />
      </div>
    )
  }
  return (
    <div ref={outerRef} style={{ maxWidth: MAX_W, margin: '0 auto' }}>
      <style>{'@keyframes lgPulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.06) } } @media (prefers-reduced-motion: reduce) { [style*="lgPulse"] { animation: none !important } }'}</style>
      <div ref={headRef} style={{ padding: `${8 - headTop}px 12px 10px`, margin: `${headTop}px -12px 0` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 200px', minWidth: 0 }}>
            {career ? (<>
              <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.07em', textTransform: 'uppercase', color: C.success }}>🏝️ {t('lg_pickCareer')}</div>
              <h1 onClick={titleClick} style={{ margin: 0, fontFamily: FONT.display, fontWeight: 900, fontSize: 24, color: C.ink, lineHeight: 1.15, userSelect: 'none' }}>{map.career?.title || t('lg_title')}{cheat ? ' ⚡' : ''}</h1>
              <div style={{ fontSize: 13, color: C.inkDim, fontWeight: 700 }}>{t('lg_careerIslandsDone', { a: map.areas.filter((x) => !x.final && x.status === 'done').length, n: map.areas.filter((x) => !x.final).length })}</div>
            </>) : (<>
              <div onClick={titleClick} style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 26, color: C.ink, lineHeight: 1.1, userSelect: 'none' }}>🗺️ {t('lg_title')}{cheat ? ' ⚡' : ''}</div>
              <div style={{ fontSize: 13, color: C.inkDim, fontWeight: 700 }}>{subject.label || subject.name} · {t('lg_progress', { a: p.areasDone, n: p.areasTotal })} · ⭐ {p.stars}</div>
            </>)}
          </div>
          {!career && <div style={{ flex: '0 1 220px' }}><LevelChip t={t} learner={learner} isLanguage={subject.isLanguage} /></div>}
        </div>
        {!career && <UpNextCard t={t} map={map} onOpen={onOpen} onShow={showStep} preparing={!!busy} />}
        {/* A course's Up next sits here too, before the buttons: the first Tab stop, and on the first phone screen. */}
        {career && course && <ContinueCard t={t} map={map} onContinue={course.onContinue} onShow={course.onShow} />}
        {career && course?.onExam && <ExamEntryCard t={t} onOpen={course.onExam} />}
        {!career && (
          <div style={{ display: 'flex', gap: 12, marginTop: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <Journey t={t} days={map.days} />
            {helpers}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {kindSwitch && <ChunkyButton variant="ghost" color={C.info} data-kind-switch onClick={kindSwitch.run} style={{ fontSize: 12, padding: '7px 12px' }}>{kindSwitch.label}</ChunkyButton>}
          {!passportInMore && <ChunkyButton variant="ghost" color={C.success} onClick={() => setPassport(true)} style={{ fontSize: 12, padding: '7px 12px' }}>🛂 {t('lg_passport')}</ChunkyButton>}
          {onRaid && !career && <ChunkyButton variant="ghost" color={C.warning} onClick={onRaid} style={{ fontSize: 12, padding: '7px 12px' }}>⚔️ {t('lg_raid')}</ChunkyButton>}
          {/* Rare or risky actions behind "More" (Start over sat one tap from Continue in the same size and red). */}
          {/* A course on a phone: "⋯" alone (named "More"), so it fits on the switch's row. */}
          <ChunkyButton variant="ghost" color={C.inkDim} data-map-more="" aria-expanded={more} aria-label={passportInMore ? t('lg_more') : undefined} onClick={() => setMore((v) => !v)} style={{ fontSize: 12, padding: passportInMore ? '7px 14px' : '7px 12px', minWidth: 44 }}><span aria-hidden="true">⋯</span>{passportInMore ? '' : ` ${t('lg_more')}`}</ChunkyButton>
          {/* A course: its helpers in this row, labelled (alone on a line of their own, "📜 1" said nothing). */}
          {career && helpers}
        </div>
        {more && (
          <div data-map-more-menu="" style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
            {!career && <ChunkyButton variant="ghost" color={C.purple} onClick={onEdit} disabled={!ctx.ai.hasKey} style={{ fontSize: 12, padding: '7px 12px' }}>✏️ {t('lg_changeMap')}</ChunkyButton>}
            {passportInMore && <ChunkyButton variant="ghost" color={C.success} onClick={() => setPassport(true)} style={{ fontSize: 12, padding: '7px 12px' }}>🛂 {t('lg_passport')}</ChunkyButton>}
            <ChunkyButton variant="ghost" color={C.danger} onClick={onRestart} style={{ fontSize: 12, padding: '7px 12px' }}>↺ {t('lg_restart')}</ChunkyButton>
          </div>
        )}
        {cheat && (
          <CheatRow style={{ justifyContent: 'flex-start', marginTop: 8 }}>
            <CheatButton onClick={cheat.setLevel}>⚡ {t('lg_cheatLevel')}</CheatButton>
            <CheatButton disabled={!ctx.ai.hasKey} onClick={cheat.placement}>⚡ {t('lg_cheatPlacement')}</CheatButton>
            <CheatButton onClick={cheat.assets}>⚡ {t('lg_cheatAssets')}</CheatButton>
          </CheatRow>
        )}
        {busy && <div style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: C.info }}>⏳ {busy}</div>}
        {error && (
          <div style={{ marginTop: 8, fontSize: 13, color: C.danger, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {/* A text error offers Retry; an element brings its own action (the no-key note's "Add an AI key"). */}
            {error}{typeof error === 'string' && <button onClick={onRetry} style={{ fontFamily: FONT.body, border: `1px solid ${C.danger}`, background: 'transparent', color: C.danger, borderRadius: RADIUS.sm, padding: '3px 10px', fontWeight: 800, cursor: 'pointer' }}>{t('lg_retry')}</button>}
          </div>
        )}
      </div>
      {p.finished && (
        <div style={{ textAlign: 'center', padding: 16, fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.warning }}>🏆 {t('lg_mapFinished')}</div>
      )}
      {career && course && <CourseOverview key={`${map.modeId}:${map.career.id}`} ctx={ctx} map={map} cheat={cheat} onOpen={onOpen}
        onIsland={course.onIsland} focus={course.focus} onFocusDone={course.onFocusDone} scrollMemo={course.scrollMemo} />}
      {!career && reversed.map(({ a, i }) => (
        <AreaSection key={a.id} ctx={ctx} cheat={cheat} t={t} area={a} index={i} onOpen={onOpen} onLegendary={(area) => onLegendary?.(area, { id: `${area.id}-legendary`, kind: 'legendary', title: '', itemIds: (area.items || []).map((x) => x.id) })} preparing={!!busy}
          refFor={i === current ? currentRef : undefined} stepRef={i === current ? stepRef : undefined} />
      ))}
      <div style={{ height: NODE.gap }} />
      {passport && <PassportModal ctx={ctx} map={map} onClose={() => setPassport(false)} />}
    </div>
  )
}
