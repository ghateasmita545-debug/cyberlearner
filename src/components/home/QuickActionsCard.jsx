import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { ArrowIcon, DragonIcon, MapIcon, TrophyIcon } from './HomeIcons'

function QuickActionsCard({ data }) {
  const { continueTo, journeyComplete } = data

  const actions = [
    {
      label: 'Continue Journey',
      to: continueTo,
      icon: ArrowIcon,
      primary: true,
    },
    {
      label: 'Journey Map',
      to: '/levels',
      icon: MapIcon,
    },
    {
      label: 'Customize Dragon',
      to: '/customize',
      icon: DragonIcon,
    },
    {
      label: 'Achievements',
      to: '/achievements',
      icon: TrophyIcon,
    },
  ]

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
        Quick actions
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.label} to={action.to}>
              <Button
                variant={action.primary ? 'primary' : 'secondary'}
                className="w-full justify-start"
              >
                <Icon className="h-4 w-4 shrink-0" />
                {journeyComplete && action.primary ? 'View Journey' : action.label}
              </Button>
            </Link>
          )
        })}
      </div>
    </Card>
  )
}

export default QuickActionsCard
