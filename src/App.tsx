import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ScoreHome from './pages/ScoreHome'
import ScoreSetup from './pages/ScoreSetup'
import ScorePlay from './pages/ScorePlay'
import ScoreResult from './pages/ScoreResult'
import RulesList from './pages/RulesList'
import RuleDetail from './pages/RuleDetail'
import Recipes from './pages/Recipes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/score" element={<ScoreHome />} />
      <Route path="/score/new/:presetId" element={<ScoreSetup />} />
      <Route path="/score/play" element={<ScorePlay />} />
      <Route path="/score/result" element={<ScoreResult />} />
      <Route path="/rules" element={<RulesList />} />
      <Route path="/rules/:id" element={<RuleDetail />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
