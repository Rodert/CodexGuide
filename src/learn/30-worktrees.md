---
title: Worktrees
description: 用 Git worktree 在同一仓库并行多个工作目录：在桌面 App 里创建、交接，以及手动命令和清理方法。
---

# Worktrees

![一个仓库、多个目录并行工作（金渐层猫等距微缩图）](/images/learn/30-worktrees-ai-a.svg)

Git worktree 让同一个仓库拥有多个工作目录。例如一个目录修 Bug，另一个目录尝试新布局，各自处于不同分支，不必反复切换同一个目录。Codex 用它让多个对话在同一项目里并行工作、互不干扰。

**适合谁 / 前置：** 项目已经是 Git 仓库（有提交），想并行尝试或让后台任务不打扰主目录的人。还不熟悉 Git，先读 [Git 与 GitHub](./31-git-github.md)；普通空文件夹不能用 worktree。

## 概念：Local、Worktree、Handoff

![Local 与 Worktree 交接：Handoff 连代码一起移动（金渐层猫科普卡通图）](/images/learn/30-worktrees-ai-b.svg)

- **Local**：你原来的仓库目录，相当于前台。
- **Worktree**：从 Local 派生的第二个工作目录，文件是独立副本，但与原仓库共享提交、分支等元数据，相当于后台。
- **Handoff（交接）**：把对话连同代码在 Local 与 Worktree 之间移动，Git 操作由 Codex 处理。

注意 Git 的限制：同一分支同一时间只能在一个目录检出。所以 worktree 默认处于 detached HEAD 状态（不占分支），避免到处抢分支。

## 方法一：在桌面 App 里用（推荐新手）


1. 新建对话时，在输入框下方选择 **Worktree**。
2. 选择起始分支（`main`、功能分支，或带未提交改动的当前分支）。
3. 发送任务，Codex 创建 worktree 并在其中工作。
4. 做完后二选一：点对话头部的 **Create branch here** 把成果变成一个分支（之后可提交、推送、开 PR）；或点 **Hand off** 把对话交回 Local，在你熟悉的目录里继续检查。

Codex 托管的 worktree 默认建在 `$CODEX_HOME/worktrees`，可在 **Settings > Worktrees** 改位置。它们有自动清理（默认保留最近 15 个，归档对话或超限时删除，删除前存快照可恢复），重要成果及时建分支或交回 Local，不要长期只放在托管 worktree 里。

## 方法二：手动命令创建

在仓库根目录的终端执行（这是终端命令，不是发给 Codex）：

```bash
git status --short
git worktree add -b codex/layout-practice ../codex-layout-practice
git worktree list
```

`-b` 后是新分支名，最后是新目录路径（放在仓库旁边，不是嵌套在仓库里）。同名分支或目录已存在时先检查，不要为重试直接删除。之后在 Codex 中选择新目录，确认目录和分支再布置任务。

**预期结果：** `git worktree list` 列出原目录和新目录；在新目录只改页面标题，两个目录的 `index.html` 标题不同、互不影响。若新目录缺原网页，先确认创建时所在的提交是否包含该网页，不要从其他目录盲目覆盖。

## 它隔离什么，不隔离什么

文件改动分开，但仍是同一个仓库：未提交改动不会自动复制到新 worktree（App 里选带改动的分支为起点时除外）；依赖、环境文件、本地服务可能要单独准备。worktree 不是虚拟机，也不是安全沙盒，两个目录仍可能连同一个数据库或外部服务。

## 用完如何整理

手动创建的：先保存需要的提交，确认没有要保留的未提交内容，再从另一个目录执行：

```bash
git worktree remove ../codex-layout-practice
git worktree list
```

提示目录不干净时先处理未保存内容，不要直接加强制参数。删除 worktree 不等于删除对应分支。

## 常见问题

- **分支检出报错 `already used by worktree`？** 该分支已在另一个目录检出。用 Handoff 移动对话，或先在那边切到别的分支。
- **新目录缺 `.env` 等本地文件？** 被 Git 忽略的文件默认不复制。App 托管 worktree 可在仓库根放 `.worktreeinclude` 列出要复制的忽略文件——但含密钥的文件复制前先想清楚。

## 完成检查与下一步

你能在 App 或终端创建一个 worktree 并行工作，并把成果交回 Local 或建成分支。下一节：[Git 与 GitHub](./31-git-github.md)。

## 参考资料

- [Worktrees（官方）](https://learn.chatgpt.com/docs/environments/git-worktrees?ref=aitoolsclub.com)
- [Git worktree（Git 官方）](https://git-scm.com/docs/git-worktree)

> 最后核对：2026-12-09。App 行为以官方文档为准。

## 本章总结

![Worktrees本章总结图（金渐层猫）](/images/learn/30-worktrees-summary.svg)
