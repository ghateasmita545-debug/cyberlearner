import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/50 px-3 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-cyber-brown">{value}</p>
    </div>
  )
}

function LearningProgressCard({ data }) {
  const { progress } = data

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
        Learning progress
      </p>
      <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Journey overview</h3>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat
          label="Levels"
          value={`${progress.levelsCompleted} / ${progress.levelsTotal}`}
        />
        <Stat
          label="Lessons"
          value={`${progress.lessonsCompleted} / ${progress.lessonsTotal}`}
        />
        <Stat
          label="Quizzes"
          value={`${progress.quizzesCompleted} / ${progress.quizzesTotal}`}
        />
      </div>

      <div className="mt-5">
        <ProgressBar
          label="Journey completion"
          value={progress.levelsCompleted}
          max={progress.levelsTotal || 1}
          color="blue"
          size="sm"
        />
      </div>
    </Card>
  )
}

export default LearningProgressCard
