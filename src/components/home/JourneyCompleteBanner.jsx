function CompleteStat({ label, value, note }) {
  return (
    <div className="rounded-xl border border-cyber-border/70 bg-white/80 px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold text-cyber-brown">{value}</p>
      <p className="mt-0.5 text-xs text-cyber-brown-muted">{note}</p>
    </div>
  )
}

function JourneyCompleteBanner({ data }) {
  const { xp, progress, achievements, dragon } = data

  return (
    <section className="rounded-3xl border border-cyber-blue/15 bg-gradient-to-br from-cyber-blue-soft/60 via-white to-white p-6 shadow-sm sm:p-7">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
        🎉 CyberTech Beginner Journey Complete
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown sm:text-3xl">
        Your Cyber Dragon has become a Guardian.
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cyber-brown-muted sm:text-base">
        {dragon.name} reached the Guardian stage with you. The beginner journey is complete.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <CompleteStat label="Total XP" value={`${xp.total} XP`} note="All rewards earned" />
        <CompleteStat
          label="Levels"
          value={`${progress.levelsCompleted} / ${progress.levelsTotal}`}
          note="Beginner journey"
        />
        <CompleteStat
          label="Lessons"
          value={`${progress.lessonsCompleted} / ${progress.lessonsTotal}`}
          note="All required lessons"
        />
        <CompleteStat
          label="Achievements"
          value={`${achievements.unlockedCount} / ${achievements.total}`}
          note="Rewards unlocked"
        />
      </div>
    </section>
  )
}

export default JourneyCompleteBanner
