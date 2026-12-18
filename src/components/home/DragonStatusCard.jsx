import Card from '../ui/Card'

function StatusRow({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/50 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-cyber-brown">{value}</p>
    </div>
  )
}

function DragonStatusCard({ data }) {
  const { dragon } = data

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
        Dragon status
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <StatusRow label="Name" value={dragon.name} />
        <StatusRow label="Stage" value={dragon.stageName} />
        <StatusRow label="Mood" value={dragon.moodLabel} />
        <StatusRow label="Color" value={dragon.colorName} />
      </div>
    </Card>
  )
}

export default DragonStatusCard
