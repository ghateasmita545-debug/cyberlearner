import { useMemo } from 'react'
import { levels } from '../data/levels'
import { lessons, getLessonsByLevel } from '../data/lessons'
import { quizzes } from '../data/quizData'
import {
  getAccessoryById,
  getDragonColor,
  getMood,
  getStageName,
} from '../data/dragonData'
import { useAchievements } from './useAchievements'
import { useDragon } from './useDragon'
import { useProgress } from './useProgressCore'

function getCompanionStatusLine(moodId, journeyComplete) {
  if (journeyComplete) return 'Your Guardian has completed the beginner journey.'
  if (moodId === 'celebrating') return 'Your Cyber Dragon is celebrating your progress.'
  if (moodId === 'excited') return 'Your Cyber Dragon is excited for the next mission.'
  if (moodId === 'happy') return 'Your Cyber Dragon is happy with your progress.'
  if (moodId === 'thinking') return 'Your Cyber Dragon is thinking with you.'
  return 'Your Cyber Dragon is ready for the next mission.'
}

function buildRecentActivity({
  completedLessonIds,
  completedQuizIds,
  completedLevels,
  achievements,
}) {
  const events = []

  lessons.forEach((lesson, index) => {
    if (!completedLessonIds.includes(lesson.id)) return
    events.push({
      id: `lesson-${lesson.id}`,
      icon: '✓',
      title: `Completed ${lesson.title}`,
      detail: 'Lesson complete',
      rank: 10 + index,
    })
  })

  quizzes.forEach((quiz, index) => {
    if (!completedQuizIds.includes(quiz.id)) return
    events.push({
      id: `quiz-${quiz.id}`,
      icon: '✓',
      title: `Passed ${quiz.title}`,
      detail: 'Quiz checkpoint complete',
      rank: 100 + index,
    })
  })

  levels.forEach((level, index) => {
    if (!completedLevels.includes(level.id)) return
    events.push({
      id: `level-${level.id}`,
      icon: '✓',
      title: `Completed ${level.title}`,
      detail: `+${level.xpReward} XP earned`,
      rank: 200 + index,
    })
  })

  achievements
    .filter((achievement) => achievement.unlocked)
    .slice()
    .sort((a, b) => (b.unlockedAt ?? 0) - (a.unlockedAt ?? 0))
    .forEach((achievement, index) => {
      events.push({
        id: `achievement-${achievement.id}`,
        icon: achievement.icon,
        title: 'Achievement unlocked',
        detail: achievement.title,
        rank: 300 - index,
      })
    })

  return events.sort((a, b) => b.rank - a.rank).slice(0, 4)
}

/**
 * Derived view data for the Home dashboard.
 * It reads only from existing centralized progress, dragon, achievement state
 * and static lesson/quiz/level data. No Home-specific state is stored.
 */
export function useHomeDashboard() {
  const progress = useProgress()
  const { dragon } = useDragon()
  const achievementState = useAchievements()

  return useMemo(() => {
    const {
      xp,
      completedLessonIds,
      completedQuizIds,
      completedLevels,
      currentLevel,
      levelStates,
      milestoneXP,
      xpRemaining,
      rewardXP,
      allLevelsComplete,
    } = progress

    const { achievements, unlockedCount, totalAchievements } = achievementState
    const currentLevelState = levelStates.find((state) => state.id === currentLevel.id) || null
    const levelLessons = getLessonsByLevel(currentLevel.id)
    const lessonsCompleted = levelLessons.filter((lesson) =>
      completedLessonIds.includes(lesson.id),
    ).length
    const stageName = getStageName(dragon.stage)
    const moodInfo = getMood(dragon.mood)
    const colorInfo = getDragonColor(dragon.color)
    const activeAccessoryId = (dragon.accessories || []).find((id) => id !== 'none') || 'none'
    const accessoryInfo = getAccessoryById(activeAccessoryId)
    const unlockedAchievements = achievements
      .filter((achievement) => achievement.unlocked)
      .slice()
      .sort((a, b) => (b.unlockedAt ?? 0) - (a.unlockedAt ?? 0))

    return {
      journeyComplete: allLevelsComplete,
      continueTo: allLevelsComplete ? '/levels' : `/learn/${currentLevel.id}`,
      dragon: {
        name: dragon.name,
        stage: dragon.stage,
        stageName,
        mood: dragon.mood,
        moodLabel: moodInfo.label,
        color: dragon.color,
        colorName: colorInfo.name,
        accessories: dragon.accessories || [],
        accessoryName: accessoryInfo.name,
        statusLine: getCompanionStatusLine(dragon.mood, allLevelsComplete),
        levelsCompleted: dragon.progression?.levelsCompleted ?? completedLevels.length,
      },
      currentLevel: {
        id: currentLevel.id,
        order: currentLevel.order,
        title: currentLevel.title,
        lessonsCompleted,
        lessonsTotal: levelLessons.length,
        quizComplete: Boolean(currentLevelState?.quizComplete),
        complete: Boolean(currentLevelState?.complete),
      },
      xp: {
        total: xp,
        milestone: milestoneXP,
        remaining: xpRemaining,
        reward: rewardXP,
        complete: allLevelsComplete,
        progressValue: Math.min(xp, milestoneXP),
      },
      progress: {
        levelsCompleted: completedLevels.length,
        levelsTotal: levels.length,
        lessonsCompleted: completedLessonIds.length,
        lessonsTotal: lessons.length,
        quizzesCompleted: completedQuizIds.length,
        quizzesTotal: quizzes.length,
      },
      achievements: {
        unlockedCount,
        total: totalAchievements,
        icons: unlockedAchievements.slice(0, 5).map((achievement) => ({
          id: achievement.id,
          icon: achievement.icon,
          title: achievement.title,
        })),
      },
      recentActivity: buildRecentActivity({
        completedLessonIds,
        completedQuizIds,
        completedLevels,
        achievements,
      }),
    }
  }, [progress, dragon, achievementState])
}
