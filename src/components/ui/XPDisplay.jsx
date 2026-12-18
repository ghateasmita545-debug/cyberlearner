import Card from './Card'
import ProgressBar from './ProgressBar'
import LevelBadge from './LevelBadge'

function XPDisplay({
  level = 1,
  title = 'Computer & Internet',
  xp = 0,
  xpToNext = 100,
  xpRemaining,
  rewardXP = 0,
  nextLabel = 'Level 02 unlock',
  className = '',
  compact = false,
}) {
  const remaining = Number.isFinite(xpRemaining) ? xpRemaining : Math.max(0, xpToNext - xp)
  const progressValue = Math.min(xp, xpToNext)

  return (
    <Card className={className} padding={compact ? 'p-4' : 'p-5 sm:p-6'}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
            Current Level
          </p>
          <div className="mt-2 flex items-center gap-2">
            <LevelBadge level={level} />
            <span className="text-sm font-semibold text-cyber-brown">
              Level {level} — {title}
            </span>
          </div>
        </div>
        <div className="shrink-0 rounded-xl border border-cyber-blue/15 bg-cyber-blue-soft px-3 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark/70">
            Total XP
          </p>
          <p className="mt-0.5 text-lg font-semibold tabular-nums text-cyber-blue-dark">{xp} XP</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
            Level milestone
          </p>
          <p className="mt-1 text-sm font-semibold text-cyber-brown">{xpToNext} XP</p>
          <p className="mt-0.5 text-xs text-cyber-brown-muted">{nextLabel}</p>
        </div>
        <div className="rounded-xl border border-cyber-red/15 bg-cyber-red-soft/30 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-red/75">
            XP remaining
          </p>
          <p className="mt-1 text-sm font-semibold text-cyber-brown">
            {remaining > 0 ? `${remaining} XP` : 'Complete'}
          </p>
          <p className="mt-0.5 text-xs text-cyber-brown-muted">
            {remaining > 0 ? 'Earn through lessons + quiz' : 'Milestone reached'}
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-cyber-blue/15 bg-white px-3 py-2">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark/70">
            Completion reward
          </p>
          <p className="text-sm font-semibold text-cyber-blue">+{rewardXP} XP</p>
        </div>
        <p className="mt-0.5 text-xs text-cyber-brown-muted">
          Earned by completing this level — not XP already owned.
        </p>
      </div>

      <div className="mt-5">
        <ProgressBar
          value={progressValue}
          max={xpToNext || 100}
          label="Level progress"
          color="blue"
          size="md"
        />
        <p className="mt-2 text-xs text-cyber-brown-muted">
          {progressValue} / {xpToNext} XP
        </p>
      </div>
    </Card>
  )
}

export default XPDisplay
