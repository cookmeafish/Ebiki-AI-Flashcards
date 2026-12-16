// THE COURSE HOME (docs/plans/2026-12-16-legends-redesign.md, Task 2; the approved mockup legui/mock/home.html): the
// course title with Exam ready, the hero (what comes next, its cards, the island's topics), "Your journey" (a route and
// one tile per island plus the Final exam), "More for this course". No boss ART here (the owner, 2026-12-16): a boss is
// named as text. Every number comes from ./careerProgress.js (pure, tested); the words are display only (Island, Part,
// Lesson, Guardian, Island boss, Final exam) over the saved map.
import { useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS, SHADOW } from '../../config/tokens'
import { ProgressBar } from '../ui'
import { Icon } from './icons'
import { CheatButton, useCheatToggle, useTestTools, TestToolsPill } from './CheatUI'
import { PassportModal } from './Extras'
import { careerFor, careerTopicArt, isFinalArea, nextCareerStep, CAREER, CAREER_FINAL_ART, CAREER_FINAL_LOCKED_ART } from './career'
import { regionBossName, scrollBoxOf, centerIn } from './CareerMap'
import { lastExamResult } from './exam/ExamScreen'
import { islandProgress, examReady, courseHero, finalFacts, journeyLineKey, islandAccent, acronymFacts, courseCards, islandNumber, courseNotice, noticeSeenPatch } from './careerProgress'
import { nodeLessonName, cardTitle } from './lessonRead'
import { featureCfg } from '../registry'
import { LEGENDS_ID } from './store'

const PHONE_BELOW = 600 // layout px of the home's width: below it, island rows instead of tiles, a stacked hero
const HERO_SPLIT = 820  // below it the hero's two columns stack
const accentOf = (name) => C[name] || C.teal
const tint = (color, pct, base = C.surface) => `color-mix(in srgb, ${color} ${pct}%, ${base})`
const track = { background: `color-mix(in srgb, ${C.ink} 12%, transparent)`, boxShadow: 'none' }
const Bar = ({ value, max, color, label, height = 10 }) => <ProgressBar value={value} max={max} color={color} height={height} label={label} style={track} />
const eyebrow = { fontSize: 12, fontWeight: 800, color: C.inkFaint }
const h2Style = { margin: 0, fontFamily: FONT.display, fontWeight: 800, fontSize: 21, color: C.ink, lineHeight: 1.15 }
const card = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, boxShadow: SHADOW.card }
// THE TOPIC PICTURES (mockup legui/mock/home.html .pic): each file is a 2:1 scene drawn with preserveAspectRatio
// "slice". Desktop: the band IS the art's 2:1 shape and the picture fills it; the hero's wider band (5:2) shows a topic
// cropped but the final vault WHOLE (contain: its crystal and flames sit at the top edge of the scene). Phone: an 80x60 tile zoomed about 1.4x
// onto the main object (a few scenes need their own crop). Locked: greyed with the same filter everywhere.
const LOCKED_ART = 'grayscale(1) brightness(.85) contrast(.9)'
const PHONE_CROP = {
  concepts: { objectPosition: '62% 50%', transform: 'scale(1.55)', transformOrigin: '50% 22%' },
  threats: { objectPosition: '70% 50%', transformOrigin: '50% 25%' },
  // The vault's crystal and candle flames reach the top of its 2:1 scene: no zoom, or they are cut.
  final: { transform: 'none' },
  'final-locked': { transform: 'none' },
}
const topicOf = (src) => (/([\w-]+)\.svg$/.exec(src || '') || [])[1] || ''
const bandArt = (locked) => ({ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...(locked ? { filter: LOCKED_ART } : {}) })
const phoneArt = (src, locked) => ({ width: 80, height: 60, objectFit: 'cover', transform: 'scale(1.4)', transformOrigin: '50% 45%', ...PHONE_CROP[topicOf(src)], ...(locked ? { filter: LOCKED_ART } : {}) })

// A guardian's display name: a region boss's own name, or (layout 1) the checkpoint of its objective.
export const guardianName = (t, area, node) => (node?.kind === 'checkpoint'
  ? `${t('lg_careerCheckpoint')}: ${(area.sections || []).find((s) => s.id === node.section)?.short || ''}`
  : regionBossName(t, area, node))
const bossName = (t, area) => area?.bossName || t('lg_boss')

function TopicChip({ text, done, accent, small }) {
  return (
    // A long topic wraps inside its chip (cut with "..." it looked broken), never past the tile.
    <span style={{ fontSize: small ? 11 : 12, fontWeight: 800, lineHeight: 1.3, padding: small ? '2px 8px' : '3px 10px', borderRadius: small ? 10 : 12, maxWidth: '100%', overflowWrap: 'anywhere',
      color: done ? C.success : C.inkDim, background: tint(accent, 10), border: `1px solid color-mix(in srgb, ${done ? C.success : accent} ${done ? 45 : 30}%, transparent)`, display: 'inline-block', boxSizing: 'border-box' }}>
      {done && <Icon name="check" size={12} stroke={3} style={{ marginRight: 3, verticalAlign: '-2px' }} />}{text}
    </span>
  )
}
function Chips({ topics, accent, max = 5, small = false }) {
  const shown = topics.slice(0, max)
  const more = topics.length - shown.length
  const gap = small ? 4 : 6
  const chip = (x) => <TopicChip key={x.id} text={x.short} done={x.done} accent={accent} small={small} />
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap, alignItems: 'center', minWidth: 0 }}>
      {(more > 0 ? shown.slice(0, -1) : shown).map(chip)}
      {/* The "+N" count rides with the last chip (alone it wrapped onto a line of its own); that chip shortens instead. */}
      {more > 0 && shown.length > 0 && (
        <span style={{ display: 'inline-flex', gap, alignItems: 'center', minWidth: 0, maxWidth: '100%' }}>
          <span style={{ minWidth: 0, display: 'inline-flex' }}>{chip(shown[shown.length - 1])}</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: C.inkFaint, flex: 'none' }}>+{more}</span>
        </span>
      )}
    </div>
  )
}

// The one solid call to action of the screen (green, the app's .duo-cta look).
function Cta({ children, onClick, label }) {
  return <button type="button" className="duo-cta green btn-press" aria-label={label} onClick={onClick} style={{ padding: '13px 26px', fontSize: 15, borderRadius: 14 }}>{children}</button>
}

// THE ISLAND PREVIEW in the hero (the owner, 2026-12-16: "put a preview of the island where it says start here"): the
// island the next step is on, the same picture as its journey tile; the final exam shows its own. Wide: it fills what
// the text leaves of the left column; a phone: a small tile beside the place line.
const heroArt = (map, area) => (!area ? '' : isFinalArea(area) ? `/assets/legends/career/${CAREER_FINAL_ART}.svg` : careerTopicArt(map, area))

function Hero({ ctx, map, hero, narrow, split, onContinue }) {
  const { t } = ctx
  const area = hero?.area
  const acc = area ? accentOf(islandAccent(map, area)) : C.success
  const p = area && !isFinalArea(area) ? islandProgress(area, map) : null
  const islandNo = islandNumber(map, area)
  const next = nextCareerStep(map.areas)
  const fin = finalFacts(map)
  const src = heroArt(map, area)
  let title; let line; let cta; let tag = ''; let place = area ? `${t('lgc_island', { n: islandNo })} · ${area.title}` : ''; let minutes = null
  if (!hero) {
    title = !fin || fin.done ? t('lgc_courseDone') : t('lgc_finalOpens', { i: fin.beaten, n: fin.of }); line = ''
  }
  else if (hero.kind === 'lesson') {
    // The lesson by its cards ("Topic: a, b, c"), never "Topic (3/4)"; "Start here" / "Up next" is the tag above it.
    title = nodeLessonName(area, hero.node).name; tag = t(hero.fresh ? 'lgc_startHere' : 'lgc_upNextTag')
    line = `${t('lgc_lessonOnIsland', { i: hero.lessonNo, n: hero.lessonsTotal })} ${hero.cards.length === 1 ? t('lgc_newCardsOne', { n: 1, q: hero.quiz }) : t('lgc_newCards', { n: hero.cards.length, q: hero.quiz })}`
    cta = hero.fresh ? t('lgc_start') : t('lgc_continue'); minutes = hero.minutes
  } else if (hero.kind === 'guardian') {
    const part = (area.regions || []).find((r) => r.id === hero.node.region)?.n || 1
    title = t('lgc_guardianReady', { n: part, name: guardianName(t, area, hero.node) })
    line = t('lgc_guardianReadyLine', { q: hero.node.count || CAREER.regionQuestions }); cta = t('lgc_fight'); minutes = hero.minutes
  } else if (hero.kind === 'mid') {
    // A mini guardian halfway through a long Part: a short check on the lessons just done before the rest opens.
    const part = (area.regions || []).find((r) => r.id === hero.node.region)?.n || 1
    title = hero.node.bossName ? t('lgc_midReady', { n: part, name: hero.node.bossName }) : t('lgc_midReadyPlain', { n: part })
    line = t('lgc_midReadyLine', { q: hero.node.count || CAREER.midMin, l: hero.midLessons || 0 }); cta = t('lgc_fight'); minutes = hero.minutes
  } else if (hero.kind === 'islandBoss') {
    title = t('lgc_islandBossReady', { name: bossName(t, area) }); line = t('lgc_islandBossReadyLine', { q: hero.node.count || CAREER.raidQuestions }); cta = t('lgc_fight'); minutes = hero.minutes
  } else {
    // The final: its size and lives come from the course data (careerProgress finalFacts), never invented.
    place = t('lgc_allCleared', { n: fin?.of || 0 }); title = t('lgc_finalOpenTitle')
    line = `${t('lgc_finalOpenLine')} ${t('lgc_finalFacts', { q: fin?.questions || 0, p: fin?.pass || 0, l: fin?.lives || 0 })}.`; cta = t('lgc_fight'); minutes = hero.minutes
  }
  const guardianLine = hero?.guardian && (
    <div data-hero-guardian="" style={{ display: 'flex', gap: narrow ? 10 : 12, alignItems: 'center', background: C.surfaceSunken, borderRadius: narrow ? 12 : 14, padding: narrow ? '8px 10px' : '12px 14px' }}>
      <span style={{ width: narrow ? 30 : 40, height: narrow ? 30 : 40, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', color: acc, background: tint(acc, 18), border: `2px solid ${acc}` }}><Icon name="crown" size={narrow ? 14 : 18} /></span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 800, color: C.ink, fontSize: narrow ? 12.5 : 14, overflowWrap: 'anywhere' }}>{hero.guardian.mid && !hero.guardian.node.bossName ? t('lgc_midNextPlain') : t(hero.guardian.mid ? 'lgc_midNext' : 'lgc_nextGuardian', { name: guardianName(t, area, hero.guardian.node) })}</div>
        <div style={{ fontSize: narrow ? 11.5 : 12.5, color: C.inkDim, overflowWrap: 'anywhere' }}>{hero.guardian.lessonsAway === 1 ? t('lgc_lessonsAwayOne', { n: 1, boss: bossName(t, area) }) : t('lgc_lessonsAway', { n: hero.guardian.lessonsAway, boss: bossName(t, area) })}</div>
      </div>
    </div>
  )
  const placeLine = area && (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', minWidth: 0 }}>
      {tag && <span style={{ ...herePill, background: C.successFill }}>{tag}</span>}
      <span style={{ ...eyebrow, color: acc, minWidth: 0 }}>{place}</span>
    </div>
  )
  const body = (
    // Top-aligned: the cards column may set the hero's height; the island picture fills what is left below the text.
    <div style={{ padding: narrow ? '16px 16px 14px' : '30px 34px 28px', display: 'flex', flexDirection: 'column', gap: narrow ? 10 : 14, minWidth: 0 }}>
      {narrow && src ? (
        <div style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1fr)', gap: 12, alignItems: 'center' }}>
          <span aria-hidden="true" data-hero-art="" style={{ width: 64, height: 48, borderRadius: 12, overflow: 'hidden', background: tint(acc, 22, C.surfaceSunken), display: 'block' }}>
            <img src={src} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </span>
          {placeLine}
        </div>
      ) : placeLine}
      <h2 style={{ ...h2Style, fontSize: narrow ? 21 : 26, overflowWrap: 'break-word' }}>{title}</h2>
      {line && <div style={{ color: C.inkDim, fontWeight: 600, fontSize: 14 }}>{line}</div>}
      {p && <Bar value={p.lessonsDone} max={p.lessons} color={acc} label={t('lgc_tileLessons', { i: p.lessonsDone, n: p.lessons })} />}
      {cta && next && (
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <Cta label={`${cta}: ${title}`} onClick={() => onContinue(next)}>{cta}</Cta>
          {minutes && <span style={{ fontSize: 12.5, fontWeight: 700, color: C.inkDim }}>{t('lgc_aboutMinutes', { n: minutes })}</span>}
        </div>
      )}
      {!ctx.ai?.hasKey && hero && <div style={{ fontSize: 12.5, fontWeight: 700, color: C.warning }}>{t('lgc_noKey')}</div>}
      {guardianLine}
      {!narrow && src && (
        <div aria-hidden="true" data-hero-art="" style={{ position: 'relative', flex: '1 1 auto', minHeight: split ? 150 : 0, aspectRatio: split ? undefined : '5 / 2', borderRadius: 18, overflow: 'hidden', background: tint(acc, 22, C.surfaceSunken), marginTop: 2 }}>
          <img src={src} alt="" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: isFinalArea(area) ? 'contain' : 'cover' }} />
        </div>
      )}
    </div>
  )
  const learn = p && (
    <div style={{ background: C.surfaceSunken, ...(split ? { borderLeft: `1px solid ${C.border}`, padding: '26px 28px' } : { borderTop: `1px solid ${C.border}`, padding: narrow ? '12px 16px 14px' : '18px 22px' }), display: 'grid', gap: narrow ? 8 : 10, alignContent: 'start', minWidth: 0 }}>
      {hero.kind === 'lesson' && hero.cards.length > 0 && (<>
        <div style={eyebrow}>{t('lgc_inThisLesson')}</div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: narrow ? 6 : 8 }}>
          {hero.cards.map((c, i) => (
            <li key={c.id} style={{ display: 'flex', gap: 10, alignItems: narrow ? 'center' : 'flex-start', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: narrow ? '7px 10px' : '9px 12px' }}>
              <span aria-hidden="true" style={{ width: 24, height: 24, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 12, color: acc, border: `2px solid ${acc}`, marginTop: narrow ? 0 : 1 }}>{i + 1}</span>
              <div style={{ minWidth: 0 }}>
                <b style={{ display: 'block', fontSize: 14, color: C.ink, overflowWrap: 'anywhere' }}>{cardTitle(c.front, hero.cards.map((x) => x.front), nodeLessonName(area, hero.node).topic)}</b>
                {!narrow && c.meaning && <span style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{c.meaning}</span>}
              </div>
            </li>
          ))}
        </ol>
      </>)}
      {!narrow && (<>
        <div style={{ ...eyebrow, marginTop: 4 }}>{t('lgc_islandTopics', { n: islandNo })}</div>
        <Chips topics={p.topics} accent={acc} max={9} />
        <div style={{ display: 'grid', gap: 6, marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontWeight: 800, fontSize: 13, color: C.ink }}><span>{t('lgc_cardsLearnedHere')}</span><span>{t('lgc_nOfM', { i: p.cardsLearned, n: p.cards })}</span></div>
          <Bar value={p.cardsLearned} max={p.cards} color={C.success} label={t('lgc_cardsLearnedHere')} />
        </div>
      </>)}
    </div>
  )
  return (
    <section data-course-hero="" aria-label={title} style={{ ...card, borderRadius: narrow ? 22 : 28, boxShadow: SHADOW.lg || SHADOW.card, overflow: 'hidden', display: 'grid', gridTemplateColumns: split && learn ? 'minmax(0,1.15fr) minmax(0,1fr)' : 'minmax(0,1fr)' }}>
      {body}{learn}
    </section>
  )
}

function Route({ t, map, islands }) {
  const fin = finalFacts(map)
  return (
    <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', padding: '4px 6px 0' }}>
      {islands.map((a, i) => {
        const p = islandProgress(a, map)
        const acc = accentOf(islandAccent(map, a))
        const solid = p.state === 'cleared' || p.state === 'here'
        return [
          <div key={a.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 'none', width: 64, fontSize: 12, fontWeight: 800, color: C.inkDim }}>
            <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 13, boxSizing: 'border-box', ...(solid ? { background: acc, color: C.surface } : { background: C.surface, color: acc, border: `2.5px solid ${acc}` }) }}>{p.state === 'cleared' ? <Icon name="check" size={15} stroke={3} /> : i + 1}</span>
            {t('lgc_island', { n: i + 1 })}
          </div>,
          <div key={`${a.id}-ln`} style={{ flex: 1, height: 4, borderRadius: 4, marginBottom: 18, background: p.state === 'cleared' || (p.state === 'here' && p.lessonsDone > 0) ? acc : `repeating-linear-gradient(90deg, ${C.borderStrong} 0 8px, transparent 8px 14px)` }} />,
        ]
      })}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 'none', width: 64, fontSize: 12, fontWeight: 800, color: C.inkDim }}>
        <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', ...(fin?.locked ? { background: C.surfaceAlt, color: C.inkFaint } : { background: C.brandFill, color: C.white }) }}><Icon name={fin?.locked ? 'lock' : 'crown'} size={14} stroke={2.6} /></span>
        {t('lgc_final')}
      </div>
    </div>
  )
}

const STATE_KEY = { here: 'lgc_stateHere', started: 'lgc_stateStarted', new: 'lgc_stateNew', cleared: 'lgc_cleared' }
const islandPill = (text, acc) => ({ fontWeight: 900, fontSize: 12, color: acc, background: C.surface, border: `1px solid color-mix(in srgb, ${acc} 45%, transparent)`, padding: '2px 10px', borderRadius: RADIUS.pill, whiteSpace: 'nowrap' })
const herePill = { fontSize: 12, fontWeight: 900, color: C.white, background: C.brandFill, padding: '3px 10px', borderRadius: RADIUS.pill, whiteSpace: 'nowrap' }

// One island: a tile (desktop) or a row (phone). The whole thing opens the island page.
function IslandTile({ t, map, area, phone, onOpen }) {
  const p = islandProgress(area, map)
  const no = islandNumber(map, area)
  const acc = accentOf(islandAccent(map, area))
  const here = p.state === 'here'
  const src = careerTopicArt(map, area)
  const label = t('lgc_tileAria', { n: no, title: area.title, l: p.lessonsDone, m: p.lessons, g: p.guardiansBeaten, gm: p.guardians, p: p.weight, boss: bossName(t, area), state: t(STATE_KEY[p.state]) })
  const shell = { position: 'relative', width: '100%', textAlign: 'left', font: 'inherit', color: C.ink, cursor: 'pointer', background: C.surface, boxShadow: here ? (SHADOW.lg || SHADOW.card) : SHADOW.card, border: here ? `2px solid ${C.brand}` : `1px solid ${C.border}`, overflow: 'hidden', padding: 0 }
  const bossLine = (
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start', fontSize: phone ? 12 : 12.5, fontWeight: 800, color: C.ink, minWidth: 0, lineHeight: 1.35 }}>
      <span style={{ color: acc, display: 'inline-flex', marginTop: 1 }}><Icon name="crown" size={phone ? 14 : 16} /></span><span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{t('lgc_boss', { name: bossName(t, area) })}</span>
    </div>
  )
  if (phone) {
    return (
      // A phone row: the picture beside the island's head (pill, share, title), everything else across the full width
      // (beside the picture, a 390 px phone at the app zoom left the chips and the boss line about 150 px).
      <button type="button" className="ui-lift" data-island-row={area.id} aria-label={label} aria-current={here ? 'step' : undefined} onClick={onOpen} style={{ ...shell, display: 'grid', gridTemplateColumns: '80px minmax(0,1fr)', columnGap: 12, rowGap: 6, padding: '10px 12px 12px 10px', borderRadius: 18 }}>
        <span aria-hidden="true" style={{ width: 80, height: 60, borderRadius: 14, overflow: 'hidden', display: 'grid', placeItems: 'center', background: tint(acc, 22, C.surfaceSunken) }}>
          {src && <img src={src} alt="" draggable={false} style={phoneArt(src)} />}
        </span>
        <span style={{ display: 'grid', gap: 3, alignContent: 'center', minWidth: 0 }}>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8, rowGap: 2, alignItems: 'center', fontSize: 11.5, fontWeight: 800, color: C.inkFaint }}>
            <span style={islandPill('', acc)}>{t('lgc_island', { n: no })}</span>
            {p.weight > 0 && <span style={{ whiteSpace: 'nowrap' }}>{t('lgc_examShare', { p: p.weight })}</span>}
            {here && <span style={{ marginLeft: 'auto', color: C.brandText, whiteSpace: 'nowrap' }}>{t('lgc_youAreHere')}</span>}
            {p.state === 'cleared' && <span style={{ marginLeft: 'auto', color: C.success, whiteSpace: 'nowrap', display: 'inline-flex', gap: 3, alignItems: 'center' }}><Icon name="check" size={12} stroke={3} />{t('lgc_cleared')}</span>}
          </span>
          <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 15.5, lineHeight: 1.2 }}>{area.title}</span>
        </span>
        <span style={{ gridColumn: '1 / -1', display: 'grid', gap: 5, minWidth: 0 }}>
          <Chips topics={p.topics} accent={acc} max={2} small />
          {bossLine}
          <Bar value={p.lessonsDone} max={p.lessons} color={acc} height={7} />
          <span style={{ display: 'flex', justifyContent: 'space-between', gap: 6, fontSize: 11.5, fontWeight: 800, color: C.inkDim }}>
            <span>{t('lgc_tileLessons', { i: p.lessonsDone, n: p.lessons })}</span>
            {p.guardians > 0 && <span>{t('lgc_guardiansLine', { i: p.guardiansBeaten, n: p.guardians })}</span>}
          </span>
        </span>
      </button>
    )
  }
  return (
    <button type="button" className="ui-lift" data-island-row={area.id} aria-label={label} aria-current={here ? 'step' : undefined} onClick={onOpen} style={{ ...shell, display: 'flex', flexDirection: 'column', borderRadius: 22, height: '100%' }}>
      <span aria-hidden="true" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '2 / 1', background: tint(acc, 22, C.surfaceSunken), overflow: 'hidden' }}>
        {src && <img src={src} alt="" draggable={false} style={bandArt(false)} />}
        <span style={{ position: 'absolute', left: 14, top: 12, ...islandPill('', acc) }}>{t('lgc_island', { n: no })}</span>
        {here && <span style={{ position: 'absolute', right: 12, top: 12, ...herePill }}>{t('lgc_youAreHere')}</span>}
        {p.state === 'cleared' && <span style={{ position: 'absolute', right: 12, top: 12, ...islandPill('', C.success), color: C.success, display: 'inline-flex', gap: 4, alignItems: 'center' }}><Icon name="check" size={13} stroke={3} />{t('lgc_cleared')}</span>}
      </span>
      <span style={{ padding: '14px 16px 16px', display: 'grid', gap: 8, flex: 1, width: '100%', boxSizing: 'border-box', alignContent: 'start' }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 17, lineHeight: 1.2 }}>{area.title}</span>
        <Chips topics={p.topics} accent={acc} max={3} />
        {bossLine}
        <span style={{ display: 'grid', gap: 6, marginTop: 'auto', paddingTop: 2 }}>
          <Bar value={p.lessonsDone} max={p.lessons} color={acc} />
          <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12.5, fontWeight: 800, color: C.inkDim, flexWrap: 'wrap' }}>
            <span>{t('lgc_tileLessons', { i: p.lessonsDone, n: p.lessons })} · {t('lgc_guardiansLine', { i: p.guardiansBeaten, n: p.guardians })}</span>
            {p.weight > 0 && <span className="tip" data-tip={t('lgc_examShareTip', { p: p.weight })}>{t('lgc_examShare', { p: p.weight })}</span>}
          </span>
          <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 4 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: C.inkDim }}>{p.state === 'cleared' ? t('lgc_tileCardsShort', { i: p.cardsLearned, n: p.cards }) : p.hours === 1 ? t('lgc_aboutHoursOne', { n: 1 }) : t('lgc_aboutHours', { n: p.hours })}</span>
            <span style={{ fontWeight: 900, fontSize: 14, color: acc, display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' }}>{t('lgc_actOpenIsland')}<Icon name="chevron" size={15} stroke={2.6} /></span>
          </span>
        </span>
      </span>
    </button>
  )
}

// The Final exam: locked until every island boss is beaten (dimmed, a lock and what opens it), then a fight.
function FinalTile({ t, map, phone, cheat, onOpen }) {
  const f = finalFacts(map)
  if (!f) return null
  const fight = () => onOpen(f.area, f.node)
  // Locked: the sealed drawing as it is (no grey filter); open: the lit vault.
  const pic = `/assets/legends/career/${f.locked ? CAREER_FINAL_LOCKED_ART : CAREER_FINAL_ART}.svg`
  const lockLine = (
    // The locked Fight: focusable, aria-disabled, and it says what opens it (Task 4).
    <button type="button" aria-disabled="true" aria-label={`${t('lgc_fight')}: ${t('lgc_locked')}. ${t('lgc_finalOpens', { i: f.beaten, n: f.of })}`}
      style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%', textAlign: 'left', font: `800 ${phone ? 12.5 : 13.5}px ${FONT.body}`, color: C.ink, background: C.surfaceSunken, border: 'none', borderRadius: 12, padding: phone ? '8px 10px' : '10px 12px', cursor: 'default' }}>
      <Icon name="lock" size={16} /><span>{t('lgc_finalOpens', { i: f.beaten, n: f.of })}</span>
    </button>
  )
  // Open and not beaten: the hero at the top carries the one Fight button (two on one screen competed); the tile says so.
  const action = f.locked
    ? <>{lockLine}{cheat && <div><CheatButton onClick={fight}>⚡ {t('lgc_testOpen')}</CheatButton></div>}</>
    : f.done
      ? <div><button type="button" onClick={fight} style={{ font: `800 13.5px ${FONT.body}`, color: C.brandText, background: tint(C.brand, 8), border: `1px solid color-mix(in srgb, ${C.brand} 50%, transparent)`, borderRadius: 12, padding: '8px 16px', cursor: 'pointer' }}>{t('lgc_fightAgain')}</button></div>
      : <div style={{ display: 'flex', gap: 8, alignItems: 'center', font: `800 ${phone ? 12.5 : 13.5}px ${FONT.body}`, color: C.ink, background: tint(C.brand, 8), borderRadius: 12, padding: phone ? '8px 10px' : '10px 12px' }}><Icon name="crown" size={16} color={C.brandText} /><span>{t('lgc_finalOpenTile')}</span></div>
  const shell = { position: 'relative', background: f.locked ? C.surface : C.surface, border: f.locked ? `1px dashed ${C.borderStrong}` : `2px solid ${C.brand}`, boxShadow: SHADOW.card, overflow: 'hidden' }
  const title = <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: phone ? 15.5 : 17, lineHeight: 1.2, color: C.ink }}>{t('lg_finalRaidName')}{f.done ? ' ' : ''}{f.done && <Icon name="trophy" size={16} color={C.warning} />}</span>
  const covers = (
    <span style={{ fontSize: phone ? 12.5 : 13, color: C.inkDim, lineHeight: 1.4 }}>
      {t('lgc_finalCovers')}<br /><b style={{ color: C.ink }}>{t('lgc_finalFacts', { q: f.questions, p: f.pass, l: f.lives })}</b>
    </span>
  )
  const aria = t('lgc_finalAria', { state: f.locked ? t('lgc_finalOpens', { i: f.beaten, n: f.of }) : f.done ? t('lgc_cleared') : t('lgc_finalOpenTitle') })
  if (phone) {
    return (
      <article data-final-raid="" data-locked={f.locked ? '' : undefined} aria-label={aria} style={{ ...shell, display: 'grid', gridTemplateColumns: '80px minmax(0,1fr)', columnGap: 12, rowGap: 6, padding: '10px 12px 12px 10px', borderRadius: 18 }}>
        <span aria-hidden="true" style={{ width: 80, height: 60, borderRadius: 14, overflow: 'hidden', display: 'grid', placeItems: 'center', background: C.surfaceSunken }}>
          <img src={pic} alt="" draggable={false} style={phoneArt(pic)} />
        </span>
        <span style={{ display: 'grid', gap: 4, minWidth: 0, alignContent: 'center' }}>
          <span><span style={islandPill('', C.brandText)}>{t('lgc_final')}</span></span>
          {title}
        </span>
        <span style={{ gridColumn: '1 / -1', display: 'grid', gap: 6, minWidth: 0 }}>{covers}{action}</span>
      </article>
    )
  }
  return (
    <article data-final-raid="" data-locked={f.locked ? '' : undefined} aria-label={aria} style={{ ...shell, display: 'flex', flexDirection: 'column', borderRadius: 22, height: '100%' }}>
      <div aria-hidden="true" style={{ position: 'relative', aspectRatio: '2 / 1', overflow: 'hidden', background: C.surfaceSunken, display: 'grid', placeItems: 'center', alignContent: f.locked ? 'end' : 'center', paddingBottom: f.locked ? 12 : 0, boxSizing: 'border-box' }}>
        {/* The vault fills the band: sealed while locked, lit once open (the title carries the trophy once beaten). */}
        <img src={pic} alt="" draggable={false} style={bandArt(false)} />
        <span style={{ position: 'absolute', left: 14, top: 12, ...islandPill('', C.brandText) }}>{t('lgc_final')}</span>
        {f.locked && <b style={{ position: 'relative', font: `900 12px ${FONT.body}`, letterSpacing: '.08em', color: C.inkDim, background: C.surface, border: `1px solid ${C.border}`, padding: '2px 12px', borderRadius: RADIUS.pill }}>{t('lgc_locked')}</b>}
      </div>
      <div style={{ padding: '14px 16px 16px', display: 'grid', gap: 8, flex: 1, alignContent: 'start' }}>
        {title}{covers}
        <div style={{ marginTop: 'auto', display: 'grid', gap: 8 }}>{action}</div>
      </div>
    </article>
  )
}

// One "More for this course" tile: the whole tile is the button, with a chevron so it reads as one (the judge: plain
// text tiles did not look clickable). Even height in its row.
function Extra({ icon, title, desc, onClick, children, data }) {
  return (
    <button type="button" onClick={onClick} className="ui-lift" data-extra={data}
      style={{ ...card, font: 'inherit', textAlign: 'left', color: C.ink, cursor: 'pointer', padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start', minWidth: 0, width: '100%', height: '100%', boxSizing: 'border-box' }}>
      <span aria-hidden="true" style={{ width: 38, height: 38, borderRadius: 12, flex: 'none', display: 'grid', placeItems: 'center', background: C.surfaceAlt, color: C.inkDim }}><Icon name={icon} size={18} /></span>
      <span style={{ minWidth: 0, flex: 1, display: 'grid', gap: 4 }}>
        <b style={{ display: 'block', fontSize: 14.5 }}>{title}</b>
        <span style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.4 }}>{desc}</span>
        {children}
      </span>
      <span aria-hidden="true" style={{ color: C.inkFaint, display: 'inline-flex', alignSelf: 'center', flex: 'none' }}><Icon name="chevron" size={16} stroke={2.6} /></span>
    </button>
  )
}

// THE ONE-TIME NOTE (Task 6): the 3-step intro on a new course, or "same progress, new names" for a returning learner.
// Shown once: dismissing it saves Legends' settings (careerProgress noticeSeenPatch). A region, not an alert.
function CourseNotice({ t, kind, phone, onDismiss }) {
  const steps = [['book', 'lgc_intro1'], ['target', 'lgc_intro2'], ['crown', 'lgc_intro3']]
  const got = <button type="button" className="btn-press" onClick={onDismiss} style={{ flex: 'none', minHeight: 44, padding: '8px 18px', borderRadius: 12, border: `1px solid ${C.borderStrong}`, background: C.surface, color: C.ink, font: `800 14px ${FONT.body}`, cursor: 'pointer' }}>{t('lgc_gotIt')}</button>
  if (kind === 'names') {
    return (
      // A phone: one compact band (it pushed Continue off the first screen), "Got it" beside the text.
      <section data-course-notice="names" aria-label={t('lgc_namesNote')} style={{ ...card, display: 'grid', gridTemplateColumns: phone ? 'minmax(0,1fr) auto' : 'auto minmax(0,1fr) auto', gap: phone ? 10 : 14, alignItems: 'center', padding: phone ? '8px 8px 8px 12px' : '14px 20px', background: tint(C.info, 8), borderRadius: phone ? 14 : 20 }}>
        {!phone && <span style={{ color: C.info, display: 'inline-flex' }}><Icon name="info" size={22} /></span>}
        <span style={{ minWidth: 0, fontWeight: 700, fontSize: phone ? 12 : 14, color: C.ink, lineHeight: 1.35 }}>{t('lgc_namesNote')}</span>
        {phone ? <button type="button" className="btn-press" onClick={onDismiss} style={{ flex: 'none', minHeight: 40, padding: '6px 12px', borderRadius: 10, border: `1px solid ${C.borderStrong}`, background: C.surface, color: C.ink, font: `800 12.5px ${FONT.body}`, cursor: 'pointer' }}>{t('lgc_gotIt')}</button> : got}
      </section>
    )
  }
  return (
    <section data-course-notice="intro" aria-labelledby="lg-course-intro" style={{ ...card, display: 'grid', gap: 12, padding: phone ? '14px 14px' : '18px 22px' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 id="lg-course-intro" style={{ ...h2Style, fontSize: phone ? 18 : 20 }}>{t('lgc_introTitle')}</h2>
        {got}
      </div>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: phone ? 'minmax(0,1fr)' : 'repeat(3, minmax(0,1fr))', gap: phone ? 8 : 14 }}>
        {steps.map(([icon, key], i) => (
          <li key={key} style={{ display: 'flex', gap: 10, alignItems: 'center', background: C.surfaceSunken, borderRadius: 14, padding: phone ? '8px 10px' : '12px 14px', minWidth: 0 }}>
            <span aria-hidden="true" style={{ width: 34, height: 34, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', background: tint(C.teal, 18), color: C.teal }}><Icon name={icon} size={17} /></span>
            <span style={{ fontWeight: 700, fontSize: 13.5, color: C.ink, lineHeight: 1.35, minWidth: 0 }}><span style={{ color: C.inkFaint, fontWeight: 900 }}>{i + 1}. </span>{t(key)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

// `course`: MapView's course props (onIsland, onContinue, onExam, focus, onFocusDone, scrollMemo); `kindSwitch`,
// `onRestart`, `cheat`, `busy`, `error`, `onRetry`, `helpers` as MapView has them.
export default function CourseHome({ ctx, map, cheat, course, onOpen, kindSwitch, onRestart, busy, error, helpers }) {
  const { t } = ctx
  const rootRef = useRef(null)
  const width = useWidth(rootRef)
  const phone = width > 0 && width < PHONE_BELOW
  const split = width >= HERO_SPLIT
  const titleClick = useCheatToggle(ctx)
  const [passport, setPassport] = useState(false)
  const [more, setMore] = useState(false)
  const [tools, toggleTools] = useTestTools()
  const [noticeGone, setNoticeGone] = useState(false)
  const noticeKind = noticeGone ? null : courseNotice(map, featureCfg(ctx, LEGENDS_ID))
  const dismissNotice = () => { setNoticeGone(true); ctx.setFeatureSettings?.(LEGENDS_ID, noticeSeenPatch()) }
  const tc = cheat && tools ? cheat : null // the ⚡ buttons only while the Test tools pill is open
  // The home's scroll place, kept while it scrolls, so Back from an island page returns there.
  useLayoutEffect(() => {
    const box = scrollBoxOf(rootRef.current)
    if (!box || !course?.scrollMemo) return undefined
    const keep = () => { course.scrollMemo.current = box.scrollTop }
    box.addEventListener('scroll', keep, { passive: true })
    return () => box.removeEventListener('scroll', keep)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const placed = useRef(false)
  useLayoutEffect(() => {
    const root = rootRef.current
    const box = scrollBoxOf(root)
    if (!root || !box || !width) return
    const focus = course?.focus
    const mine = focus?.on === 'overview'
    if (mine && focus.island) {
      box.scrollTop = course.scrollMemo?.current || 0
      const row = root.querySelector(`[data-island-row="${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(focus.island) : focus.island}"]`)
      if (row) {
        const r = row.getBoundingClientRect(); const b = box.getBoundingClientRect()
        if (r.bottom <= b.top || r.top >= b.bottom) centerIn(row, box, ctx)
        row.focus({ preventScroll: true })
        course.onFocusDone?.()
      }
    } else if (mine && focus.final) {
      const el = root.querySelector('[data-final-raid]')
      if (el) { centerIn(el, box, ctx, { smooth: !!focus.smooth }); (el.querySelector('button') || el).focus?.({ preventScroll: true }); course.onFocusDone?.() }
    } else if (!placed.current) box.scrollTop = 0
    placed.current = true
  }, [course?.focus, phone, !!width]) // eslint-disable-line react-hooks/exhaustive-deps

  const islands = map.areas.filter((a) => !isFinalArea(a))
  const ready = examReady(map)
  const finNow = finalFacts(map)
  const finOpen = !!finNow && !finNow.locked && !finNow.done // the last step left: the bar alone stopped at 99% with no word why
  const hero = courseHero(map)
  const acr = acronymFacts(islands)
  const cards = courseCards(map)
  const last = map.career?.id ? lastExamResult(map.career.id, map) : null
  const stamps = map.areas.filter((a) => a.canDo?.length)
  const stamped = stamps.filter((a) => a.status === 'done').length
  const notice = careerFor(map.career?.id)?.noticeKey
  const acrIsland = islands.find((a) => a.id === hero?.area?.id) || islands[0]
  const openAcronyms = () => course?.onIsland?.(acrIsland.id, { mode: 'acronyms' })
  const [name, code] = splitCode(map.career?.title || t('lg_title'))
  return (
    <div ref={rootRef} data-course-home="" style={{ display: 'grid', gap: phone ? 16 : 22, padding: phone ? '4px 0 24px' : '8px 0 40px' }}>
      <div style={{ display: 'flex', gap: phone ? 10 : 24, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <div style={{ ...eyebrow, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {t('lgc_yourCourse')}
            {cheat && <TestToolsPill t={t} open={tools} onToggle={toggleTools} />}
          </div>
          <h1 onClick={titleClick} style={{ margin: 0, fontFamily: FONT.display, fontWeight: 800, fontSize: phone ? 25 : 30, color: C.ink, lineHeight: 1.1, userSelect: 'none' }}>
            {name}{code && <span style={{ color: C.inkFaint, fontWeight: 700 }}> {code}</span>}
          </h1>
          <div style={{ color: C.inkDim, fontWeight: 700, marginTop: 4, fontSize: 14 }}>{t('lgc_courseLine', { n: islands.length })}</div>
        </div>
        <div data-exam-ready="" style={{ flex: phone ? '1 1 100%' : '0 1 380px', display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: C.ink }}>
            <span className="tip" data-tip={t('lgc_examReadyTip')}>{t('lgc_examReady')}</span><span>{ready.pct}%</span>
          </div>
          <Bar value={ready.pct} max={100} color={C.success} label={t('lgc_examReady')} />
          <div style={{ fontSize: 12.5, fontWeight: 700, color: C.inkFaint }}>{t('lgc_examReadyLine', { l: ready.lessonsDone, n: ready.lessons, g: ready.guardiansBeaten, m: ready.guardians })}</div>
          {finOpen && <div data-ready-last="" style={{ fontSize: 12.5, fontWeight: 800, color: C.success }}>{t('lgc_examReadyFinal')}</div>}
          {helpers}
        </div>
      </div>
      {cheat && tools && (
        <div data-test-tools="" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', padding: '8px 10px', border: `1.5px dashed color-mix(in srgb, ${C.purple} 45%, transparent)`, borderRadius: 12 }}>
          <span style={{ font: `800 11px ${FONT.body}`, color: C.purple }}>{t('lgc_testTools')}</span>
          <CheatButton onClick={cheat.setLevel}>⚡ {t('lg_cheatLevel')}</CheatButton>
          <CheatButton onClick={cheat.assets}>⚡ {t('lg_cheatAssets')}</CheatButton>
        </div>
      )}
      {busy && <div style={{ fontSize: 13, fontWeight: 700, color: C.info }}>{busy}</div>}
      {error && <div style={{ fontSize: 13, color: C.danger, fontWeight: 700 }}>{error}</div>}

      {noticeKind && <CourseNotice t={t} kind={noticeKind} phone={phone} onDismiss={dismissNotice} />}
      <Hero ctx={ctx} map={map} hero={hero} narrow={phone} split={split} onContinue={course.onContinue} />

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px 12px', flexWrap: 'wrap' }}>
        <h2 id="lg-course-journey" style={h2Style}>{t('lgc_yourJourney')}</h2>
        {!phone && <span style={{ fontSize: 12.5, fontWeight: 700, color: C.inkDim }}>{t(journeyLineKey(map), { n: islands.length })}</span>}
      </div>
      {!phone && <Route t={t} map={map} islands={islands} />}
      <ul role="list" aria-labelledby="lg-course-journey" style={{ listStyle: 'none', margin: phone ? 0 : '-6px 0 0', padding: 0, display: 'grid', gridTemplateColumns: phone ? 'minmax(0,1fr)' : 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: phone ? 10 : 22 }}>
        {islands.map((a) => <li key={a.id} style={{ minWidth: 0 }}><IslandTile t={t} map={map} area={a} phone={phone} onOpen={() => course.onIsland(a.id)} /></li>)}
        <li style={{ minWidth: 0 }}><FinalTile t={t} map={map} phone={phone} cheat={tc} onOpen={onOpen} /></li>
      </ul>

      <h2 style={{ ...h2Style, marginTop: 4 }}>{t('lgc_moreForCourse')}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: phone ? 'minmax(0,1fr)' : 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: 14 }}>
        {course.onExam && (
          <Extra icon="timer" title={t('lgx_examCardTitle')} desc={t('lgc_examPracticeDesc')} onClick={course.onExam} data="exam">
            {last && <span style={{ fontSize: 12.5, fontWeight: 800, color: C.inkDim }}>{t('lgc_examPracticeLast', { right: last.right, total: last.total })}</span>}
          </Extra>
        )}
        {acr.all > 0 && <Extra icon="list" title={t('lgc_acronyms')} desc={t('lgc_acronymsDesc', { c: acr.coreLearned, cn: acr.core, a: acr.learned, an: acr.all })} onClick={openAcronyms} data="acronyms" />}
        <Extra icon="cards" title={t('lgc_cardsLearned')} desc={<>{t('lgc_cardsLearnedDesc', { i: cards.learned, n: cards.total, d: cards.inDeck })}{ctx.ankiConnected === false && <><br />{t('lgc_cardsAnkiWait')}</>}</>} onClick={() => ctx.open?.('deck')} data="cards" />
        {stamps.length > 0 && <Extra icon="passport" title={t('lg_passport')} desc={t('lgc_passportDesc', { i: stamped, n: stamps.length })} onClick={() => setPassport(true)} data="passport" />}
        {kindSwitch && <Extra icon="map" title={t('lgc_ownAdventure')} desc={t('lgc_ownAdventureDesc')} onClick={kindSwitch.run} data="adventure" />}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" data-map-more="" aria-expanded={more} onClick={() => setMore((v) => !v)} style={{ font: `800 12.5px ${FONT.body}`, color: C.inkDim, background: 'none', border: 'none', padding: '6px 0', cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center', minHeight: 32 }}>
          <Icon name="more" size={16} stroke={3} />{t('lg_more')}
        </button>
        {more && <button type="button" onClick={onRestart} style={{ font: `800 12.5px ${FONT.body}`, color: C.danger, background: 'none', border: `1px solid color-mix(in srgb, ${C.danger} 40%, transparent)`, borderRadius: 10, padding: '5px 12px', cursor: 'pointer' }}>{t('lg_restart')}</button>}
      </div>
      {notice && <div style={{ fontSize: 11.5, lineHeight: 1.35, color: C.inkFaint }}>{t(notice)}</div>}
      {passport && <PassportModal ctx={ctx} map={map} onClose={() => setPassport(false)} />}
    </div>
  )
}

// "CompTIA Security+ (SY0-701)" → the name and its exam code (drawn quieter); a title without one stays whole.
export function splitCode(title) {
  const m = /^(.*?)\s*(\([^()]+\)|[A-Z][A-Z0-9]+-\d{2,})\s*$/.exec(String(title || ''))
  return m && m[1] ? [m[1], m[2]] : [String(title || ''), '']
}

// The element's layout width (0 until measured), followed with a ResizeObserver.
export function useWidth(ref) {
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const fit = () => setW(el.clientWidth || 0)
    fit()
    if (typeof ResizeObserver !== 'function') return undefined
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return w
}
