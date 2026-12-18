/**
 * Level definitions for the CyberTech journey.
 * This file is the source of truth for level order, tiers, XP milestones, and rewards.
 *
 * XP alone never unlocks a level. Lesson + quiz completion is derived in
 * useProgressCore from completedLessonIds and completedQuizIds.
 *
 * Stable level IDs (level-1 ... level-16) keep existing localStorage progress
 * compatible. Levels 5-16 are roadmap entries only: they have no lessons or
 * quizzes yet, so they stay locked until their preceding level is completed.
 */

export const tiers = [
  {
    id: 'tier-1',
    order: 1,
    name: 'Foundation',
    label: 'Tier 1 — Foundation',
    range: 'Levels 1–4',
    dragonStage: 'baby',
    dragonLabel: 'Egg → Baby',
  },
  {
    id: 'tier-2',
    order: 2,
    name: 'Core Security',
    label: 'Tier 2 — Core Security',
    range: 'Levels 5–8',
    dragonStage: 'teen',
    dragonLabel: 'Teen',
  },
  {
    id: 'tier-3',
    order: 3,
    name: 'Applied',
    label: 'Tier 3 — Applied',
    range: 'Levels 9–12',
    dragonStage: 'adult',
    dragonLabel: 'Adult',
  },
  {
    id: 'tier-4',
    order: 4,
    name: 'Advanced',
    label: 'Tier 4 — Advanced',
    range: 'Levels 13–16',
    dragonStage: 'guardian',
    dragonLabel: 'Guardian',
  },
]

export const levels = [
  {
    id: 'level-1',
    order: 1,
    tierId: 'tier-1',
    title: 'Computer & Internet',
    description: 'IP, DNS, HTTP/HTTPS and how the web works.',
    requiredXP: 0,
    xpReward: 100,
    milestoneXP: 100,
    dragonStage: 'egg',
  },
  {
    id: 'level-2',
    order: 2,
    tierId: 'tier-1',
    title: 'Stay Safe',
    description: 'Passwords, MFA, phishing, scams and privacy.',
    requiredXP: 100,
    xpReward: 150,
    milestoneXP: 250,
    dragonStage: 'baby',
  },
  {
    id: 'level-3',
    order: 3,
    tierId: 'tier-1',
    title: 'Networking',
    description: 'TCP/IP, ports, DHCP, subnetting, firewalls and VPNs.',
    requiredXP: 250,
    xpReward: 200,
    milestoneXP: 450,
    dragonStage: 'baby',
  },
  {
    id: 'level-4',
    order: 4,
    tierId: 'tier-1',
    title: 'Linux & Windows',
    description: 'Commands, permissions, processes, logs and Active Directory basics.',
    requiredXP: 450,
    xpReward: 250,
    milestoneXP: 700,
    dragonStage: 'baby',
  },
  {
    id: 'level-5',
    order: 5,
    tierId: 'tier-2',
    title: 'Security Principles',
    description: 'Core security principles and defensive thinking.',
    requiredXP: 700,
    xpReward: 300,
    milestoneXP: 1000,
    dragonStage: 'teen',
  },
  {
    id: 'level-6',
    order: 6,
    tierId: 'tier-2',
    title: 'Cryptography',
    description: 'Encryption, hashing and secure communication basics.',
    requiredXP: 1000,
    xpReward: 350,
    milestoneXP: 1350,
    dragonStage: 'teen',
  },
  {
    id: 'level-7',
    order: 7,
    tierId: 'tier-2',
    title: 'Threats & Attacks',
    description: 'Common attack types and how they work.',
    requiredXP: 1350,
    xpReward: 400,
    milestoneXP: 1750,
    dragonStage: 'teen',
  },
  {
    id: 'level-8',
    order: 8,
    tierId: 'tier-2',
    title: 'Defence',
    description: 'Layered defensive controls and monitoring.',
    requiredXP: 1750,
    xpReward: 450,
    milestoneXP: 2200,
    dragonStage: 'teen',
  },
  {
    id: 'level-9',
    order: 9,
    tierId: 'tier-3',
    title: 'Web & App Security',
    description: 'Common web and application security risks.',
    requiredXP: 2200,
    xpReward: 500,
    milestoneXP: 2700,
    dragonStage: 'adult',
  },
  {
    id: 'level-10',
    order: 10,
    tierId: 'tier-3',
    title: 'SOC & Incident Response',
    description: 'Monitoring, triage and incident handling basics.',
    requiredXP: 2700,
    xpReward: 550,
    milestoneXP: 3250,
    dragonStage: 'adult',
  },
  {
    id: 'level-11',
    order: 11,
    tierId: 'tier-3',
    title: 'Ethical Hacking Basics',
    description: 'Authorised, legal security testing foundations.',
    requiredXP: 3250,
    xpReward: 600,
    milestoneXP: 3850,
    dragonStage: 'adult',
  },
  {
    id: 'level-12',
    order: 12,
    tierId: 'tier-3',
    title: 'Python for Security',
    description: 'Using Python for simple security tasks.',
    requiredXP: 3850,
    xpReward: 650,
    milestoneXP: 4500,
    dragonStage: 'adult',
  },
  {
    id: 'level-13',
    order: 13,
    tierId: 'tier-4',
    title: 'Cloud Security',
    description: 'Shared responsibility and cloud protections.',
    requiredXP: 4500,
    xpReward: 700,
    milestoneXP: 5200,
    dragonStage: 'guardian',
  },
  {
    id: 'level-14',
    order: 14,
    tierId: 'tier-4',
    title: 'Malware & Forensics',
    description: 'Malware basics and introductory digital forensics.',
    requiredXP: 5200,
    xpReward: 750,
    milestoneXP: 5950,
    dragonStage: 'guardian',
  },
  {
    id: 'level-15',
    order: 15,
    tierId: 'tier-4',
    title: 'AI Security',
    description: 'AI risks, prompts and data protection.',
    requiredXP: 5950,
    xpReward: 800,
    milestoneXP: 6750,
    dragonStage: 'guardian',
  },
  {
    id: 'level-16',
    order: 16,
    tierId: 'tier-4',
    title: 'GRC, Privacy & Career',
    description: 'Governance, risk, compliance, privacy and careers.',
    requiredXP: 6750,
    xpReward: 850,
    milestoneXP: 7600,
    dragonStage: 'guardian',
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

export function getTierById(tierId) {
  return tiers.find((tier) => tier.id === tierId) || null
}

export function getTierForLevel(level) {
  if (!level) return null
  return getTierById(level.tierId)
}

export function getLevelsForTier(tierId) {
  return levels.filter((level) => level.tierId === tierId)
}
