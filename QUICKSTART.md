# 🚀 快速启动指南

## 5分钟上手 Reeder RSS Reader

这是一个**功能完整、零配置、完全自包含**的 RSS 阅读器，无需 API Keys，开箱即用！

### 📋 前置要求

- Node.js 18+
- pnpm（推荐）或 npm

### 1️⃣ 安装与启动 (1分钟)

```bash
# 1. 进入项目目录
cd F:\testAITools\Reader\reeder-rss-reader

# 2. 安装依赖
pnpm install
# 或使用 npm: npm install

# 3. 启动开发服务器
pnpm dev
# 或使用 npm: npm run dev
```

✅ 访问：**http://localhost:3000**

🎉 **无需任何配置，立即可用！**

### 2️⃣ 第一次使用 (2分钟)

#### 添加你的第一个 RSS 订阅源

1. 点击顶部的 **"Add Content"** 按钮
2. 选择 **"RSS Feed"** 标签
3. 粘贴这个测试 feed：
   ```
   https://css-tricks.com/feed/
   ```
4. 点击 **"Add Feed"**
5. 等待 3-5 秒，文章导入完成！

#### 保存你的第一篇文章

1. 点击顶部的 **"Add Content"** 按钮
2. 选择 **"Article"** 标签
3. 粘贴任意文章 URL，例如：
   ```
   https://css-tricks.com/snippets/css/a-guide-to-flexbox/
   ```
4. 点击 **"Save Article"**
5. 等待 2-3 秒，文章保存完成！

### 3️⃣ 探索功能 (2分钟)

#### 🖥️ 桌面端
✅ 在左侧边栏点击订阅源查看文章
✅ 点击文章查看完整内容（右侧阅读视图）
✅ 点击 ⭐ Star 收藏喜欢的文章
✅ 点击 🔖 Save 保存到稍后阅读
✅ 切换到 "Starred" 查看收藏
✅ 切换主题（右上角月亮/太阳图标）
✅ 拖动面板边界调整宽度

#### 📱 移动端/平板
✅ 点击左上角 ☰ 打开订阅源抽屉
✅ 点击文章进入全屏阅读模式
✅ 左右滑动关闭抽屉菜单
✅ 优化的触摸滚动体验
✅ 自动隐藏文章目录（节省空间）

---

## 💡 常用 RSS Feeds

### 技术开发
```
https://techcrunch.com/feed/
https://www.theverge.com/rss/index.xml
https://news.ycombinator.com/rss
https://css-tricks.com/feed/
https://dev.to/feed
```

### 设计
```
https://www.smashingmagazine.com/feed/
https://www.designernews.co/?format=rss
```

### 新闻
```
http://feeds.bbci.co.uk/news/rss.xml
https://feeds.npr.org/1001/rss.xml
```

---

## 🎯 核心操作速查

| 操作 | 步骤 |
|------|------|
| 添加 Feed | Add Content → RSS Feed → 输入 URL → Add Feed |
| 保存文章 | Add Content → Article → 输入 URL → Save Article |
| 收藏文章 | 打开文章 → 点击 Star 按钮 |
| 稍后阅读 | 打开文章 → 点击 Save 按钮 |
| 删除 Feed | 鼠标悬停在 Feed 上 → 点击垃圾桶图标 |
| 切换主题 | 点击右上角月亮/太阳图标 |

---

## ⚡ 快捷提示

### 数据与隐私
- 📱 **所有数据保存在本地浏览器** - 完全私密，无需注册
- 🔐 **零 API Keys** - 无需任何外部服务或密钥
- 🔄 **刷新不丢失** - 数据存储在 localStorage
- 💾 **离线可用** - 保存的文章可离线阅读
- ⚠️ **单设备存储** - 清除浏览器数据会丢失内容

### 使用技巧
- 📖 阅读文章 1 秒后自动标记为已读
- 🌐 点击 Open 按钮在新标签页打开原文
- 📋 点击 Share 按钮复制文章链接
- 🖱️ 桌面端可拖动面板边界调整宽度
- 📱 移动端左右滑动可关闭抽屉菜单
- 🌓 主题设置会自动保存

---

## 🐛 遇到问题？

### 无法抓取文章
- 检查 URL 是否正确
- 某些网站可能有防抓取保护
- 尝试其他文章 URL

### RSS Feed 解析失败
- 确认是有效的 RSS/Atom feed URL
- 尝试在浏览器中直接访问该 URL
- 使用上面列出的测试 feeds

### 数据丢失
- 避免清除浏览器缓存和数据
- 隐私模式的数据不会持久化
- 建议保存重要文章的原始链接

---

## 🚀 部署到生产环境

### 方法 1: Vercel（推荐，最简单）

```bash
# 1. 推送代码到 GitHub
git add .
git commit -m "Ready for deployment"
git push

# 2. 访问 vercel.com
# 3. 导入 GitHub 仓库
# 4. 点击 Deploy（无需任何配置）
# 5. 完成！🎉
```

**或使用 CLI：**
```bash
npm i -g vercel
vercel
```

### 方法 2: 自行部署

```bash
pnpm build  # 构建项目
pnpm start  # 启动生产服务器
```

**详细部署指南**：[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)

---

## 📚 详细文档

- **[README.md](./README.md)** - 完整项目文档和功能说明
- **[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)** - Vercel 部署完整指南
- **[WECHAT_ARTICLE_GUIDE.md](./WECHAT_ARTICLE_GUIDE.md)** - 微信公众号文章保存说明

---

## ✨ 核心特性

✅ **零配置** - 无需 API Keys，开箱即用
✅ **完全免费** - 无需注册，无需付费
✅ **数据私密** - 所有数据本地存储
✅ **移动友好** - 完美支持手机和平板
✅ **离线可用** - 保存的文章可离线阅读
✅ **现代 UI** - 深色/浅色主题，响应式设计
✅ **功能完整** - RSS 订阅、文章保存、收藏、标签

---

**🎉 开始享受你的阅读之旅吧！** 📖✨

需要帮助？查看 [常见问题](./README.md#常见问题) 或 [完整文档](./README.md)
