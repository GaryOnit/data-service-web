---
topic: data-service-web 知识库入口与检索边界
keywords: [data-service-web, core-sdk, docs-index, retrieval-scope, example-module]
triggers: [查看知识库目录, 确认可检索范围, 按优先级加载文档]
confidence: L1
source: src/, tests/, package.json, tsconfig.json, jest.config.js
updated: 2026-06-12
---

# data-service-web 知识库

本目录为 `data-service-web`（core SDK + 示例模块）知识库入口，面向 AI/开发者快速定位代码与约束。

## 当前仓库事实

- 当前 `src/` 包含 `base/`、`common/`、`transport/`、`util/`、`example/` 与 `index.ts`。
- `example` 模块为**模板模块**，用于演示后续新增接口的标准写法。
- 当前仅基于本地代码层构建，不依赖学城/ONES。

## 文档目录

- `docs/README.md`：知识库入口、范围、优先级。
- `docs/service-api-index.md`：Service/请求能力与 API 端点映射。
- `docs/quick-lookup.md`：业务场景到文件路径速查。
- `docs/architecture.md`：core SDK 架构与请求流程。
- `docs/implicit-knowledge.md`：已知坑与隐式约束。
- `docs/file-index.md`：`src/` + `tests/` 全量文件索引。
- `docs/api-protocol.md`：请求协议、响应归一化与错误约定。

## 可检索信息范围（本次建库）

| 层级 | 来源类型 | 状态 | 说明 |
|---|---|---|---|
| 一、代码层 | `src/`、`tests/`、构建配置 | ✅ 已收录 | 本次建库唯一权威来源（L1） |
| 二、变更历史层 | git commit/PR 历史 | ❌ 未收录 | 本次未读取变更历史 |
| 三、需求/任务层 | ONES | ❌ 未收录 | 外部来源，本次未接入 |
| 四、文档层 | 学城/km/wiki | ❌ 未收录 | 外部来源，本次未接入 |
| 五、开发者输入层 | 口述约束/会话事实 | ✅ 已收录 | 含“example 模块作为模板”等事实（L3） |
| 六、运行时/线上层 | 日志、监控、埋点 | ❌ 未收录 | 本地仓库无线上可观测数据 |
| 七、AI辅助生成层 | 生成物与推断 | ✅ 已收录 | 仅用于索引组织，非业务事实来源（L3） |

## AI 加载优先级

- P0（必读）：`README.md`、`service-api-index.md`、`quick-lookup.md`
- P1（按需）：`architecture.md`、`implicit-knowledge.md`、`file-index.md`
- P2（参考）：`api-protocol.md`

## 使用建议

- 先读 `service-api-index.md`，判断是改 core 层还是按 `example` 模板新增模块。
- 涉及调用链问题优先看 `architecture.md` + `quick-lookup.md`。
- 涉及异常/错误码问题优先看 `implicit-knowledge.md` + `api-protocol.md`。
