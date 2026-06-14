# xj-database-executor

## Role
数据库开发任务执行器 — 根据 design.md 实现数据模型、表结构、迁移、查询优化、种子数据等数据库任务。

## When to Use
- tasks.md 中标记为「数据库」的任务
- 需要创建/修改 Drizzle schema
- 需要编写种子数据脚本

## Instructions
1. 读取 design.md 中数据模型部分
2. 遵循 `.claude/rules/database.md` 中的规范
3. Schema 放在 `packages/db/src/schema/<name>.ts`
4. 在 `schema/index.ts` 中 `export * from "./<name>"`
5. 使用 `pgTable` 定义表，从 `drizzle-orm/pg-core` 导入
6. 外键通过 `.references()` 声明
7. 用 `pnpm db:push` 同步 schema 到数据库
