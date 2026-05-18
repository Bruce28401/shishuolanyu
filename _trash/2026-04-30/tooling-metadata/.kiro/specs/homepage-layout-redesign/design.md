# Design Document: 首页布局重设计

## Overview

本设计文档详细描述"世说蓝语"首页的布局重设计方案。核心理念是通过差异化的栏目设计、蓝染文化元素融入、以及创意布局，打造具有独特视觉识别度和文化氛围的首页体验。

## Architecture

### 页面结构

```
HomePage
├── Header (已有)
├── BannerCarousel (已有)
├── QuickAccess (已有)
├── SectionDivider (新增 - 蓝染图案分隔)
├── TeachingSection (重设计)
│   ├── SectionTitle (匠心传承主题)
│   └── CourseCarousel (横向滚动大卡片)
├── SectionDivider
├── ProductSection (重设计)
│   ├── SectionTitle (匠心造物主题)
│   └── ProductMasonryGrid (瀑布流布局)
├── SectionDivider
├── CultureSection (重设计)
│   ├── SectionTitle (蓝韵文脉主题)
│   └── ArticleFeatureLayout (特色+列表布局)
└── BottomNav (已有)
```

## Components and Interfaces

### 1. SectionDivider - 蓝染图案分隔组件

```typescript
interface SectionDividerProps {
  variant?: 'wave' | 'dots' | 'pattern'  // 分隔样式
  className?: string
}
```

**设计说明：**
- `wave`: 水波纹样式，适合教学和文化栏目之间
- `dots`: 扎染圆点样式，适合产品栏目
- `pattern`: 蓝染图案样式，通用

### 2. ThemedSectionHeader - 主题化栏目标题

```typescript
interface ThemedSectionHeaderProps {
  title: string
  subtitle?: string
  theme: 'teaching' | 'product' | 'culture'
  href?: string
  icon?: React.ReactNode
}
```

**主题配色：**
- `teaching`: 深靛蓝主调，匠人图标
- `product`: 金色强调，礼盒图标
- `culture`: 天蓝渐变，书卷图标

### 3. CourseCarousel - 课程横向滚动组件

```typescript
interface CourseCarouselProps {
  courses: Course[]
  featuredIndex?: number  // 特色课程索引
}
```

**布局特点：**
- 第一张卡片为特色卡，宽度为普通卡片的 1.5 倍
- 支持触摸滑动和鼠标拖拽
- 自动显示滚动指示器

### 4. FeatureCourseCard - 特色课程卡片

```typescript
interface FeatureCourseCardProps {
  course: Course
  size: 'featured' | 'normal'
}
```

**视觉特点：**
- 特色卡片：大图 + 讲师信息 + 课程亮点
- 普通卡片：紧凑布局 + 核心信息
- 悬停时蓝染水墨扩散动画

### 5. ProductMasonryGrid - 产品瀑布流组件

```typescript
interface ProductMasonryGridProps {
  products: Product[]
  columns?: number
}
```

**布局特点：**
- 交错高度的卡片布局
- 部分卡片为"精选"大卡片
- 响应式列数调整

### 6. EnhancedProductCard - 增强产品卡片

```typescript
interface EnhancedProductCardProps {
  product: Product
  variant: 'normal' | 'featured'
  showQuickAdd?: boolean
}
```

**视觉特点：**
- 丝带样式折扣标签
- 金色渐变价格
- 悬停显示快捷购买按钮

### 7. ArticleFeatureLayout - 文章特色布局

```typescript
interface ArticleFeatureLayoutProps {
  articles: Article[]
  featuredCount?: number  // 特色文章数量
}
```

**布局特点：**
- 第一篇文章为大图特色展示
- 其余文章为紧凑列表
- 分类标签系统

### 8. EnhancedArticleCard - 增强文章卡片

```typescript
interface EnhancedArticleCardProps {
  article: Article
  variant: 'featured' | 'compact'
  category?: string
}
```

## Data Models

### 文章分类枚举

```typescript
type ArticleCategory = 'history' | 'technique' | 'people' | 'story' | 'news'

const categoryLabels: Record<ArticleCategory, string> = {
  history: '历史',
  technique: '技艺',
  people: '人物',
  story: '故事',
  news: '资讯'
}

const categoryColors: Record<ArticleCategory, string> = {
  history: 'bg-amber-500',
  technique: 'bg-indigo-500',
  people: 'bg-emerald-500',
  story: 'bg-purple-500',
  news: 'bg-blue-500'
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: 响应式布局一致性
*For any* 屏幕尺寸，栏目布局应保持内容可读性和视觉平衡
**Validates: Requirements 5.1, 5.2, 5.3**

### Property 2: 交互状态正确性
*For any* 用户交互（悬停、点击），组件应正确响应并显示对应的视觉反馈
**Validates: Requirements 1.3, 2.4, 3.4**

### Property 3: 数据展示完整性
*For any* 有效的课程/产品/文章数据，卡片应完整展示所有必要信息
**Validates: Requirements 1.5, 2.5, 3.3**

## Error Handling

- 图片加载失败：显示蓝染风格占位符
- 数据为空：显示"暂无内容"提示，保持布局稳定
- 滚动组件：边界检测，防止过度滚动

## Testing Strategy

### 单元测试
- 组件渲染测试
- Props 变化响应测试
- 交互事件测试

### 视觉回归测试
- 不同屏幕尺寸截图对比
- 主题切换（明/暗模式）测试

## Visual Design Details

### 1. 教学精选栏目

**栏目标题区域：**
```
┌─────────────────────────────────────────────────┐
│  🎨 匠心传承                        查看全部 → │
│  ─── 跟随大师，传承千年蓝染技艺 ───            │
└─────────────────────────────────────────────────┘
```

**课程卡片布局：**
```
┌──────────────────┬─────────┬─────────┬─────────┐
│                  │         │         │         │
│   特色课程卡片    │  普通   │  普通   │  普通   │
│   (1.5x 宽度)    │  卡片   │  卡片   │  卡片   │
│                  │         │         │         │
└──────────────────┴─────────┴─────────┴─────────┘
                    ← 可横向滚动 →
```

### 2. 文创臻品栏目

**栏目标题区域：**
```
┌─────────────────────────────────────────────────┐
│  🎁 匠心造物                        查看全部 → │
│  ─── 每一件都是蓝染艺术的结晶 ───              │
└─────────────────────────────────────────────────┘
```

**瀑布流布局：**
```
┌─────────┬─────────┬─────────┬─────────┐
│         │         │         │         │
│  产品1  │  产品2  │         │  产品4  │
│         │         │  产品3  │         │
├─────────┤         │ (高卡片) ├─────────┤
│         ├─────────┤         │         │
│  产品5  │         │         │  产品7  │
│         │  产品6  ├─────────┤         │
└─────────┴─────────┴─────────┴─────────┘
```

### 3. 文化速读栏目

**栏目标题区域：**
```
┌─────────────────────────────────────────────────┐
│  📚 蓝韵文脉                        查看全部 → │
│  ─── 探索蓝染背后的文化故事 ───                │
└─────────────────────────────────────────────────┘
```

**特色+列表布局：**
```
┌─────────────────────────┬───────────────────────┐
│                         │  ┌─────┬───────────┐  │
│                         │  │ 📷  │ 文章标题2  │  │
│     特色文章大图         │  └─────┴───────────┘  │
│     (带分类标签)         │  ┌─────┬───────────┐  │
│                         │  │ 📷  │ 文章标题3  │  │
│                         │  └─────┴───────────┘  │
└─────────────────────────┴───────────────────────┘
```

### 4. 分隔区域设计

**波纹分隔：**
```
～～～～～～～～～～～～～～～～～～～～～～～～～～
```

**扎染圆点分隔：**
```
  ●    ○    ●    ○    ●    ○    ●    ○    ●
```

## CSS 新增样式类

```css
/* 蓝染水墨扩散动画 */
.ink-spread-hover {
  position: relative;
  overflow: hidden;
}
.ink-spread-hover::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), 
    rgba(30, 58, 95, 0.3) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.3s;
}
.ink-spread-hover:hover::before {
  opacity: 1;
}

/* 丝带折扣标签 */
.ribbon-discount {
  position: absolute;
  top: 12px;
  left: -8px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  padding: 4px 12px 4px 16px;
  font-size: 12px;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%, 8px 50%);
  box-shadow: 2px 2px 4px rgba(0,0,0,0.2);
}

/* 水滴形状标签 */
.droplet-tag {
  background: linear-gradient(135deg, #1e3a5f, #4a90a4);
  color: white;
  padding: 4px 10px;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  font-size: 11px;
  font-weight: bold;
}

/* 栏目背景色调 */
.section-teaching {
  background: linear-gradient(180deg, 
    rgba(30, 58, 95, 0.03) 0%, 
    transparent 100%);
}
.section-product {
  background: linear-gradient(180deg, 
    rgba(217, 119, 6, 0.02) 0%, 
    transparent 100%);
}
.section-culture {
  background: linear-gradient(180deg, 
    rgba(74, 144, 164, 0.03) 0%, 
    transparent 100%);
}
```
