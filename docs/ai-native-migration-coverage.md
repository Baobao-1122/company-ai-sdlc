# 旧规则覆盖表（第 2 步迁移）

> 用途：证明现行流程的每条规则都在能力包里有落点，没有丢。第 2 步验收标准：本表覆盖率 100%，红线原文保留。
> 基准：`feat/ai-native-sdlc` @ `8faa9c7`。迁移期间旧文件不改；新流程启用前仍以旧文件为准（[ai-native-checklist.md](ai-native-checklist.md)）。

## 变更记录

| 日期 | 版本 | 说明 |
|---|---|---|
| 2026-11-25 | v1.0 | 首版：8 个旧 Skill、`sdlc-workflow.mdc`、5 份 stages、7 份流程文档、2 份通用 Rule 逐节对照 |
| 2026-12-17 | v1.1 | 快速档判档与可自动执行改为「扩展」并列入 §5；Task State 落点补编排 `task-state.md` §7 |
| 2026-12-17 | v1.2 | 快速档的数据影响面检查落到开工前与 CP-05；清单与设计块对齐；P1 与只读对账改为「扩展」 |
| 2026-12-17 | v1.3 | 权限、金额、schema、对外接口与数据影响面分开拦截；快速档命中时退回重判，不在本档做对账 |
| 2026-12-17 | v1.4 | 快速档命中时，结构链、对账、harness 都不继续；改文件条件不再要求快速档先过 CP-02 |
| 2026-12-17 | v1.5 | CP-05 把快速档已退回视为正确停止；「必须对账」限定标准档、重型档 |
| 2026-12-17 | v1.6 | CP-05 的 P1 与研发完成标准承认快速档已退回，不要求补跑 harness 或 migration |
| 2026-12-17 | v1.7 | 恢复规则、审查顺序、CP-05 模板与覆盖表承认快速档已退回，不要求补跑 P1 或安全冒烟 |
| 2026-12-17 | v1.8 | 退回按命中条件判断，不依赖「已退回」是否已经落盘；CP-05 模板补上 P1 与安全冒烟的不适用 |
| 2026-12-17 | v1.9 | 放行门槛改为命中 §1 本身；测试步骤、审查顺序和恢复规则不再要求先写上「已退回」 |
| 2026-12-17 | v1.10 | 恢复时先重判、不补跑；「已退回」只作记录。架构审查开头的快速档例外标为扩展 |
| 2026-12-17 | v1.11 | 覆盖表里跳过验证的前提改为已命中 §1；「已退回」不再当门槛 |
| 2026-12-19 | v1.12 | 新增 §6 红线：4 份红线 Rule、`nextjs-middleware-response`、CI 安全配套与本仓库 `AGENTS.md` 硬性规程逐条写落点、检查环节、能力包现有引用；§5 补危险 git 操作逐项确认；统计 114 条，未覆盖 0 |
| 2026-12-19 | v1.13 | v1.12 日期改为提交日 |
| 2026-12-19 | v1.14 | 按 D33～D37 修订 §6 开头、补 CI 起步条款、改正 Next.js 落点与检查环节、R13 写法；统计 115 条，未覆盖 0 |
| 2026-12-19 | v1.15 | 按 D20 把能力包里的红线重述收为「遵守 Rule」加本环节何时检查；§6 开头写明收与留的范围；统计不变 |
| 2026-12-19 | v1.16 | 按 3c 验证补收漏列重述；§6 开头与最后一列同步；统计不变 |
| 2026-12-31 | v1.17 | Task State 两行补 S4：设计拆分写完记 `cp.split`，输出 CP-02 看它；CP-02「调整范围」拨回；统计不变 |
| 2026-12-31 | v1.18 | `human-checkpoints.md` §2 行补快速档文档期清单询问与 CP-02 的 `cp.split` 前置；统计不变 |

## 怎么读

- **类型**：红线（违反即 Stop）、判据（CP 的 Allow/Stop 表）、流程（步骤与顺序）、模板（输出格式）、说明（不约束行为的背景）
- **方式**：原文（逐字迁入）、合并（多份旧文件合成一处，规则不变）、改写（措辞调整，规则不变）、扩展（规则不变，另加新行或新档位）、被取代（由新结构替代，下表写明替代物）
- 新位置路径省略前缀 `agents/`；`编排` = `orchestrator`，`需求` = `requirements`，`架构` = `architecture`，`研发` = `development`，`测试` = `test`，`审发` = `review-release`

## 1. 编排类

| 旧文件 | 规则 | 类型 | 新位置 | 方式 |
|---|---|---|---|---|
| `sdlc-workflow.mdc` | Task State（换 Chat 可续） | 流程 | 编排 `reference/task-state.md` §3、§5、§7（含人工何时介入） | 扩展（§7 增加快速档跳过 CP-01；CP-05 时 `route.confirmed: cp05`；§8 按命中条件退回） |
| `sdlc-workflow.mdc` | 协作模型、先讨论后对齐、产品模版 | 流程 | 编排 `reference/guidance.md` §1；`reference/checkpoints.md` §4；需求 `reference/cp01.md` §2 | 合并 |
| `sdlc-workflow.mdc` | 会话开场 | 流程 | 编排 `reference/guidance.md` §2 | 扩展（加路线判定） |
| `sdlc-workflow.mdc` | 每条回复：进度条、决策包、过 CP 预告 | 模板 | 编排 `reference/guidance.md` §3、§4；`reference/rubrics.md` §1 | 扩展（§3 快速档跳过阶段 1、2） |
| `sdlc-workflow.mdc` | 编码阶段预告、提交阶段预告 | 模板 | 编排 `reference/guidance.md` §5 | 扩展（这段以 CP-02 已通过为前提；快速档退回不走这段，见 §5） |
| `sdlc-workflow.mdc` | Reflection 用户可见（硬性） | 红线 | 编排 `reference/guidance.md` §6；审发 `reference/code-review.md` §11 | 原文 |
| `sdlc-workflow.mdc` | CP 与回复选项 | 模板 | 编排 `reference/checkpoints.md` §3、`reference/guidance.md` §7 | 扩展（加路线确认、设计确认；CP-05 承认快速档退回不补跑） |
| `sdlc-workflow.mdc` | 禁止 | 红线 | 编排 `reference/checkpoints.md` §8、`reference/guidance.md` §8 | 扩展（「小改动」改为由编排判定的快速档，见 §5） |
| `sdlc-workflow.mdc` | 质量门禁（schema 链、只读对账、验证顺序、commit 前门禁） | 红线 | 架构 `reference/design-blocks.md` §3.1、§3.2；测试 `reference/verify-order.md` §1～§3；审发 `reference/code-review.md` §1 | 扩展（快速档按 §1 退回时不跑结构链、对账、harness 与 P1，见 §5） |
| `human-checkpoints.md` | §1 总则 | 流程 | 编排 `reference/checkpoints.md` §1 | 原文 |
| `human-checkpoints.md` | §2 暂停点一览 | 判据 | 编排 `reference/checkpoints.md` §2、§3 | 扩展（按档位启用、负责 Agent 列；CP-05 承认快速档退回不补跑；列入快速档文档期清单询问；CP-02 须 `cp.split: passed`） |
| `human-checkpoints.md` | §2.1 CP-01 之前的设计草稿 | 红线 | 编排 `reference/checkpoints.md` §4 | 原文 |
| `human-checkpoints.md` | §3 可自动执行 | 红线 | 编排 `reference/checkpoints.md` §5 | 扩展（快速档由编排判档后可改代码；命中 §1 时 harness 不在 CP-05 前执行） |
| `human-checkpoints.md` | §4 标准流程与 CP 位置 | 流程 | 编排 `reference/checkpoints.md` §6 | 改写（标准档） |
| `human-checkpoints.md` | §5 暂停话术（决策包五块，禁止只有选项） | 红线 | 编排 `reference/rubrics.md` §1；`reference/checkpoints.md` §8 | 合并 |
| `human-checkpoints.md` | §6 用户指令速查、一条指令串多步 | 流程 | 编排 `reference/checkpoints.md` §7 | 扩展（小改动按快速档，CP-06 机器审查照跑；命中 §1 时不跑 harness） |
| `human-checkpoints.md` | §7 与 Rule / Skill 的关系 | 说明 | 被 [agents/README.md](../agents/README.md) 开头（能力包是细则唯一载体，Skill 只做薄入口）与维护规则第 4 条（红线留在 Rule）、编排 `reference/rubrics.md` §2 取代；Rule、Skill 与能力包的安装关系在第 7 步同步机制里重写 | 被取代 |
| `decision-rubrics.md` | §1 为什么需要判据 | 说明 | 编排 `reference/rubrics.md` 开头 | 改写 |
| `decision-rubrics.md` | §2 决策包结构 | 模板 | 编排 `reference/rubrics.md` §1 | 原文 |
| `decision-rubrics.md` | §3 CP-01 | 判据 | 需求 `reference/cp01.md` §1 | 原文 |
| `decision-rubrics.md` | §3 架构审查 | 判据 | 架构 `reference/architecture-review.md` §1、§2、§6 | 合并 |
| `decision-rubrics.md` | §3 CP-02 | 判据 | 架构 `reference/design-blocks.md` §1 | 扩展（#10 验收覆盖、#11 数据分层） |
| `decision-rubrics.md` | §3 CP-03、CP-04、CP-07、CP-09、CP-10 | 判据 | 编排 `reference/rubrics.md` §4～§8 | 扩展（CP-09 新增复用候选；下一项从开工检查重新开始） |
| `decision-rubrics.md` | §3 CP-05 | 判据 | 测试 `reference/verify-order.md` §5 | 扩展（#9 退回不补跑冒烟、#10 退回不要求用例结果、#11 截图、#12 快速档） |
| `decision-rubrics.md` | §3 CP-06 两步 | 判据 | 审发 `reference/code-review.md` §5.1、§5.2 | 扩展（§5.1 #6：快速档已命中 §1 不要求对账结论，不要求先写上「已退回」） |
| `decision-rubrics.md` | §3 CP-08 | 判据 | 审发 `reference/pr-review.md` §6.1 | 原文 |
| `decision-rubrics.md` | §4 项目扩展 | 流程 | 编排 `reference/rubrics.md` §9 | 改写（示例去标识） |
| `decision-rubrics.md` | §5 优先级 | 判据 | 编排 `reference/rubrics.md` §10 | 扩展（规则冲突顺序，经验 O7） |
| `decision-rubrics.md` | §6 与其他文档关系 | 说明 | 编排 `reference/rubrics.md` §2 | 被取代 |
| `agent-active-guidance.md` | §1 协作模型、§2 会话开场、§3 进度条 | 流程 | 编排 `reference/guidance.md` §1～§3 | 扩展（§2 开场先判档；§3 快速档跳过阶段 1、2） |
| `agent-active-guidance.md` | §4 各 CP 决策包模板 | 模板 | 需求 `reference/cp01.md` §3；架构 `reference/design-blocks.md` §4；测试 `reference/verify-order.md` §6；审发 `reference/code-review.md` §5.3、§5.4 | 扩展（verify-order §6：退回时迁移、对账、冒烟写不适用） |
| `agent-active-guidance.md` | §5 下一阶段预告、§6 无需介入时段 | 模板 | 编排 `reference/guidance.md` §4、§5 | 扩展（§5 自动链只用于标准档、重型档；快速档退回不跑，见 §5） |
| `agent-active-guidance.md` | §6.1 Reflection 用户可见 | 红线 | 编排 `reference/guidance.md` §6 | 原文 |
| `agent-active-guidance.md` | §7 人工速查、§8 禁止 | 流程 | 编排 `reference/guidance.md` §7、§8 | 扩展（§7 增加路线确认、设计确认） |
| `task-state.md` | §1 目标、§2 存放位置 | 说明 | 编排 `reference/task-state.md` §1 | 改写 |
| `task-state.md` | §3 Schema v1 | 模板 | 编排 `reference/task-state.md` §2；`templates/task-state.yaml` | 扩展（v2：`specsDir`、`route`） |
| `task-state.md` | §4.1～§4.5 读、建、更新、人工介入、归档索引 | 红线 | 编排 `reference/task-state.md` §3～§7（§4.4 在 §7「人工何时介入」） | 扩展（§7 增加快速档跳过 CP-01；CP-05 时 `route.confirmed: cp05`；设计拆分写完记 `cp.split`；CP-02「调整范围」拨回） |
| `task-state.md` | §5 换 Chat 恢复 | 流程 | 编排 `reference/task-state.md` §8 | 扩展（按 §1 命中条件退回，不依赖「已退回」已经落盘；不补跑 harness 和对账；输出 CP-02 须 `cp.split: passed`） |
| `task-state.md` | §6 extensions 约定 | 流程 | 编排 `reference/task-state.md` §9 | 改写（示例去标识） |
| `task-state.md` | §7 与 Supervisor 的关系 | 说明 | 编排 Agent 即读取同一 state 的调度方（编排 `AGENT.md`） | 被取代 |
| `sdlc-task-state` | 文件位置、硬性规则、更新触发表 | 红线 | 编排 `reference/task-state.md` §1、§3～§7 | 扩展（§7 增加快速档跳过 CP-01；CP-05 时 `route.confirmed: cp05`） |
| `sdlc-task-state` | 恢复话术、与阶段 Skill 关系、禁止 | 流程 | 编排 `reference/task-state.md` §8、§10 | 扩展（§8 按 §1 命中条件退回，不依赖「已退回」已经落盘） |

## 2. 需求、架构、研发

| 旧文件 | 规则 | 类型 | 新位置 | 方式 |
|---|---|---|---|---|
| `sdlc-requirements` | AI 引导、Task State、执行步骤 | 流程 | 需求 `AGENT.md` 工作步骤 | 改写 |
| `sdlc-requirements` | 先讨论后对齐、产品模版 | 红线 | 需求 `reference/cp01.md` §2；编排 `reference/checkpoints.md` §4 | 原文 |
| `sdlc-requirements` | CP-01 输出结构（对齐表、产品模版、设计草稿清单、①～⑤） | 模板 | 需求 `reference/cp01.md` §3；`templates/requirements.md` | 原文 |
| `sdlc-requirements` | 禁止 | 红线 | 需求 `reference/cp01.md` §4 | 原文 |
| `stages/01-requirements.md` | 目标、执行步骤、输出模板、禁止 | 流程 | 需求 `AGENT.md`、`reference/cp01.md` | 合并 |
| `sdlc-design` | AI 引导、Task State、前置 | 流程 | 架构 `AGENT.md` 工作步骤 | 改写 |
| `sdlc-design` | 架构审查（CP-02 之前，条件触发） | 红线 | 架构 `reference/architecture-review.md` | 扩展（开头：快速档不经过架构 Agent） |
| `sdlc-design` | CP-02 输出结构与五个条件计划 | 模板 | 架构 `reference/design-blocks.md` §3、§4 | 原文 |
| `sdlc-design` | 禁止 | 红线 | 架构 `reference/design-blocks.md` §5 | 原文 |
| `stages/02-design.md` | 执行步骤、输出模板（改动范围、依赖、条件块、验收、commit 拆分）、禁止 | 流程 | 架构 `reference/design-blocks.md` §2～§5 | 合并 |
| `sdlc-architecture` | 何时调用 / 不调用、例子 | 判据 | 架构 `reference/architecture-review.md` §1、§2 | 原文 |
| `sdlc-architecture` | 调用方式 | 流程 | 架构 `reference/architecture-review.md` §3 | 扩展（前后 `git status` 核对） |
| `sdlc-architecture` | 审查标准 A1–A8、提示词模板 | 判据 | 架构 `reference/architecture-review.md` §4、§5 | 原文 |
| `sdlc-architecture` | 审查之后、任务状态、禁止 | 红线 | 架构 `reference/architecture-review.md` §6、§7 | 原文 |
| `tech-stack-selection.md` | §1～§4 | 流程 | 架构 `reference/tech-stack.md` | 扩展（项目类型列） |
| `sdlc-implement` | AI 引导、Task State、前置 | 流程 | 研发 `reference/implement.md` §1、§2 | 扩展（§1 开工前两道拦截，命中则整段退回，见 §5） |
| `sdlc-implement` | CP-03 拟新增 npm 依赖（必须停） | 红线 | 研发 `reference/implement.md` §4；判据编排 `reference/rubrics.md` §4 | 原文 |
| `sdlc-implement` | 禁止 | 红线 | 研发 `reference/implement.md` §6 | 原文 |
| `stages/03-implement.md` | 执行步骤、禁止、与用户协作 | 流程 | 研发 `reference/implement.md` §2、§3、§5、§6 | 扩展（§3 变更链只适用于标准档、重型档；快速档退回不执行） |
| `general-principles.mdc` | 11 节全部 | 红线 | 研发 `reference/coding-principles.md` §1.1～§1.11 | 原文 |
| `docs-sync.mdc` | 4 节全部 | 红线 | 研发 `reference/coding-principles.md` §2.1～§2.4 | 原文 |

两份 `.mdc` 在迁移期仍由 Cursor 始终加载；能力包里的副本供子 Agent 按需读取，第 7 步同步机制上线前以 `.mdc` 为准。

## 3. 测试、审查与发布

| 旧文件 | 规则 | 类型 | 新位置 | 方式 |
|---|---|---|---|---|
| `sdlc-verify` | Task State、AI 引导 | 流程 | 测试 `AGENT.md` 工作步骤；状态字段由编排按 `reference/task-state.md` §7 更新 | 改写 |
| `sdlc-verify` | 验证顺序（固定） | 红线 | 测试 `reference/verify-order.md` §1 | 扩展（E2E、截图位置；快速档退回时不跑结构链、对账、harness） |
| `sdlc-verify` | P1 预 Review | 红线 | 测试 `reference/verify-order.md` §4 | 扩展（未命中 §1 且未写「数据影响面：无」也触发；已命中 §1 则不跑，不要求先写上「已退回」；改 `.cursor/rules` 不跳过） |
| `sdlc-verify` | CP-05 输出结构 | 模板 | 测试 `reference/verify-order.md` §6 | 扩展（用例与截图验收；退回时迁移、对账、冒烟写不适用） |
| `sdlc-verify` | 用户说「提交」后、禁止 | 红线 | 测试 `reference/verify-order.md` §7 | 扩展（快速档已命中 §1 时，缺 migration、对账、harness、P1 或安全冒烟不算失败，不要求先写上「已退回」，见 §5） |
| `stages/04-verify.md` | 统一执行顺序、schema 链、只读对账 | 红线 | 测试 `reference/verify-order.md` §1～§3 | 扩展（快速档命中时退回重判，不补跑结构链、对账、harness） |
| `stages/04-verify.md` | 汇报模板、手动验收、禁止 | 模板 | 测试 `reference/verify-order.md` §6、§7 | 扩展（退回时迁移、对账、冒烟写不适用；禁止补跑 P1 和安全冒烟） |
| `stages/04-verify.md` | Harness Profile 参考 | 说明 | 测试 `reference/verify-order.md` §4 | 改写（并为一段） |
| `sdlc-review` | Task State、硬性规则、执行时机、前置 | 红线 | 审发 `reference/code-review.md` §1；`AGENT.md` 工作步骤；状态字段由编排按编排 `reference/task-state.md` §7 更新 | 扩展（快速档已命中 §1 时不要求 harness 与 P1，不要求先写上「已退回」，见 §5） |
| `sdlc-review` | 步骤 0 激活 Rules + Guard | 红线 | 审发 `reference/commit-rules.md` §1 | 原文 |
| `sdlc-review` | 步骤 1～3 选档、Bugbot、Security | 流程 | 审发 `reference/code-review.md` §2～§4 | 扩展（§4：快速档已命中 §1 不要求对账结论，不要求先写上「已退回」） |
| `sdlc-review` | 步骤 4 审查结论、结论判定规则 | 模板 | 审发 `reference/code-review.md` §5.3 | 扩展（复用候选段） |
| `sdlc-review` | 步骤 5 commit 确认、禁止 | 红线 | 审发 `reference/code-review.md` §5.4、§1 | 扩展（§1 承认快速档已命中 §1 即停，不要求先写上「已退回」；§5.4 仍是 commit 确认） |
| `code-review.md` | §1 硬性规则 | 红线 | 审发 `reference/code-review.md` §1 | 扩展（顺序承认快速档已命中 §1 即停，不要求先写上「已退回」；一步确认见 §5.5） |
| `code-review.md` | §2 档位、§3 敏感路径、§4 Subagent | 流程 | 审发 `reference/code-review.md` §2～§4 | 扩展（§4：快速档已命中 §1 不要求对账结论，不要求先写上「已退回」） |
| `code-review.md` | §5 CP-06 两步 | 红线 | 审发 `reference/code-review.md` §5 | 扩展（§5.5 快速档一步，机器审查不减） |
| `code-review.md` | §6 与 Harness、§7 多 commit | 流程 | 审发 `reference/code-review.md` §6、§7 | 扩展（§6：快速档已命中 §1 时 harness 与 P1 未跑不算失败，不要求先写上「已退回」） |
| `code-review.md` | §8 Middleware 改写红线 | 红线 | 审发 `reference/code-review.md` §8 | 原文 |
| `code-review.md` | §9 业务数据只读对账 | 红线 | 审发 `reference/code-review.md` §9 | 扩展（快速档已命中 §1 不要求对账结论，不要求先写上「已退回」；写库仍是 Blocker） |
| `code-review.md` | §10 P1 预 Review（10.1～10.6） | 红线 | 测试 `reference/verify-order.md` §4；审发 `reference/code-review.md` §10 指向 | 扩展（已命中 §1 不跑 P1，也不为 P1 补跑 harness 或对账，不要求先写上「已退回」） |
| `code-review.md` | §11 Reflection 用户可见 | 红线 | 审发 `reference/code-review.md` §11 | 原文（CP-08 话术移到 `pr-review.md` §7） |
| `sdlc-pr-review` | 硬性规则（同轮禁止 Merge） | 红线 | 审发 `reference/pr-review.md` §1 | 原文 |
| `sdlc-pr-review` | 步骤 0～6 | 流程 | 审发 `reference/pr-review.md` §2、§6.2、§7 | 原文 |
| `sdlc-pr-review` | 与 CP-06 的区别 | 说明 | 审发 `reference/pr-review.md` §8 | 原文 |
| `pr-review.md` | §1～§5 | 红线 | 审发 `reference/pr-review.md` §1～§5 | 原文（§2.2 加数据项目示例） |
| `pr-review.md` | §6 CP-08 | 判据 | 审发 `reference/pr-review.md` §6 | 原文 |
| `commit-rules-audit.md` | §1～§4 | 流程 | 审发 `reference/commit-rules.md` §1～§4 | 原文 |
| `commit-rules-audit.md` | §5 参考 | 说明 | 审发 `reference/commit-rules.md` §1 参考实现 | 合并 |
| `stages/05-release.md` | 执行步骤 | 流程 | 审发 `AGENT.md` 工作步骤 | 改写 |
| `stages/05-release.md` | 分支约定、禁止 | 红线 | 审发 `reference/release-hygiene.md` §1 | 原文 |

## 4. 统计

| 范围 | 旧规则条数 | 有落点 | 被取代（写明替代物） | 未覆盖 |
|---|---|---|---|---|
| 编排类 | 42 | 39 | 3 | 0 |
| 需求、架构、研发 | 21 | 21 | 0 | 0 |
| 测试、审查与发布 | 30 | 30 | 0 | 0 |
| 红线（§6） | 22 | 22 | 0 | 0 |
| **合计** | **115** | **112** | **3** | **0** |

## 5. 新增内容（不在旧规则里，CP-05 需人审）

| 新内容 | 位置 | 来源 |
|---|---|---|
| 规则冲突顺序：红线 Rule > 项目 `AGENTS.md` 扩展 > 能力包 > 资产 | 编排 `reference/rubrics.md` §10 | 经验 O7 |
| 路线确认判据 | 编排 `reference/rubrics.md` §3 | 设计稿 §7 |
| CP-02 #10 验收覆盖、#11 数据分层 | 架构 `reference/design-blocks.md` §1 | 经验 A1、A3 |
| 数据分层五层与七项 | 架构 `reference/data-layering.md` | 乙（去标识、通用化） |
| CP-05 #10～#12 | 测试 `reference/verify-order.md` §5 | 设计稿 §7；经验 T2、T3 |
| E2E 原则与触发 | 测试 `reference/e2e.md` | 甲（去标识） |
| 文档期检查清单：默认仍跑 harness；只改文档时 Agent 可推荐用清单代替，人逐次决定 | 测试 `reference/doc-phase-checklist.md` | 乙、丙合并 |
| 快速档 CP-06 一步确认 | 审发 `reference/code-review.md` §5.5 | 设计稿 §7 |
| 快速档由编排判档，可不经 CP-01、CP-02 改代码。权限、金额、schema、对外接口在开工前拦截，CP-05 #12 再查一次。数据影响面（查询/筛选语义、归属/归因、聚合、金额/电量口径、可见范围）在开工前和 CP-05 #5、#12 拦截；命中则退回重判，不在快速档做对账 | 研发 `implement.md` §1、§3；编排 `reference/checkpoints.md` §5；`reference/rubrics.md` §3 #1；`templates/route.md`；测试 `reference/verify-order.md` §3、§5 | 设计稿 §5.2；PR #15 审查 |
| P1：未命中 §1 且快速档说明未写「数据影响面：无」时触发；已命中 §1 则不跑，不要求先写上「已退回」。改 `.cursor/rules` 不跳过 | 测试 `reference/verify-order.md` §4 | PR #15 审查 |
| 快速档命中 §1 时，变更链、对账、harness、P1、安全冒烟都不补跑；恢复时按命中条件重判，不依赖「已退回」已经落盘 | 测试 `verify-order.md` §4、§5 #9、§6；`templates/test-plan.md`；测试 `AGENT.md`、`contract.md`；研发 `AGENT.md`、`implement.md` §1、`contract.md`；编排 `task-state.md` §8、`checkpoints.md` §5 harness 行、§7、CP-05、`guidance.md` §5；审发 `code-review.md` §1、§4、§5.1 #6、§6、§9、§10；审发 `contract.md` | PR #15 审查 |
| 发布分支卫生 | 审发 `reference/release-hygiene.md` §2～§6 | 甲（经验 RR4） |
| 数据项目合并前必查项示例 | 审发 `reference/pr-review.md` §2.2 | 乙（经验 RR5） |
| 危险 git 操作逐项确认：切换后写入 `git-commit` 受管区段；本仓库的分支保护留在 `AGENTS.md` | [agent-architecture.md](agent-architecture.md) §9（第 7 步写入 Rule） | 本仓库 `AGENTS.md` 重构分支保护通用化 |

## 6. 红线

本节所列条款不迁入能力包。落点分四类：一直生效或按路径生效的 Rule；技术栈层资产；红线配套原文件；本仓库 `AGENTS.md` 项目扩展。Rule 与资产的正文只有一份，各工具的规则文件由安装命令生成（[agent-architecture.md](agent-architecture.md) §4.3、§9）。§1～§3 里类型为「红线」的流程门禁不在本节，仍按各节落点。本节逐条写落点、由哪个环节检查，以及能力包里现在的引用位置；第 2c 步 D20 已把重述收成「遵守 X 红线（Rule）」加本环节何时检查：编排 `checkpoints.md` §5 红线段与 `rubrics.md` §9 示例、研发 `AGENT.md`「不做」与 `implement.md` §1、§3、§6、架构 `design-blocks.md` §3.2 与 §3.5、架构 `templates/architecture.md` 业务数据与安全两行、测试 `AGENT.md`「不做」、测试 `templates/test-plan.md` 对账计划、审发 `code-review.md` §4 与 §9 原则。判据表的 Allow/Stop 行、汇报模板栏和审查必查项属于本环节检查，保留。最后一列补上本次新收的引用位置。

| 旧文件 | 条款 | 切换后落点 | 检查环节 | 能力包现有引用 |
|---|---|---|---|---|
| `data-redlines.mdc` | 无 CP-10 授权不对生产库写；连接串与命令不默认指向生产；口头要求不算授权 | Rule `data-redlines`，一直生效 | 研发编码；测试 CP-05；审发 CP-06 安全审查；编排 CP-10 | 编排 `checkpoints.md` §3 CP-05、§5 红线段、`rubrics.md` §8 #4、§10；研发 `AGENT.md`「不做」、`implement.md` §2 第 4 步、§6；测试 `verify-order.md` §5 #9、§6；架构 `design-blocks.md` §1 #9、§3.5、`templates/architecture.md`；需求 `cp01.md` §1 #4 |
| `data-redlines.mdc` | 生产连接串、账号、密码不进 CI 配置与 GitHub Secrets / Variables / Environments | 同上；与 `ci-security` 并列 | 审发 CP-06（L2）、CP-08 | 审发 `code-review.md` §4、§5.1 #7；`pr-review.md` §2.1 |
| `data-redlines.mdc` | 非生产本地库、验收库按 migration 链与测试需要读写 | 同上 | 架构 CP-02；测试结构链 | 架构 `design-blocks.md` §3.1；测试 `verify-order.md` §2 |
| `data-redlines.mdc` | 校验、对账、reconcile 只读；发现错误只报告，修数另开任务 | 同上 | 架构 CP-02；测试只读对账；审发 CP-06 | 架构 `design-blocks.md` §3.2、`templates/architecture.md`；测试 `AGENT.md`「不做」、`verify-order.md` §3、§5 #5、`templates/test-plan.md`；研发 `implement.md` §1、§3、§6；审发 `code-review.md` §9；编排 `checkpoints.md` §5 红线段 |
| `security-baseline.mdc` | 参数化查询，不拼接 SQL | Rule `security-baseline`，一直生效 | 研发编码；审发 CP-06 安全审查 | 研发 `implement.md` §2 第 4 步；审发 `code-review.md` §4 |
| `security-baseline.mdc` | 日志不输出密码、token、cookie、私钥、卡号 | 同上 | 研发编码；审发 CP-06 | 同上；记录文件另见审发 `commit-rules.md` §6 |
| `security-baseline.mdc` | 权限、计价、额度、订单状态、持久化在服务端校验与执行 | 同上 | 架构 CP-02 安全块；审发 CP-06 | 架构 `design-blocks.md` §1 #9、§3.5；审发 `code-review.md` §4 |
| `security-baseline.mdc` | API 输入在边界用 Zod 等 schema 校验 | 同上 | 架构 CP-02；研发编码；测试安全冒烟 | 架构 `design-blocks.md` §3.5；测试 `verify-order.md` §5 #9 |
| `security-baseline.mdc` | 命中 `app/api/**`、auth、middleware 时 L2 + 安全审查 | 同上 | 审发 CP-06 | 审发 `code-review.md` §2、§3 |
| `ci-security.mdc` | 改工作流须在 CP-01/CP-02 写明，未过 CP 不改 | Rule `ci-security`，按路径生效 | 需求 CP-01；架构 CP-02 | 无 |
| `ci-security.mdc` | 新工作流从 `templates/ci/db-tests.workflow.example.yml` 起步 | 同上 | 架构 CP-02；审发 CP-06 | 无 |
| `ci-security.mdc` | commit 前 L2 + 安全审查，`guard:ci-workflow-security` 通过 | 同上 | 审发 CP-06 | 审发 `code-review.md` §4、§5.1 #7 |
| `ci-security.mdc` | 写法 R1～R11 与 R13 连接串主机由检查脚本拦截；R13 凭据靠 Review | 同上 | 审发 CP-06 | 审发 `code-review.md` §5.1 #7 |
| `ci-security.mdc` | 禁止：环境凭据进 CI、CI 连真实环境或部署、`curl … \| sh` 与 CI 里新增依赖、放宽检查、Agent 改仓库设置 | 同上 | 审发 CP-06、CP-08；编排 CP-10 | 审发 `code-review.md` §4、§5.1 #7；`pr-review.md` §2.1 |
| `docs/ci-security.md`、`templates/ci/`、`check-ci-workflow-security.example.mjs` | R1～R16 全文、仓库设置只读核对、工作流与检查脚本模板 | 红线配套，原文件保留，安装命令复制（设计稿 §10.3） | 审发 CP-06、CP-08 | 审发 `code-review.md` §4；`pr-review.md` §2.1 |
| `git-commit.mdc` | message 格式与禁用 message | Rule `git-commit`，一直生效 | 审发 CP-06 步骤 2 | 审发 `code-review.md` §5.2 |
| `git-commit.mdc` | 一 commit 一事 | 同上 | 审发 CP-06 步骤 2 | 审发 `code-review.md` §5.2、§7 |
| `git-commit.mdc` | 提交前顺序：harness → Code Review → CP-06 两步；无 `console.log`、无注释废码；未要求不 push | 同上 | 测试 CP-05；审发 CP-06、CP-07 | 审发 `code-review.md` §1；测试 `verify-order.md` §1 |
| `git-commit.mdc` | 分支约定；禁止跳过 Code Review | 同上 | 审发 CP-06、CP-07、CP-08 | 审发 `release-hygiene.md` §1、`code-review.md` §1 |
| `nextjs-middleware-response.mdc` | 改写 Response 不丢 `Content-Type`、body 透传、不双写会话 Cookie | 技术栈层资产，按路径挂载（设计稿 §10.1）；项目技术栈不适用时不安装（设计稿 §12.6） | 审发 CP-06 | 审发 `code-review.md` §4、§5.1 #5、§8 |
| `AGENTS.md`（本仓库） | 重构分支与工作区保护：清理范围排除、危险操作逐项确认、未提交改动不是脏数据、防丢 | 本仓库 `AGENTS.md` 项目扩展区；通用部分见 §5「危险 git 操作逐项确认」 | 主对话执行 git 操作前 | 无 |
| `AGENTS.md`（本仓库） | 不在本仓库加业务依赖或 `.env`；改 `templates/` 后检查接入脚本 | 本仓库 `AGENTS.md` 项目扩展区 | 研发编码 | 无 |
