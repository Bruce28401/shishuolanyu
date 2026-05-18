# Requirements Document

## Introduction

本文档定义了"世说蓝语"非遗文化应用的管理员后台系统需求。该系统将为管理员提供数据统计仪表盘、用户管理和内容审核功能，以便更好地运营和管理平台内容与用户。

## Glossary

- **Admin_Dashboard**: 管理员仪表盘，展示平台核心数据指标和统计图表的页面
- **User_Manager**: 用户管理模块，用于查看、搜索、编辑和管理平台用户
- **Content_Moderator**: 内容审核模块，用于审核用户提交的内容（评论、作品等）
- **Admin_System**: 管理员后台系统的总称，包含所有管理功能模块
- **Statistics_Card**: 统计卡片，展示单个关键指标的UI组件
- **User_Role**: 用户角色，区分普通用户和管理员的权限标识

## Requirements

### Requirement 1: 管理员权限验证

**User Story:** As a 系统管理员, I want 只有管理员才能访问后台系统, so that 平台数据和用户信息得到保护。

#### Acceptance Criteria

1. WHEN 未登录用户访问管理后台路由, THE Admin_System SHALL 重定向到登录页面
2. WHEN 普通用户（非管理员）访问管理后台路由, THE Admin_System SHALL 显示无权限提示并重定向到首页
3. WHEN 管理员用户访问管理后台路由, THE Admin_System SHALL 允许访问并显示管理界面
4. IF 用户会话过期, THEN THE Admin_System SHALL 自动重定向到登录页面

### Requirement 2: 数据统计仪表盘

**User Story:** As a 系统管理员, I want 在仪表盘查看平台核心数据指标, so that 我能快速了解平台运营状况。

#### Acceptance Criteria

1. WHEN 管理员进入仪表盘页面, THE Admin_Dashboard SHALL 显示以下核心指标卡片：总用户数、今日新增用户、总课程数、总产品数、总订单数、今日订单数
2. WHEN 数据加载中, THE Admin_Dashboard SHALL 显示骨架屏加载状态
3. WHEN 数据加载失败, THE Admin_Dashboard SHALL 显示错误提示并提供重试按钮
4. WHEN 管理员点击刷新按钮, THE Admin_Dashboard SHALL 重新获取最新数据
5. THE Admin_Dashboard SHALL 每5分钟自动刷新一次数据

### Requirement 3: 数据趋势图表

**User Story:** As a 系统管理员, I want 查看数据趋势图表, so that 我能分析平台增长情况。

#### Acceptance Criteria

1. WHEN 管理员查看仪表盘, THE Admin_Dashboard SHALL 显示近7天用户注册趋势折线图
2. WHEN 管理员查看仪表盘, THE Admin_Dashboard SHALL 显示近7天订单数量趋势折线图
3. WHEN 管理员悬停在图表数据点上, THE Admin_Dashboard SHALL 显示该点的具体数值
4. WHEN 图表数据为空, THE Admin_Dashboard SHALL 显示"暂无数据"提示

### Requirement 4: 用户列表展示

**User Story:** As a 系统管理员, I want 查看所有用户列表, so that 我能了解平台用户情况。

#### Acceptance Criteria

1. WHEN 管理员进入用户管理页面, THE User_Manager SHALL 以分页表格形式展示用户列表
2. THE User_Manager SHALL 显示以下用户信息：头像、用户名、邮箱、注册时间、用户角色、账户状态
3. WHEN 用户列表超过20条, THE User_Manager SHALL 启用分页功能，每页显示20条
4. WHEN 数据加载中, THE User_Manager SHALL 显示表格骨架屏

### Requirement 5: 用户搜索与筛选

**User Story:** As a 系统管理员, I want 搜索和筛选用户, so that 我能快速找到特定用户。

#### Acceptance Criteria

1. WHEN 管理员输入搜索关键词, THE User_Manager SHALL 按用户名或邮箱模糊匹配搜索
2. WHEN 管理员选择角色筛选, THE User_Manager SHALL 只显示对应角色的用户
3. WHEN 管理员选择状态筛选, THE User_Manager SHALL 只显示对应状态的用户
4. WHEN 搜索结果为空, THE User_Manager SHALL 显示"未找到匹配用户"提示
5. WHEN 管理员清空搜索条件, THE User_Manager SHALL 恢复显示全部用户

### Requirement 6: 用户状态管理

**User Story:** As a 系统管理员, I want 管理用户账户状态, so that 我能处理违规用户。

#### Acceptance Criteria

1. WHEN 管理员点击禁用用户按钮, THE User_Manager SHALL 弹出确认对话框
2. WHEN 管理员确认禁用操作, THE User_Manager SHALL 将用户状态设为禁用并显示成功提示
3. WHEN 管理员点击启用用户按钮, THE User_Manager SHALL 将用户状态设为正常并显示成功提示
4. IF 操作失败, THEN THE User_Manager SHALL 显示错误提示信息
5. THE User_Manager SHALL 禁止管理员禁用自己的账户

### Requirement 7: 内容审核列表

**User Story:** As a 系统管理员, I want 查看待审核内容列表, so that 我能及时处理用户提交的内容。

#### Acceptance Criteria

1. WHEN 管理员进入内容审核页面, THE Content_Moderator SHALL 显示待审核内容列表
2. THE Content_Moderator SHALL 支持按内容类型筛选：评论、作品、举报
3. THE Content_Moderator SHALL 显示内容详情：提交者、提交时间、内容预览、审核状态
4. WHEN 有新的待审核内容, THE Content_Moderator SHALL 在导航栏显示未读数量徽章
5. THE Content_Moderator SHALL 按提交时间倒序排列内容

### Requirement 8: 内容审核操作

**User Story:** As a 系统管理员, I want 审核通过或拒绝内容, so that 我能维护平台内容质量。

#### Acceptance Criteria

1. WHEN 管理员点击通过按钮, THE Content_Moderator SHALL 将内容状态设为已通过
2. WHEN 管理员点击拒绝按钮, THE Content_Moderator SHALL 弹出拒绝原因输入框
3. WHEN 管理员提交拒绝原因, THE Content_Moderator SHALL 将内容状态设为已拒绝并记录原因
4. WHEN 审核操作完成, THE Content_Moderator SHALL 显示操作成功提示并从待审核列表移除该内容
5. IF 审核操作失败, THEN THE Content_Moderator SHALL 显示错误提示并保持内容在列表中

### Requirement 9: 管理后台布局与导航

**User Story:** As a 系统管理员, I want 在统一的后台界面中管理所有功能, so that 我能高效完成管理工作。

#### Acceptance Criteria

1. THE Admin_System SHALL 采用左侧固定侧边栏 + 右侧内容区域的布局结构
2. THE Admin_System SHALL 在侧边栏提供导航菜单，包含：仪表盘、用户管理、内容审核、产品管理、课程管理
3. WHEN 管理员点击导航项, THE Admin_System SHALL 切换到对应页面并高亮当前导航项
4. THE Admin_System SHALL 在侧边栏顶部显示系统Logo和名称"管理后台"
5. THE Admin_System SHALL 在侧边栏底部显示当前登录管理员的头像和用户名
6. THE Admin_System SHALL 在移动端将侧边栏转换为可折叠的抽屉式导航
7. WHEN 管理员点击移动端菜单按钮, THE Admin_System SHALL 展开或收起导航抽屉

### Requirement 10: 管理后台入口

**User Story:** As a 系统管理员, I want 从主站快速进入管理后台, so that 我能方便地切换到管理模式。

#### Acceptance Criteria

1. WHEN 管理员用户登录后, THE Admin_System SHALL 在用户菜单中显示"管理后台"入口链接
2. WHEN 管理员点击"管理后台"链接, THE Admin_System SHALL 跳转到 /admin 仪表盘页面
3. THE Admin_System SHALL 在后台页面提供"返回主站"链接
4. WHEN 普通用户登录后, THE Admin_System SHALL 不显示"管理后台"入口链接
