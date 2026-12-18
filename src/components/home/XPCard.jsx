import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'

function XPCard({ data }) {
  const { xp, currentLevel } = data

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
            Total XP
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-cyber-blue-dark">
            {xp.total} XP
          </p>
        </div>
        {!xp.complete && (
          <span className="rounded-full border border-cyber-border bg-cyber-surface-muted px-2.5 py-1 text-[11px] font-medium text-cyber-brown-muted">
            Level {currentLevel.order} milestone
          </span>
        )}
      </div>

      {xp.complete ? (
        <div className="mt-5 rounded-xl border border-[#CFE7D7] bg-[#F6FBF8] px-4 py-3">
          <p className="text-sm font-semibold text-[#2F7A4F]">Beginner Journey Complete</p>
          <p className="mt-1 text-xs leading-relaxed text-cyber-brown-muted">
            All level milestones reached. Your XP total is final for the beginner journey.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
                Level milestone
              </p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-cyber-brown">
                {xp.milestone} XP
              </p>
              <p className="mt-0.5 text-xs text-cyber-brown-muted">Required to reach this milestone</p>
            </div>
            <div className="rounded-xl border border-cyber-red/15 bg-cyber-red-soft/30 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-red/75">
                Still needed
              </p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-cyber-brown">
                {xp.remaining > 0 ? `${xp.remaining} XP` : 'Milestone reached'}
              </p>
              <p className="mt-0.5 text-xs text-cyber-brown-muted">
                {xp.remaining > 0
                  ? 'Earn through quiz answers'
                  : 'Finish lessons + quiz to complete level'}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-cyber-blue/15 bg-white px-3 py-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-blue-dark/70">
                Level completion reward
              </p>
              <p className="mt-0.5 text-xs text-cyber-brown-muted">
                Earned when this level is finished — not XP already owned.
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold tabular-nums text-cyber-blue">
              +{xp.reward} XP
            </p>
          </div>

          <div className="mt-5">
            <ProgressBar
              label="Milestone progress"
              value={xp.progressValue}
              max={xp.milestone || 1}
              color="blue"
            />
          </div>
        </>
      )}
    </Card>
  )
}

export default XPCard
