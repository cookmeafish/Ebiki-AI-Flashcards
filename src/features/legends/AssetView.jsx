// Asset view (cheat mode only: 7 clicks on the map title). Two tabs: the Legends stages (boss + banner) and the raid
// bosses. Every drawing of ONE item at a time, in every place the app shows it: the entrance, the fight (full and
// compact), the map icon, locked, the banner on the map and whole, raid phases 1 to 3, then every palette. A strip
// picks one; ← and → step through them. Every drawing carries its file name UNDER it (ArtLabels): only here.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { ChunkyButton, Card } from '../ui'
import { AreaArt, ArtLabels, BossArt, LegendsArt, artUrl, BANNER, ArtMotion } from './art'
import { BossIntro, BossArena, BossStyle, BOSS, ABILITY_ICON } from './BossArena'
import { newFight } from './fight'
import { demoHearts, demoBlow, demoGain, demoHeartsFull, demoSteadfast, demoHeartsLeft } from './heartTargets'
import { MOTIFS, PALETTES } from './map'
import { RAID, RAID_ART, RAID_ABILITY, raidBossNumber, isRaidDraft } from './raid'
import { raidProfile } from './raidProfiles'
import { POWERS, POWER_IDS, WIND_HEARTS, STEADFAST_HEARTS } from './powers'
const STEADFAST_DEMO = STEADFAST_HEARTS // the gold hearts the demo's Steadfast brings
import { POWER_ARMED, POWER_PROC, PowerIcon } from './impact/PowerFx'
import { RAID_VOICES } from './raidVoices'
import { bestiaryRows } from './abilities/_triggers'
import { floaterKeyFor, fxDemoFor, fxLabel } from './fx'
import { bestiaryHelpText, raidBossName, BESTIARY_TABS } from './bestiaryHelp'
import { useHelpEntry } from '../kit/useHelp'
import { useLegendsMap } from './store'
import { RAID_HISTORY_MANIFEST, NOW_ID, shapeHistory, versionList } from './raidHistory'

// Sample values for a floater that counts something ("+{n} heads"), so the asset view never shows a raw placeholder.
const demoVars = (ability, fx) => ({ n: 2, ...(fxDemoFor(ability, fx)?.fxVars || {}) })
import { SHRIMP, DEFAULT_SHRIMP, IDLE_SHRIMP, shrimpUrl } from '../../config/shrimp'
import { S } from '../../styles/theme'
import { platform } from '../../platform'
import { EBI_V2_DIR, EBI_V2_EMOTES, EBI_V2_AXES, EBI_V2_PREFIX, shapeEbiV2, localText, ebiV2Url, ebiV2Average, shapeEbiIdeas, ebiIdeaUrl } from './ebiV2'
import { useNavEntry, activityBusyNow } from '../registry'
import RaidRun from './RaidRun'
import BossFamilies from './BossFamilies' // EXPERIMENTAL boss families tab (removal list: families.js)
import { FAMILY_TREES } from './families'

// Raid bosses tab: which copies besides the entrance card and the phase demo arena animate. 'hover': the phase cells
// and fight-size copies show still and animate only while hovered or focused (each live raid boss costs about 5 ms a
// frame; the owner found copies animating after an ability Play confusing). 'always': all of them animate, as before.
const ASSET_RAID_ANIMATE_COPIES = 'hover'
const VIEW = { mapW: 620, mapH: 132, thumb: 56, paletteBoss: 72, paletteBannerW: 260, phase: 180 }
const TABS = [
  { id: 'legends', icon: '🗺️', labelKey: 'lg_assetsTabLegends', list: MOTIFS },
  { id: 'raids', icon: '⚔️', labelKey: 'lg_assetsTabRaids', list: RAID_ART }, // progression order (RAID_ORDER), then the drafts (RAID_DRAFTS, tagged Draft)
  { id: 'ebi', icon: '🎨', labelKey: 'lg_assetsTabEbi', get list() { return EBI_DRAFTS.candidates.map((c) => c.id) } },
  { id: 'families', icon: '🌳', labelKey: 'lg_famTab', list: FAMILY_TREES.map((f) => f.id) }, // EXPERIMENTAL (families.js)
]

// Ebi drafts: original redrawn mascot candidates (public/assets/ebi-drafts/<candidate>/<emote>.svg), shown ONLY here so
// the owner can compare them with the current Ebi before deciding. Nothing else in the app reads these files.
const EBI_DRAFTS = {
  dir: '/assets/ebi-drafts',
  emote: 96,
  sizes: [46, 64, 128],
  emotes: ['default', 'happy', 'laughing', 'sad', 'crying', 'surprised', 'confused', 'idea', 'love', 'cool', 'sleep', 'book', 'camera', 'singer'],
  candidates: [
    { id: 'true-rim', nameKey: 'lg_ebiDraftName_trueRim', descKey: 'lg_ebiDraftDesc_trueRim' },
    { id: 'true-gloss', nameKey: 'lg_ebiDraftName_trueGloss', descKey: 'lg_ebiDraftDesc_trueGloss' },
    { id: 'true-depth', nameKey: 'lg_ebiDraftName_trueDepth', descKey: 'lg_ebiDraftDesc_trueDepth' },
    { id: 'true-warm', nameKey: 'lg_ebiDraftName_trueWarm', descKey: 'lg_ebiDraftDesc_trueWarm' },
    { id: 'true-soft', nameKey: 'lg_ebiDraftName_trueSoft', descKey: 'lg_ebiDraftDesc_trueSoft' },
    { id: 'ebi-pop', nameKey: 'lg_ebiDraftName_ebiPop', descKey: 'lg_ebiDraftDesc_ebiPop' },
    { id: 'ebi-swoop', nameKey: 'lg_ebiDraftName_ebiSwoop', descKey: 'lg_ebiDraftDesc_ebiSwoop' },
    { id: 'ebi-bean', nameKey: 'lg_ebiDraftName_ebiBean', descKey: 'lg_ebiDraftDesc_ebiBean' },
    { id: 'ebi-arc', nameKey: 'lg_ebiDraftName_ebiArc', descKey: 'lg_ebiDraftDesc_ebiArc' },
    { id: 'ebi-spark', nameKey: 'lg_ebiDraftName_ebiSpark', descKey: 'lg_ebiDraftDesc_ebiSpark' },
    { id: 'ebi-plum', nameKey: 'lg_ebiDraftName_ebiPlum', descKey: 'lg_ebiDraftDesc_ebiPlum' },
    { id: 'ebi-comet', nameKey: 'lg_ebiDraftName_ebiComet', descKey: 'lg_ebiDraftDesc_ebiComet' },
    { id: 'ebi-hop', nameKey: 'lg_ebiDraftName_ebiHop', descKey: 'lg_ebiDraftDesc_ebiHop' },
    { id: 'ebi-mochi', nameKey: 'lg_ebiDraftName_ebiMochi', descKey: 'lg_ebiDraftDesc_ebiMochi' },
    { id: 'ebi-knight', nameKey: 'lg_ebiDraftName_ebiKnight', descKey: 'lg_ebiDraftDesc_ebiKnight' },
    { id: 'classic', nameKey: 'lg_ebiDraftName_classic', descKey: 'lg_ebiDraftDesc_classic' },
    { id: 'refined', nameKey: 'lg_ebiDraftName_refined', descKey: 'lg_ebiDraftDesc_refined' },
    { id: 'coral-belly', nameKey: 'lg_ebiDraftName_coralBelly', descKey: 'lg_ebiDraftDesc_coralBelly' },
    { id: 'cutie', nameKey: 'lg_ebiDraftName_cutie', descKey: 'lg_ebiDraftDesc_cutie' },
    { id: 'graceful', nameKey: 'lg_ebiDraftName_graceful', descKey: 'lg_ebiDraftDesc_graceful' },
    { id: 'sunset', nameKey: 'lg_ebiDraftName_sunset', descKey: 'lg_ebiDraftDesc_sunset' },
    { id: 'classic-round', nameKey: 'lg_ebiDraftName_classicRound', descKey: 'lg_ebiDraftDesc_classicRound' },
    { id: 'classic-sleek', nameKey: 'lg_ebiDraftName_classicSleek', descKey: 'lg_ebiDraftDesc_classicSleek' },
    { id: 'classic-soft', nameKey: 'lg_ebiDraftName_classicSoft', descKey: 'lg_ebiDraftDesc_classicSoft' },
    { id: 'classic-bold', nameKey: 'lg_ebiDraftName_classicBold', descKey: 'lg_ebiDraftDesc_classicBold' },
    { id: 'classic-glossy', nameKey: 'lg_ebiDraftName_classicGlossy', descKey: 'lg_ebiDraftDesc_classicGlossy' },
    { id: 'classic-warm', nameKey: 'lg_ebiDraftName_classicWarm', descKey: 'lg_ebiDraftDesc_classicWarm' },
    { id: 'classic-legs', nameKey: 'lg_ebiDraftName_classicLegs', descKey: 'lg_ebiDraftDesc_classicLegs' },
    { id: 'classic-expressive', nameKey: 'lg_ebiDraftName_classicExpressive', descKey: 'lg_ebiDraftDesc_classicExpressive' },
    { id: 'classic-banded', nameKey: 'lg_ebiDraftName_classicBanded', descKey: 'lg_ebiDraftDesc_classicBanded' },
    { id: 'chubby', nameKey: 'lg_ebiDraftName_chubby', descKey: 'lg_ebiDraftDesc_chubby' },
    { id: 'sleek', nameKey: 'lg_ebiDraftName_sleek', descKey: 'lg_ebiDraftDesc_sleek' },
    { id: 'sticker', nameKey: 'lg_ebiDraftName_sticker', descKey: 'lg_ebiDraftDesc_sticker' },
    { id: 'chibi', nameKey: 'lg_ebiDraftName_chibi', descKey: 'lg_ebiDraftDesc_chibi' },
    { id: 'mochi', nameKey: 'lg_ebiDraftName_mochi', descKey: 'lg_ebiDraftDesc_mochi' },
    { id: 'tall', nameKey: 'lg_ebiDraftName_tall', descKey: 'lg_ebiDraftDesc_tall' },
    { id: 'longtail', nameKey: 'lg_ebiDraftName_longtail', descKey: 'lg_ebiDraftDesc_longtail' },
    { id: 'bold', nameKey: 'lg_ebiDraftName_bold', descKey: 'lg_ebiDraftDesc_bold' },
    { id: 'geo', nameKey: 'lg_ebiDraftName_geo', descKey: 'lg_ebiDraftDesc_geo' },
    { id: 'cel', nameKey: 'lg_ebiDraftName_cel', descKey: 'lg_ebiDraftDesc_cel' },
    { id: 'pixel', nameKey: 'lg_ebiDraftName_pixel', descKey: 'lg_ebiDraftDesc_pixel' },
    { id: 'watercolor', nameKey: 'lg_ebiDraftName_watercolor', descKey: 'lg_ebiDraftDesc_watercolor' },
    { id: 'kawaii', nameKey: 'lg_ebiDraftName_kawaii', descKey: 'lg_ebiDraftDesc_kawaii' },
    { id: 'plush', nameKey: 'lg_ebiDraftName_plush', descKey: 'lg_ebiDraftDesc_plush' },
    { id: 'anime', nameKey: 'lg_ebiDraftName_anime', descKey: 'lg_ebiDraftDesc_anime' },
    { id: 'storybook', nameKey: 'lg_ebiDraftName_storybook', descKey: 'lg_ebiDraftDesc_storybook' },
    { id: 'tempura', nameKey: 'lg_ebiDraftName_tempura', descKey: 'lg_ebiDraftDesc_tempura' },
    { id: 'chef', nameKey: 'lg_ebiDraftName_chef', descKey: 'lg_ebiDraftDesc_chef' },
    { id: 'explorer', nameKey: 'lg_ebiDraftName_explorer', descKey: 'lg_ebiDraftDesc_explorer' },
    { id: 'lineart', nameKey: 'lg_ebiDraftName_lineart', descKey: 'lg_ebiDraftDesc_lineart' },
    { id: 'papercut', nameKey: 'lg_ebiDraftName_papercut', descKey: 'lg_ebiDraftDesc_papercut' },
    { id: 'gummy', nameKey: 'lg_ebiDraftName_gummy', descKey: 'lg_ebiDraftDesc_gummy' },
    { id: 'sumi', nameKey: 'lg_ebiDraftName_sumi', descKey: 'lg_ebiDraftDesc_sumi' },
  ],
}
const ebiDraftUrl = (c, e) => `${EBI_DRAFTS.dir}/${c}/${e}.svg`
// The picker: one button per variation ("Current", every draft set, then "All side by side"). One variation shows at a
// time; the choice is remembered per browser and falls back to Current when the stored set no longer exists.
const EBI_PICK_KEY = 'ebiki-ebi-draft-pick'
const EBI_CURRENT = 'current'
const EBI_ALL = 'all'
// Ebi v2 styles (ebiV2.js) are picked as `v2:<style>`; they load from verdicts.json, so a stored v2 pick is kept
// while the list loads and falls back to Current only once the loaded list lacks it.
const ebiChoices = (v2 = []) => [EBI_CURRENT, ...v2.map((s) => EBI_V2_PREFIX + s.id), ...EBI_DRAFTS.candidates.map((c) => c.id), EBI_ALL]
function readEbiPick() {
  const v = platform.kv.get(EBI_PICK_KEY)
  return v && (ebiChoices().includes(v) || v.startsWith(EBI_V2_PREFIX) || v.startsWith(EBI_IDEA_PREFIX)) ? v : EBI_CURRENT
}
// One-pose ideas (ebiV2.js shapeEbiIdeas) are picked as `idea:<id>`, opened from the All styles picker.
const EBI_IDEA_PREFIX = 'idea:'
function EbiDrafts({ t, stepRef, onPick }) {
  const [pick, setPickState] = useState(readEbiPick)
  const [v2, setV2] = useState(null) // null = loading; [] = none drawn yet
  const [ideas, setIdeas] = useState(null)
  const [expOpen, setExpOpen] = useState(() => platform.kv.get('ebiki-ebi-exp-open') === '1')
  const [olderOpen, setOlderOpen] = useState(() => platform.kv.get('ebiki-ebi-older-open') === '1')
  useEffect(() => {
    let live = true
    const get = (f) => fetch(`${EBI_V2_DIR}/${f}`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    get('verdicts.json').then((j) => { if (live) setV2(shapeEbiV2(j)) })
    get('ideas.json').then((j) => { if (live) setIdeas(shapeEbiIdeas(j)) })
    return () => { live = false }
  }, [])
  useEffect(() => {
    if (v2 && pick.startsWith(EBI_V2_PREFIX) && !v2.some((s) => EBI_V2_PREFIX + s.id === pick)) setPickState(EBI_CURRENT)
    if (ideas && pick.startsWith(EBI_IDEA_PREFIX) && !ideas.some((s) => EBI_IDEA_PREFIX + s.id === pick)) setPickState(EBI_CURRENT)
  }, [v2, ideas, pick])
  const lang = (typeof document !== 'undefined' && document.documentElement.lang) || 'en'
  // Ebi's Help hears which variation is on screen.
  useEffect(() => { onPick?.(pick) }, [pick]) // eslint-disable-line react-hooks/exhaustive-deps
  const setPick = (id) => { setPickState(id); platform.kv.set(EBI_PICK_KEY, id) }
  // ← and → in the asset view step through the variations on this tab.
  if (stepRef) stepRef.current = (d) => {
    // An open idea steps through the ideas (← → compares them one by one); otherwise the usual list.
    const list = pick.startsWith(EBI_IDEA_PREFIX) && ideas?.length ? ideas.map((s) => EBI_IDEA_PREFIX + s.id) : ebiChoices(v2 || [])
    const i = Math.max(0, list.indexOf(pick))
    setPick(list[(i + d + list.length) % list.length])
  }
  const file = { fontSize: 11, color: C.inkFaint, fontFamily: 'monospace' }
  const h = { fontFamily: FONT.display, fontWeight: 900, fontSize: 16, color: C.ink }
  // An SVG shown as an <img> never runs scripts or loads anything else.
  const img = (c, e, px) => <img src={ebiDraftUrl(c, e)} alt="" width={px} height={px} draggable={false} style={{ display: 'block', width: px, height: px }} />
  const current = (f, px) => <img src={shrimpUrl(f)} alt="" width={px} height={px} draggable={false} style={{ display: 'block', width: px, height: px, objectFit: 'contain' }} />
  const head = (name, desc, path) => (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
      <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 22, color: C.brand }}>{name}</div>
      <div style={{ fontSize: 13.5, color: C.inkDim, fontWeight: 600, marginRight: 'auto', minWidth: 0, overflowWrap: 'anywhere' }}>{desc}</div>
      <span style={{ ...file, minWidth: 0, maxWidth: '100%', overflowWrap: 'anywhere' }}>{path}</span>
    </div>
  )
  const sizes = (render) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={h}>{t('lg_ebiDraftsSizes')}</div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        {EBI_DRAFTS.sizes.map((px) => (
          <div key={px} style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>{render(px)}<span style={file}>{px} px</span></div>
        ))}
      </div>
    </div>
  )
  const tile = { display: 'grid', gap: 4, justifyItems: 'center', padding: 6, borderRadius: RADIUS.md, border: `2px solid ${C.border}`, background: C.surface }
  const grid = { display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${EBI_DRAFTS.emote + 16}px, 1fr))`, gap: 10 }
  // The Ebi the app uses today, at the same sizes, so every draft can be compared with it.
  const currentCard = () => (
    <Card key={EBI_CURRENT} style={{ display: 'grid', gap: 14, borderColor: C.brand }}>
      {head(t('lg_ebiCurrentName'), t('lg_ebiCurrentDesc'), '/assets/shrimp/')}
      {sizes((px) => current(DEFAULT_SHRIMP, px))}
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={h}>{t('lg_ebiDraftsEmotes')}</div>
        <div style={grid}>
          {[{ name: 'default', file: DEFAULT_SHRIMP }, ...SHRIMP.filter((s, i, all) => all.findIndex((x) => x.file === s.file) === i)].map((s) => (
            <div key={s.name} style={tile}>
              {current(s.file, EBI_DRAFTS.emote)}
              <span style={file}>{s.name}{s.file === IDLE_SHRIMP ? ' (idle)' : ''}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
  const draftCard = (c) => (
    <Card key={c.id} style={{ display: 'grid', gap: 14 }}>
      {head(t(c.nameKey), t(c.descKey), `${EBI_DRAFTS.dir}/${c.id}/`)}
      {sizes((px) => img(c.id, 'default', px))}
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={h}>{t('lg_ebiDraftsEmotes')}</div>
        <div style={grid}>
          {EBI_DRAFTS.emotes.map((e) => (
            <div key={e} style={tile}>
              {img(c.id, e, EBI_DRAFTS.emote)}
              <span style={file}>{e}.svg</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
  // An Ebi v2 style: the same layout as a draft, plus the vision judge's verdict and scores.
  const v2Card = (st) => {
    const avg = ebiV2Average(st.scores)
    const yes = st.verdict === 'yes'
    const vc = st.verdict ? (yes ? C.success : C.danger) : C.inkDim
    return (
      <Card key={EBI_V2_PREFIX + st.id} style={{ display: 'grid', gap: 14, borderColor: C.purple }}>
        {head(localText(st.name, lang) || st.id, localText(st.idea, lang), `${EBI_V2_DIR}/${st.id}/`)}
        <div data-ebi-verdict={st.verdict || 'none'} style={{ display: 'grid', gap: 6, padding: 10, borderRadius: RADIUS.md, border: `1.5px solid color-mix(in srgb, ${vc} 45%, transparent)`, background: `color-mix(in srgb, ${vc} 8%, ${C.surface})` }}>
          <div style={{ fontWeight: 900, color: vc, fontSize: 14 }}>
            {st.verdict ? t(yes ? 'lg_ebiV2VerdictYes' : 'lg_ebiV2VerdictNo') : t('lg_ebiV2VerdictNone')}
            {avg != null ? <span style={{ color: C.inkDim, fontWeight: 700 }}>{'  ·  '}{t('lg_ebiV2Average', { n: avg })}</span> : null}
          </div>
          {Object.keys(st.scores).length ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {EBI_V2_AXES.filter((a) => st.scores[a] != null).map((a) => (
                <span key={a} style={{ fontSize: 11.5, fontWeight: 700, color: C.ink, border: `1px solid ${C.border}`, borderRadius: RADIUS.pill, padding: '2px 8px', background: C.surface }}>
                  {t('lg_ebiV2Axis_' + a)} {st.scores[a]}
                </span>
              ))}
            </div>
          ) : null}
          {st.reasons.length ? <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: C.inkDim, display: 'grid', gap: 2 }}>{st.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul> : null}
        </div>
        {sizes((px) => <img src={ebiV2Url(st.id, 'default')} alt="" width={px} height={px} draggable={false} style={{ display: 'block', width: px, height: px }} />)}
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={h}>{t('lg_ebiDraftsEmotes')}</div>
          <div style={grid}>
            {EBI_V2_EMOTES.map((e) => (
              <div key={e} style={tile}>
                <img src={ebiV2Url(st.id, e)} alt="" width={EBI_DRAFTS.emote} height={EBI_DRAFTS.emote} draggable={false} style={{ display: 'block', width: EBI_DRAFTS.emote, height: EBI_DRAFTS.emote }} />
                <span style={file}>{e}.svg</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    )
  }
  const v2Of = (id) => (v2 || []).find((s) => EBI_V2_PREFIX + s.id === id)
  const ideaOf = (id) => (ideas || []).find((s) => EBI_IDEA_PREFIX + s.id === id)
  // An idea: its one pose at every size, name and idea; nothing else exists yet (the owner picks favourites first).
  const ideaCard = (st) => (
    <Card key={EBI_IDEA_PREFIX + st.id} style={{ display: 'grid', gap: 14 }}>
      {head(localText(st.name, lang) || st.id, localText(st.idea, lang), `${EBI_V2_DIR}/ideas/${st.id}.svg`)}
      <div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 700 }}>{t('lg_ebiIdeaNote')}</div>
      {sizes((px) => <img src={ebiIdeaUrl(st.id)} alt="" width={px} height={px} draggable={false} style={{ display: 'block', width: px, height: px }} />)}
      <img src={ebiIdeaUrl(st.id)} alt="" width={256} height={256} draggable={false} style={{ display: 'block', width: 256, height: 256 }} />
    </Card>
  )
  const label = (id) => ideaOf(id) ? (localText(ideaOf(id).name, lang) || ideaOf(id).id) : v2Of(id) ? (localText(v2Of(id).name, lang) || v2Of(id).id) : id === EBI_CURRENT ? t('lg_ebiDraftsCurrent') : id === EBI_ALL ? t('lg_ebiDraftsAll') : t(EBI_DRAFTS.candidates.find((c) => c.id === id).nameKey)
  const chosen = EBI_DRAFTS.candidates.find((c) => c.id === pick)
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ fontSize: 13.5, color: C.inkDim, fontWeight: 600 }}>{t('lg_ebiDraftsIntro')}</div>
      {(() => {
        // One radio button. Ebi v2 styles are PURPLE (the owner); Current and every older draft are a
        // plain dark button like the rest of the app.
        const btn = (id) => {
          const on = id === pick
          const v = id.startsWith(EBI_V2_PREFIX)
          const tinted = v // the owner: only the new designs are coloured (purple); Current is a plain dark button too
          const accent = v ? C.purple : C.brand
          const text = v ? C.purple : C.brandText
          return (
            <button key={id} type="button" role="radio" aria-checked={on} onClick={() => { if (!on) setPick(id) }} data-ebi-pick={id}
              className={`ui-btn${on ? ' ui-tab-current' : ''}`}
              style={{ ...S.ghostBtn, fontSize: 12, padding: '6px 11px', cursor: on ? 'default' : 'pointer',
                color: tinted ? text : on ? C.ink : C.inkDim, borderColor: tinted ? accent : on ? C.inkDim : C.border, fontWeight: on ? 800 : 700,
                background: tinted ? `color-mix(in srgb, ${accent} ${on ? 18 : 8}%, ${C.surface})` : C.surface,
                ...(on ? { boxShadow: `0 0 0 2px ${tinted ? accent : C.inkDim}` } : {}) }}>
              {label(id)}
            </button>
          )
        }
        const older = EBI_DRAFTS.candidates.map((c) => c.id)
        const olderPicked = older.includes(pick)
        const open = olderOpen || olderPicked
        return (
          <div role="radiogroup" aria-label={t('lg_ebiDraftsPick')} style={{ display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
              {btn(EBI_CURRENT)}
              {(v2 || []).map((st) => btn(EBI_V2_PREFIX + st.id))}
              {v2 && !v2.length ? <span style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 600 }}>{t('lg_ebiV2Empty')}</span> : null}
              {btn(EBI_ALL)}
              {ideaOf(pick) ? btn(pick) : null}
            </div>
            <div>
              <button type="button" aria-expanded={open} disabled={olderPicked} data-ebi-older=""
                onClick={() => { const n = !olderOpen; setOlderOpen(n); platform.kv.set('ebiki-ebi-older-open', n ? '1' : '0') }}
                style={{ ...S.ghostBtn, fontSize: 12, padding: '4px 10px', color: C.inkDim, ...(olderPicked ? { cursor: 'default', opacity: 0.5 } : {}) }}>
                {open ? '▾' : '▸'} {t('lg_ebiDraftsOlder', { n: older.length })}
              </button>
            </div>
            {open ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{older.map(btn)}</div> : null}
          </div>
        )
      })()}
      {pick === EBI_ALL ? (
        // A STYLE PICKER (the owner): one tile per style showing its default pose; a click opens that style's set.
        // EVERY style (the owner: "I DONT SEE ALL THE PREVIOUS STYLES"): Current, the v2 styles, then every older draft
        // under its own small heading, all the same tile size in one scrollable picker.
        <div data-ebi-picker="" style={{ display: 'grid', gap: 12 }}>
          {/* Groups: finished sets; one-pose IDEAS (the owner picks favourites, only those get 14 emotes); older drafts. */}
          {[['', [EBI_CURRENT, ...(v2 || []).map((st) => EBI_V2_PREFIX + st.id)]],
            ['ideas', (ideas || []).filter((st) => !st.experiment).map((st) => EBI_IDEA_PREFIX + st.id)],
            // Off-brief ideas (not mascot-grade), collapsed so the Ideas group shows only mascot-grade ones.
            ['experiments', (ideas || []).filter((st) => st.experiment).map((st) => EBI_IDEA_PREFIX + st.id)],
            ['older', EBI_DRAFTS.candidates.map((c) => c.id)]].filter(([, ids]) => ids.length).map(([g, ids]) => (
            <div key={g || 'sets'} data-ebi-group={g || 'sets'} style={{ display: 'grid', gap: 8 }}>
              {g === 'ideas' ? <div data-ebi-ideas-heading="" style={{ display: 'grid', gap: 2 }}><div style={h}>{t('lg_ebiIdeasHeading', { n: ids.length })}</div><div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 600 }}>{t('lg_ebiIdeasSub')}</div></div>
                : g === 'experiments' ? (
                  <div><button type="button" aria-expanded={expOpen} data-ebi-experiments="" onClick={() => { const n = !expOpen; setExpOpen(n); platform.kv.set('ebiki-ebi-exp-open', n ? '1' : '0') }}
                    style={{ ...S.ghostBtn, fontSize: 12, padding: '4px 10px', color: C.inkDim }}>{expOpen ? '▾' : '▸'} {t('lg_ebiExperiments', { n: ids.length })}</button></div>)
                : g ? <div data-ebi-older-heading="" style={h}>{t('lg_ebiDraftsOlder', { n: ids.length })}</div> : null}
              {g === 'experiments' && !expOpen ? null : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 12 }}>
                {ids.map((id) => {
                  const st = v2Of(id)
                  const idea = ideaOf(id)
                  const avg = st ? ebiV2Average(st.scores) : null
                  return (
                    <button key={id} type="button" onClick={() => setPick(id)} data-ebi-style={id} className="ui-card ui-lift"
                      style={{ display: 'grid', gap: 6, justifyItems: 'center', alignContent: 'start', padding: '12px 8px', borderRadius: RADIUS.md, cursor: 'pointer',
                        border: `2px solid ${st ? C.purple : C.border}`, background: C.surface, color: C.ink, font: 'inherit' }}>
                      {st || idea ? <img src={st ? ebiV2Url(st.id, 'default') : ebiIdeaUrl(idea.id)} alt="" width={80} height={80} draggable={false} style={{ display: 'block', width: 80, height: 80 }} />
                        : id === EBI_CURRENT ? current(DEFAULT_SHRIMP, 80) : img(id, 'default', 80)}
                      <span style={{ fontWeight: 800, fontSize: 13.5, textAlign: 'center', overflowWrap: 'anywhere' }}>{label(id)}</span>
                      {avg != null ? <span style={{ fontSize: 11.5, fontWeight: 700, color: C.inkDim }}>{t('lg_ebiV2Average', { n: avg })}</span> : null}
                    </button>
                  )
                })}
              </div>}
            </div>
          ))}
        </div>
      )
        : ideaOf(pick) ? ideaCard(ideaOf(pick)) : v2Of(pick) ? v2Card(v2Of(pick)) : chosen ? draftCard(chosen) : currentCard()}
    </div>
  )
}

const Label = ({ children }) => (
  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', color: C.inkFaint }}>{children}</div>
)
const Cell = ({ label, children }) => <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 6, justifyItems: 'center' }}>{children}<Label>{label}</Label></div>
// A FOLDABLE SECTION (the owner: fold away what is not being reviewed so the demo rows sit closer): a header button
// with a chevron, the open state remembered per device and per section (`ebiki-assets-fold-<id>`).
const FOLD_H = { fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.ink }

// A DRAFT raid boss's tag (raid.js RAID_DRAFTS: not in the game yet, so it has no number): on its picker tile (small)
// and in place of the "#N" heading (`big`).
function DraftTag({ t, big = false }) {
  return (
    <span data-raid-draft="" style={{ display: 'inline-block', verticalAlign: 'middle', fontFamily: big ? FONT.display : FONT.body, fontSize: big ? 15 : 9, fontWeight: 900,
      letterSpacing: '.04em', textTransform: 'uppercase', color: C.purple, border: `1.5px solid color-mix(in srgb, ${C.purple} 50%, transparent)`,
      background: `color-mix(in srgb, ${C.purple} 10%, ${C.surface})`, borderRadius: RADIUS.pill, padding: big ? '2px 10px' : '0 5px', lineHeight: 1.4 }}>
      {t('lg_assetsDraft')}
    </span>
  )
}

function Fold({ id, title, defaultOpen = true, extra = null, children }) {
  const key = `ebiki-assets-fold-${id}`
  const [open, setOpenState] = useState(() => { try { const v = platform.kv.get(key); return v == null ? defaultOpen : v === '1' } catch { return defaultOpen } })
  const toggle = () => { const v = !open; setOpenState(v); try { platform.kv.set(key, v ? '1' : '0') } catch { /* kept for this visit */ } }
  return (
    <div data-fold={id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', minWidth: 0 }}>
        <button type="button" aria-expanded={open} onClick={toggle} style={{ ...FOLD_H, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', padding: '2px 4px', margin: '0 -4px', borderRadius: RADIUS.sm, cursor: 'pointer', minWidth: 0, maxWidth: '100%', textAlign: 'left', overflowWrap: 'anywhere' }}>
          <span aria-hidden="true" style={{ display: 'inline-block', fontSize: 13, color: C.inkDim, transition: 'transform .15s', transform: open ? 'rotate(90deg)' : 'none' }}>▶</span>
          {title}
        </button>
        {open && extra}
      </div>
      {open && children}
    </div>
  )
}

// A raid boss's story (lg_raidLore_<motif>) and its voice for a future boss dialogue (raidVoices.js: the sample line
// as a quote, the English persona prompt below it, labeled as text for the AI).
function RaidLore({ t, motif }) {
  const label = { fontSize: 11.5, fontWeight: 900, letterSpacing: '.08em', textTransform: 'uppercase', color: C.inkDim }
  const quote = { margin: 0, paddingLeft: 12, borderLeft: `3px solid ${C.borderStrong}`, fontStyle: 'italic', lineHeight: 1.6, color: C.ink, overflowWrap: 'anywhere' }
  const voice = RAID_VOICES[motif]
  return (
    <section aria-label={t('lg_raidLoreTitle')} style={{ maxWidth: 640, minWidth: 0, display: 'grid', gap: 10 }}>
      <div>
        <div style={label}>{t('lg_raidLoreTitle')}</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 20, color: C.ink }}>{t(`lg_raidBoss_${motif}`)}</div>
      </div>
      <p style={{ ...quote, fontSize: 14.5 }}>{t(`lg_raidLore_${motif}`)}</p>
      {voice && (
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={label}>{t('lg_raidVoiceTitle')}</div>
          <blockquote aria-label={t('lg_raidVoiceSample')} style={{ ...quote, fontSize: 15, fontWeight: 700, borderLeftColor: C.purple }}>“{voice.sample}”</blockquote>
          <div style={{ fontSize: 11, fontWeight: 800, color: C.inkFaint }}>{t('lg_raidVoiceNote')}</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.5, color: C.inkDim, overflowWrap: 'anywhere' }}>{voice.persona}</div>
        </div>
      )}
    </section>
  )
}

// A raid boss as the fight shows it in a phase: the arena's own rules switch the lg-p1/p2/p3/p12 layers.
const RaidPhase = ({ motif, palette, phase, size, animate = true, version = '' }) => (
  <div className="lg-boss" data-phase={phase}><LegendsArt kind="raids" motif={motif} palette={palette} height={size} width={size} round={0} animated={animate ? 'idle' : false} phase={phase} version={version} /></div>
)
// THE VERSION PICKER (raidHistory.js; the owner: pick, per boss, the past version he liked): every past drawing of the
// boss from dev/raid-history/manifest.json (written by dev/legends-gallery/raid-history.mjs). Only the Phase drawings
// panel switches; the demo arena and real fights always use the live file. Asset view state only, never saved.
let historyLoad = null
// Only a manifest WITH versions is kept for the page's life: a failed or empty read (the folder mid-rewrite) is asked
// again on the next visit, never remembered as "no versions".
const loadHistory = () => (historyLoad ||= fetch(RAID_HISTORY_MANIFEST, { cache: 'no-store' })
  .then((r) => (r.ok ? r.json() : {})).then(shapeHistory).catch(() => ({}))
  .then((h) => { if (!Object.keys(h).length) historyLoad = null; return h }))
function useRaidHistory() {
  const [history, setHistory] = useState(null)
  useEffect(() => { let live = true; loadHistory().then((h) => { if (live) setHistory(h) }); return () => { live = false } }, [])
  return history
}
const versionTag = (t, v) => (v.id === NOW_ID ? t('lg_assetsVersionNow') : v.source === 'rejected' ? t('lg_assetsVersionRejected') : v.id)
const STEP_BTN = { padding: '5px 11px', borderRadius: RADIUS.md, fontFamily: FONT.display, fontWeight: 900, fontSize: 14, border: `2px solid ${C.border}`, background: C.surface, color: C.inkDim }
function VersionPicker({ t, versions, idx, setIdx }) {
  const v = versions[idx]
  const step = (d) => setIdx(Math.min(versions.length - 1, Math.max(0, idx + d)))
  const btn = (d, label, glyph) => {
    const off = idx + d < 0 || idx + d >= versions.length
    return <button type="button" aria-label={label} disabled={off} onClick={() => step(d)} style={{ ...STEP_BTN, opacity: off ? 0.5 : 1, cursor: off ? 'default' : 'pointer' }}>{glyph}</button>
  }
  return (
    <div style={{ display: 'grid', gap: 6, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', minWidth: 0 }}>
        {btn(1, t('lg_assetsVersionOlder'), '◀')}
        {btn(-1, t('lg_assetsVersionNewer'), '▶')}
        <select value={idx} onChange={(e) => setIdx(Number(e.target.value))} aria-label={t('lg_assetsVersionPick')}
          style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 13, padding: '6px 8px', borderRadius: RADIUS.sm, border: `2px solid ${C.borderStrong}`, background: C.surface, color: C.ink, minWidth: 0, maxWidth: '100%', textOverflow: 'ellipsis' }}>
          {versions.map((x, i) => <option key={x.id} value={i}>{[i + 1, x.date, versionTag(t, x)].filter(Boolean).join(' · ')}</option>)}
        </select>
        <span style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 14, color: idx ? C.warning : C.brandText, minWidth: 0, overflowWrap: 'anywhere' }}>
          {[t('lg_assetsVersionOf', { n: idx + 1, total: versions.length }), v.date, versionTag(t, v)].filter(Boolean).join(' · ')}
        </span>
      </div>
      {idx > 0 && (
        <div style={{ fontSize: 12.5, lineHeight: 1.45, color: C.warning, fontWeight: 700, overflowWrap: 'anywhere' }}>
          {v.subject && v.source === 'git' && <div style={{ color: C.inkDim }}>{v.subject}</div>}
          {t('lg_assetsVersionNote')}
        </div>
      )}
    </div>
  )
}
// A still copy that animates while hovered or focused (ASSET_RAID_ANIMATE_COPIES).
function LiveCopy({ children }) {
  const [live, setLive] = useState(false)
  if (ASSET_RAID_ANIMATE_COPIES === 'always') return children(true)
  const on = () => setLive(true)
  const off = () => setLive(false)
  return <div tabIndex={0} onMouseEnter={on} onMouseLeave={off} onFocus={on} onBlur={off} style={{ lineHeight: 0 }}>{children(live)}</div>
}
// The fight arena with a button that deals a third of the health: every press plays the phase change (flash, shake,
// "PHASE N" tag) the real raid shows. After the last phase it starts over at full health.
// The ability card's "Try it" buttons play that ability's effect and floater on this same arena (`shot`, held by the
// page: { motif, fx, n }), to check them without a real fight.
// `step`/`setStep` live in AssetView (Ebi's Help hears the phase shown).
// The plain impact moments every raid boss shares (strikeFx.js), as the fight's last strike: one button each.
const IMPACT_DEMOS = [
  ['hit', 'lg_assetsFxHit', { kind: 'hit', damage: 2 }],
  ['crit', 'lg_fxCrit', { kind: 'hit', damage: 3, crit: true }],
  ['sharpen', 'lg_fxSharpen', { kind: 'hit', damage: 4, sharpened: true }],
  ['hurt', 'lg_assetsFxHurt', { kind: 'miss', lives: 1 }],
  ['hurtBig', 'lg_fxHurtBig', { kind: 'miss', lives: 2, attack: true }],
  ['block', 'lg_fxBlock', { kind: 'hit', damage: 1, attack: true }],
  ['shield', 'lg_fxSaved', { kind: 'block', lives: 0, shielded: true }],
  ['wind', 'lg_fxWind', { kind: 'wind' }],
  ['ko', 'lg_fxKo', { kind: 'hit', damage: 5 }],
]
// The demo arena is PINNED by default (the owner: like a spreadsheet's frozen row, as high as it can go under the app
// header); the choice is remembered per device.
// The live arena's demo controls: test tools, so quiet sentence-case pills (ChunkyButton's all-caps game look overridden),
// each kind in a group that folds away.
const DEMO_BTN = { fontSize: 11.5, padding: '4px 9px', textTransform: 'none', letterSpacing: 0, fontWeight: 700 }
function DemoGroup({ label, children, ...rest }) {
  const data = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith('data-')))
  return (
    <details open {...data} style={{ minWidth: 0 }}>
      <summary style={{ cursor: 'pointer', fontSize: 12, fontWeight: 800, color: C.inkDim, padding: '2px 0', width: 'fit-content' }}>{label}</summary>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 6 }}>{children}</div>
    </details>
  )
}
const ARENA_PIN_KEY = 'ebiki-assets-arena-pinned'
const PIN_ROOM = 110 // layout px the Pin button needs beside the arena (the longest label, "Unpin" / "取消固定", plus the gap)
const readPinned = () => { try { return platform.kv.get(ARENA_PIN_KEY) !== '0' } catch { return true } }

function PhaseDemo({ t, area, motif, getZoom, shot, onClearShot, step, setStep, children }) {
  const [pinned, setPinnedState] = useState(readPinned)
  const setPinned = (v) => { setPinnedState(v); try { platform.kv.set(ARENA_PIN_KEY, v ? '1' : '0') } catch { /* kept for this visit */ } }
  // Sticky rests below the scroll box's top padding (the content showed through that gap): pull it up by exactly that.
  const pinRef = useRef(null)
  const [pinTop, setPinTop] = useState(0)
  useLayoutEffect(() => {
    let p = pinRef.current?.parentElement
    while (p && !/(auto|scroll)/.test(getComputedStyle(p).overflowY)) p = p.parentElement
    if (p) setPinTop(-(parseFloat(getComputedStyle(p).paddingTop) || 0))
  }, [])
  // The Pin button sits beside the arena when the column has room for it, else (a narrow window) as an icon inside the
  // arena's bottom-right corner: beside it, it ran off the screen and scrolled the page sideways.
  const [pinBeside, setPinBeside] = useState(true)
  useLayoutEffect(() => {
    const box = pinRef.current, col = box?.parentElement
    if (!box || !col || typeof ResizeObserver === 'undefined') return
    const fit = () => setPinBeside(col.clientWidth - box.offsetWidth >= PIN_ROOM)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(col)
    return () => ro.disconnect()
  }, [])
  const [impact, setImpact] = useState(null) // { id, n }: an impact moment to replay
  const [cast, setCast] = useState(null) // { id, n }: a raid power used (impact/PowerFx.jsx)
  const [armedDemo, setArmedDemo] = useState({}) // the armed looks shown (POWER_ARMED): a toggle or a countdown each
  const [procDemo, setProcDemo] = useState(null) // { id, n }: a window power doing its thing (POWER_PROC)
  // THE DEMO HEARTS (heartTargets.js): a real count, so every boss attack takes the heart it hits and the next press
  // the next one; Gain gives one back like a refund, Reset fills them all. A demo only: no stored raid, no Anki.
  // PhaseDemo is keyed by the boss (AssetView), so a new boss always opens with full hearts and nothing playing.
  const total = raidProfile(motif).hearts
  const [hearts, setHearts] = useState(() => demoHearts(total))
  const [refund, setRefund] = useState(null) // { rn }: the last Gain, played as a refund (fight.js applyRefund's last)
  const left = demoHeartsLeft(hearts)
  // A window power counts 3, 2, 1, off; the rest on, off. Steadfast is its gold hearts (on: 2 full, off: none).
  const stepArmed = (id) => id === 'steadfast' ? setHearts((h) => demoSteadfast(h, h.goldOf ? 0 : STEADFAST_DEMO)) : setArmedDemo((a) => {
    const top = POWER_ARMED[id].window ? 3 : 1
    const cur = a[id] === true ? 1 : Number(a[id]) || 0
    const next = cur === 0 ? top : cur - 1
    return { ...a, [id]: top === 1 ? next > 0 : next }
  })
  const imp = impact && IMPACT_DEMOS.find((d) => d[0] === impact.id)
  const hp = raidProfile(motif).hp // the boss's own health (raidProfiles.js), never one demo number for all
  const third = hp / RAID.phases
  const damage = imp?.[0] === 'ko' ? hp : Math.min(hp - 1, Math.ceil(step * third)) // rounded UP: a boss whose hp does not split in three (70) stayed in phase 1
  const ability = RAID_ABILITY[motif]
  const mine = shot && shot.motif === motif ? shot : null
  // An ability that costs the player hearts (its demo's `lives`: a Wail, a Yank) takes them from the demo row like a boss
  // attack does, in the SAME render the effect plays (a later effect would aim the attack at a heart still full).
  const [shotTook, setShotTook] = useState({ n: null, took: 0 })
  if (mine && shotTook.n !== mine.n) {
    const r = demoBlow(hearts, fxDemoFor(ability, mine.fx)?.lives || 0)
    if (r.took) { setHearts(r.hearts); setImpact(null); setRefund(null) }
    setShotTook({ n: mine.n, took: r.took })
  }
  const fxLast = mine && { kind: 'hit', damage: 3, lives: 0, ...(fxDemoFor(ability, mine.fx) || {}), ...(fxDemoFor(ability, mine.fx)?.lives ? { lives: shotTook.n === mine.n ? shotTook.took : 0 } : {}), fx: mine.fx, n: mine.n }
  // A demo may also set the ability's state after the moment (`ab`: the hydra shows 5 heads after Grow).
  const demoAb = mine && fxDemoFor(ability, mine.fx)?.ab
  // A boss attack takes the hearts it really took (`impact.took`: fewer when only one was left).
  const impactLast = imp && !mine ? { lives: 0, damage: 0, ...imp[2], ...(imp[2].lives ? { lives: impact.took || 0 } : {}), n: 1000 + impact.n, ...(imp[0] === 'wind' ? { wn: impact.n } : {}) } : null
  // A Gain keeps the strike's n (as fight.js applyRefund does) with its own refund counter, so nothing else replays.
  const refundLast = refund && !mine ? { kind: 'refund', refund: true, damage: 0, lives: 0, healedLives: 1, crit: false, shielded: false, attack: false, fx: '', fxVars: null, n: impactLast?.n || 0, rn: refund.rn } : null
  const state = { ...newFight(raidProfile(motif)), ...(demoAb ? { ab: demoAb } : {}), damage, livesLost: hearts.lost, last: fxLast || refundLast || impactLast || (step ? { kind: 'hit', damage: Math.round(third), lives: 0, n: step } : null) }
  const armedShown = { ...armedDemo, ...(hearts.goldOf ? { steadfast: hearts.gold, steadfastOf: hearts.goldOf } : {}) }
  const blow = (id, lives) => {
    const r = demoBlow(hearts, lives)
    if (!r.took) return
    onClearShot(); setRefund(null); setArmedDemo({})
    setHearts(r.hearts)
    setImpact((x) => ({ id, n: (x?.n || 0) + 1, took: r.took }))
  }
  const gain = () => {
    const r = demoGain(hearts)
    if (!r.healed) return
    onClearShot()
    setHearts(r.hearts)
    setRefund((x) => ({ rn: (x?.rn || 0) + 1 }))
  }
  // Quiet: the last moment stays as it was (swapping it would replay that moment), only the row fills.
  const resetHearts = () => setHearts((h) => demoHeartsFull(h))
  const allFull = hearts.lost === 0 && hearts.gold === hearts.goldOf
  // A test tool, not the game: small sentence-case pills, each kind in its own folding group (all-caps coloured buttons
  // read as loud game buttons and, on a phone, wrapped one per line into a very long list).
  const heartBtn = DEMO_BTN
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 10 }}>
      {/* Frozen at the top like a spreadsheet's frozen row (the owner): the demo rows below grow long, and scrolling to
          them must keep the boss in view to watch what each button plays. */}
      <div ref={pinRef} data-arena-pinned={pinned ? '' : undefined} style={{ maxWidth: 640, position: pinned ? 'sticky' : 'relative', top: pinned ? pinTop : undefined, zIndex: 5 }}>
        <button type="button" data-arena-pin="" onClick={() => setPinned(!pinned)} className={pinBeside ? 'tip tip-b' : 'tip'} data-tip={t(pinned ? 'lg_assetsUnpinTip' : 'lg_assetsPinTip')}
          aria-label={t(pinned ? 'lg_assetsUnpin' : 'lg_assetsPin')} aria-pressed={pinned}
          style={{ ...S.ghostBtn, position: 'absolute', ...(pinBeside ? { top: 0, left: 'calc(100% + 8px)' } : { bottom: 6, right: 6, zIndex: 6 }), fontSize: 11, padding: '4px 9px', whiteSpace: 'nowrap', color: C.purple, borderColor: `color-mix(in srgb, ${C.purple} 35%, transparent)`, background: C.bg }}>
          📌{pinBeside ? ` ${t(pinned ? 'lg_assetsUnpin' : 'lg_assetsPin')}` : ''}
        </button>
        <BossArena key={motif} t={t} area={area} name={raidBossName(t, motif)} need={hp} lives={total} state={state} phases={RAID.phases} ability={ability} getZoom={getZoom} kind="raids" power={cast} armed={armedShown} proc={procDemo} />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <ChunkyButton variant="ghost" color={C.danger} onClick={() => { onClearShot(); setImpact(null); setRefund(null); setStep((n) => (n + 1) % RAID.phases) }} style={DEMO_BTN}>⚔️ {t('lg_assetsNextPhase')}</ChunkyButton>
      </div>
      {/* THE HEARTS: each boss attack takes the next heart from the end of the row (Steadfast's gold ones first). */}
      <DemoGroup label={t('lg_assetsHearts', { n: left, max: total + hearts.goldOf })} data-hearts-demo="">
        {IMPACT_DEMOS.filter((d) => d[2].lives > 0).map(([id, key, d]) => (
          <ChunkyButton key={id} variant="ghost" color={C.danger} data-hearts-attack={id} disabled={left === 0} onClick={() => blow(id, d.lives)} style={heartBtn}>{t(key)}</ChunkyButton>
        ))}
        <ChunkyButton variant="ghost" color={C.success} data-hearts-gain="" disabled={allFull} onClick={gain} style={heartBtn}>💖 {t('lg_assetsHeartGain')}</ChunkyButton>
        <ChunkyButton variant="ghost" color={C.inkDim} data-hearts-reset="" disabled={allFull} onClick={resetHearts} style={heartBtn}>↺ {t('lg_assetsHeartsReset')}</ChunkyButton>
        {left === 0 && <span data-hearts-out="" style={{ flex: '1 1 220px', minWidth: 0, fontSize: 12, fontWeight: 700, color: C.danger, lineHeight: 1.35 }}>{t('lg_assetsHeartsOut')}</span>}
      </DemoGroup>
      <DemoGroup label={t('lg_assetsImpact')}>
        {/* the boss's attacks live in the HEARTS row above (they take real hearts) */}
        {IMPACT_DEMOS.filter((d) => !(d[2].lives > 0)).map(([id, key]) => (
          <ChunkyButton key={id} variant="ghost" color={id === 'ko' ? C.danger : C.purple} data-impact-demo={id}
            onClick={() => { onClearShot(); setRefund(null); setArmedDemo({}); if (id === 'wind') setHearts((h) => { let x = h; for (let k = 0; k < WIND_HEARTS; k++) x = demoGain(x).hearts; return x }); setImpact((x) => ({ id, n: (x?.n || 0) + 1 })) }} style={DEMO_BTN}>{t(key, id === 'wind' ? { n: WIND_HEARTS } : {})}</ChunkyButton>
        ))}
      </DemoGroup>
      <DemoGroup label={t('lg_assetsPowers')}>
        {POWER_IDS.map((id) => (
          <ChunkyButton key={id} variant="ghost" color={C.info} data-power-demo={id}
            onClick={() => setCast((x) => ({ id, n: (x?.n || 0) + 1 }))} style={{ ...DEMO_BTN, display: 'inline-flex', alignItems: 'center', gap: 5 }}><PowerIcon id={id} size={16} /> {t(`lg_pow_${id}`)}</ChunkyButton>
        ))}
      </DemoGroup>
      <DemoGroup label={t('lg_assetsPowersArmed')}>
        {Object.keys(POWER_ARMED).map((id) => {
          const v = id === 'steadfast' ? (hearts.goldOf || 0) : armedDemo[id]
          const on = v === true || Number(v) > 0
          return (
            <ChunkyButton key={id} variant={on ? undefined : 'ghost'} color={C.purple} data-power-armed-demo={id} onClick={() => stepArmed(id)} style={{ ...DEMO_BTN, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              {POWERS[id]?.icon} {t(`lg_pow_${id}`)}{typeof v === 'number' && v > 0 ? ` ${v}` : ''}
            </ChunkyButton>
          )
        })}
      </DemoGroup>
      <DemoGroup label={t('lg_assetsPowersProc')}>
        {Object.keys(POWER_PROC).map((id) => (
          <ChunkyButton key={id} variant="ghost" color={C.warning} data-power-proc-demo={id} onClick={() => setProcDemo((x) => ({ id, n: (x?.n || 0) + 1 }))} style={DEMO_BTN}>{POWERS[id]?.icon} {t(`lg_pow_${id}`)}</ChunkyButton>
        ))}
      </DemoGroup>
      {children}
    </div>
  )
}

// A raid boss's ability as a BESTIARY entry (the owner: "think about asset viewer like a potential future bestiary"):
// name and icon, the one-line rule, then "How it works", one row per effect: the words that pop over the boss, what
// the player does to set it off, what it does, a "your choice" tag on a button effect, and "Try it" (plays it on the
// demo arena above). The texts come from abilities/_triggers.js with the module's own numbers; triggers.test.js proves
// every row does what it says; the rows come from bestiaryRows (pure). Each ability module names its own effects (fxKeys),
// so boss agents never edit this file.
function AbilityCard({ t, motif, ability, onTry }) {
  if (!ability) return <div style={{ fontSize: 13.5, color: C.inkDim }}>{t('lg_assetsNoAbility')}</div>
  const label = { fontSize: 11.5, fontWeight: 900, letterSpacing: '.08em', textTransform: 'uppercase', color: C.purple }
  const rows = bestiaryRows(motif, ability)
  return (
    <section aria-label={t('lg_assetsAbility')} style={{ maxWidth: 640, minWidth: 0, padding: '14px 18px', borderRadius: RADIUS.lg, display: 'grid', gap: 12,
      border: `3px solid ${C.purple}`, background: `color-mix(in srgb, ${C.purple} 12%, ${C.surface})` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 34, lineHeight: 1 }}>{ABILITY_ICON[ability]}</span>
        <div>
          <div style={label}>{t('lg_assetsAbility')}</div>
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 22, color: C.ink }}>{t(`lg_ability_${ability}`)}</div>
        </div>
      </div>
      <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.5, color: C.ink }}>{t(`lg_abilityDesc_${ability}`)}</div>
      <div style={{ display: 'grid', gap: 6 }}>
        <div style={label}>{t('lg_bestiaryHow')}</div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
          {rows.map(({ fx, tr }) => (
            <li key={fx} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '8px 10px', borderRadius: RADIUS.md, background: C.surface, border: `1px solid ${C.border}` }}>
              <div style={{ flex: '0 1 128px', minWidth: 0, maxWidth: '100%', display: 'grid', gap: 3, justifyItems: 'start', overflowWrap: 'anywhere' }}>
                <span style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 15, color: C.purple, lineHeight: 1.15 }}>{t(floaterKeyFor(ability, fx) || `lg_fx_${fx}`, demoVars(ability, fx))}</span>
                {tr.choice && <span style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: '.04em', textTransform: 'uppercase', color: C.warning, padding: '1px 6px', borderRadius: RADIUS.sm, border: `1px solid color-mix(in srgb, ${C.warning} 45%, transparent)` }}>{t('lg_bestiaryYourChoice')}</span>}
              </div>
              <div style={{ flex: '1 1 220px', minWidth: 0, fontSize: 13.5, lineHeight: 1.45 }}>
                <div style={{ fontWeight: 800, color: C.ink }}>{t(tr.whenKey, tr.vars)}</div>
                <div style={{ fontWeight: 600, color: C.inkDim }}>{t(tr.doesKey, tr.vars)}</div>
              </div>
              <ChunkyButton variant="ghost" color={C.purple} onClick={() => onTry(fx)} style={{ flex: '0 0 auto', fontSize: 12, padding: '5px 10px' }}>▶ {t('lg_bestiaryTry')}</ChunkyButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const ASSET_SCROLL_SETTLE_MS = 250 // a restored scroll position is set again once the tab's drawings are laid out

export default function AssetView({ ctx, onBack }) {
  const { t } = ctx
  const [tab, setTab] = useState('legends')
  const [idx, setIdx] = useState(0)
  const [shot, setShot] = useState(null) // the ability effect last played on the demo arena: { motif, fx, n }
  const [palette, setPalette] = useState(PALETTES[0])
  const [replay, setReplay] = useState(0)
  const history = useRaidHistory()
  const [verPick, setVerPick] = useState({ motif: '', idx: 0 }) // the version picker's choice, for one boss only
  // "Fight this boss": a real raid against the chosen raid boss with today's due cards (RaidRun `test`: real reviews,
  // nothing stored for the raid, no rewards). It ends back here, on the same tab and boss.
  const [testFight, setTestFight] = useState(null) // motif | null
  useNavEntry('legends.testFight', testFight, (to) => setTestFight(to || null), {
    rest: null,
    guard: async (to) => (to ? 'skip' : !activityBusyNow() || !!(await ctx.confirm(t('nav_leaveRun')))),
  })
  // A mode switch ends the test fight (its answers are saved for the mode it started in) instead of starting a new one.
  const fightMode = useRef(ctx.subject?.modeId)
  useEffect(() => {
    if (fightMode.current === ctx.subject?.modeId) return
    fightMode.current = ctx.subject?.modeId
    setTestFight(null)
  }, [ctx.subject?.modeId])
  const { list } = TABS.find((x) => x.id === tab)
  const raids = tab === 'raids'
  const motif = list[Math.min(idx, list.length - 1)]
  const versions = raids ? versionList(history, motif) : []
  const verIdx = verPick.motif === motif ? Math.min(verPick.idx, versions.length - 1) : 0
  const ver = verIdx > 0 ? versions[verIdx] : null // a past drawing in Phase drawings (raidHistory.js)
  const oldArt = ver ? ver.id : ''
  const [find, setFind] = useState('')
  // The bosses the search keeps (indexes into list): file name, the raid boss's name, its number.
  const q = find.trim().toLowerCase()
  const matches = list.map((m, i) => i).filter((i) => {
    if (!q) return true
    const m = list[i]
    const name = raids ? t(`lg_raidBoss_${m}`) : ''
    const num = String(raids ? raidBossNumber(m) : i + 1)
    // A draft has no number (0): it is found by its name or by searching "Draft".
    const draft = raids && isRaidDraft(m)
    return m.toLowerCase().includes(q) || name.toLowerCase().includes(q) || (draft ? t('lg_assetsDraft').toLowerCase().includes(q) : num === q.replace(/^#/, ''))
  })
  // One width for every picker tile = the widest label + padding and border (12), measured after layout and again
  // once the web font has loaded (it changes the widths). scrollWidth is the label's full width even when clipped.
  const gridRef = useRef(null)
  const [tileW, setTileW] = useState(undefined)
  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    let live = true
    const measure = () => {
      if (!live) return
      const widest = Math.max(0, ...Array.from(grid.querySelectorAll('[data-tile-label]'), (s) => s.scrollWidth))
      setTileW(Math.max(VIEW.thumb, widest + 1) + 12)
    }
    measure()
    document.fonts?.ready.then(measure)
    return () => { live = false }
  }, [list])
  const area = { id: motif, title: motif, motif, palette }
  const ebiStepRef = useRef(null)
  // Ebi's Help: what the bestiary shows (bestiaryHelp.js: plain facts, names and rules in the app language). The phase
  // the demo arena shows and the Ebi draft on screen are kept here for it.
  const [demoStep, setDemoStep] = useState(0)
  // A NEW BOSS OPENS AT REST (the owner: the last boss's "Boss defeated" played the moment the next one was picked).
  // Every transient demo state is per boss: the ability effect played (`shot`), the phase shown (`demoStep`) and the
  // entrance replay count reset here, before the new boss paints; the arena demo's own state (impact moments, hearts,
  // powers cast, armed and proc'd) resets with PhaseDemo, keyed by the same `demoFor`. Kept on purpose: the palette,
  // the motion switches, the pinned arena and the folded sections (preferences, not moments).
  const demoFor = `${tab}:${motif}`
  const [seenDemo, setSeenDemo] = useState(demoFor)
  if (seenDemo !== demoFor) { setSeenDemo(demoFor); setShot(null); setDemoStep(0); setReplay(0) }
  const [ebiPick, setEbiPick] = useState('')
  const ebiPickName = !ebiPick ? '' : ebiPick === EBI_CURRENT ? t('lg_ebiDraftsCurrent') : ebiPick === EBI_ALL ? t('lg_ebiDraftsAll')
    : t(EBI_DRAFTS.candidates.find((c) => c.id === ebiPick)?.nameKey || '') || ebiPick
  const { map: helpMap } = useLegendsMap(ctx.subject?.modeId)
  const tabName = BESTIARY_TABS[tab] || tab
  let helpText = ''
  try {
    helpText = bestiaryHelpText({ t, tab, motif: tab === 'legends' || tab === 'raids' ? motif : '', phase: demoStep + 1,
      shot: shot && shot.motif === motif ? shot.fx : '', testFight: testFight || '', map: helpMap, ebiPick: ebiPickName, fxName: (ab, fx) => fxLabel(t, ab, fx) })
  } catch { helpText = '' }
  useHelpEntry(ctx, 'bestiary', helpText, ctx.activeTab || 'assets',
    testFight ? 'the bestiary, a test fight running' : `the bestiary (asset view), ${tabName} tab${tab === 'raids' ? `: ${isRaidDraft(motif) ? 'DRAFT' : `#${raidBossNumber(motif)}`} ${raidBossName(t, motif)}` : tab === 'legends' ? `: stage #${MOTIFS.indexOf(motif) + 1} ${motif}` : ''}`, 2)
  const go = (d) => tab === 'ebi' ? ebiStepRef.current?.(d) : setIdx((i) => (i + d + list.length) % list.length)
  // Opens at the top: the screen's scroll box still held the map's position.
  const rootRef = useRef(null)
  const scrollBox = () => {
    let box = rootRef.current?.parentElement
    while (box && !/(auto|scroll)/.test(getComputedStyle(box).overflowY)) box = box.parentElement
    return box
  }
  useEffect(() => {
    const box = scrollBox()
    if (box) box.scrollTop = 0
  }, [])
  // Back / Forward (src/nav): every tab change is an entry (Boss families → a boss → Back = the families again, at the
  // same scroll position); stepping through one tab's list only updates the entry.
  const pendingScroll = useRef(null)
  const { remember } = useNavEntry('legends.assetsTab', tab, (to, memo) => {
    setTab(to); setReplay(0)
    pendingScroll.current = typeof memo?.scroll === 'number' ? memo.scroll : null
  }, { guard: (to) => (TABS.some((x) => x.id === to) ? true : 'skip') })
  useNavEntry('legends.assetsIdx', idx, (to) => setIdx(Number(to) || 0), { replace: true })
  const keepScroll = () => { const box = scrollBox(); if (box) remember({ scroll: box.scrollTop }) }
  useEffect(() => {
    const y = pendingScroll.current
    if (y == null) return
    pendingScroll.current = null
    // The tab's drawings mount over a few frames: set it now and again once they are laid out.
    const put = () => { const box = scrollBox(); if (box) box.scrollTop = y }
    put()
    const raf = requestAnimationFrame(() => requestAnimationFrame(put))
    const late = setTimeout(put, ASSET_SCROLL_SETTLE_MS)
    return () => { cancelAnimationFrame(raf); clearTimeout(late) }
  }, [tab])
  const pickTab = (id) => { keepScroll(); setTab(id); setIdx(0); setReplay(0); setFind('') } // a search is per tab ("reaper" left Legends showing no boss)

  // The key handler is installed once; it calls the CURRENT step function (the list changes with the tab).
  const goRef = useRef(go)
  goRef.current = go
  const testFightRef = useRef(testFight)
  testFightRef.current = testFight
  useEffect(() => {
    const on = (e) => {
      if (testFightRef.current) return // the fight's own keys
      // Alt+Left is Back; Ctrl/Cmd/Shift+arrow belong to the browser and text selection; a contenteditable or an open
      // dialog keeps its arrows.
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || e.keyCode === 229) return
      if (/input|textarea|select/i.test(e.target?.tagName || '') || e.target?.isContentEditable) return
      if (document.querySelector('[data-app-dialog],[data-top-overlay]')) return
      if (e.key === 'ArrowLeft') goRef.current(-1)
      else if (e.key === 'ArrowRight') goRef.current(1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  const section = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 12 }
  const h = { fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.ink }
  // A drawing keeps its exact size (and headroom), so one wider than a very narrow column (a phone at zoom 2) scrolls
  // inside its row instead of pushing the whole screen sideways. Its headroom is inside the row, so nothing is cut.
  const row = { display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end', minWidth: 0, maxWidth: '100%', overflowX: 'auto' }
  const thumb = (m) => raids
    ? <LegendsArt kind="raids" motif={m} palette={palette} height={VIEW.thumb} width={VIEW.thumb} round={0} />
    : <BossArt area={{ motif: m, palette }} size={VIEW.thumb} />
  // Outside the asset view's art providers: the fight draws its boss as the game does (no file-name tags, normal motion).
  if (testFight) {
    return <RaidRun key={`${fightMode.current}:${testFight}`} ctx={ctx} test={{ motif: testFight }} onExit={() => setTestFight(null)} />
  }
  return (
    <ArtMotion.Provider value>
    <ArtLabels.Provider value>
    <BossStyle />
    {/* minmax(0, 1fr): a grid's implicit column grows to its widest child's min-content (a big drawing), which pushed
        the header's palette select and the tabs off a narrow screen instead of letting them wrap. */}
    <div ref={rootRef} style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <ChunkyButton variant="ghost" color={C.inkDim} onClick={onBack} style={{ fontSize: 12, padding: '7px 12px' }}>← {t('lg_back')}</ChunkyButton>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 24, color: C.ink, marginRight: 'auto', minWidth: 0, overflowWrap: 'anywhere' }}>⚡ {t('lg_cheatAssets')}</div>
        <select value={palette} onChange={(e) => setPalette(e.target.value)} aria-label={t('lg_assetsPalette')}
          style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 13, padding: '6px 8px', borderRadius: RADIUS.sm, border: `2px solid ${C.borderStrong}`, background: C.surface, color: C.ink, minWidth: 0, maxWidth: '100%', textOverflow: 'ellipsis' }}>
          {PALETTES.map((p) => <option key={p} value={p}>{t('lg_assetsPalette')}: {p}</option>)}
        </select>
      </div>

      <div role="tablist" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TABS.map((x) => {
          const on = tab === x.id
          return (
            <button key={x.id} type="button" role="tab" aria-selected={on} onClick={() => pickTab(x.id)} className={`ui-tab${on ? ' ui-tab-current' : ''}`}
              style={{ padding: '8px 14px', borderRadius: RADIUS.md, cursor: on ? 'default' : 'pointer', fontFamily: FONT.display, fontWeight: 900, fontSize: 15, minWidth: 0, maxWidth: '100%', overflowWrap: 'anywhere',
                border: `2px solid ${on ? C.brand : C.border}`, background: on ? `color-mix(in srgb, ${C.brand} 12%, ${C.surface})` : C.surface, color: on ? C.brandText : C.inkDim }}>
              {x.icon} {t(x.labelKey, { n: x.list.length })}
            </button>
          )
        })}
      </div>

      {tab === 'families' ? <BossFamilies t={t} onOpen={(to, m) => { keepScroll(); setFind(''); setTab(to); setIdx(Math.max(0, TABS.find((x) => x.id === to).list.indexOf(m))); setReplay(0); const box = scrollBox(); if (box) box.scrollTop = 0 }} /> : tab === 'ebi' ? <EbiDrafts t={t} stepRef={ebiStepRef} onPick={setEbiPick} /> : <>
      {/* THE BOSS PICKER (the owner: reach #20 without stepping): every boss as a thumbnail in a wrapping grid, and a
          search over the file name, the boss's name and its number; Enter opens the first match. */}
      <Fold id="picker" title={t('lg_assetsPickerTitle', { n: list.length })} extra={
        <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={t('lg_assetsSearch')} aria-label={t('lg_assetsSearch')}
          onKeyDown={(e) => { if (e.key === 'Enter' && matches.length) { setIdx(matches[0]); e.preventDefault() } }}
          style={{ ...S.keyInput, flex: '0 1 240px', minWidth: 0, fontSize: 13, padding: '6px 10px' }} />
      }>
      {matches.length === 0 && <div style={{ fontSize: 13, color: C.inkDim }}>{t('lg_assetsNoMatch')}</div>}
      <div data-boss-grid="" ref={gridRef} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingBottom: 6 }}>
        {list.map((m, i) => matches.includes(i) && (
          <button key={m} type="button" onClick={() => setIdx(i)} className={i === idx ? 'ui-tab-current' : undefined}
            // Every tile gets the width of the WIDEST label (`tileW`) so the rows line up (swarmqueen and sugarqueen
            // made their tiles wider).
            style={{ flex: '0 0 auto', boxSizing: 'border-box', width: tileW, maxWidth: '100%', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'center', gap: 2, padding: 4, borderRadius: RADIUS.md, cursor: i === idx ? 'default' : 'pointer',
              border: `2px solid ${i === idx ? C.brand : C.border}`, background: i === idx ? `color-mix(in srgb, ${C.brand} 12%, ${C.surface})` : C.surface,
              fontFamily: FONT.body, fontSize: 10, fontWeight: 800, color: i === idx ? C.brandText : C.inkDim }}>
            {thumb(m)}
            <span data-tile-label="" style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{raids && isRaidDraft(m) ? <DraftTag t={t} /> : `${raids ? raidBossNumber(m) : i + 1}.`} {m}{raids && RAID_ABILITY[m] ? ` ${ABILITY_ICON[RAID_ABILITY[m]]}` : ''}</span>
          </button>
        ))}
      </div>
      </Fold>

      <Card style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', minWidth: 0, gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', minWidth: 0 }}>
          <ChunkyButton variant="ghost" color={C.inkDim} onClick={() => go(-1)} style={{ fontSize: 12, padding: '6px 10px' }}>◀</ChunkyButton>
          {raids && isRaidDraft(motif) ? <DraftTag t={t} big />
            : <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 26, color: C.brand }}>#{raids ? raidBossNumber(motif) : idx + 1}</div>}
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 24, color: C.ink, minWidth: 0, overflowWrap: 'anywhere' }}>{motif}</div>
          <ChunkyButton variant="ghost" color={C.inkDim} onClick={() => go(1)} style={{ fontSize: 12, padding: '6px 10px' }}>▶</ChunkyButton>
          <div style={{ marginLeft: 'auto', minWidth: 0, maxWidth: '100%', overflowWrap: 'anywhere', fontSize: 12, color: C.inkFaint, fontFamily: 'monospace', display: 'grid', textAlign: 'right' }}>
            {raids ? <span>{artUrl('raids', motif)}</span> : <><span>{artUrl('bosses', motif)}</span><span>{artUrl('areas', motif)}</span></>}
          </div>
        </div>

        {raids && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <ChunkyButton color={C.danger} onClick={() => setTestFight(motif)} style={{ fontSize: 13, padding: '7px 14px' }}>⚔ {t('lg_raidTestFight')}</ChunkyButton>
            <span style={{ flex: '1 1 200px', minWidth: 0, fontSize: 12.5, color: C.inkDim, lineHeight: 1.4 }}>{t('lg_raidTestNote')}</span>
          </div>
        )}
        {raids && (
          <div style={section}>
            <div style={h}>{t('lg_assetsPhases')}</div>
            {/* The ability card and lore sit INSIDE the demo, so the pinned arena stays on screen while their Try buttons
                play on it. */}
            <PhaseDemo key={demoFor} t={t} area={area} motif={motif} getZoom={ctx.getZoom} shot={shot} onClearShot={() => setShot(null)} step={demoStep} setStep={setDemoStep}>
              <AbilityCard t={t} motif={motif} ability={RAID_ABILITY[motif]} onTry={(fx) => setShot((x) => ({ motif, fx, n: 1000 + ((x && x.n) || 0) + 1 }))} />
              <Fold id="lore" title={t('lg_assetsLoreFold')} defaultOpen={false}><RaidLore t={t} motif={motif} /></Fold>
            </PhaseDemo>
          </div>
        )}

        <Fold id="entrance" title={t('lg_assetsEntrance')} defaultOpen={false}
          extra={<ChunkyButton variant="ghost" color={C.brand} onClick={() => setReplay((n) => n + 1)} style={{ fontSize: 12, padding: '6px 10px' }}>▶ {t('lg_assetsReplay')}</ChunkyButton>}>
          <div style={{ maxWidth: 560 }}>
            <BossIntro key={`${tab}-${motif}-${palette}-${replay}`} t={t} area={area} name={motif} total={20} onFight={() => setReplay((n) => n + 1)}
              {...(raids ? { kind: 'raids', raidLives: raidProfile(motif).hearts, ability: RAID_ABILITY[motif] } : {})} />
          </div>
        </Fold>

        {raids ? (
          <Fold id="phaseCopies" title={t('lg_assetsPhaseCopies')}>
            {versions.length > 1 && <VersionPicker t={t} versions={versions} idx={verIdx} setIdx={(idx) => setVerPick({ motif, idx })} />}
            <div style={row}>
              {Array.from({ length: RAID.phases }, (_, i) => (
                <Cell key={`${i}-${oldArt}`} label={ver ? t('lg_assetsPhaseVersion', { n: i + 1, v: versionTag(t, ver) }) : t('lg_assetsPhase', { n: i + 1 })}><LiveCopy>{(on) => <RaidPhase motif={motif} palette={palette} phase={i + 1} size={VIEW.phase} animate={on} version={oldArt} />}</LiveCopy></Cell>
              ))}
            </div>
            <div style={row}>
              <Cell key={`full-${oldArt}`} label={ver ? t('lg_assetsFightVersion', { px: BOSS.arena, v: versionTag(t, ver) }) : t('lg_assetsFight', { px: BOSS.arena })}><LiveCopy>{(on) => <RaidPhase motif={motif} palette={palette} phase={1} size={BOSS.arena} animate={on} version={oldArt} />}</LiveCopy></Cell>
              <Cell key={`compact-${oldArt}`} label={ver ? t('lg_assetsFightVersion', { px: BOSS.arenaCompact, v: versionTag(t, ver) }) : t('lg_assetsFight', { px: BOSS.arenaCompact })}><LiveCopy>{(on) => <RaidPhase motif={motif} palette={palette} phase={1} size={BOSS.arenaCompact} animate={on} version={oldArt} />}</LiveCopy></Cell>
            </div>
          </Fold>
        ) : (
          <>
            <div style={section}>
              <div style={h}>{t('lg_assetsBoss')}</div>
              <div style={row}>
                <Cell label={t('lg_assetsFight', { px: BOSS.arena })}><BossArt area={area} size={BOSS.arena} animated="idle" /></Cell>
                <Cell label={t('lg_assetsFight', { px: BOSS.arenaCompact })}><BossArt area={area} size={BOSS.arenaCompact} animated="idle" /></Cell>
                <Cell label={t('lg_assetsMapIcon')}><BossArt area={area} size={64} /></Cell>
                <Cell label={t('lg_assetsLocked')}><BossArt area={area} size={64} locked /></Cell>
              </div>
            </div>

            <div style={section}>
              <div style={h}>{t('lg_assetsBanner')}</div>
              <Cell label={t('lg_assetsBannerMap', { w: VIEW.mapW, h: VIEW.mapH })}><AreaArt area={area} height={VIEW.mapH} width={Math.min(VIEW.mapW, 1000)} /></Cell>
              <Cell label={t('lg_assetsBannerWhole')}><AreaArt area={area} height={Math.round(VIEW.mapW * BANNER.h / BANNER.w)} width={VIEW.mapW} animated={false}
                style={{ height: 'auto', aspectRatio: `${BANNER.w} / ${BANNER.h}` }} /></Cell>
              <Cell label={t('lg_assetsLocked')}><AreaArt area={area} height={VIEW.mapH} width={VIEW.mapW} locked /></Cell>
            </div>
          </>
        )}

        <Fold id="palettes" title={t('lg_assetsPalettes')} defaultOpen={false}>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', minWidth: 0, maxWidth: '100%', overflowX: 'auto' }}>
            {PALETTES.map((p) => (
              <div key={p} style={{ display: 'grid', gap: 6, justifyItems: 'center', padding: 8, borderRadius: RADIUS.md, border: `2px solid ${p === palette ? C.brand : C.border}` }}>
                {raids
                  ? <LegendsArt kind="raids" motif={motif} palette={p} height={VIEW.paletteBoss} width={VIEW.paletteBoss} round={0} />
                  : <>
                    <AreaArt area={{ motif, palette: p }} height={Math.round(VIEW.paletteBannerW * BANNER.h / BANNER.w)} width={VIEW.paletteBannerW} animated={false} />
                    <BossArt area={{ motif, palette: p }} size={VIEW.paletteBoss} />
                  </>}
                <Label>{p}</Label>
              </div>
            ))}
          </div>
        </Fold>
      </Card>
      </>}
    </div>
    </ArtLabels.Provider>
    </ArtMotion.Provider>
  )
}
