"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Star, Trash2 } from "lucide-react"
import { useArticle } from "@/hooks/use-article"
import { storage } from "@/lib/storage"
import { Article } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface ArticleListProps {
  selectedArticle: string | null
  onSelectArticle: (id: string) => void
  feedId?: string | null
  folder?: string | null
}

export function ArticleList({ selectedArticle, onSelectArticle, feedId, folder }: ArticleListProps) {
  const { articles: allArticles, mounted, deleteArticle } = useArticle()
  const [savedArticles, setSavedArticles] = useState<Article[]>([])

  // 加载保存的文章（仅在客户端）
  useEffect(() => {
    if (mounted && folder === "saved") {
      setSavedArticles(storage.getSavedArticles())
    }
  }, [mounted, folder])

  // 根据选择的 feed 或文件夹过滤文章
  let displayArticles: Article[] = []

  if (!mounted) {
    // SSR 时显示空列表，避免 hydration 错误
    displayArticles = []
  } else if (feedId) {
    displayArticles = allArticles.filter(a => a.feedId === feedId)
  } else if (folder === "starred") {
    displayArticles = allArticles.filter(a => a.starred)
  } else if (folder === "saved") {
    displayArticles = savedArticles
  } else if (folder === "recent") {
    displayArticles = allArticles
  }

  // 按发布时间排序
  displayArticles.sort((a, b) => {
    const dateA = new Date(a.publishedAt).getTime()
    const dateB = new Date(b.publishedAt).getTime()
    return dateB - dateA
  })

  const formatDate = (date: Date) => {
    try {
      return formatDistanceToNow(new Date(date), { addSuffix: true })
    } catch {
      return "Unknown date"
    }
  }

  const handleDelete = (e: React.MouseEvent, articleId: string) => {
    e.stopPropagation()
    if (confirm("Are you sure you want to delete this article?")) {
      deleteArticle(articleId)
      toast.success("Article deleted")
      if (selectedArticle === articleId) {
        onSelectArticle("")
      }
    }
  }

  if (displayArticles.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground p-4 text-center">
        <p>No articles yet. Add a feed or save an article to get started!</p>
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1">
      <div className="divide-y divide-border">
        {displayArticles.map((article) => (
          <div key={article.id} className="relative group">
            <button
              onClick={() => onSelectArticle(article.id)}
              className={`w-full text-left p-4 pr-12 transition-colors hover:bg-accent active:bg-accent/80 touch-manipulation ${
                selectedArticle === article.id ? "bg-accent" : ""
              } ${article.read ? "opacity-60" : ""}`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3
                  className={`font-medium text-sm sm:text-base leading-snug text-balance ${
                    article.read ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {article.title}
                </h3>
                {article.starred && <Star className="h-4 w-4 fill-primary text-primary flex-shrink-0" />}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mb-2">{article.source}</p>
              <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">{article.excerpt}</p>
              <p className="text-xs text-muted-foreground mt-2">{formatDate(article.publishedAt)}</p>
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive touch-manipulation"
              onClick={(e) => handleDelete(e, article.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
