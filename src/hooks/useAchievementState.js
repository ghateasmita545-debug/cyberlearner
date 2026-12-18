import { useCallback, useEffect, useMemo, useState } from 'react'
import { ACHIEVEMENTS } from '../data/achievements'
import { STORAGE_KEYS } from '../utils/storageKeys'

const initialAchievementState = { unlocked: {} }

function readStoredAchievements() {
  if (typeof window === 'undefined') return initialAchievementState
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS)
    if (!stored) return initialAchievementState
    const parsed = JSON.parse(stored)

    // Support a simple id array if a prior build ever stored one.
    if (Array.isArray(parsed)) {
      return {
        unlocked: parsed.reduce((result, id) => {
          if (typeof id === 'string') result[id] = { unlocked: true }
          return result
        }, {}),
      }
    }

    const unlocked = parsed?.unlocked
    if (!unlocked || typeof unlocked !== 'object') return initialAchievementState

    return {
      unlocked: Object.keys(unlocked).reduce((result, id) => {
        const entry = unlocked[id]
        if (entry?.unlocked) {
          result[id] = {
            unlocked: true,
            unlockedAt: typeof entry.unlockedAt === 'number' ? entry.unlockedAt : null,
          }
        }
        return result
      }, {}),
    }
  } catch {
    return initialAchievementState
  }
}

export function useAchievementState() {
  const [state, setState] = useState(readStoredAchievements)
  const [pendingToastIds, setPendingToastIds] = useState([])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(state))
    } catch {
      // Ignore storage errors (private mode / quota).
    }
  }, [state])

  const unlockAchievement = useCallback((id) => {
    if (!id) return
    setState((current) => {
      if (current.unlocked[id]?.unlocked) return current
      return {
        unlocked: {
          ...current.unlocked,
          [id]: { unlocked: true, unlockedAt: Date.now() },
        },
      }
    })
  }, [])

  const queueAchievementToast = useCallback((id) => {
    if (!id) return
    setPendingToastIds((current) => (current.includes(id) ? current : [...current, id]))
  }, [])

  const dismissAchievementToast = useCallback(() => {
    setPendingToastIds((current) => current.slice(1))
  }, [])

  const achievements = useMemo(
    () =>
      ACHIEVEMENTS.map((achievement) => {
        const saved = state.unlocked[achievement.id]
        return {
          ...achievement,
          unlocked: Boolean(saved?.unlocked),
          unlockedAt: typeof saved?.unlockedAt === 'number' ? saved.unlockedAt : null,
        }
      }),
    [state],
  )

  const unlockedCount = achievements.filter((achievement) => achievement.unlocked).length
  const pendingAchievementId = pendingToastIds[0] || null

  return useMemo(
    () => ({
      achievements,
      unlockedCount,
      totalAchievements: ACHIEVEMENTS.length,
      pendingAchievementId,
      unlockAchievement,
      queueAchievementToast,
      dismissAchievementToast,
    }),
    [
      achievements,
      unlockedCount,
      pendingAchievementId,
      unlockAchievement,
      queueAchievementToast,
      dismissAchievementToast,
    ],
  )
}
