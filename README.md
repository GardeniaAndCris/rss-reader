# Reeder RSS Reader

一个现代化、功能完整的 RSS 阅读器 Web 应用，使用 Next.js 16、React 19 和 TypeScript 构建。

![技术栈](https://img.shields.io/badge/Next.js-16.0.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.9-38bdf8?logo=tailwind-css)

## ✨ 功能特性

### 核心功能
- 📰 **RSS 订阅源解析** - 支持 RSS 2.0 和 Atom feeds
- 🔖 **保存任意网页文章** - 从 URL 自动提取文章内容
- ⭐ **收藏系统** - 标记喜欢的文章到 Starred 文件夹
- 📚 **稍后阅读** - 保存文章到 Read Later 列表
- 💾 **本地离线存储** - 所有数据保存在 localStorage，无需注册
- 🌓 **深色/浅色主题** - 支持主题切换，保护眼睛

### 界面设计
- 🎨 **三栏响应式布局** - 订阅源侧边栏、文章列表、文章阅读视图
- 📱 **移动端优化** - 完美支持手机和平板访问
- 🎯 **智能文件夹** - All Items、Starred、Read Later 自动分类
- 🖼️ **优化的阅读体验** - 增强的代码高亮、图片加载、文章排版
- ♿ **无障碍访问** - 符合 WCAG 标准的可访问性设计

### 技术亮点
- 🚀 **零 API Keys** - 完全自包含，无需任何第三方服务
- ⚡ **服务端渲染 (SSR)** - Next.js 16 App Router 架构
- 🔧 **56+ UI 组件** - 基于 Shadcn/UI 和 Radix UI
- 🎭 **类型安全** - 100% TypeScript 覆盖
- 🌐 **一键部署 Vercel** - 零配置生产环境部署

## 技术栈

### 核心框架
- **Next.js 16.0.0** - React 服务端渲染框架
- **React 19.2.0** - UI 库
- **TypeScript 5** - 类型安全的 JavaScript

### UI 组件
- **Tailwind CSS 4.1.9** - 实用优先的 CSS 框架
- **Shadcn/UI** - 56 个预构建 UI 组件
- **Radix UI** - 24+ 无样式可访问组件
- **Lucide React** - 图标库

### 主要依赖
- **rss-parser** - RSS/Atom feed 解析
- **@extractus/article-extractor** - 网页文章内容提取
- **cheerio** - HTML 解析和处理
- **next-themes** - 主题切换
- **react-hook-form** - 表单管理
- **zod** - Schema 验证
- **react-resizable-panels** - 可调整大小的面板
- **sonner** - Toast 通知
- **date-fns** - 日期格式化
- **@vercel/analytics** - 分析统计（可选）

## 快速开始

### 前置要求

确保你的系统已安装以下软件：

- **Node.js** 18.0 或更高版本
- **pnpm** (推荐) 或 npm / yarn

### 安装 pnpm（如果尚未安装）

```bash
# 使用 npm 全局安装 pnpm
npm install -g pnpm

# 或使用独立脚本安装（Windows PowerShell）
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

### 安装步骤

1. **进入项目目录**

```bash
cd F:\testAITools\Reader\reeder-rss-reader
```

2. **安装依赖**

使用 pnpm（推荐）：
```bash
pnpm install
```

或使用 npm：
```bash
npm install
```

或使用 yarn：
```bash
yarn install
```

3. **启动开发服务器**

```bash
pnpm dev
```

或
```bash
npm run dev
```

4. **在浏览器中打开**

打开浏览器访问：**http://localhost:3000**

现在你应该能看到 Reeder RSS Reader 的界面了！

## 可用脚本

在项目目录中，你可以运行以下命令：

### `pnpm dev` 或 `npm run dev`
启动开发服务器，默认运行在 http://localhost:3000

- 支持热重载
- 自动编译 TypeScript
- 实时查看代码更改

### `pnpm build` 或 `npm run build`
构建生产版本应用

- 优化性能
- 压缩代码
- 生成静态文件

### `pnpm start` 或 `npm run start`
启动生产服务器（需要先运行 `build`）

### `pnpm lint` 或 `npm run lint`
运行 ESLint 检查代码质量

## 项目结构

```
reeder-rss-reader/
├── app/                          # Next.js App Router 目录
│   ├── api/                     # API Routes (Serverless Functions)
│   │   ├── fetch-article/       # 文章提取 API
│   │   │   └── route.ts         # 从 URL 抓取文章内容
│   │   └── parse-feed/          # RSS 解析 API
│   │       └── route.ts         # 解析 RSS/Atom feeds
│   ├── layout.tsx               # 根布局（字体、主题、Analytics）
│   ├── page.tsx                 # 首页（ReaderLayout）
│   └── globals.css              # 全局样式（Tailwind + 自定义）
├── components/                   # React 组件
│   ├── reader-layout.tsx        # 主布局编排器（桌面/移动响应式）
│   ├── sidebar.tsx              # 订阅源侧边栏（智能文件夹）
│   ├── article-list.tsx         # 文章列表面板
│   ├── article-view.tsx         # 文章阅读视图（增强图片加载）
│   ├── article-toc.tsx          # 文章目录（仅桌面显示）
│   ├── add-content-dialog.tsx   # 添加内容对话框
│   ├── theme-provider.tsx       # 主题提供者
│   └── ui/                      # 56 个 Shadcn/UI 组件
│       ├── button.tsx
│       ├── sheet.tsx            # 移动端抽屉导航
│       ├── dialog.tsx
│       ├── visually-hidden.tsx  # 无障碍访问组件
│       └── ...（更多组件）
├── hooks/                        # 自定义 React Hooks
│   ├── use-mobile.ts            # 移动端检测（768px 断点）
│   └── use-toast.ts             # Toast 通知
├── lib/                          # 工具函数库
│   ├── utils.ts                 # className 合并工具
│   └── storage.ts               # localStorage 数据持久化服务
├── public/                       # 静态资源
│   ├── file.svg
│   ├── globe.svg
│   └── ...
├── package.json                  # 项目配置和依赖
├── tsconfig.json                # TypeScript 配置
├── next.config.mjs              # Next.js 配置
├── vercel.json                  # Vercel 部署配置
├── components.json              # Shadcn/UI 配置
├── README.md                    # 本文件（项目文档）
├── QUICKSTART.md                # 5分钟快速上手指南
├── VERCEL_DEPLOYMENT.md         # Vercel 部署完整指南
└── WECHAT_ARTICLE_GUIDE.md      # 微信公众号文章保存说明
```

## 使用指南

### 界面布局

应用采用经典的三栏响应式布局：

#### 🖥️ 桌面端（>768px）

1. **左侧边栏 - 订阅源**
   - 智能文件夹（All Items、Starred、Read Later）
   - RSS 订阅源列表
   - 未读计数实时显示
   - 可调整面板宽度
   - 悬停显示删除按钮

2. **中间栏 - 文章列表**
   - 显示所选订阅源的文章
   - 文章标题、来源、摘要、日期
   - 星标和已读状态标识
   - 点击查看详细内容
   - 可调整面板宽度

3. **右侧栏 - 文章阅读**
   - 完整文章内容显示
   - 操作按钮：Star、Save、Share、Open
   - 优化的阅读排版（代码高亮、图片加载）
   - 文章目录导航（TOC）
   - 阅读 1 秒后自动标记已读

#### 📱 移动端（≤768px）

- **抽屉式导航** - Sheet 组件实现左侧滑出的订阅源菜单
- **全屏文章列表** - 点击文章进入全屏阅读模式
- **触摸优化** - 移除 tap 高亮，优化触摸滚动
- **隐藏目录** - 移动端自动隐藏文章目录
- **响应式字体** - 自动调整字体大小以适配屏幕

### 核心功能使用

#### 📰 添加内容

点击顶部的 **"Add Content"** 按钮，可以选择：

1. **保存文章**（Article 标签）
   - 输入任意文章的 URL
   - 系统自动抓取文章内容
   - 保存到本地离线阅读
   - 示例：`https://techcrunch.com/2024/01/15/example/`

2. **订阅 RSS**（RSS Feed 标签）
   - 输入 RSS feed 的 URL
   - 自动导入所有文章
   - 持续跟踪更新
   - 示例：`https://css-tricks.com/feed/`

#### ⭐ 文章操作

在阅读文章时，可以：
- **Star** - 收藏文章到"Starred"文件夹
- **Save** - 保存到"Read Later"稍后阅读
- **Share** - 复制文章链接到剪贴板
- **Open** - 在浏览器打开原文

#### 📁 智能文件夹

- **All Items** - 查看所有保存的文章
- **Starred** - 查看收藏的文章
- **Read Later** - 查看保存待读的文章

#### 🗂️ 订阅源管理

- 点击订阅源查看其文章
- 鼠标悬停在订阅源上显示删除按钮
- 未读计数实时更新

### 主题切换

点击右上角的太阳/月亮图标即可切换深色/浅色模式。

### 推荐的测试 Feed

以下是一些可以测试的公开 RSS feeds：

**技术类：**
- TechCrunch: `https://techcrunch.com/feed/`
- The Verge: `https://www.theverge.com/rss/index.xml`
- Hacker News: `https://news.ycombinator.com/rss`
- CSS-Tricks: `https://css-tricks.com/feed/`
- Dev.to: `https://dev.to/feed`

**设计类：**
- Smashing Magazine: `https://www.smashingmagazine.com/feed/`
- Designer News: `https://www.designernews.co/?format=rss`

**新闻类：**
- BBC News: `http://feeds.bbci.co.uk/news/rss.xml`
- NPR: `https://feeds.npr.org/1001/rss.xml`

### 数据存储

所有文章和订阅源保存在浏览器的 localStorage 中：
- ✅ **离线可用** - 保存的文章可离线阅读
- ✅ **无需注册** - 不需要任何账号或 API Keys
- ✅ **数据本地** - 完全私密，数据不上传服务器
- ✅ **自动持久化** - 刷新页面数据不丢失
- ⚠️ **单设备存储** - 不同设备间不同步
- ⚠️ **清除即丢失** - 清除浏览器数据会丢失内容

💡 **提示**：
- 定期导出重要文章的原始链接作为备份
- 隐私模式下的数据不会持久化
- 建议使用常规浏览器窗口而非隐私模式

### 特殊网站支持

#### 微信公众号文章
微信文章（mp.weixin.qq.com）由于反爬虫机制，可能无法直接保存。

**解决方案**：
1. 使用 RSS 订阅公众号（推荐）
   - WeRSS: https://werss.app
   - RSSHub: https://rsshub.app/wechat/mp/account/公众号ID
2. 手动复制粘贴文章内容
3. 在微信中打开后使用浏览器扩展保存

详见：[WECHAT_ARTICLE_GUIDE.md](./WECHAT_ARTICLE_GUIDE.md)

## 开发说明

### 当前状态

这是一个 **生产就绪的功能完整 RSS 阅读器应用** 🎉

#### ✅ 已完成的核心功能
- ✅ **完整 UI 界面** - 三栏响应式布局
- ✅ **桌面端优化** - 可调整面板、快捷操作
- ✅ **移动端优化** - 抽屉导航、触摸优化、响应式字体
- ✅ **主题切换** - 深色/浅色模式，持久化保存
- ✅ **RSS 订阅** - 支持 RSS 2.0 和 Atom feeds
- ✅ **文章保存** - 从任意 URL 提取文章内容
- ✅ **数据持久化** - localStorage 本地存储
- ✅ **收藏系统** - Star 收藏文章
- ✅ **稍后阅读** - Read Later 列表
- ✅ **已读管理** - 自动/手动标记已读
- ✅ **订阅源管理** - 添加/删除/查看订阅源
- ✅ **离线阅读** - 保存的文章可离线访问
- ✅ **代码高亮** - 优化的代码块显示
- ✅ **图片加载** - 智能图片加载和错误处理
- ✅ **无障碍访问** - 符合 WCAG 标准
- ✅ **TypeScript** - 100% 类型安全
- ✅ **零 API Keys** - 完全自包含，无需外部服务
- ✅ **Vercel 部署** - 一键部署到生产环境

#### 🔮 未来增强功能（可选）
- 📊 阅读统计和数据分析
- 🔍 全文搜索功能
- 📤 OPML 导入/导出
- ☁️ 多设备云同步（需集成数据库）
- 👤 用户认证系统（可选）
- 🔔 自动刷新订阅源（定时任务）
- 🏷️ 标签系统
- 📱 PWA 支持（渐进式 Web 应用）
- 🌐 多语言支持

### 添加新组件

使用 Shadcn CLI 添加更多 UI 组件：

```bash
# 添加单个组件
npx shadcn@latest add button

# 添加多个组件
npx shadcn@latest add card dialog dropdown-menu
```

### 自定义主题

编辑 `app/globals.css` 文件中的 CSS 变量：

```css
@layer theme {
  :root {
    --primary: oklch(0.4 0.2 250);  /* 主色调 */
    --background: oklch(1 0 0);      /* 背景色 */
    /* ...更多变量 */
  }
}
```

## 常见问题

### Q: 这个项目需要 API Keys 吗？
A: **完全不需要！** 项目是 100% 自包含的，无需任何外部 API 服务或密钥。所有功能都通过开源库实现：
- RSS 解析：`rss-parser`
- 文章提取：`@extractus/article-extractor`
- 数据存储：浏览器 localStorage

### Q: 数据会同步到云端吗？
A: **不会。** 所有数据都存储在浏览器本地，完全私密。这意味着：
- ✅ 数据安全，不上传服务器
- ✅ 无需注册账号
- ⚠️ 不同设备间不同步
- ⚠️ 清除浏览器数据会丢失

### Q: 支持哪些浏览器？
A: 支持所有现代浏览器：
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 移动端浏览器（iOS Safari, Chrome Mobile）

### Q: 如何更改端口？
A: 运行 `pnpm dev -- -p 3001` 或 `npm run dev -- -p 3001` 指定端口。

### Q: 构建失败怎么办？
A:
1. 确保 Node.js 版本 >= 18
2. 删除 `node_modules` 和锁文件，重新安装
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```
3. 检查网络连接
4. 尝试使用 npm 而非 pnpm：`npm install`

### Q: 如何部署到生产环境？
A: **最简单的方式是部署到 Vercel（推荐）**：
```bash
# 方法 1: 通过 Vercel Dashboard（最简单）
# 1. 推送代码到 GitHub
# 2. 在 vercel.com 导入项目
# 3. 点击 Deploy（无需任何配置）

# 方法 2: 使用 Vercel CLI
npm i -g vercel
vercel
```

**或自行部署：**
```bash
pnpm build  # 构建项目
pnpm start  # 启动生产服务器
```

详见：[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)

### Q: 微信公众号文章保存失败？
A: 微信有严格的反爬虫机制，直接保存可能失败。建议：
1. 使用 RSS 订阅公众号（推荐）
2. 手动复制内容
3. 使用浏览器扩展

详见：[WECHAT_ARTICLE_GUIDE.md](./WECHAT_ARTICLE_GUIDE.md)

### Q: 某些网站的文章无法保存？
A: 部分网站有以下限制：
- 反爬虫保护（如微信、知乎）
- 需要登录才能访问
- JavaScript 动态加载内容
- CORS 跨域限制

**解决方案**：
- 尝试在浏览器中打开文章，然后复制内容
- 使用该网站的 RSS feed（如果有）
- 检查文章 URL 是否正确

## 📚 相关文档

- **[QUICKSTART.md](./QUICKSTART.md)** - 5分钟快速上手指南
- **[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)** - Vercel 部署完整指南
- **[WECHAT_ARTICLE_GUIDE.md](./WECHAT_ARTICLE_GUIDE.md)** - 微信公众号文章保存说明

## 🔗 技术参考

- **Next.js 文档**: https://nextjs.org/docs
- **React 文档**: https://react.dev
- **Tailwind CSS 文档**: https://tailwindcss.com
- **Shadcn/UI 文档**: https://ui.shadcn.com
- **Radix UI 文档**: https://www.radix-ui.com
- **rss-parser**: https://github.com/rbren/rss-parser
- **article-extractor**: https://github.com/extractus/article-extractor

## 🌟 项目特点总结

### 为什么选择这个 RSS 阅读器？

✅ **完全免费开源** - 无需付费，无需注册
✅ **零配置部署** - 一键部署到 Vercel
✅ **数据私密** - 所有数据本地存储，不上传服务器
✅ **移动端友好** - 完美支持手机和平板
✅ **现代化 UI** - 使用最新技术栈构建
✅ **功能完整** - RSS 订阅、文章保存、收藏、标签等
✅ **离线可用** - 保存的文章可离线阅读
✅ **类型安全** - TypeScript 保证代码质量

### 适用场景

- 📰 **个人 RSS 阅读** - 订阅喜欢的博客和新闻
- 🔖 **稍后阅读** - 保存文章到 Read Later 列表
- 📚 **知识管理** - 收藏重要文章，离线阅读
- 🎓 **学习工具** - 订阅技术博客，跟踪最新动态
- 💼 **工作助手** - 跟踪行业新闻和竞品动态

## 📄 许可证

本项目仅供学习和个人使用。

---

**🎉 祝你使用愉快！**

如有问题：
1. 查看 [常见问题](#常见问题) 部分
2. 检查浏览器控制台日志
3. 参考 [QUICKSTART.md](./QUICKSTART.md) 快速上手指南
4. 查阅相关技术文档

**快速开始**：
```bash
pnpm install
pnpm dev
# 打开 http://localhost:3000
```

**一键部署**：
```bash
vercel
```

📖 开始享受你的阅读之旅吧！
