# Implementation Plan

## 首页布局重设计实施任务

- [x] 1. 创建基础样式和工具类




  - [ ] 1.1 在 globals.css 中添加新的动画和样式类
    - 添加蓝染水墨扩散动画 (.ink-spread-hover)
    - 添加丝带折扣标签样式 (.ribbon-discount)
    - 添加水滴形状标签样式 (.droplet-tag)




    - 添加栏目背景色调类 (.section-teaching, .section-product, .section-culture)
    - _Requirements: 1.3, 2.3, 4.2_





- [ ] 2. 创建栏目分隔组件
  - [ ] 2.1 创建 SectionDivider 组件
    - 实现波纹分隔样式 (wave)
    - 实现扎染圆点分隔样式 (dots)




    - 实现蓝染图案分隔样式 (pattern)
    - _Requirements: 4.1_



- [ ] 3. 创建主题化栏目标题组件
  - [ ] 3.1 创建 ThemedSectionHeader 组件
    - 实现 teaching 主题（匠心传承）
    - 实现 product 主题（匠心造物）
    - 实现 culture 主题（蓝韵文脉）




    - 添加主题图标和装饰元素
    - _Requirements: 1.1, 2.1, 3.1, 4.3_



- [ ] 4. 重设计教学精选栏目
  - [x] 4.1 创建 CourseCarousel 横向滚动组件




    - 实现横向滚动布局
    - 支持触摸滑动和鼠标拖拽


    - 添加滚动指示器
    - _Requirements: 1.2_
  - [x] 4.2 创建 FeatureCourseCard 特色课程卡片




    - 实现 featured 大卡片样式（1.5x 宽度）
    - 实现 normal 普通卡片样式
    - 添加蓝染水墨扩散悬停动画
    - 添加水滴形状"免费"标签
    - 添加讲师头像和"匠人"标识
    - _Requirements: 1.2, 1.3, 1.4, 1.5_





- [ ] 5. 重设计文创臻品栏目
  - [x] 5.1 创建 ProductMasonryGrid 瀑布流组件

    - 实现交错网格布局
    - 支持响应式列数调整
    - _Requirements: 2.2, 5.1, 5.2, 5.3_

  - [ ] 5.2 增强 ProductCard 产品卡片
    - 添加丝带样式折扣标签
    - 添加金色渐变价格样式



    - 添加悬停显示"加入购物车"按钮
    - _Requirements: 2.3, 2.4, 2.5_

- [ ] 6. 重设计文化速读栏目
  - [ ] 6.1 创建 ArticleFeatureLayout 特色布局组件
    - 实现左侧大图特色文章
    - 实现右侧紧凑文章列表
    - _Requirements: 3.2_
  - [ ] 6.2 增强 ArticleCard 文章卡片
    - 添加分类标签系统
    - 添加书卷图标阅读量
    - 添加悬停展开摘要效果
    - _Requirements: 3.3, 3.4, 3.5_

- [ ] 7. 更新首页布局
  - [ ] 7.1 更新 app/page.tsx 首页
    - 替换 SectionHeader 为 ThemedSectionHeader
    - 添加 SectionDivider 分隔组件
    - 替换课程网格为 CourseCarousel
    - 替换产品网格为 ProductMasonryGrid
    - 替换文章列表为 ArticleFeatureLayout
    - 添加栏目背景色调
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 4.2_

- [ ] 8. 响应式优化
  - [ ] 8.1 优化移动端布局
    - 调整课程卡片为单列滚动
    - 调整产品卡片为双列网格
    - 调整文章布局为堆叠式
    - _Requirements: 5.1_
  - [ ] 8.2 优化平板端布局
    - 调整各栏目列数
    - 优化间距和字体大小
    - _Requirements: 5.2_
  - [ ] 8.3 优化桌面端布局
    - 充分利用宽屏空间
    - 添加更多内容展示
    - _Requirements: 5.3_

- [ ] 9. Checkpoint - 确保所有测试通过
  - 确保所有测试通过，如有问题请询问用户
