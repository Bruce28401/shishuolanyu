# 计划文档总览表

最后更新：2026-05-09

## 当前总判断

项目已经进入“收口优先”阶段。

当前最重要的不是继续扩页面，而是按顺序把这四件事做好：

1. 功能验收
2. 版本与说明同步
3. 大陆访问速度优化
4. 页面细节统一收尾

## 优先级说明

- `P0`：直接影响演示稳定性与正式体验
- `P1`：应尽快推进，影响访问速度与交付质量
- `P2`：重要但可后置

## 最新同步状态

### 已完成的收口动作

- 第二轮无用文件清理已完成核心部分
- 测试页、调试页、测试 API 已移出正式运行路径
- `docs/` 已完成一轮核心收口
- 清理过程中暴露出的正式页面语法问题已修复

### 当前仍在推进

- 功能验收与待验证补完
- 大陆访问性能优化
- 页面壳层与细节统一

## 当前执行顺序

### P0-1 项目清理与稳定化

- 文档：[PROJECT_CLEANUP_AND_STABILIZATION_PLAN.md](./PROJECT_CLEANUP_AND_STABILIZATION_PLAN.md)
- 状态：已完成核心部分，进入收尾阶段
- 下一步：
  - 复查是否仍有开发痕迹残留
  - 同步版本与说明文档

### P0-2 功能完成与待验证跟踪

- 文档：[FUNCTION_COMPLETION_TRACKER.md](./FUNCTION_COMPLETION_TRACKER.md)
- 状态：进行中
- 下一步：
  - 做一轮人工验收
  - 将失败项拆成单独修复任务

### P1-1 大陆访问性能优化

- 文档：[MAINLAND_ACCESS_PERFORMANCE_PLAN.md](./MAINLAND_ACCESS_PERFORMANCE_PLAN.md)
- 状态：进行中
- 下一步：
  - 推进腾讯云静态资源链路
  - 切换静态资源基地址
  - 复测首屏加载速度

### P1-2 详情页与重点页面收口

- 文档：[DETAIL_PAGE_REDESIGN_PLAN.md](./DETAIL_PAGE_REDESIGN_PLAN.md)
- 状态：大体完成，待验收
- 下一步：
  - 核查课程详情页
  - 核查商品详情页
  - 核查文章阅读页剩余细节

### P1-3 页面背景与壳层统一

- 文档：[PAGE_BACKGROUND_UNIFICATION_PLAN.md](./PAGE_BACKGROUND_UNIFICATION_PLAN.md)
- 状态：部分完成
- 下一步：
  - 统一顶部/底部固定栏体验
  - 继续减少非游戏页面的壳层差异

### P2-1 总路线与长期治理

- 文档：[product-revamp-roadmap.md](./product-revamp-roadmap.md)
- 状态：保留为总路线图
- 用途：
  - 做长期方向参考
  - 不作为当前最先执行的施工单

### P2-2 Top 10 待办总表

- 文档：[TOP_10_PENDING_PLAN.md](./TOP_10_PENDING_PLAN.md)
- 状态：仍有效
- 用途：
  - 用于提醒“还有什么没补齐”
  - 不作为当前唯一优先级依据

## 最适合现在的后续计划

1. 先做功能验收
2. 再同步版本、README、部署说明
3. 然后推进腾讯云静态资源加速
4. 最后收尾详情页与页面壳层统一

## 一句话结论

时间紧的情况下，先保演示稳定、再保访问速度、最后做视觉统一，是当前最合理的顺序。
