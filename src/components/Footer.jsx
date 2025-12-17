import './Footer.css'

const Footer = () => {
  // Плавная прокрутка по ссылкам из футера
  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault()
    const target = document.getElementById(sectionId)
    if (target) {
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
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ГБОУ СОШ-ДС 22</h3>
            <p>Образование, которое открывает возможности</p>
          </div>
          <div className="footer-section">
            <h4>Быстрые ссылки</h4>
            <ul>
              <li><a href="#home" onClick={(e) => handleScrollToSection(e, 'home')}>Главная</a></li>
              <li><a href="#about" onClick={(e) => handleScrollToSection(e, 'about')}>О школе</a></li>
              <li><a href="#teachers" onClick={(e) => handleScrollToSection(e, 'teachers')}>Учителя</a></li>
              <li><a href="#news" onClick={(e) => handleScrollToSection(e, 'news')}>Новости</a></li>
              <li><a href="#achievements" onClick={(e) => handleScrollToSection(e, 'achievements')}>Достижения</a></li>
              <li><a href="#contacts" onClick={(e) => handleScrollToSection(e, 'contacts')}>Контакты</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Социальные сети</h4>
            <div className="social-links">
              <span className="social-link-disabled">VK</span>
              <span className="social-link-disabled">Telegram</span>
              <span className="social-link-disabled">YouTube</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 ГБОУ СОШ-ДС 22. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

