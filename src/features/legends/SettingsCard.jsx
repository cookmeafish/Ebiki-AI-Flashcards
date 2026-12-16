// Settings > General: how Legends feels. Focus mode (no entrance cinematic, floaters or combo flair; the rules stay),
// the one-time "add what you missed to your deck" nudge, and accent grading (the SAME setting as Study's accent
// drill, offered only when the learned language writes accents).
import { C, FONT } from '../../config/tokens'
import { useFeatureCtx, featureCfg } from '../registry'
import { LEGENDS_ID, useLegendsMap } from './store'
import { isCareerMap } from './career'
import { CardSourceSettings } from './CardSourceChoice'
import { RAID, raidRunSize } from './raid'
import { useCheatToggle, cheatsOn } from './CheatUI'
import { langDisplayName } from '../../config/languages'

function Check({ checked, onChange, label, desc }) {
  return (
    <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', marginTop: 10 }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} style={{ marginTop: 3 }} />
      <span>
        <span style={{ display: 'block', fontFamily: FONT.body, fontWeight: 800, fontSize: 13.5, color: C.ink }}>{label}</span>
        <span style={{ display: 'block', fontSize: 12.5, color: C.inkDim, lineHeight: 1.45 }}>{desc}</span>
      </span>
    </label>
  )
}

export default function LegendsSettingsCard({ card, fieldLabel, hint }) {
  const ctx = useFeatureCtx()
  const titleClick = useCheatToggle(ctx)
  const { map, loaded } = useLegendsMap(ctx?.subject?.modeId)
  if (!ctx) return null
  const { t, subject } = ctx
  const cfg = featureCfg(ctx, LEGENDS_ID)
  const set = (patch) => ctx.setFeatureSettings(LEGENDS_ID, patch)
  return (
    <div style={card}>
      {/* The hidden cheat toggle (CHEAT_CLICKS quick clicks), here too: reachable on a fresh install with no key and no map
          (the map title needs a map), e.g. to open the asset view. */}
      <div onClick={titleClick} style={{ userSelect: 'none' }}>{fieldLabel(`🗺️ ${t('lg_setTitle')}${cheatsOn(ctx) ? ' ⚡' : ''}`)}</div>
      <div style={hint}>{t('lg_setDesc')}</div>
      <Check checked={cfg.focus === true} onChange={(v) => set({ focus: v })} label={t('lg_setFocus')} desc={t('lg_setFocusDesc')} />
      <Check checked={cfg.still === true} onChange={(v) => set({ still: v })} label={t('lg_setStill')} desc={t('lg_setStillDesc')} />
      <Check checked={cfg.motion === true} onChange={(v) => set({ motion: v })} label={t('lg_setMotion')} desc={t('lg_setMotionDesc')} />
      <Check checked={cfg.taunts !== false} onChange={(v) => set({ taunts: v })} label={t('lg_setTaunts')} desc={t('lg_setTauntsDesc')} />
      <Check checked={cfg.nudge !== false} onChange={(v) => set({ nudge: v })} label={t('lg_setNudge')} desc={t('lg_setNudgeDesc')} />
      <label style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 12 }}>
        <span>
          <span style={{ display: 'block', fontFamily: FONT.body, fontWeight: 800, fontSize: 13.5, color: C.ink }}>{t('lg_setRunSize')}</span>
          <span style={{ display: 'block', fontSize: 12.5, color: C.inkDim, lineHeight: 1.45 }}>{t('lg_setRunSizeDesc')}</span>
        </span>
        <select value={raidRunSize(cfg.raidRunSize)} onChange={(e) => set({ raidRunSize: Number(e.target.value) })}
          style={{ fontFamily: FONT.body, fontSize: 13, fontWeight: 700, padding: '5px 8px', borderRadius: 6, border: `1px solid ${C.border}`, background: C.surfaceAlt, color: C.ink }}>
          {RAID.runSizes.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
      {subject?.accents && (
        <Check checked={subject.strictAccents !== false} onChange={(v) => subject.setStrictAccents?.(v)} label={t('lg_setAccents', { lang: langDisplayName(subject.learnLang, ctx.lang) })} desc={t('lg_setAccentsDesc')} />
      )}
      {/* WHERE THIS DECK'S ADVENTURE GETS ITS CARDS (Task 10): the same tiles as the adventure's start and its map. A
          course brings its own cards (not shown); no map yet: it is asked when the adventure starts. */}
      {loaded && !isCareerMap(map) && (
        <div data-settings-source="" style={{ marginTop: 16, display: 'grid', gap: 8 }}>
          <span>
            <span style={{ display: 'block', fontFamily: FONT.body, fontWeight: 800, fontSize: 13.5, color: C.ink }}>{t('lg_srcSetting')}{subject?.label ? ` · ${subject.label}` : ''}</span>
            <span style={{ display: 'block', fontSize: 12.5, color: C.inkDim, lineHeight: 1.45 }}>{t(map ? 'lg_srcSettingDesc' : 'lg_srcSettingNoMap')}</span>
          </span>
          {map && <CardSourceSettings ctx={ctx} map={map} onSwitched={() => ctx.notify?.(t('lg_srcSwitched'))} />}
        </div>
      )}
    </div>
  )
}
