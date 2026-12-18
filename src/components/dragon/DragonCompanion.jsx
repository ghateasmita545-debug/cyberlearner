import CyberDragonArt from './CyberDragonArt'
import { getMood, getStageName } from '../../data/dragonData'

/**
 * DragonCompanion
 * ---------------
 * Reusable, state-driven dragon companion.
 * Progression/quiz systems control its props; this component only renders.
 */
function DragonCompanion({
  stage = 'egg',
  mood = 'idle',
  name = 'Nova',
  color = 'steel-blue',
  accessories = [],
  size = 'md',
  message,
  className = '',
  showMessage = true,
  imageSrc = null,
}) {
  const moodInfo = getMood(mood)
  const stageName = getStageName(stage)
  const moodId = moodInfo.id || 'idle'

  const sizeClasses = {
    sm: 'h-24 w-24',
    md: 'h-32 w-32 sm:h-36 sm:w-36',
    lg: 'h-44 w-44',
  }

  return (
    <div
      className={`flex min-w-0 max-w-full items-center gap-4 rounded-2xl border border-cyber-border bg-gradient-to-b from-white to-white/80 p-4 shadow-card transition-shadow duration-200 ${className}`}
      data-stage={stageName}
      data-mood={moodId}
      aria-label={`${name} ${stageName} dragon companion, ${moodInfo.label.toLowerCase()}`}
    >
      <div className={`relative shrink-0 ${sizeClasses[size] || sizeClasses.md}`}>
        <div className="absolute inset-x-2 bottom-1 h-4 rounded-full bg-cyber-brown/10 blur-md" aria-hidden="true" />
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${name}, ${stageName} stage cyber dragon`}
            draggable="false"
            className="relative h-full w-full select-none object-contain"
          />
        ) : (
          <CyberDragonArt stage={stageName} mood={mood} color={color} accessories={accessories} className="relative h-full w-full" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyber-blue">
          Cyber Dragon
        </p>
        <p className="mt-1 text-base font-semibold text-cyber-brown">{name}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-full border border-cyber-border bg-cyber-surface-muted px-2.5 py-1 text-[11px] font-medium text-cyber-brown-muted">
            {stageName}
          </span>
          <span className="rounded-full border border-cyber-blue/15 bg-cyber-blue-soft/60 px-2.5 py-1 text-[11px] font-medium text-cyber-blue-dark">
            {moodInfo.label}
          </span>
        </div>
        {showMessage && (
          <p className="mt-2 text-xs leading-relaxed text-cyber-brown-muted">
            {message || moodInfo.text}
          </p>
        )}
      </div>
    </div>
  )
}

export default DragonCompanion
