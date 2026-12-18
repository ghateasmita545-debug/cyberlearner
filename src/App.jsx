import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProgressionBridge from './components/system/ProgressionBridge'
import AchievementBridge from './components/system/AchievementBridge'
import GameFeelBridge from './components/system/GameFeelBridge'
import AchievementToastHost from './components/achievements/AchievementToastHost'
import EvolutionModal from './components/dragon/EvolutionModal'
import Home from './pages/Home'
import LevelMap from './pages/LevelMap'
import Learn from './pages/Learn'
import Customize from './pages/Customize'
import Achievements from './pages/Achievements'
import ProgressProvider from './hooks/ProgressProvider.jsx'
import DragonProvider from './hooks/DragonProvider.jsx'
import AchievementProvider from './hooks/AchievementProvider.jsx'

function App() {
  return (
    <ProgressProvider>
      <DragonProvider>
        <AchievementProvider>
          <ProgressionBridge />
          <AchievementBridge />
          <GameFeelBridge />
          <EvolutionModal />
          <AchievementToastHost />
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/levels" element={<LevelMap />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/learn/:levelId" element={<Learn />} />
              <Route path="/customize" element={<Customize />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </AchievementProvider>
      </DragonProvider>
    </ProgressProvider>
  )
}

export default App
