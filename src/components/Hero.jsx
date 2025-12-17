import './Hero.css'

const Hero = () => {
  // Плавный скролл к секции "О школе"
  const handleScrollToAbout = (e) => {
    e.preventDefault()
    const target = document.getElementById('about')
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
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h2 className="hero-title">
            Государственное бюджетное общеобразовательное учреждение 
            Средняя общеобразовательная школа - детский сад №22
          </h2>
          <p className="hero-subtitle">Образование. Развитие. Успех.</p>
          <p className="hero-description">
            Мы создаем образовательное пространство, где каждый ученик может раскрыть свой потенциал, 
            получить качественные знания и стать успешным человеком. Наша школа - это место, где 
            традиции встречаются с инновациями, а обучение превращается в увлекательное путешествие.
          </p>
          <a href="#about" className="btn btn-primary" onClick={handleScrollToAbout}>Узнать больше</a>
        </div>
      </div>
    </section>
  )
}

export default Hero

