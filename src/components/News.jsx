import { useEffect, useRef, useState } from 'react'
import './News.css'
import { getVKPosts } from '../utils/vkApi'

const News = () => {
  const cardsRef = useRef([])
  const [newsItems, setNewsItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadVKPosts = async () => {
      setLoading(true)
      try {
        // Загружаем посты из VK
        const vkPosts = await getVKPosts(6)
        
        if (vkPosts.length > 0) {
          setNewsItems(vkPosts)
        } else {
          // Если VK не отвечает, показываем заглушку
          const defaultPosts = [
            {
              date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
              title: 'Новости школы',
              description: 'Следите за актуальными новостями нашей школы!'
            }
          ]
          setNewsItems(defaultPosts)
        }
      } catch (error) {
        console.error('Не удалось загрузить посты:', error)
        // В случае ошибки показываем хотя бы что-то
        setNewsItems([
          {
            date: new Date().toLocaleDateString('ru-RU'),
            title: 'Новости школы',
            description: 'Следите за актуальными новостями нашей школы.'
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    loadVKPosts()
  }, [])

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
  }, [newsItems])

  return (
    <section id="news" className="news">
      <div className="container">
        <h2 className="section-title">Последние новости</h2>
        {loading && (
          <div className="news-loading">
            <p>Загрузка новостей...</p>
          </div>
        )}
        <div className="news-grid">
          {newsItems.map((item, index) => (
            <article 
              key={index}
              className="news-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="news-date">{item.date}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News

