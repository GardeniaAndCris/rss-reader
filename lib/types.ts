// 核心数据类型定义

export interface Article {
  id: string
  title: string
  content: string
  htmlContent?: string
  excerpt: string
  author?: string
  source: string
  sourceUrl?: string
  publishedAt: Date
  url: string
  imageUrl?: string
  starred: boolean
  read: boolean
  savedAt?: Date
  feedId?: string
  tags?: string[]
}

export interface Feed {
  id: string
  title: string
  url: string
  siteUrl?: string
  description?: string
  imageUrl?: string
  category?: string
  unreadCount: number
  lastFetchedAt?: Date
  createdAt: Date
}

export interface SavedArticle extends Article {
  savedAt: Date
  readingProgress?: number
}

export interface Folder {
  id: string
  name: string
  icon?: string
  count: number
  type: 'smart' | 'custom'
}

export interface ArticleFilter {
  feedId?: string
  starred?: boolean
  read?: boolean
  folder?: string
  searchQuery?: string
}

export interface FetchArticleResult {
  success: boolean
  article?: Article
  error?: string
}
