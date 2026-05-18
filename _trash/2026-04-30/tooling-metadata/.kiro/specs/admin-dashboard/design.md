# Design Document: 管理员后台系统

## Overview

本设计文档描述"世说蓝语"非遗文化应用的管理员后台系统的技术实现方案。该系统基于 Next.js 14 App Router 架构，使用 Supabase 作为后端数据库，采用 shadcn/ui 组件库构建用户界面。

系统主要包含以下功能模块：
- 管理员权限验证与路由保护
- 数据统计仪表盘（核心指标卡片 + 趋势图表）
- 用户管理（列表、搜索、状态管理）
- 内容审核（评论、作品、举报审核）
- 统一的后台布局与导航

## Architecture

```mermaid
graph TB
    subgraph "Frontend - Next.js App Router"
        AL[AdminLayout<br/>后台布局组件]
        AD[Dashboard<br/>仪表盘页面]
        UM[UserManagement<br/>用户管理页面]
        CR[ContentReview<br/>内容审核页面]
        PM[ProductManagement<br/>产品管理页面]
        CM[CourseManagement<br/>课程管理页面]
    end
    
    subgraph "API Routes"
        SA[/api/admin/stats<br/>统计数据API]
        UA[/api/admin/users<br/>用户管理API]
        CA[/api/admin/content<br/>内容审核API]
    end
    
    subgraph "Auth & Middleware"
        AM[AdminMiddleware<br/>管理员权限中间件]
        AC[AuthContext<br/>认证上下文]
    end
    
    subgraph "Database - Supabase"
        PF[profiles<br/>用户表]
        PR[products<br/>产品表]
        CO[courses<br/>课程表]
        OR[orders<br/>订单表]
        CM2[comments<br/>评论表]
        RP[reports<br/>举报表]
    end
    
    AL --> AD
    AL --> UM
    AL --> CR
    AL --> PM
    AL --> CM
    
    AM --> AL
    AC --> AM
    
    AD --> SA
    UM --> UA
    CR --> CA
    
    SA --> PF
    SA --> PR
    SA --> CO
    SA --> OR
    UA --> PF
    CA --> CM2
    CA --> RP
```

## Components and Interfaces

### 1. 后台布局组件 (AdminLayout)

```typescript
// app/admin/layout.tsx
interface AdminLayoutProps {
  children: React.ReactNode
}

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType
  badge?: number  // 用于显示待处理数量
}

// 导航菜单配置
const navItems: NavItem[] = [
  { title: "仪表盘", href: "/admin", icon: LayoutDashboard },
  { title: "用户管理", href: "/admin/users", icon: Users },
  { title: "内容审核", href: "/admin/content-review", icon: Shield, badge: pendingCount },
  { title: "产品管理", href: "/admin/product-management", icon: Package },
  { title: "课程管理", href: "/admin/course-management", icon: GraduationCap },
]
```

### 2. 仪表盘组件

```typescript
// 统计卡片组件
interface StatCardProps {
  title: string
  value: number | string
  icon: React.ComponentType
  trend?: {
    value: number
    isPositive: boolean
  }
  isLoading?: boolean
}

// 趋势图表组件
interface TrendChartProps {
  title: string
  data: Array<{
    date: string
    value: number
  }>
  isLoading?: boolean
}

// 仪表盘数据接口
interface DashboardStats {
  totalUsers: number
  newUsersToday: number
  totalCourses: number
  totalProducts: number
  totalOrders: number
  ordersToday: number
  userTrend: Array<{ date: string; count: number }>
  orderTrend: Array<{ date: string; count: number }>
}
```

### 3. 用户管理组件

```typescript
// 用户列表项接口
interface UserListItem {
  id: string
  username: string | null
  email: string
  avatar_url: string | null
  role: 'user' | 'admin'
  status: 'active' | 'disabled'
  created_at: string
}

// 用户筛选参数
interface UserFilters {
  search: string
  role: 'all' | 'user' | 'admin'
  status: 'all' | 'active' | 'disabled'
}

// 分页参数
interface PaginationParams {
  page: number
  pageSize: number
  total: number
}
```

### 4. 内容审核组件

```typescript
// 待审核内容类型
type ContentType = 'comment' | 'work' | 'report'

// 审核状态
type ReviewStatus = 'pending' | 'approved' | 'rejected'

// 待审核内容项
interface ReviewItem {
  id: string
  type: ContentType
  content: string
  submitter: {
    id: string
    username: string
    avatar_url: string | null
  }
  submitted_at: string
  status: ReviewStatus
  reject_reason?: string
}

// 审核操作
interface ReviewAction {
  itemId: string
  action: 'approve' | 'reject'
  reason?: string  // 拒绝时必填
}
```

## Data Models

### 数据库表扩展

为支持管理员后台功能，需要对现有数据库进行以下扩展：

```sql
-- 1. 扩展 profiles 表，添加角色和状态字段
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'active';

-- 2. 创建内容审核表
CREATE TABLE IF NOT EXISTS content_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type VARCHAR(20) NOT NULL, -- 'comment', 'work', 'report'
  content_id UUID NOT NULL,
  content_preview TEXT,
  submitter_id UUID REFERENCES profiles(id),
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  reviewer_id UUID REFERENCES profiles(id),
  reject_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  reviewed_at TIMESTAMP WITH TIME ZONE
);

-- 3. 创建管理员操作日志表（可选，用于审计）
CREATE TABLE IF NOT EXISTS admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES profiles(id),
  action VARCHAR(50) NOT NULL,
  target_type VARCHAR(50),
  target_id UUID,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### API 接口设计

```typescript
// GET /api/admin/stats - 获取仪表盘统计数据
interface StatsResponse {
  success: boolean
  data: DashboardStats
}

// GET /api/admin/users - 获取用户列表
interface UsersRequest {
  page?: number
  pageSize?: number
  search?: string
  role?: string
  status?: string
}

interface UsersResponse {
  success: boolean
  data: {
    users: UserListItem[]
    pagination: PaginationParams
  }
}

// PATCH /api/admin/users/[id] - 更新用户状态
interface UpdateUserRequest {
  status?: 'active' | 'disabled'
  role?: 'user' | 'admin'
}

// GET /api/admin/content - 获取待审核内容
interface ContentRequest {
  type?: ContentType
  status?: ReviewStatus
  page?: number
  pageSize?: number
}

// POST /api/admin/content/[id]/review - 审核内容
interface ReviewRequest {
  action: 'approve' | 'reject'
  reason?: string
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: 权限验证一致性

*For any* 用户和管理后台路由的组合，访问权限应与用户角色严格匹配：
- 未登录用户 → 重定向到登录页
- 普通用户 → 重定向到首页
- 管理员用户 → 允许访问

**Validates: Requirements 1.1, 1.2, 1.3**

### Property 2: 用户列表渲染完整性

*For any* 用户数据，渲染的用户列表项应包含所有必需字段：头像、用户名、邮箱、注册时间、用户角色、账户状态。

**Validates: Requirements 4.2**

### Property 3: 分页计算正确性

*For any* 用户总数 N 和每页大小 20，分页应正确计算：
- 总页数 = ceil(N / 20)
- 当前页显示的用户数 ≤ 20
- 所有页的用户数之和 = N

**Validates: Requirements 4.3**

### Property 4: 用户筛选结果正确性

*For any* 搜索关键词、角色筛选和状态筛选的组合，返回的用户列表应只包含同时满足所有筛选条件的用户。

**Validates: Requirements 5.1, 5.2, 5.3**

### Property 5: 用户状态切换正确性

*For any* 用户状态切换操作（禁用/启用），操作成功后用户状态应正确更新为目标状态。

**Validates: Requirements 6.2, 6.3**

### Property 6: 管理员自我保护

*For any* 管理员用户，系统应禁止该管理员禁用自己的账户。

**Validates: Requirements 6.5**

### Property 7: 内容类型筛选正确性

*For any* 内容类型筛选（评论/作品/举报），返回的内容列表应只包含该类型的内容。

**Validates: Requirements 7.2**

### Property 8: 审核内容显示完整性

*For any* 待审核内容项，渲染结果应包含所有必需字段：提交者、提交时间、内容预览、审核状态。

**Validates: Requirements 7.3**

### Property 9: 内容排序正确性

*For any* 待审核内容列表，内容应按提交时间倒序排列（最新的在前）。

**Validates: Requirements 7.5**

### Property 10: 审核操作状态更新

*For any* 审核操作（通过/拒绝），操作成功后：
- 内容状态应更新为对应状态（approved/rejected）
- 拒绝操作应记录拒绝原因
- 内容应从待审核列表中移除

**Validates: Requirements 8.1, 8.3, 8.4**

### Property 11: 导航高亮一致性

*For any* 导航项点击，当前路由应与点击的导航项对应，且该导航项应处于高亮状态。

**Validates: Requirements 9.3**

### Property 12: 管理后台入口可见性

*For any* 已登录用户，管理后台入口的可见性应与用户角色匹配：
- 管理员用户 → 显示入口
- 普通用户 → 不显示入口

**Validates: Requirements 10.1, 10.4**

## Error Handling

### 网络错误处理

```typescript
// API 请求错误处理
interface ApiError {
  code: string
  message: string
  details?: unknown
}

// 统一错误处理函数
function handleApiError(error: ApiError): void {
  switch (error.code) {
    case 'UNAUTHORIZED':
      // 重定向到登录页
      router.push('/auth')
      break
    case 'FORBIDDEN':
      // 显示无权限提示
      toast.error('您没有权限执行此操作')
      break
    case 'NOT_FOUND':
      toast.error('请求的资源不存在')
      break
    default:
      toast.error(error.message || '操作失败，请稍后重试')
  }
}
```

### 表单验证错误

- 用户搜索：空搜索词时显示全部用户
- 拒绝原因：必填验证，最少10个字符
- 状态更新：乐观更新 + 失败回滚

### 边界情况处理

- 空数据：显示友好的空状态提示
- 加载超时：显示超时提示并提供重试按钮
- 并发操作：使用乐观锁防止冲突

## Testing Strategy

### 单元测试

使用 Vitest 进行单元测试，重点覆盖：

1. **权限验证逻辑**
   - 测试 `isAdmin()` 函数对不同用户角色的判断
   - 测试路由保护中间件的重定向逻辑

2. **数据处理函数**
   - 测试分页计算函数
   - 测试筛选函数
   - 测试排序函数

3. **状态管理**
   - 测试用户状态切换逻辑
   - 测试审核状态更新逻辑

### 属性测试

使用 fast-check 进行属性测试，每个属性测试运行至少 100 次迭代：

```typescript
import * as fc from 'fast-check'

// Property 3: 分页计算正确性
describe('Pagination', () => {
  it('should correctly calculate total pages', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10000 }),
        (totalUsers) => {
          const pageSize = 20
          const totalPages = Math.ceil(totalUsers / pageSize)
          const calculatedTotal = calculateTotalPages(totalUsers, pageSize)
          return calculatedTotal === totalPages
        }
      ),
      { numRuns: 100 }
    )
  })
})

// Property 4: 用户筛选结果正确性
describe('User Filtering', () => {
  it('should return only users matching all filter criteria', () => {
    fc.assert(
      fc.property(
        fc.array(userArbitrary),
        fc.string(),
        fc.constantFrom('all', 'user', 'admin'),
        fc.constantFrom('all', 'active', 'disabled'),
        (users, search, role, status) => {
          const filtered = filterUsers(users, { search, role, status })
          return filtered.every(user => 
            matchesSearch(user, search) &&
            matchesRole(user, role) &&
            matchesStatus(user, status)
          )
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### 集成测试

使用 Playwright 进行端到端测试：

1. **权限验证流程**
   - 未登录访问管理后台
   - 普通用户访问管理后台
   - 管理员访问管理后台

2. **用户管理流程**
   - 搜索用户
   - 筛选用户
   - 禁用/启用用户

3. **内容审核流程**
   - 查看待审核列表
   - 通过内容
   - 拒绝内容

### 测试配置

```typescript
// vitest.config.ts 中添加
export default defineConfig({
  test: {
    // 属性测试配置
    testTimeout: 30000, // 属性测试可能需要更长时间
  }
})
```

### 测试标签格式

每个属性测试应使用以下标签格式：

```typescript
/**
 * Feature: admin-dashboard, Property 4: 用户筛选结果正确性
 * Validates: Requirements 5.1, 5.2, 5.3
 */
```
