---
title: Codex CLI
description: 在终端中安装、启动 Codex CLI，进入项目目录完成第一个可验证任务，并分清终端命令与发给 Codex 的话。
---

# Codex CLI

## 适合谁 / 前置

适合愿意打开终端、在本地项目目录里工作，或以后想把 Codex 用进脚本的读者。前置只有三样：一个终端、一个练习目录或 Git 项目、能正常登录的 Codex 账号（或按官方说明准备的 API 密钥方式）。第一次不要拿最重要的生产项目练手，先用空目录或可回退的练习仓库。

## CLI 是什么

CLI 是在终端里使用 Codex 的方式：你进入一个项目目录，启动 `codex`，用自然语言说明任务，它在本地读取文件、做修改、运行你机器上已有的工具，你再检查改动和命令输出。它和桌面 App、VS Code 扩展是不同入口，安全习惯相同：确认目录、讲清范围、理解权限、检查结果。

![金渐层猫在微缩终端旁工作：进入项目目录、说明任务、本地改文件、检查结果](/images/learn/14-cli-ai-a.svg)

<!-- MEDIA: screenshot | file: images/learn/14-cli-first-screen.png | capture: 终端中进入一个示例项目并启动 Codex 的初始界面，隐藏真实用户名、路径和仓库信息 -->

## 第一步：安装（在终端输入）

安装方式以 [Codex CLI 官方说明](https://developers.openai.com/codex/cli/) 为准，按系统只选一种，不要几种叠着装。官方提供的常见方式包括：

macOS / Linux 官方安装器（在终端输入）：

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

Windows 在 PowerShell 中输入：

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

已经在用 npm 或 Homebrew 的人也可以选其一（在终端输入）：

```bash
npm install -g @openai/codex
```

```bash
brew install --cask codex
```

注意 npm 包名是 `@openai/codex`，不要装成无作用域的同名包。装完关掉终端再重新打开，验证（在终端输入）：

```bash
codex --version
codex --help
```

**预期结果：** 第一条打印版本号，第二条列出当前版本支持的命令。若提示找不到命令，先不要反复重装，见文末常见问题。

## 第二步：进入项目目录并启动（在终端输入）

工作目录是最重要的边界：目录不对，后面的读写和命令范围就跟着不对。先用 `cd` 进入练习目录，再启动（在终端输入，每行回车一次）：

```bash
cd codex-first-project
codex
```

上面的 `cd` 假设终端当前就在练习目录的上一级；位置不同就换成实际路径，路径有空格时用英文双引号包住完整路径。`cd` 报错说明还没进入目录，先核对真实路径，不要在报错后直接启动 `codex`，否则可能在错误位置工作。首次启动按界面提示完成登录。

Windows 可从开始菜单打开终端或 PowerShell，macOS 可搜索「终端」。

## 第三步：发第一个小任务（发给 Codex，不是终端命令）

启动后，你输入的是给 Codex 的话，不是终端命令。先发一条只读请求验证目录和理解：

```text
列出当前目录的主要文件，说明它们的关系，暂时不要修改任何文件。
```

**预期结果：** 若你已完成前面的网页练习，它应读到 `index.html` 和 `style.css` 并说明引用关系；若它提到的文件与文件管理器里看到的对不上，先停下来核对目录，不要继续下修改指令。

确认无误后，再发一个能验证的小修改：

```text
只把页面标题改为「小王的主页」，保留其他内容。改完告诉我改了哪个文件、你如何验证。
```


## 第四步：检查改动（完成检查）

「Codex 说完成」不等于真的完成，逐项确认：

![金渐层猫拿放大镜检查清单：看改动文件、刷新看预览、对照差异、运行测试](/images/learn/14-cli-ai-b.svg)

- [ ] 它的总结里，修改文件只有预期那一个（本例为 `index.html`）。
- [ ] 回浏览器重新打开或刷新 `index.html`，标题确实变了，其他内容没丢。
- [ ] 代码项目再看 Git Diff，并运行项目自己的测试或预览命令。
- [ ] 它没说清验证方式时，追问「你实际运行了什么检查，结果是什么」。

<!-- MEDIA: screenshot | file: images/learn/14-cli-task-result.png | capture: CLI 完成一个小任务后的结果摘要，展示已修改文件与下一步验证提示 -->

## 桌面 App、CLI 和 VS Code 怎么选

| 入口 | 更适合 |
| --- | --- |
| 桌面 App | 第一次体验、低代码任务 |
| CLI | 终端与本地仓库工作、脚本和自动化 |
| VS Code | 长时间在编辑器里读代码、看 Diff |

## 常见问题

**命令找不到怎么办？** 先重开终端再试 `codex --version`；仍不行，查看 [CLI 问题](./51-cli.md)，确认安装方式、终端重启和系统路径设置，不要几种安装方式叠着装。

**输入 cd 后就报错怎么办？** 说明路径不对。先在文件管理器里确认练习目录的真实位置，再重新 `cd`；不要跳过这步直接启动。

**想中断或退出怎么办？** 先看界面给出的退出提示；需要中断正在运行的交互时可尝试 `Ctrl+C`，然后确认已回到普通终端提示符，再检查文件是否被改了一半。

**能在真实项目中直接用吗？** 可以，但先查看 Git 状态、明确本次范围，提交或发布前自行验证；权限相关先读 [权限与安全](./10-permissions.md)。

## 下一步

继续阅读：[VS Code 中使用 Codex](./15-vscode.md)。

## 参考资料

- [Codex CLI 官方说明](https://developers.openai.com/codex/cli/)
- [OpenAI Codex 文档](https://developers.openai.com/codex/)

> 最后核对：2026-12-09。安装方式与命令以官方 CLI 说明为准；界面文案可能随版本变化。

## 本章总结

![Codex CLI本章总结图（金渐层猫）](/images/learn/14-cli-summary.svg)
