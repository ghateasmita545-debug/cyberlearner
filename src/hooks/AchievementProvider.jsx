import { AchievementContext } from './useAchievements'
import { useAchievementState } from './useAchievementState'

function AchievementProvider({ children }) {
  const value = useAchievementState()
  return <AchievementContext.Provider value={value}>{children}</AchievementContext.Provider>
}

export default AchievementProvider
