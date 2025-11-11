"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@/components/ui/visually-hidden"
import { Star, Share2, Bookmark, ExternalLink, Trash2 } from "lucide-react"
import { useArticle } from "@/hooks/use-article"
import { formatDistanceToNow } from "date-fns"
import { toast } from "sonner"
import { useState, useEffect, useRef } from "react"
import { ArticleToc } from "@/components/article-toc"

interface ArticleViewProps {
  articleId: string | null
  onArticleDeleted?: () => void
}

export function ArticleView({ articleId, onArticleDeleted }: ArticleViewProps) {
  const { articles, toggleStar, toggleRead, saveForLater, deleteArticle } = useArticle()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const article = articles.find(a => a.id === articleId)

  // 处理HTML内容中的图片URL
  useEffect(() => {
    if (!contentRef.current || !article) return

    const processImages = () => {
      const images = contentRef.current?.querySelectorAll('img')
      if (!images || images.length === 0) return

      images.forEach((img) => {
        // 跳过已处理的图片
        if (img.dataset.processed === 'true') return
        img.dataset.processed = 'true'

        // 转换相对URL为绝对URL
        const src = img.getAttribute('src')
        if (src && !src.startsWith('http://') && !src.startsWith('https://') && !src.startsWith('data:')) {
          try {
            const baseUrl = article.sourceUrl || article.url
            if (baseUrl) {
              const absoluteUrl = new URL(src, baseUrl).href
              img.setAttribute('src', absoluteUrl)
              console.log('Converted URL:', src, '->', absoluteUrl)
            }
          } catch (e) {
            console.error('Failed to convert image URL:', src, e)
          }
        }

        // 如果图片已经加载完成,直接标记
        if (img.complete && img.naturalHeight !== 0) {
          img.classList.add('image-loaded')
          return
        }

        // 添加加载中样式
        img.classList.add('image-loading')

        // 图片加载成功
        const handleLoad = () => {
          img.classList.remove('image-loading')
          img.classList.add('image-loaded')
        }

        // 图片加载失败
        const handleError = () => {
          img.classList.remove('image-loading')
          img.classList.add('image-error')
          img.alt = img.alt || '图片加载失败'
          console.warn('Image failed to load:', img.src)
        }

        // 点击图片放大预览
        const handleClick = (e: Event) => {
          e.preventDefault()
          const imgSrc = img.getAttribute('src')
          if (imgSrc && !img.classList.contains('image-error')) {
            setPreviewImage(imgSrc)
          }
        }

        // 移除旧的事件监听器
        img.removeEventListener('load', handleLoad)
        img.removeEventListener('error', handleError)
        img.removeEventListener('click', handleClick as EventListener)

        // 添加新的事件监听器
        img.addEventListener('load', handleLoad, { once: true })
        img.addEventListener('error', handleError, { once: true })
        img.addEventListener('click', handleClick as EventListener)

        // 添加可点击样式
        img.style.cursor = 'pointer'

        // 设置懒加载
        if (!img.loading) {
          img.loading = 'lazy'
        }
      })
    }

    // 立即处理一次
    processImages()

    // 使用 MutationObserver 监听 DOM 变化
    const observer = new MutationObserver(() => {
      processImages()
    })

    observer.observe(contentRef.current, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
    }
  }, [article?.id, article?.url, article?.sourceUrl])

  // 重置图片状态当文章改变时
  useEffect(() => {
    setImageLoaded(false)
    setImageError(false)
  }, [articleId])

  // 自动标记为已读
  useEffect(() => {
    if (article && !article.read) {
      const timer = setTimeout(() => toggleRead(article.id), 1000)
      return () => clearTimeout(timer)
    }
  }, [article?.id, article?.read, toggleRead])

  if (!articleId) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">Select an article to read</div>
    )
  }

  if (!article) {
    return <div className="flex items-center justify-center h-full text-muted-foreground">Article not found</div>
  }

  const handleStar = () => {
    toggleStar(article.id)
    toast.success(article.starred ? "Removed from starred" : "Added to starred")
  }

  const handleSave = () => {
    saveForLater(article.id)
    toast.success("Saved for later reading")
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(article.url)
      toast.success("Link copied to clipboard")
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const handleOpen = () => {
    window.open(article.url, "_blank")
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this article?")) {
      deleteArticle(article.id)
      toast.success("Article deleted")
      onArticleDeleted?.()
    }
  }

  const formatDate = (date: Date) => {
    try {
      return formatDistanceToNow(new Date(date), { addSuffix: true })
    } catch {
      return "Unknown date"
    }
  }

  return (
    <div className="h-full flex overflow-hidden">
      <ScrollArea className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 overflow-hidden">
        {/* Article Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance leading-tight text-foreground break-words hyphens-auto">{article.title}</h1>
          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 flex-wrap">
            {article.author && (
              <>
                <span className="font-medium text-foreground break-words">{article.author}</span>
                <span>·</span>
              </>
            )}
            <span className="whitespace-nowrap">{formatDate(article.publishedAt)}</span>
            <span>·</span>
            <span className="break-words max-w-[200px] sm:max-w-none">{article.source}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
            <Button variant="ghost" size="sm" onClick={handleStar} className="touch-manipulation">
              <Star className={`h-4 w-4 sm:mr-2 ${article.starred ? "fill-primary text-primary" : ""}`} />
              <span className="hidden sm:inline">{article.starred ? "Starred" : "Star"}</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSave} className="touch-manipulation">
              <Bookmark className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleShare} className="touch-manipulation">
              <Share2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleOpen} className="touch-manipulation">
              <ExternalLink className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Open</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleDelete} className="text-destructive hover:text-destructive touch-manipulation">
              <Trash2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Delete</span>
            </Button>
          </div>
        </div>

        {/* Article Image */}
        {article.imageUrl && !imageError && (
          <div className="mb-6 sm:mb-8 relative">
            {/* Loading placeholder */}
            {!imageLoaded && (
              <div className="w-full h-48 sm:h-64 bg-muted animate-pulse rounded-lg" />
            )}

            <img
              src={article.imageUrl}
              alt={article.title}
              className={`w-full rounded-lg transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0 absolute top-0'
              }`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true)
                setImageLoaded(false)
              }}
            />
          </div>
        )}

        {/* Article Content */}
        <div
          ref={contentRef}
          className="prose prose-neutral dark:prose-invert max-w-none prose-sm sm:prose-base overflow-hidden"
          dangerouslySetInnerHTML={{ __html: article.htmlContent || article.content }}
          style={{
            fontSize: "16px",
            lineHeight: "1.7",
            wordWrap: "break-word",
            overflowWrap: "break-word",
            wordBreak: "break-word",
            maxWidth: "100%",
          }}
        />

        <style jsx global>{`
          /* 全局文字换行优化 */
          .prose * {
            word-wrap: break-word;
            overflow-wrap: break-word;
            max-width: 100%;
          }

          /* 标题优化 */
          .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
            scroll-margin-top: 2rem;
            word-break: break-word;
            hyphens: auto;
          }
          .prose h2 {
            font-size: 1.25rem;
            font-weight: 700;
            margin-top: 1.5rem;
            margin-bottom: 0.75rem;
            color: var(--color-foreground);
            line-height: 1.4;
          }
          @media (min-width: 640px) {
            .prose h2 {
              font-size: 1.5rem;
              margin-top: 2rem;
              margin-bottom: 1rem;
              line-height: 1.3;
            }
          }
          .prose h3 {
            font-size: 1.125rem;
            font-weight: 600;
            margin-top: 1.25rem;
            margin-bottom: 0.5rem;
            color: var(--color-foreground);
            line-height: 1.4;
          }
          @media (min-width: 640px) {
            .prose h3 {
              font-size: 1.25rem;
              margin-top: 1.5rem;
              margin-bottom: 0.75rem;
              line-height: 1.3;
            }
          }

          /* 段落优化 */
          .prose p {
            margin-bottom: 1rem;
            color: var(--color-foreground);
            line-height: 1.8;
            word-break: break-word;
            hyphens: auto;
          }
          @media (min-width: 640px) {
            .prose p {
              margin-bottom: 1.25rem;
              line-height: 1.85;
            }
          }

          /* 段落首行缩进(可选) */
          .prose p + p {
            text-indent: 0;
          }
          .prose ul, .prose ol {
            margin-top: 1rem;
            margin-bottom: 1rem;
            padding-left: 1.25rem;
          }
          @media (min-width: 640px) {
            .prose ul, .prose ol {
              margin-bottom: 1.25rem;
              padding-left: 1.5rem;
            }
          }
          .prose li {
            margin-bottom: 0.5rem;
            color: var(--color-foreground);
            word-break: break-word;
            hyphens: auto;
          }

          /* 链接优化 - 防止长 URL 溢出 */
          .prose a {
            color: var(--color-primary);
            text-decoration: underline;
            word-break: break-all;
            overflow-wrap: break-word;
            hyphens: auto;
          }

          /* 强制文本元素换行 */
          .prose strong, .prose em, .prose code {
            word-break: break-word;
            overflow-wrap: break-word;
          }
          /* 图片样式 - 移动端优化 */
          .prose img {
            border-radius: 0.5rem;
            margin: 1rem auto;
            max-width: 100%;
            width: 100%;
            height: auto;
            transition: opacity 0.3s ease;
            display: block;
            cursor: pointer;
            object-fit: contain;
          }
          @media (min-width: 640px) {
            .prose img {
              margin: 1.5rem auto;
              width: auto;
              max-width: 100%;
            }
          }

          /* 移动端图片容器 */
          @media (max-width: 639px) {
            .prose img {
              max-height: 300px;
              object-fit: cover;
            }
          }

          /* 图片加载状态 */
          .prose img.image-loading {
            opacity: 0.5;
            background: hsl(var(--muted));
            min-height: 200px;
          }

          .prose img.image-loaded {
            opacity: 1;
          }

          /* 图片加载失败样式 */
          .prose img.image-error {
            opacity: 0.6;
            border: 2px dashed hsl(var(--border));
            background: hsl(var(--muted) / 0.3);
            min-height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
          }

          .prose img.image-error::before {
            content: '🖼️ ' attr(alt);
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: hsl(var(--muted-foreground));
            font-size: 0.875rem;
            text-align: center;
            padding: 1rem;
            white-space: pre-wrap;
          }

          /* Code block styles */
          .prose pre {
            background: hsl(var(--muted) / 0.5);
            border: 1px solid hsl(var(--border));
            border-radius: 0.5rem;
            padding: 1rem;
            margin: 1.5rem 0;
            overflow-x: auto;
            overflow-y: hidden;
            font-size: 0.875rem;
            line-height: 1.6;
            position: relative;
            max-width: 100%;
            white-space: pre;
            word-wrap: normal;
          }
          @media (min-width: 640px) {
            .prose pre {
              padding: 1.25rem;
              margin: 2rem 0;
              font-size: 0.9rem;
              line-height: 1.7;
            }
          }

          /* 行内代码优化 */
          .prose code:not(pre code) {
            background: hsl(var(--muted) / 0.5);
            padding: 0.2em 0.4em;
            border-radius: 0.25rem;
            font-size: 0.875em;
            word-break: break-word;
            white-space: pre-wrap;
          }

          /* 改进代码块滚动条样式 */
          .prose pre::-webkit-scrollbar {
            height: 8px;
          }
          .prose pre::-webkit-scrollbar-track {
            background: hsl(var(--muted) / 0.3);
            border-radius: 4px;
          }
          .prose pre::-webkit-scrollbar-thumb {
            background: hsl(var(--muted-foreground) / 0.3);
            border-radius: 4px;
          }
          .prose pre::-webkit-scrollbar-thumb:hover {
            background: hsl(var(--muted-foreground) / 0.5);
          }

          /* 行内代码 */
          .prose code {
            background: hsl(var(--muted) / 0.6);
            border: 1px solid hsl(var(--border) / 0.5);
            border-radius: 0.25rem;
            padding: 0.2rem 0.4rem;
            font-size: 0.85em;
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            color: hsl(var(--foreground));
            font-weight: 500;
          }

          /* 代码块内的 code 标签 */
          .prose pre code {
            background: transparent;
            border: none;
            padding: 0;
            font-size: inherit;
            border-radius: 0;
            color: inherit;
            font-weight: 400;
            display: block;
            white-space: pre;
            word-break: normal;
            overflow-wrap: normal;
          }

          /* Blockquote styles */
          .prose blockquote {
            border-left: 3px solid hsl(var(--primary));
            padding-left: 0.75rem;
            margin: 1rem 0;
            font-style: italic;
            color: hsl(var(--muted-foreground));
            word-break: break-word;
            overflow-wrap: break-word;
          }
          @media (min-width: 640px) {
            .prose blockquote {
              border-left-width: 4px;
              padding-left: 1rem;
              margin: 1.5rem 0;
            }
          }

          /* Blockquote 内的段落 */
          .prose blockquote p {
            word-break: break-word;
            overflow-wrap: break-word;
          }

          /* Table styles - 移动端优化 */
          .prose table {
            width: 100%;
            border-collapse: collapse;
            margin: 1.5rem 0;
            font-size: 0.875rem;
            display: block;
            overflow-x: auto;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            border-radius: 0.5rem;
            max-width: 100%;
          }
          @media (min-width: 640px) {
            .prose table {
              margin: 2rem 0;
              font-size: 1rem;
              display: table;
            }
          }

          /* 表格单元格优化 */
          .prose th, .prose td {
            border: 1px solid hsl(var(--border));
            padding: 0.5rem 0.75rem;
            text-align: left;
            word-break: break-word;
            overflow-wrap: break-word;
            min-width: 80px;
          }
          @media (min-width: 640px) {
            .prose th, .prose td {
              padding: 0.75rem 1rem;
              min-width: auto;
            }
          }
          .prose th {
            background: hsl(var(--muted));
            font-weight: 600;
            color: var(--color-foreground);
          }
          .prose tbody tr:hover {
            background: hsl(var(--muted) / 0.3);
          }

          /* 强调文本 */
          .prose strong {
            color: var(--color-foreground);
            font-weight: 600;
          }

          .prose em {
            color: var(--color-foreground);
          }

          /* 水平分割线 */
          .prose hr {
            border: none;
            border-top: 2px solid hsl(var(--border));
            margin: 2rem 0;
          }

          /* 链接悬停效果 */
          .prose a:hover {
            color: hsl(var(--primary));
            text-decoration: underline;
          }

          /* 列表样式改进 */
          .prose ul li::marker {
            color: hsl(var(--primary));
          }

          .prose ol li::marker {
            color: hsl(var(--primary));
            font-weight: 600;
          }
        `}</style>
      </article>
    </ScrollArea>

    {/* Table of Contents */}
    <ArticleToc contentRef={contentRef} />

    {/* Image Preview Dialog */}
    <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>Image Preview</DialogTitle>
        </VisuallyHidden>
        {previewImage && (
          <div className="relative w-full h-full flex items-center justify-center bg-black/90">
            <img
              src={previewImage}
              alt="Preview"
              className="max-w-full max-h-[95vh] object-contain"
              onClick={() => setPreviewImage(null)}
              style={{ cursor: 'zoom-out' }}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
    </div>
  )
}
