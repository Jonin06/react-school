import { useEffect, useRef } from 'react'
import './Contacts.css'

const Contacts = () => {
  const cardsRef = useRef([])

  useEffect(() => {
    // Анимация для карточек контактов
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1'
          entry.target.style.transform = 'translateY(0)'
        }
      })
    }, observerOptions)

    cardsRef.current.forEach(card => {
      if (card) {
        card.style.opacity = '0'
        card.style.transform = 'translateY(30px)'
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
        observer.observe(card)
      }
    })

    return () => {
      cardsRef.current.forEach(card => {
        if (card) observer.unobserve(card)
      })
    }
  }, [])

  const contacts = [
    { icon: '📍', title: 'Адрес', text: 'Россия, г. Назрань\nул. Радужная 7, ' },
    { icon: '📞', title: 'Телефон', text: '+7 (963) 398-15-45' },
    { icon: '✉️', title: 'Email', text: 'info@school22.ru\ndirector@school22.ru' },

  ]

  return (
    <section id="contacts" className="contacts">
      <div className="container">
        <h2 className="section-title">Контакты</h2>
        <div className="contacts-grid">
          {contacts.map((contact, index) => (
            <div 
              key={index}
              className="contact-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="contact-icon">{contact.icon}</div>
              <h3>{contact.title}</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{contact.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contacts




