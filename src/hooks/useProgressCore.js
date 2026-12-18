import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getLevelMilestone, levels } from '../data/levels.js'
import { getLessonsByLevel } from '../data/lessons.js'
import { quizzes } from '../data/quizData.js'
import { STORAGE_KEYS } from '../utils/storageKeys.js'

export const ProgressContext = createContext(null)

const initialProgress = {
  xp: 0,
  completedQuestionIds: [],
  completedLessonIds: [],
  completedQuizIds: [],
  seenLevelCompletionIds: [],
  seenLevelCelebrationIds: [],
  seenLevelUnlockIds: ['level-1'],
}

function readStoredProgress() {
  if (typeof window === 'undefined') return initialProgress
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.XP)
    if (stored === null) return initialProgress
    const parsed = JSON.parse(stored)

    const completedQuestionIds = Array.isArray(parsed?.completedQuestionIds)
      ? parsed.completedQuestionIds
      : []
    const completedQuizIds = Array.isArray(parsed?.completedQuizIds) ? parsed.completedQuizIds : []

    // Migrate progress saved before quiz completion was tracked explicitly.
    for (const quiz of quizzes) {
      const allAnswered = quiz.questions.every((question) =>
        completedQuestionIds.includes(question.id),
      )
      if (allAnswered && !completedQuizIds.includes(quiz.id)) completedQuizIds.push(quiz.id)
    }

    const restored = {
      xp: Number.isFinite(parsed?.xp) ? parsed.xp : 0,
      completedQuestionIds,
      completedLessonIds: Array.isArray(parsed?.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      completedQuizIds,
      seenLevelCompletionIds: Array.isArray(parsed?.seenLevelCompletionIds)
        ? parsed.seenLevelCompletionIds.filter((id) => typeof id === 'string')
        : [],
      seenLevelCelebrationIds: Array.isArray(parsed?.seenLevelCelebrationIds)
        ? parsed.seenLevelCelebrationIds.filter((id) => typeof id === 'string')
        : [],
      seenLevelUnlockIds: Array.isArray(parsed?.seenLevelUnlockIds)
        ? parsed.seenLevelUnlockIds.filter((id) => typeof id === 'string')
        : [],
    }

    // Migrate older saves so existing completions/unlocks do not replay feedback.
    if (!Array.isArray(parsed?.seenLevelCelebrationIds)) {
      restored.seenLevelCelebrationIds = [...restored.seenLevelCompletionIds]
    }
    if (!Array.isArray(parsed?.seenLevelUnlockIds)) {
      restored.seenLevelUnlockIds = [
        ...new Set([
          'level-1',
          ...deriveProgressState(restored).levelStates
            .filter((state) => state.unlocked)
            .map((state) => state.id),
        ]),
      ]
    }

    return restored
  } catch {
    return initialProgress
  }
}

function isLevelLessonComplete(level, completedLessonIds) {
  const levelLessons = getLessonsByLevel(level.id)
  return levelLessons.length > 0 && levelLessons.every((lesson) => completedLessonIds.includes(lesson.id))
}

function isLevelQuizComplete(level, completedQuestionIds, completedQuizIds) {
  const quiz = quizzes.find((candidate) => candidate.levelId === level.id)
  if (!quiz) return false
  const allAnswered = quiz.questions.every((question) =>
    completedQuestionIds.includes(question.id),
  )
  return completedQuizIds.includes(quiz.id) || allAnswered
}

/**
 * Completion is derived from learning actions only. XP is a reward signal and
 * must never unlock a level by itself.
 */
export function deriveProgressState(progress) {
  const completionDetails = levels.map((level) => {
    const lessonsComplete = isLevelLessonComplete(level, progress.completedLessonIds)
    const quizComplete = isLevelQuizComplete(
      level,
      progress.completedQuestionIds,
      progress.completedQuizIds,
    )
    return {
      level,
      lessonsComplete,
      quizComplete,
      complete: lessonsComplete && quizComplete,
    }
  })

  const completedLevels = completionDetails
    .filter((detail) => detail.complete)
    .map((detail) => detail.level.id)

  const firstIncomplete = completionDetails.find((detail) => !detail.complete)
  const allLevelsComplete = !firstIncomplete
  const currentLevel = firstIncomplete?.level || levels[levels.length - 1]
  const currentIndex = levels.findIndex((level) => level.id === currentLevel.id)

  const levelStates = completionDetails.map((detail, index) => ({
    ...detail.level,
    status: detail.complete
      ? 'completed'
      : detail.level.id === currentLevel.id && !allLevelsComplete
        ? 'current'
        : 'locked',
    unlocked: detail.complete || index <= currentIndex,
    lessonsComplete: detail.lessonsComplete,
    quizComplete: detail.quizComplete,
    complete: detail.complete,
  }))

  const milestoneXP = getLevelMilestone(currentLevel)
  const xpRemaining = Math.max(0, milestoneXP - progress.xp)

  return {
    ...progress,
    currentLevel,
    completedLevels,
    levelStates,
    levelNumber: allLevelsComplete ? levels.length : currentLevel.order,
    milestoneXP,
    xpToNext: milestoneXP,
    xpRemaining,
    rewardXP: currentLevel.xpReward,
    allLevelsComplete,
    isLevelComplete: allLevelsComplete,
    lastCompletedLevelId: completedLevels[completedLevels.length - 1] || null,
    progressionSignal: {
      levelsCompleted: completedLevels.length,
      currentLevelId: currentLevel.id,
      lastCompletedLevelId: completedLevels[completedLevels.length - 1] || null,
      allLevelsComplete,
    },
    getLevelState: (levelId) => levelStates.find((state) => state.id === levelId) || null,
    isLevelUnlocked: (levelId) => Boolean(levelStates.find((state) => state.id === levelId)?.unlocked),
  }
}

export function awardCorrectAnswerToProgress(progress, questionId, xpReward) {
  if (progress.completedQuestionIds.includes(questionId)) return progress
  return {
    ...progress,
    xp: progress.xp + xpReward,
    completedQuestionIds: [...progress.completedQuestionIds, questionId],
  }
}

export function useProgressState() {
  const [progress, setProgress] = useState(readStoredProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.XP, JSON.stringify(progress))
    } catch {
      // Ignore storage errors (private mode / quota).
    }
  }, [progress])

  const awardCorrectAnswer = useCallback((questionId, xpReward) => {
    setProgress((current) => awardCorrectAnswerToProgress(current, questionId, xpReward))
  }, [])

  const completeLesson = useCallback((lessonId) => {
    setProgress((current) => {
      if (current.completedLessonIds.includes(lessonId)) return current
      return {
        ...current,
        completedLessonIds: [...current.completedLessonIds, lessonId],
      }
    })
  }, [])

  const completeQuiz = useCallback((quizId) => {
    setProgress((current) => {
      if (current.completedQuizIds.includes(quizId)) return current
      return {
        ...current,
        completedQuizIds: [...current.completedQuizIds, quizId],
      }
    })
  }, [])

  const markLevelCompletionSeen = useCallback((levelId) => {
    setProgress((current) => {
      if (!levelId || current.seenLevelCompletionIds.includes(levelId)) return current
      return {
        ...current,
        seenLevelCompletionIds: [...current.seenLevelCompletionIds, levelId],
      }
    })
  }, [])

  const markLevelCelebrationSeen = useCallback((levelId) => {
    setProgress((current) => {
      if (!levelId || current.seenLevelCelebrationIds.includes(levelId)) return current
      return {
        ...current,
        seenLevelCelebrationIds: [...current.seenLevelCelebrationIds, levelId],
      }
    })
  }, [])

  const markLevelUnlockSeen = useCallback((levelId) => {
    setProgress((current) => {
      if (!levelId || current.seenLevelUnlockIds.includes(levelId)) return current
      return {
        ...current,
        seenLevelUnlockIds: [...current.seenLevelUnlockIds, levelId],
      }
    })
  }, [])

  return useMemo(
    () => ({
      ...deriveProgressState(progress),
      awardCorrectAnswer,
      completeLesson,
      completeQuiz,
      markLevelCompletionSeen,
      markLevelCelebrationSeen,
      markLevelUnlockSeen,
    }),
    [
      progress,
      awardCorrectAnswer,
      completeLesson,
      completeQuiz,
      markLevelCompletionSeen,
      markLevelCelebrationSeen,
      markLevelUnlockSeen,
    ],
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside ProgressProvider')
  return context
}
