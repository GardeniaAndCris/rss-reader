# Reeder RSS Reader - 实现指南

## 功能概述

本项目现在已经实现了完整的 RSS 阅读器后台逻辑，具有以下核心功能：

### 1. 文章管理
- ✅ 从任意 URL 抓取文章内容并保存到本地
- ✅ 自动提取文章标题、作者、内容、图片等信息
- ✅ 标记文章为已读/未读
- ✅ 收藏（星标）文章
- ✅ 保存文章到"稍后阅读"列表

### 2. RSS Feed 订阅
- ✅ 添加 RSS/Atom feed 订阅源
- ✅ 自动解析 feed 并导入文章
- ✅ 查看每个 feed 的文章列表
- ✅ 删除不需要的 feed
- ✅ 显示未读文章数量

### 3. 本地存储
- ✅ 使用 localStorage 持久化所有数据
- ✅ 离线可用，无需数据库
- ✅ 实时同步数据变化

### 4. 智能文件夹
- ✅ All Items - 显示所有文章
- ✅ Starred - 显示收藏的文章
- ✅ Read Later - 显示保存的文章

## 技术架构

### 后端 API 路由

#### 1. `/api/fetch-article` (POST)
抓取单个网页文章内容

**请求体：**
```json
{
  "url": "https://example.com/article"
}
```

**响应：**
```json
{
  "success": true,
  "article": {
    "id": "article_xxx",
    "title": "文章标题",
    "content": "文章内容",
    "author": "作者",
    "source": "来源",
    "url": "原始链接",
    "imageUrl": "封面图",
    "publishedAt": "2025-01-01T00:00:00Z",
    "starred": false,
    "read": false
  }
}
```

**技术实现：**
- 使用 `@extractus/article-extractor` 库智能提取文章内容
- 自动识别标题、作者、正文、发布时间
- 提取文章封面图片
- 清理 HTML 标签，保留格式

#### 2. `/api/parse-feed` (POST)
解析 RSS/Atom feed

**请求体：**
```json
{
  "url": "https://example.com/feed.xml"
}
```

**响应：**
```json
{
  "success": true,
  "feed": {
    "id": "feed_xxx",
    "title": "Feed 标题",
    "url": "feed URL",
    "siteUrl": "网站 URL",
    "description": "描述",
    "imageUrl": "Logo",
    "unreadCount": 10
  },
  "articles": [...]
}
```

**技术实现：**
- 使用 `rss-parser` 库解析 RSS/Atom feeds
- 支持自定义字段提取
- 自动处理 content:encoded 和 media:content
- 批量导入文章

### 前端架构

#### 自定义 Hooks

**1. `useArticle()`**
管理文章相关操作
```typescript
const {
  articles,           // 所有文章列表
  loading,            // 加载状态
  error,              // 错误信息
  fetchArticleFromUrl, // 从 URL 抓取文章
  toggleRead,         // 切换已读状态
  toggleStar,         // 切换星标状态
  saveForLater,       // 保存到稍后阅读
  deleteArticle       // 删除文章
} = useArticle()
```

**2. `useFeed()`**
管理订阅源操作
```typescript
const {
  feeds,        // 订阅源列表
  loading,      // 加载状态
  error,        // 错误信息
  addFeed,      // 添加新订阅源
  refreshFeed,  // 刷新订阅源
  deleteFeed    // 删除订阅源
} = useFeed()
```

#### 核心组件

**1. `AddContentDialog`**
- 统一的添加内容对话框
- 支持两种模式：保存文章 / 添加 RSS Feed
- 使用 Tab 切换
- 实时反馈操作状态

**2. `Sidebar`**
- 显示智能文件夹和订阅源列表
- 实时更新未读计数
- 支持删除订阅源
- 选中状态高亮

**3. `ArticleList`**
- 根据选择的 feed/folder 过滤文章
- 按时间排序显示
- 显示文章摘要、来源、时间
- 星标标识

**4. `ArticleView`**
- 显示完整文章内容
- 支持星标、保存、分享、打开原文
- 自动标记为已读
- 显示文章图片

### 数据模型

#### Article（文章）
```typescript
interface Article {
  id: string              // 唯一标识
  title: string           // 标题
  content: string         // 纯文本内容
  htmlContent?: string    // HTML 内容
  excerpt: string         // 摘要
  author?: string         // 作者
  source: string          // 来源
  sourceUrl?: string      // 来源链接
  publishedAt: Date       // 发布时间
  url: string             // 原文链接
  imageUrl?: string       // 封面图
  starred: boolean        // 是否星标
  read: boolean           // 是否已读
  savedAt?: Date          // 保存时间
  feedId?: string         // 所属 feed ID
  tags?: string[]         // 标签
}
```

#### Feed（订阅源）
```typescript
interface Feed {
  id: string              // 唯一标识
  title: string           // 标题
  url: string             // RSS URL
  siteUrl?: string        // 网站 URL
  description?: string    // 描述
  imageUrl?: string       // Logo
  category?: string       // 分类
  unreadCount: number     // 未读数
  lastFetchedAt?: Date    // 最后获取时间
  createdAt: Date         // 创建时间
}
```

## 使用指南

### 1. 添加文章

**方法一：通过 URL 保存文章**
1. 点击顶部的 "Add Content" 按钮
2. 选择 "Article" 标签
3. 输入文章的完整 URL
4. 点击 "Save Article"
5. 系统会自动抓取内容并保存到本地

**示例 URL：**
- https://techcrunch.com/2024/01/15/example-article/
- https://medium.com/@author/article-title
- https://dev.to/username/article-slug

### 2. 添加 RSS 订阅源

**方法二：订阅 RSS Feed**
1. 点击顶部的 "Add Content" 按钮
2. 选择 "RSS Feed" 标签
3. 输入 RSS feed 的 URL
4. 点击 "Add Feed"
5. 系统会自动导入该 feed 的所有文章

**常用 RSS Feed 示例：**
- TechCrunch: https://techcrunch.com/feed/
- The Verge: https://www.theverge.com/rss/index.xml
- CSS-Tricks: https://css-tricks.com/feed/
- Hacker News: https://news.ycombinator.com/rss
- Dev.to: https://dev.to/feed

### 3. 阅读和管理文章

**阅读文章：**
1. 从左侧边栏选择一个文件夹或订阅源
2. 在中间栏选择一篇文章
3. 右侧会显示完整内容
4. 文章会自动标记为已读

**文章操作：**
- 点击 ⭐ Star 按钮收藏文章
- 点击 🔖 Save 按钮保存到稍后阅读
- 点击 🔗 Share 按钮复制链接
- 点击 🔗 Open 按钮在浏览器中打开原文

**过滤文章：**
- "All Items" - 查看所有文章
- "Starred" - 查看收藏的文章
- "Read Later" - 查看保存的文章
- 点击具体的 Feed - 查看该订阅源的文章

### 4. 管理订阅源

**删除订阅源：**
1. 鼠标悬停在订阅源上
2. 点击右侧出现的垃圾桶图标
3. 确认删除

## 推荐的测试流程

### 测试场景 1：保存单篇文章
```
1. 启动应用：pnpm dev
2. 点击 "Add Content"
3. 选择 "Article" 标签
4. 输入测试 URL（例如：https://css-tricks.com/snippets/css/a-guide-to-flexbox/）
5. 点击 "Save Article"
6. 等待提取完成（通常 2-5 秒）
7. 在 "All Items" 中查看文章
8. 点击文章查看完整内容
```

### 测试场景 2：添加 RSS 订阅
```
1. 点击 "Add Content"
2. 选择 "RSS Feed" 标签
3. 输入 RSS URL（例如：https://css-tricks.com/feed/）
4. 点击 "Add Feed"
5. 等待解析完成（通常 3-10 秒）
6. 在左侧边栏看到新增的订阅源
7. 点击订阅源查看其文章列表
```

### 测试场景 3：文章交互
```
1. 选择一篇文章并打开
2. 点击 Star 按钮收藏
3. 切换到 "Starred" 文件夹，确认文章出现
4. 点击 Save 按钮保存
5. 切换到 "Read Later" 文件夹，确认文章出现
6. 点击 Share 按钮复制链接
7. 检查剪贴板是否有文章 URL
```

## 本地存储说明

所有数据存储在浏览器的 localStorage 中，使用以下键：

- `reeder_articles` - 所有文章
- `reeder_feeds` - 订阅源列表
- `reeder_saved_articles` - 稍后阅读的文章

**清空数据：**
```javascript
// 在浏览器控制台执行
localStorage.removeItem('reeder_articles')
localStorage.removeItem('reeder_feeds')
localStorage.removeItem('reeder_saved_articles')
// 或
import { storage } from '@/lib/storage'
storage.clearAll()
```

## 依赖库说明

### 核心依赖
- `@extractus/article-extractor` - 文章内容提取
- `rss-parser` - RSS/Atom feed 解析
- `cheerio` - HTML 解析（article-extractor 的依赖）
- `date-fns` - 日期格式化
- `sonner` - Toast 通知

### 工作原理

**文章提取流程：**
1. 用户输入文章 URL
2. 发送到 `/api/fetch-article`
3. 使用 article-extractor 抓取网页
4. 自动识别和提取主要内容
5. 清理广告和无关元素
6. 返回结构化的文章数据
7. 保存到 localStorage

**RSS 解析流程：**
1. 用户输入 RSS feed URL
2. 发送到 `/api/parse-feed`
3. 使用 rss-parser 解析 XML
4. 提取 feed 元数据和所有文章
5. 规范化数据格式
6. 批量保存到 localStorage

## 已知限制

1. **跨域限制**：某些网站可能因为 CORS 策略无法抓取
2. **存储限制**：localStorage 通常限制在 5-10MB
3. **性能**：大量文章（>1000）可能影响性能
4. **提取准确性**：某些复杂网站的内容提取可能不完美

## 未来改进建议

1. **数据库集成**：使用 IndexedDB 或后端数据库支持更大数据量
2. **全文搜索**：添加文章搜索功能
3. **标签系统**：支持为文章添加自定义标签
4. **导入/导出**：OPML 格式的订阅源导入导出
5. **同步功能**：跨设备同步阅读记录
6. **阅读统计**：显示阅读时间、文章数等统计信息
7. **定时刷新**：自动定时拉取新文章
8. **通知系统**：新文章推送通知

## 故障排除

### 问题：无法抓取文章
- 检查 URL 是否正确
- 尝试在浏览器中打开该 URL
- 某些付费墙内容可能无法抓取
- 查看浏览器控制台的错误信息

### 问题：RSS feed 解析失败
- 确认 feed URL 是否有效（通常以 .xml 或 /feed/ 结尾）
- 尝试在浏览器中直接访问 feed URL
- 某些 feed 可能需要身份验证

### 问题：数据丢失
- 检查浏览器的 localStorage 是否被清理
- 使用隐私模式可能导致数据不持久
- 建议定期导出重要文章的链接

## 启动命令

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start
```

访问：http://localhost:3000

---

**祝你使用愉快！** 🎉
