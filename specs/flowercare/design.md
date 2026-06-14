# 设计方案：养花知识平台（FlowerCare）

## 技术方案

### 前端
- **框架**：React Router v7（SSR 模式）
- **样式**：Tailwind CSS v4 + `@2dAgentView1/ui`（shadcn/ui 组件库）
- **数据获取**：tRPC client + TanStack React Query（`useQuery` / `useMutation`）
- **认证**：Better Auth client（已有登录/注册流程，复用现有 `login.tsx` 页面）
- **图标**：lucide-react

### 后端
- **框架**：Hono + `@hono/trpc-server`
- **API 层**：tRPC 路由定义在 `packages/api/src/routers/`，遵循现有 `todoRouter` 模式
- **认证**：Better Auth（已有 email/password），复用 `protectedProcedure` 和 `publicProcedure`
- **输入验证**：Zod schema

### 数据库
- **ORM**：Drizzle ORM + PostgreSQL
- **新增表**：`flowers`、`favorites`
- **现有表**：`user`（Better Auth schema，不做修改）

### 认证/权限
- 花卉浏览 → `publicProcedure`（无需登录）
- 收藏操作 → `protectedProcedure`（需要登录，使用 `ctx.session.user`）

## 涉及文件

### 数据库
- `packages/db/src/schema/flower.ts` — 新建，定义 `flowers` 表和 `favorites` 表
- `packages/db/src/schema/index.ts` — 修改，增加 `export * from "./flower"`

### API
- `packages/api/src/routers/flower.ts` — 新建，花卉查询和收藏的 tRPC 路由
- `packages/api/src/routers/index.ts` — 修改，注册 `flowerRouter`

### 前端页面
- `apps/web/src/routes/flowercare._index.tsx` — 新建，首页（花卉推荐列表 + 分类入口 + 搜索栏）
- `apps/web/src/routes/flowercare.$id.tsx` — 新建，花卉详情页（养护信息 + 收藏按钮）
- `apps/web/src/routes/flowercare.category.$type.tsx` — 新建，分类页（按分类筛选花卉列表）
- `apps/web/src/routes/flowercare.favorites.tsx` — 新建，收藏列表页（已收藏花卉 + 取消收藏）

### 前端组件
- `apps/web/src/components/flower/flower-card.tsx` — 新建，花卉卡片（图片、名称、简介、难度标签）
- `apps/web/src/components/flower/flower-grid.tsx` — 新建，花卉网格布局容器
- `apps/web/src/components/flower/search-bar.tsx` — 新建，搜索栏（输入框 + 搜索按钮）
- `apps/web/src/components/flower/category-nav.tsx` — 新建，分类导航（5 个分类链接按钮）

## API 设计

```
flowerRouter
├── getAll: publicProcedure
│    返回所有花卉列表，按创建时间倒序
│    Response: Flower[]
│
├── getById: publicProcedure
│    Input: { id: number }
│    Response: Flower | null
│
├── getByCategory: publicProcedure
│    Input: { type: string }
│    Response: Flower[]
│
├── search: publicProcedure
│    Input: { query: string }
│    按 name 模糊匹配（ILIKE）
│    Response: Flower[]
│
├── getFavorites: protectedProcedure
│    返回当前用户的收藏花卉列表（join flowers）
│    Response: Flower[]
│
├── toggleFavorite: protectedProcedure
│    Input: { flowerId: number }
│    已收藏则取消，未收藏则添加
│    Response: { favorited: boolean }
│
└── isFavorited: protectedProcedure
     Input: { flowerId: number }
     Response: { favorited: boolean }
```

## 数据模型

### flowers（新建）
| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | serial | PK | 主键 |
| name | text | NOT NULL | 花名 |
| type | text | NOT NULL | 分类（观叶植物/多肉植物/开花植物/室内植物/室外植物） |
| difficulty | text | NOT NULL | 养护难度（简单/中等/困难） |
| light | text | NOT NULL | 光照需求 |
| water | text | NOT NULL | 浇水频率 |
| temperature | text | NOT NULL | 适宜温度 |
| description | text | NOT NULL | 花卉描述 |
| image | text | — | 图片 URL |
| tips | jsonb | DEFAULT '[]' | 养护提示列表（text[]） |
| created_at | timestamp | DEFAULT now() | 创建时间 |

### favorites（新建）
| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | serial | PK | 主键 |
| user_id | text | FK → user.id, NOT NULL | 用户 ID |
| flower_id | integer | FK → flowers.id, NOT NULL | 花卉 ID |
| created_at | timestamp | DEFAULT now() | 收藏时间 |

唯一约束：`UNIQUE(user_id, flower_id)` — 防止重复收藏
