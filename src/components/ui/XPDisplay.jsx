import Card from './Card'
import ProgressBar from './ProgressBar'

function XPDisplay({
  level = 1,
  title = 'Cyber Explorer',
  xp = 0,
  xpToNext = 100,
  className = '',
  compact = false,
}) {
  return (
    <Card className={className} padding={compact ? 'p-4' : 'p-5 sm:p-6'}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
            Current Level
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold tracking-tight text-cyber-brown">{level}</span>
            <span className="text-sm font-medium text-cyber-blue">{title}</span>
          </div>
        </div>
        <div className="rounded-xl border border-cyber-blue/15 bg-cyber-blue-soft px-3 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark/70">
            Total XP
          </p>
          <p className="mt-0.5 text-lg font-semibold tabular-nums text-cyber-blue-dark">{xp}</p>
        </div>
      </div>

      <div className="mt-5">
        <ProgressBar
          value={xp}
          max={xpToNext}
          label="XP to next level"
          color="blue"
          size="md"
        />
        <p className="mt-2 text-xs text-cyber-brown-muted">
          {Math.max(0, xpToNext - xp)} XP until your next milestone.
        </p>
      </div>
    </Card>
  )
}

export default XPDisplay
