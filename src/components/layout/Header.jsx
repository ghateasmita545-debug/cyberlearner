import { useProgress } from '../../hooks/useProgressCore'

function Header({ title, subtitle, onMenuClick }) {
  const { xp, levelNumber, currentLevel } = useProgress()

  return (
    <header className="sticky top-0 z-30 border-b border-cyber-border/80 bg-cyber-bg/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyber-border bg-white text-cyber-brown-muted hover:text-cyber-brown lg:hidden"
            aria-label="Open navigation menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-brown-soft">
              CyberTech
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-cyber-brown sm:text-2xl">
              {title}
            </h1>
            {subtitle && <p className="mt-1 text-sm text-cyber-brown-muted">{subtitle}</p>}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:hidden">
          <div className="flex items-center gap-2 rounded-full border border-cyber-border bg-white px-2.5 py-1.5 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyber-blue">
              L{levelNumber}
            </span>
            <span className="h-1 w-1 rounded-full bg-cyber-border-dark" aria-hidden="true" />
            <span className="text-xs font-semibold tabular-nums text-cyber-brown">{xp} XP</span>
          </div>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="rounded-xl border border-cyber-border bg-white px-3 py-2 text-right shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
              Current rank
            </p>
            <p className="mt-0.5 text-sm font-semibold text-cyber-brown">
              Level {String(levelNumber).padStart(2, '0')} <span className="text-cyber-brown-soft">·</span>{' '}
              <span className="text-cyber-blue">{currentLevel?.title || 'Computer & Internet'}</span>
              <span className="ml-2 text-xs font-medium text-cyber-brown-muted">{xp} XP</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

function MenuIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default Header
