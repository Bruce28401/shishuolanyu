# Design Document: 管理后台优化

## Overview

本设计文档提供了"世说蓝语"应用管理后台系统的完善和优化方案。通过重构代码结构、完善功能模块、提升用户体验和性能，打造一个高质量、易维护的管理后台系统。

## Architecture

### 整体架构

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           前端层 (Next.js App Router)                    │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                      管理后台页面 (/admin/*)                      │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │   │
│  │  │ 仪表盘   │ │ 用户管理 │ │ 产品管理 │ │ 课程管理 │           │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │   │
│  │  ┌──────────┐ ┌──────────┐                                      │   │
│  │  │ 内容审核 │ │ 操作日志 │                                      │   │
│  │  └──────────┘ └──────────┘                                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                    │
│  ┌─────────────────────────────────┼─────────────────────────────────┐ │
│  │                    通用组件层 (components/admin)                   │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐             │ │
│  │  │ DataTable│ │ FormBuilder│ │ StatCard │ │ TrendChart│            │ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘             │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                          │ │
│  │  │ConfirmDialog│ │EmptyState│ │ErrorBoundary│                     │ │
│  │  └──────────┘ └──────────┘ └──────────┘                          │ │
│  └─────────────────────────────────┼─────────────────────────────────┘ │
│                                    │                                    │
│  ┌─────────────────────────────────┼─────────────────────────────────┐ │
│  │                    工具层 (lib/admin)                              │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐             │ │
│  │  │ auth     │ │ api      │ │ export   │ │ cache    │             │ │
│  │  │ middleware│ │ response │ │ utils    │ │ manager  │             │ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘             │ │
│  └─────────────────────────────────┼─────────────────────────────────┘ │
└────────────────────────────────────┼────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼────────────────────────────────────┐
│                           API 层 (app/api/admin)                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │ /stats   │ │ /users   │ │ /products│ │ /courses │ │ /content │     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
│  ┌──────────┐ ┌──────────┐                                             │
│  │ /logs    │ │ /export  │                                             │
│  └──────────┘ └──────────┘                                             │
└────────────────────────────────────┼────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼────────────────────────────────────┐
│                           数据库层 (Supabase)                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │ profiles │ │ products │ │ courses  │ │ content_ │ │ admin_   │     │
│  │          │ │          │ │          │ │ reviews  │ │ logs     │     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### 1. 统一权限验证中间件

```typescript
// lib/admin/auth-middleware.ts

interface AdminAuthResult {
  success: boolean
  userId: string | null
  profile: AdminProfile | null
  error: string | null
  errorCode: AdminAuthErrorCode | null
}

type AdminAuthErrorCode = 
  | 'UNAUTHORIZED'      // 未提供认证信息
  | 'INVALID_TOKEN'     // Token 无效或过期
  | 'PROFILE_NOT_FOUND' // 用户资料不存在
  | 'NOT_ADMIN'         // 非管理员用户
  | 'ACCOUNT_DISABLED'  // 账户已禁用

/**
 * 验证管理员权限
 * 统一的权限验证函数，供所有管理 API 使用
 */
async function verifyAdminAuth(request: NextRequest): Promise<AdminAuthResult>

/**
 * 管理员权限验证中间件
 * 包装 API 处理函数，自动进行权限验证
 */
function withAdminAuth<T>(
  handler: (request: NextRequest, auth: AdminAuthResult) => Promise<NextResponse<T>>
): (request: NextRequest) => Promise<NextResponse<T>>
```

### 2. 统一 API 响应格式

```typescript
// lib/admin/api-response.ts

interface ApiSuccessResponse<T> {
  success: true
  data: T
  message?: string
}

interface ApiErrorResponse {
  success: false
  error: string
  errorCode?: string
  details?: Record<string, unknown>
}

type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

/**
 * 创建成功响应
 */
function successResponse<T>(data: T, message?: string): NextResponse<ApiSuccessResponse<T>>

/**
 * 创建错误响应
 */
function errorResponse(
  error: string, 
  status: number, 
  errorCode?: string
): NextResponse<ApiErrorResponse>

/**
 * 创建分页响应
 */
function paginatedResponse<T>(
  items: T[], 
  pagination: PaginationInfo
): NextResponse<ApiSuccessResponse<PaginatedData<T>>>
```

### 3. 通用数据表格组件

```typescript
// components/admin/data-table.tsx

interface DataTableColumn<T> {
  key: keyof T | string
  title: string
  sortable?: boolean
  render?: (value: unknown, row: T) => React.ReactNode
  width?: string | number
}

interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  pagination?: PaginationInfo
  onPageChange?: (page: number) => void
  onSort?: (key: string, direction: 'asc' | 'desc') => void
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  loading?: boolean
  emptyMessage?: string
  rowKey: keyof T
}

function DataTable<T extends { id: string }>(props: DataTableProps<T>): JSX.Element
```

### 4. 批量操作组件

```typescript
// components/admin/batch-actions.tsx

interface BatchAction {
  key: string
  label: string
  icon?: React.ReactNode
  variant?: 'default' | 'destructive'
  confirmMessage?: string
}

interface BatchActionsProps {
  selectedCount: number
  actions: BatchAction[]
  onAction: (actionKey: string) => Promise<void>
  onClearSelection: () => void
}

function BatchActions(props: BatchActionsProps): JSX.Element
```

### 5. 数据导出工具

```typescript
// lib/admin/export-utils.ts

interface ExportOptions {
  filename: string
  columns: Array<{
    key: string
    header: string
    formatter?: (value: unknown) => string
  }>
}

/**
 * 导出数据为 CSV 格式
 */
function exportToCSV<T extends Record<string, unknown>>(
  data: T[], 
  options: ExportOptions
): void

/**
 * 导出数据为 JSON 格式
 */
function exportToJSON<T>(data: T[], filename: string): void
```

### 6. 缓存管理器

```typescript
// lib/admin/cache-manager.ts

interface CacheOptions {
  ttl: number  // 缓存时间（毫秒）
  key: string
}

interface CacheManager {
  get<T>(key: string): T | null
  set<T>(key: string, value: T, ttl?: number): void
  invalidate(key: string): void
  invalidatePattern(pattern: string): void
}

/**
 * 创建带缓存的数据获取函数
 */
function withCache<T>(
  fetcher: () => Promise<T>,
  options: CacheOptions
): () => Promise<T>
```

## Data Models

### 产品管理 API 数据模型

```typescript
// types/admin.types.ts (扩展)

interface ProductListItem {
  id: string
  name: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  sales: number
  in_stock: boolean
  isNew?: boolean
  discount?: number
  created_at: string
  updated_at: string
}

interface ProductCreateRequest {
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  in_stock: boolean
  isNew?: boolean
  specs?: ProductSpecs
  details?: string[]
}

interface ProductUpdateRequest extends Partial<ProductCreateRequest> {
  id: string
}
```

### 课程管理 API 数据模型

```typescript
interface CourseListItem {
  id: string
  title: string
  instructor: string
  price: number
  originalPrice?: number
  image: string
  level: string
  duration: string
  lessons: number
  students: number
  rating: number
  category: string
  isNew?: boolean
  isPublished: boolean
  created_at: string
  updated_at: string
}

interface CourseCreateRequest {
  title: string
  instructor: string
  instructorTitle: string
  instructorBio: string
  price: number
  originalPrice?: number
  image: string
  level: string
  duration: string
  lessons: number
  description: string
  category: string
  isNew?: boolean
  isPublished?: boolean
  whatYouLearn?: string[]
  materials?: string[]
  chapters?: ChapterData[]
}
```

### 操作日志数据模型

```typescript
interface AdminLogEntry {
  id: string
  admin_id: string
  admin_name: string
  action: AdminAction
  target_type: 'user' | 'product' | 'course' | 'content'
  target_id: string
  target_name?: string
  details: Record<string, unknown>
  ip_address?: string
  user_agent?: string
  created_at: string
}

interface AdminLogFilters {
  action?: AdminAction
  target_type?: string
  admin_id?: string
  startDate?: string
  endDate?: string
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: 权限验证一致性

*For any* 用户请求，权限验证中间件应返回一致的结果：当且仅当用户具有有效的管理员 token 且 profile.role = 'admin' 且 profile.status = 'active' 时，验证通过。

**Validates: Requirements 1.1, 1.2**

### Property 2: API 响应格式一致性

*For any* API 请求，响应应符合统一的格式：成功响应包含 `success: true` 和 `data` 字段，错误响应包含 `success: false` 和 `error` 字段。

**Validates: Requirements 1.2, 10.2**

### Property 3: 产品 CRUD 往返一致性

*For any* 有效的产品数据，创建产品后立即查询应返回相同的数据（除自动生成的字段外）。

**Validates: Requirements 2.2**

### Property 4: 课程 CRUD 往返一致性

*For any* 有效的课程数据，创建课程后立即查询应返回相同的数据（除自动生成的字段外）。

**Validates: Requirements 3.2**

### Property 5: 分页计算正确性

*For any* 数据列表和分页参数，返回的数据量应等于 min(pageSize, total - (page-1) * pageSize)，且 totalPages = ceil(total / pageSize)。

**Validates: Requirements 2.6, 3.6**

### Property 6: 批量操作状态一致性

*For any* 批量操作（如批量禁用用户），操作完成后所有选中项的状态应与操作目标状态一致。

**Validates: Requirements 5.2, 5.4**

### Property 7: CSV 导出数据完整性

*For any* 数据列表，导出的 CSV 文件应包含所有数据行，且每行包含所有指定的列。

**Validates: Requirements 6.1, 6.2, 6.3, 6.4**

### Property 8: 操作日志记录完整性

*For any* 管理操作，操作完成后 admin_logs 表应包含对应的日志记录，且记录包含操作者、操作类型、目标、时间等必要信息。

**Validates: Requirements 7.1, 7.4**

### Property 9: 日志筛选正确性

*For any* 日志筛选条件，返回的日志应全部满足筛选条件。

**Validates: Requirements 7.3**

### Property 10: 缓存一致性

*For any* 缓存的数据，在 TTL 内重复请求应返回缓存数据，TTL 过期后应重新获取。

**Validates: Requirements 8.1**

### Property 11: 错误信息非空性

*For any* 操作失败的情况，返回的错误信息应非空且有意义。

**Validates: Requirements 2.5, 3.5, 10.3**

## Error Handling

### 错误分类

| 错误类型 | HTTP 状态码 | 错误代码 | 用户提示 |
|----------|-------------|----------|----------|
| 未授权 | 401 | UNAUTHORIZED | 请先登录 |
| 无权限 | 403 | FORBIDDEN | 您没有权限执行此操作 |
| 资源不存在 | 404 | NOT_FOUND | 请求的资源不存在 |
| 参数错误 | 400 | INVALID_PARAMS | 请求参数无效 |
| 服务器错误 | 500 | INTERNAL_ERROR | 服务器错误，请稍后重试 |
| 数据库错误 | 500 | DATABASE_ERROR | 数据操作失败 |

### 错误处理流程

```typescript
// 统一错误处理
try {
  // 业务逻辑
} catch (error) {
  // 1. 记录错误日志
  console.error('操作失败:', error)
  
  // 2. 分类错误
  if (error instanceof ValidationError) {
    return errorResponse(error.message, 400, 'INVALID_PARAMS')
  }
  if (error instanceof DatabaseError) {
    return errorResponse('数据操作失败', 500, 'DATABASE_ERROR')
  }
  
  // 3. 返回通用错误
  return errorResponse('服务器错误', 500, 'INTERNAL_ERROR')
}
```

## Testing Strategy

### 单元测试

1. **权限验证中间件测试**
   - 测试有效管理员 token 验证通过
   - 测试无效 token 验证失败
   - 测试非管理员用户验证失败
   - 测试禁用账户验证失败

2. **API 响应格式测试**
   - 测试成功响应格式
   - 测试错误响应格式
   - 测试分页响应格式

3. **数据导出测试**
   - 测试 CSV 导出格式正确
   - 测试特殊字符处理
   - 测试空数据处理

### 属性测试

使用 fast-check 库进行属性测试，每个测试运行至少 100 次迭代。

```typescript
// 示例：分页计算属性测试
import fc from 'fast-check'

describe('Pagination', () => {
  it('should calculate correct page count', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10000 }),  // total
        fc.integer({ min: 1, max: 100 }),    // pageSize
        (total, pageSize) => {
          const totalPages = Math.ceil(total / pageSize)
          return totalPages === calculateTotalPages(total, pageSize)
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### 集成测试

1. **产品管理 API 测试**
   - 测试创建、读取、更新、删除流程
   - 测试分页和搜索功能
   - 测试图片上传功能

2. **课程管理 API 测试**
   - 测试 CRUD 流程
   - 测试视频上传功能
   - 测试章节管理功能

3. **操作日志测试**
   - 测试日志记录功能
   - 测试日志查询和筛选功能

