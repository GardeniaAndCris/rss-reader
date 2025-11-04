import { useState, useEffect } from 'react'
import { Feed, Article } from '@/lib/types'
import { storage } from '@/lib/storage'

export function useFeed() {
  const [feeds, setFeeds] = useState<Feed[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  // 从本地存储加载订阅源
  useEffect(() => {
    setMounted(true)

    const loadFeeds = () => {
      const storedFeeds = storage.getFeeds()
      setFeeds(storedFeeds)
    }

    loadFeeds()

    // 监听 storage 事件
    const handleStorageChange = () => {
      loadFeeds()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // 添加新的 RSS feed
  const addFeed = async (url: string): Promise<{ feed: Feed | null; articles: Article[] }> => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/parse-feed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to parse feed')
      }

      // 保存 feed 到本地存储
      storage.saveFeed(data.feed)
      setFeeds(prev => [...prev, data.feed])

      // 保存文章到本地存储
      data.articles.forEach((article: Article) => {
        storage.saveArticle(article)
      })

      return { feed: data.feed, articles: data.articles }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return { feed: null, articles: [] }
    } finally {
      setLoading(false)
    }
  }

  // 刷新 feed（重新获取文章）
  const refreshFeed = async (feedId: string): Promise<Article[]> => {
    const feed = feeds.find(f => f.id === feedId)
    if (!feed) {
      setError('Feed not found')
      return []
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/parse-feed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: feed.url }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to refresh feed')
      }

      // 更新 feed 的最后获取时间
      const updatedFeed = {
        ...feed,
        lastFetchedAt: new Date(),
        unreadCount: data.articles.length,
      }
      storage.saveFeed(updatedFeed)
      setFeeds(prev => prev.map(f => f.id === feedId ? updatedFeed : f))

      // 保存新文章
      data.articles.forEach((article: Article) => {
        storage.saveArticle(article)
      })

      return data.articles
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return []
    } finally {
      setLoading(false)
    }
  }

  // 删除 feed
  const deleteFeed = (feedId: string) => {
    storage.deleteFeed(feedId)
    setFeeds(prev => prev.filter(f => f.id !== feedId))
  }

  return {
    feeds,
    loading,
    error,
    mounted,
    addFeed,
    refreshFeed,
    deleteFeed,
  }
}
