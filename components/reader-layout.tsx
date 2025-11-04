"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ArticleList } from "@/components/article-list"
import { ArticleView } from "@/components/article-view"
import { AddContentDialog } from "@/components/add-content-dialog"
import { Button } from "@/components/ui/button"
import { Menu, Moon, Sun, ArrowLeft, List } from "lucide-react"
import { Toaster } from "@/components/ui/sonner"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { useIsMobile } from "@/hooks/use-mobile"
import { VisuallyHidden } from "@/components/ui/visually-hidden"

export function ReaderLayout() {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null)
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null)
  const [selectedFolder, setSelectedFolder] = useState<string | null>("recent")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileListOpen, setMobileListOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const isMobile = useIsMobile()

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const handleSelectFeed = (feedId: string | null) => {
    setSelectedFeed(feedId)
    setSelectedFolder(null)
    setSelectedArticle(null)
  }

  const handleSelectFolder = (folder: string) => {
    setSelectedFolder(folder)
    setSelectedFeed(null)
    setSelectedArticle(null)
  }

  const handleArticleDeleted = () => {
    setSelectedArticle(null)
  }

  const handleSelectArticle = (articleId: string | null) => {
    setSelectedArticle(articleId)
    if (isMobile) {
      setMobileListOpen(false)
    }
  }

  // 获取当前视图标题
  const getViewTitle = () => {
    if (selectedFolder === "starred") return "Starred"
    if (selectedFolder === "saved") return "Read Later"
    if (selectedFolder === "recent") return "All Items"
    if (selectedFeed) {
      return "Feed Articles"
    }
    return "All Items"
  }

  // 移动端布局
  if (isMobile) {
    return (
      <div className="flex h-screen overflow-hidden bg-background">
        {/* 移动端侧边栏 */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-[280px] p-0">
            <VisuallyHidden>
              <SheetTitle>Navigation Menu</SheetTitle>
            </VisuallyHidden>
            <Sidebar
              onSelectFeed={handleSelectFeed}
              onSelectFolder={handleSelectFolder}
              selectedFeed={selectedFeed}
              selectedFolder={selectedFolder}
            />
          </SheetContent>
        </Sheet>

        {/* 移动端文章列表 */}
        <Sheet open={mobileListOpen} onOpenChange={setMobileListOpen}>
          <SheetContent side="left" className="w-full p-0">
            <VisuallyHidden>
              <SheetTitle>Article List</SheetTitle>
            </VisuallyHidden>
            <div className="flex flex-col h-full bg-card">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSidebarOpen(true)}
                    className="text-foreground"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                  <h1 className="text-lg font-semibold text-foreground">{getViewTitle()}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <AddContentDialog />
                  <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground">
                    {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </Button>
                </div>
              </div>
              <ArticleList
                selectedArticle={selectedArticle}
                onSelectArticle={handleSelectArticle}
                feedId={selectedFeed}
                folder={selectedFolder}
              />
            </div>
          </SheetContent>
        </Sheet>

        {/* 移动端主视图 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {selectedArticle ? (
            <>
              <div className="flex items-center gap-2 p-3 border-b border-border bg-card">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileListOpen(true)}
                  className="text-foreground"
                >
                  <List className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground">
                  {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </div>
              <div className="flex-1 overflow-auto">
                <ArticleView articleId={selectedArticle} onArticleDeleted={handleArticleDeleted} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center bg-muted/30">
              <div className="text-center space-y-4 px-6">
                <List className="h-16 w-16 mx-auto text-muted-foreground/40" />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">No Article Selected</h2>
                  <p className="text-muted-foreground">Tap the list button to browse articles</p>
                </div>
                <Button onClick={() => setMobileListOpen(true)} variant="default">
                  <List className="h-4 w-4 mr-2" />
                  Browse Articles
                </Button>
              </div>
            </div>
          )}
        </div>

        <Toaster />
      </div>
    )
  }

  // 桌面端布局
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* 桌面端侧边栏 */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 border-r border-border bg-sidebar overflow-hidden`}
      >
        <Sidebar
          onSelectFeed={handleSelectFeed}
          onSelectFolder={handleSelectFolder}
          selectedFeed={selectedFeed}
          selectedFolder={selectedFolder}
        />
      </aside>

      {/* 桌面端主内容 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 文章列表 */}
        <div className="w-96 border-r border-border flex flex-col bg-card">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-foreground"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-lg font-semibold text-foreground">{getViewTitle()}</h1>
            </div>
            <div className="flex items-center gap-2">
              <AddContentDialog />
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
          <ArticleList
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
            feedId={selectedFeed}
            folder={selectedFolder}
          />
        </div>

        {/* 阅读视图 */}
        <div className="flex-1 overflow-auto">
          <ArticleView articleId={selectedArticle} onArticleDeleted={handleArticleDeleted} />
        </div>
      </div>

      <Toaster />
    </div>
  )
}
