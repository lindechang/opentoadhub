# OpenToad Skill 规范（SKILL.md）v0.1

> 版本：v0.1（草案）｜日期：2026-08-15
> 定位：OpenToad Skill 开放规范——跨端可用的 AI 能力声明标准
> 关联：README.md / SKILL.md.schema.json / examples/

---

## 一、总则

SKILL.md 是一个 Skill 的**唯一事实来源**（single source of truth）：机器可读的 frontmatter（元数据）+ 人类可读的正文（能力说明/提示词/工具声明）。

**设计原则（对齐 DeepSeek Harness 对标结论）：**

| 原则 | 含义 |
|---|---|
| **模型中立** | Skill 不声明绑定任何模型厂商；运行方自行路由模型 |
| **seam 缝设计** | 能力声明拆三层：服务定义（接口契约）/ 服务提供者（实现）/ 消费者——换实现不换接口 |
| **模式分级** | `modes` 声明能力复杂度（standard 全功能 / minimal 纯提示词），运行方按场景加载 |
| **可追溯** | `trace` 声明是否产生可审计的执行步骤（对接"能验收才收钱"）|
| **版本语义** | semver，升级必须递增，商店安装时校验 |

---

## 二、目录结构

```
my-skill/
├── SKILL.md        # ★ 规范声明（本文件格式）
├── skill.js        # 入口实现（导出 Skill 对象；纯提示词 Skill 可省略）
├── tools/          # 工具实现（可选拆分）
│   └── my-tool.js
├── prompts/        # 提示词模板（可选，与 SKILL.md prompts 二选一）
└── assets/         # 资源（图标等，可选）
```

---

## 三、SKILL.md 格式

### 3.1 frontmatter（YAML，机器校验）

```yaml
---
name: my-skill              # 唯一 ID：^[a-z0-9][a-z0-9-]*$，仓库内不得重复
version: 1.0.0              # semver
title: 我的技能              # 中文名（商店展示）
description: 技能能力描述（≤120 字，商店与撮合匹配用）
author: opentoad             # 作者/组织
license: MIT                # Skill 内容授权协议
tags: [写作, 工具]           # 分类标签（商店浏览/搜索）
entry: skill.js             # 入口文件（相对 Skill 根目录；纯提示词可省略）
modes: [standard]           # 运行模式：standard | minimal（默认 standard）
trace: false                # 是否产生可审计执行轨迹（默认 false）
requires:                   # 依赖的其他 Skill（可选）
  - novel-scan@1.0.0
created_at: 2026-08-15
updated_at: 2026-08-15
---
```

### 3.2 正文结构

```markdown
# 技能名

## 能力说明
一段话描述这个 Skill 做什么、在什么场景被调用。

## 提示词（prompts）
### main
默认提示词（必选）。你是资深网文编辑，基于扫榜数据输出题材趋势分析…

### 其他提示词
可选，按场景命名。

## 工具（tools）
### tool_name
- 名称: tool_name
- 标签: 工具标签
- 描述: 工具做什么
- 参数(JSON Schema):
```json
{ "type": "object", "properties": { ... }, "required": [...] }
```

## 执行轨迹（trace）
（仅 trace: true 时）描述本 Skill 产生哪些可审计步骤：
1. 步骤名 - 说明
2. ...
```

---

## 四、字段规则

| 字段 | 规则 |
|---|---|
| `name` | `^[a-z0-9][a-z0-9-]*$`；仓库内唯一；改名视为新 Skill |
| `version` | semver（`major.minor.patch`）；商店安装校验，升级递增 |
| `entry` | 相对路径；导出 `Skill` 对象（对齐 SDK types.ts）；纯提示词 Skill 可省略（minimal 模式）|
| `prompts` | `Record<string, string>`；`main` 必选默认提示词；单条 ≤ 32KB |
| `tools` | 每个工具声明 `name/label/description/parameters`（JSON Schema）；工具名建议前缀 Skill 名（`my_skill_tool`）避免冲突；工具数 ≤ 20 |
| `modes` | `standard`（含工具/实现）/ `minimal`（纯提示词，零代码入门）|
| `trace` | 影响运行方是否记录执行步骤（对接执行轨迹系统）|
| `requires` | 依赖声明 `name@version`；运行方按需加载依赖 Skill |
| 大小限制 | 单个 Skill ≤ 10MB（含资源）|

---

## 五、seam 缝设计（接口契约）

Skill 的能力通过 **context 键**暴露给 Agent 宿主，消费者**不直接 import 实现**：

| Service | 契约（接口） | 实现（可换） |
|---|---|---|
| `skill/{name}/main` | 提示词入口 | 默认提示词 / 自定义提示词 |
| `skill/{name}/tool/{tool}` | 工具调用（JSON Schema 校验入参）| 默认实现 / 远程实现 |
| `skill/{name}/trace` | 执行步骤记录（append-only）| 本地日志 / 云端轨迹 |

> 换实现不换接口：例如把"扫榜抓取"从本地换到远程 API，只需替换 provider，消费者零改动。

---

## 六、示例

合法/非法示例见 `examples/`：

- `examples/valid-chapter-analysis/` —— 合法 minimal Skill（纯提示词）
- `examples/valid-novel-scan/` —— 合法 standard Skill（含工具）
- `examples/invalid-1-name/` —— 非法：name 含大写（校验应失败）
- `examples/invalid-2-no-main-prompt/` —— 非法：缺 main 提示词

---

## 七、与 MCP / Agent Skills 的关系

| 标准 | 关系 |
|---|---|
| **MCP**（Model Context Protocol）| Skill 的工具可映射为 MCP 工具；互操作扩展（规划中）|
| **Agent Skills**（Anthropic/OpenAI 类）| 同为 SKILL.md 风格；我们的规范兼容其 frontmatter 子集（规划中）|

> 目标：OpenToad Skill 规范与主流标准互操作，但保留自己的扩展字段（modes/trace/requires）。

---

## 八、版本变更记录

| 版本 | 日期 | 变更 |
|---|---|---|
| v0.1 | 2026-08-15 | 草案：frontmatter + 正文 + seam + modes/trace 引入 |
