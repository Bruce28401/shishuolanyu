# Design Document: 管理员权限修复

## Overview

本设计文档提供了修复"世说蓝语"应用管理员后台"未授权访问"问题的完整方案。通过诊断工具、数据库修复脚本和前端优化，确保管理员能够正常访问管理后台。

## Architecture

修复方案涉及以下三个层面：

```
┌─────────────────────────────────────────────────────────────┐
│                      前端层 (Next.js)                        │
│  ┌─────────────────┐  ┌─────────────────┐                   │
│  │ useAdminAuth    │  │ AdminRoute      │                   │
│  │ Hook            │  │ Component       │                   │
│  └────────┬────────┘  └────────┬────────┘                   │
│           │                    │                            │
│           └────────┬───────────┘                            │
│                    ▼                                        │
│           ┌─────────────────┐                               │
│           │ 诊断 API        │                               │
│           │ /api/admin/auth │                               │
│           └────────┬────────┘                               │
└────────────────────┼────────────────────────────────────────┘
                     │
┌────────────────────┼────────────────────────────────────────┐
│                    ▼           数据库层 (Supabase)          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                  profiles 表                         │   │
│  │  - id (UUID)                                        │   │
│  │  - role ('user' | 'admin')                          │   │
│  │  - status ('active' | 'disabled')                   │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                  RLS 策略                            │   │
│  │  - 允许用户读取自己的 profile                        │   │
│  │  - 允许用户更新自己的非敏感字段                      │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### 1. 诊断 API 端点

创建新的 API 端点用于诊断权限问题：

```typescript
// /api/admin/auth/check/route.ts
interface AuthCheckResponse {
  success: boolean
  data?: {
    isAuthenticated: boolean
    userId: string | null
    email: string | null
    profile: {
      id: string
      username: string | null
      role: string | null
      status: string | null
    } | null
    isAdmin: boolean
    error: string | null
  }
  error?: string
}
```

### 2. 数据库修复脚本

提供以下 SQL 脚本：

```sql
-- 1. 检查用户角色
SELECT id, username, email, role, status 
FROM profiles 
WHERE id = auth.uid();

-- 2. 设置管理员角色
UPDATE profiles 
SET role = 'admin', status = 'active' 
WHERE email = '你的邮箱';

-- 3. 修复 RLS 策略
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```

### 3. 增强的 useAdminAuth Hook

优化现有 Hook，增加详细的错误日志：

```typescript
interface UseAdminAuthReturn {
  isAdmin: boolean
  isLoading: boolean
  profile: AdminProfile | null
  error: string | null
  errorCode: 'NOT_LOGGED_IN' | 'PROFILE_NOT_FOUND' | 'NOT_ADMIN' | 'ACCOUNT_DISABLED' | null
  checkAdminAccess: () => Promise<boolean>
}
```

## Data Models

### profiles 表结构

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键，关联 auth.users |
| username | VARCHAR | 用户名 |
| full_name | VARCHAR | 全名 |
| avatar_url | VARCHAR | 头像 URL |
| role | VARCHAR(20) | 角色：'user' 或 'admin' |
| status | VARCHAR(20) | 状态：'active' 或 'disabled' |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: 管理员权限验证一致性

*For any* 用户，当且仅当其 profile 中 role = 'admin' 且 status = 'active' 时，该用户应被允许访问管理后台。

**Validates: Requirements 1.3, 3.3**

### Property 2: 失败原因明确性

*For any* 权限验证失败的情况，系统应返回明确的错误代码和错误信息，使用户能够理解失败原因。

**Validates: Requirements 3.2, 3.4, 4.3**

## Error Handling

### 错误代码定义

| 错误代码 | 说明 | 用户提示 |
|----------|------|----------|
| NOT_LOGGED_IN | 用户未登录 | 请先登录 |
| PROFILE_NOT_FOUND | 找不到用户资料 | 用户资料不存在，请联系管理员 |
| NOT_ADMIN | 用户不是管理员 | 您没有管理员权限 |
| ACCOUNT_DISABLED | 账户已被禁用 | 您的账户已被禁用 |
| RLS_BLOCKED | RLS 策略阻止访问 | 数据库权限配置错误，请联系管理员 |

### 错误处理流程

```
用户访问 /admin
    │
    ▼
检查登录状态 ──否──▶ 重定向到登录页
    │
    是
    ▼
查询 profile ──失败──▶ 显示 PROFILE_NOT_FOUND 错误
    │
    成功
    ▼
检查 status ──disabled──▶ 显示 ACCOUNT_DISABLED 错误
    │
    active
    ▼
检查 role ──非admin──▶ 显示 NOT_ADMIN 错误
    │
    admin
    ▼
允许访问管理后台
```

## Testing Strategy

### 单元测试

1. 测试 useAdminAuth Hook 的各种状态返回
2. 测试诊断 API 的响应格式

### 集成测试

1. 测试完整的权限验证流程
2. 测试 RLS 策略是否正确配置

### 手动测试清单

1. [ ] 使用管理员账号登录，访问 /admin
2. [ ] 使用普通用户账号登录，访问 /admin
3. [ ] 未登录状态访问 /admin
4. [ ] 调用诊断 API 检查返回数据

## 修复步骤指南

### 步骤 1: 检查数据库状态

在 Supabase SQL 编辑器中执行：

```sql
-- 查看所有用户的角色
SELECT id, username, full_name, role, status, created_at 
FROM profiles 
ORDER BY created_at DESC;
```

### 步骤 2: 设置管理员角色

```sql
-- 方法1: 通过邮箱设置（需要先查到用户ID）
-- 首先在 auth.users 表中找到你的用户ID
SELECT id, email FROM auth.users WHERE email = '你的邮箱';

-- 然后更新 profiles 表
UPDATE profiles 
SET role = 'admin', status = 'active' 
WHERE id = '上一步查到的用户ID';
```

### 步骤 3: 检查 RLS 策略

```sql
-- 查看 profiles 表的 RLS 策略
SELECT * FROM pg_policies WHERE tablename = 'profiles';

-- 如果没有允许用户读取自己 profile 的策略，添加：
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```

### 步骤 4: 验证修复

1. 刷新页面，重新登录
2. 访问 /admin 页面
3. 如果仍有问题，调用诊断 API 查看详细信息
