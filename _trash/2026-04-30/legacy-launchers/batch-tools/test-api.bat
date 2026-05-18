@echo off
echo 正在执行本地CLI诊断...
echo.

echo 1. 检查环境变量...
call npm run cli:check-env
echo.
echo.

echo 2. 测试Supabase数据库连接...
call npm run cli:test-supabase
echo.
echo.

echo 3. 测试Supabase Storage buckets...
call npm run cli:test-storage
echo.
echo.

echo 如果看到错误消息，请按照 supabase/database-setup.md 或 docs 中的说明在 Supabase 控制台中处理
echo.
pause