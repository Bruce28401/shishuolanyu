# Implementation Plan: 管理员权限修复

## Overview

本任务列表提供了修复管理员后台"未授权访问"问题的完整步骤。包括数据库诊断、修复脚本执行、以及可选的代码优化。

## Tasks

- [ ] 1. 数据库诊断与修复
  - [ ] 1.1 检查 profiles 表结构
    - 在 Supabase SQL 编辑器中执行诊断查询
    - 确认 role 和 status 字段是否存在
    - _Requirements: 1.1, 1.2_

  - [ ] 1.2 查找用户ID并检查 profile 记录
    - 通过邮箱在 auth.users 表中查找用户ID
    - 检查 profiles 表中是否有对应记录
    - _Requirements: 1.1_

  - [ ] 1.3 设置管理员角色
    - 更新 profiles 表，设置 role = 'admin' 和 status = 'active'
    - 如果记录不存在，需要先创建
    - _Requirements: 1.2, 1.3_

  - [ ] 1.4 检查并修复 RLS 策略
    - 确保存在允许用户读取自己 profile 的策略
    - 执行 fix-admin-auth.sql 中的 RLS 修复脚本
    - _Requirements: 2.1, 2.2, 2.3_

- [ ] 2. 验证修复结果
  - [ ] 2.1 刷新页面并重新登录
    - 清除浏览器缓存或使用无痕模式
    - 重新登录管理员账号
    - _Requirements: 1.3_

  - [ ] 2.2 访问管理后台
    - 访问 /admin 页面
    - 确认能够正常显示仪表盘
    - _Requirements: 1.3, 3.3_

- [ ] 3. Checkpoint - 确认基本功能正常
  - 确认管理后台可以正常访问
  - 如果仍有问题，继续执行后续诊断任务

- [ ]* 4. 创建诊断 API（可选）
  - [ ]* 4.1 创建 /api/admin/auth/check 端点
    - 返回当前用户的认证状态和角色信息
    - 用于调试权限问题
    - _Requirements: 4.1_

  - [ ]* 4.2 增强 useAdminAuth Hook 的错误日志
    - 添加详细的控制台日志输出
    - 添加错误代码枚举
    - _Requirements: 4.2, 4.3_

- [ ]* 5. 编写测试（可选）
  - [ ]* 5.1 编写 useAdminAuth Hook 单元测试
    - 测试各种用户状态下的返回值
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

## Notes

- 任务 1-3 是必须执行的核心修复步骤
- 任务 4-5 标记为可选（*），用于增强诊断能力
- 大多数情况下，执行任务 1.3（设置管理员角色）即可解决问题
- 如果问题持续，需要检查 RLS 策略（任务 1.4）

## 快速修复指南

如果你只想快速修复问题，请在 Supabase SQL 编辑器中执行：

```sql
-- 1. 找到你的用户ID
SELECT id, email FROM auth.users WHERE email = '你的邮箱';

-- 2. 设置为管理员（替换 YOUR_USER_ID）
UPDATE profiles 
SET role = 'admin', status = 'active' 
WHERE id = 'YOUR_USER_ID';

-- 3. 如果上面返回 0 行，说明需要先添加 role 和 status 字段
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'active';

-- 4. 再次执行更新
UPDATE profiles 
SET role = 'admin', status = 'active' 
WHERE id = 'YOUR_USER_ID';

-- 5. 确保 RLS 策略正确
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```
