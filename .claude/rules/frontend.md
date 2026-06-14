# 前端开发规范

## 技术栈
- 框架：React Router v7（SSR 模式）
- 语言：TypeScript
- 样式：Tailwind CSS v4 + shadcn/ui（`@2dAgentView1/ui`）
- 数据获取：tRPC client + TanStack React Query
- 表单：TanStack React Form
- 图标：lucide-react
- 认证：Better Auth client

## 目录约定
```
apps/web/src/
├── routes.ts              ← React Router 路由配置
├── root.tsx               ← 根布局组件
├── routes/                ← 页面组件（文件路由）
│   ├── _index.tsx         ← 首页
│   └── ...
├── components/            ← 可复用 UI 组件
│   └── flower/
├── utils/                 ← 工具函数（trpc client 等）
└── lib/                   ← 共享库
```

## 命名规范
- 组件文件：PascalCase（`flower-card.tsx`）
- 工具文件：camelCase（`trpc.ts`）
- 路由文件：React Router 约定（`_index.tsx`、`$id.tsx`、`category.$type.tsx`）
- 变量/函数：camelCase
- 常量：UPPER_SNAKE_CASE
- 类型/接口：PascalCase

## 组件约定
- 一个组件一个文件
- 导出：default export 组件，named export 类型/辅助函数
- Props 类型定义在组件文件中
- 优先使用函数组件 + hooks
- 必须处理三种状态：loading / empty / error
- 使用 shadcn/ui 组件（从 `@2dAgentView1/ui/components/` 导入）

## 数据获取约定
- 使用 `trpc.<router>.<procedure>.queryOptions()` 配合 `useQuery`
- 使用 `trpc.<router>.<procedure>.mutationOptions()` 配合 `useMutation`
- mutation 成功后调用 `queryClient.invalidate()` 或 `refetch()` 刷新数据
- 使用 `useQuery` 的 `isLoading` 状态显示 loading spinner

## 常用命令
- 开发：`pnpm dev:web`
- 构建：`pnpm build`
- 类型检查：`pnpm check-types`

## 禁止事项
- ❌ 不要在组件中直接操作 DOM
- ❌ 不要使用 `any` 类型
- ❌ 不要在 render 中创建内联对象/函数（性能）
- ❌ 不要在 useEffect 中遗漏依赖项
- ❌ 不要使用 barrel exports（`index.ts` 重导出）
