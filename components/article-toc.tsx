"use client"

import { useEffect, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"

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
    }
  }

  if (tocItems.length === 0) {
    return null
  }

  return (
    <div className="hidden lg:block w-64 sticky top-0 h-screen border-l border-border bg-card/50 backdrop-blur-sm">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Table of Contents</h3>
        <ScrollArea className="h-[calc(100vh-80px)]">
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
        </ScrollArea>
      </div>
    </div>
  )
}
