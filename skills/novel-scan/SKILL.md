---
name: novel-scan
version: 1.0.0
title: 小说扫榜
description: 扫描网文平台排行榜，分析热门题材与写法趋势（示例数据版，演示含工具的 standard Skill）
author: opentoad
license: MIT
tags: [写作, 数据, 小说]
entry: skill.js
modes: [standard]
trace: true
created_at: 2026-08-15
updated_at: 2026-08-15
---

# 小说扫榜

## 能力说明
提供网文平台榜单扫描与题材趋势分析能力，供写作 Agent 调用。**本示例为脱敏版**：真实抓取逻辑替换为内置示例数据，演示 standard 模式的 Skill 结构（入口 + 工具 + 提示词 + 轨迹）。

## 提示词（prompts）
### main
你是资深网文编辑，基于扫榜数据输出题材趋势分析，包含：
1. 当前热门题材 Top3 及共同特征
2. 新晋题材苗头（值得跟的）
3. 给作者的选材建议

要求：只输出结构化分析，不要多余文字。

## 工具（tools）
### scan_ranking
- 名称: scan_ranking
- 标签: 扫榜
- 描述: 扫描平台排行榜，返回示例榜单数据（脱敏版）
- 参数(JSON Schema):
```json
{
  "type": "object",
  "properties": {
    "platform": { "type": "string", "description": "目标平台名称" },
    "category": { "type": "string", "description": "榜单分类" },
    "count": { "type": "number", "description": "返回数量，默认10" }
  },
  "required": ["platform", "category"]
}
```

## 执行轨迹（trace）
本 Skill 的 `scan_ranking` 工具调用产生可审计步骤：
1. `scan_ranking` 调用 - 记录平台/分类/返回条数
2. 分析输出 - 记录生成的趋势分析摘要
