---
title: config.toml
---

# config.toml

![config.toml 配置层与优先级示意图](/images/learn/19-config-toml.svg)

`config.toml` 是 Codex 的本地配置文件，用来设置默认模型、模型服务商（provider）、审批与沙盒等选项。CLI 和 IDE 扩展共用同一套配置层。

如果你只是想让 Codex 遵守项目风格、使用指定测试命令，先完成 [AGENTS.md](./18-agents-md.md)，不必为此修改工具配置。确实需要调整设置时，备份原文件，一次只改一项，不要直接用网上整份配置覆盖自己的设置。

## 配置文件放在哪里

| 位置 | 作用范围 |
| --- | --- |
| `~/.codex/config.toml` | 用户级配置，你的个人默认值（Windows 为用户目录下的 `.codex\config.toml`） |
| 项目内 `.codex/config.toml` | 项目级覆盖，只对该项目（及子目录）生效 |

项目级配置只有在你**信任该项目**时才会被加载；标记为不信任的项目会跳过项目内 `.codex/` 层（包括配置、hooks 和 rules），用户级配置仍正常加载。

## 优先级

同一个字段在多处出现时，按以下顺序取值（靠前优先）：

1. 命令行参数与 `--config` 覆盖
2. 项目 `.codex/config.toml`（从项目根到当前目录，离当前目录越近越优先；仅限受信任项目）
3. `--profile` 选中的 profile 文件（`~/.codex/<名称>.config.toml`）
4. 用户配置 `~/.codex/config.toml`
5. 云端下发的工作区默认配置（如有）
6. 系统配置（如 Unix 的 `/etc/codex/config.toml`）
7. 内置默认值

## 常用字段

```toml
# 默认模型（填你账号可用的模型名）
model = "gpt-6.1-sol"

# 推理强度
model_reasoning_effort = "medium"

# 审批策略：执行命令前何时暂停询问
approval_policy = "on-request"

# 沙盒级别：命令可访问的文件与网络范围
sandbox_mode = "workspace-write"
```

- `model`：默认模型，必须是你登录账号或工作区实际可用的模型。
- `approval_policy`、`sandbox_mode`：与权限安全直接相关，新手不要照抄放开权限的写法，原理见 [权限与安全](./10-permissions.md) 和 [沙盒与审批](./27-sandbox.md)。
- `[features]` 表可开关可选功能，省略即用默认值；不确定用途时不要乱开。

## 模型服务商：model_provider 与 model_providers

默认使用内置的 OpenAI 服务商。需要接入其他服务时，在**用户级**配置里定义 provider，再用 `model_provider` 指向它：

```toml
model = "服务商提供的模型名"
model_provider = "my-provider"

[model_providers.my-provider]
name = "My Provider"
base_url = "https://example.com/v1"
env_key = "MY_PROVIDER_API_KEY"
wire_api = "responses"
```

- `model_providers.<id>`：自定义服务商定义，`<id>` 自己起名；`openai`、`ollama`、`lmstudio` 等是内置保留名，不要重定义。
- `base_url`：服务商的 API 地址。
- `env_key`：填写**环境变量的名字**，不是密钥本身。密钥放在环境变量里，不要把真实密钥写死在配置文件中，更不要提交到 Git 仓库。
- `wire_api`：协议类型，目前只支持 `"responses"`，即服务商必须提供 OpenAI Responses API 兼容接口；只提供 Chat Completions 接口的服务不能直接这样接入，详见 [DeepSeek 与第三方模型](./22-third-party-models.md)。

注意：`model_provider`、`model_providers`、`openai_base_url` 等涉及凭据去向的字段，写在项目级 `.codex/config.toml` 里会被忽略并给出警告——这是为了防止克隆下来的仓库悄悄把你的请求改道到别的服务。provider 相关设置只能写在用户级配置里。

## openai_base_url：只换地址不换服务商

如果仍用 OpenAI 的模型，只是要经过代理、路由器或特定区域入口，不需要新建 provider，改内置服务商的地址即可：

```toml
openai_base_url = "https://us.api.openai.com/v1"
```

## 修改习惯

- 改之前先备份原文件；一次只改一项，改完重新启动 Codex 验证。
- 顶层字段写在第一个 `[表]` 之前；TOML 中表头之后的内容都属于该表。
- 临时试一个值可用 `codex --config 字段=值` 覆盖，不必改文件。
- 字段全集以官方配置参考为准，网上的旧配置可能包含已不支持的写法。

## 参考资料

- [Codex 配置基础（官方）](https://developers.openai.com/codex/local-config)
- [Codex 高级配置（官方）](https://learn.chatgpt.com/codex/config-file/config-advanced)
- [Codex 配置参考（官方）](https://learn.chatgpt.com/codex/config-file/config-reference)

> 最后核对：2026-12-09。字段与优先级以官方配置参考为准。

可先继续阅读 [上下文与记忆](./20-context-memory.md)。
