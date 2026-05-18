# Design Document: Lazy Loading System

## Overview

本设计文档描述了一个统一的懒加载体系，用于优化教学页面和商店页面的数据加载性能。该体系采用 React Hooks 模式，结合 Intersection Observer API 实现滚动触发的分页加载，并提供统一的加载状态组件确保用户体验一致性。

### 设计目标

1. **性能优化**: 初始只加载9个项目，减少首屏加载时间
2. **用户体验**: 无缝滚动加载，无需手动点击"加载更多"
3. **代码复用**: 提供可复用的 Hook 和组件，减少重复代码
4. **错误恢复**: 优雅处理网络错误，支持重试机制

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Page Components                         │
│  ┌─────────────────────┐    ┌─────────────────────┐        │
│  │   Teaching Page     │    │    Store Page       │        │
│  └──────────┬──────────┘    └──────────┬──────────┘        │
│             │                          │                    │
│             └──────────┬───────────────┘                    │
│                        ▼                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              usePagination Hook                      │   │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌──────────┐  │   │
│  │  │ items   │ │ loading │ │ hasMore │ │ error    │  │   │
│  │  └─────────┘ └─────────┘ └─────────┘ └──────────┘  │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌──────────────┐  │   │
│  │  │ loadMore()  │ │ reset()     │ │ retry()      │  │   │
│  │  └─────────────┘ └─────────────┘ └──────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
│                        │                                    │
│                        ▼                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           useInfiniteScroll Hook                     │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │         Intersection Observer                │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────┘   │
│                        │                                    │
│                        ▼                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              UI Components                           │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────┐  │   │
│  │  │LoadingState  │  │SkeletonGrid │  │ErrorState │  │   │
│  │  └──────────────┘  └──────────────┘  └───────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### 1. usePagination Hook

核心分页逻辑钩子，管理分页状态和数据获取。

```typescript
interface PaginationConfig<T> {
  /** API 端点 URL */
  endpoint: string
  /** 每页数量，默认 9 */
  pageSize?: number
  /** 数据转换函数，从 API 响应中提取数据数组 */
  transformer: (response: unknown) => T[]
  /** 总数提取函数，从 API 响应中提取总数 */
  totalExtractor?: (response: unknown) => number
  /** 初始查询参数 */
  initialParams?: Record<string, string>
}

interface PaginationState<T> {
  /** 已加载的数据项 */
  items: T[]
  /** 是否正在加载 */
  loading: boolean
  /** 是否正在加载更多（非首次加载） */
  loadingMore: boolean
  /** 是否还有更多数据 */
  hasMore: boolean
  /** 错误信息 */
  error: Error | null
  /** 当前页码 */
  page: number
  /** 数据总数 */
  total: number
}

interface PaginationActions {
  /** 加载下一页 */
  loadMore: () => Promise<void>
  /** 重置并重新加载 */
  reset: (newParams?: Record<string, string>) => Promise<void>
  /** 重试失败的请求 */
  retry: () => Promise<void>
}

type UsePaginationReturn<T> = PaginationState<T> & PaginationActions
```

### 2. useInfiniteScroll Hook

滚动触发钩子，使用 Intersection Observer 检测滚动位置。

```typescript
interface InfiniteScrollConfig {
  /** 是否启用 */
  enabled: boolean
  /** 是否还有更多数据 */
  hasMore: boolean
  /** 是否正在加载 */
  loading: boolean
  /** 触发加载的回调 */
  onLoadMore: () => void
  /** 触发阈值（像素），默认 100 */
  threshold?: number
}

interface UseInfiniteScrollReturn {
  /** 绑定到触发元素的 ref */
  triggerRef: React.RefObject<HTMLDivElement>
}
```

### 3. LoadingStateFooter Component

统一的加载状态底部组件。

```typescript
interface LoadingStateFooterProps {
  /** 是否正在加载 */
  loading: boolean
  /** 是否还有更多 */
  hasMore: boolean
  /** 错误信息 */
  error?: Error | null
  /** 重试回调 */
  onRetry?: () => void
  /** 自定义加载中文本 */
  loadingText?: string
  /** 自定义无更多数据文本 */
  noMoreText?: string
}
```

### 4. SkeletonGrid Component

骨架屏网格组件，支持不同的卡片类型。

```typescript
interface SkeletonGridProps {
  /** 骨架卡片数量 */
  count: number
  /** 卡片类型 */
  type: 'course' | 'product'
  /** 网格列数配置 */
  columns?: {
    default: number
    sm?: number
    md?: number
    lg?: number
  }
}
```

## Data Models

### API 请求参数

```typescript
interface PaginationParams {
  page: number      // 页码，从 1 开始
  limit: number     // 每页数量
  [key: string]: string | number  // 其他筛选参数
}
```

### API 响应格式

课程 API 响应：
```typescript
interface CoursesResponse {
  courses: Course[]
  total?: number
  page?: number
  hasMore?: boolean
}
```

产品 API 响应：
```typescript
interface ProductsResponse {
  products: Product[]
  total?: number
  page?: number
  hasMore?: boolean
}
```

### 状态流转

```
初始状态
    │
    ▼
┌─────────────────┐
│ loading: true   │
│ items: []       │
│ hasMore: true   │
│ error: null     │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
成功加载    加载失败
    │         │
    ▼         ▼
┌─────────┐ ┌─────────┐
│loading: │ │loading: │
│ false   │ │ false   │
│items:   │ │error:   │
│ [...]   │ │ Error   │
│hasMore: │ │items:   │
│ true/   │ │ []      │
│ false   │ └────┬────┘
└────┬────┘      │
     │      点击重试
     │           │
     ▼           ▼
滚动触发    重新加载
     │           │
     ▼           │
┌─────────┐      │
│loading- │      │
│More:    │◄─────┘
│ true    │
└────┬────┘
     │
     ▼
追加数据
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Data Accumulation Invariant

*For any* sequence of successful loadMore calls, the items array length should equal the sum of all items returned from each API call, and items should be appended in order.

**Validates: Requirements 1.4**

### Property 2: HasMore Detection

*For any* API response, if the number of returned items is less than pageSize, hasMore should be set to false; otherwise hasMore should remain true.

**Validates: Requirements 1.5**

### Property 3: Error State Preservation

*For any* loadMore call that fails with an error, the existing items array should remain unchanged and error state should be set.

**Validates: Requirements 1.6, 7.4**

### Property 4: Loading State Exclusivity

*For any* state of the pagination hook, loading and loadingMore should never both be true simultaneously, and at most one should be true at any time.

**Validates: Requirements 1.2, 2.4**

### Property 5: Filter Reset Behavior

*For any* filter change (via reset with new params), the page should reset to 1, items should be cleared, and a new initial load should be triggered.

**Validates: Requirements 4.5, 5.5**

### Property 6: Scroll Trigger Conditions

*For any* intersection event, loadMore should only be called when all three conditions are met: element is visible, hasMore is true, and loading is false.

**Validates: Requirements 2.2**

## Error Handling

### 错误类型

1. **网络错误**: 无法连接到服务器
2. **超时错误**: 请求超时
3. **服务器错误**: 5xx 响应
4. **数据格式错误**: 响应数据格式不符合预期

### 错误处理策略

```typescript
// 初始加载失败
if (page === 1 && error) {
  // 显示全屏错误状态
  // 提供重试按钮
}

// 加载更多失败
if (page > 1 && error) {
  // 保留已加载数据
  // 显示内联错误提示
  // 提供重试按钮
}
```

### 错误消息映射

```typescript
const ERROR_MESSAGES: Record<string, string> = {
  'NetworkError': '网络连接失败，请检查网络设置',
  'TimeoutError': '请求超时，请稍后重试',
  'ServerError': '服务器繁忙，请稍后重试',
  'default': '加载失败，请重试'
}
```

## Testing Strategy

### 单元测试

使用 Vitest 进行单元测试，覆盖以下场景：

1. **usePagination Hook 测试**
   - 初始化状态验证
   - loadMore 功能测试
   - reset 功能测试
   - 错误处理测试

2. **useInfiniteScroll Hook 测试**
   - Intersection Observer 注册验证
   - 触发条件验证
   - 清理逻辑验证

3. **组件渲染测试**
   - LoadingStateFooter 各状态渲染
   - SkeletonGrid 数量和类型验证

### 属性测试

使用 fast-check 进行属性测试，验证核心正确性属性：

```typescript
// 示例：数据累积不变量测试
// Feature: lazy-loading-system, Property 1: Data Accumulation Invariant
test.prop([fc.array(fc.array(fc.anything()))])('data accumulation invariant', (responses) => {
  // 模拟多次 loadMore 调用
  // 验证 items 数组长度等于所有响应项目数之和
})
```

### 集成测试

1. **页面级测试**
   - 教学页面初始加载 9 个课程
   - 商店页面初始加载 9 个产品
   - 滚动触发加载更多

2. **错误恢复测试**
   - 网络错误后重试
   - 部分加载后错误恢复

### 测试配置

```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    // 属性测试最少运行 100 次
    testTimeout: 30000,
  }
})
```
