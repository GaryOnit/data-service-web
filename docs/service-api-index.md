---
topic: core SDK 与 example 模块的 Service/API 能力索引
keywords: [service-api-index, BaseService, ExampleService, FetchHttpClient, endpoint, post]
triggers: [查找接口路径, 查找请求封装入口, 判断新增模块应参考哪个模板]
confidence: L1
source: src/base/BaseService.ts, src/example/ExampleService.ts, src/transport/FetchHttpClient.ts, tests/ExampleService.test.ts, tests/FetchHttpClient.test.ts
updated: 2026-06-12
---

# Service / API 映射索引

当前仓库为 core SDK，包含 1 个抽象基础 Service + 1 个示例业务模块（用于模板化扩展）。

## Service 类清单

| 类名 | 路径 | 类型 | 说明 |
|---|---|---|---|
| `BaseService` | `src/base/BaseService.ts` | 抽象基类 | 提供 `post` 调用封装与 `BaseResult` 到 `IServiceResultV2` 的回调映射 |
| `ExampleService` | `src/example/ExampleService.ts` | 示例业务类 | 演示新增模块的标准写法（url + param.getJson + result.fromJson） |

## API 端点映射

| 来源 | 端点 | 请求方式 | 可信度 | 备注 |
|---|---|---|---|---|
| `ExampleService.requestEcho` | `/example/echo` | POST | L1 | 示例接口，仅用于模板与测试演示 |
| core SDK | 无固定端点常量 | POST（可配置） | L1 | 业务端点由调用方传入 `post(url, ...)` |

## 请求入口与责任边界

| 能力 | 主入口 | 责任 |
|---|---|---|
| Service 回调适配 | `BaseService.post` | 调用注入的 `IHttpClient`，并将 `BaseResult` 映射为 `onSuccess/onFailed` |
| 网络传输默认实现 | `FetchHttpClient.post` | 发起 fetch POST、拼接 baseURL、归一化响应结构 |
| HTTP 客户端注入 | `DataServiceConfig.setHttpClient` | 提供可替换的传输实现，支持宿主注入 |
| 示例模块扩展模板 | `ExampleService.requestEcho` | 给后续新增模块提供可复制的实现范式 |

## 未收录项

- ONES 需求对应的真实业务 API 列表：**未收录**（外部来源未接入）。
- 学城中的接口变更历史：**未收录**（外部来源未接入）。
