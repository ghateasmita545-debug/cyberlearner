/**
 * Level definitions for the CyberTech journey.
 * This file is the source of truth for level order, XP milestones, and rewards.
 *
 * XP alone never unlocks a level. Lesson + quiz completion is derived in
 * useProgressCore from completedLessonIds and completedQuizIds.
 */
export const levels = [
  {
    id: 'level-1',
    order: 1,
    title: 'Cyber Explorer',
    description: 'Begin your journey by learning what cybersecurity is and why it matters.',
    requiredXP: 0,
    xpReward: 100,
    milestoneXP: 100,
  },
  {
    id: 'level-2',
    order: 2,
    title: 'Internet Guardian',
    description: 'Understand how the internet works and the basics of staying safe online.',
    requiredXP: 100,
    xpReward: 150,
    milestoneXP: 250,
  },
  {
    id: 'level-3',
    order: 3,
    title: 'Network Defender',
    description: 'Discover how devices connect and how networks can be protected.',
    requiredXP: 250,
    xpReward: 200,
    milestoneXP: 450,
  },
  {
    id: 'level-4',
    order: 4,
    title: 'Security Apprentice',
    description: 'Learn common threats and the core habits of strong digital defense.',
    requiredXP: 450,
    xpReward: 250,
    milestoneXP: 700,
  },
]

export const levelStatusLabels = {
  locked: 'Locked',
  current: 'Current',
  completed: 'Completed',
}

export function getLevelById(levelId) {
  return levels.find((level) => level.id === levelId) || null
}

export function getNextLevel(levelId) {
  const level = getLevelById(levelId)
  if (!level) return levels[0] || null
  return levels.find((candidate) => candidate.order === level.order + 1) || null
}

export function getLevelMilestone(level) {
  if (!level) return 0
  if (Number.isFinite(level.milestoneXP)) return level.milestoneXP
  return (level.requiredXP || 0) + (level.xpReward || 0)
}
