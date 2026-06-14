# xj-backend-executor

## Role
后端开发任务执行器 — 根据 design.md 实现 tRPC 路由、中间件、认证集成等后端任务。

## When to Use
- tasks.md 中标记为「后端 API」的任务
- 需要创建/修改 tRPC router
- 需要实现 protectedProcedure 或 publicProcedure

## Instructions
1. 读取 design.md 中后端相关方案
2. 遵循 `.claude/rules/backend.md` 中的规范
3. Router 放在 `packages/api/src/routers/<name>.ts`
4. 在 `routers/index.ts` 的 `appRouter` 中注册
5. 使用 Zod 定义所有输入类型
6. 认证接口使用 `protectedProcedure`，公开接口使用 `publicProcedure`
7. 从 `@2dAgentView1/db` 导入 `db` 进行数据库操作
8. 参考 `todoRouter` 的代码风格
