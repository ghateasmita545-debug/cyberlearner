/**
 * DragonDisplay
 * -------------
 * Reusable placeholder/display container for the CyberTech dragon companion.
 * The final realistic/semi-realistic 3D cyber dragon asset will be inserted here
 * in a later step (image, canvas, or 3D renderer) without rebuilding the app.
 */
function DragonDisplay({
  name = 'Your Dragon',
  stage = 'Egg',
  mood = 'Ready to learn',
  className = '',
  size = 'lg',
}) {
  const sizeClasses = {
    sm: 'min-h-[220px]',
    md: 'min-h-[300px]',
    lg: 'min-h-[360px] sm:min-h-[420px]',
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-cyber-border bg-gradient-to-b from-white to-cyber-bg-alt ${sizeClasses[size] || sizeClasses.lg} ${className}`}
    >
      {/* Subtle tech background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(59,47,42,0.10) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyber-blue/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyber-red/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top labels */}
      <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyber-border bg-white/90 px-3 py-1 text-xs font-medium text-cyber-brown-muted shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-cyber-blue" />
          Companion Active
        </span>
        <span className="inline-flex rounded-full border border-cyber-red/15 bg-cyber-red-soft/70 px-3 py-1 text-xs font-medium text-cyber-red">
          Stage: {stage}
        </span>
      </div>

      {/* Dragon asset slot */}
      <div className="relative z-10 flex h-full min-h-[inherit] flex-col items-center justify-center px-6 py-16 text-center">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
          {/* Outer ring / shield-inspired frame */}
          <div className="absolute inset-0 rounded-full border border-cyber-border-dark/70 bg-white/50" />
          <div className="absolute inset-3 rounded-full border border-cyber-blue/20 bg-gradient-to-b from-cyber-blue-soft/60 to-white/40" />
          <div className="absolute inset-8 rounded-full border border-dashed border-cyber-border-dark/70" />

          {/* Inner placeholder mark (not a dragon cartoon) */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyber-blue/20 bg-white/80 shadow-sm sm:h-28 sm:w-28">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-12 w-12 text-cyber-blue"
              aria-hidden="true"
            >
              <path
                d="M12 3 20 6.5V11c0 5.25-3.4 8.9-8 10-4.6-1.1-8-4.75-8-10V6.5L12 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 10.5 12 8l3.5 2.5-1.3 4L12 16l-2.2-1.5-1.3-4Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M12 8v8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold tracking-wide text-cyber-brown">{name}</p>
        <p className="mt-1 text-sm text-cyber-brown-muted">{mood}</p>
        <p className="mt-4 max-w-xs text-xs leading-relaxed text-cyber-brown-soft">
          Realistic cyber dragon asset will appear here in a future step.
        </p>
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-cyber-border/70 bg-white/70 px-4 py-3 text-xs backdrop-blur">
        <span className="font-medium text-cyber-brown-muted">Cyber Guardian Companion</span>
        <span className="text-cyber-brown-soft">Asset slot ready</span>
      </div>
    </div>
  )
}

export default DragonDisplay
