import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import DragonCompanion from '../components/dragon/DragonCompanion'
import { levels, tiers } from '../data/levels'
import { getStageName } from '../data/dragonData'
import { useProgress } from '../hooks/useProgressCore'
import { useDragon } from '../hooks/useDragon'

function getDragonStageReward(levelState) {
  return getStageName(levelState.dragonStage)
}

function LevelMap() {
  const navigate = useNavigate()
  const { dragon } = useDragon()
  const {
    xp,
    completedLevels,
    levelNumber,
    currentLevel,
    levelStates,
    allLevelsComplete,
    seenLevelCompletionIds,
    markLevelCompletionSeen,
  } = useProgress()
  const [lockedMessageId, setLockedMessageId] = useState(null)

  const completedCount = completedLevels.length
  const unseenCompletedLevelId = [...completedLevels]
    .reverse()
    .find((id) => !(seenLevelCompletionIds || []).includes(id))
  const unseenCompletedState = levelStates.find((level) => level.id === unseenCompletedLevelId)
  const nextAfterUnseen = unseenCompletedState
    ? levels.find((level) => level.order === unseenCompletedState.order + 1)
    : null
  const tierOneJustCompleted = unseenCompletedLevelId === 'level-4'

  const tierSections = tiers.map((tier) => ({
    tier,
    levels: levelStates.filter((levelState) => levelState.tierId === tier.id),
  }))

  const handleOpenLevel = (levelState) => {
    if (levelState.unlocked) {
      setLockedMessageId(null)
      navigate(`/learn/${levelState.id}`)
      return
    }
    const previousLevel = levels.find((level) => level.order === levelState.order - 1)
    setLockedMessageId(
      previousLevel
        ? `Complete Level ${previousLevel.order} to unlock this journey.`
        : 'This level is locked.',
    )
  }

  const handleContinueJourney = () => {
    if (unseenCompletedLevelId) markLevelCompletionSeen(unseenCompletedLevelId)
    navigate(`/learn/${currentLevel.id}`)
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
            Cybersecurity journey
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
            Follow the path. Unlock the next challenge.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cyber-brown-muted sm:text-base">
            Complete all 16 levels across 4 tiers. Lessons and checkpoints unlock the next journey step for you and your dragon.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <MiniStat label="Levels completed" value={`${completedCount} / ${levels.length}`} />
            <MiniStat
              label={allLevelsComplete ? 'Journey' : 'Current level'}
              value={allLevelsComplete ? 'Complete' : `Level ${String(levelNumber).padStart(2, '0')}`}
            />
            <MiniStat label="Total XP" value={`${xp} XP`} />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {tierSections.map(({ tier, levels: tierLevels }) => {
              const tierCompleted = tierLevels.filter((level) => level.complete).length
              return (
                <div key={tier.id} className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
                    {tier.name}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-cyber-brown">
                    {tierCompleted} / {tierLevels.length} levels
                  </p>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              Map progress
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-cyber-brown">
              {Math.round((Math.min(completedCount, levels.length) / levels.length) * 100)}%
            </p>
            <p className="mt-1 text-sm text-cyber-brown-muted">of the journey completed</p>
            <div className="mt-5">
              <ProgressBar
                label="Journey progress"
                value={Math.min(completedCount, levels.length)}
                max={levels.length}
                color="blue"
              />
            </div>
          </div>
          <div className="mt-6">
            <Button className="w-full" onClick={handleContinueJourney}>
              {allLevelsComplete ? 'Review Final Level' : 'Continue Journey →'}
            </Button>
          </div>
        </Card>
      </section>

      {unseenCompletedState && (
        tierOneJustCompleted ? (
          <Card className="border-[#CFE7D7] bg-[#F6FBF8]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F7A4F]">
                  Tier 1 Complete
                </p>
                <h3 className="mt-2 text-xl font-semibold text-cyber-brown">
                  TIER 1 COMPLETE
                </h3>
                <p className="mt-2 text-sm text-cyber-brown-muted">
                  Foundation complete. Your Dragon is ready for the next stage.
                </p>
                <p className="mt-2 text-sm text-cyber-brown-muted">
                  <span className="font-semibold text-cyber-blue">+{unseenCompletedState.xpReward} XP earned</span>
                  {' · '}
                  <span>
                    {nextAfterUnseen
                      ? `Level ${nextAfterUnseen.order} — ${nextAfterUnseen.title} unlocked`
                      : 'Journey complete'}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  onClick={() => markLevelCompletionSeen(unseenCompletedState.id)}
                >
                  Dismiss
                </Button>
                <Button onClick={handleContinueJourney}>Continue Journey</Button>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="border-[#CFE7D7] bg-[#F6FBF8]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F7A4F]">
                  ✓ Level Complete
                </p>
                <h3 className="mt-2 text-xl font-semibold text-cyber-brown">
                  {unseenCompletedState.title} completed!
                </h3>
                <p className="mt-2 text-sm text-cyber-brown-muted">
                  <span className="font-semibold text-cyber-blue">+{unseenCompletedState.xpReward} XP earned</span>
                  {nextAfterUnseen ? (
                    <span> · {nextAfterUnseen.title} unlocked!</span>
                  ) : (
                    <span> · You finished the full CyberTech journey!</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  onClick={() => markLevelCompletionSeen(unseenCompletedState.id)}
                >
                  Dismiss
                </Button>
                <Button onClick={handleContinueJourney}>Continue Journey</Button>
              </div>
            </div>
          </Card>
        )
      )}

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card padding="p-5 sm:p-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
                Learning journey
              </p>
              <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Your CyberTech path</h3>
              <p className="mt-1 text-sm text-cyber-brown-muted">
                Current level is active. Completed levels can be reviewed. Locked levels stay closed.
              </p>
            </div>
            <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">You are here</p>
              <p className="mt-1 text-sm font-semibold text-cyber-blue">
                Level {String(currentLevel.order).padStart(2, '0')} · {currentLevel.title}
              </p>
            </div>
          </div>

          {lockedMessageId && (
            <div className="feedback-message-in mb-5 flex gap-3 rounded-xl border border-cyber-red/15 bg-cyber-red-soft/30 px-4 py-3 text-sm text-cyber-brown-muted" role="status">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyber-red" aria-hidden="true" />
              <p>
                <span className="font-medium text-cyber-brown">Locked journey step.</span> {lockedMessageId}
              </p>
            </div>
          )}

          <div className="space-y-8">
            {tierSections.map(({ tier, levels: tierLevels }) => {
              const tierCompleted = tierLevels.filter((level) => level.complete).length
              return (
                <div key={tier.id}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-cyber-border pb-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-blue-dark">
                        {tier.label}
                      </p>
                      <p className="mt-1 text-xs text-cyber-brown-soft">
                        {tier.range} · Dragon: {tier.dragonLabel}
                      </p>
                    </div>
                    <span className="rounded-full border border-cyber-border bg-cyber-surface-muted px-2.5 py-1 text-[11px] font-semibold text-cyber-brown-muted">
                      {tierCompleted} / {tierLevels.length} complete
                    </span>
                  </div>

                  <div className="relative">
                    {tierLevels.map((levelState, index) => {
                      const isLast = index === tierLevels.length - 1
                      const status = levelState.status
                      const unlocked = Boolean(levelState.unlocked)
                      const isCurrent = status === 'current'
                      const nextLevel = levels.find((level) => level.order === levelState.order + 1)
                      const stageReward = getDragonStageReward(levelState)

                      return (
                        <div key={levelState.id} className="relative flex gap-4 pb-7 last:pb-0 sm:gap-6">
                          {/* Connector */}
                          <div className="flex w-12 shrink-0 flex-col items-center sm:w-14">
                            <div
                              className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border text-sm font-semibold shadow-sm sm:h-14 sm:w-14 ${
                                status === 'completed'
                                  ? 'border-[#BFE0CA] bg-[#ECF7F0] text-[#2F7A4F]'
                                  : isCurrent
                                    ? 'border-cyber-blue/30 bg-cyber-blue-soft text-cyber-blue-dark ring-4 ring-cyber-blue/10'
                                    : 'border-cyber-border bg-cyber-bg-alt text-cyber-brown-muted'
                              }`}
                            >
                              {status === 'completed' ? (
                                <CheckIcon className="h-5 w-5" />
                              ) : status === 'locked' ? (
                                <LockIcon className="h-5 w-5" />
                              ) : (
                                <span>{String(levelState.order).padStart(2, '0')}</span>
                              )}
                            </div>
                            {!isLast && (
                              <div
                                className={`mt-2 w-1 flex-1 rounded-full ${
                                  status === 'completed'
                                    ? 'bg-[#BFE0CA]'
                                    : isCurrent
                                      ? 'bg-gradient-to-b from-cyber-blue/50 to-cyber-border'
                                      : 'bg-cyber-border'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                          </div>

                          {/* Content */}
                          <div className={`min-w-0 flex-1 ${index % 2 === 1 ? 'lg:pt-2' : ''}`}>
                            <button
                              type="button"
                              aria-disabled={!unlocked}
                              onClick={() => handleOpenLevel(levelState)}
                              className={`group w-full rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue sm:p-5 ${
                                isCurrent
                                  ? 'border-cyber-blue/25 bg-gradient-to-br from-cyber-blue-soft/40 to-white shadow-card'
                                  : status === 'completed'
                                    ? 'border-[#D7EADF] bg-white hover:border-[#BFE0CA]'
                                    : 'border-cyber-border bg-cyber-surface-muted/60'
                              } ${unlocked ? 'cursor-pointer hover:shadow-sm' : 'cursor-not-allowed opacity-80'}`}
                            >
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                                    Level {String(levelState.order).padStart(2, '0')}
                                  </p>
                                  <h4 className="mt-1 text-lg font-semibold text-cyber-brown">{levelState.title}</h4>
                                </div>
                                <div className="flex items-center gap-2">
                                  {isCurrent && (
                                    <span className="inline-flex rounded-full border border-cyber-blue/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-cyber-blue">
                                      Current journey
                                    </span>
                                  )}
                                  <StatusBadge status={status} />
                                </div>
                              </div>

                              <p className="mt-3 text-sm leading-relaxed text-cyber-brown-muted">
                                {levelState.description}
                              </p>

                              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                <InfoLine label="Required progress" value={getRequiredProgressLabel(levelState)} />
                                <InfoLine label="Total XP milestone" value={`${levelState.milestoneXP} XP`} />
                                <InfoLine label="Completion reward" value={`+${levelState.xpReward} XP`} />
                                <InfoLine label="Dragon stage reward" value={`${stageReward} stage`} />
                              </div>

                              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-cyber-brown-muted">
                                <span className="inline-flex items-center gap-1.5">
                                  <span className={`h-1.5 w-1.5 rounded-full ${status === 'locked' ? 'bg-cyber-brown-soft' : 'bg-cyber-blue'}`} />
                                  {status === 'locked'
                                    ? `Unlocks after Level ${levelState.order - 1} is completed`
                                    : status === 'current'
                                      ? nextLevel
                                        ? `Next unlock: Level ${nextLevel.order} ${nextLevel.title}`
                                        : 'Final level'
                                      : 'Completed and available to review'}
                                </span>
                              </div>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <p className={`text-xs font-semibold ${unlocked ? 'text-cyber-blue' : 'text-cyber-brown-soft'}`}>
                                  <span className={unlocked ? 'inline-block transition-transform group-hover:translate-x-0.5' : ''}>
                                    {isCurrent
                                      ? 'Open current level →'
                                      : status === 'completed'
                                        ? 'Review this level →'
                                        : `Locked until Level ${levelState.order - 1} is complete`}
                                  </span>
                                </p>
                                {isCurrent && (
                                  <span className="rounded-lg bg-cyber-blue px-3 py-2 text-xs font-semibold text-white">
                                    Continue
                                  </span>
                                )}
                              </div>
                            </button>

                            {isCurrent && (
                              <div className="mt-4">
                                <DragonCompanion
                                  stage={dragon.stage}
                                  mood={dragon.mood}
                                  name={dragon.name}
                                  color={dragon.color}
                                  accessories={dragon.accessories}
                                  size="sm"
                                  message={`${dragon.name} is waiting at this level.`}
                                  className="max-w-md"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              How it works
            </p>
            <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Level up by learning</h3>
            <ul className="mt-4 space-y-3 text-sm text-cyber-brown-muted">
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyber-blue-soft text-[11px] font-semibold text-cyber-blue">1</span>
                <span>Open the current level and study every lesson.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyber-blue-soft text-[11px] font-semibold text-cyber-blue">2</span>
                <span>Complete the lesson checkpoints and hands-on activity, then pass the final quiz.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyber-blue-soft text-[11px] font-semibold text-cyber-blue">3</span>
                <span>Complete the level, unlock the next one, and evolve your dragon.</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link to={`/learn/${currentLevel.id}`} onClick={() => unseenCompletedLevelId && markLevelCompletionSeen(unseenCompletedLevelId)}>
                <Button variant="secondary" className="w-full">Continue Journey</Button>
              </Link>
            </div>
          </Card>

          <Card className="border-cyber-red/10 bg-gradient-to-br from-white to-cyber-red-soft/30">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-red/80">
              Dragon journey
            </p>
            <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Your companion follows progress</h3>
            <p className="mt-2 text-sm leading-relaxed text-cyber-brown-muted">
              {dragon.name} is currently at the {getStageName(dragon.stage)} stage of your journey.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Egg', 'Baby', 'Teen', 'Adult', 'Guardian'].map((stage) => (
                <span
                  key={stage}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    stage.toLowerCase() === dragon.stage
                      ? 'border-cyber-blue/20 bg-cyber-blue-soft text-cyber-blue-dark'
                      : 'border-cyber-border bg-white/70 text-cyber-brown-muted'
                  }`}
                >
                  {stage}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

function getRequiredProgressLabel(levelState) {
  if (!levelState.quizComplete && !levelState.lessonsComplete) {
    const tier = levelState.tierId === 'tier-1' ? '' : `${getStageName(levelState.dragonStage)} tier · `
    return `${tier}Not started`
  }
  const lessons = levelState.lessonsComplete ? 'Lessons complete' : 'Complete all lessons'
  const quiz = levelState.quizComplete ? 'Quiz complete' : 'Pass checkpoint quiz'
  if (levelState.complete) return 'Lessons + quiz completed'
  return `${lessons} · ${quiz}`
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/70 px-4 py-3">
      <p className="text-xs font-medium text-cyber-brown-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold text-cyber-brown">{value}</p>
    </div>
  )
}

function InfoLine({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border/70 bg-white/70 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">{label}</p>
      <p className="mt-1 text-sm font-medium text-cyber-brown">{value}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    current: 'bg-cyber-blue-soft text-cyber-blue-dark border-cyber-blue/15',
    completed: 'bg-[#ECF7F0] text-[#2F7A4F] border-[#CFE7D7]',
    locked: 'bg-white text-cyber-brown-muted border-cyber-border',
  }
  const labels = { current: 'Current', completed: 'Completed', locked: 'Locked' }

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles[status] || styles.locked}`}
    >
      {labels[status] || 'Locked'}
    </span>
  )
}

function CheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 10V7.5a4 4 0 1 1 8 0V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default LevelMap
