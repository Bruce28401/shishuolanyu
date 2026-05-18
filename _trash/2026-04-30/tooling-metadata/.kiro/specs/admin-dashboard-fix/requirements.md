# Requirements Document

## Introduction

修复管理员后台系统与现有数据库结构的兼容性问题。当前 API 代码假设数据库中存在某些字段和表，但实际数据库结构不同，导致 API 返回 500 错误。

## Glossary

- **Profiles_Table**: 用户配置文件表，存储用户基本信息（username, full_name, avatar_url 等）
- **Auth_Users_Table**: Supabase 认证用户表，存储用户邮箱和认证信息
- **Admin_API**: 管理员后台的 API 路由集合
- **Service_Client**: 使用 service key 的 Supabase 客户端，可绕过 RLS 访问 auth.users

## Requirements

### Requirement 1: 用户列表 API 兼容性修复

**User Story:** As a 管理员, I want to 查看用户列表, so that I can 管理平台用户。

#### Acceptance Criteria

1. WHEN Admin_API 查询用户列表 THEN THE System SHALL 从 profiles 表获取用户基本信息
2. WHEN Admin_API 需要用户邮箱 THEN THE System SHALL 通过 auth.users 表关联查询获取邮箱
3. IF profiles 表缺少 email 字段 THEN THE System SHALL 使用 Service_Client 从 auth.users 获取邮箱
4. WHEN 查询成功 THEN THE System SHALL 返回包含 id、username、email、full_name、avatar_url、role、status、created_at 的用户列表

### Requirement 2: 统计数据 API 容错处理

**User Story:** As a 管理员, I want to 查看仪表盘统计数据, so that I can 了解平台运营状况。

#### Acceptance Criteria

1. WHEN Admin_API 查询统计数据 THEN THE System SHALL 查询 profiles、courses、products 表的记录数
2. IF orders 表不存在或查询失败 THEN THE System SHALL 返回订单数为 0 而不是报错
3. IF content_reviews 表不存在或查询失败 THEN THE System SHALL 返回待审核数为 0 而不是报错
4. WHEN 部分表查询失败 THEN THE System SHALL 继续返回其他可用的统计数据

### Requirement 3: 内容审核 API 容错处理

**User Story:** As a 管理员, I want to 查看待审核内容, so that I can 审核用户提交的内容。

#### Acceptance Criteria

1. IF content_reviews 表不存在 THEN THE System SHALL 返回空列表而不是报错
2. WHEN content_reviews 表存在 THEN THE System SHALL 正常返回审核内容列表
3. WHEN 表不存在时 THEN THE System SHALL 在响应中包含提示信息说明功能暂不可用

### Requirement 4: 数据库迁移脚本优化

**User Story:** As a 开发者, I want to 运行简化的迁移脚本, so that I can 快速启用管理员功能。

#### Acceptance Criteria

1. THE Migration_Script SHALL 使用 IF NOT EXISTS 语法避免重复创建错误
2. THE Migration_Script SHALL 只添加必要的字段（role、status）到 profiles 表
3. THE Migration_Script SHALL 提供清晰的执行说明和验证查询
4. WHEN 迁移完成 THEN THE System SHALL 能正常显示仪表盘和用户列表
