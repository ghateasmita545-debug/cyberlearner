import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import LevelBadge from '../components/ui/LevelBadge'
import XPDisplay from '../components/ui/XPDisplay'
import DragonDisplay from '../components/dragon/DragonDisplay'
import { levels } from '../data/levels'
import { getLessonsByLevel } from '../data/lessons'
import { getAccessoryById, getDragonColor, getMood, getStageName } from '../data/dragonData'
import { useProgress } from '../hooks/useProgressCore'
import { useDragon } from '../hooks/useDragon'

function Home() {
  const {
    xp,
    completedLessonIds,
    completedLevels,
    currentLevel,
    levelStates,
    milestoneXP,
    xpRemaining,
    rewardXP,
    allLevelsComplete,
  } = useProgress()
  const { dragon } = useDragon()

  const nextLevel = levels.find((level) => level.order === currentLevel.order + 1) || null
  const currentLevelState = levelStates.find((state) => state.id === currentLevel.id)
  const levelLessons = getLessonsByLevel(currentLevel.id)
  const completedLessons = levelLessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length
  const evolutionStage = dragon.stage
  const stageName = getStageName(evolutionStage)
  const moodInfo = getMood(dragon.mood)
  const colorInfo = getDragonColor(dragon.color)
  const activeAccessoryId = (dragon.accessories || []).find((id) => id !== 'none') || 'none'
  const accessoryInfo = getAccessoryById(activeAccessoryId)
  const companionLevels = dragon.progression?.levelsCompleted ?? completedLevels.length

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome area */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-cyber-blue">Welcome back, Cyber Guardian</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-cyber-brown sm:text-2xl">
            Continue your cybersecurity journey.
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LevelBadge level={currentLevel.order} />
          <div className="rounded-xl border border-cyber-border bg-white px-4 py-2 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
              {allLevelsComplete ? 'Journey' : 'Current level'}
            </p>
            <p className="mt-1 text-sm font-semibold text-cyber-brown">
              {allLevelsComplete
                ? 'ALL LEVELS COMPLETE'
                : `LEVEL ${String(currentLevel.order).padStart(2, '0')} · ${currentLevel.title}`}
            </p>
          </div>
        </div>
      </section>

      {/* Main game dashboard */}
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.85fr)]">
        {/* Dragon hero */}
        <div className="min-w-0">
          <DragonDisplay
            evolutionStage={evolutionStage}
            dragonName={dragon.name}
            color={dragon.color}
            accessories={dragon.accessories}
            mood={dragon.mood}
            description={`${companionLevels}/${levels.length} levels completed together`}
            size="hero"
            className="h-full"
          />
        </div>

        {/* Progress and journey */}
        <aside className="flex min-w-0 flex-col gap-5">
          <XPDisplay
            level={currentLevel.order}
            title={currentLevel.title}
            xp={xp}
            xpToNext={milestoneXP}
            xpRemaining={xpRemaining}
            rewardXP={rewardXP}
            nextLabel={
              currentLevelState?.complete
                ? nextLevel
                  ? `Level ${nextLevel.order} unlocked`
                  : 'Journey complete'
                : nextLevel
                  ? `Complete lessons + quiz to unlock Level ${nextLevel.order}`
                  : 'Complete lessons + quiz'
            }
          />

          <Card>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
                  Learning progress
                </p>
                <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Journey overview</h3>
              </div>
              <span className="rounded-full border border-cyber-border bg-cyber-surface-muted px-2.5 py-1 text-xs font-medium text-cyber-brown-muted">
                {completedLessons}/{levelLessons.length} lessons
              </span>
            </div>

            <div className="mt-5">
              <ProgressBar
                label="Completed lessons"
                value={completedLessons}
                max={levelLessons.length || 1}
                color="blue"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cyber-brown-muted">
              <span>
                Checkpoint:{' '}
                <span className={`font-semibold ${currentLevelState?.quizComplete ? 'text-[#2F7A4F]' : 'text-cyber-brown'}`}>
                  {currentLevelState?.quizComplete ? 'Complete' : 'Not complete'}
                </span>
              </span>
              <span>
                Level:{' '}
                <span className={`font-semibold ${currentLevelState?.complete ? 'text-[#2F7A4F]' : 'text-cyber-blue'}`}>
                  {currentLevelState?.complete ? 'Completed' : 'In progress'}
                </span>
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <MiniStat label="Current streak" value="0" note="Not tracked yet" />
              <MiniStat
                label="Evolution"
                value={stageName}
                note={`${companionLevels} levels cleared`}
              />
            </div>

            <div className="mt-6">
              <Link to={`/learn/${currentLevel.id}`} className="block">
                <Button className="w-full py-3.5 text-base">
                  {allLevelsComplete ? 'Review Journey' : 'Continue Journey'}
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
              <p className="mt-2 text-center text-xs text-cyber-brown-soft">
                Lessons, quests, and dragon growth move together.
              </p>
            </div>
          </Card>

          <Card className="border-cyber-blue/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              Dragon status
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <StatusRow label="Dragon name" value={dragon.name} />
              <StatusRow label="Current stage" value={stageName} />
              <StatusRow label="Current mood" value={moodInfo.label} />
              <StatusRow label="Current level" value={`Level ${currentLevel.order}`} />
              <StatusRow label="Color" value={colorInfo.name} />
              <StatusRow label="Accessory" value={accessoryInfo.name} />
              <StatusRow label="XP" value={`${xp} XP`} />
              <StatusRow label="Companion" value={`${companionLevels}/${levels.length} levels`} />
            </div>
          </Card>
        </aside>
      </section>
    </div>
  )
}

function MiniStat({ label, value, note }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold text-cyber-brown">{value}</p>
      <p className="mt-1 text-xs text-cyber-brown-soft">{note}</p>
    </div>
  )
}

function StatusRow({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/50 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">{label}</p>
      <p className="mt-1 text-sm font-semibold text-cyber-brown">{value}</p>
    </div>
  )
}

function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12h14m-6-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Home
