import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import RendezVous from './pages/RendezVous'
import Blog from './pages/Blog'

export default function App() {
  return (
    <Routes>
      <Route path="services" element={<Services />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="rendez-vous" element={<RendezVous />} />
        <Route path="blog" element={<Blog />} />
      </Route>
    </Routes>
  )
}
