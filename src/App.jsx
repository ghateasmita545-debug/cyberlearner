import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProgressionBridge from './components/system/ProgressionBridge'
import EvolutionModal from './components/dragon/EvolutionModal'
import Home from './pages/Home'
import LevelMap from './pages/LevelMap'
import Learn from './pages/Learn'
import Customize from './pages/Customize'
import ProgressProvider from './hooks/ProgressProvider.jsx'
import DragonProvider from './hooks/DragonProvider.jsx'

function App() {
  return (
    <ProgressProvider>
      <DragonProvider>
        <ProgressionBridge />
        <EvolutionModal />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/levels" element={<LevelMap />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:levelId" element={<Learn />} />
            <Route path="/customize" element={<Customize />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </DragonProvider>
    </ProgressProvider>
  )
}

export default App
