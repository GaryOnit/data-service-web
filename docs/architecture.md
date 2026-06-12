---
topic: data-service-web core SDK 架构与调用链
keywords: [architecture, core-sdk, BaseService, ExampleService, FetchHttpClient, DataServiceConfig]
triggers: [理解请求流程, 理解模块职责, 分析扩展点]
confidence: L1
source: src/base/BaseService.ts, src/base/DataServiceConfig.ts, src/example/ExampleService.ts, src/transport/FetchHttpClient.ts, src/index.ts
updated: 2026-06-12
---

# 架构概览

`data-service-web` 为“注入式传输层 + 抽象 Service 基类 + 示例模块模板”的 core SDK。

## 模块分层

- `src/common/`：协议接口、常量与基础模型（`IHttpClient`、`IServiceResultV2`、`BaseResult`、`DisplayData`）。
- `src/base/`：核心编排层（`BaseService`、`DataServiceConfig`），负责传输调用与回调映射。
- `src/transport/`：默认网络实现（`FetchHttpClient`），基于 `fetch` 执行 POST。
- `src/example/`：最小示例模块（`ExampleService` + `params` + `model`），用于新增模块模板。
- `src/util/`：工具函数（`parseJson`）。
- `src/index.ts`：对外导出面。

## 请求流程（以 ExampleService 为例）

1. 启动阶段调用 `DataServiceConfig.setHttpClient(...)` 注入传输实现。
2. 业务方调用 `ExampleService.requestEcho(param, callback)`。
3. `ExampleService` 组装：
   - `const url = this.buildUrl('/example/echo')`
   - `const body = param.getJson()`
   - `this.post(url, null, body, callback)`
4. `BaseService` 从 `DataServiceConfig.getHttpClient()` 获取客户端：
   - 未注入：直接 `onFailed`，返回默认失败码。
   - 已注入：调用 `IHttpClient.post`。
5. `FetchHttpClient` 完成 URL 拼接、请求发送、响应文本解析与 `BaseResult` 归一化。
6. `BaseService` 根据 `parsed.status` 分流：
   - 成功：`onSuccess(data, ..., displayData, msg, ...)`
   - 失败：`onFailed(httpCode, serverCode, error, ..., displayData, msg, ...)`

## 关键扩展点

- 传输扩展：实现 `IHttpClient` 即可替换 fetch（例如接入 axios 或自研网关 SDK）。
- 策略扩展：在 `FetchHttpClientOptions` 中配置 `baseURL/defaultHeaders/credentials/fetchFn`。
- 模块扩展：按 `src/example/` 目录结构复制，快速新增业务模块。
- 展示扩展：通过 `BaseService.getDisplayData` 统一产出展示文案字段，供 UI 层消费。

## 设计取舍

- 优先兼容：`normalizeResponse` 同时处理标准 `BaseResult` 与普通 JSON。
- 弱业务耦合：core 不维护真实业务 endpoint 常量，示例模块仅用于格式模板。
- 可测试性：`fetchFn` 可注入，便于无浏览器环境下测试。
