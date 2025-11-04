import { useState, useEffect } from 'react'
import { Article, Feed } from '@/lib/types'
import { storage } from '@/lib/storage'

export function useArticle() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedArticlesCount, setSavedArticlesCount] = useState(0)
  const [mounted, setMounted] = useState(false)

  // 从本地存储加载文章
  useEffect(() => {
    setMounted(true)

    const loadArticles = () => {
      const storedArticles = storage.getArticles()
      setArticles(storedArticles)
    }

    const loadSavedCount = () => {
      const savedArticles = storage.getSavedArticles()
      setSavedArticlesCount(savedArticles.length)
    }

    loadArticles()
    loadSavedCount()

    // 监听 storage 事件以实时更新
    const handleStorageChange = () => {
      loadArticles()
      loadSavedCount()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // 从 URL 抓取文章
  const fetchArticleFromUrl = async (url: string): Promise<Article | null> => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/fetch-article', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch article')
      }

      // 保存到本地存储
      storage.saveArticle(data.article)
      setArticles(prev => [data.article, ...prev])

      return data.article
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }

  // 标记文章为已读/未读
  const toggleRead = (articleId: string) => {
    const article = articles.find(a => a.id === articleId)
    if (article) {
      const updated = { ...article, read: !article.read }
      storage.updateArticle(articleId, { read: !article.read })
      setArticles(prev => prev.map(a => a.id === articleId ? updated : a))
    }
  }

  // 标记文章为星标/取消星标
  const toggleStar = (articleId: string) => {
    const article = articles.find(a => a.id === articleId)
    if (article) {
      const updated = { ...article, starred: !article.starred }
      storage.updateArticle(articleId, { starred: !article.starred })
      setArticles(prev => prev.map(a => a.id === articleId ? updated : a))
    }
  }

  // 保存文章到"稍后阅读"
  const saveForLater = (articleId: string) => {
    const article = articles.find(a => a.id === articleId)
    if (article) {
      storage.saveArticleForLater(article)
      // 立即更新保存文章数量
      setSavedArticlesCount(storage.getSavedArticles().length)
    }
  }

  // 删除文章
  const deleteArticle = (articleId: string) => {
    storage.deleteArticle(articleId)
    setArticles(prev => prev.filter(a => a.id !== articleId))
  }

  return {
    articles,
    loading,
    error,
    savedArticlesCount,
    mounted,
    fetchArticleFromUrl,
    toggleRead,
    toggleStar,
    saveForLater,
    deleteArticle,
  }
}
