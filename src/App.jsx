import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingFlowers from './components/FloatingFlowers.jsx'
import HomePage from './pages/HomePage.jsx'
import AwardsPage from './pages/AwardsPage.jsx'
import LORPage from './pages/LORPage.jsx'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-pink-50 relative">
        <FloatingFlowers count={30} section="global" />
        <Header />
        <main className="flex-1 pt-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/lor" element={<LORPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
