# Requirements Document

## Introduction

本文档定义了修复"世说蓝语"应用管理员后台"未授权访问"问题的需求。当前管理员账号无法正常访问管理后台，需要诊断并修复权限验证流程中的问题。

## Glossary

- **Admin_Auth_System**: 管理员认证系统，负责验证用户是否具有管理员权限
- **Profiles_Table**: 用户资料表，存储用户角色(role)和状态(status)信息
- **RLS_Policy**: 行级安全策略，Supabase 用于控制数据访问权限的机制
- **Auth_Hook**: 认证钩子，用于检查用户权限的前端 Hook 组件

## Requirements

### Requirement 1: 管理员角色数据验证

**User Story:** As a 系统管理员, I want 确保我的账号在数据库中正确设置了管理员角色, so that 我能够访问管理后台。

#### Acceptance Criteria

1. THE Admin_Auth_System SHALL 提供 SQL 脚本用于检查当前用户的角色设置
2. THE Admin_Auth_System SHALL 提供 SQL 脚本用于将指定用户设置为管理员
3. WHEN 用户的 role 字段为 'admin' 且 status 字段为 'active', THE Admin_Auth_System SHALL 允许访问管理后台

### Requirement 2: Profiles 表 RLS 策略修复

**User Story:** As a 系统管理员, I want profiles 表的 RLS 策略允许用户读取自己的角色信息, so that 前端能正确判断用户权限。

#### Acceptance Criteria

1. THE Profiles_Table SHALL 允许已认证用户读取自己的 profile 记录（包括 role 和 status 字段）
2. THE Profiles_Table SHALL 允许已认证用户更新自己的非敏感字段（不包括 role）
3. IF RLS 策略阻止用户读取自己的 role 字段, THEN THE Admin_Auth_System SHALL 提供修复 SQL 脚本

### Requirement 3: 前端权限验证流程优化

**User Story:** As a 开发者, I want 前端权限验证流程能正确处理各种边界情况, so that 管理员能顺利访问后台。

#### Acceptance Criteria

1. WHEN 用户未登录, THE Auth_Hook SHALL 重定向到登录页面
2. WHEN 用户已登录但 profile 查询失败, THE Auth_Hook SHALL 显示明确的错误信息
3. WHEN 用户已登录且 role 为 'admin', THE Auth_Hook SHALL 允许访问管理后台
4. WHEN 用户已登录但 role 不是 'admin', THE Auth_Hook SHALL 显示"无管理员权限"提示

### Requirement 4: 诊断工具

**User Story:** As a 系统管理员, I want 有诊断工具帮助我排查权限问题, so that 我能快速定位问题原因。

#### Acceptance Criteria

1. THE Admin_Auth_System SHALL 提供 API 端点用于检查当前用户的认证状态和角色
2. THE Admin_Auth_System SHALL 在控制台输出详细的权限验证日志
3. WHEN 权限验证失败, THE Admin_Auth_System SHALL 显示具体的失败原因
