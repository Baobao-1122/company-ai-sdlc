# 验证顺序、P1 预审与 CP-05

> 来源：`.cursor/skills/sdlc-verify`、`docs/stages/04-verify.md`、`docs/code-review.md` §10、`docs/decision-rubrics.md` §3 CP-05（基准 `8faa9c7`）；P1 触发文字版参考甲：P1 触发检查脚本

## 1. 统一执行顺序（硬性）

条件门禁按下列顺序执行；**任一步失败则停止后续步骤（含 harness）**，进入 CP-05 推荐 **Stop**：

```text
（若改 schema）migration prepare → 应用 → 结构检查 → 依赖 API 冒烟
    ↓
（若命中业务数据影响面）只读抽样对账 → 输出结论与问题清单
    ↓
test:harness:ci（只改文档且人已同意时，可用 doc-phase-checklist.md 代替）
    ↓
（A 类改到界面时）E2E 黄金路径（若触发）→ 截图验收
    ↓
（若命中 P1 触发器）🔄 Reflection · P1
    ↓
CP-05 汇报
```

**禁止**在只读对账未完成（或失败）时先跑 `test:harness:ci`。Harness 绿不能替代业务结果核对，也不能替代截图验收。**禁止在 harness 之前跑 P1**：先客观门禁，再 Bugbot 互查。

进行中：`📍 阶段 4/5 · 验证门禁` → 完成后 `📍 阶段 4/5 · 验证完成 · 等待你的指示`。

## 2. 数据库结构变更（条件必跑）

本次修改表、字段、索引、约束或数据库枚举时，必须按顺序完成（**本段不含 harness**）：

1. 完成 migration prepare：工具生成，或手写后检查 journal/manifest，并确认已纳入版本管理
2. 将 migration 应用至本次验收使用的本地、测试或隔离集成库
3. 执行项目提供的迁移状态或数据库结构一致性检查
4. 针对性冒烟验证至少一个依赖新结构的 API 或数据访问路径；通用 Harness smoke 只有明确覆盖本次新增/变更结构时才能替代

环境暂不可用时，必须在 CP-05 标为 **Stop** 或明确的未完成项；migration 文件已准备不等于迁移已完成。

## 3. 业务数据影响（条件必跑 · 只读）

CP-02 已声明命中数据影响面时，必须在 **`test:harness:ci` 之前**按计划完成**只读**抽样对账（可用项目脚本、SQL 或手工导出对比）：

1. 按计划取样本与指标
2. 对比基线（改前结果或外部真相）与改后结果
3. 输出**结论**（通过 / 有差异）与**问题清单**（差异项、可能原因、是否阻塞提交）
4. **禁止**在对账过程中对业务库做任何 INSERT / UPDATE / DELETE / TRUNCATE
5. 发现需修数时：只报告问题；修复必须另开任务并单独授权（写生产走 CP-10）

缺数字证据、核对未执行、或核对中改删了数据 → **不得进入 harness**，CP-05 推荐 **Stop**。结论为「有差异」但已给出问题清单时：**可以**继续跑 harness，是否允许提交由 CP-05 决策包判定。

结构验证（migration）与业务结果验证（本门禁）**互不替代**；两者都命中时：先结构链，再只读对账，最后 harness。

## 4. Harness 与 P1 预 Review

```bash
# 仅在前置条件门禁全部通过后执行（按项目 package.json 为准）
pnpm test:harness:ci
```

若项目有额外校验（如只读 `reconcile:*`），按 `AGENTS.md` 的 Agent 执行规程追加；只读对账命令插入在 harness **之前**。Harness Profile：`local` 本地快速反馈；`ci` 合并前必跑；`full` / `release` 发版前全量（定义在项目根 `harness.config.ts`）。

**P1 目的：** Reflection 早期互查；**不替代** CP-06 commit 前 Review。

**P1 触发器（命中任一）：**

| 类别 | 路径 / 条件 |
|------|-------------|
| 敏感路径 | 审查与发布 [code-review.md](../../review-release/reference/code-review.md) §3（API、auth/RBAC、middleware 与会话 Cookie、密钥等） |
| 项目 L2 扩展 | 项目 `AGENTS.md` §Code Review 路径表追加项 |
| 数据库 | 本次改动 schema / migration |
| 业务口径 | CP-02 声明**业务数据影响面**（账单、聚合、归属、金额口径等） |
| 显式声明 | CP-02 验收写「本任务跑 P1 预 Review」 |

**可跳过 P1（须在 CP-05 说明理由）：** 仅 docs、仅 `.cursor/rules`、纯样式文件、与上述无关的极小改动。项目有 `guard:sdlc-p1-trigger-audit` 时以脚本输出为准，不自判。

**执行：**

0. **调用 subagent 前** — 必须发送 **P1 开场话术**（含 `🔄 Reflection` 标题，code-review §11.2）
1. 按 code-review §3 选 L1/L2 档位
2. 启动 **Bugbot** subagent（`Diff: uncommitted changes`，Custom Instructions 同 CP-06）
3. L2 时再启动 **Security Review**
4. **禁止**主 Agent 自读 diff 代替 Bugbot
5. **不需要**请用户手动切换 Cursor 聊天模型（subagent 已是不同 Agent）
6. **subagent 返回后** — 必须发送 **Reflection 完成**块（code-review §11.3），再进入 CP-05

**有 Blocker/High：** 先修 → 重跑 harness → 再跑 P1（第 2 轮须标注 `🔄 Reflection · 第 2 轮`）→ 再 CP-05；推荐 **Stop**，勿默认「提交」。

**未触发：** CP-05 须写「ℹ️ Reflection · P1 未触发 — 原因：…」。

## 5. CP-05 判据

| # | 判断要点 | Allow 进入提交 | Stop |
|---|----------|----------------|------|
| 1 | Harness | `test:harness:ci`（或 AGENTS 规定命令）✅；或人已同意用文档期清单代替，且清单全部 PASS | ❌ 或未跑；未经人同意就用清单代替 |
| 2 | 改动与 CP-02 一致 | 未超范围 | 有未声明文件改动 |
| 3 | 手动验收步骤 | Agent 已给出 | 缺失 |
| 4 | 数据库结构一致性 | 不涉及数据库结构，或 migration 已纳入版本管理、应用至验收环境并通过结构检查与依赖 API 冒烟 | schema 已变更但无 migration，或 migration 仅准备未应用、验收库未更新、依赖 API 未验证 |
| 5 | 业务数据抽样对账 | 未命中数据影响面；或已按 CP-02 计划完成**只读**核对，并给出结论与问题清单（含数字证据） | 缺对账证据；核对过程改删了业务数据；只说「已对过」无结论/问题表 |
| 6 | P1 预 Review（命中 §4 时） | harness ✅ 后已跑 Bugbot（+ Security）；CP-05 含 P1 结论；无 Blocker/High 或已先修 | 应触发却未跑；有 Blocker/High 仍推荐「提交」 |
| 7 | 配置与硬编码 | 与 CP-02「配置与常量计划」一致；无新增 inline 密钥/env 字面量/散落错误字符串；新增 env 已更 example 与 deploy（若适用） | 计划外写死配置；新增 env 未文档化；错误仍 inline 在业务逻辑 |
| 8 | npm 依赖与 TS 质量 | 与 CP-02「依赖与库计划」及 CP-03「确认安装」一致；无计划外生产依赖；L4 lint 含 any/空 catch 时须 ✅ | 未经 CP-02/03 的新增包；lint ❌ 仍进入提交 |
| 9 | 安全冒烟与数据红线 | 未改 API/安全面，或已执行 CP-02 计划的手动项（越权/非法 body 等）；**无生产库写操作**；对账仍只读 | 改 API 未冒烟；diff/行为触及生产写库；校验脚本含写库 |
| 10 | 用例覆盖 | 每条验收标准至少一条用例（`test-plan.md`） | 有 AC 无用例 |
| 11 | 截图验收（A 类改到界面时） | 已截图并逐条对照视觉验收点 | 改到界面而无截图验收 |
| 12 | 档位与路线（快速档） | 已汇报档位与路线；人未提出重判 | 未汇报 |

## 6. CP-05 输出结构

```markdown
📍 阶段 4/5 · 验证完成 · **等待你的下一步指示**

（改动摘要；快速档附档位与路线）

### 数据库迁移验证（涉及 schema 时必填）
### 业务数据只读对账（命中数据影响面时必填）
- 样本与指标 / 基线 vs 改后 / 结论：通过 / 有差异 / 问题清单 / 是否改删数据：否（必须为否）
### 配置与硬编码（对照 CP-02 计划）
### npm 依赖（对照 CP-02 / CP-03）
### 安全冒烟与数据红线
- **生产库写操作：** 无 / ⛔ 触及须 CP-10
### 用例与截图验收
### P1 预 Review
- 触发：是 / 否（否须写原因）· 档位 · 结论 ✅/⚠️/❌ · 问题数 · commit 前仍须 CP-06
### Harness 与手动验收
| 命令 | 结果 | 说明 |
### 如何手动验收
1. …

### ①～⑤（判据见本文 §5）
1. **「提交」**  2. **「继续改：…」**  3. **「下一项」**  4. **「暂停」**

⏸ **CP-05 完成暂停**
```

用户说「提交」后交审查与发布 Agent，禁止直接进入 `git commit`（CP-06 为 commit 前最后一轮，即使 P1 已通过）。

## 7. 禁止

- 未跑命令就声称「已修好」；失败时不说明原因与下一步
- CP-05 后直接 commit
- harness 前跑 P1；P1 跳过 Bugbot、主 Agent 自审代替；P1 有 Blocker/High 仍默认推荐「提交」
- **Reflection 轮次未用 🔄 标题告知用户**
- CP-05 只有选项、无判据/自检/推荐
- 数据库结构变更未应用到验收环境就声称完成；只准备 migration 文件就进入 API 或页面验收
- 以校验/对账名义修改或删除业务数据；命中数据影响面却无结论与问题清单
- 只读对账或结构链未完成仍执行 harness
