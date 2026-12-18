import { useEffect, useRef } from 'react'
import { getDragonStageForCompletedLevels } from '../../data/dragonData'
import { useDragon } from '../../hooks/useDragon'
import { useProgress } from '../../hooks/useProgressCore'

/**
 * ProgressionBridge
 * -----------------
 * Keeps the dragon companion connected to real gameplay progression.
 * - Syncs progression signals to dragon state (persisted via dragon storage).
 * - Updates dragonStage from completed levels (gameplay source of truth).
 * - Triggers celebrating/excited when a level is completed and next unlocks.
 * - Queues a one-time evolution celebration when a new stage is reached.
 */
function ProgressionBridge() {
  const { progressionSignal } = useProgress()
  const { dragon, updateDragon, setMood } = useDragon()
  const previous = useRef(null)

  const signature = [
    progressionSignal.levelsCompleted,
    progressionSignal.currentLevelId,
    progressionSignal.allLevelsComplete ? 'done' : 'active',
  ].join(':')

  useEffect(() => {
    const nextStage = getDragonStageForCompletedLevels(progressionSignal.levelsCompleted)
    const previousLevelsCompleted = previous.current?.levelsCompleted ?? null
    const isFirstSync = previous.current === null
    const leveledUp =
      previousLevelsCompleted !== null &&
      progressionSignal.levelsCompleted > previousLevelsCompleted

    previous.current = {
      signature,
      levelsCompleted: progressionSignal.levelsCompleted,
    }

    const updates = {
      stage: nextStage,
      progression: progressionSignal,
    }

    // Queue evolution celebration only for an actual new stage unlock.
    if (leveledUp) {
      const celebrated = Array.isArray(dragon.celebratedStages) ? dragon.celebratedStages : []
      if (!celebrated.includes(nextStage) && dragon.pendingEvolutionStage !== nextStage) {
        updates.pendingEvolutionStage = nextStage
      }
    }

    // Always keep dragon stage/progression aligned with real progress.
    updateDragon(updates)

    if (isFirstSync) return undefined

    if (leveledUp) {
      // Level completed -> celebrate, then next level unlocked -> excited.
      setMood('celebrating')
      const timer = window.setTimeout(() => {
        setMood('excited')
      }, 1800)
      return () => window.clearTimeout(timer)
    }

    return undefined
  }, [signature, progressionSignal, dragon.celebratedStages, dragon.pendingEvolutionStage, updateDragon, setMood])

  return null
}

export default ProgressionBridge
