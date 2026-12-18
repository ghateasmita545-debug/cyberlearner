import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const pageMeta = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Your CyberTech journey hub.',
  },
  '/levels': {
    title: 'Level Map',
    subtitle: 'Track your path through the cybersecurity journey.',
  },
  '/learn': {
    title: 'Learn',
    subtitle: 'Study lessons and test your knowledge.',
  },
  '/customize': {
    title: 'Customize Dragon',
    subtitle: 'Personalize your cyber companion.',
  },
  '/achievements': {
    title: 'Achievements',
    subtitle: 'Celebrate the milestones you have earned.',
  },
}

function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const location = useLocation()
  const meta = location.pathname.startsWith('/learn')
    ? pageMeta['/learn']
    : pageMeta[location.pathname] || pageMeta['/']

  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-brown">
      <div className="flex min-h-screen">
        <Sidebar
          mobileOpen={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            title={meta.title}
            subtitle={location.pathname === '/' ? '' : meta.subtitle}
            onMenuClick={() => setMobileNavOpen(true)}
          />

          <main className="min-w-0 flex-1">
            <div className="page-container">
              <div key={location.pathname} className="page-transition">
                <Outlet />
              </div>
            </div>
          </main>

          <footer className="border-t border-cyber-border/70 px-4 py-4 text-xs text-cyber-brown-muted sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
              <span>CyberTech</span>
              <span className="text-cyber-brown-soft">Learn. Play. Grow.</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default AppLayout
