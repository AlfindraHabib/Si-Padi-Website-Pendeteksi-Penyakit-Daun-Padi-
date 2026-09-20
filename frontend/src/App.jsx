import { Routes, Route } from 'react-router-dom'
import TopNav from './components/TopNav.jsx'
import BottomNav from './components/BottomNav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Deteksi from './pages/Deteksi.jsx'
import Hasil from './pages/Hasil.jsx'
import Pengetahuan from './pages/Pengetahuan.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <TopNav />
      <main className="flex-grow w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/deteksi" element={<Deteksi />} />
          <Route path="/hasil" element={<Hasil />} />
          <Route path="/pengetahuan" element={<Pengetahuan />} />
        </Routes>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
