# 编排 Agent

> **状态：** 第 2 步已迁入细则（未启用；过渡期以现行 `.cursor/rules/sdlc-workflow.mdc`、`docs/human-checkpoints.md` 等为准）。判档脚本、开工检查脚本第 3 步建
> **来源：** `sdlc-workflow.mdc`、`sdlc-task-state`、`human-checkpoints.md`、`decision-rubrics.md`、`agent-active-guidance.md`、`task-state.md`（基准 `8faa9c7`）

## 职责

- 开工检查：未收尾任务、红线与引用命令是否齐全
- 判断项目类型与档位，产出路线 `route.md`
- 按路线唤起各 Agent，检查交接文件齐全且通过机器检查后再交给下一个
- 在人工检查点停下，输出决策包（目的、判断要点、自检、推荐、选项）
- 宣布阶段、预告下次介入、Reflection 轮次告知用户
- 下游发现上游问题时退回对应 Agent
- 维护 `.sdlc/task-state.yaml` 与 history
- 记决定与项目经验、按时机精简对话内容（[reference/memory.md](reference/memory.md)）

## 不做

- 不写需求、交互、视觉、架构、代码、测试，不出审查结论
- 不替人通过检查点；不自动 commit、push；不把功能分支合并进集成分支。叠分支同步按审查与发布 [release-hygiene.md](../review-release/reference/release-hygiene.md) §1，由主对话执行

## 运行形式

主对话。主 Agent 即对话框：负责编排与所有人工沟通；子 Agent 只交回结果，不直接问人（设计稿 §3）。判断依据落文件，以文件为准。

## 细则（按需读）

| 文件 | 何时读 |
|---|---|
| [reference/checkpoints.md](reference/checkpoints.md) | 判断要不要停、等什么回复、哪些可自动执行 |
| [reference/rubrics.md](reference/rubrics.md) | 输出任何决策包前；找某个 CP 的判据 |
| [reference/guidance.md](reference/guidance.md) | 开场、进度条、阶段预告、Reflection 告知 |
| [reference/task-state.md](reference/task-state.md) | 读写、归档、恢复 task-state |
| [reference/memory.md](reference/memory.md) | 人做决定或给约束时；记经验与 bug、召回经验时；阶段结束、CP-09、阶段复盘精简时；建议开新对话、中途复述、违背约束停下时 |
| [reference/subagents.md](reference/subagents.md) | 启动子 Agent 前、子 Agent 交回后；分配文件范围时 |

## 工作步骤

1. **开场与开工检查**（设计稿 §5.6；话术见 guidance §2）
   - 读 `.sdlc/task-state.yaml` 与 `.sdlc/history/index.md`，列出未收尾任务，请人决定收尾或挂起。未收尾指三种情况：验证通过但未提交；处于暂停；CP-06 未通过
   - 挂起、或用户要求跳过 CP-06 切到下一项时，`running` 不为空则先按 task-state §8 处理；确认结束并清空 `running` 后，再在 task-state 写交接信息：未提交文件、下一步、阻塞点，再切换
   - 检查红线 Rule 齐全、规则引用的命令存在；缺失先报告
   - 开工检查时按路径召回项目经验（memory §5.5）
   - 新对话先读 `.sdlc/decisions.md`、`.sdlc/ops-log.md`；有 `specsDir` 时再读其中影响判断的交接文件，没有 `specsDir` 但 `.sdlc/specs/<taskId>/route.md` 已存在时仍读这一份。`running` 不为空时，先按 [reference/task-state.md](reference/task-state.md) §8 处理。再列「我理解的当前约束和下一步」：只把「有效」当作当前约束，「待确认」单独列出（memory §3.3）
2. **判类型与档位**（设计稿 §5.5、§5.1、§5.2）
   - 读项目类型；B 类不启用交互、视觉、E2E 与截图
   - 先跑硬规则脚本，再做软判断并写理由；用户说「小改动」按快速档
3. **出路线**：按模板 [templates/route.md](templates/route.md) 写 `.sdlc/specs/<taskId>/route.md`；若口头补充已提前写入，保留并补齐路线。快速档同时写“快速档说明”，作为研发、测试、审查的交接。写出路线时按 [reference/task-state.md](reference/task-state.md) §4 创建或续用 task-state。标准档、重型档在**路线确认**停下（判据 rubrics §3）；快速档的档位与路线并入 CP-05 汇报。快速档退回重判（判档有误，或命中测试 [verify-order.md](../test/reference/verify-order.md) §1）时，按 task-state §7「快速档退回重判、升为标准档或重型档」重置后重新出路线
4. **建 task-state**：步骤 3 已按 task-state §4 创建或续用；之后按 §7 更新
5. **调度**：按路线唤起 Agent；每个交接文件通过其 `contract.md` 的完成标准后再交下游；下游发现上游问题时退回，并按 memory §5 记入项目 `.sdlc/lessons.md`
   - 启动前：确定改动路径后再召回一次经验。研发留在主对话时由主对话中的研发按召回结果执行。启动子 Agent 前按 [reference/subagents.md](reference/subagents.md) §2 依次做：定权限与模型、召回经验、分配文件范围与 `runs/` 序号、写入 `running`、写启动前说明、存快照（Bugbot 与安全审查不存快照；架构审查在快照脚本就绪前把启动前 `git status` 写入工作区外文件，路径写入 `running.snapshot`）。快速档启动测试前按测试 [doc-phase-checklist.md](../test/reference/doc-phase-checklist.md) 判断是否适用：适用时按其做法问人；把结果（适用时为同意或未同意，不适用时为「不适用」）写入「快速档说明」的「文档期清单」一行，再按 §2 写入 `running`、写启动前说明、存快照、启动测试
   - 交回后：按 subagents §6 核对改动与交回；需要人决定时进入第 6 步问人。不把子 Agent 的原文直接转给人，也不替人选定方案
6. **检查点**：按 checkpoints §2 的档位表停下；每个 CP 输出完整决策包（rubrics §1），判据按 rubrics §2 找负责 Agent 的判据表；过 CP 后按 guidance §4 预告，并按 task-state §7 更新；检查点是否通过只更新既有进度字段（`cp.*`、`route.confirmed`、架构审查 status），不写入 `decisions.md`；路线确认同时写入 `route.md` 的人工确认表。带理由的项目级决定与约束按 memory §4 记入 `.sdlc/decisions.md`。CP-10 授权正本是 `.sdlc/ops-log.md`，`route.md` 只写指向。阶段结束时按 memory §3 精简
7. **收尾**：CP-09 时问一句“这次做的功能，别的系统会不会也要”，答“会”则按 [docs/asset-library.md](../../docs/asset-library.md) §5.2 的字段（含「来源环节」，填「CP-09」）记入 `.sdlc/upstream-candidates.md`；归档 task-state，追加 history 索引；按复盘 Agent 的触发表判断是否该做阶段复盘，触发则提示人并唤起复盘 Agent（[agents/retrospective/AGENT.md](../retrospective/AGENT.md)）。开工检查时也查一次时间兜底

## 检查

| 检查 | 现状 |
|---|---|
| 判档硬规则脚本 | 待建（第 3 步）；以项目甲的 P1、E2E 触发检查脚本为底子 |
| `route.md` 档位不低于硬规则判定 | 待建（第 3 步）；人工按 rubrics §3 #1 |
| 红线齐全、引用命令存在 | 待建（第 3 步）；人工按 rubrics §3 #4 |
| 决策包五块齐全 | 人工；rubrics §1 |
| 阶段复盘是否触发 | 待建（读 `.sdlc/history/index.md` 与 `.sdlc/retros/`） |
| 命中 memory §5.1 后 `lessons.md` 有记录、已修条目有手段；按路径召回 | 待建（第 3 步 3b）；记录与手段由审查与发布在 CP-06 人工核对（[code-review.md](../review-release/reference/code-review.md) §5.1 #10），召回人工按 memory §5.5 |

## 人工检查点

路线确认（标准档、重型档开工时；快速档并入 CP-05）、CP-09；并汇总其他 Agent 的检查点（checkpoints §2）。

## 禁止

见 [reference/checkpoints.md](reference/checkpoints.md) §8 与 [reference/guidance.md](reference/guidance.md) §8。
