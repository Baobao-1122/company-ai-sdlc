# Agent 能力包

> **状态：** 第 2 步已迁入旧细则（各包 `reference/`）。未启用；过渡期以现行 `.cursor/rules/`、`.cursor/skills/sdlc-*` 为准
> **设计：** [docs/agent-architecture.md](../docs/agent-architecture.md) · **资产库：** [docs/asset-library.md](../docs/asset-library.md) · **旧规则覆盖表：** [docs/ai-native-migration-coverage.md](../docs/ai-native-migration-coverage.md)

每个 Agent 一个能力包。能力包回答“这个环节**怎么做**”，是该 Agent 随项目变强的唯一载体；Cursor 的 `.cursor/agents/*.md` 与 `.cursor/skills/*/SKILL.md` 只做薄入口，指向这里。

## Agent 一览

| 目录 | Agent | 运行形式 | 产出交接文件 | 第 2 步已迁入 |
|---|---|---|---|---|
| [orchestrator](orchestrator/) | 编排 | 主对话 | `route.md` | `sdlc-workflow.mdc`、`sdlc-task-state`、`human-checkpoints.md`、`decision-rubrics.md`、`agent-active-guidance.md`、`task-state.md` |
| [requirements](requirements/) | 需求 | 主对话 | `requirements.md` | `sdlc-requirements`、`stages/01`、`docs/product-templates/` |
| [interaction](interaction/) | 交互设计 | 主对话出方案，子 Agent 检查 | `interaction.md` | 新建 |
| [visual](visual/) | 视觉设计 | 子 Agent | `visual.md` | 新建；Skill `frontend-design`（第 2b 步入库） |
| [architecture](architecture/) | 架构 | 主对话出方案，子 Agent 审查 | `architecture.md`、`tasks.md` | `sdlc-design`、`sdlc-architecture`、`stages/02`、`tech-stack-selection.md`；乙：数据分层 |
| [development](development/) | 研发 | 用执行时子 Agent；用强时默认主对话 | 代码、migration、文档同步 | `sdlc-implement`、`stages/03`、`general-principles.mdc`、`docs-sync.mdc` |
| [test](test/) | 测试 | 子 Agent，与研发分开 | `test-plan.md` | `sdlc-verify`、`stages/04`、`code-review.md` §10；甲：E2E；乙、丙：文档期清单 |
| [review-release](review-release/) | 审查与发布 | 子 Agent 审查，主对话汇总 | `review.md`、PR | `sdlc-review`、`sdlc-pr-review`、`stages/05`、`code-review.md`、`pr-review.md`、`commit-rules-audit.md`；甲：发布分支卫生；乙：合并前清单 |
| [retrospective](retrospective/) | 复盘 | 只读子 Agent，按项目阶段触发 | 复盘报告（`.sdlc/retros/`） | 新建 |

交互与视觉的能力包分开维护；起步时可由同一个“产品设计”运行实例加载两个能力包。

## 能力包统一结构

```
agents/<agent>/
├── AGENT.md      # 职责、不做什么、工作步骤、检查、人工检查点；控制在约 150 行
├── contract.md   # 读入、产出、完成标准、交给谁
├── reference/    # 细则：判据表、输出格式、审查模板等；AGENT.md 在对应步骤指向，按需读
├── lessons.md    # 经验记录：每条有来源、日期、状态
├── evals.md      # 评测任务：改本能力包前回放
└── templates/    # 本 Agent 负责的交接文件模板（研发 Agent 无）
```

机器检查脚本建成后放 `checks/`；在此之前，检查项列在各 `AGENT.md` 的“检查”表。

## 写作约定

各层只写自己该写的内容。一条规则只在负责文件里写全；其他地方只写「何时读 + 去哪读」，不重述正文。

| 层 | 写什么 | 不写什么 |
|---|---|---|
| 一直生效的 Rule | 红线正文，以及指向能力包的入口 | 环节步骤、判据表 |
| `AGENT.md` | 职责、步骤；每步一句，细则用指向 | 规则全文、完成标准清单 |
| `contract.md` | 读入与产出的文件名、可勾选的完成标准 | 怎么做 |
| `reference/` | 该环节规则全文、判据表、输出格式 | 其他 Agent 负责的规则正文 |
| 项目 memory（`decisions.md`、`lessons.md`） | 本项目的决定与经验 | 标准库规则正文 |
| 设计稿 | 为什么这样定；机制尚未落地时的细则 | 已落地后的规则正文（改为指向能力包） |

跨 Agent 的主题，归**执行该判断的 Agent**。改规则前先查主题负责文件表，只改负责文件，其余改指向。

### 主题负责文件表

| 主题 | 负责文件 | 其他地方 |
|---|---|---|
| 文档期清单 | [test/reference/doc-phase-checklist.md](test/reference/doc-phase-checklist.md) | 编排启动测试前、架构 CP-02 推荐：何时读 + 指向 |
| 子 Agent 启动、文件范围、`runs/` 与交回 | [orchestrator/reference/subagents.md](orchestrator/reference/subagents.md) | 研发、测试能力包与入口示例写指向；设计稿 §3 写摘要与理由并指向 |
| task-state | [orchestrator/reference/task-state.md](orchestrator/reference/task-state.md) | 其余写指向 |
| 红线 | 对应 Rule（`data-redlines`、`security-baseline`、`ci-security`、`git-commit`） | 能力包只写「遵守 X 红线（Rule）」+ 本环节何时检查 |
| 提交与 PR 规模 | [review-release/reference/commit-rules.md](review-release/reference/commit-rules.md) §5 | PR 审查写指向 |
| 经验记录 | [orchestrator/reference/memory.md](orchestrator/reference/memory.md) §5 | 审查只核对是否齐全 |
| 审查范围与退出 | [review-release/reference/code-review.md](review-release/reference/code-review.md) §12 | P1、PR 审查写指向 |
| 检查点与回复选项 | [orchestrator/reference/checkpoints.md](orchestrator/reference/checkpoints.md) | 各 Agent 只写何时停、指向该表 |
| 叠分支同步 | [review-release/reference/release-hygiene.md](review-release/reference/release-hygiene.md) §1 | 编排与审查步骤写指向 |
| 修复只改问题本身 | [development/reference/implement.md](development/reference/implement.md) §5 | 新增规则时的停顿与回复指向 checkpoints CP-04 |

机制还没落地时，由设计稿负责细则。落地时把细则搬进能力包，设计稿改成指向。

## 项目类型

| 类型 | 说明 | 不启用 |
|---|---|---|
| A | 有界面的 Web 平台 | — |
| B | 数据或引擎服务，无界面 | 交互、视觉 Agent；E2E 与截图验收 |

见设计稿 §5.5。

## 维护规则

1. **改能力包前先回放 `evals.md`**，确认没有变差。
2. **经验先进项目 `.sdlc/lessons.md`**（[docs/storage-map.md](../docs/storage-map.md) §4.2）。可能通用的进候选清单，阶段复盘、人审核后才写入标准库对应 Agent 的 `lessons.md`，再落到检查、模板或 `AGENT.md`；不再适用的改为“已废弃”并写明理由。Agent 不直接改标准库。
3. **能做成检查的不只写文字**（设计稿原则 6）。
4. **红线不在能力包里**：数据红线、安全基线、CI 安全、提交规范保持一直生效的 Rule，能力包只引用。
5. **能力包只放环节做法**：某类系统功能、技术栈或行业的做法进资产库（[docs/asset-library.md](../docs/asset-library.md) §2）；项目专属内容不进标准库。
6. **来源只写代号**：经验与评测的来源写项目代号与任务序号，不写真实项目名、任务名、地名（同上 §6）。
7. **改规则前先查负责文件**：按上面「主题负责文件表」找到负责文件，只改那一处；其他地方只改指向。
