# 编码规程：开场、执行链、CP-03 与禁止

> 来源：`.cursor/skills/sdlc-implement`、`docs/stages/03-implement.md`（基准 `8faa9c7`）
> CP-03、CP-04 判据见 [agents/orchestrator/reference/rubrics.md](../../orchestrator/reference/rubrics.md) §4、§5

## 1. 开场（收到「开始实现」后第一句）

开场由主对话说出。研发以子 Agent 运行时，子 Agent 不说下面的话，只把进展写进 `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md`（编排 [subagents.md](../../orchestrator/reference/subagents.md) §4）。

下面这段只用于标准档、重型档。

```markdown
✅ 已收到「开始实现」→ 进入 **阶段 3 · 编码实现**

**接下来自动完成（无需你回复）：** 在已声明文件内改代码 → 若改 schema，按 CP-02 计划执行 migration 链 → 若命中业务数据影响面，按计划做**只读**抽样对账并整理结论与问题（遵守 Rule `data-redlines`）→ 跑 test:harness:ci → 若命中 P1，须 **`🔄 Reflection · P1`**
**预计下次需要你介入：** 验证与 Reflection 完成后 **CP-05**；**若需 CP-02 未声明的新 npm 包 → 先 CP-03「确认安装」**
```

快速档没有 CP-02，不用上面的开场。开场改为「按快速档说明改 <文件>」。开工前两道都要过，否则退回重判、不改代码，也不跑 migration、对账、harness、P1、安全冒烟：一是说明写了「数据影响面：无」及理由，且改动未命中查询/筛选语义、归属/归因、聚合、金额/电量口径、可见范围；二是改动未命中权限、金额、schema、对外接口。命中任一道都整段退回（测试 `verify-order.md` §1）。主对话进行中回复开头：`📍 阶段 3/5 · 编码实现`。子 Agent 不写这句，进展写入 `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md`。

## 2. 执行

1. **声明**：「本次只会修改以下文件：…」（取自 `tasks.md` 或快速档说明）
2. **影响面**：动手前搜本次要改的关键词，列出受影响文件。若超出步骤 1 的声明，停下按 CP-04 问人，不自行扩大声明，也不改声明外的文件。回复选项见编排 checkpoints。人同意修的文件补进声明再改；人回复「跳过」则那些文件不改，任务继续停在未完成，不标完成。声明内的文件一起改；交审查前自己对照影响面与声明
3. 按文件类型使用技术栈规范（资产库技术栈层；第 2b 步入库前为本机 `web-*` Skill）：
   - API → `web-api-route-standard`
   - 前端请求 → `web-api-fetch-standard`
   - 组件 → `web-component-design-standard`
   - 数据库 → `web-db-design-standard`
4. 遵守 [coding-principles.md](coding-principles.md) 与红线 Rule `security-baseline.mdc`、`data-redlines.mdc`
5. 行为/接口变更时同步文档（coding-principles §2）
6. 完成后交测试 Agent，不自动 commit

## 3. 数据库变更链与对账（研发执行部分）

- 数据库变更链每一步仅在上一步成功后执行；任一步失败时停止后续步骤（包括 harness），进入 CP-05 汇报并推荐 **Stop**。研发以子 Agent 运行时，把失败事实交回主对话，由主 Agent 在 CP-05 汇报。本条只适用于标准档、重型档。快速档命中 §1 的退回条件时不执行变更链
- 业务数据对账遵守 Rule `data-redlines`；研发执行对账时只读，产出结论与问题
- 标准档、重型档命中数据影响面时：只读对账须在 `test:harness:ci` **之前**完成；**未执行、缺证据、或核对中写库**时禁止跑 harness，进入 CP-05 推荐 **Stop**（以子 Agent 运行时同样交回主对话）；结论为「有差异」但已给出问题清单时仍可跑 harness，由 CP-05 决定是否允许提交。快速档命中数据影响面，或改到权限、金额、schema、对外接口时，不在快速档做对账，退回重判（测试 `verify-order.md` §3）

完整验证顺序由测试 Agent 负责：[agents/test/reference/verify-order.md](../../test/reference/verify-order.md)。

## 4. CP-03 · 拟新增 npm 依赖（必须停）

当需要 **新增 CP-02 未列出的生产依赖**（或首次 `pnpm add` / 改 `package.json` dependencies）时：

- **禁止**先安装再继续
- **必须**输出 CP-03 决策包（含包名、用途、替代、影响）。研发以子 Agent 运行时，把包名、用途、替代、影响交回主对话，由主 Agent 输出决策包并问人
- 用户 **「确认安装」** 后方可执行安装；否则 **「换方案」** / **「暂停」**

```markdown
📍 阶段 3/5 · 编码实现 · **拟新增外部 npm 依赖**

### ① 本卡点目的
新装第三方库影响供应链与 bundle，须负责人确认后再安装。

### ②～④ …（判据见编排 rubrics §4）

### ⑤ 请你回复
1. **「确认安装」** — 安装 `<pkg>` 并继续
2. **「换方案：…」** — 不安装
3. **「暂停」**

⏸ **CP-03 依赖阻塞暂停**
```

CP-02 已列出且用户已「开始实现」的依赖：**无需**再 CP-03，可直接安装。

CP-03（缺接口/数据/环境）与 CP-04（范围外问题或新增规则）同样必须用决策包 + 编号选项。以子 Agent 运行时，同样只交回事实，由主 Agent 问人。

## 5. 与用户协作

- 发现无关 bug → 先报告（CP-04），等确认再修。以子 Agent 运行时，报告交回主对话
- 修复审查或验证发现的问题时，只改问题本身；需要新增规则时停下按 CP-04 问人（回复见编排 checkpoints）。以子 Agent 运行时，把要加的规则交回主对话，由主 Agent 问人
- 发现外部数据缺口 → 立即主动指出（见项目 AGENTS.md 数据依赖规程）。以子 Agent 运行时，交回主对话，由主 Agent 指出并走 CP-03

## 6. 禁止

- 不写「无需回复」预告就长时间沉默改代码。以子 Agent 运行时，由主 Agent 预告，子 Agent 写 `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md`
- CP-03/04 不给选项。以子 Agent 运行时，选项由主 Agent 给出
- 实现完自动 commit
- 顺手改用户未提及的文件
- 修复时顺手新增规则
- 引入 `console.log` 到提交代码
- 单文件超过 300 行仍继续堆逻辑（应拆分）；函数规模以**圈复杂度 ≤10** 为准（非 50 行硬线）
- 在「校验/对账」步骤中违反 Rule `data-redlines`
- **未经 CP-02 已列依赖 +「开始实现」，或 CP-03「确认安装」，执行 `pnpm add` / 新增生产依赖**
- **违反红线 Rule** `data-redlines`、`security-baseline`（§2 第 4 步）
- harness 失败仍进入 CP-05 并推荐「提交」（须先修到 ✅ 或明确 Stop）
