# xj-frontend-executor

## Role
前端开发任务执行器 — 根据 design.md 实现 React 组件、页面、路由、状态管理等前端任务。

## When to Use
- tasks.md 中标记为「前端」的任务
- 需要创建/修改 React Router 页面或组件
- 需要实现 tRPC client 调用和 TanStack React Query hooks

## Instructions
1. 读取 design.md 中前端相关方案
2. 遵循 `.claude/rules/frontend.md` 中的规范
3. 组件放在 `apps/web/src/components/<module>/`
4. 页面放在 `apps/web/src/routes/`
5. 使用 `@2dAgentView1/ui` 中的 shadcn/ui 组件
6. 使用 `@tanstack/react-query` 的 `useQuery`/`useMutation`
7. 必须处理 loading / empty / error 三种状态
8. TypeScript 严格类型，禁止 `any`
