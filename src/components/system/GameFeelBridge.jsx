import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LevelCompleteModal from '../game/LevelCompleteModal'
import UnlockNotification from '../game/UnlockNotification'
import { getLevelById, getNextLevel } from '../../data/levels'
import { useDragon } from '../../hooks/useDragon'
import { useProgress } from '../../hooks/useProgressCore'

/**
 * GameFeelBridge
 * --------------
 * Presents one-time completion and unlock feedback from existing progression
 * state. "Seen" markers live in the same cybertech_xp record, so refreshing
 * never replays a celebration or unlock notification.
 */
function GameFeelBridge() {
  const navigate = useNavigate()
  const { setMood } = useDragon()
  const {
    completedLevels,
    levelStates,
    seenLevelCelebrationIds,
    seenLevelUnlockIds,
    markLevelCelebrationSeen,
    markLevelUnlockSeen,
  } = useProgress()

  const [activeCompletionId, setActiveCompletionId] = useState(null)
  const [pendingUnlockId, setPendingUnlockId] = useState(null)
  const [activeUnlockId, setActiveUnlockId] = useState(null)
  const signatureRef = useRef(null)

  useEffect(() => {
    const signature = [
      completedLevels.join(','),
      levelStates
        .map((level) => `${level.id}:${level.unlocked ? 'u' : 'l'}:${level.complete ? 'c' : 'a'}`)
        .join('|'),
    ].join('::')

    if (signatureRef.current === null) {
      signatureRef.current = signature
      // Existing saves are already "seen"; never replay their feedback.
      completedLevels.forEach((id) => markLevelCelebrationSeen(id))
      levelStates.filter((level) => level.unlocked).forEach((level) => markLevelUnlockSeen(level.id))
      return
    }

    if (signatureRef.current === signature) return
    signatureRef.current = signature

    const seenCelebration = new Set(seenLevelCelebrationIds || [])
    const newlyCompletedId = [...completedLevels]
      .reverse()
      .find((id) => !seenCelebration.has(id))

    if (newlyCompletedId) {
      setActiveCompletionId(newlyCompletedId)
      markLevelCelebrationSeen(newlyCompletedId)
      setMood('celebrating')
    }

    const seenUnlock = new Set(seenLevelUnlockIds || [])
    const newlyUnlocked = levelStates.find(
      (level) => level.unlocked && level.order > 1 && !seenUnlock.has(level.id),
    )

    if (newlyUnlocked) {
      setPendingUnlockId(newlyUnlocked.id)
      markLevelUnlockSeen(newlyUnlocked.id)
    }
  }, [
    completedLevels,
    levelStates,
    seenLevelCelebrationIds,
    seenLevelUnlockIds,
    markLevelCelebrationSeen,
    markLevelUnlockSeen,
    setMood,
  ])

  useEffect(() => {
    if (activeCompletionId || !pendingUnlockId) return
    setActiveUnlockId(pendingUnlockId)
    setPendingUnlockId(null)
  }, [activeCompletionId, pendingUnlockId])

  const completionLevel = activeCompletionId ? getLevelById(activeCompletionId) : null
  const unlockLevel = activeUnlockId ? getLevelById(activeUnlockId) : null

  return (
    <>
      {completionLevel && (
        <LevelCompleteModal
          level={completionLevel}
          nextLevel={getNextLevel(completionLevel.id)}
          onClose={() => setActiveCompletionId(null)}
        />
      )}
      {unlockLevel && (
        <UnlockNotification
          level={unlockLevel}
          onContinue={() => {
            setActiveUnlockId(null)
            navigate(`/learn/${unlockLevel.id}`)
          }}
          onClose={() => setActiveUnlockId(null)}
        />
      )}
    </>
  )
}

export default GameFeelBridge
