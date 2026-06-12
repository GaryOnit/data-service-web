---
topic: data-service-web API 协议与响应归一化约定
keywords: [api-protocol, BaseResult, post, content-type, normalize-response, example-module]
triggers: [定义请求协议, 对齐返回结构, 排查错误码与消息]
confidence: L1
source: src/common/IHttpClient.ts, src/common/model/BaseResult.ts, src/transport/FetchHttpClient.ts, src/base/BaseService.ts, src/example/ExampleService.ts, src/common/ServiceConstants.ts
updated: 2026-06-12
---

# API 协议约定

## 请求协议

- 方法：`POST`（当前 `IHttpClient` 仅定义 `post`）。
- URL：支持相对路径与绝对路径。
  - 相对路径 + `baseURL`：拼接后请求。
  - 绝对路径：直接请求，不拼接。
- Header：`defaultHeaders` 与调用时 `headers` 合并，后者覆盖前者。
- Body：对象会被 `JSON.stringify`；`body == null` 时不传 body。
- `Content-Type`：当 body 非空且未显式指定 `content-type` 时，自动补 `application/json`。

## 响应标准结构（目标）

```ts
interface BaseResult<T> {
  status: number;
  msg: string;
  copywriting: string;
  result?: T | null;
  errormsg?: any;
}
```

## 响应归一化策略

`FetchHttpClient.normalizeResponse` 规则：

1. 若 payload（或 payload.data）包含 `status:number`，按 `BaseResult` 映射。
2. 否则若 `response.ok === true`：
   - `status` 填 `200`
   - `result` 直接放 payload（或 payload.data）
3. 否则（HTTP 非 2xx）：
   - `status` 用 `response.status`
   - `msg/copywriting/result/errormsg` 从 payload 中兜底提取

## 回调层协议（BaseService）

- 成功分支：`parsed.status === 200` 调 `onSuccess`。
- 失败分支：其余状态调 `onFailed`，并构造 `Error(parsed.msg || String(parsed.status))`。
- 注入缺失或异常兜底：`httpCode/serverCode` 均为 `-2147483648`。

## 示例模块协议（ExampleService）

- 示例方法：`ExampleService.requestEcho(param, callback)`
- 示例端点：`/example/echo`
- 参数序列化：`ExampleEchoParam.getJson()`
- 结果解析：`ExampleEchoResult.fromJson(result)`

> 该模块用于展示标准写法，不代表真实业务域模型。

## DisplayData 约定

- 通用：`displayText = copywriting ?? ''`
- 成功：从 `result.broadcast_text`、`result.toast_msg` 读取文案
- 失败：从 `errormsg.broadcast_text`、`errormsg.toast`、`errormsg.buttons` 读取文案与按钮

## 未收录项

- 鉴权头约定、签名算法、重试策略：**未收录**（需外部网关/业务文档支持）。
- 线上错误码语义对照表：**未收录**（需运行时数据与外部文档）。
