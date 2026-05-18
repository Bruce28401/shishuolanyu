# Requirements Document

## Introduction

本规范定义了一个统一的懒加载体系，用于优化教学页面和商店页面的数据加载性能。该体系采用分页加载策略（先加载9个项目，滚动时加载更多），并提供统一的加载状态组件，确保用户体验的一致性和流畅性。

## Glossary

- **Lazy_Loading_System**: 懒加载系统，负责管理分页数据获取和滚动加载逻辑
- **Pagination_Hook**: 分页钩子，封装分页加载的状态管理和数据获取逻辑
- **Loading_State_Component**: 加载状态组件，显示加载中、加载更多、无更多数据等状态
- **Skeleton_Component**: 骨架屏组件，在数据加载时显示占位内容
- **Intersection_Observer**: 浏览器API，用于检测元素是否进入视口以触发加载更多
- **Page_Size**: 每页加载的项目数量，默认为9
- **Teaching_Page**: 教学页面，展示蓝染课程列表
- **Store_Page**: 商店页面，展示文创产品列表

## Requirements

### Requirement 1: 分页加载钩子

**User Story:** As a developer, I want a reusable pagination hook, so that I can easily implement lazy loading in different pages.

#### Acceptance Criteria

1. THE Pagination_Hook SHALL accept configuration parameters including initial page size, API endpoint, and data transformer function
2. THE Pagination_Hook SHALL maintain loading state, error state, current page, and hasMore flag
3. WHEN the hook is initialized, THE Pagination_Hook SHALL fetch the first page of data with the configured page size
4. WHEN loadMore is called, THE Pagination_Hook SHALL fetch the next page and append data to existing items
5. WHEN the API returns fewer items than page size, THE Pagination_Hook SHALL set hasMore to false
6. IF an API error occurs, THEN THE Pagination_Hook SHALL set error state and preserve existing data
7. THE Pagination_Hook SHALL expose reset function to reload data from the first page

### Requirement 2: 滚动加载触发器

**User Story:** As a user, I want content to load automatically when I scroll near the bottom, so that I can browse seamlessly without clicking buttons.

#### Acceptance Criteria

1. THE Lazy_Loading_System SHALL use Intersection_Observer to detect when the trigger element enters the viewport
2. WHEN the trigger element becomes visible AND hasMore is true AND loading is false, THE Lazy_Loading_System SHALL call loadMore
3. THE Lazy_Loading_System SHALL provide a configurable threshold for triggering load (default 100px before bottom)
4. WHILE loading is in progress, THE Lazy_Loading_System SHALL prevent duplicate load requests
5. THE Lazy_Loading_System SHALL clean up Intersection_Observer on component unmount

### Requirement 3: 统一加载状态组件

**User Story:** As a user, I want clear visual feedback during loading, so that I understand the current state of the page.

#### Acceptance Criteria

1. THE Loading_State_Component SHALL display a spinner animation when loading is true
2. THE Loading_State_Component SHALL display "加载更多" text when hasMore is true and loading is false
3. THE Loading_State_Component SHALL display "没有更多了" text when hasMore is false
4. IF an error occurs, THEN THE Loading_State_Component SHALL display error message with retry button
5. THE Loading_State_Component SHALL match the indigo gradient theme design system
6. THE Loading_State_Component SHALL be accessible with proper ARIA attributes

### Requirement 4: 教学页面分页加载

**User Story:** As a user, I want the teaching page to load courses progressively, so that the page loads faster initially.

#### Acceptance Criteria

1. WHEN the Teaching_Page loads, THE Teaching_Page SHALL fetch and display the first 9 courses
2. WHEN the user scrolls near the bottom, THE Teaching_Page SHALL load 9 more courses
3. WHILE courses are loading, THE Teaching_Page SHALL display course card skeletons
4. THE Teaching_Page SHALL preserve filter and search state when loading more courses
5. WHEN filters change, THE Teaching_Page SHALL reset pagination and reload from the first page
6. THE Teaching_Page SHALL display total course count in the header

### Requirement 5: 商店页面分页加载

**User Story:** As a user, I want the store page to load products progressively, so that I can start browsing quickly.

#### Acceptance Criteria

1. WHEN the Store_Page loads, THE Store_Page SHALL fetch and display the first 9 products
2. WHEN the user scrolls near the bottom, THE Store_Page SHALL load 9 more products
3. WHILE products are loading, THE Store_Page SHALL display product card skeletons
4. THE Store_Page SHALL preserve category and tag filter state when loading more products
5. WHEN filters change, THE Store_Page SHALL reset pagination and reload from the first page
6. THE Store_Page SHALL display total product count in the header

### Requirement 6: 骨架屏加载状态

**User Story:** As a user, I want to see placeholder content while data loads, so that I understand the page structure before content appears.

#### Acceptance Criteria

1. THE Skeleton_Component SHALL display animated placeholder cards matching the final card layout
2. WHEN initial data is loading, THE Skeleton_Component SHALL display 9 skeleton cards
3. WHEN loading more data, THE Skeleton_Component SHALL display 3 skeleton cards below existing content
4. THE Skeleton_Component SHALL use consistent animation timing (pulse animation)
5. THE Skeleton_Component SHALL match the card dimensions of actual content cards

### Requirement 7: 错误处理和重试

**User Story:** As a user, I want to retry loading when errors occur, so that I can recover from temporary network issues.

#### Acceptance Criteria

1. IF initial load fails, THEN THE Lazy_Loading_System SHALL display full-page error state with retry button
2. IF load more fails, THEN THE Lazy_Loading_System SHALL display inline error with retry button
3. WHEN retry is clicked, THE Lazy_Loading_System SHALL attempt to reload the failed page
4. THE Lazy_Loading_System SHALL preserve successfully loaded data when load more fails
5. THE Lazy_Loading_System SHALL display user-friendly error messages in Chinese
