# Implementation Plan: Lazy Loading System

## Overview

本实现计划将懒加载体系分解为可执行的编码任务，采用增量开发方式，先实现核心 Hook，再实现 UI 组件，最后集成到页面中。

## Tasks

- [x] 1. 创建 usePagination Hook
  - [x] 1.1 实现 usePagination 核心逻辑
    - 创建 `hooks/use-pagination.ts` 文件
    - 实现 PaginationConfig 和 PaginationState 类型定义
    - 实现初始加载、loadMore、reset、retry 功能
    - 使用 useReducer 管理复杂状态
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7_

  - [x] 1.2 编写 usePagination 属性测试
    - **Property 1: Data Accumulation Invariant**
    - **Property 2: HasMore Detection**
    - **Property 3: Error State Preservation**
    - **Property 4: Loading State Exclusivity**
    - **Validates: Requirements 1.2, 1.4, 1.5, 1.6**

- [x] 2. 创建 useInfiniteScroll Hook
  - [x] 2.1 实现 useInfiniteScroll 核心逻辑
    - 创建 `hooks/use-infinite-scroll.ts` 文件
    - 使用 Intersection Observer API 检测元素可见性
    - 实现触发条件检查（hasMore && !loading）
    - 实现组件卸载时的清理逻辑
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [x] 2.2 编写 useInfiniteScroll 属性测试
    - **Property 6: Scroll Trigger Conditions**
    - **Validates: Requirements 2.2, 2.4**

- [x] 3. Checkpoint - 确保 Hook 测试通过
  - 运行所有测试，确保 Hook 逻辑正确
  - 如有问题，询问用户

- [x] 4. 创建统一加载状态组件
  - [x] 4.1 实现 LoadingStateFooter 组件
    - 创建 `components/ui/loading-state-footer.tsx` 文件
    - 实现加载中状态（spinner 动画）
    - 实现"加载更多"状态
    - 实现"没有更多了"状态
    - 实现错误状态（带重试按钮）
    - 添加 ARIA 无障碍属性
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_

  - [x] 4.2 编写 LoadingStateFooter 单元测试
    - 测试各状态下的渲染输出
    - 测试重试按钮点击事件
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6_

- [x] 5. 扩展骨架屏组件
  - [x] 5.1 增强 SkeletonGrid 组件
    - 更新 `components/ui/home-skeleton.tsx` 文件
    - 添加 SkeletonGrid 组件支持动态数量
    - 支持 course 和 product 两种卡片类型
    - 支持自定义列数配置
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [x] 6. 更新课程 API 支持分页
  - [x] 6.1 修改课程 API 端点
    - 更新 `app/api/courses/route.ts`
    - 添加 page 和 limit 查询参数支持
    - 返回 total 总数和 hasMore 标志
    - _Requirements: 4.1, 4.2_

- [x] 7. 集成教学页面懒加载
  - [x] 7.1 重构教学页面使用 usePagination
    - 更新 `app/teaching/page.tsx`
    - 使用 usePagination Hook 替换现有数据获取逻辑
    - 集成 useInfiniteScroll 实现滚动加载
    - 添加 LoadingStateFooter 组件
    - 初始加载 9 个课程，滚动加载更多
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

  - [x] 7.2 编写教学页面属性测试
    - **Property 5: Filter Reset Behavior**
    - **Validates: Requirements 4.4, 4.5**

- [x] 8. Checkpoint - 确保教学页面功能正常
  - 测试教学页面初始加载
  - 测试滚动加载更多
  - 测试筛选重置
  - 如有问题，询问用户

- [x] 9. 更新产品 API 支持分页
  - [x] 9.1 修改产品 API 端点
    - 更新 `app/api/products/route.ts`
    - 添加 page 和 limit 查询参数支持
    - 返回 total 总数和 hasMore 标志
    - _Requirements: 5.1, 5.2_

- [x] 10. 集成商店页面懒加载
  - [x] 10.1 重构商店页面使用 usePagination
    - 更新 `app/store/page.tsx`
    - 使用 usePagination Hook 替换现有数据获取逻辑
    - 集成 useInfiniteScroll 实现滚动加载
    - 添加 LoadingStateFooter 组件
    - 初始加载 9 个产品，滚动加载更多
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

  - [x] 10.2 编写商店页面属性测试
    - **Property 5: Filter Reset Behavior**
    - **Validates: Requirements 5.4, 5.5**

- [x] 11. 错误处理完善
  - [x] 11.1 实现错误处理 UI
    - 实现初始加载失败的全屏错误状态
    - 实现加载更多失败的内联错误状态
    - 添加中文错误消息
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 12. Final Checkpoint - 确保所有功能正常
  - 运行所有测试
  - 测试教学页面完整流程
  - 测试商店页面完整流程
  - 测试错误恢复流程
  - 如有问题，询问用户

## Notes

- All tasks are required for comprehensive testing
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
