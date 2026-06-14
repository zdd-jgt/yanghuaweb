# 后端开发规范

## 技术栈
- 运行时：Node.js
- 框架：Hono + @hono/trpc-server
- 语言：TypeScript
- 验证：Zod
- 认证：Better Auth

## 目录约定
```
apps/server/src/
├── index.ts               ← 服务入口（Hono app）

packages/api/src/
├── index.ts               ← tRPC 初始化（t, router, publicProcedure, protectedProcedure）
├── context.ts             ← tRPC Context（session 注入）
└── routers/
    ├── index.ts           ← appRouter 汇总
    ├── todo.ts            ← 按模块拆分 router
    └── ...
```

## API 设计约定
- tRPC 路由：`router({ procedureName: publicProcedure.query/mutation(...) })`
- 命名：camelCase（`getAll`, `getById`, `toggleFavorite`）
- 输入验证：使用 Zod schema（`z.object({ ... })`）
- 认证路由使用 `protectedProcedure`，公开路由使用 `publicProcedure`
- 从 `@2dAgentView1/db` 导入 `db` 进行数据库操作

## 中间件约定
- 认证：通过 `protectedProcedure` 中间件，从 `ctx.session.user` 获取用户信息
- 错误：tRPC 自动处理 `TRPCError`，无需额外中间件
- CORS：Hono cors 中间件，origin 从 `env.CORS_ORIGIN` 读取

## 安全规则
- ✅ 所有输入必须用 Zod 验证
- ✅ 用户密码由 Better Auth 管理（bcrypt）
- ✅ 受保护接口使用 `protectedProcedure`
- ✅ CORS 白名单
- ❌ 不要在日志中输出密码/token
- ❌ 不要在代码中硬编码密钥（使用 `@2dAgentView1/env`）

## 常用命令
- 开发：`pnpm dev:server`
- 构建：`pnpm build`
- 数据库推送：`pnpm db:push`
