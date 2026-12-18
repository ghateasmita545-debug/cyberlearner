import Card from '../ui/Card'
import { levels } from '../../data/levels'
import { getLessonsByLevel } from '../../data/lessons'
import { useAchievements } from '../../hooks/useAchievements'
import { useProgress } from '../../hooks/useProgressCore'

function ProgressSummary({ className = '' }) {
  const { xp, completedLevels, completedLessonIds } = useProgress()
  const { unlockedCount, totalAchievements } = useAchievements()

  const totalLessons = levels.reduce(
    (total, level) => total + getLessonsByLevel(level.id).length,
    0,
  )

  const stats = [
    { label: 'Total XP', value: `${xp} XP` },
    { label: 'Levels completed', value: `${completedLevels.length} / ${levels.length}` },
    { label: 'Lessons completed', value: `${completedLessonIds.length} / ${totalLessons}` },
    { label: 'Achievements unlocked', value: `${unlockedCount} / ${totalAchievements}` },
  ]

  return (
    <Card className={className}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-blue">
        Progress summary
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-cyber-border bg-cyber-surface-muted/50 px-4 py-3"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
              {stat.label}
            </p>
            <p className="mt-1 text-lg font-semibold text-cyber-brown">{stat.value}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ProgressSummary
