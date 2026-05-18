@echo off
echo ========================================
echo 课程 API 测试脚本
echo ========================================
echo.

echo 1. 测试课程列表 API...
curl -s "http://localhost:3000/api/courses?limit=3" | findstr /C:"courses" /C:"error"
echo.

echo 2. 测试课程详情 API (使用 slug)...
curl -s "http://localhost:3000/api/courses/mihdgojuip4oe9" | findstr /C:"course" /C:"error"
echo.

echo 3. 测试评论 API...
curl -s "http://localhost:3000/api/courses/mihdgojuip4oe9/comments" | findstr /C:"comments" /C:"error" /C:"notice"
echo.

echo 4. 测试点赞 API...
curl -s "http://localhost:3000/api/courses/mihdgojuip4oe9/like" | findstr /C:"likesCount" /C:"error" /C:"notice"
echo.

echo ========================================
echo 测试完成！
echo ========================================
pause
