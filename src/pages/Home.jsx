import AchievementSummaryCard from '../components/home/AchievementSummaryCard'
import ContinueJourneyCard from '../components/home/ContinueJourneyCard'
import CurrentJourneyCard from '../components/home/CurrentJourneyCard'
import DragonHero from '../components/home/DragonHero'
import DragonStatusCard from '../components/home/DragonStatusCard'
import LearningProgressCard from '../components/home/LearningProgressCard'
import QuickActionsCard from '../components/home/QuickActionsCard'
import RecentActivityCard from '../components/home/RecentActivityCard'
import WelcomeSection from '../components/home/WelcomeSection'
import XPCard from '../components/home/XPCard'
import { useHomeDashboard } from '../hooks/useHomeDashboard'

function Home() {
  const data = useHomeDashboard()

  return (
    <div className="space-y-6 sm:space-y-8">
      <WelcomeSection data={data} />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)]">
        <div className="min-w-0 space-y-6">
          <DragonHero data={data} />
          <ContinueJourneyCard data={data} />
        </div>

        <aside className="flex min-w-0 flex-col gap-5">
          <CurrentJourneyCard data={data} />
          <XPCard data={data} />
          <LearningProgressCard data={data} />
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <AchievementSummaryCard data={data} />
        <DragonStatusCard data={data} />
        <RecentActivityCard data={data} />
      </section>

      <QuickActionsCard data={data} />
    </div>
  )
}

export default Home
