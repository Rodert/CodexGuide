---
title: DeepSeek 与第三方模型
---

# DeepSeek 与第三方模型

![第三方模型接入先看协议示意图](/images/learn/22-third-party-models.svg)

先说结论：**能不能接入 Codex，取决于服务商是否提供 OpenAI Responses API 兼容接口，而不是「是否兼容 OpenAI」。**

## 关键限制：wire_api 只支持 responses

Codex 自定义 provider 的 `wire_api` 目前只支持 `"responses"`（见 [config.toml](./19-config-toml.md)）。也就是说，Codex 发出的是 Responses API 格式的请求（`POST <base_url>/responses`）。

很多第三方服务宣传的「OpenAI 兼容」，指的是 **Chat Completions** 接口（`/chat/completions`）。这是两种不同的协议：只兼容 Chat Completions 的服务，把地址填进 `base_url` 也无法直接在 Codex 里工作。

## DeepSeek 官方接口的情况

按 DeepSeek 官方 API 文档（核对日期见文末）：

- 官方提供 OpenAI 格式兼容接口，`base_url` 为 `https://api.deepseek.com`，调用方式是 Chat Completions（`POST https://api.deepseek.com/chat/completions`）。
- 官方同时提供 Anthropic 格式兼容接口（`https://api.deepseek.com/anthropic`）。
- 官方文档中**未列出 Responses API 接口**。

因此，DeepSeek 官方 API 不能按「改 base_url + 填密钥」的方式直接接入 Codex。本教程不提供看似能用、实际协议对不上的配置。

## 想用第三方模型，有哪些可行路径

1. **选提供 Responses 接口的服务商或中转层**：对方明确支持 Responses API 时，按 [config.toml](./19-config-toml.md) 的 `model_providers` 写法配置，密钥用 `env_key` 环境变量，不要写死。
2. **自建或使用协议转换层**：在 Codex 与模型服务之间加一层把 Responses 请求转成 Chat Completions 的网关。转换层要能处理流式输出和工具调用，否则 Codex 的文件操作等能力会不完整；部署前先在独立练习环境验证。
3. **本地模型**：Codex 内置支持 Ollama、LM Studio 等本地 provider（`codex --oss`），适合离线试用开源模型，效果取决于本机硬件和所选模型。

无论哪条路径，都先确认三件事：协议是否真的是 Responses、工具调用与流式是否完整、计费与数据去向是否清楚。「某服务支持兼容接口」不能单独证明它支持 Codex 的完整工作流程；模型调用、文件工具、云端任务和产品账户权限，也不能视为同一件事。

## 安全提醒

- 第三方接入会把你的代码上下文发给该服务商，先确认其数据政策，不要把公司或客户项目直接接过去。
- 密钥只放环境变量；不要把含密钥的配置提交到仓库。
- 初次跟练继续使用已经能正常工作的入口即可，不要为了换模型打乱入门练习。

## 参考资料

- [DeepSeek API 文档：首次调用（官方）](https://platform.deepseek.com/api-docs/function_calling)
- [Codex 高级配置：自定义 provider（官方）](https://learn.chatgpt.com/codex/config-file/config-advanced)
- [Codex 配置参考（官方）](https://learn.chatgpt.com/codex/config-file/config-reference)

> 最后核对：2026-12-09。DeepSeek 接口形态以其官方文档为准；若官方后续增加 Responses 接口，本章结论需要更新。

先继续学习 [Skills](./23-skills.md)。
