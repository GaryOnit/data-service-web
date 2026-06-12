# AGENTS.md

本文件定义 `data-service-web`（core SDK + example 模板模块）在 AI 协作中的检索范围、加载顺序和编码约束。

## 可检索范围声明（L1/L2/L3）

### L1（最高可信）

仅包含仓库内可直接读取代码与配置：

- `src/` 全部文件
- `tests/` 全部文件
- `package.json` / `tsconfig.json` / `jest.config.js`

### L2（中可信）

外部结构化来源（本次未接入，统一标记“未收录”）：

- ONES 需求/任务
- 学城设计文档与接口文档

### L3（低可信）

非权威但可辅助的上下文来源：

- 会话中用户口述事实（如“example 模块用于模板扩展”）
- AI 生成的结构化索引与经验总结

## docs 路径声明

知识库文档统一位于 `docs/`：

- `docs/README.md`
- `docs/service-api-index.md`
- `docs/quick-lookup.md`
- `docs/architecture.md`
- `docs/implicit-knowledge.md`
- `docs/file-index.md`
- `docs/api-protocol.md`

## 加载优先级（P0/P1/P2）

### P0（必读）

1. `docs/README.md`
2. `docs/service-api-index.md`
3. `docs/quick-lookup.md`

### P1（按需）

1. `docs/architecture.md`
2. `docs/implicit-knowledge.md`
3. `docs/file-index.md`

### P2（参考）

1. `docs/api-protocol.md`

## 已知坑速查

- 未调用 `DataServiceConfig.setHttpClient` 时，`BaseService.post` 会直接失败。
- 默认失败码为 `-2147483648`，并非 HTTP 状态码。
- `normalizeResponse` 对 `response.ok=true` 且无 `status` 的返回会兜底成 200。
- 成功与失败分支的展示字段来源不同（`result` vs `errormsg`）。
- 绝对 URL 不会拼接 `baseURL`；仅相对路径会拼接。
- `ExampleService` 的 `/example/echo` 是示例端点，不是固定业务协议。
- 新增模块时若未在 `src/index.ts` 注册命名空间，会导致外部无法通过聚合入口使用。

## 编码约束（面向 core SDK）

- 保持 core 与模板分层：core 在 `base/common/transport/util`，模板在 `example`。
- 真实业务模块新增时，按 `src/example/` 结构复制扩展，不直接改 core 抽象。
- 统一通过 `IHttpClient` 抽象传输层，避免直接绑定单一网络库。
- 新增导出符号必须同步更新 `src/index.ts`。
- 保持 TypeScript 严格模式兼容（`strict`/`noImplicitAny`/`strictNullChecks`）。
- 响应协议以 `BaseResult` 为中心，兼容性分支必须在文档中可追溯。
- 新增请求能力优先复用 `BaseService` 回调语义（`onSuccess/onFailed`）。
- 工具函数需保持容错行为可预期，避免抛出未约定异常。

## 新增模块 Checklist

新增业务模块时按以下顺序执行，避免漏项：

1. 复制 `src/example/` 目录结构，生成新模块目录（`Service` + `params` + `model` + `index`）。
2. 将示例端点 `/example/echo` 替换为真实业务端点，并保持 `param.getJson()` 与 `Result.fromJson()` 模式。
3. 在 `src/index.ts` 注册命名空间导出：`import * as Xxx from './xxx/index';` + `export { Xxx };`。
4. 新增 `tests/XxxService.test.ts`，至少覆盖：success、未注入 HttpClient、server fail。
5. 运行 `npm test -- --runInBand` 与 `npm run build:check`。
6. 更新知识库：`docs/README.md`、`docs/service-api-index.md`、`docs/quick-lookup.md`、`docs/file-index.md`、`docs/architecture.md`、`docs/implicit-knowledge.md`。

## 信息可信度分级说明

- `L1`：代码与接口定义（首选，冲突时以此为准）。
- `L2`：外部正式文档与需求系统（当前未收录）。
- `L3`：历史经验、会话输入、AI 索引总结（仅作辅助）。
