// MISTAKE GYM: every study question you miss is kept (per mode), and a workout of fresh questions aimed at
// the pattern behind them is one click away in the Practice hub. Never touches the review schedule.
import { EVENTS } from '../events'
import GymScreen, { GymBadge } from './GymScreen'
import { updateMistakes, configureGym, loadMistakes, GYM_FEATURE_ID } from './store'
import { addMisses } from './mistakes'
import { registerPastWrongSource } from '../kit/pastWrong'

// The misses kept here are the learner's own past wrong answers: Study offers them back as options (kit/pastWrong.js).
registerPastWrongSource(GYM_FEATURE_ID, async (modeId) => (await loadMistakes(modeId))?.items || [])

export default {
  id: GYM_FEATURE_ID,
  practiceActivities: [{ id: 'gym', order: 10, icon: '💪', titleKey: 'gym_title', descKey: 'gym_desc', Screen: GymScreen, Badge: GymBadge }],
  on: {
    [EVENTS.CARD_GRADED]: (p, ctx) => {
      if (!p?.misses?.length) return
      configureGym({ isBlocked: () => !!ctx?.isDataSwitching?.() })
      updateMistakes(p.mode, (list) => addMisses(list, p))
    },
    // Misses from the other practice activities (Ebi Call, Legends, Scenes, Listen & Speak). Never its own workouts.
    [EVENTS.PRACTICE_MISSED]: (p, ctx) => {
      if (!p?.misses?.length || p.source === GYM_FEATURE_ID) return
      configureGym({ isBlocked: () => !!ctx?.isDataSwitching?.() })
      updateMistakes(p.mode, (list) => p.misses.reduce((l, m) => addMisses(l, { front: m.front, back: m.back, misses: [m] }), list))
    },
  },
}
