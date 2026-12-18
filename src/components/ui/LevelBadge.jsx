function LevelBadge({ level = 1, className = '' }) {
  const displayLevel = String(level).padStart(2, '0')

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-cyber-blue/20 bg-cyber-blue-soft px-2.5 py-1 text-xs font-semibold tracking-wide text-cyber-blue-dark ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyber-blue" />
      LEVEL {displayLevel}
    </span>
  )
}

export default LevelBadge
