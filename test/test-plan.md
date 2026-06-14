# FlowerCare 测试计划

## 测试环境
- **URL**: http://18.183.117.170
- **服务器**: AWS EC2 (Ubuntu 26.04, Node.js 22, PostgreSQL 18)
- **前端**: React Router v7 SPA + Tailwind CSS v4
- **测试日期**: 2026-06-14
- **测试方式**: Chrome 浏览器手动 E2E 测试

## 测试范围

### 验收标准覆盖（10 条）

| # | 验收标准 | 类型 |
|---|---------|------|
| 1 | 用户可通过邮箱和密码注册账号并登录 | 认证流程 |
| 2 | 首页展示花卉推荐列表，卡片包含图片、名称、简介、养护难度 | 首页展示 |
| 3 | 首页提供分类入口（观叶、多肉、开花、室内、室外） | 导航功能 |
| 4 | 点击花卉卡片进入详情页，查看养护指南 | 详情展示 |
| 5 | 用户可在详情页收藏 / 取消收藏花卉 | 收藏操作 |
| 6 | 用户可在收藏列表页查看所有已收藏的花卉 | 收藏列表 |
| 7 | 用户可通过搜索框按名称搜索花卉 | 搜索功能 |
| 8 | 未登录用户可浏览花卉和详情，但收藏操作需登录 | 权限控制 |
| 9 | 分类页面展示该分类下的所有花卉 | 分类筛选 |
| 10 | 各页面包含加载状态和空状态提示 | 状态处理 |

### API 端点验证

| 端点 | 方法 | 验证项 |
|------|------|--------|
| `/trpc/healthCheck` | GET | 服务健康 |
| `/trpc/flower.getAll` | POST | 返回 10 条花卉 |
| `/trpc/flower.getById` | POST | 返回单个花卉 |
| `/trpc/flower.getByCategory` | POST | 按分类筛选 |
| `/trpc/flower.search` | POST | 模糊搜索 |
| `/trpc/flower.getFavorites` | POST | 需认证 |
| `/trpc/flower.toggleFavorite` | POST | 收藏切换 |
| `/api/auth/*` | POST | Better Auth 认证 |
