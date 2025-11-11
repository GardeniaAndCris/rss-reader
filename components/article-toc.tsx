"use client"

import { useEffect, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { List } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

interface TocItem {
  id: string
  text: string
  level: number
}

interface ArticleTocProps {
  contentRef: React.RefObject<HTMLDivElement>
}

export function ArticleToc({ contentRef }: ArticleTocProps) {
  const [tocItems, setTocItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>("")
  const [sheetOpen, setSheetOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const isMobile = useIsMobile()

  // 防止 hydration 错误
  useEffect(() => {
    setMounted(true)
  }, [])

  // 提取标题并生成目录
  useEffect(() => {
    if (!contentRef.current) return

    const headings = contentRef.current.querySelectorAll("h1, h2, h3, h4, h5, h6")
    const items: TocItem[] = []

    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.substring(1))
      const text = heading.textContent || ""

      // 如果标题没有 id，添加一个
      let id = heading.id
      if (!id) {
        id = `heading-${index}-${text.toLowerCase().replace(/\s+/g, "-").substring(0, 30)}`
        heading.id = id
      }

      items.push({ id, text, level })
    })

    setTocItems(items)
  }, [contentRef])

  // 监听滚动，高亮当前标题
  useEffect(() => {
    if (tocItems.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-80px 0px -80% 0px",
      }
    )

    tocItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      tocItems.forEach(({ id }) => {
        const element = document.getElementById(id)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [tocItems])

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      // 在移动端点击后关闭抽屉
      if (isMobile) {
        setSheetOpen(false)
      }
    }
  }

  if (tocItems.length === 0) {
    return null
  }

  // TOC 内容组件（桌面端和移动端共用）
  const TocContent = () => (
    <nav className="space-y-1">
      {tocItems.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.id)}
          className={`block w-full text-left text-xs py-1.5 px-2 rounded transition-colors hover:bg-accent touch-manipulation ${
            activeId === item.id
              ? "text-primary font-medium bg-accent"
              : "text-muted-foreground"
          }`}
          style={{
            paddingLeft: `${(item.level - 1) * 0.75 + 0.5}rem`,
          }}
        >
          {item.text}
        </button>
      ))}
    </nav>
  )

  // 移动端：悬浮按钮 + 抽屉
  if (isMobile) {
    // 防止 hydration 错误
    if (!mounted) {
      return null
    }

    return (
      <>
        {/* 悬浮按钮 */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button
              size="icon"
              variant="outline"
              className="fixed bottom-20 right-4 z-50 h-12 w-12 rounded-full shadow-lg"
            >
              <List className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <SheetHeader>
              <SheetTitle>Table of Contents</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-100px)] mt-4">
              <TocContent />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </>
    )
  }

  // 桌面端：侧边栏
  return (
    <div className="hidden lg:block w-64 sticky top-0 h-screen border-l border-border bg-card/50 backdrop-blur-sm">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Table of Contents</h3>
        <ScrollArea className="h-[calc(100vh-80px)]">
          <TocContent />
        </ScrollArea>
      </div>
    </div>
  )
}
