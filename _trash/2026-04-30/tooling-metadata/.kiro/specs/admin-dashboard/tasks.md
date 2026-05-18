# Implementation Plan: 管理员后台系统

## Overview

本实现计划将管理员后台系统分解为可执行的开发任务。采用渐进式开发策略，先搭建基础架构，再逐步实现各功能模块。

## Tasks

- [x] 1. 数据库扩展与基础设施
  - [x] 1.1 创建数据库迁移脚本
    - 扩展 profiles 表添加 role 和 status 字段
    - 创建 content_reviews 审核表
    - 创建 admin_logs 操作日志表
    - _Requirements: 4.2, 6.2, 7.3_

  - [x] 1.2 更新 TypeScript 类型定义
    - 在 types/database.ts 中添加新表类型
    - 添加 UserRole、UserStatus、ReviewStatus 等枚举类型
    - _Requirements: 4.2, 7.3_

- [x] 2. 管理员权限验证
  - [x] 2.1 创建管理员权限验证 Hook
    - 实现 useAdminAuth hook 检查用户角色
    - 处理未登录和非管理员情况的重定向
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 2.2 编写权限验证属性测试
    - **Property 1: 权限验证一致性**
    - **Validates: Requirements 1.1, 1.2, 1.3**

  - [x] 2.3 创建 AdminRoute 高阶组件
    - 包装管理后台页面，统一权限检查
    - 显示加载状态和无权限提示
    - _Requirements: 1.1, 1.2, 1.3_

- [x] 3. 后台布局与导航
  - [x] 3.1 创建 AdminLayout 布局组件
    - 实现左侧固定侧边栏 + 右侧内容区布局
    - 添加 Logo、导航菜单、管理员信息显示
    - 实现移动端抽屉式导航
    - _Requirements: 9.1, 9.2, 9.4, 9.5, 9.6, 9.7_

  - [x] 3.2 实现导航菜单组件
    - 创建 AdminNav 组件，包含所有导航项
    - 实现当前路由高亮
    - 添加待审核数量徽章
    - _Requirements: 9.2, 9.3, 7.4_

  - [x] 3.3 编写导航高亮属性测试
    - **Property 11: 导航高亮一致性**
    - **Validates: Requirements 9.3**

- [x] 4. Checkpoint - 基础架构验证
  - 确保数据库迁移成功
  - 确保权限验证正常工作
  - 确保布局组件正确渲染
  - 如有问题请询问用户

- [x] 5. 统计数据 API
  - [x] 5.1 创建统计数据 API 路由
    - 实现 GET /api/admin/stats 接口
    - 查询用户数、课程数、产品数、订单数
    - 计算今日新增数据
    - 生成近7天趋势数据
    - _Requirements: 2.1, 3.1, 3.2_

- [x] 6. 仪表盘页面
  - [x] 6.1 创建仪表盘页面
    - 实现 /admin 页面作为仪表盘首页
    - 创建 StatCard 统计卡片组件
    - 显示6个核心指标卡片
    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 6.2 实现趋势图表组件
    - 创建 TrendChart 折线图组件
    - 显示用户注册趋势和订单趋势
    - 处理空数据状态
    - _Requirements: 3.1, 3.2, 3.4_

  - [x] 6.3 实现数据刷新功能
    - 添加手动刷新按钮
    - 实现5分钟自动刷新
    - _Requirements: 2.4, 2.5_

- [x] 7. 用户管理 API
  - [x] 7.1 创建用户管理 API 路由
    - 实现 GET /api/admin/users 获取用户列表
    - 支持分页、搜索、角色筛选、状态筛选
    - 实现 PATCH /api/admin/users/[id] 更新用户状态
    - _Requirements: 4.1, 5.1, 5.2, 5.3, 6.2, 6.3_

  - [x] 7.2 编写用户筛选属性测试
    - **Property 4: 用户筛选结果正确性**
    - **Validates: Requirements 5.1, 5.2, 5.3**

  - [x] 7.3 编写分页计算属性测试
    - **Property 3: 分页计算正确性**
    - **Validates: Requirements 4.3**

- [x] 8. 用户管理页面
  - [x] 8.1 创建用户管理页面
    - 实现 /admin/users 页面
    - 创建用户列表表格组件
    - 显示用户头像、用户名、邮箱、注册时间、角色、状态
    - _Requirements: 4.1, 4.2, 4.4_

  - [x] 8.2 编写用户列表渲染属性测试
    - **Property 2: 用户列表渲染完整性**
    - **Validates: Requirements 4.2**

  - [x] 8.3 实现搜索和筛选功能
    - 添加搜索输入框
    - 添加角色和状态筛选下拉框
    - 实现清空筛选功能
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [x] 8.4 实现用户状态管理功能
    - 添加禁用/启用按钮
    - 实现确认对话框
    - 禁止管理员禁用自己
    - _Requirements: 6.1, 6.2, 6.3, 6.5_

  - [x] 8.5 编写用户状态切换属性测试
    - **Property 5: 用户状态切换正确性**
    - **Property 6: 管理员自我保护**
    - **Validates: Requirements 6.2, 6.3, 6.5**

- [x] 9. Checkpoint - 用户管理功能验证
  - 确保用户列表正确显示
  - 确保搜索和筛选功能正常
  - 确保状态管理功能正常
  - 如有问题请询问用户

- [x] 10. 内容审核 API
  - [x] 10.1 创建内容审核 API 路由
    - 实现 GET /api/admin/content 获取待审核内容
    - 支持类型筛选和分页
    - 实现 POST /api/admin/content/[id]/review 审核操作
    - _Requirements: 7.1, 7.2, 8.1, 8.3_

  - [x] 10.2 编写内容筛选属性测试
    - **Property 7: 内容类型筛选正确性**
    - **Validates: Requirements 7.2**

  - [x] 10.3 编写内容排序属性测试
    - **Property 9: 内容排序正确性**
    - **Validates: Requirements 7.5**

- [x] 11. 内容审核页面
  - [x] 11.1 创建内容审核页面
    - 实现 /admin/content-review 页面
    - 创建审核内容列表组件
    - 显示提交者、提交时间、内容预览、状态
    - _Requirements: 7.1, 7.3_

  - [x] 11.2 编写审核内容显示属性测试
    - **Property 8: 审核内容显示完整性**
    - **Validates: Requirements 7.3**

  - [x] 11.3 实现类型筛选功能
    - 添加内容类型筛选标签页
    - 支持评论、作品、举报筛选
    - _Requirements: 7.2_

  - [x] 11.4 实现审核操作功能
    - 添加通过和拒绝按钮
    - 实现拒绝原因输入对话框
    - 显示操作成功/失败提示
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 11.5 编写审核操作属性测试
    - **Property 10: 审核操作状态更新**
    - **Validates: Requirements 8.1, 8.3, 8.4**

- [x] 12. 管理后台入口集成
  - [x] 12.1 更新用户菜单组件
    - 为管理员用户添加"管理后台"入口链接
    - 普通用户不显示此入口
    - _Requirements: 10.1, 10.4_

  - [x] 12.2 编写入口可见性属性测试
    - **Property 12: 管理后台入口可见性**
    - **Validates: Requirements 10.1, 10.4**

  - [x] 12.3 添加返回主站链接
    - 在后台侧边栏添加"返回主站"链接
    - _Requirements: 10.3_

- [x] 13. 整合现有管理功能
  - [x] 13.1 迁移产品管理页面
    - 将现有产品管理页面整合到新布局
    - 更新导航链接
    - _Requirements: 9.2_

  - [x] 13.2 迁移课程管理页面
    - 将现有课程管理页面整合到新布局
    - 更新导航链接
    - _Requirements: 9.2_

- [x] 14. Final Checkpoint - 完整功能验证
  - 确保所有页面正常访问
  - 确保所有功能正常工作
  - 确保所有测试通过
  - 如有问题请询问用户

## Notes

- 所有任务（包括测试任务）都必须完成
- 每个任务都引用了具体的需求编号以便追溯
- Checkpoint 任务用于阶段性验证，确保增量开发的正确性
- 属性测试验证核心业务逻辑的正确性
