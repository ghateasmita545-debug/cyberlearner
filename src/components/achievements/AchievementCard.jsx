function AchievementCard({ achievement }) {
  const unlocked = Boolean(achievement.unlocked)

  return (
    <div
      className={`flex min-w-0 items-start gap-4 rounded-2xl border p-4 transition-all duration-200 sm:p-5 ${
        unlocked
          ? 'border-cyber-blue/20 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-card'
          : 'border-cyber-border bg-cyber-surface-muted/50'
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${
          unlocked ? 'bg-cyber-blue-soft text-cyber-blue-dark' : 'bg-cyber-bg-alt text-cyber-brown-soft'
        }`}
        aria-hidden="true"
      >
        {achievement.icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="text-sm font-semibold text-cyber-brown">{achievement.title}</p>
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
              unlocked
                ? 'border-[#BFE0CA] bg-[#ECF7F0] text-[#2F7A4F]'
                : 'border-cyber-border bg-white text-cyber-brown-soft'
            }`}
          >
            {unlocked ? '✓ Unlocked' : '🔒 Locked'}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-cyber-brown-muted">{achievement.description}</p>
      </div>
    </div>
  )
}

export default AchievementCard
