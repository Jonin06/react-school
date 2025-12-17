import { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLinkClick = (e, targetId) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const target = document.getElementById(targetId)
    if (target) {
      // Учитываем высоту хедера при скролле
      const headerOffset = 80
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar">
        <div className="container">
          <div className="nav-wrapper">
            <div className="logo">
              <h1>ГБОУ СОШ-ДС 22</h1>
            </div>
            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="#home" className="nav-link" onClick={(e) => handleLinkClick(e, 'home')}>Главная</a></li>
              <li><a href="#about" className="nav-link" onClick={(e) => handleLinkClick(e, 'about')}>О школе</a></li>
              <li><a href="#teachers" className="nav-link" onClick={(e) => handleLinkClick(e, 'teachers')}>Учителя</a></li>
              <li><a href="#news" className="nav-link" onClick={(e) => handleLinkClick(e, 'news')}>Новости</a></li>
              <li><a href="#achievements" className="nav-link" onClick={(e) => handleLinkClick(e, 'achievements')}>Достижения</a></li>
              <li><a href="#contacts" className="nav-link" onClick={(e) => handleLinkClick(e, 'contacts')}>Контакты</a></li>
            </ul>
            <button className="menu-toggle" onClick={toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header

