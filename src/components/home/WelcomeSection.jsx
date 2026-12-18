import JourneyCompleteBanner from './JourneyCompleteBanner'

function InfoChip({ label, value, accent = false }) {
  return (
    <div
      className={`rounded-xl border px-4 py-2 ${
        accent
          ? 'border-cyber-blue/20 bg-cyber-blue-soft/60'
          : 'border-cyber-border bg-white'
      }`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
        {label}
      </p>
      <p className={`mt-1 text-sm font-semibold ${accent ? 'text-cyber-blue-dark' : 'text-cyber-brown'}`}>
        {value}
      </p>
    </div>
  )
}

function WelcomeSection({ data }) {
  const { dragon, currentLevel, xp, journeyComplete } = data

  if (journeyComplete) return <JourneyCompleteBanner data={data} />

  return (
    <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
          Welcome back, {dragon.name}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown sm:text-3xl">
          Ready for your next cybersecurity mission?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-cyber-brown-muted sm:text-base">
          Your journey, your dragon, and every reward move together.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <InfoChip label="Current level" value={`Level ${currentLevel.order}`} accent />
        <InfoChip label="Dragon stage" value={dragon.stageName} />
        <InfoChip label="Total XP" value={`${xp.total} XP`} />
      </div>
    </section>
  )
}

export default WelcomeSection
