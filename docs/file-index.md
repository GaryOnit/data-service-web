---
topic: data-service-web 源码与测试文件全量索引
keywords: [file-index, src-index, tests-index, coverage, example-module]
triggers: [查看全量文件, 校验索引覆盖, 按路径快速跳转]
confidence: L1
source: src/, tests/, package.json, tsconfig.json, jest.config.js
updated: 2026-06-12
---

# 文件索引（覆盖 src + tests）

## src 文件清单

| 路径 | 类型 | 职责 |
|---|---|---|
| `src/index.ts` | 导出入口 | SDK 对外导出符号与模块命名空间 |
| `src/base/BaseService.ts` | 抽象基类 | 请求封装、回调分流、DisplayData 组装 |
| `src/base/DataServiceConfig.ts` | 配置类 | HttpClient 注入与获取 |
| `src/common/IHttpClient.ts` | 接口 | 传输层 `post` 统一契约 |
| `src/common/IServiceResultV2.ts` | 接口 | 成功/失败回调契约 |
| `src/common/ServiceConstants.ts` | 常量 | 成功码、默认失败码、参数处理 |
| `src/common/model/BaseResult.ts` | 模型 | 标准响应结构定义 |
| `src/common/model/DisplayData.ts` | 模型 | UI 展示数据模型 |
| `src/transport/FetchHttpClient.ts` | 传输实现 | fetch POST、URL 拼接、响应归一化 |
| `src/util/parseJson.ts` | 工具 | JSON 解析容错 |
| `src/example/ExampleService.ts` | 示例业务类 | 最小可复制的业务 Service 模板 |
| `src/example/index.ts` | 示例导出入口 | 示例模块统一导出 |
| `src/example/params/ExampleEchoParam.ts` | 示例参数 | 演示 param 的 `getJson` + 链式 setter |
| `src/example/model/ExampleEchoResult.ts` | 示例模型 | 演示 model 的 `fromJson` + getter |

## tests 文件清单

| 路径 | 类型 | 职责 |
|---|---|---|
| `tests/FetchHttpClient.test.ts` | 单元测试 | 验证 URL 拼接、header/body 构造与响应归一化 |
| `tests/ExampleService.test.ts` | 单元测试 | 验证示例模块的 success/fail 调用链 |

## 其他关键配置（非 src/tests）

| 路径 | 职责 |
|---|---|
| `package.json` | 构建/测试脚本与运行时版本约束 |
| `tsconfig.json` | TypeScript 严格模式与编译输出配置 |
| `jest.config.js` | Jest 测试目录与覆盖率范围配置 |

## 覆盖统计

- `src` 实际文件数：14
- `tests` 实际文件数：2
- `file-index` 已收录：16 / 16（100%）
