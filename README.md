# 世说蓝语 - 蓝染文化传承平台

## 项目概述
"世说蓝语" 是一个围绕蓝染文化传承、教学体验、文创展示与 AI 创作展开的综合应用，使用 Next.js 14 与 Supabase 构建，面向移动端优先体验。

项目以“教学课程 + 文创商城 + 文化内容 + AI 创作 + 基础后台管理”为核心结构，目标是在传统工艺表达、现代交互体验和真实业务数据之间建立更完整的产品闭环。

## 当前部署状态（2026-05）

- 当前可用线上访问地址：`http://43.129.231.176:3000`
- 当前服务器部署链路已跑通，PM2、Next.js、首页 API 均正常
- 首页精选商品图片已迁移到 Supabase Storage
- 外部直接访问 `80` 端口仍未稳定打通，因此现阶段以 `:3000` 作为毕设演示地址

更具体的部署记录见：

- [docs/DEPLOYMENT_SUMMARY_CURRENT.md](./docs/DEPLOYMENT_SUMMARY_CURRENT.md)
- [docs/DEPLOYMENT_STATUS_2026-05-06.md](./docs/DEPLOYMENT_STATUS_2026-05-06.md)
- [docs/TENCENT_CLOUD_REDEPLOY_GUIDE.md](./docs/TENCENT_CLOUD_REDEPLOY_GUIDE.md)
- [docs/MAINLAND_ACCESS_PERFORMANCE_PLAN.md](./docs/MAINLAND_ACCESS_PERFORMANCE_PLAN.md)
- [docs/TENCENT_CLOUD_STATIC_ACCELERATION_GUIDE.md](./docs/TENCENT_CLOUD_STATIC_ACCELERATION_GUIDE.md)

## 当前 10 项待完成计划

详细版本见 [docs/TOP_10_PENDING_PLAN.md](./docs/TOP_10_PENDING_PLAN.md)。

1. 设计一个 Logo。
2. 增加一个更有艺术感的欢迎页面。
3. 修复菜单、按钮、命令和返回导航，避免点不进去或无返回键。
4. 继续优化页面排版和整体视觉质量。
5. 删除剩余模拟数据，改用真实 Supabase 数据。
6. 升级上架物品、图片和文章质量，提升整体调性。
7. 让教程视频与对应栏目、课程信息一一匹配。
8. 删减冗长多余的 AI 说明文字。
9. 补齐毕业设计相关产品文档与文字材料，并人工改写润色。
10. 将论文材料与代码分离，代码侧文件命名尽量规范为英文并安全批量重构。

---

## ⚡ 快速上手（开发者速览）

| 步骤 | 操作 | 说明 |
| --- | --- | --- |
| 1 | 创建/编辑 `.env.local` | 填写 Supabase URL/Key（必须） |
| 2 | `npm install` 或 `pnpm install` | 安装依赖 |
| 3 | `npm run cli:check-env` | 检查环境变量是否加载成功（支持 `--env=.env.xxx`） |
| 4 | 在 Supabase SQL Editor 执行项目内 SQL/迁移文件 | 创建表结构（如 products/courses/game 等） |
| 5 | `npm run cli:init-products -- --confirm` | 仅在需要时写入示例产品数据（更安全，避免 API 写入） |
| 6 | `npm run dev` | 启动 Next.js App Router |
| 7 | 访问 `http://localhost:3000` | 首次加载需 Supabase 正常运行 |

**核心命令速查**
```bash
npm run dev        # 开发调试
npm run build      # 生产构建
npm run lint       # 手动触发 ESLint（默认构建忽略）

# 环境/联通性诊断（CLI）
npm run cli:check-env         # 检查环境变量（支持 --env=.env.xxx）
npm run cli:test-supabase     # 测试 Supabase 数据库连接
npm run cli:test-storage      # 测试 Supabase Storage buckets

# 初始化/写入示例数据（CLI）
npm run cli:init-products -- --confirm   # 写入示例产品（不加 --confirm 只检查）

# 旧脚本（仍可用，但推荐逐步收敛到 scripts/cli）
npm run seed:products  # 上传示例媒体并写入示例产品
```

**关键环境变量（.env.local）**
```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=
SUPABASE_PRODUCT_BUCKET=product-media   # 可选，bucket 名与脚本保持一致
```
> 若启用 S3 上传，再补充 `AWS_*` 相关变量；其余变量见 `Supabase环境变量配置指南.md`。

> 说明：仓库内未提供 `.env.example`，请直接按上方字段创建 `.env.local`。

> 🔁 **快速初始化产品与媒体**  
> 1. 在 Supabase SQL Editor 粘贴并执行 `supabase/products-schema.sql`；  
> 2. 本地命令行运行 `npm run seed:products`；  
> 3. 重启 `npm run dev`，商店/收藏/购物车即可显示同一套图片。

> 🧪 **历史遗留调试页面**
> - `public/test-api.html` 为旧的“初始化 API 测试页”，当前相关 API 已迁移到 CLI。
> - 如果你不再使用它，可以直接删除该文件。

---

## 🆕 最近重要变更（2026-05）

### 当前重点
- 持续优化页面布局、首屏观感与移动端流畅度
- 优化图片、视频与媒体资源的加载响应速度
- 保留 Supabase 作为后端与媒体存储主链路，不做后端迁移
- 逐步清理占位内容、死路由与历史遗留交互问题

### 已完成的阶段性工作
- **首页与核心页面视觉优化**：栏目层级、卡片比例、分隔线与留白节奏已持续调整
- **搜索与内容浏览体验优化**：统一搜索入口、结果卡片样式与空状态表达
- **性能优化**：
  - 首页数据请求合并，使用 Promise.all 并行请求
  - 产品图片查询优化，减少 N+1 请求
  - 图片懒加载、骨架屏与占位态补充
  - 页面切换白屏与阻塞感做过一轮收敛
- **数据接入**：前端已逐步切换到真实 Supabase 数据链路，减少面向用户的假数据展示
- **交互修复**：收藏、购物车、课程内容、后台部分模块均已完成多轮修复与校正
- **部署现状**：当前腾讯云轻量服务器可通过 `http://43.129.231.176:3000` 访问，精选商品首页图已迁移到 Supabase Storage

> ⚠️ 升级代码后，如涉及数据库结构，请重新执行对应的 Supabase 迁移脚本并重启开发服务。

### 🔍 全局搜索初始化
1. 在 Supabase SQL Editor 重新执行 `supabase/schemas.sql`（将自动创建 `culture_articles`、示例文章与 `search_content()` 函数）。
2. 若尚未导入课程数据，可运行 `supabase/migrations/20241118-seed-sample-courses.sql`，或根据需要插入自定义课程/文章内容。
3. 重启 `npm run dev`，使用任意搜索框即可跳转 `http://localhost:3000/search?q=...` 查看统一搜索结果列表。

### 🎮 游戏系统初始化
1. 执行 `supabase/migrations/game_system_init.sql` 创建游戏相关表
2. 执行 `supabase/migrations/add_user_items_table.sql` 创建道具表
3. 访问 `/game/hub` 进入游戏中心

## 技术架构

### 前端技术栈
- **框架**: Next.js 14.2.16 (App Router架构)
- **语言**: TypeScript 5+
- **样式**: Tailwind CSS 4.1.9
- **UI组件**: Radix UI、自定义组件库
- **图标库**: Lucide React 0.454.0
- **表单处理**: React Hook Form 7.60.0、@hookform/resolvers 3.10.0、Zod 3.25.67
- **状态管理**: React Context API
- **主题切换**: Next Themes 0.4.6
- **动画效果**: Tailwind CSS Animate、tw-animate-css
- **工具库**: Class Variance Authority、clsx、Tailwind Merge
- **数据可视化**: Recharts 2.15.4
- **日期处理**: date-fns 4.1.0
- **轮播组件**: Embla Carousel React 8.5.1
- **性能监控**: 自定义性能监控系统
- **懒加载**: React.lazy + Suspense + IntersectionObserver

### 后端技术栈
- **数据库**: Supabase (PostgreSQL)
- **认证**: Supabase Auth
- **存储**: Supabase Storage
- **API**: Next.js API Routes
- **实时通信**: Supabase Realtime
- **文件上传**: AWS S3 (可选)

### 部署与托管
- **前端部署**: 当前已在腾讯云轻量应用服务器完成一套可用部署，现阶段以 `http://43.129.231.176:3000` 作为主要演示访问地址
- **数据库托管**: Supabase
- **文件存储**: Supabase Storage 为主，AWS S3 为可选扩展

## 项目结构

```text
世说蓝语app/
├── app/                    # Next.js App Router 主目录
│   ├── layout.tsx         # 根布局组件
│   ├── page.tsx           # 首页
│   ├── admin/             # 管理后台
│   │   ├── course-edit/   # 课程编辑
│   │   └── product-edit/  # 产品编辑
│   ├── api/               # API路由
│   │   ├── cart/          # 购物车API
│   │   ├── files/         # 文件上传API
│   │   ├── init-database/ # 数据库初始化
│   │   ├── messages/      # 消息API
│   │   ├── products/      # 产品API
│   │   ├── upload/        # 上传API
│   │   └── user/          # 用户API
│   ├── auth/              # 认证页面
│   ├── cart/              # 购物车
│   ├── checkout/          # 结算流程
│   │   ├── cancel/        # 支付取消页面
│   │   └── success/       # 支付成功页面
│   ├── contact/           # 联系我们
│   ├── culture/           # 文化内容
│   ├── messages/          # 消息中心
│   ├── notifications/     # 通知中心
│   ├── profile/           # 用户个人中心
│   │   ├── addresses/     # 地址管理
│   │   ├── courses/       # 我的课程
│   │   ├── favorites/     # 收藏夹
│   │   ├── orders/        # 订单管理
│   │   └── settings/      # 设置
│   ├── setup-database/    # 数据库设置
│   ├── store/             # 文创商店模块
│   │   ├── [id]/          # 产品详情页
│   │   ├── accessories/   # 配饰专题页
│   │   ├── ai-create/     # AI创作页面
│   │   ├── clothing/      # 服饰专题页
│   │   ├── custom/        # 定制工坊专题页
│   │   ├── home/          # 家居专题页
│   │   ├── materials/     # 材料包专题页
│   │   ├── tie-dye/       # 扎染专题页
│   │   └── wax-resist/    # 蜡染专题页
│   ├── teaching/          # 教学课程模块
│   │   ├── [id]/          # 课程详情页
│   │   ├── tie-dye/       # 扎染课程专题页
│   │   └── wax-resist/    # 蜡染课程专题页
│   ├── globals.css        # 全局样式
│   └── loading.tsx        # 加载页面
├── components/            # 组件库
│   ├── auth/              # 认证相关组件
│   ├── navigation/        # 导航相关组件
│   │   └── bottom-nav.tsx # 底部导航
│   ├── templates/         # 页面模板
│   └── ui/                # 通用UI组件
├── contexts/              # React Context
│   └── auth-context.tsx   # 认证上下文
├── hooks/                 # 自定义钩子
├── lib/                   # 工具函数
├── types/                 # TypeScript类型定义
├── public/                # 静态资源文件
├── local-storage/         # 本地存储
├── scripts/               # 脚本文件
├── styles/                # 全局样式
├── supabase/              # Supabase配置
├── next.config.js         # Next.js配置文件
├── tsconfig.json          # TypeScript配置文件
├── components.json        # 组件配置文件
└── vercel.json            # Vercel部署配置
```

> 管理后台：当前项目已包含 `/admin` 管理后台页面与对应的 `/api/admin/*` 接口（用于用户/内容/产品/课程等管理能力）。

## 核心功能模块

### 1. 首页展示
- 轮播图展示特色内容（懒加载优化）
- 快捷访问功能区（扎染、蜡染、材料包、定制工坊）
- 精选教学课程推荐
- 文创产品展示
- 蓝染文化速读
- 搜索功能
- 消息通知系统

### 2. 教学课程系统
- 课程分类浏览（扎染、蜡染等）
- 课程详情页面
- 课程视频播放功能
- 课程学习进度跟踪
- 课程收藏功能
- 课程评价系统

### 3. 文创商店
- 产品分类展示（服饰、家居、配饰等）
- 产品详情页面
- 商品购买功能
- 产品图片画廊
- 商品搜索与筛选

### 4. 蓝染坊游戏系统
- **游戏中心**：游戏入口、玩家状态展示
- **染布工坊**：模拟蓝染制作过程
- **评分系统**：作品评分、等级评定
- **玩家背包**：作品管理、背包扩容
- **商店系统**：
  - 商品上架/下架管理
  - 价格调整功能
  - 推荐位管理
  - 交易历史记录
- **道具系统**：
  - 永久道具（画框、VIP徽章）
  - 道具购买和使用
  - 使用/取消使用切换
- **市场系统**：玩家间交易
- 商品收藏功能
- AI创作功能入口

### 5. AI图像生成
- 基于用户输入生成蓝染图案
- 图像编辑功能
- 作品保存与分享
- 历史作品管理

### 6. 定制工坊
- 提供个性化定制服务
- 展示定制案例和作品
- 定制流程管理
- 设计师作品展示

### 7. 材料包购买
- 提供各类蓝染所需材料包
- 详细的材料清单和使用说明
- 材料包分类展示
- 购买指南

### 8. 用户系统
- 用户注册/登录（Supabase Auth）
- 个人信息管理
- 我的课程
- 订单管理
- 收藏夹
- 消息中心
- 通知中心
- 地址管理

### 9. 购物车与结算
- 购物车管理
- 订单结算流程
- 支付成功/失败页面
- 订单状态跟踪

### 10. 文化内容
- 蓝染工艺介绍
- 历史文化背景
- 工艺流程展示
- 大师作品展示
- 文化文章

## 技术亮点

### 1. 懒加载系统
- 实现了完整的懒加载组件库，支持组件级和页面级懒加载
- 使用 IntersectionObserver 实现视口内加载
- 提供多种骨架屏加载状态
- 支持延迟加载和条件加载
- 图片懒加载优化

### 2. 性能监控
- 自定义性能监控系统，可追踪组件加载时间
- Web Vitals 指标监控
- 资源加载监控
- 长任务检测
- 性能报告生成

### 3. 响应式设计
- 移动优先的设计理念
- 使用 `use-mobile` 钩子检测设备类型
- 适配各种屏幕尺寸
- 触摸友好的交互设计

### 4. 组件化开发
- 基于 Radix UI 构建的无障碍组件
- 使用 CVA（Class Variance Authority）管理组件变体
- 完整的 TypeScript 类型支持
- 可复用的组件设计

### 5. 数据库设计
- 基于 Supabase 的 PostgreSQL 数据库
- 行级安全策略（RLS）保护数据
- 实时数据同步
- 自动备份与恢复

### 6. 文件管理
- 本地存储与云存储结合
- 文件缓存机制
- 多种文件格式支持
- 图片优化与压缩

## 数据库设计

### 主要表结构
- **profiles**: 用户信息
- **products**: 文创产品
- **courses**: 教学课程
- **favorites**: 用户收藏
- **orders**: 订单信息
- **cart**: 购物车
- **messages**: 消息系统
- **ai_generations**: AI生成记录
- **notifications**: 通知系统

## 安装与运行

### 前置要求
- Node.js 18+ 或更高版本
- npm 或 pnpm 包管理器
- Supabase 账号（用于数据库和认证）

### 安装步骤
1. 克隆项目代码
2. 安装依赖
   ```bash
   npm install
   # 或使用 pnpm
   pnpm install
   ```
3. 配置环境变量
   ```bash
   # 直接创建/编辑 .env.local，填入 Supabase 配置
   ```
4. 初始化数据库
   ```bash
   # Windows 用户
   open-supabase.bat
   
   # 或手动在 Supabase SQL Editor 执行 supabase/ 目录下的 schemas.sql、products-schema.sql、migrations/* 等脚本
   ```
5. 启动开发服务器
   ```bash
   npm run dev
   # 或使用 pnpm
   pnpm dev
   ```
6. 访问 http://localhost:3000 查看项目

### 测试（可选）
```bash
npm run test        # vitest 一次性跑完
npm run test:watch  # vitest watch
npm run test:e2e    # Playwright e2e（会自动启动 dev server）
```

### 构建生产版本
```bash
npm run build
# 或使用 pnpm
pnpm build
```

### 部署到生产环境
```bash
# 本项目 package.json 未提供 npm run deploy，请使用部署脚本
deploy.sh  # Linux/Mac
deploy.bat # Windows
```

## 开发规范

### 1. 代码规范
- 使用 TypeScript 进行类型安全开发
- 遵循 ESLint 和 Prettier 代码格式化规范
- 组件使用函数式组件和 Hooks
- 使用 App Router 架构
- 语义化命名约定

### 2. 组件开发
- 所有 UI 组件必须存于 `components/ui/` 目录
- 使用命名导出而非默认导出
- 组件 props 必须使用 interface 明确定义
- 使用 CVA 定义组件变体
- 组件文档注释

### 3. 状态管理
- 使用 React 内置状态管理
- 全局状态使用 Context + useReducer
- 表单验证使用 Zod + `@hookform/resolvers`
- 本地状态使用 `useState` 和 `useReducer`

### 4. 样式规范
- 使用 Tailwind CSS 进行样式开发
- 动态类名使用 `clsx` 合并
- 禁止直接写内联样式
- 响应式设计优先

### 5. API设计
- RESTful API 设计原则
- 统一的错误处理
- 请求/响应类型定义
- API 文档维护

## 部署说明

### 前端部署
- 当前项目现阶段优先采用腾讯云轻量服务器部署前端应用
- GitHub 仓库主要用于代码版本管理、协作与发布备份，不承载 Supabase 中的媒体资源
- 如仍使用 Vercel 进行预览部署，可作为测试或阶段性验证手段，但不作为唯一发布路径
- 当前腾讯云轻量服务器可用访问地址为：`http://43.129.231.176:3000`
- 现阶段 `80` 端口外部访问仍未稳定跑通，因此毕设演示以 `:3000` 地址为准

### 后端与媒体
- 数据库、认证与核心业务数据继续保留在 Supabase
- 图片、视频等正式业务媒体优先保留在 Supabase Storage，不要求同步进 GitHub 仓库
- 仓库内仅保留开发运行所需的代码、脚本、文档和少量必要静态资源

### 当前腾讯云部署结论
- 当前部署已经可以满足毕设演示和日常展示需求
- 实际体感速度目前可接受，页面、接口与图片链路已基本跑通
- 当前推荐对外使用地址仍为：`http://43.129.231.176:3000`
- 若后续不做正式商用，可暂不继续消耗时间在 `80` 端口入口问题上

### 腾讯云部署注意事项
1. 服务器重启后，建议先检查 `pm2` 进程是否在线，再检查页面访问
2. 当前项目依赖 Supabase，数据库、认证、媒体资源均不在腾讯云本机，不要误以为重启服务器会同步恢复所有外部资源问题
3. GitHub 仓库中的代码更新后，需要在服务器重新拉取代码、安装依赖、重新构建，再重启 PM2
4. 当前线上演示地址是 `:3000`，如果后续继续尝试修复 `80` 端口，请单独记录变更，避免影响现有可用版本
5. `.env.local` 中的 Supabase 高权限密钥不能提交到仓库，也不要在公开文档、截图或对话中直接暴露
6. 如果首页商品图、课程封面或文章封面重新更换来源，优先使用 Supabase Storage 或已经确认可访问的公网 URL，避免再次出现本地路径线上失效的问题

### 腾讯云更新部署建议
当 GitHub 上的项目代码有更新后，建议按下面顺序在服务器重新部署：

```bash
cd /var/www/sslyapp
git pull
npm install
npm run build
pm2 restart sslyapp
```

完成后建议再检查：

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

如果本地 3000 端口返回 `200 OK`，再用手机或电脑访问：

```text
http://43.129.231.176:3000
```

### 腾讯云重新部署建议
如果服务器环境未变，只是项目代码更新，一般不需要重装 Node.js、PM2 或重新配置防火墙。

只有在以下情况时，才建议做额外处理：

- **环境变量变了**：更新服务器上的 `.env.local`，然后执行 `pm2 restart sslyapp --update-env`
- **数据库结构变了**：先执行对应的 Supabase SQL 或迁移脚本，再重新构建
- **媒体资源来源变了**：确认新图片/视频地址在线可访问，必要时重新上传到 Supabase Storage
- **依赖升级较大**：`npm install` 后建议重新执行一次 `npm run build`

### 后续建议
- 当前阶段以“稳定保留可演示地址”为优先目标，不建议频繁折腾部署结构
- 如果后续主要用于答辩展示，建议优先补页面完成度、内容质量与操作流畅度
- 如果后续要继续优化访问体验，优先考虑：
  1. 压缩大图与视频资源
  2. 减少首页首屏媒体体积
  3. 持续把本地媒体路径改为 Supabase Storage 或稳定公网资源
  4. 最后再处理 `80` 端口或 IPv6 之类的入口问题
- IPv6 目前不是首要优化手段，可作为后续补充尝试，不建议现在作为主要优化方向

## 项目文档

### 技术文档
- [FILE_UPLOAD_GUIDE.md](./docs/FILE_UPLOAD_GUIDE.md) - 文件上传功能实现指南
- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - 部署指南
- [BACKUP_RECOVERY.md](./docs/BACKUP_RECOVERY.md) - 备份与恢复策略
- [docs/BACK_BUTTON_GUIDE.md](./docs/BACK_BUTTON_GUIDE.md) - 统一返回按钮使用指南
- [docs/DEPLOYMENT_SUMMARY_CURRENT.md](./docs/DEPLOYMENT_SUMMARY_CURRENT.md) - 当前可用部署结论
- [docs/DEPLOYMENT_STATUS_2026-05-06.md](./docs/DEPLOYMENT_STATUS_2026-05-06.md) - 本轮部署状态记录
- [docs/TENCENT_CLOUD_REDEPLOY_GUIDE.md](./docs/TENCENT_CLOUD_REDEPLOY_GUIDE.md) - 腾讯云更新后重新部署速查

### 经验总结
- [AI图像生成功能实现总结.md](./docs/AI图像生成功能实现总结.md) - AI功能实现经验
- [购物车和收藏列表功能修复经验总结.md](./docs/购物车和收藏列表功能修复经验总结.md) - 功能修复经验
- [文化速读功能实现经验总结.md](./docs/文化速读功能实现经验总结.md) - 文化速读与 Supabase 调试经验
- [Git版本管理与备份指南.md](./docs/Git版本管理与备份指南.md) - 版本管理指南

## 注意事项

1. **环境配置**
   - 所有 API 接口都有适当的权限验证
   - 用户输入数据验证和清理
   - 敏感信息使用环境变量管理
   - `SUPABASE_SERVICE_KEY` 不应提交到仓库或公开传播

### 新人接手建议

- 先完整跑通一次本地开发环境，再开始改页面或改数据结构
- 先看首页、商店、课程、个人中心和 `/admin`，这些区域最能快速理解项目主链路
- 当前项目的数据、认证和大部分媒体资源依赖 Supabase，排查问题时不要只盯前端页面
- 改数据库字段、存储 bucket、环境变量前，先同步检查对应的 API、脚本和页面是否也要一起改
- 腾讯云线上演示当前以 `http://43.129.231.176:3000` 为准；如果只是做内容补充或界面微调，尽量不要先动部署入口
- 提交前至少自查首页、商品详情、课程详情、收藏、购物车和后台核心页面，避免修一处又影响另一处

---

## 🔧 常见问题与解决方法

### 1. 商品详情页显示“产品不存在”

**症状**：访问 `/store/[slug]` 时页面显示“产品不存在”

**原因**：
- 数据库中产品表缺少 `slug` 字段或该字段为空
- `/api/products/[id]` 路由未正确支持 slug 查询
- 产品数据未正确初始化

**解决方法**：
1. 确认 `products` 表有 `slug` 字段（执行 `supabase/products-schema.sql`）
2. 运行 `npm run seed:products` 初始化示例产品
3. 检查 `/api/products/[id]/route.ts` 是否支持 slug 和 UUID 双重查询
4. 在浏览器访问 `/api/products/[slug]` 确认返回 200

### 2. 加入购物车失败（404/500错误）

**症状**：点击“加入购物车”按钮后报错“商品不存在或已下架”

**原因**：
- 后端 `/api/cart` 查询了不存在的字段（如 `in_stock`、`stock_quantity`）
- 产品表字段与 API 查询不匹配
- 产品 ID 格式不正确（UUID vs 数字ID）

**解决方法**：
1. 确认 `products` 表使用 `inventory` 字段存储库存（而非 `in_stock` 或 `stock_quantity`）
2. 检查 `/api/cart/route.ts` 的查询语句：
   ```typescript
   .select('id, name, price, inventory')  // 使用 inventory
   ```
3. 确保前端传递的 `product_id` 是有效的 UUID
4. 查看开发服务器终端日志，确认产品查询成功

### 3. Toast 提示不显示

**症状**：执行操作（如加入购物车、收藏）后没有任何提示弹窗

**原因**：
- 全局布局未挂载 `<Toaster />` 组件
- Toast 组件库未正确安装

**解决方法**：
1. 在 `app/layout.tsx` 中添加：
   ```tsx
   import { Toaster } from "@/components/ui/toaster"
   
   // 在 <body> 内、</ThemeProvider> 前添加
   <Toaster />
   ```
2. 确认 `hooks/use-toast.ts` 和 `components/ui/toaster.tsx` 存在
3. 重启开发服务器

### 4. 数据库字段不存在错误

**症状**：API 返回 `column "xxx" does not exist` 错误

**原因**：
- 本地 schema 文件与 Supabase 实际表结构不一致
- 未执行最新的数据库迁移脚本

**解决方法**：
1. 在 Supabase SQL Editor 重新执行相关 schema 文件：
   - `supabase/schemas.sql`（主表结构）
   - `supabase/products-schema.sql`（产品表）
   - `supabase/manual-scripts/favorites/fix-favorites-for-courses.sql`（收藏表修复）
2. 检查 API 代码中的 `.select()` 字段是否与表结构匹配
3. 使用 Supabase Table Editor 查看实际表结构

### 5. 收藏功能报错（课程/商品）

**症状**：点击收藏按钮后报 500 错误或“违反唯一约束”

**原因**：
- `favorites` 表缺少 `course_id` 或 `item_type` 字段
- 唯一索引配置不正确

**解决方法**：
1. 执行 `supabase/manual-scripts/favorites/fix-favorites-for-courses.sql` 修复表结构
2. 确认 `favorites` 表有以下字段：
   - `product_id` (UUID, nullable)
   - `course_id` (UUID, nullable)
   - `item_type` (TEXT, 'product' or 'course')
3. 重启开发服务器

### 6. 图片无法显示或上传失败

**症状**：商品/课程图片显示为占位图或上传后无法访问

**原因**：
- Supabase Storage bucket 未创建或权限配置错误
- 环境变量中的 bucket 名称不匹配
- 图片 URL 未正确保存到数据库

**解决方法**：
1. 在 Supabase Storage 创建 `product-media` bucket（公开访问）
2. 检查 `.env.local` 中 `SUPABASE_PRODUCT_BUCKET` 配置
3. 运行 `npm run seed:products` 上传示例图片
4. 确认 `product_media` 表正确关联产品ID和图片URL

### 7. 开发服务器启动失败

**症状**：运行 `npm run dev` 后报错或无法访问 localhost:3000

**原因**：
- 端口 3000 被占用
- 环境变量未正确配置
- 依赖包未安装或版本冲突

**解决方法**：
1. 检查 `.env.local` 文件是否存在且包含必要的 Supabase 配置
2. 删除 `node_modules` 和 `.next` 文件夹，重新安装：
   ```bash
   rm -rf node_modules .next
   npm install
   npm run dev
   ```
3. 更换端口运行：`npm run dev -- -p 3001`
4. 检查终端错误日志，根据提示解决依赖问题

### 8. 课程收藏失败（外键约束错误）

**症状**：点击课程收藏按钮后报错 `violates foreign key constraint "favorites_course_id_fkey"`

**原因**：
- 数据库中缺少课程数据
- 尝试收藏的课程 ID 不存在于 `courses` 表中
- 外键约束要求 `course_id` 必须在 `courses` 表中存在

**解决方法**：
1. 执行 `supabase/fix-courses-seed.sql` 修复课程数据：
   - 在 Supabase SQL Editor 中运行该脚本
   - 脚本会插入 8 门标准课程数据
2. 验证课程数据：
   ```sql
   SELECT COUNT(*) FROM courses;
   -- 应该返回至少 8
   ```
3. 清除浏览器缓存并刷新页面
4. 重新尝试收藏功能

**详细说明**：参见 `课程收藏失败修复指南.md`

### 9. 课程收藏后显示“未知课程”

**症状**：收藏课程后，在收藏列表中显示为“未知课程”

**原因**：
- 课程数据未正确初始化
- 前端 ID 映射逻辑缺失
- 数据库中课程记录缺少必要字段

**解决方法**：
1. 执行 `supabase/fix-courses-seed.sql` 初始化完整课程数据
2. 确认 `courses` 表包含 `title`、`instructor_name`、`thumbnail` 等字段
3. 检查 `hooks/use-favorites.ts` 中的课程数据映射逻辑
4. 清除浏览器缓存并刷新页面

---

## 最新更新（2026-05）

### 🎮 游戏系统
- **蓝染坊模拟游戏**：完整的染布制作、评分、交易系统
- **商店管理**：上架/下架、价格调整、推荐位、交易历史
- **道具系统**：永久道具购买和使用切换
- **背包系统**：扩容、物品管理

### 🎨 UI 设计系统
- **首页布局重设计**：蓝染风格主题、栏目标题、分隔线、卡片组件
- **首页卡片边框资源整理**：新增 `public/ui/card-frames/` 轻量 SVG 与透明 PNG 资源，默认用于首页卡片装饰叠层
- **品牌视觉**：自定义 Logo、导航图标、快捷入口图标
- **搜索结果页**：卡片式布局、类型标签、蓝染风格设计

### ⚡ 性能优化
- 首页数据请求合并（Promise.all）
- 产品图片 N+1 查询优化
- 图片懒加载 + 蓝染风格占位符
- 骨架屏加载状态
- 首页精选商品图片已迁移到 Supabase Storage，减少本地文件路径依赖

### 🔧 其他
- **文章收藏功能**：完整实现文章收藏
- **课程收藏修复**：修复外键约束错误
- **React Hydration 错误修复**
- **统一返回按钮**：`BackButton` 组件
- 优化了数据库结构和查询性能
- 添加了完整的错误处理机制
- 改进了移动端用户体验

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

如有问题或建议，请通过以下方式联系：

- 项目 Issues: [GitHub Issues](https://github.com/your-username/shishuo-lanyu/issues)
- 邮箱: your-email@example.com

---

感谢您对“世说蓝语”项目的关注和支持！让我们一起传承和发扬蓝染文化。

---

## 1.3.4 更新补充说明（2026-05-09）

本轮改动重点不在新增业务模块，而在页面统一、交互修正和个人中心链路整理。

- 非首页页面继续向首页视觉靠拢，统一了部分背景、卡片透明质感和底部导航观感
- `教学`、`文创`、`我的` 三个主区域已完成一轮风格收口，但仍保留各自页面结构，不直接照搬首页布局
- 个人中心页面已按新方案重做视觉层级，保留原有后端相关功能入口
- 个人中心相关入口已重新检查，避免明显的“按钮存在但无法使用”问题
- 设置页已补上真实改密码逻辑，走 Supabase Auth
- 个人中心部分子页修正了错误跳转和不合理的本地假登录判断

### 当前仍需继续完善的点

- `我的课程`、`我的订单`、`我的作业` 仍有部分页面处于空数据或占位状态，后续需要继续接真实数据
- 其余页面虽然已经开始统一风格，但细节密度、卡片排版、内容质量仍可继续打磨
- 腾讯云当前仍以 `http://43.129.231.176:3000` 作为可用演示地址

### GitHub 备份说明

- `1.3.4` 版本用于备份当前项目收口、页面调整、文档整理与稳定化阶段状态
- 备份前仍应避免提交 `.env*`、`node_modules/`、`.next/`、日志文件和本地缓存目录
## 功能完善计划文档说明

当前项目已单独建立功能完善与进度跟踪文档，用于持续排查并修复以下问题：

- 假功能 / 假按钮
- 页面可进入但数据未接通
- mock fallback 导致的“看似成功”问题
- 核心主链路的真实可用性核查

计划文档位置：

- [docs/FUNCTION_COMPLETION_TRACKER.md](./docs/FUNCTION_COMPLETION_TRACKER.md)

后续如继续修复个人中心、消息通知、课程播放、搜索联想、工坊保存等功能，请同步更新该文档中的状态、进度、处理方向与最后更新时间。
