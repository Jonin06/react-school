import { useEffect, useRef, useState } from 'react'
import './Teachers.css'

const Teachers = () => {
  const cardsRef = useRef([])
  const [showAllTeachers, setShowAllTeachers] = useState(false)

  // Анимация карточек учителей
  useEffect(() => {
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
  }, [showAllTeachers])

  const teachers = [
    {
      name: 'Соколова Елена Викторовна',
      subject: 'Математика',
      experience: '25 лет',
      qualification: 'Высшая категория',
      achievements: 'Заслуженный учитель РФ, победитель конкурса "Учитель года"',
      icon: '🔢'
    },
    {
      name: 'Морозов Андрей Сергеевич',
      subject: 'Физика',
      experience: '20 лет',
      qualification: 'Высшая категория',
      achievements: 'Автор учебных пособий, подготовил 15 призеров олимпиад',
      icon: '⚛️'
    },
    {
      name: 'Иванова Татьяна Михайловна',
      subject: 'Русский язык и литература',
      experience: '18 лет',
      qualification: 'Высшая категория',
      achievements: 'Эксперт ЕГЭ, куратор школьного литературного клуба',
      icon: '📖'
    },
    {
      name: 'Кузнецов Павел Олегович',
      subject: 'Информатика',
      experience: '15 лет',
      qualification: 'Первая категория',
      achievements: 'Руководитель IT-кружка, призер конкурсов по робототехнике',
      icon: '💻'
    },
    {
      name: 'Васильева Ольга Алексеевна',
      subject: 'Химия',
      experience: '22 года',
      qualification: 'Высшая категория',
      achievements: 'Доктор педагогических наук, автор научных статей',
      icon: '🧪'
    },
    {
      name: 'Новиков Максим Игоревич',
      subject: 'История',
      experience: '19 лет',
      qualification: 'Высшая категория',
      achievements: 'Кандидат исторических наук, организатор исторических конференций',
      icon: '📜'
    },
    {
      name: 'Лебедева Мария Дмитриевна',
      subject: 'Биология',
      experience: '17 лет',
      qualification: 'Высшая категория',
      achievements: 'Руководитель экологического проекта, участник международных конференций',
      icon: '🔬'
    },
    {
      name: 'Попова Анна Владимировна',
      subject: 'Английский язык',
      experience: '16 лет',
      qualification: 'Высшая категория',
      achievements: 'Носитель языка, подготовка к международным экзаменам',
      icon: '🌍'
    }
  ]

  // Показываем либо всех, либо только первых 4
  const displayedTeachers = showAllTeachers ? teachers : teachers.slice(0, 4)

  return (
    <section id="teachers" className="teachers">
      <div className="container">
        <h2 className="section-title">Наши учителя</h2>
        <p className="section-subtitle">
          Профессиональный коллектив опытных педагогов, преданных своему делу
        </p>
        <div className={`teachers-grid ${showAllTeachers ? 'show-all' : ''}`}>
          {displayedTeachers.map((teacher, index) => (
            <div 
              key={index}
              className="teacher-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="teacher-icon">{teacher.icon}</div>
              <h3 className="teacher-name">{teacher.name}</h3>
              <div className="teacher-subject">{teacher.subject}</div>
              <div className="teacher-info">
                <div className="teacher-detail">
                  <span className="detail-label">Опыт:</span>
                  <span className="detail-value">{teacher.experience}</span>
                </div>
                <div className="teacher-detail">
                  <span className="detail-label">Категория:</span>
                  <span className="detail-value">{teacher.qualification}</span>
                </div>
              </div>
              <div className="teacher-achievements">{teacher.achievements}</div>
            </div>
          ))}
        </div>
        {!showAllTeachers && (
          <div className="teachers-button-wrapper">
            <button 
              className="btn-show-teachers"
              onClick={() => setShowAllTeachers(true)}
            >
              Показать всех учителей ({teachers.length})
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Teachers

