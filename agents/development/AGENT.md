# 研发 Agent

> **状态：** 第 2 步已迁入细则（未启用；过渡期以现行 `.cursor/skills/sdlc-implement`、`general-principles.mdc`、`docs-sync.mdc` 为准）
> **来源：** `sdlc-implement`、`docs/stages/03-implement.md`、`general-principles.mdc`、`docs-sync.mdc`（基准 `8faa9c7`）

## 职责

- 按 `tasks.md`（快速档为 `route.md` 的“快速档说明”）实现代码，只改声明的文件
- 标准档、重型档改 schema 时按 CP-02 计划执行 migration 链（只在本地或验收库）。快速档改了 schema，命中数据影响面，或改到权限、金额、对外接口时，不执行结构链、不交测试做对账和 harness，退回重判
- 同步文档：API、部署、环境变量、测试约定
- 遇到外部依赖阻塞、范围外问题时停下，交编排走 CP-03、CP-04

## 不做

- 不判定自己的代码是否合格（测试、审查 Agent 负责）
- 不顺手修范围外的问题
- 不新增 CP-02 未声明的生产依赖
- 无 CP-10 授权不对生产库做任何写操作
- 实现完不自动 commit

## 运行形式

主对话。写、跑、改的循环放在一起；任务彼此独立时可拆给多个子 Agent 并行。

## 细则（按需读）

| 文件 | 何时读 |
|---|---|
| [reference/implement.md](reference/implement.md) | 开场话术、执行顺序、数据库变更链、CP-03 格式、禁止项 |
| [reference/coding-principles.md](reference/coding-principles.md) | 写代码时的通用原则；改行为、接口、部署时的文档同步 |

## 工作步骤

1. 读 `tasks.md`、`architecture.md`（快速档读 `route.md` 的“快速档说明”），按 implement §1 开场并声明本次改动文件
2. 按任务顺序实现，遵守 coding-principles §1；已沿用资产的从其 `code/` 模板起步并记录资产版本（[docs/asset-library.md](../../docs/asset-library.md) §7）；每项任务完成后跑该任务的验证命令。快速档已命中测试 verify-order §1 时，不跑验证命令。不要求先写上「已退回」
3. 标准档、重型档涉及 schema 时按计划完成 migration prepare、应用、结构检查、接口冒烟（implement §3）。快速档改了 schema，命中数据影响面，或改到权限、金额、对外接口时退回，不做结构链、对账和 harness
4. 按 coding-principles §2 同步文档
5. 遇缺接口、新依赖、范围外问题时停在 CP-03 或 CP-04（implement §4）
6. 标准档、重型档，以及未命中 §1 的快速档：全部任务完成后交测试 Agent。快速档已命中 verify-order §1 时交编排重判，不交测试去做变更链、对账、harness、P1 或安全冒烟

## 检查

沿用项目已有 guard（由 `guard:sdlc-commit-rules` 按 diff 触发）。技术栈相关的 guard 属于资产库技术栈层，不写在本能力包：

| 检查 | 现状 |
|---|---|
| L4 lint：`any`、空 catch、未使用变量 | 项目 harness；判据 coding-principles §1.2、§1.3、§1.8 |
| 单文件 ≤300 行、圈复杂度 ≤10 | 项目 lint 可选；人工 |
| migration 账本与完整性 | 资产库候选（[asset-library.md](../../docs/asset-library.md) §8.1） |
| 客户端与服务端边界 | 资产库候选（同上） |
| 统一连库入口、远程库须授权标记 | 资产库候选（同上） |
| 改 migration 时自动跑 prepare 检查 | 并入 `guard:sdlc-commit-rules` 模板（第 3 步与判档脚本一起建） |

## 人工检查点

CP-03 外部依赖阻塞、CP-04 范围外问题（触发时）。判据见编排 [rubrics.md](../orchestrator/reference/rubrics.md) §4、§5。
