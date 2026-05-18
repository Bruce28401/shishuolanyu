# UI 设计系统 - 实施任务列表

## 阶段一：Logo 和品牌图标

- [x] 1.1 创建品牌 Logo SVG 组件
  - 设计蓝染水滴+波纹图案的主 Logo
  - 创建 `components/icons/brand-logo.tsx`
  - 包含完整版和简化版两种尺寸

- [x] 1.2 更新 Favicon
  - 创建新的 `public/favicon.svg`
  - 更新 `app/layout.tsx` 中的 icons 配置

- [x] 1.3 更新首页 Logo 显示
  - 替换 `app/page.tsx` 中的 Logo
  - 使用 BrandLogo 组件

## 阶段二：色彩主题系统

- [x] 2.1 更新 CSS 色彩变量
  - 更新 `app/globals.css` 中的蓝染色谱
  - 添加金色、米白色等辅助色
  - 优化暗色主题配色

- [x] 2.2 创建色彩工具类
  - 添加蓝染渐变背景类 (.bg-indigo-gradient)
  - 添加金色强调类 (.bg-gold-gradient)
  - 添加纹理背景类 (.bg-indigo-texture)
  - 添加蓝染按钮类 (.btn-indigo, .btn-gold)
  - 添加输入框类 (.input-indigo)
  - 添加标签类 (.price-tag, .category-tag)

## 阶段三：导航图标设计

- [x] 3.1 创建自定义导航图标组件
  - 创建 `components/icons/nav-icons.tsx`
  - 设计首页、教学、游戏、文创、我的图标
  - 支持激活/未激活状态，带蓝染装饰

- [x] 3.2 更新底部导航栏
  - 重写 `components/navigation/bottom-nav.tsx`
  - 使用自定义蓝染图标
  - 添加毛玻璃背景效果
  - 优化游戏入口按钮（金色渐变凸起设计）
  - 添加激活状态动画

- [x] 3.3 创建功能图标组件
  - 创建 `components/icons/feature-icons.tsx`
  - 设计搜索、消息、通知、收藏、购物车、设置、分享图标
  - 支持激活/未激活状态，带蓝染装饰

## 阶段四：UI 组件样式

- [x] 4.1 更新卡片组件样式
  - 更新 .cultural-card 类
  - 添加蓝染纹理背景效果
  - 优化阴影和悬停效果

- [x] 4.2 更新按钮组件样式
  - 创建 .btn-indigo 蓝染渐变主按钮
  - 创建 .btn-gold 金色强调按钮

- [x] 4.3 更新输入框样式
  - 创建 .input-indigo 蓝染输入框样式

- [x] 4.4 添加装饰元素
  - 创建 .divider-indigo 蓝染分割线
  - 创建 .bg-indigo-texture 纹理背景

---

**全部完成** ✅

## 创建的文件：
- `components/icons/brand-logo.tsx` - 品牌 Logo 组件（完整版+简化版）
- `components/icons/nav-icons.tsx` - 导航图标组件（首页、教学、游戏、文创、我的）
- `components/icons/feature-icons.tsx` - 功能图标组件（搜索、消息、通知、收藏、购物车、设置、分享）
- `public/favicon.svg` - 新的蓝染水滴 Favicon

## 更新的文件：
- `app/globals.css` - 蓝染色彩系统 + 工具类
- `app/layout.tsx` - Favicon 配置
- `app/page.tsx` - 使用新 Logo 组件
- `components/navigation/bottom-nav.tsx` - 全新底部导航栏设计
