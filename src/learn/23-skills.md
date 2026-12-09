---
title: Skills
description: 把重复工作流程写成可复用的 Skill：结构、存放位置、显式与隐式调用和验收方法。
---

# Skills

![什么该做成技能：一次性要求写提示、长期规范放项目说明、重复流程做成技能（金渐层猫思维导图）](/images/learn/23-skills-ai-a.svg)

Skill 是一份可复用的工作方法：把「这类任务怎么做」写成文件夹里的说明（还可以带脚本、参考资料和模板），以后遇到同类任务，Codex 按这套流程做，不必每次重新解释。

**适合谁 / 前置：** 已经会给 Codex 布置普通任务、发现自己在重复交代同一套步骤的人。先分清三件事：一次性要求写在提示词里；长期项目规范放在 [AGENTS.md](./18-agents-md.md)；可复用的专门流程才做成 Skill。

## 一个 Skill 长什么样

![一个技能文件夹：主说明必填，脚本、参考资料、模板素材可选（金渐层猫科普卡通图）](/images/learn/23-skills-ai-b.svg)

一个 Skill 就是一个文件夹，核心是 `SKILL.md`，文件头必须有 `name` 和 `description` 两个字段：

```text
webpage-check/
├── SKILL.md        # 必填：说明 + 步骤
├── scripts/        # 可选：可执行脚本
├── references/     # 可选：参考文档
└── assets/         # 可选：模板、素材
```

`SKILL.md` 示例（这是要写进文件的内容，不是发给 Codex 的话）：

```markdown
---
name: webpage-check
description: 检查静态网页的内容、链接和窄屏布局；当用户要求验收网页时使用，不用于改设计风格。
---

1. 先读任务要求，列出验收项。
2. 检查 HTML 和 CSS 的引用关系。
3. 如果能预览，检查宽屏和窄屏。
4. 报告问题位置、影响和复现步骤。
5. 没有实际验证的项目单独说明。
```

`description` 很重要：它决定 Codex 会不会在合适的任务里自动想起这个 Skill。写清「什么时候用、什么时候不用」，把触发词放在前面。

## 放在哪里才会被发现

Codex 从几个位置读取 Skill（官方文档列出的主要位置）：

| 范围 | 位置 | 适合 |
| --- | --- | --- |
| 仓库级 | 项目内 `.agents/skills/`（从当前目录到仓库根都会扫） | 团队共享、只对这个项目有用 |
| 用户级 | `~/.agents/skills/` | 个人常用、跨项目 |
| 系统级 | Codex 内置 | 如 `skill-creator`、`skill-installer`，默认启用 |

独立 Skill 可在桌面 App、CLI 和 IDE 扩展中使用；桌面 App 侧边栏有 **Skills** 入口可查看。把文件夹随便放进任意目录不会被发现——放对位置后 Codex 会自动检测变化，没出现就重启 Codex。

## 怎么调用：显式与隐式


- **显式调用**：在 CLI 或 IDE 扩展里输入 `/skills` 选择，或在消息里用 `$技能名` 提及，例如发给 Codex：`$webpage-check 检查这个练习网页`。桌面 App 里用 `@` 选择。
- **隐式调用**：不点名，Codex 根据任务和 `description` 是否匹配自己决定用不用。所以描述写得含糊，触发就不稳定。

Codex 先只看每个 Skill 的名称和描述，决定要用时才加载 `SKILL.md` 全文——这叫渐进式披露，避免一开始就占满上下文。

## 动手练习：做一个自己的 Skill

1. 在练习项目里新建文件夹 `.agents/skills/webpage-check/`，把上面的 `SKILL.md` 内容存进去（用编辑器操作文件，不是发给 Codex）。
2. 新开一个 Codex 对话，输入 `/skills`（CLI/IDE）或在桌面 App 打开侧边栏 **Skills**，确认列表里出现 `webpage-check`。
3. 发给 Codex：`$webpage-check 检查当前练习网页，只报告问题不修改。`
4. 对照五步验收：它是否先列验收项、查了引用、报告了位置、把未验证项单独说明。

**预期结果：** 列表里能看到该 Skill；调用后报告结构与 `SKILL.md` 的步骤对应。只出现 Skill 名称、步骤却对不上，不算成功。

想省事也可以用内置的创建器：在 Codex 里发 `$skill-creator`，它会问你这个 Skill 做什么、何时触发、要不要带脚本（默认只要说明）。安装现成 Skill 用 `$skill-installer 名称`；安装前先读它会执行什么，来源不明的不要装。

## 常见问题

- **列表里没有我的 Skill？** 检查路径是否在 `.agents/skills/`（项目或用户目录）下、`SKILL.md` 文件头是否有 `name` 和 `description`，然后重启 Codex。
- **装了 Skill 却不能用？** Skill 只是方法说明；它依赖的浏览器、文档工具或外部账号要另外满足，装 Skill 不等于装好这些依赖。
- **和插件什么关系？** Skill 是流程本身；要把流程分发给别人安装，通常打包成[插件](./24-plugins.md)。

## 完成检查与下一步

你能说清：Skill 放在哪、怎么显式调用、怎么判断它真的按步骤执行了。下一节：[Plugins](./24-plugins.md)。

## 参考资料

- [Build skills（官方）](https://developers.openai.com/codex/skills/)

> 最后核对：2026-12-09。存放位置、调用方式以官方文档为准。

## 本章总结

![Skills本章总结图（金渐层猫）](/images/learn/23-skills-summary.svg)
