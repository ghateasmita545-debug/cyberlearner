import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Card from '../ui/Card'

function AchievementSummaryCard({ data }) {
  const { achievements } = data

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
            Achievements
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
            {achievements.unlockedCount} / {achievements.total} Unlocked
          </p>
        </div>
        <Link to="/achievements">
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </Link>
      </div>

      {achievements.icons.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Recently unlocked achievements">
          {achievements.icons.map((achievement) => (
            <span
              key={achievement.id}
              title={achievement.title}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyber-blue/15 bg-cyber-blue-soft/60 text-lg"
              aria-label={achievement.title}
            >
              {achievement.icon}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-cyber-brown-muted">
          Unlock rewards as you complete lessons and quizzes.
        </p>
      )}
    </Card>
  )
}

export default AchievementSummaryCard
