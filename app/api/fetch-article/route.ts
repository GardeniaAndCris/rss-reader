import { NextRequest, NextResponse } from 'next/server'
import { extract } from '@extractus/article-extractor'
import * as cheerio from 'cheerio'

// 从 HTML 中提取摘要
function extractSummary(html: string, description?: string | null): string {
  if (description && description.length > 50) {
    return description
  }

  // 使用 cheerio 提取第一段文本
  const $ = cheerio.load(html)

  // 尝试找到第一个有实质内容的段落
  let summary = ''
  $('p').each((i, elem) => {
    const text = $(elem).text().trim()
    if (text.length > 100 && !summary) {
      summary = text
      return false // break
    }
  })

  // 如果没找到，从全文提取
  if (!summary) {
    const fullText = $.text().replace(/\s+/g, ' ').trim()
    summary = fullText.substring(0, 300)
  }

  // 限制长度
  if (summary.length > 300) {
    summary = summary.substring(0, 297) + '...'
  }

  return summary || description || 'No summary available'
}

// 转换相对 URL 为绝对 URL
function toAbsoluteUrl(imageUrl: string, baseUrl: string): string {
  try {
    // 如果已经是绝对 URL，直接返回
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      return imageUrl
    }

    // 处理协议相对 URL (//example.com/image.jpg)
    if (imageUrl.startsWith('//')) {
      const base = new URL(baseUrl)
      return `${base.protocol}${imageUrl}`
    }

    // 处理相对 URL
    const base = new URL(baseUrl)
    if (imageUrl.startsWith('/')) {
      return `${base.origin}${imageUrl}`
    } else {
      return new URL(imageUrl, baseUrl).href
    }
  } catch {
    return imageUrl
  }
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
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

    // 检测是否是微信公众号链接
    const isWechatArticle = url.includes('mp.weixin.qq.com')

    // 构建请求头
    const headers: Record<string, string> = {
      'User-Agent': isWechatArticle
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.38(0x18002634) NetType/WIFI Language/zh_CN'
        : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    }

    // 为微信文章添加特殊头
    if (isWechatArticle) {
      headers['Referer'] = 'https://mp.weixin.qq.com/'
      headers['sec-fetch-dest'] = 'document'
      headers['sec-fetch-mode'] = 'navigate'
      headers['sec-fetch-site'] = 'none'
    }

    // 抓取文章内容
    const article = await extract(url, { headers })

    if (!article) {
      const errorMessage = isWechatArticle
        ? '无法提取微信文章内容。微信公众号文章可能需要验证或有访问限制。建议:\n1. 尝试在微信中打开文章\n2. 复制文章内容手动粘贴\n3. 使用文章分享链接'
        : '无法提取文章内容,请检查链接是否有效'

      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 404 }
      )
    }

    // 提取并优化摘要
    const excerpt = extractSummary(article.content || '', article.description)

    // 处理图片 URL（转换为绝对路径）
    let imageUrl = article.image
    if (imageUrl) {
      imageUrl = toAbsoluteUrl(imageUrl, url)
    }

    // 构建响应数据
    const articleData = {
      id: `article_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: article.title || 'Untitled',
      content: article.content || '',
      htmlContent: article.content || '',
      excerpt: excerpt,
      author: article.author || undefined,
      source: article.source || new URL(url).hostname,
      sourceUrl: article.source || url,
      publishedAt: article.published ? new Date(article.published) : new Date(),
      url: url,
      imageUrl: imageUrl || undefined,
      starred: false,
      read: false,
    }

    return NextResponse.json({
      success: true,
      article: articleData,
    })
  } catch (error) {
    console.error('Error fetching article:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch article',
      },
      { status: 500 }
    )
  }
}
