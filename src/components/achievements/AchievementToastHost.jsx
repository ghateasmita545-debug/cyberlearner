import AchievementToast from './AchievementToast'
import { getAchievementById } from '../../data/achievements'
import { useAchievements } from '../../hooks/useAchievements'

function AchievementToastHost() {
  const { pendingAchievementId, dismissAchievementToast } = useAchievements()
  const achievement = pendingAchievementId ? getAchievementById(pendingAchievementId) : null

  if (!achievement) return null

  return <AchievementToast achievement={achievement} onClose={dismissAchievementToast} />
}

export default AchievementToastHost
