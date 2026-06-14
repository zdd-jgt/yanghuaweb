# Git 规范

## 分支策略
- `main` — 生产分支，受保护
- `develop` — 开发分支
- `feature/<name>` — 功能分支
- `fix/<name>` — 修复分支
- `release/<version>` — 发布分支

## Commit 约定
```
<type>(<scope>): <description>

feat: 新功能
fix: 修复 bug
refactor: 重构
docs: 文档
style: 格式
test: 测试
chore: 构建/工具
```

示例：
- `feat(auth): add JWT token refresh`
- `fix(api): handle duplicate email error`
- `refactor(db): extract query builder`

## PR 约定
- PR 标题使用 commit 约定格式
- 描述包含：做了什么、为什么、测试情况
- 至少 1 人 review 通过后才能合并
