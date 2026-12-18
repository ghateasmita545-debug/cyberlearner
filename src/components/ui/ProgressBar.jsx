function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = true,
  color = 'blue',
  size = 'md',
  className = '',
}) {
  const safeMax = max > 0 ? max : 100
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100))

  const colorClass =
    color === 'red'
      ? 'bg-gradient-to-r from-cyber-red/80 to-cyber-red'
      : color === 'brown'
        ? 'bg-gradient-to-r from-cyber-brown/80 to-cyber-brown'
        : 'bg-gradient-to-r from-cyber-blue-dark via-cyber-blue to-[#5A9CF8]'

  const heightClass = size === 'sm' ? 'h-2' : size === 'lg' ? 'h-3.5' : 'h-2.5'

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-4 text-sm">
          <span className="font-medium text-cyber-brown-muted">{label || 'Progress'}</span>
          {showValue && (
            <span className="tabular-nums text-cyber-brown-muted">
              {value} / {safeMax}
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-cyber-bg-alt shadow-[inset_0_1px_2px_rgba(59,47,42,0.06)] ${heightClass}`}
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={safeMax}
      >
        <div
          className={`progress-fill h-full rounded-full transition-all duration-700 ease-out ${colorClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
