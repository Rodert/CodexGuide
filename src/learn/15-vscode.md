---
title: VS Code 中使用 Codex
description: 安装官方 Codex IDE 扩展，在 VS Code 中打开项目文件夹，用打开的文件与选中代码作上下文完成一次小修改并查看 Diff。
---

# VS Code 中使用 Codex

![在 VS Code 里用 Codex（金渐层猫讲解图）](/images/learn/15-vscode.svg)

## 适合谁 / 前置

适合主要在 VS Code 里读代码、改代码，希望文件、对话和改动对比都在同一窗口的读者。前置：已安装 VS Code、能登录的 Codex 账号、一个练习项目文件夹。第一次不要选最复杂的生产项目。

## 为什么在编辑器里使用

VS Code 的优势是上下文就在手边：打开的文件、选中的代码可以直接进入对话，改动能在代码旁边以 Diff 形式审查，不必在终端、文件管理器和浏览器之间来回切换。任务变大时，也可以从编辑器把工作交给云端（见下一章），本地先做快速迭代。

![编辑器里给 Codex 的上下文（金渐层猫讲解图）](/images/learn/15-vscode-context.svg)

<!-- MEDIA: screenshot | file: images/learn/15-vscode-codex-panel.png | capture: VS Code 中的 Codex 入口或对话面板，隐藏真实仓库、文件内容和账号信息 -->

## 第一步：安装官方扩展（在 VS Code 里操作）

1. 打开 VS Code 左侧的「扩展」视图，搜索 Codex。
2. 只选发布者为 **OpenAI** 的那一项；扩展市场里有同名仿冒品，安装前核对发布者。官方扩展标识为 `openai.chatgpt`，也可在 VS Code 快速打开（`Ctrl+P` / `Cmd+P`）中输入 `ext install openai.chatgpt` 安装。
3. 点击安装，装完按面板提示登录（用你的 ChatGPT 账号或 API 密钥方式，以界面提供的选项为准）。
4. 若侧边栏没出现 Codex 入口，重启编辑器再看；仍没有，见文末常见问题。

支持的编辑器与入口以 [Codex IDE 官方说明](https://developers.openai.com/codex/ide/) 为准，不要照搬旧教程的界面位置。

**预期结果：** 能打开 Codex 对话面板并完成登录。装不上或登不上时先停在这里排查，不要跳过登录直接找「免登录用法」。

## 第二步：打开文件夹，而不是孤立文件

1. 在 VS Code 选择「打开文件夹」，打开练习项目 `codex-first-project`。
2. 在左侧文件列表点开 `index.html`，确认是自己的网页。

只打开单个文件时，Codex 看不到项目里其他文件的关系，容易答错。打开文件夹后，工作目录就是这个项目，范围清楚。

## 第三步：先只读，再小改（发给 Codex）

在 Codex 面板的输入区先发送只读请求：

```text
解释当前 index.html 如何引用 style.css，暂时不要改文件。
```

**预期结果：** 它能正确说出 `index.html` 引用了 `style.css`、样式作用在哪些元素上。若它提到的文件不存在或对不上，先核对打开的文件夹是不是选错了。

确认上下文正确后，再发小修改，并写明范围：

```text
只把联系按钮的颜色改为深蓝色，保留文字和链接，不要修改其他文件。改完说明改了哪几行。
```

只想讨论一段代码时，先在编辑器里选中那段，再在任务里写「只处理当前选中的部分，不要修改其他文件」。范围越明确，后续检查越简单。


## 第四步：看 Diff 并预览（完成检查）

<!-- MEDIA: screenshot | file: images/learn/15-vscode-diff.png | capture: VS Code 中查看修改 Diff 的界面，展示接受前检查改动的动作 -->

- [ ] Diff 里只有预期文件、预期几行变化，没有顺带改别处。
- [ ] 保存后在浏览器重新打开或刷新 `index.html`，按钮颜色确实变了，链接还能点。
- [ ] 若面板只给了建议文字、文件没变，先找界面上的应用修改入口；不能确认时直接问「是否已保存到文件」，不要把建议当成交付结果。
- [ ] 代码项目再运行项目自己的测试或预览，确认没改坏。

## 与 CLI 怎么配合

编辑器适合阅读、定位和看 Diff；CLI 适合终端命令、脚本和自动化。两者共用同一套本地配置（见 [config.toml](./19-config-toml.md)），不必二选一，按当前工作位置切换即可。注意不要让两个入口同时改同一批文件，以免互相覆盖。

## 常见问题

**扩展没有显示或无法登录怎么办？** 先确认装的是 OpenAI 发布的扩展、已重启编辑器、登录的是有 Codex 权限的账号；再阅读 [VS Code 问题](./52-vscode.md)。

**它改了不该改的文件怎么办？** 先不要接受或保存，先看 Diff 确认范围；已保存的用 Git Diff 核对并回退该文件，然后在新任务里把「只改哪个文件」写得更明确。

**选中了代码，它却讨论整个文件怎么办？** 在任务开头重申「只处理当前选中的部分」；仍跑偏就新建对话，只带选中范围和目标重新开始。

## 下一步

继续阅读：[Codex Cloud](./16-cloud.md)。

## 参考资料

- [Codex IDE 官方说明](https://developers.openai.com/codex/ide/)
- [OpenAI Codex 文档](https://developers.openai.com/codex/)

> 最后核对：2026-12-09。扩展入口与支持范围以官方 IDE 说明为准；界面位置可能随版本变化。

## 本章总结

![VS Code 中使用 Codex本章总结图（金渐层猫）](/images/learn/15-vscode-summary.svg)
