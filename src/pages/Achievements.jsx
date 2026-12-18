import AchievementCard from '../components/achievements/AchievementCard'
import Card from '../components/ui/Card'
import ProgressSummary from '../components/system/ProgressSummary'
import { useAchievements } from '../hooks/useAchievements'

function Achievements() {
  const { achievements, unlockedCount, totalAchievements } = useAchievements()
  const unlocked = achievements.filter((achievement) => achievement.unlocked)
  const locked = achievements.filter((achievement) => !achievement.unlocked)

  return (
    <div className="space-y-6">
      <section>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
          Rewards
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown sm:text-3xl">
          Achievements
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cyber-brown-muted sm:text-base">
          Every milestone on your CyberTech journey, saved on this device. Keep learning to unlock them all.
        </p>
      </section>

      <ProgressSummary />

      <section className="space-y-6">
        <div>
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-lg font-semibold text-cyber-brown">Unlocked</h3>
            <span className="text-sm font-medium text-cyber-blue">
              {unlockedCount} / {totalAchievements}
            </span>
          </div>
          {unlocked.length > 0 ? (
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {unlocked.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          ) : (
            <Card className="mt-4 border-dashed bg-cyber-surface-muted/40">
              <p className="text-sm text-cyber-brown-muted">
                No achievements yet. Complete your first lesson to get started.
              </p>
            </Card>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-cyber-brown">Locked</h3>
          {locked.length > 0 ? (
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {locked.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          ) : (
            <Card className="mt-4 border-[#CFE7D7] bg-[#F6FBF8]">
              <p className="text-sm font-medium text-[#2F7A4F]">
                Every achievement is unlocked. CyberTech Guardian status earned!
              </p>
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}

export default Achievements
