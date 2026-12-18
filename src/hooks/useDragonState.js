import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_DRAGON, isAccessoryUnlocked } from '../data/dragonData'
import { STORAGE_KEYS } from '../utils/storageKeys'

function normalizeDragon(raw = {}) {
  const source = raw && typeof raw === 'object' ? raw : {}
  const progression = {
    ...DEFAULT_DRAGON.progression,
    ...(source.progression || {}),
  }
  const levelsCompleted = Number.isFinite(progression.levelsCompleted)
    ? progression.levelsCompleted
    : 0
  const accessories = Array.isArray(source.accessories)
    ? source.accessories
    : Array.isArray(source.dragonAccessories)
      ? source.dragonAccessories
      : []
  const celebratedStages = Array.isArray(source.celebratedStages)
    ? source.celebratedStages.filter((stage) => typeof stage === 'string')
    : [...DEFAULT_DRAGON.celebratedStages]

  return {
    ...DEFAULT_DRAGON,
    ...source,
    // Support both canonical and explicit gameplay names.
    name: source.name ?? source.dragonName ?? DEFAULT_DRAGON.name,
    stage: source.stage ?? source.dragonStage ?? DEFAULT_DRAGON.stage,
    mood: source.mood ?? source.dragonMood ?? DEFAULT_DRAGON.mood,
    color: source.color ?? source.dragonColor ?? DEFAULT_DRAGON.color,
    accessories: accessories.filter(
      (id, index) =>
        typeof id === 'string' &&
        id !== 'none' &&
        accessories.indexOf(id) === index &&
        isAccessoryUnlocked(id, levelsCompleted),
    ),
    celebratedStages: celebratedStages.length > 0 ? celebratedStages : [...DEFAULT_DRAGON.celebratedStages],
    pendingEvolutionStage:
      typeof source.pendingEvolutionStage === 'string' || source.pendingEvolutionStage === null
        ? source.pendingEvolutionStage
        : null,
    progression,
  }
}

function readStoredDragon() {
  if (typeof window === 'undefined') return DEFAULT_DRAGON
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.DRAGON)
    if (!stored) return DEFAULT_DRAGON
    const parsed = JSON.parse(stored)
    return normalizeDragon(parsed)
  } catch {
    return DEFAULT_DRAGON
  }
}

export function useDragonState() {
  const [dragon, setDragon] = useState(readStoredDragon)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.DRAGON, JSON.stringify(dragon))
    } catch {
      // Ignore storage errors.
    }
  }, [dragon])

  const setMood = useCallback((mood) => {
    setDragon((current) => ({ ...current, mood }))
  }, [])

  const updateDragon = useCallback((updates) => {
    setDragon((current) => ({ ...current, ...updates }))
  }, [])

  return { dragon, setMood, updateDragon }
}
