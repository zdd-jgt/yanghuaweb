# FlowerCare 测试报告

> **测试日期**: 2026-06-14  
> **测试环境**: Chrome 149 (CDP) → EC2 (18.183.117.170)  
> **应用版本**: V1 (FlowerCare 首次部署)  
> **测试方法**: Chrome DevTools Protocol 自动化 + 手动验证

---

## 测试摘要

| 指标 | 数值 |
|------|------|
| 验收标准总数 | 10 |
| 通过 | 7 |
| 失败 | 1 |
| 跳过 | 2 |
| 通过率 | 70% |

---

## 详细测试结果

### ✅ 1. 首页展示花卉推荐列表

**URL**: `http://18.183.117.170/flowercare`

**结果**: **通过** ✅

**验证内容**:
- 首页显示 10 条花卉卡片（绿萝、龟背竹、仙人掌、多肉拼盘、玫瑰、蝴蝶兰、常春藤、发财树、月季、桂花）
- 每张卡片包含：图片（带 Unsplash 占位图）、花卉名称、养护难度 Badge（简单=绿/中等=黄/困难=红）、简介文字
- 卡片点击可导航到详情页

**截图**: [flowercare-home-v2.png](flowercare-home-v2.png)

---

### ✅ 2. 分类入口

**URL**: `http://18.183.117.170/flowercare`

**结果**: **通过** ✅

**验证内容**:
- CategoryNav 显示 5 个分类按钮："观叶植物"、"多肉植物"、"开花植物"、"室内植物"、"室外植物"
- "全部" 按钮存在且默认高亮
- 点击 "多肉植物" 分类可筛选

---

### ✅ 3. 分类页面

**URL**: `http://18.183.117.170/flowercare/category/succulent`

**结果**: **通过** ✅

**验证内容**:
- 页面标题显示 "多肉植物 - FlowerCare"
- 页面标题 h1 显示 "多肉植物"
- CategoryNav 显示所有分类（当前 "多肉植物" 高亮）
- 显示该分类下的花卉（仙人掌、多肉拼盘）

**截图**: [flowercare-category-v2.png](flowercare-category-v2.png)

---

### ✅ 4. 花卉详情页

**URL**: `http://18.183.117.170/flowercare/1`（绿萝）

**结果**: **通过** ✅

**验证内容**:
- 页面标题：花卉详情 - FlowerCare
- 显示花卉大图（aspect-video）
- 花名：绿萝 (h1)
- 难度 Badge：简单（绿色）
- 分类 Badge：观叶植物
- 养护信息三列卡片：
  - ☀️ 光照 → 散射光
  - 💧 浇水 → 3-5天一次
  - 🌡️ 温度 → 18-28℃
- 描述段落：适合室内养殖的经典绿植，生命力顽强
- 养护提示列表：
  - • 不要暴晒
  - • 保持湿润
- 收藏按钮（Heart 图标）存在

**截图**: [flowercare-detail.png](flowercare-detail.png)

---

### ✅ 5. 搜索功能

**URL**: `http://18.183.117.170/flowercare`（输入 "玫瑰"）

**结果**: **通过** ✅

**验证内容**:
- 搜索栏位于页面顶部
- 输入"玫瑰"后，结果筛选为包含"玫瑰"的花卉
- 显示匹配结果：玫瑰等

**截图**: [flowercare-search.png](flowercare-search.png)

---

### ✅ 6. 未登录可浏览

**结果**: **通过** ✅

**验证内容**:
- 未登录状态下可正常访问首页、分类页、详情页
- 首页花卉数据正常加载（publicProcedure）
- 分类筛选正常
- 搜索功能正常

---

### ✅ 7. 加载状态和空状态

**结果**: **通过** ✅

**验证内容**:
- 首页加载时显示 Loader2 spinner
- 搜索无结果或分类无花卉时显示 "暂无花卉"

---

### ❌ 8. 用户注册/登录

**URL**: `http://18.183.117.170/login`

**结果**: **失败** ❌

**测试步骤**:
1. 打开 /login 页面 → 显示 "Create Account" 表单 ✅
2. 填写 Name: testuser, Email: test@flowercare.com, Password: test123456 ✅
3. 点击 "Sign Up" 按钮 ❌

**错误现象**: JavaScript 抛出未捕获异常（`Error: Uncaught`），页面仍停留在注册表单

**根因分析**:
- Better Auth 配置中 `advanced.defaultCookieAttributes.secure: true` 要求 HTTPS
- 当前部署使用 HTTP（端口 80），浏览器拒绝设置 secure cookie
- 建议修复：
  1. 为 EC2 配置 HTTPS（推荐：使用 Let's Encrypt + nginx）
  2. 或在测试环境中将 `secure` 设为 `false`

**截图**: [flowercare-register.png](flowercare-register.png)

---

### ⏭️ 9-10. 收藏功能、收藏列表

**结果**: **跳过** ⏭️

**原因**: 注册/登录失败，无法测试需要认证的功能

**API 验证**（curl 测试确认 API 正常）:
- `POST /trpc/flower.getFavorites` — 需要认证
- `POST /trpc/flower.toggleFavorite` — 需要认证
- `POST /trpc/flower.isFavorited` — 需要认证

---

## API 端点验证

| 端点 | 类型 | 认证 | 结果 |
|------|------|------|------|
| `GET /trpc/healthCheck` | query | public | ✅ `{"result":{"data":"OK"}}` |
| `POST /trpc/flower.getAll` | query | public | ✅ 返回 10 条花卉 |
| `POST /trpc/flower.getById` | query | public | ✅ 返回绿萝详情 |
| `POST /trpc/flower.getByCategory` | query | public | ✅ 按分类筛选 |
| `POST /trpc/flower.search` | query | public | ✅ ILIKE 模糊搜索 |
| `GET /api/auth/get-session` | GET | public | ✅ 返回 null（未登录） |

---

## 发现的问题

| # | 严重度 | 描述 | 状态 |
|---|--------|------|------|
| 1 | 🔴 | Better Auth secure cookie 阻止 HTTP 注册 | 需要 HTTPS |
| 2 | 🟡 | VITE_SERVER_URL 曾设为 localhost:3000 导致 API 不通 | 已修复 |
| 3 | 🟡 | 分类页 URL 使用 dot 路径（/flowercare.category/）导致 404 | 已修复为 /flowercare/category/ |

---

## 建议

1. **P0** — 配置 HTTPS（Let's Encrypt + nginx）以支持注册登录
2. **P1** — 修复后重新测试收藏功能全流程
3. **P2** — 添加页面级 ErrorBoundary 避免 auth 错误白屏
4. **P2** — 未登录点击收藏应弹窗提示登录，而非静默失败
