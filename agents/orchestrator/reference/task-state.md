# 任务状态（Task State）读写

> 来源：`docs/task-state.md` v1.3、`.cursor/skills/sdlc-task-state`（基准 `8faa9c7`）
> 本文定义 schema 与读写规则；**实例**保存在各业务项目，**不**放进标准库仓库

## 1. 存放位置

| 项目 | 路径 |
|------|------|
| 当前任务实例 | `.sdlc/task-state.yaml`（建议跟分支 commit） |
| 已归档实例 | `.sdlc/history/{taskId}-{YYYYMMDD}.yaml` |
| 归档索引 | `.sdlc/history/index.md`（每个归档任务一行） |
| 交接文件 | `.sdlc/specs/<taskId>/`（设计稿 §6） |
| 空模板 | [templates/task-state.yaml](../templates/task-state.yaml) |

## 2. Schema（schemaVersion: 2）

v2 在 v1 基础上新增 `specsDir`、`route`；v1 实例缺这两个字段时按“未判档”处理，可直接续用。其后增补 `running`，`schemaVersion` 仍为 2；实例缺 `running` 时按 `null` 处理。

| 字段 | 类型 | 说明 |
|------|------|------|
| `taskId` | string | 任务 slug |
| `branch` | string | 当前 Git 分支 |
| `stage` | enum | `requirements` \| `design` \| `implement` \| `verify` \| `submit` \| `done` \| `paused` |
| `specsDir` | string | 本任务交接文件目录，`.sdlc/specs/<taskId>/` |
| `route` | object | `projectType`（A/B）、`tier`（fast/standard/heavy）、`confirmed`（路线确认是否通过；快速档为 `cp05`） |
| `scope` / `acceptance` | string / string[] | 需求与验收（详细版在 `requirements.md` 或“快速档说明”） |
| `drafts` | object[] | CP-01 确认的设计草稿：`path`、`summary`。没有草稿为 `[]`（见 [checkpoints.md](checkpoints.md) §4） |
| `previousTask` | object \| null | 上一个任务：`path`（归档文件）、`handoff`（交给本任务的尾巴，如未提交的代码；没有写「无」）。第一个任务为 `null` |
| `context` | object[] | 本任务要读的背景文档：`path`、`why`（一句话：读它要知道什么）。只列和本任务有关的，按需读（见 §3） |
| `cp.*` | enum | `pending` \| `passed` \| `skipped`。`cp.design` 为设计确认（交互/视觉，[checkpoints.md](checkpoints.md) §2）；实例缺这一项，或现已适用设计确认但仍为 `skipped` 时，按 `pending` 处理。`cp.split` 是设计拆分完成信号，不是人工卡点：判定见 §7「设计拆分写完」，是输出 CP-02 的前提；快速档为 `skipped`；实例缺这一项，或标准档、重型档仍为 `skipped` 时，按 `pending` 处理 |
| `verify.*` | mixed | harness、对账、P1 audit 等客观门禁 |
| `reflection.*` | mixed | P1 / CP-06 结论摘要（非完整 Bugbot 日志） |
| `blockers` | string[] | 非空 → Agent 默认推荐 Stop |
| `running` | object \| null | 子 Agent 运行中记录：`run`（`<环节>-<序号>`）、`snapshot`（快照位置，命名由 3-6a 脚本定；Bugbot 与安全审查写空字符串；架构审查在脚本就绪前写工作区外那份启动前 `git status --short` 文件的路径）、`since`（ISO 8601）。无运行中的子 Agent 时为 `null`。实例缺这一项时按 `null` 处理。`schemaVersion` 仍为 2 |
| `extensions` | object | **项目特有**扩展（见各项目 `AGENTS.md`） |

大块终端日志 **不**写入 State；写路径或一行摘要到 `notes` / 对应字段。`notes` 只写断点和下一步，不超过 5 行；设计决定写进设计文档，再在 `context` 里指向它。人的决定与约束记入 `.sdlc/decisions.md`，经验与 bug 记入 `.sdlc/lessons.md`，不写进 `notes`（[memory.md](memory.md) §2）。

## 3. 读取

| 时机 | 动作 |
|------|------|
| **新 Chat / 用户说「续任务」「继续 SDLC」** | **第一件事**：Read `.sdlc/task-state.yaml`、`.sdlc/history/index.md`（若有）、`.sdlc/decisions.md`、`.sdlc/ops-log.md`；有 `specsDir` 时再读其中影响判断的交接文件，没有 `specsDir` 但 `route.md` 已存在时仍读这一份。再读 `git branch --show-current`，对照 `branch` 字段；汇报 `stage` + 下一步（§8）。`running` 不为空时先按 §8 处理。约束从 `decisions.md` 恢复；`route.md` 已存在时，口头补充和 CP-10 指向从这份文件恢复（[memory.md](memory.md) §3.3） |
| **任何开发类任务开场** | 开工检查的一部分：存在则 Read 并汇报，不存在则准备创建；并按 [memory.md](memory.md) §5.5 按路径召回经验 |
| **派 Bugbot / Security** | 将 `scope`、`verify.dataImpact` 等写入 Custom Instructions（可选） |

**分层读取（全面但按需）：**

| 层 | 读什么 | 何时读 |
|----|--------|--------|
| 1 当前任务 | `.sdlc/task-state.yaml`、`.sdlc/decisions.md`、`.sdlc/ops-log.md`；有 `specsDir` 时再读其中影响判断的交接文件；没有 `specsDir` 但 `route.md` 已存在时仍读这一份 | 每次新 Chat 必读；已生效约束以状态为「有效」的条目为准，「待确认」单独列出、尚未生效 |
| 2 任务索引 | `.sdlc/history/index.md` | 每次新 Chat 必读；只看行，不展开归档文件 |
| 3 按需深读 | `previousTask.path` 归档全文；`context` 里的文档；`AGENTS.md` 列的项目背景文档 | `previousTask` 不为 `null`，且 `handoff` 不是「无」或 `stage: requirements` 时，读归档全文。要动 `context` 里某份文档涉及的部分时读那一份。用户问到更早的任务时，按索引找到对应归档再读 |

不要一开场就把 history 全读一遍。项目长期背景（边界、产品、架构）以 `AGENTS.md` 和项目文档为准，不搬进 state。

## 4. 创建

创建与续用规则只写在本节，别处写指向。

| 时机 | 动作 |
|------|------|
| 口头补充须提前创建 `route.md` 时 | 若已有 task-state：同一任务则续用，只补写 `route.md`，不从模板重建。不同任务则先按 §5 归档。尚无 state 或归档之后，才从模板创建，填入 `taskId`、`branch`、`specsDir`、`stage`、`previousTask`、`context`；`route`、`scope`、`acceptance` 可先空；`drafts` 保持 `[]` |
| 路线写出后（所有档位） | 尚未创建则先按 §5 归档旧任务（同一任务不归档），再从模板创建并填入 `taskId`、`branch`、`specsDir`、`route`、`stage`、`previousTask`、`context`。已提前创建则续用并写入 `route`。快速档、B 类时设 `cp.design: skipped`。标准档此时保持 `pending`，CP-01 确认后再按是否改界面重写；重型档 A 类保持 `pending`。快速档同时从“快速档说明”写入 `scope`、`acceptance`，并设 `cp.cp01: skipped`、`cp.split: skipped`、`cp.cp02: skipped`、`stage: implement`。标准档、重型档此时 `scope`、`acceptance` 可先空，CP-01 输出对齐表后再写；`drafts` 在 CP-01 确认后再写 |
| 用户明确「小改动」 | 按快速档处理：同一任务则续用；不同任务则先按 §5 归档。再按上一行创建或续用，写入 `taskId`、`specsDir`、`route`，并在 `notes` 写明理由 |

## 5. 归档（不覆盖、不删除）

旧任务未收尾（编排 [AGENT.md](../AGENT.md) 步骤 1 的三种情况）时，须先经人确认收尾或挂起，再归档。

创建前若 `.sdlc/task-state.yaml` 已存在且 `taskId` 不同，先把它**移动**到 `.sdlc/history/{taskId}-{YYYYMMDD}.yaml`（日期取移动当天；同名已存在时加 `-2`、`-3`），再从模板创建。

| 时机 | 说明 |
|------|------|
| 用户在 CP-09 指定下一项 | 旧任务已过 CP-05，归档后新任务从开工检查开始 |
| 旧任务未结束，用户要求先做另一项 | 先在旧 state 写 `stage: paused` 和 `notes`（停在哪、为什么切走；未提交的文件、下一步、阻塞点），再归档 |

归档时同步在 `.sdlc/history/index.md` 追加一行（§6），新 state 的 `previousTask` 指向刚归档的文件并写 `handoff`。

恢复旧任务时，把 history 里的文件移回 `.sdlc/task-state.yaml`（当前 state 按上表先归档），并在索引那一行的「结果」列末尾加「（已恢复）」。

## 6. 归档索引 `.sdlc/history/index.md`

第一次归档时创建，之后每次归档追加一行，**不改旧行**（恢复时只在「结果」列末尾加「（已恢复）」）。新的在下面：

```markdown
# 任务归档索引

| 归档日 | 任务 | 结果 | 提交 | 交接 | 文件 |
|--------|------|------|------|------|------|
| 2026-10-21 | {taskId}：一句话范围 | 完成 / 暂停 / 放弃，停在哪个 CP | 提交号或「未提交」 | 留给后面的尾巴，没有写「无」 | `{taskId}-{YYYYMMDD}.yaml` |
```

每行控制在一屏能读完。细节留在归档文件和交接文件里。

## 7. 更新触发表

| 事件 | 字段 |
|------|------|
| 创建任务 | 全文件初始化 |
| 路线写出 | `route.projectType`、`route.tier`；快速档、B 类时 `cp.design: skipped`；标准档保持 `pending`，CP-01 后再按是否改界面重写；快速档同时 `scope`、`acceptance`，`cp.cp01: skipped`、`cp.split: skipped`、`cp.cp02: skipped`、`stage: implement` |
| 路线确认通过 | `route.confirmed: true` |
| CP-01「确认」 | `cp.cp01: passed`，`stage: design`，`drafts` 按确认的清单写入；按已确认范围重写 `cp.design`：适用设计确认则 `pending`，否则 `skipped` |
| CP-01 跳过（快速档、小改动） | `cp.cp01: skipped`、`cp.split: skipped`、`cp.cp02: skipped`、`stage: implement`，`notes` 理由 |
| 快速档退回重判、升为标准档或重型档 | 随新路线写 `route.tier`；`cp.cp01: pending`、`cp.split: pending`、`cp.cp02: pending`、`cp.cp05: pending`、`stage: requirements`，`route.confirmed: false`；新路线适用设计确认时 `cp.design: pending`，否则 `skipped`；`verify.*` 与 `reflection.*` 回到模板初始值；`scope`、`acceptance` 清空，CP-01 后按 `requirements.md` 重写；已有的 `test-plan.md`、`review.md` 不删除，文件开头标「作废：升档前的快速档产物」。退回原因按 [memory.md](memory.md) §5 记入 `.sdlc/lessons.md`，`notes` 只留断点和下一步 |
| 设计确认「确认设计」 | `cp.design: passed` |
| 架构审查「通过」 | `extensions.architectureReview.status: pending_confirm` |
| 用户「确认通过」 | `extensions.architectureReview.status: reviewed`，然后继续设计拆分 |
| 架构审查「要改」 | `extensions.architectureReview.status: changes_requested` |
| 用户「按审查改方案」 | `extensions.architectureReview.status: revising` |
| 用户「维持方案」 | `extensions.architectureReview.status: waived`，然后继续设计拆分 |
| 主 Agent 判定未触发，或子 Agent「这次不该审」 | `extensions.architectureReview.status: not_required`，写未触发理由后继续设计拆分 |
| 设计拆分写完：满足架构 [contract.md](../../architecture/contract.md)「完成标准」中「人已在 CP-02 回复」以外的各项 | `cp.split: passed`，然后才可输出 CP-02 |
| CP-02「调整范围」 | `scope`、`acceptance` 按新范围重写；`cp.split: pending`；按新范围重写 `cp.design`：适用设计确认则 `pending`，否则 `skipped`；删除 `extensions.architectureReview`，重新做触发判断；`stage: design` |
| CP-02「开始实现」 | `cp.cp02: passed`，`stage: implement` |
| 进入验证 | `stage: verify` |
| 只读对账完成 | `verify.reconcileDone` |
| harness 跑完 | `verify.harnessPass`、`verify.harnessCommand` |
| `guard:sdlc-p1-trigger-audit` 后 | `verify.p1Audit` |
| P1 Reflection 完成 | `reflection.p1.*`、`verify.p1Review` |
| 用户 CP-05「提交」 | `stage: submit` |
| CP-05 对话结束（用户已指示） | `cp.cp05: passed`；快速档同时 `route.confirmed: cp05` |
| CP-06 Reflection 完成 | `reflection.cp06.*` |
| commit 成功 | `cp.cp06: passed`，`stage: done`；文件保留到下一个任务创建前再归档 |
| 用户 CP-09 指定下一项 | 按 §5 归档，再创建新 state |
| 用户「暂停」 | `stage: paused` |
| 用户「继续改」 | `stage: implement`，追加 `blockers` 或清空已修项 |
| 启动任一子 Agent 前、存快照前 | `running.run`、`running.snapshot`、`running.since`（[subagents.md](subagents.md) §2）。Bugbot 与安全审查不存快照，`snapshot` 写空字符串。架构审查在脚本就绪前把启动前 `git status --short` 写入工作区外文件，`snapshot` 写该路径 |
| 子 Agent 核对完成、尚未落文件的新要求已写入，且快照记录已删（Bugbot 与安全审查无快照记录；架构审查按 §3 核对完成） | `running: null` |

**每次更新**须写 `updatedAt`（ISO 8601）、`updatedBy: agent`。State 记录进度，**不替代 CP**；授权仍靠人工 CP 回复。

### 人工何时介入

| 操作 | 谁做 |
|------|------|
| 创建、更新 state 文件 | Agent 自动，无需人编辑 yaml |
| CP-01～CP-10 确认 | 人。state 不替代 CP |
| 换 Chat 续做 | 人可选说「续任务」；Agent 也应自动 Read 已有 state |
| 手动改 state | 人可选（纠正 Agent 或强制暂停），不是日常路径 |
| commit state 文件 | Agent 建议；人在 CP-06「确认提交」时一并 commit |

Task State 是 Agent 维护的任务档案。人工介入点仍是 CP，不新增必须由人做的步骤。

## 8. 换 Chat 恢复

```markdown
📍 **任务恢复** · 自 `.sdlc/task-state.yaml`

| 项 | 值 |
|----|-----|
| 任务 | {taskId} |
| 分支 | {branch} |
| 档位与类型 | {route.tier} · {route.projectType} |
| 阶段 | {stage} |
| 阻塞 | {blockers 或 无} |
| 上一任务 | {previousTask.path 与 handoff，或 无} |

**建议下一步：** …（按 stage + cp + verify 推断）
```

从上往下逐行核对，多行同时成立时取第一行。

| state 条件 | 建议下一步 |
|------------|-----------|
| `running` 不为 `null` | 先问人旧对话里的子 Agent 是否已结束。确认前不改文件、不执行 git 操作、不输出检查点、不写入、不清空 `running`、不启动子 Agent、不进入下一环节、不归档、不切换任务。确认结束后：先看 `running.run` 的环节。环节为 Bugbot 或安全审查时，按现行 code-review 处理，不做快照核对；环节为架构审查时，按 [architecture-review.md](../../architecture/reference/architecture-review.md) §3 与 `running.snapshot` 所指的启动前 `git status` 文件再比，有变化则先还原、作废；其他环节按 [subagents.md](subagents.md) §6 核对。基线文件读不到时停下问人，不采纳该轮结论，不写入、不清空 `running`。核对完成且无需再问人时：若有尚未落文件的新要求，请人贴过来并写入；无论有没有待贴回内容，都清空 `running` |
| 用户提的新任务与 state 的 `taskId` 不同 | 先汇报旧任务断点；用户确认切换后按 §5 归档，不覆盖 |
| `route` 缺失，或 `route.tier` 为空 | 先判档（v1 实例，或口头补充提前创建、路线尚未写出） |
| `route.tier` 为 standard 或 heavy，且 `cp.cp01: skipped` 或 `cp.cp02: skipped` | 按 §7「快速档退回重判、升为标准档或重型档」重置，再走路线确认，不得进入编码 |
| 标准档、重型档 `route.tier` 已写出且 `route.confirmed` 不为 true | 停在路线确认，等人确认。不得进入 CP-01 |
| `stage: requirements` 且 `cp.cp01: pending`，且标准档、重型档的 `route.confirmed` 为 true | 继续 CP-01 或等人确认 |
| `cp.cp01: passed`，适用设计确认（仅 A 类：标准档改到界面时，或重型档），且 `cp.design` 不为 `passed` | 继续交互、视觉，或停在设计确认等人「确认设计」。不得进入架构审查或 CP-02 |
| `extensions.architectureReview.status: pending_confirm` 且 `cp.cp02: pending` | 停在架构审查，等用户「确认通过」。不得输出 CP-02 |
| `extensions.architectureReview.status: changes_requested` 且 `cp.cp02: pending` | 停在架构审查，等用户「按审查改方案」或「维持方案」。不得输出 CP-02 |
| `extensions.architectureReview.status: revising` 且 `cp.cp02: pending` | 用户已选「按审查改方案」。继续改方案并再审，不得再次询问该选择，不得输出 CP-02 |
| `extensions.architectureReview.status: waived` 或 `reviewed` 或 `not_required`，`cp.split` 不为 `passed`，且 `cp.cp02: pending` | 继续设计拆分，写完后按 §7 记 `cp.split: passed`。不得输出 CP-02 |
| `extensions.architectureReview.status: waived` 或 `reviewed` 或 `not_required`，`cp.split: passed`，且 `cp.cp02: pending` | 输出 CP-02 |
| `extensions.architectureReview` 尚未写入，且 `cp.cp01` 为 `passed` 或 `skipped`、`cp.cp02: pending`（标准、重型） | 先做架构审查触发判断并写下 status。不得输出 CP-02 |
| 快速档已命中测试 [verify-order.md](../../test/reference/verify-order.md) §1：改了 schema，命中数据影响面，或改到权限、金额、对外接口。route 或交接还没写「已退回」时同样适用 | 交编排重判，不继续在快速档编码。不补跑变更链、harness、对账、P1、安全冒烟。若还没记下「已退回」，随重判一并记下；这是记录，不是停下或跳过补跑的前提 |
| `route.tier: fast` 且 `cp.cp01: skipped` 且 `stage: implement`，且未命中上面的 §1 | 阶段 3 编码 |
| `cp.cp02: passed` 且 `stage: implement` | 阶段 3 编码（标准档、重型档） |
| `stage: verify` 且 `harnessPass: null` | 跑 harness / 对账。快速档须未命中上面的 §1；标准档、重型档按完整验证顺序执行 |
| `harnessPass: true` 且 `cp.cp05: pending` | CP-05 汇报 |
| 用户已说「提交」且 `cp.cp06: pending` | CP-06 Reflection + commit |

## 9. 项目 extensions

各业务项目在 `AGENTS.md` 声明 `extensions` 键，例如 `reviewTier: L2`、`harnessProfile: ci`。**禁止**为项目特有字段修改核心 schema 字段名。

标准库预留的架构审查扩展（未触发可省略整段）：`required`、`reason`、`status`（`not_required` | `pending_confirm` | `changes_requested` | `revising` | `reviewed` | `waived`）。含义见 [agents/architecture/reference/architecture-review.md](../../architecture/reference/architecture-review.md) §6。

## 10. 禁止

- 有 state 文件却从不 Read（换 Chat 场景）
- 过 CP 不更新 state
- 新任务直接覆盖或删除旧任务的 state
- 用 state 代替 harness 或 CP 授权
- 在标准库仓库创建业务项目的 state 实例
