import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          const headerHeight = 80
          const elementPosition = element.offsetTop - headerHeight
          window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const headerHeight = 80
        const elementPosition = element.offsetTop - headerHeight
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        })
      }
    }
    setIsMenuOpen(false)
  }

  const navItems = [
    { path: '/', label: 'About', scrollId: 'about' },
    { path: '/', label: 'Projects', scrollId: 'projects' },
    { path: '/awards', label: 'Awards' },
    { path: '/lor', label: 'LOR' }
  ]

  const isActive = (item) => {
    if (item.path === '/awards' || item.path === '/lor') {
      return location.pathname === item.path
    }
    return false
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50 backdrop-blur-sm">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent">
            Imaya Varsha
          </Link>
          
          <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block`}>
            <ul className="flex flex-col md:flex-row gap-2">
              {navItems.map((item) => (
                <li key={item.path + (item.scrollId || '')}>
                  <Link
                    to={item.path}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      isActive(item)
                        ? 'bg-pink-500 text-white'
                        : 'text-gray-700 hover:bg-pink-200 active:bg-pink-400'
                    }`}
                    onClick={(e) => {
                      if (item.scrollId) {
                        e.preventDefault()
                        scrollToSection(item.scrollId)
                      } else {
                        // Scroll to top when navigating to different pages
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }
                      setIsMenuOpen(false)
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-6 h-0.5 bg-pink-500 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-pink-500 my-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-pink-500 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></div>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
