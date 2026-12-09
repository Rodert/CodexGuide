---
title: Rules 与 Hooks
description: 区分项目说明、命令规则（Rules）和生命周期 Hooks，含可复制的规则与 Hook 配置示例和信任审查。
---

# Rules 与 Hooks

![三层约束别混淆：项目说明、Rules 与 Hooks 的区别（金渐层猫教授白板图）](/images/learn/29-hooks-ai-a.svg)

Rules 和 Hooks 都是「由程序执行的约束」，和写给 AI 看的说明不同。先分清三层，才不会把一句要求误当成技术保障。

**适合谁 / 前置：** 想让某类命令总是先审批/被禁止（Rules），或想在会话、工具调用等时机自动跑检查脚本（Hooks）的人。两者都偏进阶：先把检查做成能手工运行的命令，再考虑自动化触发。

| 方式 | 作用 | 例子 |
| --- | --- | --- |
| 项目说明 | 告诉 Agent 应怎样工作 | [AGENTS.md](./18-agents-md.md) 要求修改后测试 |
| Rules（命令规则） | 控制哪些命令可在沙盒外运行 | 某命令前缀一律先审批或禁止 |
| Hooks | 在生命周期事件发生时运行脚本 | 工具执行前检查、一轮结束时验证 |

## Rules：给命令前缀定规矩

Rules 控制 Codex 哪些命令可以在沙盒外运行（该功能仍属实验性，可能变化）。在配置层旁的 `rules/` 文件夹里建 `.rules` 文件，例如用户级 `~/.codex/rules/default.rules`；项目级 `<repo>/.codex/rules/` 仅在项目受信任时加载。写进文件的内容示例——`gh pr view` 开头的命令每次先审批：

```text
prefix_rule(
    pattern = ["gh", "pr", "view"],
    decision = "prompt",
    justification = "查看 PR 前先确认",
    match = ["gh pr view 7888"],
    not_match = ["gh pr --repo openai/codex view 7888"],
)
```

- `pattern`：要匹配的命令前缀（逐个参数精确匹配）。
- `decision`：`allow`（沙盒外直接运行，不询问）、`prompt`（每次先审批）、`forbidden`（直接禁止）。多条规则命中时取最严格的。
- `match` / `not_match`：加载时自检的例子，防止规则写错。

保存后重启 Codex 生效。写完先在终端自测（这是终端命令）：

```bash
codex execpolicy check --pretty --rules ~/.codex/rules/default.rules -- gh pr view 7888
```

**预期结果：** 输出 JSON 显示最严格决定（本例应为 `prompt`）和命中的规则。对不上就先改规则，不要直接投入使用。注意 `allow` 是放宽权限：前缀写得越宽，放行的命令越多，新手从 `prompt` 开始。

## Hooks：在事件发生时跑脚本

![Hooks 何时触发：会话开始、工具执行前、工具执行后与一轮结束（金渐层猫思维导图）](/images/learn/29-hooks-ai-b.svg)

Hooks 在会话生命周期节点运行你的脚本或 MCP 工具，例如 `SessionStart`（会话开始）、`PreToolUse`（工具执行前）、`PostToolUse`（工具执行后）、`Stop`（一轮结束）。配置文件放 `~/.codex/hooks.json`（用户级）或受信任项目的 `.codex/hooks.json`，也可以在 `config.toml` 里内联 `[hooks]`；同一层两种写法不要混用。

最小示例（写进 `hooks.json`）：会话开始时跑一个本地脚本。脚本路径换成你自己的，且先手工运行确认它能正常工作：

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup|resume",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/.codex/hooks/session_start.py",
            "statusMessage": "加载会话备注"
          }
        ]
      }
    ]
  }
}
```

## 信任审查：写了不等于会跑


非托管 Hook 运行前必须经你审查并信任：Codex 按 Hook 定义的哈希记录信任，新增或改动后会被标记待审并跳过。在 CLI 输入 `/hooks` 可以查看来源、审查、信任或禁用单个 Hook。项目级 Hook 还要求项目 `.codex/` 层受信任。

多个来源命中的 Hook 都会运行；同一事件的多个命令 Hook 并发启动，一个 Hook 不能阻止另一个启动。所以 Hook 是护栏，不是完整的强制边界。

## 动手顺序与常见问题

1. 先在 AGENTS.md 写清流程，再把重复检查整理成独立命令并手工跑通。例如下载 [JavaScript 练习包](/examples/js-practice.zip)，在该目录终端运行 `npm run check` 和 `npm test`，分清各自检查什么。
2. 命令稳定后，再按上面示例接 Rules 或 Hook，在练习项目验证。
3. **Hook 没触发？** 查：文件位置对不对、项目是否受信任、是否已在 `/hooks` 里信任当前版本、事件名和 `matcher` 是否匹配。
4. 不要把密钥写进脚本，也不要把自动删除或上传作为第一个 Hook 练习。

## 完成检查与下一步

你能区分说明、Rules、Hooks 三层，并能用 `codex execpolicy check` 或 `/hooks` 验证自己写的规则/Hook 是否生效。下一节：[Worktrees](./30-worktrees.md)。

## 参考资料

- [Rules（官方）](https://learn.chatgpt.com/docs/agent-configuration/rules)
- [Hooks（官方）](https://learn.chatgpt.com/codex/hooks)

> 最后核对：2026-12-09。事件与字段以官方文档为准。

## 本章总结

![Rules 与 Hooks本章总结图（金渐层猫）](/images/learn/29-hooks-summary.svg)
