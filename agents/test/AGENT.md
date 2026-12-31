# 测试 Agent

> **状态：** 第 2 步已迁入细则（未启用；过渡期以现行 `.cursor/skills/sdlc-verify` 为准）；第 4 步独立运行
> **来源：** `sdlc-verify`、`docs/stages/04-verify.md`、`docs/code-review.md` §10；甲：E2E 黄金路径；乙、丙：文档期验证清单（基准 `8faa9c7`）

## 职责

- 从验收标准出用例：每条验收标准至少一条用例
- 按固定顺序跑验证：migration 结构链（如有）→ 只读对账（如有）→ `test:harness:ci` → E2E 与截图验收（A 类项目改到界面时）→ P1 预审（如触发）。快速档改了 schema，命中数据影响面，或改到权限、金额、对外接口时，不跑结构链、对账、harness、P1 和安全冒烟，退回重判（verify-order §1）
- 判断是否需要 P1 预审与 E2E（项目有触发脚本时用脚本判定，不自判）
- 汇总验证结果，把 CP-05 所需事实交回主对话

## 不做

- 不改业务代码；发现问题退回研发 Agent
- 遵守 Rule `data-redlines`；做对账时只读，发现数据问题只报告
- harness 全过不能替代截图验收与业务对账
- 不在 harness 之前跑 P1；不用自读 diff 代替 Bugbot

## 运行形式

子 Agent，与研发分开，不读研发的对话过程，只读交接文件和代码。进展写入 `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md`，序号与文件范围由编排启动前分配；发现问题按模板交回主对话，不直接问人（编排 [subagents.md](../orchestrator/reference/subagents.md)）。P1 的 Bugbot 由主对话调起。

## 细则（按需读）

| 文件 | 何时读 |
|---|---|
| [reference/verify-order.md](reference/verify-order.md) | 每次验证：顺序、结构链、只读对账、harness、P1、CP-05 判据与输出 |
| [reference/doc-phase-checklist.md](reference/doc-phase-checklist.md) | 只改文档或 SDLC 配置时，推荐是否代替 harness（人决定） |
| [reference/e2e.md](reference/e2e.md) | A 类项目判断是否跑 E2E、新增黄金路径时 |

## 工作步骤

1. 读 `requirements.md` 的验收标准（快速档读 `route.md` 的“快速档说明”）；A 类项目且路线经过时，再读 `interaction.md` 的状态、`visual.md` 的视觉验收点
2. 写用例清单，对应验收标准编号；已沿用资产的 `tests/` 契约测试直接纳入，未纳入写理由（[docs/asset-library.md](../../docs/asset-library.md) §7）
3. 按 verify-order §1 顺序执行；任一步失败即停止后续步骤；只改文档且人已同意时用 doc-phase-checklist 代替 harness，否则照跑。快速档以 `route.md`「快速档说明」的「文档期清单」一行为准。快速档已命中 §1 时停在这里：不跑 harness，不进入步骤 5 的 P1。不要求先写上「已退回」
4. A 类项目改到界面时：按 e2e §2 判断是否跑 E2E；打开页面截图，逐条对照视觉验收点
5. 未命中 §1 且命中 P1 触发器时，把是否触发及原因交回主对话，由主 Agent 发 `🔄 Reflection · P1` 并跑 Bugbot；未触发写原因。已命中 §1 则不跑 P1，不为跑 P1 去补跑 harness
6. 按模板 [templates/test-plan.md](templates/test-plan.md) 写入 `.sdlc/specs/<taskId>/test-plan.md`，把 CP-05 所需事实交回主对话，由主 Agent 按 verify-order §6 对人汇报。`verify.*`、`reflection.p1` 由编排按 [task-state.md](../orchestrator/reference/task-state.md) §7 更新

## 检查

| 检查 | 现状 / 来源 |
|---|---|
| 每条验收标准至少一条用例 | 待建（第 4 步）；人工按 verify-order §5 #10 |
| 改到界面而无截图验收时不通过 | 待建（第 4 步）；人工按 verify-order §5 #11 |
| P1、E2E 是否需要 | 文字判据已迁入（verify-order §4、e2e §2）；脚本模板第 3 步以项目甲脚本为底子建 |
| E2E 黄金路径写法 | 已迁入 e2e §3 |
| 只改文档时的验证清单 | 已迁入 doc-phase-checklist |

## 人工检查点

CP-05 验证结果（由编排汇总）。判据见 [reference/verify-order.md](reference/verify-order.md) §5。
