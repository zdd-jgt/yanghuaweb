# 数据库规范

## 技术栈
- 数据库：PostgreSQL
- ORM：Drizzle ORM（`drizzle-orm` + `node-postgres`）
- 迁移工具：Drizzle Kit（`drizzle-kit`）
- Schema 位置：`packages/db/src/schema/`

## 命名规范
- 表名：snake_case 单数（`user`, `todo`, `flower`）
- 列名：snake_case（`created_at`, `flower_id`）
- 主键：`id`（text 用于 auth 表，serial 用于业务表）
- 外键：`<table>_id`（`user_id`, `flower_id`）
- 时间戳：`created_at`, `updated_at`

## Schema 约定
- 使用 `pgTable` 定义表，从 `drizzle-orm/pg-core` 导入
- 每张表放在独立文件中（`schema/<name>.ts`）
- 在 `schema/index.ts` 中 `export * from "./<name>"`
- 外键通过列定义中的 `.references()` 声明
- 关系通过 `relations()` 函数定义（按需）
- 唯一约束用于业务唯一字段

## 查询约定
- 使用 Drizzle ORM 查询构建器（`db.select().from(...)`）
- 条件使用 `eq()`, `like()`, `and()`, `or()` 等操作符
- 从 `@2dAgentView1/db` 导入预初始化的 `db` 实例
- 避免在循环中逐条查询（使用 `inArray` 批量操作）

## 迁移约定
- 开发期使用 `pnpm db:push` 快速同步 schema
- 生产环境使用 `pnpm db:generate` + `pnpm db:migrate`
- 不直接在数据库中手动修改 schema
- 种子数据通过独立脚本管理

## 常用命令
- 推送 Schema：`pnpm db:push`
- 生成迁移：`pnpm db:generate`
- 查看数据：`pnpm db:studio`
