import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { ArrowIcon } from './HomeIcons'

function CurrentJourneyCard({ data }) {
  const { currentLevel, journeyComplete } = data

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
          Current journey
        </p>
        <span
          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            currentLevel.complete
              ? 'border-[#BFE0CA] bg-[#ECF7F0] text-[#2F7A4F]'
              : 'border-cyber-blue/15 bg-cyber-blue-soft/60 text-cyber-blue-dark'
          }`}
        >
          {currentLevel.complete ? 'Completed' : 'In progress'}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-blue">
          Level {currentLevel.order}
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight text-cyber-brown">
          {currentLevel.title}
        </h3>
      </div>

      <div className="mt-5">
        <ProgressBar
          label="Lesson progress"
          value={currentLevel.lessonsCompleted}
          max={currentLevel.lessonsTotal || 1}
          color="blue"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-cyber-brown-muted">
        <span>
          <span className="font-semibold text-cyber-brown">
            {currentLevel.lessonsCompleted} / {currentLevel.lessonsTotal}
          </span>{' '}
          Lessons
        </span>
        <span>
          Quiz:{' '}
          <span className={currentLevel.quizComplete ? 'font-semibold text-[#2F7A4F]' : 'text-cyber-brown'}>
            {currentLevel.quizComplete ? 'Complete' : 'Pending'}
          </span>
        </span>
      </div>

      <Link
        to={journeyComplete ? '/levels' : `/learn/${currentLevel.id}`}
        className="mt-5 block"
      >
        <Button variant="secondary" className="w-full">
          {journeyComplete ? 'Review Journey' : 'Continue'}
          <ArrowIcon className="h-4 w-4" />
        </Button>
      </Link>
    </Card>
  )
}

export default CurrentJourneyCard
