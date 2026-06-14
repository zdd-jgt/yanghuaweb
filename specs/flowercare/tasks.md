# 任务列表：养花知识平台（FlowerCare）

## 数据库
- [x] 1. 创建 `packages/db/src/schema/flower.ts`，定义 `flowers` 表和 `favorites` 表（含唯一约束），更新 `schema/index.ts` 导出
- [x] 2. 编写种子数据脚本，插入至少 10 条示例花卉数据覆盖 5 个分类

## 后端 API
- [x] 3. 创建 `packages/api/src/routers/flower.ts`，实现 `getAll`、`getById`、`getByCategory`、`search` 四个 publicProcedure
- [x] 4. 在同一文件中实现 `getFavorites`、`toggleFavorite`、`isFavorited` 三个 protectedProcedure，使用 `ctx.session.user.id`
- [x] 5. 在 `packages/api/src/routers/index.ts` 的 `appRouter` 中注册 `flowerRouter`

## 前端组件
- [x] 6. 创建 `apps/web/src/components/flower/flower-card.tsx` — 花卉卡片组件（展示图片、名称、简介、难度 Badge，点击跳转详情）
- [x] 7. 创建 `apps/web/src/components/flower/flower-grid.tsx` — 响应式网格布局容器（1/2/3 列自适应）
- [x] 8. 创建 `apps/web/src/components/flower/search-bar.tsx` — 搜索栏组件（受控输入 + 防抖搜索）
- [x] 9. 创建 `apps/web/src/components/flower/category-nav.tsx` — 分类导航组件（5 个分类按钮，当前选中高亮）

## 前端页面
- [x] 10. 实现 `apps/web/src/routes/flowercare._index.tsx` — 首页：花卉推荐列表 + 分类入口 + 搜索栏，使用 `flower.getAll` 和 `flower.search`
- [x] 11. 实现 `apps/web/src/routes/flowercare.$id.tsx` — 详情页：花卉完整信息展示 + 养护指南 + 收藏/取消收藏按钮，使用 `flower.getById`、`flower.toggleFavorite`、`flower.isFavorited`
- [x] 12. 实现 `apps/web/src/routes/flowercare.category.$type.tsx` — 分类页：按 URL 参数 `$type` 筛选花卉列表，使用 `flower.getByCategory`
- [x] 13. 实现 `apps/web/src/routes/flowercare.favorites.tsx` — 收藏列表页：展示已收藏花卉，支持取消收藏，使用 `flower.getFavorites` 和 `flower.toggleFavorite`

## 集成与验证
- [ ] 14. 端到端验证完整流程：注册 → 登录 → 首页浏览 → 点击花卉详情 → 收藏 → 查看收藏列表 → 取消收藏 → 搜索 → 分类筛选
- [ ] 15. 验证边界状态：空收藏列表提示文案、搜索无结果提示、未登录点击收藏时的登录引导、各页面 loading 状态
