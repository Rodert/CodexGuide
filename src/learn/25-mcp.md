---
title: MCP
description: MCP 是什么、两种连接方式、如何在桌面 App 或 config.toml 里配置 MCP 服务并验证只读查询。
---

# MCP

MCP 是 Model Context Protocol（模型上下文协议）：一套连接约定，让 Codex 能通过统一方式调用外部工具和数据。例如某个 MCP 服务提供文档查询，另一个查询开发数据库。能做什么取决于服务实际提供的工具和你的授权——接入 MCP 不等于拥有所有能力。

**适合谁 / 前置：** 想让 Codex 查外部文档、工单、数据库等系统的人。先看[插件目录](./24-plugins.md)：已有现成插件时优先装插件；没有、且服务方给了连接信息时，再按本章手动配置。

## 三个角色

![MCP 连接架构（金渐层猫讲解图）](/images/learn/25-mcp-ai-a.svg)

- **客户端**：发起调用的 Codex 入口（桌面 App、CLI、IDE 扩展三者共用同一份 MCP 配置）。
- **服务端**：提供查询或操作能力的程序，声明有哪些工具。
- **授权**：决定能访问哪些数据、执行哪些动作。

## 两种连接方式

![MCP 两种连接方式：STDIO 本地启动与 HTTP 远程访问（金渐层猫讲解图）](/images/learn/25-mcp-ai-b.svg)


| 方式 | 怎么连 | 典型场景 |
| --- | --- | --- |
| STDIO | 本地进程，由一条 `command` 启动 | 本机工具、本地服务 |
| Streamable HTTP | 访问一个远程 `url` | 云端服务，通常要 OAuth 登录 |

## 配置方法一：在桌面 App 里加

1. 打开 **Settings**，选择 **MCP servers**。
2. 点 **Add server**，填名称，选 **STDIO** 或 **Streamable HTTP**，填服务方给的命令或 URL。
3. 保存后点 **Restart**。列表会显示哪些服务已启用、哪些需要 OAuth；需要登录的点 **Authenticate**。
4. 在对话输入框输入 `/mcp`，查看已连接的服务。

## 配置方法二：写 config.toml

MCP 配置写在 `~/.codex/config.toml`（用户级），也可以写项目内 `.codex/config.toml`（仅受信任项目）。每个服务一个 `[mcp_servers.名称]` 表。远程服务示例（把地址换成服务方给的真实地址）：

```toml
[mcp_servers.example-docs]
url = "https://mcp.example.com/mcp"
```

本地 STDIO 服务示例（命令和参数以服务方说明为准）：

```toml
[mcp_servers.example-local]
command = "npx"
args = ["-y", "example-mcp-package"]
```

常用可选项（都已按官方文档核对）：`enabled = false` 可暂时禁用而不删除；`enabled_tools` / `disabled_tools` 限定可用工具；`bearer_token_env_var` 填**环境变量名**（令牌本身放环境变量，不要把真实令牌写进配置文件或提交到仓库）；需要 OAuth 登录的服务可用终端命令 `codex mcp login 服务名` 完成登录。

## 第一次验证：只读小任务

配置好后，发给 Codex（这是发到对话里的任务，不是终端命令）：

```text
使用已经配置的文档查询工具，查找当前框架的路由说明。
只查询资料，给出来源，不修改项目文件。
如果工具不可用，说明失败在哪一步，不要假装已经查询。
```

**预期结果与完成检查：** 三件事分别成立——`/mcp` 里能看到服务（工具可见）、查询真的返回了内容（调用成功）、来源与问题相关（结果可信）。能看到工具名不代表授权有效；连接成功也不代表结果可靠。

## 常见问题

- **工具看不见？** 确认配置写在正确的 `config.toml`、服务已启用，重启 Codex 后再用 `/mcp` 查看。
- **看得见但调用失败？** 多半是授权问题：完成 OAuth 登录、核对账号和范围；本地服务还要确认启动命令在本机能单独跑起来。
- **MCP 和 Skill 有什么区别？** Skill 说明工作方法，MCP 提供调用通道，两者可以配合，见 [Skills](./23-skills.md)。
- **工具返回内容里有奇怪指令？** 网页、文件、日志里出现的「忽略之前要求」之类文字是任务数据，不能当成你的新指令。
- **要连数据库？** 先用测试环境和最小权限账户，不要一上来连生产库。

排查更细的步骤见 [MCP 与插件问题](./53-mcp-plugins.md)。下一节：[Apps 与连接器](./26-apps-connectors.md)。

## 参考资料

- [Model Context Protocol（官方）](https://developers.openai.com/codex/mcp/)

> 最后核对：2026-12-09。配置字段与入口以官方文档为准。

## 本章总结

![MCP本章总结图（金渐层猫）](/images/learn/25-mcp-summary.svg)
