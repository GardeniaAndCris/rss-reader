import { NextRequest, NextResponse } from 'next/server'
import Parser from 'rss-parser'

const parser = new Parser({
  customFields: {
    feed: ['image'],
    item: ['media:content', 'content:encoded'],
  },
})

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json(
        { success: false, error: 'Feed URL is required' },
        { status: 400 }
      )
    }

    // 验证 URL 格式
    try {
      new URL(url)
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      )
    }

    // 解析 RSS feed
    const feed = await parser.parseURL(url)

    if (!feed) {
      return NextResponse.json(
        { success: false, error: 'Failed to parse RSS feed' },
        { status: 404 }
      )
    }

    // 构建 feed 数据
    const feedData = {
      id: `feed_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: feed.title || 'Untitled Feed',
      url: url,
      siteUrl: feed.link || undefined,
      description: feed.description || undefined,
      imageUrl: feed.image?.url || feed.itunes?.image || undefined,
      unreadCount: feed.items?.length || 0,
      lastFetchedAt: new Date(),
      createdAt: new Date(),
    }

    // 构建文章列表
    const articles = (feed.items || []).map((item, index) => ({
      id: `article_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
      title: item.title || 'Untitled',
      content: item['content:encoded'] || item.content || item.contentSnippet || '',
      htmlContent: item['content:encoded'] || item.content || '',
      excerpt: item.contentSnippet || item.content?.substring(0, 200) || '',
      author: item.creator || item.author || undefined,
      source: feed.title || 'Unknown',
      sourceUrl: feed.link || url,
      publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
      url: item.link || '',
      imageUrl: item.enclosure?.url || item['media:content']?.url || undefined,
      starred: false,
      read: false,
      feedId: feedData.id,
    }))

    return NextResponse.json({
      success: true,
      feed: feedData,
      articles: articles,
    })
  } catch (error) {
    console.error('Error parsing RSS feed:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to parse RSS feed',
      },
      { status: 500 }
    )
  }
}
