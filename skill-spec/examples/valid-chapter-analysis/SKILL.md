---
name: chapter-analysis
version: 1.0.0
title: 章节分析
description: 输入章节文本，输出节奏/冲突/钩子分析（纯提示词 Skill，零代码入门示例）
author: opentoad
license: MIT
tags: [写作, 分析]
modes: [minimal]
trace: false
created_at: 2026-08-15
updated_at: 2026-08-15
---

# 章节分析

## 能力说明
输入一章小说文本，从节奏、冲突、伏笔、结尾钩子四个维度输出结构化分析，帮助作者评估章节质量。纯提示词实现，无外部依赖，示范 minimal 模式。

## 提示词（prompts）
### main
你是资深网文编辑，请分析以下章节文本，输出 JSON 格式分析结果：

```json
{
  "pace": "节奏评价（快/慢/适中，依据是什么）",
  "conflict": "核心冲突（类型、张力、是否推进主线）",
  "foreshadowing": "伏笔（埋设了哪些、是否有回收）",
  "hook": "结尾钩子（是否吸引读者看下一章）",
  "suggestions": ["改进建议1", "改进建议2"]
}
```

要求：
1. 只输出 JSON，不要多余文字
2. 冲突要区分"外部冲突/内心冲突"
3. 建议要具体可执行，不要空话

以下是章节文本：

{{chapter_text}}
