---
title: Git 与 GitHub
description: Git 本地版本管理与 GitHub 远程协作：暂存、提交、分支、推送、PR，以及如何让 Codex 协助而不越界。
---

# Git 与 GitHub

Git 用于记录文件版本，GitHub 是托管仓库和协作的平台。先在本地保存版本，再决定是否上传；二者不是同一个操作。

**适合谁 / 前置：** 已经做出了练习项目、想保存版本并能回退的人。前置：本机装好 Git；要推送到 GitHub 还需要 GitHub 账号。本章命令都在项目目录的终端运行，不是发到 Codex 聊天框。

## 先记住四个词

![Git 四个词：工作区正在编辑、暂存选出改动、提交本地记录、推送上传远程（金渐层猫教授白板图）](/images/learn/31-git-github-ai-a.svg)

| 名称 | 含义 |
| --- | --- |
| 工作区 | 你正在编辑的文件 |
| 暂存 | 选出这次提交要包含的改动 |
| Commit | 在本地记录一次版本 |
| Push | 把本地提交上传到远程仓库 |

## 保存网页练习的第一个版本

在 `codex-first-project` 中打开终端。若它还不是仓库，依次执行：

```bash
git init
git status
git add index.html style.css
git diff --cached
git commit -m "创建个人介绍网页"
```

`git diff --cached` 显示即将提交的内容，提交前看一眼。首次提交若提示缺少姓名和邮箱，只为当前仓库配置（把引号里换成自己的提交身份，再重新提交）：

```bash
git config user.name "你的显示名"
git config user.email "你的提交邮箱"
```

邮箱会写入提交记录；需要保护私人邮箱时，使用 GitHub 账户提供的提交隐私邮箱。这里不用 `--global`，避免顺手改掉其他项目的身份设置。

**预期结果：** 提交成功显示摘要；运行 `git log -1 --oneline` 能看到刚写的说明；`git status` 显示没有遗漏的未提交文件（或只剩你故意不提交的）。

## 分支与 PR

![分支与 PR：main 保持稳定、功能分支做新功能、PR 请人审查、通过后合并（金渐层猫等距微缩图）](/images/learn/31-git-github-ai-b.svg)

Branch（分支）组织不同开发路线：`main` 保持稳定，新功能在功能分支上做。PR（Pull Request，合并请求）把一组提交交给别人审查，审查通过后合并。注意：Push 不等于合并，也不一定等于网站部署完成。

想并行开多个工作目录，见 [Worktrees](./30-worktrees.md)。

## 让 Codex 协助提交

发给 Codex 的示例（明确范围、明确不推送）：

```text
检查当前 Git 状态，说明这次准备提交哪些文件。
只提交本次网页改动，写清提交说明；暂时不要推送。
```

提交前确认没有密钥、环境文件或与本次任务无关的内容。新手先明确文件名，避免不看范围就暂存所有文件；Codex 提交后自己用 `git log -1` 和 `git status` 复核。

## 第一次推送到 GitHub

1. 在自己的 GitHub 账户创建空仓库 `codex-first-project`，选好可见性，不预先生成 README，避免产生另一段初始历史。
2. 在本地先运行 `git remote -v` 检查；仅在没有远程、且确定是这个新练习仓库时添加远程。
3. 把 `YOUR_NAME` 换成你的 GitHub 用户名，再依次执行。现有团队仓库不要照此改分支或远程。

```bash
git branch -M main
git remote add origin https://github.com/YOUR_NAME/codex-first-project.git
git push -u origin main
```

推送需要有效认证，按可信客户端或 GitHub 的提示完成，不把令牌贴到聊天里。若提示远程已存在或历史冲突，先检查原因，不直接强制推送。

**预期结果：** GitHub 仓库页面出现你的文件和提交记录；本地 `git status` 显示分支已与远程同步。

## 常见问题

- **提交了不该提交的文件？** 先停下，不要推送。已推送到公开仓库的密钥要按泄露处理：立即在服务方吊销更换，删提交记录不等于没泄露过。
- **Codex 能直接帮我开 PR 吗？** 本地 Codex 可以在你授权下推送分支；开 PR 需要 GitHub 侧的连接或你手动在网页创建。无论哪种，合并前自己看一遍 diff。
- **推送被拒绝（non-fast-forward）？** 远程有你本地没有的提交。先 `git pull` 同步并处理冲突，不要 `--force` 覆盖别人的工作。

## 完成检查与下一步

`git log -1` 能看到本地提交；推送后远程能看到同一提交；你能区分提交、推送、合并三件事。下一节：[自动化与 CI](./32-automation.md)。

## 参考资料

- [Git 官方文档](https://git-scm.com/book/zh/v2)

> 最后核对：2026-12-09。Git 命令以官方文档为准；GitHub 界面以实际页面为准。

## 本章总结

![Git 与 GitHub本章总结图（金渐层猫）](/images/learn/31-git-github-summary.svg)
