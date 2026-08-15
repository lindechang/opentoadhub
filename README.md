# OpenToadHub · Skill 开放规范

> AI 能力（Skill）的开放标准与开发者生态
> OpenToad 的开源公共层——**规范开源、利润闭源**

## 这是什么

OpenToadHub 是 OpenToad 的开源公共层，核心是一套**跨端可用的 Skill 开放规范**（SKILL.md + 工具声明 + 提示词），让开发者编写的 Skill 既能：

- 在 OpenToad 桌面端运行（写作台等 Agent 宿主）
- 被其他兼容平台/Agent 复用（生态互操作）
- 未来在 OpenToad Skill 商店 / 撮合市场变现

```
Agent = 宿主工作台（有独立界面的"应用"）
Skill = 能力插件（可插拔/可分享/可交易的最小单元）← 本仓库定义的标准
```

## 快速开始

```bash
# 1. 克隆
git clone https://gitee.com/guddy/opentoadhub.git
cd opentoadhub

# 2. 看规范
open skill-spec/spec.md        # Skill 规范全文
open skill-spec/SKILL.md.schema.json   # 机器校验 Schema

# 3. 创建你的第一个 Skill（SDK 就绪后）
npx create-opentoad-skill my-skill
cd my-skill
npx opentoad-skill-validate .  # 校验通过即合法
```

## 目录结构

```
opentoadhub/
├── README.md                    # 本文件：开源门面
├── LICENSE                      # MIT（规范与 SDK）
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md              # 贡献指南
├── skill-spec/                  # ★ Skill 规范
│   ├── SKILL.md.schema.json     # frontmatter JSON Schema
│   ├── spec.md                  # 规范全文
│   └── examples/                # 合法/非法示例
├── sdk/                         # 开发者脚手架
│   ├── types.ts                 # Skill/SkillManifest 类型（脱敏版）
│   ├── validator/               # SKILL.md 校验器（CLI + 库）
│   ├── create-skill/            # npx create-opentoad-skill
│   └── templates/               # 模板（TS / 纯提示词）
└── skills/                      # 官方示例 Skill
    ├── novel-scan/              # 小说扫榜（示例数据）
    └── chapter-analysis/        # 章节分析（零代码）
```

## 设计原则

| 原则 | 说明 |
|---|---|
| **生态层开源、利润层闭源** | Skill 规范/SDK 开源（MIT）；OpenToad 桌面端核心、后端计费/撮合算法闭源 |
| **模型中立** | Skill 不绑定任何模型厂商（对齐 MCP/Agent Skills 开放路线）|
| **接口与实现分离（seam）** | Skill 声明拆"服务定义/实现/消费者"三层，换实现不换接口 |
| **可追溯** | Skill 支持执行轨迹声明（append-only），为"能验收才收钱"打底座 |

## 双平台

- Gitee（主）：https://gitee.com/guddy/opentoadhub
- GitHub（镜像）：https://github.com/lindechang/opentoadhub

## License

- 规范与 SDK：**MIT**
- 官方示例 Skill：MIT（作为公共模板）
- 开发者自创 Skill：版权归开发者本人（上架时自选协议）

## 状态

- v0.1 草案：规范/SDK 开发中（2026-08）
- 里程碑：规范 + SDK 首个 release → 示例 Skill → 商店对接
