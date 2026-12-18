import { createContext, useContext } from 'react'

export const AchievementContext = createContext(null)

export function useAchievements() {
  const context = useContext(AchievementContext)
  if (!context) throw new Error('useAchievements must be used inside AchievementProvider')
  return context
}
