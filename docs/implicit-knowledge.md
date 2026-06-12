---
topic: data-service-web 隐式知识与已知坑
keywords: [implicit-knowledge, pitfalls, gotchas, core-sdk, example-module]
triggers: [排查异常回调, 排查返回结构不一致, 新增service接入]
confidence: L1
source: src/base/BaseService.ts, src/example/ExampleService.ts, src/transport/FetchHttpClient.ts, src/common/ServiceConstants.ts, tests/ExampleService.test.ts, tests/FetchHttpClient.test.ts
updated: 2026-06-12
---

# 已知坑速查

| # | 现象 | 原因 | 建议 |
|---|---|---|---|
| 1 | 调用 `BaseService.post` 直接失败 | 未先注入 HttpClient | 初始化阶段必须执行 `DataServiceConfig.setHttpClient(...)` |
| 2 | `onFailed` 返回超大负数错误码 | SDK 默认失败码固定为 `-2147483648` | 业务侧不要把该值当作 HTTP 状态码解释 |
| 3 | 返回体无 `status` 也被判成功 | `normalizeResponse` 对 `response.ok=true` 兜底为 200 | 若业务依赖 serverCode，请确保后端返回标准 `status` |
| 4 | body 为对象但请求头未带 `Content-Type` | 仅在 body 非空且 header 不含 content-type 时自动补充 | 手动传 header 时注意大小写与语义一致 |
| 5 | 绝对 URL 未拼接 baseURL | `buildRequestUrl` 对 `http/https` 直接透传 | 若需要统一网关前缀，请只传相对路径 |
| 6 | 非 JSON 响应导致 result 异常 | `parseText` 失败时返回 `{ rawText: text }` | 业务消费前需兼容字符串响应 |
| 7 | success 与 failed 的展示字段来源不同 | 成功从 `result` 取 `broadcast_text/toast_msg`，失败从 `errormsg` 取字段 | 联调时需区分成功/失败字段位置 |
| 8 | `parseJson` 对非法 JSON 静默返回 `{}` | 工具函数吞掉解析异常 | 需要错误可观测时，外层自行补充日志 |
| 9 | 新增模块后忘记在根入口导出 | `src/index.ts` 未注册模块命名空间 | 按 `import * as Xxx` + `export { Xxx }` 两步导出 |

## 特殊设计（反直觉但有意为之）

- core SDK 不保存真实业务 endpoint 常量；`example` 仅是模板模块。
- `IServiceResultV2` 的 `displayData` 类型为 `any`，用于兼容多端历史协议，不在 core 层强约束。
- `ExampleService` 的 `/example/echo` 是演示路径，不绑定特定后端业务域。

## 外部信息状态

- 学城设计文档、ONES 需求来源：**未收录**。
- 运行时线上问题清单：**未收录**。
