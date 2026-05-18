# 2026-05-09 Runtime Test Debug Cleanup

本轮用于“项目收口”的测试 / 调试 / demo 文件，已从运行路径移出，统一保留在 `_trash` 中，不直接删除。

## 页面路由

- `app/setup-database/page.tsx`
- `app/test-connection/page.tsx`
- `app/theme-test/page.tsx`
- `app/game/debug/page.tsx`
- `app/workshop/demo/page.tsx`

## API 路由

- `app/api/debug/add-currency/route.ts`
- `app/api/debug/cloth-data/route.ts`
- `app/api/test/direct-query/route.ts`
- `app/api/test/env/route.ts`
- `app/api/test/favorites/route.ts`
- `app/api/test/hardcoded-query/route.ts`
- `app/api/test/query-methods/route.ts`
- `app/api/test-cart/route.ts`
- `app/api/test-connection/route.ts`
- `app/api/test-env/route.ts`
- `app/api/test-simple/route.ts`
- `app/api/test-simple-connection/route.ts`
- `app/api/test-supabase/route.ts`
- `app/api/test-supabase-connection/route.ts`
- `app/api/test-supabase-detailed/route.ts`

- `app/drift/page.tsx`
- `app/api/products/create-test-product/route.ts`
