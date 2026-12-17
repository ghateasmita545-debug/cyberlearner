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
      ? 'bg-cyber-red'
      : color === 'brown'
        ? 'bg-cyber-brown'
        : 'bg-cyber-blue'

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
        className={`w-full overflow-hidden rounded-full bg-cyber-bg-alt ${heightClass}`}
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={safeMax}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
