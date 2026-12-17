import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import XPDisplay from '../components/ui/XPDisplay'
import DragonDisplay from '../components/dragon/DragonDisplay'
import { levels } from '../data/levels'
import { lessons } from '../data/lessons'

const stats = [
  { label: 'Lessons completed', value: '0', note: 'Start your first lesson' },
  { label: 'Current streak', value: '1 day', note: 'Keep learning consistently' },
  { label: 'Badges earned', value: '0', note: 'Unlock badges as you progress' },
]

function Home() {
  const currentLevel = levels.find((level) => level.status === 'current') || levels[0]
  const nextLesson = lessons.find((lesson) => lesson.levelId === currentLevel.id) || lessons[0]
  const totalLessons = lessons.length
  const completedLessons = 0

  return (
    <div className="space-y-6">
      {/* Top hero row */}
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card className="overflow-hidden" padding="p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
                Your cyber companion
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown sm:text-3xl">
                Learn cybersecurity. Grow your dragon.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cyber-brown-muted sm:text-base">
                CyberTech turns cybersecurity learning into an adventure. Complete lessons, earn XP,
                and evolve your cyber dragon as you progress.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link to="/learn">
                  <Button>
                    Continue Journey
                    <ArrowIcon className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/levels">
                  <Button variant="secondary">View Level Map</Button>
                </Link>
              </div>
            </div>
            <div className="hidden shrink-0 rounded-2xl border border-cyber-border bg-cyber-surface-muted px-4 py-3 lg:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                Current journey
              </p>
              <p className="mt-1 text-sm font-semibold text-cyber-brown">{currentLevel.title}</p>
              <p className="mt-1 text-xs text-cyber-brown-muted">Level {currentLevel.order}</p>
            </div>
          </div>

          <div className="mt-6">
            <DragonDisplay name="Nova" stage="Egg" mood="Ready for your first lesson" />
          </div>
        </Card>

        <div className="space-y-6">
          <XPDisplay level={1} title={currentLevel.title} xp={0} xpToNext={100} />

          <Card>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
                  Learning progress
                </p>
                <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Journey overview</h3>
              </div>
              <span className="rounded-full border border-cyber-border bg-cyber-surface-muted px-2.5 py-1 text-xs font-medium text-cyber-brown-muted">
                {completedLessons}/{totalLessons} lessons
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <ProgressBar
                label="Overall lesson progress"
                value={completedLessons}
                max={totalLessons}
                color="blue"
              />
              <ProgressBar label="Level 1 progress" value={0} max={100} color="red" />
            </div>

            <div className="mt-5 rounded-xl border border-cyber-border bg-cyber-surface-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                Next up
              </p>
              <p className="mt-2 text-sm font-semibold text-cyber-brown">{nextLesson.title}</p>
              <p className="mt-1 text-sm text-cyber-brown-muted">
                {nextLesson.objective}
              </p>
              <div className="mt-4">
                <Link to="/learn">
                  <Button variant="secondary" size="sm">
                    Open lesson
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} padding="p-5">
            <p className="text-sm font-medium text-cyber-brown-muted">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
              {stat.value}
            </p>
            <p className="mt-2 text-xs text-cyber-brown-soft">{stat.note}</p>
          </Card>
        ))}
      </section>

      {/* Current journey / levels preview */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              Current journey
            </p>
            <h2 className="mt-2 text-xl font-semibold text-cyber-brown">Your learning path</h2>
            <p className="mt-1 text-sm text-cyber-brown-muted">
              Progress through levels to unlock new cybersecurity knowledge and dragon evolutions.
            </p>
          </div>
          <Link to="/levels" className="hidden sm:block">
            <Button variant="ghost" size="sm">
              See all levels
            </Button>
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {levels.map((level) => (
            <Card
              key={level.id}
              padding="p-4"
              className={level.status === 'locked' ? 'opacity-75' : ''}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                    Level {String(level.order).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-cyber-brown">{level.title}</h3>
                </div>
                <StatusPill status={level.status} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-cyber-brown-muted">
                {level.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

function StatusPill({ status }) {
  const styles = {
    current: 'bg-cyber-blue-soft text-cyber-blue-dark border-cyber-blue/15',
    completed: 'bg-[#ECF7F0] text-[#2F7A4F] border-[#CFE7D7]',
    locked: 'bg-cyber-bg-alt text-cyber-brown-muted border-cyber-border',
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
