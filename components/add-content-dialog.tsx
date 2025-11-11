"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Loader2 } from "lucide-react"
import { useArticle } from "@/hooks/use-article"
import { useFeed } from "@/hooks/use-feed"
import { toast } from "sonner"

export function AddContentDialog() {
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [articleUrl, setArticleUrl] = useState("")
  const [feedUrl, setFeedUrl] = useState("")

  const { fetchArticleFromUrl, loading: articleLoading } = useArticle()
  const { addFeed, loading: feedLoading } = useFeed()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!articleUrl.trim()) {
      toast.error("Please enter a valid URL")
      return
    }

    const article = await fetchArticleFromUrl(articleUrl)

    if (article) {
      toast.success("Article saved successfully!")
      setArticleUrl("")
      setOpen(false)
    } else {
      toast.error("Failed to fetch article. Please check the URL and try again.")
    }
  }

  const handleAddFeed = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!feedUrl.trim()) {
      toast.error("Please enter a valid RSS feed URL")
      return
    }

    const result = await addFeed(feedUrl)

    if (result.feed) {
      toast.success(`Feed added successfully! ${result.articles.length} articles imported.`)
      setFeedUrl("")
      setOpen(false)
    } else {
      toast.error("Failed to add feed. Please check the URL and try again.")
    }
  }

  // Prevent hydration mismatch by only rendering after mount
  if (!mounted) {
    return (
      <Button size="sm" className="gap-2" disabled>
        <Plus className="h-4 w-4" />
        Add Content
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Add Content
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Content</DialogTitle>
          <DialogDescription>
            Save an article or subscribe to an RSS feed
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="article" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="article">Article</TabsTrigger>
            <TabsTrigger value="feed">RSS Feed</TabsTrigger>
          </TabsList>

          <TabsContent value="article" className="space-y-4">
            <form onSubmit={handleAddArticle} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="article-url">Article URL</Label>
                <Input
                  id="article-url"
                  type="url"
                  placeholder="https://example.com/article"
                  value={articleUrl}
                  onChange={(e) => setArticleUrl(e.target.value)}
                  disabled={articleLoading}
                />
                <p className="text-sm text-muted-foreground">
                  Enter the URL of an article you want to save and read later
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={articleLoading}>
                {articleLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Fetching Article...
                  </>
                ) : (
                  "Save Article"
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="feed" className="space-y-4">
            <form onSubmit={handleAddFeed} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="feed-url">RSS Feed URL</Label>
                <Input
                  id="feed-url"
                  type="url"
                  placeholder="https://example.com/feed.xml"
                  value={feedUrl}
                  onChange={(e) => setFeedUrl(e.target.value)}
                  disabled={feedLoading}
                />
                <p className="text-sm text-muted-foreground">
                  Enter the URL of an RSS feed to subscribe to
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={feedLoading}>
                {feedLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding Feed...
                  </>
                ) : (
                  "Add Feed"
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
