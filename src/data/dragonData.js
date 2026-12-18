/**
 * Cyber Dragon data.
 * Stage and mood systems are visual foundations only.
 * Evolution unlock logic is intentionally not implemented yet.
 */

export const DRAGON_STAGES = [
  {
    id: 'egg',
    name: 'Egg',
    order: 0,
    requiredXP: 0,
    description: 'A very cute cyber egg with tiny glowing circuits.',
  },
  {
    id: 'baby',
    name: 'Baby',
    order: 1,
    requiredXP: 0,
    description: 'A small, chubby companion with big eyes and tiny wings.',
  },
  {
    id: 'teen',
    name: 'Teen',
    order: 2,
    requiredXP: 250,
    description: 'Still adorable, a little more confident and cyber-aware.',
  },
  {
    id: 'adult',
    name: 'Adult',
    order: 3,
    requiredXP: 1100,
    description: 'A focused adult cyber companion with balanced features.',
  },
  {
    id: 'guardian',
    name: 'Guardian',
    order: 4,
    requiredXP: 2200,
    description: 'A mature but still cute cyber guardian with advanced details.',
  },
]

/**
 * Visual scaling metadata used by CyberDragonArt.
 * This keeps the same character recognizable across stages.
 */
export const DRAGON_STAGE_VISUALS = {
  egg: {
    bodyScale: 0.95,
    wingScale: 0,
    headScale: 1,
    hornScale: 0,
    circuitOpacity: 0.4,
    markingOpacity: 0.35,
    badgeScale: 0.8,
    shieldDetail: 'mini',
  },
  baby: {
    bodyScale: 0.92,
    wingScale: 0.52,
    headScale: 1.08,
    hornScale: 0.7,
    circuitOpacity: 0.42,
    markingOpacity: 0.4,
    badgeScale: 0.9,
    shieldDetail: 'small',
  },
  teen: {
    bodyScale: 1.02,
    wingScale: 0.88,
    headScale: 1,
    hornScale: 1,
    circuitOpacity: 0.68,
    markingOpacity: 0.72,
    badgeScale: 1,
    shieldDetail: 'medium',
  },
  adult: {
    bodyScale: 1.06,
    wingScale: 0.96,
    headScale: 1,
    hornScale: 1.08,
    circuitOpacity: 0.78,
    markingOpacity: 0.82,
    badgeScale: 1.05,
    shieldDetail: 'medium',
  },
  guardian: {
    bodyScale: 1.1,
    wingScale: 1.08,
    headScale: 1.02,
    hornScale: 1.18,
    circuitOpacity: 0.86,
    markingOpacity: 0.95,
    badgeScale: 1.1,
    shieldDetail: 'full',
  },
}

export const DEFAULT_DRAGON = {
  name: 'Nova',
  stage: 'egg',
  color: 'steel-blue',
  accessories: [],
  mood: 'idle',
  celebratedStages: ['egg'],
  pendingEvolutionStage: null,
  progression: {
    levelsCompleted: 0,
    currentLevelId: 'level-1',
    lastCompletedLevelId: null,
    allLevelsComplete: false,
  },
}

export const DRAGON_COLORS = {
  'cyber-blue': {
    id: 'cyber-blue',
    name: 'Cyber Blue',
    swatch: '#355C8C',
    bodyLight: '#355C8C',
    bodyMid: '#1B3458',
    bodyDark: '#0C1B32',
    wingLight: '#3C679B',
    wingDark: '#152B49',
    accent: '#5AB0FF',
    secondary: '#E05A47',
  },
  'midnight-blue': {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    swatch: '#223A63',
    bodyLight: '#2A4672',
    bodyMid: '#162848',
    bodyDark: '#091425',
    wingLight: '#34527F',
    wingDark: '#12213D',
    accent: '#7CC0FF',
    secondary: '#E05A47',
  },
  purple: {
    id: 'purple',
    name: 'Purple',
    swatch: '#6A5CA8',
    bodyLight: '#6A5CA8',
    bodyMid: '#3A3268',
    bodyDark: '#1A1638',
    wingLight: '#7E70BE',
    wingDark: '#2C2656',
    accent: '#C4B5FD',
    secondary: '#E05A47',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#2F7A62',
    bodyLight: '#3A8B72',
    bodyMid: '#1E5A4A',
    bodyDark: '#102F28',
    wingLight: '#4BA688',
    wingDark: '#1A4A3D',
    accent: '#6EE7B7',
    secondary: '#E07A5F',
  },
  red: {
    id: 'red',
    name: 'Red',
    swatch: '#A45555',
    bodyLight: '#A45555',
    bodyMid: '#6A3035',
    bodyDark: '#35171A',
    wingLight: '#BC6A6A',
    wingDark: '#4E2328',
    accent: '#FCA5A5',
    secondary: '#FFB4A2',
  },
}

// Backward-compatible aliases for previously saved dragons.
DRAGON_COLORS['steel-blue'] = DRAGON_COLORS['cyber-blue']
DRAGON_COLORS['cyber-cyan'] = DRAGON_COLORS['midnight-blue']
DRAGON_COLORS['violet-core'] = DRAGON_COLORS.purple
DRAGON_COLORS['ember-red'] = DRAGON_COLORS.red

export const DRAGON_COLOR_OPTIONS = ['cyber-blue', 'midnight-blue', 'purple', 'emerald', 'red'].map(
  (id) => DRAGON_COLORS[id],
)

export const DRAGON_ACCESSORIES = [
  {
    id: 'none',
    name: 'Basic',
    description: 'No accessory equipped.',
    unlockLevelsCompleted: 0,
    unlockLabel: 'Always available',
  },
  {
    id: 'cyber-shield',
    name: 'Cyber Shield',
    description: 'A digital shield badge for your guardian.',
    unlockLevelsCompleted: 1,
    unlockLabel: 'Unlock at Level 2',
  },
  {
    id: 'neon-horns',
    name: 'Neon Horns',
    description: 'Bright cyber horn accents.',
    unlockLevelsCompleted: 2,
    unlockLabel: 'Unlock at Level 3',
  },
  {
    id: 'tech-wings',
    name: 'Tech Wings',
    description: 'Extra cyber wing plating.',
    unlockLevelsCompleted: 3,
    unlockLabel: 'Unlock at Level 4',
  },
  {
    id: 'guardian-core',
    name: 'Guardian Core',
    description: 'A glowing core for advanced guardians.',
    unlockLevelsCompleted: 3,
    unlockLabel: 'Unlock at Level 4',
  },
]

export const DRAGON_MOODS = {
  idle: {
    id: 'idle',
    label: 'Idle',
    text: 'Your Cyber Dragon is ready to learn with you.',
    expression: 'soft-smile',
    motion: 'idle',
    overlay: 'none',
  },
  happy: {
    id: 'happy',
    label: 'Happy',
    text: 'Great answer! Your dragon is happy with your progress.',
    expression: 'happy-smile',
    motion: 'happy',
    overlay: 'sparkle',
  },
  thinking: {
    id: 'thinking',
    label: 'Thinking',
    text: 'Almost there. Your dragon is thinking with you.',
    expression: 'thinking',
    motion: 'thinking',
    overlay: 'question',
  },
  celebrating: {
    id: 'celebrating',
    label: 'Celebrating',
    text: 'Level complete! Your dragon is celebrating your win.',
    expression: 'celebrate-smile',
    motion: 'celebrating',
    overlay: 'celebrate',
  },
  excited: {
    id: 'excited',
    label: 'Excited',
    text: 'A new level is unlocked. Your dragon is excited for the next challenge!',
    expression: 'bright-smile',
    motion: 'excited',
    overlay: 'sparkle',
  },
}

export function getStageById(stageId) {
  return (
    DRAGON_STAGES.find(
      (stage) =>
        stage.id === stageId || stage.name.toLowerCase() === String(stageId).toLowerCase(),
    ) || DRAGON_STAGES[1]
  )
}

export function getStageName(stageId) {
  return getStageById(stageId).name
}

export function getStageForXP(xp) {
  let stage = DRAGON_STAGES[0]
  for (const candidate of DRAGON_STAGES) {
    if (xp >= candidate.requiredXP) stage = candidate
  }
  return stage
}

/**
 * Gameplay-driven stage mapping, aligned to the 16-level tier roadmap.
 *
 * Egg  = before Level 1 is completed (Tier 1 start)
 * Baby = Tier 1 progress (Levels 1-4)
 * Teen = Tier 1 complete, Tier 2 unlocked (Levels 5-8)
 * Adult = Tier 2 complete, Tier 3 unlocked (Levels 9-12)
 * Guardian = Tier 3 complete, Tier 4 unlocked (Levels 13-16)
 *
 * No Guardian stage is reached at Level 3 or Level 4.
 */
export function getDragonStageForCompletedLevels(levelsCompleted = 0) {
  const completed = Number.isFinite(levelsCompleted) ? Math.max(0, levelsCompleted) : 0
  if (completed >= 12) return 'guardian'
  if (completed >= 8) return 'adult'
  if (completed >= 4) return 'teen'
  if (completed >= 1) return 'baby'
  return 'egg'
}

/** Stage associated with a roadmap tier (used by map metadata, not gameplay). */
export function getDragonStageForTier(tierId) {
  if (tierId === 'tier-4') return 'guardian'
  if (tierId === 'tier-3') return 'adult'
  if (tierId === 'tier-2') return 'teen'
  return 'baby'
}

export function getMood(moodId) {
  return DRAGON_MOODS[moodId] || DRAGON_MOODS.idle
}

export function getDragonColor(colorId) {
  return DRAGON_COLORS[colorId] || DRAGON_COLORS['cyber-blue']
}

export function getAccessoryById(id) {
  return DRAGON_ACCESSORIES.find((item) => item.id === id) || DRAGON_ACCESSORIES[0]
}

export function isAccessoryUnlocked(accessoryId, levelsCompleted = 0) {
  const accessory = getAccessoryById(accessoryId)
  return levelsCompleted >= accessory.unlockLevelsCompleted
}

export function getUnlockedAccessories(levelsCompleted = 0) {
  return DRAGON_ACCESSORIES.filter((item) => levelsCompleted >= item.unlockLevelsCompleted)
}

export function normalizeAccessories(accessories = [], levelsCompleted = 0) {
  const source = Array.isArray(accessories) ? accessories : []
  const unlocked = source.filter((id) => isAccessoryUnlocked(id, levelsCompleted))
  return [...new Set(unlocked)]
}

export function getStageVisual(stageId) {
  return DRAGON_STAGE_VISUALS[getStageById(stageId).id] || DRAGON_STAGE_VISUALS.baby
}
