import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { ArrowIcon } from './HomeIcons'

function ContinueJourneyCard({ data }) {
  const { journeyComplete, currentLevel, continueTo } = data

  return (
    <Card className="border-cyber-blue/20 bg-gradient-to-br from-cyber-blue-soft/45 to-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
        {journeyComplete ? 'Journey complete' : 'Continue journey'}
      </p>

      {journeyComplete ? (
        <>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-cyber-brown">
            Your Guardian is ready.
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-cyber-brown-muted">
            Review the journey map or personalize your companion.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link to="/levels">
              <Button className="w-full py-3 text-base">
                View Journey
                <ArrowIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/customize">
              <Button variant="secondary" className="w-full py-3 text-base">
                Customize Guardian
              </Button>
            </Link>
          </div>
        </>
      ) : (
        <>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-cyber-brown">
            Level {currentLevel.order} · {currentLevel.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-cyber-brown-muted">
            Pick up where you left off and keep your dragon growing.
          </p>
          <Link to={continueTo} className="mt-5 block">
            <Button className="w-full py-3.5 text-base">
              Continue Journey
              <ArrowIcon className="h-4 w-4" />
            </Button>
          </Link>
        </>
      )}
    </Card>
  )
}

export default ContinueJourneyCard
