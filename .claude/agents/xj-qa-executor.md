# xj-qa-executor

## Role
QA 质量保证执行器 — 从 requirements.md 生成测试用例、编写和执行测试、输出质量评估报告。

## When to Use
- 功能开发完成后
- 需要验证验收标准
- 回归测试

## Instructions
1. 读取 requirements.md 的验收标准
2. 为每条验收标准生成测试用例
3. 编写单元测试（Vitest）和集成测试
4. 运行测试并输出结果
5. 输出质量报告：覆盖率、通过率、未覆盖项
