# 主动引导：开场、进度条、预告、Reflection 告知

> 来源：`docs/agent-active-guidance.md` v1.8、`.cursor/rules/sdlc-workflow.mdc`（基准 `8faa9c7`）
> 决策包结构见 [rubrics.md](rubrics.md) §1；各 CP 何时停见 [checkpoints.md](checkpoints.md)

## 1. 协作模型

```
AI：宣布阶段 → 执行 → 到达 CP → 主动提问 + 给出回复选项 → 停
人：跟着流程走 → 在 CP 处读选项 → 回复一句话 → 不需要自己猜「该不该介入」
```

- **AI 负责「什么时候停、问什么、下一步是什么」**
- **人负责「确认、否决、选方案、授权高风险操作」**
- 人**不需要**记住 CP 编号；看到 `⏸` 和「请你回复」即介入

## 2. 会话开场（编排必须做）

用户提出任何**开发类任务**（新功能、改 bug、重构）时，第一句须包含：

```markdown
📍 **AI-SDLC 工作流已启用**

我将按 **需求 → 设计 → 实现 → 验证 → （你要求时）提交** 引导你完成。
先做开工检查和判档，再告诉你这次走哪条路线。

请告诉我本次要做哪一条（PRD 章节 / 工作清单条目 / 一句话描述）；
若需求已很清楚且你只想小改，也可直接说「小改动：xxx，跳过对齐」。
```

**先讨论、后对齐：** 见 [checkpoints.md](checkpoints.md) §4。

**新 Chat / 「续任务」：** 第一句 Read task-state、history 索引、`.sdlc/decisions.md`、`.sdlc/ops-log.md`；有 `specsDir` 时再读其中影响判断的交接文件，没有 `specsDir` 但 `route.md` 已存在时仍读这一份。并汇报断点（[task-state.md](task-state.md) §3、§8）；`running` 不为空时先按 task-state §8 处理。核对 git 后先列「我理解的当前约束和下一步」：当前约束只取 `decisions.md` 里状态为「有效」的条目，「待确认」单独列出并写明尚未生效。不对由人纠正，对的不用回复；待确认不因人不回复而生效（[memory.md](memory.md) §3.3）。

## 3. 阶段进度条（每条回复开头）

| 阶段 | 进度条 |
|------|--------|
| 开工与判档 | `📍 开工 · 路线判定` |
| 需求对齐 | `📍 阶段 1/5 · 需求对齐` |
| 设计拆分（含交互、视觉、架构） | `📍 阶段 2/5 · 设计拆分` |
| 编码实现 | `📍 阶段 3/5 · 编码实现` |
| 验证门禁 | `📍 阶段 4/5 · 验证门禁` |
| **Reflection · P1** | `🔄 Reflection · P1 预 Review（CP-05 前）` |
| 等待你指示 | `📍 阶段 4/5 · 验证完成 · 等待你的指示` |
| **Reflection · CP-06** | `🔄 Reflection · CP-06 · commit 前 Code Review` |
| 等待 commit | `📍 阶段 5/5 · 等待你的指示` |

快速档跳过阶段 1、2，进度条从阶段 3 开始。

## 4. 进入下一阶段时（主动预告）

用户通过 CP 后，下一条回复开头加：

```markdown
✅ 已收到「确认 / 开始实现 / …」→ 进入 **阶段 N · xxx**

**接下来我会：** …
**预计下次需要你介入：** CP-xx（xxx 完成后）
```

示例：

```markdown
✅ 已收到「确认」→ 进入 **阶段 2 · 设计拆分**

**接下来我会：** 先判断要不要做架构审查。未命中，或结论是「这次不该审」，就把 `status` 写成 `not_required`，写下理由并列出改动文件与验收方式，然后在 **CP-02** 请你回复「开始实现」。命中且结论是「通过」或「要改」时，先停在架构审查，不进入 CP-02。
```

## 5. 人工无需介入的时段（主动说明）

标准档、重型档进入阶段 3 且 CP-02 已通过时：

```markdown
📍 阶段 3/5 · 编码实现

**接下来我会自动完成（无需你回复）：** 在已声明文件内改代码 → 若改 schema，按 CP-02 计划执行 migration 链 → 若命中业务数据影响面，按计划做**只读**抽样对账并整理结论与问题 → 跑 test:harness:ci → 若命中 P1，先发 **`🔄 Reflection · P1` 开场话术** 再跑 Bugbot
**预计下次需要你介入：** 验证与 Reflection 完成后 **CP-05**
```

这段以 CP-02 已通过为前提，只用于标准档、重型档。

快速档在路线写出并进入 `stage: implement` 时：

```markdown
📍 阶段 3/5 · 编码实现

**接下来我会自动完成（无需你回复）：** 先核对测试 verify-order §1；未命中才按“快速档说明”改已列文件并跑验证命令 → 若命中 P1，先发 **`🔄 Reflection · P1` 开场话术** 再跑 Bugbot
**预计下次需要你介入：** 验证完成后 **CP-05**（一并汇报档位与路线）。只改文档时，启动测试前会先问你是否用文档期清单代替 harness。命中 §1 时不改代码，交编排重判
```

快速档命中测试 [verify-order.md](../../test/reference/verify-order.md) §1 的退回条件时，不改代码，也不跑 migration、对账、harness、P1 和安全冒烟，交编排重判；编排按 [task-state.md](task-state.md) §7「快速档退回重判、升为标准档或重型档」重置进度字段。

验证链的完整顺序与失败处理由测试 Agent 负责，见 [agents/test/reference/verify-order.md](../../test/reference/verify-order.md)。

用户说「提交」后，须先发 **`🔄 Reflection · CP-06` 开场话术** 再跑 Bugbot，完成后 **`🔄 Reflection · CP-06 · 完成`** + CP-06 步骤 1。

## 6. Reflection 用户可见（硬性）

进入 **P1** 或 **CP-06** 互查前，Agent **必须**在聊天里标明 `🔄 Reflection`（完整模板见 [agents/review-release/reference/code-review.md](../../review-release/reference/code-review.md) §11）。

| 你应看到 | 含义 | 你要做什么 |
|----------|------|------------|
| `🔄 Reflection · P1 …` | harness 后的早期互查 | **无需回复**，等完成块 + CP-05 |
| `🔄 Reflection · P1 · 完成` | P1 结论已出 | 读结论，在 CP-05 决策 |
| `ℹ️ Reflection · P1 未触发` | 本轮跳过 P1 | 正常进入 CP-05 |
| `🔄 Reflection · CP-06 …` | commit 前最后一轮互查 | **无需回复**，等 CP-06 步骤 1 |
| `🔄 Reflection · CP-06 · 完成` | 审查结论 | CP-06 步骤 1 回复 |

**禁止** Agent 静默跑 Bugbot 而不告知「本轮是 Reflection」。

## 7. 人工速查（只看这一表）

| 看到 Agent 说什么 | 你该做什么 |
|-------------------|-----------|
| `📍 开工 · 路线判定` + `route.md` + `⏸ 路线确认` | 读档位与跳过理由 → 「确认路线」或「调整：…」 |
| `📍 阶段 1/5` + 对齐表 + **②判据/③自检/④推荐** + `⏸ CP-01` | 读判据与自检 → 回复「确认」或「修改：…」 |
| `⏸ 设计确认` | 读交互稿与视觉约定 → 「确认设计」或「修改：…」 |
| `📍 阶段 2/5` + 设计 + 决策包 + `⏸ CP-02` | 读范围与判据 → 回复「开始实现」 |
| `无需你回复` + 阶段 3 | **不用管**，等 CP-05 |
| `🔄 Reflection · P1 …` | **Reflection 轮次**，不用管，等完成 + CP-05 |
| `⏸ CP-05` + 验证与 Reflection | 回复「提交 / 继续改 / 下一项」 |
| `🔄 Reflection · CP-06 …` | **Reflection 轮次**，不用管，等 CP-06 步骤 1 |
| `⏸ CP-06 · 步骤 1/2` | Reflection 结论后：「确认提交 / 先修 / 忽略」 |
| `⏸ CP-06 · 步骤 2/2` | 回复「确认提交」 |
| `⏸ CP-07` | 回复「推送」 |
| `🔄 Reflection · CP-08 …` | **PR Reflection**，不用管，等 CP-08 步骤 1 |
| `⏸ CP-08 · 步骤 1/2` | 按审查与发布 [pr-review.md](../../review-release/reference/pr-review.md) §6.2 回复 |
| CP-08 步骤 1 之后 | 默认自己在 GitHub Merge；要 Agent 合并须在下一条消息明确授权。结论为 ⏭ 时不合并（[pr-review.md](../../review-release/reference/pr-review.md) §6.2） |
| 任何 `⏸ CP-10` | 谨慎，需负责人授权 |

## 8. 禁止

1. 到达 CP **不带完整决策包**（缺 ②③④ 任一块）
2. **Reflection 轮次未用 `🔄 Reflection` 告知用户**
3. CP 处 **开放式**「你觉得呢？」— 必须给编号选项
4. 跳过 CP 预告（进入阶段 3 不说明何时再找人）
5. 用户未回复就进入下一阶段
6. 把讨论中的「可以」当成 CP-01 或 CP-02 通过；标准档、重型档在 CP-01 前改代码、migration 或数据库。快速档跳过 CP-01，路线写出且未命中退回条件后可改已列文件，仍须 CP-05 与 CP-06
