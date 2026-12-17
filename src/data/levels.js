/**
 * Level definitions for the CyberTech journey.
 * This file is the source of truth for level map structure.
 * Expand with more levels as the syllabus is developed.
 */
export const levels = [
  {
    id: 'level-1',
    order: 1,
    title: 'Cyber Explorer',
    description: 'Begin your journey by learning what cybersecurity is and why it matters.',
    status: 'current', // 'locked' | 'current' | 'completed'
    xpReward: 100,
    requiredXP: 0,
  },
  {
    id: 'level-2',
    order: 2,
    title: 'Internet Guardian',
    description: 'Understand how the internet works and the basics of staying safe online.',
    status: 'locked',
    xpReward: 150,
    requiredXP: 100,
  },
  {
    id: 'level-3',
    order: 3,
    title: 'Network Defender',
    description: 'Discover how devices connect and how networks can be protected.',
    status: 'locked',
    xpReward: 200,
    requiredXP: 250,
  },
  {
    id: 'level-4',
    order: 4,
    title: 'Security Apprentice',
    description: 'Learn common threats and the core habits of strong digital defense.',
    status: 'locked',
    xpReward: 250,
    requiredXP: 450,
  },
]

export const levelStatusLabels = {
  locked: 'Locked',
  current: 'Current',
  completed: 'Completed',
}
