---
title: DeepSeek 与第三方模型
description: 判断第三方模型能否接入 Codex 的关键是 Responses API 协议，并说明 DeepSeek 官方接口的现状与可行路径。
---

# DeepSeek 与第三方模型

![接入先看协议：只支持一种协议，聊天兼容不等于能接入（金渐层猫教授白板图）](/images/learn/22-third-party-models-ai-a.svg)

## 适合谁 / 前置

适合想把 DeepSeek 或其他第三方模型接进 Codex 的读者。前置：先读完 [config.toml](./19-config-toml.md)，理解 provider、`base_url` 与 `env_key`。初次跟练的新手可以跳过本章，先用已经能正常工作的入口完成练习，不要为了换模型打乱入门节奏。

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

![三条可行路径：选对协议的服务、加协议转换层、用本地模型（金渐层猫等距微缩图）](/images/learn/22-third-party-models-ai-b.svg)

## 接入前自查（完成检查）

- [ ] 服务商文档明确写了 Responses API（不是只写「OpenAI 兼容」）。
- [ ] 已确认流式输出与工具调用可用，并先在独立练习环境跑通一个只读小任务，再试一个小修改。
- [ ] 密钥只放在环境变量里，配置写在用户级 `~/.codex/config.toml`，没有提交到仓库。
- [ ] 已确认数据会发给谁、如何计费；公司或客户项目另行取得许可。

**预期结果：** 练习环境里能完成「只读解释 + 小修改 + 说明验证」全流程，才算接入可用；只能聊天、不能调用文件工具的，不算完整接入。

## 安全提醒

- 第三方接入会把你的代码上下文发给该服务商，先确认其数据政策，不要把公司或客户项目直接接过去。
- 密钥只放环境变量；不要把含密钥的配置提交到仓库。
- 初次跟练继续使用已经能正常工作的入口即可，不要为了换模型打乱入门练习。

## 常见问题

**把 DeepSeek 的 base_url 和密钥填进 config.toml 为什么报错？** 因为协议对不上：Codex 发 Responses 格式请求，DeepSeek 官方接口是 Chat Completions / Anthropic 格式。改地址和密钥解决不了协议差异，需要 Responses 接口的服务商或协议转换层。

**某中转服务说「支持 Codex」，可以直接用吗？** 先按上面的自查清单核对：协议、工具调用、数据去向、计费，并在练习环境验证。宣传语不能代替验证。

**本地模型效果不好是配置错了吗？** 不一定。本地模型效果取决于本机硬件和所选模型；先用只读小任务判断它是否适合你的任务，再决定是否投入。

## 参考资料

- [DeepSeek API 文档：首次调用（官方）](https://platform.deepseek.com/api-docs/function_calling)
- [Codex 高级配置：自定义 provider（官方）](https://learn.chatgpt.com/codex/config-file/config-advanced)
- [Codex 配置参考（官方）](https://learn.chatgpt.com/codex/config-file/config-reference)

> 最后核对：2026-12-09。DeepSeek 接口形态以其官方文档为准；若官方后续增加 Responses 接口，本章结论需要更新。

## 下一步

继续学习 [Skills](./23-skills.md)。

## 本章总结

![DeepSeek 与第三方模型本章总结图（金渐层猫）](/images/learn/22-third-party-models-summary.svg)
