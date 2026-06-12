---
topic: data-service-web 场景到代码位置速查
keywords: [quick-lookup, scene-map, core-sdk, example-module, path-index]
triggers: [定位改动文件, 查找请求异常处理, 查找新增模块模板]
confidence: L1
source: src/, tests/
updated: 2026-06-12
---

# 业务场景 -> 文件路径速查

| 场景/问题 | 首选文件 | 次选文件 | 说明 |
|---|---|---|---|
| 注入自定义 HTTP 客户端 | `src/base/DataServiceConfig.ts` | `src/common/IHttpClient.ts` | 通过 `setHttpClient` 注入，需实现 `post` 接口 |
| 统一封装 Service 回调逻辑 | `src/base/BaseService.ts` | `src/common/IServiceResultV2.ts` | `BaseService.post` 负责 success/failed 分派 |
| 默认 web 传输实现（fetch） | `src/transport/FetchHttpClient.ts` | `tests/FetchHttpClient.test.ts` | 支持 `baseURL/defaultHeaders/credentials/fetchFn` |
| 请求 URL 拼接行为 | `src/transport/FetchHttpClient.ts` | `tests/FetchHttpClient.test.ts` | 相对路径与 `baseURL` 拼接，绝对 URL 直接透传 |
| 响应结构归一化 | `src/transport/FetchHttpClient.ts` | `src/common/model/BaseResult.ts` | 兼容带 `status` 与不带 `status` 两类响应 |
| 错误码与默认失败值 | `src/common/ServiceConstants.ts` | `src/base/BaseService.ts` | 默认失败码为 `-2147483648` |
| 包导出能力入口 | `src/index.ts` | - | SDK 对外暴露符号与模块命名空间注册 |
| JSON 容错解析工具 | `src/util/parseJson.ts` | - | 非字符串原样返回，非法 JSON 返回 `{}` |
| 新增模块时应复制的模板 | `src/example/ExampleService.ts` | `src/example/index.ts` | 以 Example 目录为最小模板进行扩展 |
| 新增参数类模板 | `src/example/params/ExampleEchoParam.ts` | - | `private json` + `getJson()` + 链式 setter |
| 新增结果模型模板 | `src/example/model/ExampleEchoResult.ts` | - | `fromJson` + getter 解析模式 |
| 验证示例模块行为 | `tests/ExampleService.test.ts` | - | 覆盖 success/未注入/server-fail 三个核心场景 |

## 术语表

| 术语 | 含义 |
|---|---|
| core SDK | 不含真实业务接口实现，仅提供通用请求、模型与协议适配层 |
| example 模块 | 仓库内保留的最小示例模块，作为后续新增接口模板 |
| HttpClient 注入 | 通过 `DataServiceConfig` 动态设置底层传输实现 |
| BaseResult | 统一响应结构（`status/msg/copywriting/result/errormsg`） |
| DisplayData | UI 侧可消费的展示字段聚合（文案、toast、按钮） |
| normalizeResponse | 将任意响应体转换为 `BaseResult` 的过程 |

## 备注

- `example` 模块是模板，不绑定任何真实后端业务域；真实项目可替换 `/example/echo` 为自身端点。
