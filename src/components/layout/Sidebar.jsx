import { NavLink } from 'react-router-dom'
import { getStageName } from '../../data/dragonData'
import { useProgress } from '../../hooks/useProgressCore'
import { useDragon } from '../../hooks/useDragon'

const navItems = [
  {
    to: '/',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    to: '/levels',
    label: 'Level Map',
    icon: MapIcon,
  },
  {
    to: '/learn',
    label: 'Learn',
    icon: LearnIcon,
  },
  {
    to: '/customize',
    label: 'Customize',
    icon: CustomizeIcon,
  },
  {
    to: '/achievements',
    label: 'Achievements',
    icon: TrophyIcon,
  },
]

function Sidebar({ mobileOpen, onClose }) {
  const { xp, currentLevel } = useProgress()
  const { dragon } = useDragon()
  const stage = getStageName(dragon.stage)
  const levelsCompleted = dragon.progression?.levelsCompleted ?? 0

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-cyber-brown/20 backdrop-blur-[1px] transition-opacity lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-cyber-border bg-[#FBF7F1] px-4 py-5 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyber-blue text-white shadow-sm">
              <ShieldIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold leading-none tracking-tight text-cyber-brown">
                Cyber<span className="text-cyber-blue">Tech</span>
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyber-brown-soft">
                Learning Adventure
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyber-border bg-white text-cyber-brown-muted hover:text-cyber-brown lg:hidden"
            aria-label="Close navigation menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 px-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-brown-soft">
            Navigation
          </p>
        </div>

        <nav className="mt-3 flex flex-1 flex-col gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue ${
                    isActive
                      ? 'bg-cyber-blue-soft text-cyber-blue-dark ring-1 ring-inset ring-cyber-blue/15'
                      : 'text-cyber-brown-muted hover:bg-white hover:text-cyber-brown'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-cyber-blue/20 bg-white text-cyber-blue'
                          : 'border-transparent bg-cyber-bg-alt/70 text-cyber-brown-muted group-hover:border-cyber-border group-hover:bg-white group-hover:text-cyber-brown'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyber-blue" aria-hidden="true" />
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-6 rounded-2xl border border-cyber-border bg-white/70 p-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyber-red" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-brown-muted">
              Companion status
            </p>
          </div>
          <p className="mt-3 text-sm font-medium text-cyber-brown">
            {dragon.name} · {stage}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-cyber-brown-muted">
            Level {currentLevel.order} in progress · {levelsCompleted} level{levelsCompleted === 1 ? '' : 's'} cleared together.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-cyber-brown-muted">
            {xp} XP earned. Learn, earn XP, and grow together on your journey.
          </p>
        </div>
      </aside>
    </>
  )
}

function ShieldIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3 20 6.5V11c0 5.25-3.4 8.9-8 10-4.6-1.1-8-4.75-8-10V6.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-4.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MapIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2v-13Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 4.5v13M15 6.5v13" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function LearnIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 6.5A2.5 2.5 0 0 1 7.5 4H20v13H7.5A2.5 2.5 0 0 0 5 19.5v-13Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M5 17.5A2.5 2.5 0 0 1 7.5 15H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CustomizeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3v2.5M12 18.5V21M4.22 7.22l1.77 1.77M18.01 14.99l1.77 1.77M3 12h2.5M18.5 12H21M4.22 16.78l1.77-1.77M18.01 9.01l1.77-1.77"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function TrophyIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8 5.5H5.5v1.8A3.2 3.2 0 0 0 8.7 10.5M16 5.5h2.5v1.8a3.2 3.2 0 0 1-3.2 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 12.5V16m-3 3.5h6m-5-3.5h4v3.5h-4V16Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default Sidebar
