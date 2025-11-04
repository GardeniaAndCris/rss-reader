"use client"

import { Rss, Star, Clock, Bookmark, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useFeed } from "@/hooks/use-feed"
import { useArticle } from "@/hooks/use-article"

interface SidebarProps {
  onSelectFeed?: (feedId: string | null) => void
  onSelectFolder?: (folder: string) => void
  selectedFeed?: string | null
  selectedFolder?: string | null
}

export function Sidebar({ onSelectFeed, onSelectFolder, selectedFeed, selectedFolder }: SidebarProps) {
  const { feeds, deleteFeed, mounted: feedsMounted } = useFeed()
  const { articles, savedArticlesCount, mounted: articlesMounted } = useArticle()

  // 计算智能文件夹计数 (只在客户端挂载后计算，避免 hydration 错误)
  const starredCount = articlesMounted ? articles.filter(a => a.starred).length : 0
  const recentCount = articlesMounted ? articles.length : 0

  const handleDeleteFeed = (e: React.MouseEvent, feedId: string) => {
    e.stopPropagation()
    if (confirm("Are you sure you want to delete this feed?")) {
      deleteFeed(feedId)
    }
  }

  return (
    <div className="flex flex-col h-full bg-sidebar">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-xl font-bold text-sidebar-foreground">Reader</h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 sm:p-3 space-y-1">
          {/* Smart Folders */}
          <div className="mb-4">
            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Smart Folders
            </p>
            <Button
              variant="ghost"
              className={`w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent active:bg-sidebar-accent/80 touch-manipulation ${
                selectedFolder === "starred" ? "bg-sidebar-accent" : ""
              }`}
              onClick={() => onSelectFolder?.("starred")}
            >
              <Star className="mr-3 h-4 w-4" />
              Starred
              {articlesMounted && <span className="ml-auto text-xs text-muted-foreground">{starredCount}</span>}
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent active:bg-sidebar-accent/80 touch-manipulation ${
                selectedFolder === "recent" ? "bg-sidebar-accent" : ""
              }`}
              onClick={() => onSelectFolder?.("recent")}
            >
              <Clock className="mr-3 h-4 w-4" />
              All Items
              {articlesMounted && <span className="ml-auto text-xs text-muted-foreground">{recentCount}</span>}
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent active:bg-sidebar-accent/80 touch-manipulation ${
                selectedFolder === "saved" ? "bg-sidebar-accent" : ""
              }`}
              onClick={() => onSelectFolder?.("saved")}
            >
              <Bookmark className="mr-3 h-4 w-4" />
              Read Later
              {articlesMounted && <span className="ml-auto text-xs text-muted-foreground">{savedArticlesCount}</span>}
            </Button>
          </div>

          {/* Feeds */}
          <div>
            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Feeds</p>
            {!feedsMounted ? (
              <p className="px-3 py-2 text-sm text-muted-foreground">Loading...</p>
            ) : feeds.length === 0 ? (
              <p className="px-3 py-2 text-sm text-muted-foreground">No feeds yet. Add one to get started!</p>
            ) : (
              feeds.map((feed) => (
                <div key={feed.id} className="relative group">
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent active:bg-sidebar-accent/80 pr-10 touch-manipulation ${
                      selectedFeed === feed.id ? "bg-sidebar-accent" : ""
                    }`}
                    onClick={() => onSelectFeed?.(feed.id)}
                  >
                    <Rss className="mr-3 h-4 w-4 flex-shrink-0" />
                    <span className="truncate text-sm">{feed.title}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{feed.unreadCount}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity touch-manipulation"
                    onClick={(e) => handleDeleteFeed(e, feed.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
