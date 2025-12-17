// Работа с VK API для получения постов группы школы
const VK_GROUP_ID = '218674791'
const VK_GROUP_DOMAIN = 'public218674791'

// Форматируем пост из VK под наш формат
const formatVKPost = (post) => {
  const textLines = post.text.split('\n').filter(line => line.trim())
  const title = textLines[0]?.substring(0, 150).trim() || 'Новость школы'
  const description = post.text.length > 400 
    ? post.text.substring(0, 400).trim() + '...' 
    : post.text.trim()

  return {
    id: post.id,
    date: new Date(post.date * 1000).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }),
    title: title,
    description: description,
    attachments: post.attachments || []
  }
}

// Получаем последние посты из VK группы
export const getVKPosts = async (count = 6) => {
  try {
    const apiUrl = `https://api.vk.com/method/wall.get?domain=${VK_GROUP_DOMAIN}&count=${count}&v=5.131`
    
    // Из-за CORS нужно использовать прокси, пробуем разные
    const proxyUrls = [
      `https://api.allorigins.win/get?url=${encodeURIComponent(apiUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(apiUrl)}`
    ]

    for (const proxyUrl of proxyUrls) {
      try {
        const response = await fetch(proxyUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          }
        })

        if (!response.ok) continue

        const proxyData = await response.json()
        let data

        // Прокси возвращают данные по-разному, обрабатываем
        if (proxyData.contents) {
          data = typeof proxyData.contents === 'string' 
            ? JSON.parse(proxyData.contents) 
            : proxyData.contents
        } else {
          data = proxyData
        }

        if (data.error) {
          console.warn('VK API Error:', data.error)
          continue
        }

        if (data.response && data.response.items) {
          const posts = data.response.items
            .filter(post => post.text && post.text.trim().length > 0)
            .map(formatVKPost)

          if (posts.length > 0) {
            return posts
          }
        }
      } catch (proxyError) {
        console.warn('Ошибка прокси:', proxyError)
        continue
      }
    }

    // Если прокси не работают, пробуем напрямую (скорее всего не сработает из-за CORS, но попробуем)
    try {
      const response = await fetch(apiUrl)
      const data = await response.json()

      if (!data.error && data.response && data.response.items) {
        return data.response.items
          .filter(post => post.text && post.text.trim().length > 0)
          .map(formatVKPost)
      }
    } catch (directError) {
      console.warn('Прямой запрос к VK API не удался:', directError)
    }

    return []
  } catch (error) {
    console.error('Ошибка при получении постов из VK:', error)
    return []
  }
}

// Для получения инфы о группе нужен токен, пока не используем
export const getVKGroupInfo = async () => {
  return null
}

