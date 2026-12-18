import CyberDragonArt from './CyberDragonArt'
import { getAccessoryById, getDragonColor, getMood, getStageName } from '../../data/dragonData'

/**
 * DragonDisplay
 * -------------
 * Reusable Cyber Dragon hero component.
 *
 * Default rendering uses CyberDragonArt, an original stage/mood-aware visual.
 * To replace it with a final rendered 3D asset, pass `imageSrc` or update the
 * default import. No page layout changes are required.
 *
 * Supported props:
 * - evolutionStage: 'egg' | 'baby' | 'teen' | 'guardian' (or display name)
 * - dragonName
 * - color
 * - accessories
 * - mood: 'idle' | 'happy' | 'thinking' | 'celebrating'
 * - size: 'sm' | 'md' | 'lg' | 'hero'
 */
function DragonDisplay({
  evolutionStage,
  stage,
  dragonName,
  name,
  color = 'steel-blue',
  accessories = [],
  mood = 'idle',
  size = 'lg',
  description = 'Learn. Protect. Evolve.',
  className = '',
  imageSrc = null,
}) {
  const stageName = getStageName(evolutionStage || stage || 'baby')
  const resolvedName = dragonName || name || 'Your Dragon'
  const colorInfo = getDragonColor(color)
  const moodInfo = getMood(mood)
  const moodId = moodInfo.id || 'idle'

  const sizeClasses = {
    sm: 'min-h-[260px]',
    md: 'min-h-[340px]',
    lg: 'min-h-[420px] xl:min-h-[480px]',
    hero: 'min-h-[480px] lg:min-h-[560px] xl:min-h-[620px]',
  }

  const artSizeClasses = {
    sm: 'h-44 sm:h-52',
    md: 'h-56 sm:h-64',
    lg: 'h-64 sm:h-80 xl:h-96',
    hero: 'h-72 sm:h-96 lg:h-[420px] xl:h-[470px]',
  }

  const moodBadgeClasses = {
    idle: 'border-cyber-border bg-white/85 text-cyber-brown-muted',
    happy: 'border-cyber-blue/20 bg-cyber-blue-soft text-cyber-blue-dark',
    thinking: 'border-cyber-border bg-cyber-surface-muted text-cyber-brown-muted',
    celebrating: 'border-cyber-red/20 bg-cyber-red-soft text-cyber-red',
    excited: 'border-cyber-blue/20 bg-cyber-blue-soft text-cyber-blue-dark',
  }

  return (
    <section
      className={`group relative isolate flex min-w-0 max-w-full flex-col overflow-hidden rounded-3xl border border-cyber-border bg-[#FBF8F3] shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover ${sizeClasses[size] || sizeClasses.lg} ${className}`}
      data-stage={stageName}
      data-mood={moodId}
      aria-label={`${resolvedName}, ${stageName} stage cyber dragon companion`}
    >
      {/* Warm, clean environment */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.28]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(59,47,42,0.14) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-cyber-blue/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-64 w-64 rounded-full bg-cyber-red/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top metadata */}
      <div className="relative z-20 flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyber-blue/15 bg-white/90 px-3 py-1.5 text-xs font-semibold text-cyber-blue-dark shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-blue" />
            Cyber Dragon
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyber-red/15 bg-cyber-red-soft/80 px-3 py-1.5 text-xs font-semibold text-cyber-red">
            Evolution: {stageName}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${moodBadgeClasses[moodId] || moodBadgeClasses.idle}`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: colorInfo.accent }}
            aria-hidden="true"
          />
          {moodInfo.label}
        </span>
      </div>

      {/* Dragon art */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 pt-6 sm:px-8">
        <div className={`relative flex w-full max-w-full items-center justify-center ${artSizeClasses[size] || artSizeClasses.lg}`}>
          <div
            className="absolute inset-x-10 bottom-1 h-10 rounded-full bg-cyber-brown/10 blur-xl"
            aria-hidden="true"
          />
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`${resolvedName}, ${stageName} stage cyber dragon`}
              draggable="false"
              className="h-full w-full select-none object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              style={{
                filter: `drop-shadow(0 18px 24px ${colorInfo.accent}2E) drop-shadow(0 4px 8px rgba(15,23,42,0.16))`,
              }}
            />
          ) : (
            <CyberDragonArt
              stage={stageName}
              mood={mood}
              color={color}
              accessories={accessories}
              className="h-full w-full transition-transform duration-300 group-hover:scale-[1.015]"
            />
          )}
        </div>
      </div>

      {/* Information footer */}
      <div className="relative z-20 mt-auto border-t border-cyber-border/70 bg-white/75 px-5 py-4 backdrop-blur sm:px-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
              Cyber Dragon
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-cyber-brown sm:text-3xl">
              {resolvedName}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cyber-brown-muted">
              <span>Evolution: <span className="font-semibold text-cyber-brown">{stageName}</span></span>
              <span>Status: <span className="font-semibold text-cyber-brown">Growing with you</span></span>
            </div>
            <p className="mt-2 text-sm font-medium tracking-wide text-cyber-blue">{description}</p>
            <p className="mt-1 text-xs leading-relaxed text-cyber-brown-soft">{moodInfo.text}</p>
          </div>

          {accessories.length > 0 && (
            <div className="flex flex-wrap gap-2 sm:max-w-xs sm:justify-end">
              {accessories.map((accessory) => (
                <span
                  key={accessory}
                  className="rounded-full border border-cyber-border bg-white px-3 py-1 text-xs font-medium text-cyber-brown-muted"
                >
                  {getAccessoryById(accessory).name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default DragonDisplay
