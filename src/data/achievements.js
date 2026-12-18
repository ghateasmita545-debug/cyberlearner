/**
 * Achievement definitions for the CyberTech journey.
 *
 * unlockCondition values are evaluated from the existing centralized progress
 * state. No backend, account, or external event data is needed.
 */
export const ACHIEVEMENTS = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Complete your first cybersecurity lesson.',
    icon: '🚀',
    unlockCondition: { type: 'lessonCount', value: 1 },
  },
  {
    id: 'quiz-rookie',
    title: 'Quiz Rookie',
    description: 'Successfully complete your first quiz.',
    icon: '📝',
    unlockCondition: { type: 'quizCount', value: 1 },
  },
  {
    id: 'cyber-explorer',
    title: 'Cyber Explorer',
    description: 'Complete Level 1.',
    icon: '🧭',
    unlockCondition: { type: 'levelCompleted', levelId: 'level-1' },
  },
  {
    id: 'internet-guardian',
    title: 'Internet Guardian',
    description: 'Complete Level 2.',
    icon: '🌐',
    unlockCondition: { type: 'levelCompleted', levelId: 'level-2' },
  },
  {
    id: 'network-defender',
    title: 'Network Defender',
    description: 'Complete Level 3.',
    icon: '🛡️',
    unlockCondition: { type: 'levelCompleted', levelId: 'level-3' },
  },
  {
    id: 'security-apprentice',
    title: 'Security Apprentice',
    description: 'Complete Level 4.',
    icon: '🎓',
    unlockCondition: { type: 'levelCompleted', levelId: 'level-4' },
  },
  {
    id: 'cybertech-guardian',
    title: 'CyberTech Guardian',
    description: 'Complete the entire beginner CyberTech journey.',
    icon: '🏆',
    unlockCondition: { type: 'allLevelsComplete', value: true },
  },
]

export function isAchievementUnlocked(achievement, progressContext = {}) {
  const condition = achievement.unlockCondition || {}
  const completedLessonIds = progressContext.completedLessonIds || []
  const completedQuizIds = progressContext.completedQuizIds || []
  const completedLevels = progressContext.completedLevels || []

  switch (condition.type) {
    case 'lessonCount':
      return completedLessonIds.length >= (condition.value ?? 1)
    case 'quizCount':
      return completedQuizIds.length >= (condition.value ?? 1)
    case 'levelCompleted':
      return completedLevels.includes(condition.levelId)
    case 'allLevelsComplete':
      return Boolean(progressContext.allLevelsComplete)
    default:
      return false
  }
}

export function getAchievementById(id) {
  return ACHIEVEMENTS.find((achievement) => achievement.id === id) || null
}
