import Card from '../ui/Card'

function RecentActivityCard({ data }) {
  const { recentActivity } = data

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
        Recent activity
      </p>

      {recentActivity.length === 0 ? (
        <p className="mt-4 text-sm text-cyber-brown-muted">Your journey starts here.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {recentActivity.map((event) => (
            <li key={event.id} className="flex items-start gap-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyber-blue/15 bg-cyber-blue-soft/50 text-sm"
                aria-hidden="true"
              >
                {event.icon}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-cyber-brown">{event.title}</p>
                <p className="mt-0.5 text-xs text-cyber-brown-muted">{event.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default RecentActivityCard
