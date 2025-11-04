# 移动端优化说明

本文档说明了对 RSS Reader 项目进行的移动端和平板优化。

## 优化概览

项目现已完全支持移动端(手机)和平板设备,提供优秀的响应式体验。

## 主要改进

### 1. 响应式布局 (`reader-layout.tsx`)

#### 移动端 (< 768px)
- **单栏布局**:一次只显示一个视图(侧边栏/文章列表/阅读视图)
- **Sheet 抽屉导航**:
  - 左侧滑出侧边栏(280px 宽)
  - 全宽文章列表抽屉
  - 点击文章自动关闭列表,显示阅读视图
- **空状态提示**:未选择文章时显示友好的提示界面
- **顶部导航栏**:
  - 阅读视图顶部有列表按钮和主题切换
  - 列表视图顶部有菜单、标题、添加和主题按钮

#### 桌面端 (≥ 768px)
- **三栏布局**:保持原有的侧边栏 + 文章列表 + 阅读视图
- **可折叠侧边栏**:点击菜单按钮切换显示/隐藏
- **固定宽度**:
  - 侧边栏:256px (w-64)
  - 文章列表:384px (w-96)
  - 阅读视图:自适应剩余空间

### 2. 文章列表优化 (`article-list.tsx`)

- **响应式字体**:标题和摘要使用 `sm:` 断点调整大小
- **触摸优化**:
  - 添加 `touch-manipulation` 防止双击缩放
  - 添加 `active:bg-accent/80` 触摸反馈
- **删除按钮**:
  - 桌面端:hover 显示
  - 移动端:始终可见,方便触摸操作

### 3. 文章阅读视图优化 (`article-view.tsx`)

#### 间距优化
- 移动端:px-4, py-6 (紧凑布局)
- 平板:px-6, py-8 (中等间距)
- 桌面:px-8, py-12 (宽松舒适)

#### 标题和字体
- 标题大小:
  - 移动端:text-2xl (1.5rem)
  - 平板:text-3xl (1.875rem)
  - 桌面:text-4xl (2.25rem)
- 正文字体:16px,行高 1.7

#### 操作按钮
- 移动端:仅显示图标,节省空间
- 桌面端:显示图标+文字
- 所有按钮添加 `touch-manipulation`

#### 内容样式响应式
- **标题**:移动端更小的 font-size 和 margin
- **段落**:移动端减少 margin-bottom
- **代码块**:移动端使用更小的 padding 和字体
- **表格**:移动端横向滚动,防止溢出
- **图片**:max-width: 100%, height: auto 自适应

### 4. 目录组件优化 (`article-toc.tsx`)

- **响应式显示**:
  - 移动端/平板:完全隐藏 (`hidden lg:block`)
  - 大屏幕(≥ 1024px):显示在右侧
- 节省移动端宝贵的屏幕空间

### 5. 侧边栏优化 (`sidebar.tsx`)

- **响应式间距**:p-2 sm:p-3
- **触摸反馈**:所有按钮添加 `active:bg-sidebar-accent/80`
- **删除按钮**:
  - 移动端:始终可见
  - 桌面端:hover 显示
- **字体大小**:使用响应式类名优化显示

### 6. 全局优化 (`layout.tsx` + `globals.css`)

#### Viewport 配置
```typescript
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' }
  ],
}
```

#### PWA 支持
```typescript
appleWebApp: {
  capable: true,
  statusBarStyle: 'default',
  title: 'Reader',
}
```

#### CSS 优化
- `-webkit-tap-highlight-color: transparent` - 移除点击高亮
- `touch-action: manipulation` - 防止双击缩放
- `-webkit-overflow-scrolling: touch` - 流畅滚动
- `-webkit-font-smoothing: antialiased` - 优化字体渲染

## 响应式断点

项目使用 Tailwind CSS 默认断点:

```
sm:  640px   - 小屏设备
md:  768px   - 平板
lg:  1024px  - 小型桌面
xl:  1280px  - 大型桌面
2xl: 1536px  - 超大屏幕
```

关键断点:
- **768px (`useIsMobile` hook)**:移动端/桌面端布局切换
- **640px (sm)**:字体大小、间距调整
- **1024px (lg)**:目录显示/隐藏

## 使用体验

### 移动端
1. 首次进入显示"Browse Articles"空状态
2. 点击按钮打开文章列表
3. 从左上角菜单访问侧边栏
4. 选择文章后自动进入阅读模式
5. 点击顶部列表图标返回文章列表

### 平板
- 768-1024px:类似移动端单栏布局
- ≥1024px:显示目录,提供更好的导航

### 桌面
- 完整三栏布局
- 可折叠侧边栏
- 右侧目录导航
- Hover 交互优化

## 性能优化

1. **懒加载图片**:所有图片使用 `loading="lazy"`
2. **条件渲染**:根据屏幕尺寸渲染不同组件
3. **CSS 优化**:使用媒体查询而非 JavaScript
4. **触摸优化**:减少不必要的动画和过渡

## 测试建议

### 移动端测试
- iPhone SE (375px)
- iPhone 12/13/14 (390px)
- Android 标准 (360px, 412px)

### 平板测试
- iPad Mini (768px)
- iPad Air/Pro (820px, 1024px)

### 桌面测试
- 笔记本 (1366px, 1440px)
- 台式机 (1920px, 2560px)

## 未来改进建议

1. **离线支持**:添加 Service Worker 和 PWA manifest
2. **手势导航**:左右滑动切换文章
3. **字体大小设置**:用户自定义阅读字体大小
4. **夜间模式优化**:针对 OLED 屏幕的纯黑模式
5. **平板优化**:768-1024px 显示两栏布局(列表+阅读)

## 技术栈

- Next.js 16.0.0
- React 19.2.0
- Tailwind CSS 4.1.9
- TypeScript 5
- Shadcn/UI 组件库

## 兼容性

- ✅ iOS Safari 14+
- ✅ Chrome Mobile 90+
- ✅ Firefox Mobile 90+
- ✅ Samsung Internet 14+
- ✅ Edge Mobile 90+
