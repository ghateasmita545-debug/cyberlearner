import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Home from './pages/Home'
import LevelMap from './pages/LevelMap'
import Learn from './pages/Learn'
import Customize from './pages/Customize'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/levels" element={<LevelMap />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/customize" element={<Customize />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
