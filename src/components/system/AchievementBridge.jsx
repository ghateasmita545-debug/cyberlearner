import { useEffect, useRef } from 'react'
import { ACHIEVEMENTS, isAchievementUnlocked } from '../../data/achievements'
import { useAchievements } from '../../hooks/useAchievements'
import { useDragon } from '../../hooks/useDragon'
import { useProgress } from '../../hooks/useProgressCore'

/**
 * AchievementBridge
 * -----------------
 * Evaluates the static achievement conditions against the existing progress
 * state. Unlocks are persisted by the achievement state; toasts are queued for
 * live unlocks only so saved progress never replays notifications.
 */
function AchievementBridge() {
  const { achievements, unlockAchievement, queueAchievementToast } = useAchievements()
  const {
    completedLessonIds,
    completedQuizIds,
    completedLevels,
    allLevelsComplete,
  } = useProgress()
  const { setMood } = useDragon()
  const signatureRef = useRef(null)
  const moodTimerRef = useRef(null)

  useEffect(
    () => () => {
      if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current)
    },
    [],
  )

  useEffect(() => {
    const progressContext = {
      completedLessonIds,
      completedQuizIds,
      completedLevels,
      allLevelsComplete,
    }
    const signature = [
      completedLessonIds.join(','),
      completedQuizIds.join(','),
      completedLevels.join(','),
      allLevelsComplete ? 'done' : 'active',
    ].join('::')

    const unlockedIds = new Set(
      achievements.filter((achievement) => achievement.unlocked).map((achievement) => achievement.id),
    )
    const satisfied = ACHIEVEMENTS.filter(
      (achievement) =>
        !unlockedIds.has(achievement.id) && isAchievementUnlocked(achievement, progressContext),
    )

    // First sync (including StrictMode's second setup) restores old progress
    // silently instead of replaying unlock feedback.
    if (signatureRef.current === null) {
      signatureRef.current = signature
      satisfied.forEach((achievement) => unlockAchievement(achievement.id))
      return
    }

    if (signatureRef.current === signature || satisfied.length === 0) return
    signatureRef.current = signature

    satisfied.forEach((achievement) => {
      unlockAchievement(achievement.id)
      queueAchievementToast(achievement.id)
    })

    setMood('celebrating')
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current)
    moodTimerRef.current = window.setTimeout(() => setMood('idle'), 2400)
  }, [
    achievements,
    completedLessonIds,
    completedQuizIds,
    completedLevels,
    allLevelsComplete,
    unlockAchievement,
    queueAchievementToast,
    setMood,
  ])

  return null
}

export default AchievementBridge
