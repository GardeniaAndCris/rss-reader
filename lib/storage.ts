// 本地存储服务 - 使用 localStorage 和 IndexedDB

import { Article, Feed, SavedArticle } from './types'

const STORAGE_KEYS = {
  ARTICLES: 'reeder_articles',
  FEEDS: 'reeder_feeds',
  SAVED_ARTICLES: 'reeder_saved_articles',
}

// localStorage 辅助函数
export const storage = {
  // 文章相关
  getArticles: (): Article[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.ARTICLES)
    return data ? JSON.parse(data) : []
  },

  saveArticle: (article: Article): void => {
    if (typeof window === 'undefined') return
    const articles = storage.getArticles()
    const existingIndex = articles.findIndex(a => a.id === article.id)

    if (existingIndex >= 0) {
      articles[existingIndex] = article
    } else {
      articles.unshift(article)
    }

    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles))
  },

  deleteArticle: (articleId: string): void => {
    if (typeof window === 'undefined') return
    const articles = storage.getArticles()
    const filtered = articles.filter(a => a.id !== articleId)
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(filtered))
  },

  updateArticle: (articleId: string, updates: Partial<Article>): void => {
    if (typeof window === 'undefined') return
    const articles = storage.getArticles()
    const index = articles.findIndex(a => a.id === articleId)

    if (index >= 0) {
      articles[index] = { ...articles[index], ...updates }
      localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles))
    }
  },

  // Feed 相关
  getFeeds: (): Feed[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.FEEDS)
    return data ? JSON.parse(data) : []
  },

  saveFeed: (feed: Feed): void => {
    if (typeof window === 'undefined') return
    const feeds = storage.getFeeds()
    const existingIndex = feeds.findIndex(f => f.id === feed.id)

    if (existingIndex >= 0) {
      feeds[existingIndex] = feed
    } else {
      feeds.push(feed)
    }

    localStorage.setItem(STORAGE_KEYS.FEEDS, JSON.stringify(feeds))
  },

  deleteFeed: (feedId: string): void => {
    if (typeof window === 'undefined') return
    const feeds = storage.getFeeds()
    const filtered = feeds.filter(f => f.id !== feedId)
    localStorage.setItem(STORAGE_KEYS.FEEDS, JSON.stringify(filtered))

    // 同时删除该 feed 下的所有文章
    const articles = storage.getArticles()
    const filteredArticles = articles.filter(a => a.feedId !== feedId)
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(filteredArticles))
  },

  // 已保存文章相关
  getSavedArticles: (): SavedArticle[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.SAVED_ARTICLES)
    return data ? JSON.parse(data) : []
  },

  saveArticleForLater: (article: Article): void => {
    if (typeof window === 'undefined') return
    const savedArticles = storage.getSavedArticles()
    const savedArticle: SavedArticle = {
      ...article,
      savedAt: new Date(),
    }

    const existingIndex = savedArticles.findIndex(a => a.id === article.id)
    if (existingIndex >= 0) {
      savedArticles[existingIndex] = savedArticle
    } else {
      savedArticles.unshift(savedArticle)
    }

    localStorage.setItem(STORAGE_KEYS.SAVED_ARTICLES, JSON.stringify(savedArticles))
  },

  removeSavedArticle: (articleId: string): void => {
    if (typeof window === 'undefined') return
    const savedArticles = storage.getSavedArticles()
    const filtered = savedArticles.filter(a => a.id !== articleId)
    localStorage.setItem(STORAGE_KEYS.SAVED_ARTICLES, JSON.stringify(filtered))
  },

  // 清空所有数据
  clearAll: (): void => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS.ARTICLES)
    localStorage.removeItem(STORAGE_KEYS.FEEDS)
    localStorage.removeItem(STORAGE_KEYS.SAVED_ARTICLES)
  },
}
