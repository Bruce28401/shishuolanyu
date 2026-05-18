# 世说蓝语 - UI 设计系统规划

## 品牌定位

**应用名称**：世说蓝语
**品牌理念**：传承千年·匠心之美
**核心价值**：传统蓝染文化的现代传承与创新

---

## 一、Logo 和品牌图标设计

### 1.1 Logo 设计理念

**设计灵感**：
- 蓝染布料的层叠纹理
- 传统扎染的扎结图案
- 水墨晕染的自然美感
- "蓝语"二字的意象 - 蓝色的语言/故事

**Logo 构成**：
- 主图标：抽象化的蓝染布纹 + 水滴/墨滴元素
- 文字标识：世说蓝语（使用书法风格字体）
- 副标语：传承千年·匠心之美

### 1.2 图标设计方案

**主 Logo SVG 设计**：
```
设计元素：
1. 外形：圆角方形（象征布料）
2. 内部：三层渐变蓝色波纹（象征染缸中的布料层叠）
3. 中心：一滴靛蓝水滴（象征蓝染的精髓）
4. 整体：从深靛蓝到浅天蓝的渐变
```

**Favicon 设计**：
- 简化版 Logo，保留核心水滴+波纹元素
- 尺寸：16x16, 32x32, 180x180 (Apple Touch Icon)

---

## 二、导航栏图标设计

### 2.1 底部导航图标

| 导航项 | 当前图标 | 新设计方案 | 设计说明 |
|--------|----------|------------|----------|
| 首页 | Home | 蓝染布纹房屋 | 房屋轮廓内填充蓝染纹理 |
| 教学 | BookOpen | 染缸+书卷 | 书卷从染缸中展开 |
| 游戏 | 🏪 | 蓝染坊 | 传统染坊建筑剪影 |
| 文创 | ShoppingBag | 蓝染布袋 | 带有扎染图案的购物袋 |
| 我的 | User | 匠人剪影 | 穿着蓝染服饰的人物 |

### 2.2 功能图标设计

| 功能 | 图标设计 | 说明 |
|------|----------|------|
| 搜索 | 放大镜+布纹 | 放大镜内有蓝染纹理 |
| 消息 | 信封+蓝染封蜡 | 传统信封样式 |
| 通知 | 铃铛+蓝染流苏 | 带有蓝染装饰的铃铛 |
| 收藏 | 心形+扎结 | 心形带有扎染扎结装饰 |
| 购物车 | 竹篮 | 传统竹编购物篮 |
| 设置 | 染缸齿轮 | 齿轮与染缸结合 |

---

## 三、整体色彩主题

### 3.1 主色调系统

**蓝染色谱**（从深到浅）：
```css
/* 靛蓝系列 - 主色调 */
--indigo-900: oklch(0.20 0.08 245);  /* 深靛蓝 - 染缸底色 */
--indigo-800: oklch(0.25 0.09 245);  /* 靛蓝 - 主要强调 */
--indigo-700: oklch(0.32 0.10 245);  /* 中靛蓝 */
--indigo-600: oklch(0.40 0.11 245);  /* 标准靛蓝 */
--indigo-500: oklch(0.48 0.12 240);  /* 蓝染标准色 */
--indigo-400: oklch(0.58 0.11 235);  /* 浅靛蓝 */
--indigo-300: oklch(0.68 0.09 230);  /* 天蓝 */
--indigo-200: oklch(0.80 0.06 225);  /* 淡蓝 */
--indigo-100: oklch(0.92 0.03 220);  /* 极淡蓝 */
--indigo-50:  oklch(0.97 0.01 220);  /* 蓝白 */
```

**辅助色系**：
```css
/* 米白/原木色 - 背景和纸张质感 */
--cream-50:  oklch(0.99 0.005 80);   /* 纯米白 */
--cream-100: oklch(0.97 0.01 75);    /* 浅米色 */
--cream-200: oklch(0.94 0.015 70);   /* 米色 */

/* 金色 - 匠心品质强调 */
--gold-500: oklch(0.70 0.15 70);     /* 标准金 */
--gold-400: oklch(0.78 0.12 65);     /* 浅金 */
--gold-600: oklch(0.60 0.16 75);     /* 深金 */

/* 墨色 - 文字和线条 */
--ink-900: oklch(0.15 0.02 250);     /* 浓墨 */
--ink-700: oklch(0.30 0.02 250);     /* 中墨 */
--ink-500: oklch(0.50 0.015 250);    /* 淡墨 */
```

### 3.2 语义色彩

```css
/* 功能色 */
--success: oklch(0.65 0.15 145);     /* 青绿 - 成功 */
--warning: oklch(0.75 0.15 70);      /* 金黄 - 警告 */
--error: oklch(0.55 0.20 25);        /* 朱红 - 错误 */
--info: oklch(0.60 0.12 240);        /* 蓝色 - 信息 */
```

### 3.3 主题变量更新

**亮色主题**：
- 背景：米白色（--cream-50）
- 卡片：纯白带微蓝边框
- 主色：靛蓝（--indigo-600）
- 强调：金色（--gold-500）

**暗色主题**：
- 背景：深靛蓝（--indigo-900）
- 卡片：中靛蓝（--indigo-800）
- 主色：天蓝（--indigo-400）
- 强调：浅金（--gold-400）

---

## 四、UI 组件样式

### 4.1 卡片组件

**文化卡片 (Cultural Card)**：
```css
.cultural-card {
  /* 基础样式 */
  background: var(--card);
  border-radius: 16px;
  border: 1px solid var(--border);
  
  /* 蓝染纹理装饰 */
  background-image: 
    linear-gradient(135deg, transparent 0%, rgba(var(--indigo-500), 0.02) 100%);
  
  /* 阴影 - 模拟布料质感 */
  box-shadow: 
    0 2px 8px rgba(var(--indigo-900), 0.08),
    0 1px 2px rgba(var(--indigo-900), 0.04);
  
  /* 悬停效果 */
  transition: all 0.3s ease;
}

.cultural-card:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 8px 24px rgba(var(--indigo-900), 0.12),
    0 2px 8px rgba(var(--indigo-900), 0.08);
}
```

**产品卡片**：
- 圆角：16px
- 图片区域：带有微妙的蓝染边框
- 价格标签：金色背景

**课程卡片**：
- 视频缩略图：带有播放按钮覆盖层
- 进度条：蓝染渐变色
- 讲师信息：带有匠人图标

### 4.2 按钮组件

**主要按钮**：
```css
.btn-primary {
  background: linear-gradient(135deg, var(--indigo-600), var(--indigo-700));
  color: white;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 500;
  
  /* 蓝染光泽效果 */
  box-shadow: 
    0 2px 8px rgba(var(--indigo-600), 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--indigo-500), var(--indigo-600));
  transform: translateY(-1px);
}
```

**次要按钮**：
- 边框：靛蓝色
- 背景：透明
- 悬停：淡蓝背景

**金色强调按钮**：
- 用于购买、收藏等重要操作
- 金色渐变背景

### 4.3 输入框组件

```css
.input-field {
  background: var(--cream-50);
  border: 1px solid var(--indigo-200);
  border-radius: 12px;
  padding: 12px 16px;
  
  /* 聚焦效果 */
  transition: all 0.2s ease;
}

.input-field:focus {
  border-color: var(--indigo-500);
  box-shadow: 0 0 0 3px rgba(var(--indigo-500), 0.1);
}
```

### 4.4 标签和徽章

**分类标签**：
```css
.tag {
  background: var(--indigo-100);
  color: var(--indigo-700);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 12px;
}
```

**价格徽章**：
```css
.price-badge {
  background: linear-gradient(135deg, var(--gold-500), var(--gold-600));
  color: white;
  border-radius: 8px;
  padding: 4px 8px;
  font-weight: 600;
}
```

### 4.5 分割线和装饰

**蓝染分割线**：
```css
.divider-indigo {
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--indigo-300),
    var(--indigo-500),
    var(--indigo-300),
    transparent
  );
}
```

**扎染图案装饰**：
- 用于页面背景
- 用于卡片角落装饰
- 用于空状态插图

---

## 五、实施计划

### 阶段一：基础设施（第1步）
1. 创建 SVG Logo 和图标组件
2. 更新 globals.css 色彩变量
3. 创建图标组件库

### 阶段二：导航系统（第2步）
1. 更新底部导航图标
2. 更新顶部导航栏样式
3. 添加页面切换动画

### 阶段三：组件样式（第3步）
1. 更新卡片组件样式
2. 更新按钮组件样式
3. 更新输入框和表单样式

### 阶段四：细节优化（第4步）
1. 添加蓝染纹理背景
2. 优化暗色主题
3. 添加微交互动画

---

## 六、设计资源

### 需要创建的文件：
1. `components/icons/brand-logo.tsx` - 品牌 Logo 组件
2. `components/icons/nav-icons.tsx` - 导航图标组件
3. `components/icons/feature-icons.tsx` - 功能图标组件
4. `public/favicon.svg` - 新 Favicon
5. `public/apple-touch-icon.png` - Apple Touch Icon

### 需要更新的文件：
1. `app/globals.css` - 色彩变量和基础样式
2. `components/navigation/bottom-nav.tsx` - 底部导航
3. `app/page.tsx` - 首页 Logo 和样式
4. `components/ui/button.tsx` - 按钮样式
5. `components/ui/card.tsx` - 卡片样式
