# Requirements Document

## Introduction

本文档定义了"世说蓝语"应用管理后台系统的检查、完善和优化需求。通过系统性地审查现有代码，识别问题和不足之处，并制定改进方案，提升管理后台的代码质量、用户体验和可维护性。

## 现状分析

### 已识别的问题

1. **代码重复问题**
   - API 路由中的权限验证代码重复（parseJwtUserId、getUserId 函数在多个文件中重复定义）
   - 产品管理和课程管理页面代码结构高度相似，存在大量重复逻辑

2. **代码质量问题**
   - 产品管理和课程管理页面使用模拟数据，未连接真实 API
   - 部分组件过于庞大（如 course-management/page.tsx 超过 600 行）
   - 缺少统一的错误处理机制
   - 类型定义不完整（部分使用 any 类型）

3. **功能缺失**
   - 缺少数据导出功能
   - 缺少批量操作功能
   - 缺少操作日志查看功能
   - 缺少数据备份/恢复功能

4. **用户体验问题**
   - 产品/课程管理页面仍使用旧的 BottomNav 导航
   - 缺少操作确认和撤销功能
   - 表格缺少列排序功能
   - 缺少键盘快捷键支持

5. **性能问题**
   - 趋势图表使用简单 SVG 实现，缺少动画和交互优化
   - 缺少数据缓存机制
   - 大量数据时缺少虚拟滚动

## Glossary

- **Admin_Dashboard**: 管理员仪表盘，展示平台核心数据指标
- **Admin_API**: 管理后台 API 层，处理所有管理相关的数据请求
- **Admin_Components**: 管理后台组件库，包含统计卡片、图表等可复用组件
- **Admin_Utils**: 管理后台工具函数，包含权限验证、数据处理等通用逻辑
- **Product_Manager**: 产品管理模块
- **Course_Manager**: 课程管理模块
- **User_Manager**: 用户管理模块
- **Content_Moderator**: 内容审核模块

## Requirements

### Requirement 1: API 层代码重构

**User Story:** As a 开发者, I want API 层代码结构清晰且无重复, so that 代码更易维护和扩展。

#### Acceptance Criteria

1. THE Admin_Utils SHALL 提供统一的权限验证中间件函数
2. THE Admin_Utils SHALL 提供统一的 API 响应格式化函数
3. WHEN 创建新的管理 API 路由, THE Admin_API SHALL 复用统一的权限验证逻辑
4. THE Admin_API SHALL 移除所有重复的 parseJwtUserId 和 getUserId 函数定义
5. THE Admin_Utils SHALL 提供统一的错误处理和日志记录函数

### Requirement 2: 产品管理功能完善

**User Story:** As a 系统管理员, I want 产品管理功能连接真实数据库, so that 我能实际管理平台产品。

#### Acceptance Criteria

1. THE Product_Manager SHALL 从 Supabase 数据库获取真实产品数据
2. THE Product_Manager SHALL 支持产品的增删改查操作并持久化到数据库
3. THE Product_Manager SHALL 使用新的管理后台布局（移除 BottomNav）
4. THE Product_Manager SHALL 支持产品图片上传到 Supabase Storage
5. WHEN 产品操作失败, THE Product_Manager SHALL 显示明确的错误信息
6. THE Product_Manager SHALL 支持产品列表的分页和搜索功能

### Requirement 3: 课程管理功能完善

**User Story:** As a 系统管理员, I want 课程管理功能连接真实数据库, so that 我能实际管理平台课程。

#### Acceptance Criteria

1. THE Course_Manager SHALL 从 Supabase 数据库获取真实课程数据
2. THE Course_Manager SHALL 支持课程的增删改查操作并持久化到数据库
3. THE Course_Manager SHALL 使用新的管理后台布局（移除 BottomNav）
4. THE Course_Manager SHALL 支持课程封面和视频上传到 Supabase Storage
5. WHEN 课程操作失败, THE Course_Manager SHALL 显示明确的错误信息
6. THE Course_Manager SHALL 支持课程列表的分页和搜索功能

### Requirement 4: 组件拆分与复用

**User Story:** As a 开发者, I want 管理后台组件模块化且可复用, so that 代码更易维护。

#### Acceptance Criteria

1. THE Admin_Components SHALL 提供通用的数据表格组件（支持分页、排序、筛选）
2. THE Admin_Components SHALL 提供通用的表单组件（支持验证、提交状态）
3. THE Admin_Components SHALL 提供通用的确认对话框组件
4. THE Admin_Components SHALL 提供通用的空状态和错误状态组件
5. WHEN 产品/课程管理页面需要表格功能, THE Admin_Components SHALL 复用通用表格组件

### Requirement 5: 批量操作功能

**User Story:** As a 系统管理员, I want 批量操作多个数据项, so that 我能更高效地管理数据。

#### Acceptance Criteria

1. THE User_Manager SHALL 支持批量选择用户
2. THE User_Manager SHALL 支持批量禁用/启用用户
3. THE Content_Moderator SHALL 支持批量选择待审核内容
4. THE Content_Moderator SHALL 支持批量通过/拒绝内容
5. WHEN 执行批量操作, THE Admin_System SHALL 显示操作进度和结果统计

### Requirement 6: 数据导出功能

**User Story:** As a 系统管理员, I want 导出管理数据, so that 我能进行离线分析和备份。

#### Acceptance Criteria

1. THE User_Manager SHALL 支持导出用户列表为 CSV 格式
2. THE Product_Manager SHALL 支持导出产品列表为 CSV 格式
3. THE Course_Manager SHALL 支持导出课程列表为 CSV 格式
4. THE Admin_Dashboard SHALL 支持导出统计数据为 CSV 格式
5. WHEN 导出数据, THE Admin_System SHALL 显示导出进度

### Requirement 7: 操作日志功能

**User Story:** As a 系统管理员, I want 查看管理操作日志, so that 我能追踪和审计管理操作。

#### Acceptance Criteria

1. THE Admin_System SHALL 记录所有管理操作到 admin_logs 表
2. THE Admin_Dashboard SHALL 提供操作日志查看页面
3. THE Admin_System SHALL 支持按操作类型、时间范围筛选日志
4. THE Admin_System SHALL 显示操作者、操作时间、操作详情
5. THE Admin_System SHALL 支持日志导出功能

### Requirement 8: 性能优化

**User Story:** As a 系统管理员, I want 管理后台响应迅速, so that 我能高效完成管理工作。

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL 实现数据缓存，减少重复请求
2. THE Admin_Components SHALL 对大数据列表实现虚拟滚动
3. THE Admin_API SHALL 实现请求防抖，避免频繁请求
4. THE Admin_Dashboard SHALL 优化图表渲染性能
5. WHEN 数据加载中, THE Admin_System SHALL 显示骨架屏而非空白

### Requirement 9: 类型安全增强

**User Story:** As a 开发者, I want 代码具有完整的类型定义, so that 能在编译时发现错误。

#### Acceptance Criteria

1. THE Admin_API SHALL 移除所有 any 类型，使用明确的类型定义
2. THE Admin_Components SHALL 为所有 props 提供完整的类型定义
3. THE Admin_Utils SHALL 为所有函数提供完整的参数和返回值类型
4. THE Admin_System SHALL 通过 TypeScript 严格模式检查

### Requirement 10: 错误处理统一

**User Story:** As a 系统管理员, I want 看到清晰的错误提示, so that 我能理解问题并采取行动。

#### Acceptance Criteria

1. THE Admin_System SHALL 提供统一的错误边界组件
2. THE Admin_API SHALL 返回统一格式的错误响应
3. WHEN API 请求失败, THE Admin_System SHALL 显示用户友好的错误信息
4. THE Admin_System SHALL 支持错误重试功能
5. THE Admin_System SHALL 记录错误日志用于调试

