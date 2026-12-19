# Code Review（每次 commit 前必跑）

> 来源：`docs/code-review.md` v1.8、`.cursor/skills/sdlc-review`、`docs/stages/05-release.md`、`docs/decision-rubrics.md` §3 CP-06（基准 `8faa9c7`）。§12 为新增
> 执行方式：Cursor Bugbot / Security Review subagent（只读）

## 1. 硬性规则

**每次 `git commit` 之前，Agent 必须执行 Code Review。** 无例外（除非 diff 为空）。三个档位都一样，快速档只合并人工确认，机器审查不减。

顺序固定：

```
test:harness:ci 通过（或你接受 ⏭ 原因）
  → P1 预 Review（若命中触发器 — harness 之后、CP-05 之前；测试交回是否触发，主 Agent 执行）
  → ⏸ CP-05 汇报（须含 P1 结论或「未触发」说明）
  → 你说「提交」
  → **pnpm guard:sdlc-commit-rules**（激活 `.cursor/rules` + 项目已有 guard，见 [commit-rules.md](commit-rules.md)）
  → Bugbot [+ Security] — CP-06 Reflection；Instructions 含 applicable_rules
  → ⏸ CP-06 步骤 1：Review 结果，等你决定
  → 展示 commit 拆分与 message
  → ⏸ CP-06 步骤 2：等你「确认提交」（快速档与步骤 1 合为一步）
  → git commit（用户未要求时不 push）
```

快速档已命中测试 [verify-order.md](../../test/reference/verify-order.md) §1（改了 schema，命中数据影响面，或改到权限、金额、对外接口）时，不走上面的顺序：不要求 `test:harness:ci` 通过，不跑 P1，不进入提交。交编排重判。不要求 route 或交接已经写上「已退回」。上面的顺序只适用于未命中 §1 的快速档，以及标准档、重型档。

**禁止：** 跳过 `guard:sdlc-commit-rules`（业务项目已接入时）或 Review 直接 commit；Review 与实现同一轮自审代替 Bugbot；**静默跑 Bugbot 而不标注 `🔄 Reflection`**（见 §11）。

**前置：** 未命中 §1 时，已跑或你接受跳过 `test:harness:ci`，且 P1 已通过或未触发（P1 **不替代** CP-06）。快速档已命中 verify-order §1 时，harness 与 P1 都未跑，这是正确停止，不在这里补跑，也不进入提交。工作区有待提交 diff，为空 → L0 跳过，直接进入 commit 计划。

## 2. 审查档位（L0 / L1 / L2）

Agent 根据**本次待提交 diff** 自动选档，并在 Review 前告知你。

| 档位 | 条件 | 执行 |
|------|------|------|
| **L1 标准** | 默认 | Bugbot · `Diff: uncommitted changes` |
| **L2 加强** | diff 命中敏感路径（见 §3） | Bugbot + Security Review |
| **L0** | 仅当 diff 为空 | 跳过 Review |

**L2 追加 Security，不替代 Bugbot。**

## 3. 敏感路径（项目 AGENTS.md 可覆盖）

| 路径模式 | 档位 |
|----------|------|
| `**/api/**`、`app/api/**` | L2 |
| `**/auth/**`、权限/RBAC 相关 | L2 |
| `middleware.ts`、`proxy.ts`、`**/middleware/**` | L2 |
| 改写 Response/Set-Cookie 的 auth 包装器（如 `**/adjust-*-cookies*.ts`） | L2 |
| `.env*`、密钥、crypto | L2 |
| `.github/**`（CI 工作流及其配置）、`scripts/check-ci-workflow-security.mjs`、`harness.config.ts` | L2 |
| 项目自定义（如核心业务模块目录） | L2 |

模板见 [templates/review-policy.example.md](../../../templates/review-policy.example.md)。

## 4. Subagent 调用

| Subagent | Cursor Skill 参考 | Diff |
|----------|-----------|------|
| Bugbot | `review-bugbot`（Cursor 内置） | `uncommitted changes`（每次 commit 前） |
| Security | `review-security` | 同左，仅 L2 |

各启动 **一个**，`run_in_background: false`：

```text
Full Repository Path: <项目绝对路径>
Diff: uncommitted changes
Custom Instructions: <见下>
```

**Custom Instructions（必填项由项目定义）：** 项目 AGENTS.md 中的审查关注点；**须包含** `guard:sdlc-commit-rules` 终端输出的 `applicable_rules` 对应 `.cursor/rules` / 专项 docs；须对照 `security-baseline.mdc` 与 `data-redlines.mdc`（禁止生产库写、SQL 拼接、日志敏感信息、未校验 body）；对照 `requirements.md`、`architecture.md`（快速档为快速档说明）检查实现与规格一致；diff 涉及记录文件时，写入 [commit-rules](commit-rules.md) §6 的检查范围与查什么。**须写入 §12 全文**（范围、退出、换方向）。

**Security Review 默认追加（L2）：** 对照 Rule `security-baseline.mdc`（SQL 参数化、日志脱敏、服务端权限/计价、Zod 边界）与 **`data-redlines.mdc`**（**禁止** diff 或脚本对**生产库**写操作；对账/reconcile 须只读）。diff 命中 `.github/**`、`scripts/check-ci-workflow-security.mjs` 或 `harness.config.ts` 时再对照 **`ci-security.mdc`** 与 `docs/ci-security.md` R1～R16，要求 `guard:ci-workflow-security` 通过，并确认检查规则和 harness 检查步骤没有被删除或放宽。

**Next.js 项目必加（命中 §3 middleware/proxy/auth Cookie 路径时）：** 禁止为改 Header/Cookie 而 `response.text()` 后再 `new Response(string)` 且未拷贝 `Content-Type`（默认 `text/plain` → 整页源码）；只改 Cookie 须透传 `response.body`；禁止 middleware 与 `/api/auth` 双写同一会话 Cookie。详见 §8 与 Rule `nextjs-middleware-response.mdc`。

**命中业务数据影响面时必加：** 标准档、重型档须有只读对账结论与问题清单。快速档已命中 verify-order §1 时不要求对账结论，不在快速档补做。禁止以校验名义写库/删库（§9）。

## 5. CP-06（每次 commit）

### 5.1 判据 · 步骤 1 Code Review

| # | 判断要点 | Allow 确认提交 | Stop 先修 |
|---|----------|----------------|-----------|
| 1 | Blocker/High | 无新的（既有问题按 §12 另列，不计入） | 有新的 |
| 2 | 审查结论 | 总体 ✅ 或 ⚠️ 且你接受 | ❌ 建议先修 |
| 3 | 代码质量 | 优/良 | 需改进且影响可维护性/安全 |
| 4 | 风险等级 | 低/中且可说明 | 高 |
| 5 | Next.js middleware/proxy 改写 Response（若 diff 命中） | 透传 `response.body` 且保留 `Content-Type`；无 auth Cookie 双写 | 读 body 重建为 string 且未拷贝 Content-Type；或 middleware 与 `/api/auth` 双写 |
| 6 | 业务数据对账证据（若本次命中数据影响面） | 标准档、重型档：CP-05 有只读核对结论与问题清单；diff 无「对账脚本写库」。快速档已命中 verify-order §1：不要求对账结论，不补做 | 未命中 §1 却无证据；或以校验名义含写库/删库逻辑 |
| 7 | CI 工作流（若 diff 命中 `.github/**`、`scripts/check-ci-workflow-security.mjs` 或 `harness.config.ts`） | `guard:ci-workflow-security` 通过；Security Review 已跑；无密钥、无真实环境连接、无部署步骤；检查脚本与 harness 里的检查步骤没有被删除或放宽 | 检查脚本不通过；未跑 Security；出现 secrets、vars、environment、`pull_request_target`、写权限、未锁哈希的 action 或真实环境凭据；检查规则或 harness 检查步骤被删除、放宽 |
| 8 | 提交规模（commit-rules §5） | 未超上限；或超过但已写明行数与理由，人已接受 | 超过且未说明 |
| 9 | 记录文件敏感信息（commit-rules §6） | 范围内文件无原值 | 有原值 |
| 10 | 经验记录（若本次命中编排 [memory.md](../../orchestrator/reference/memory.md) §5.1 的记录情形） | 项目 `.sdlc/lessons.md` 有对应条目；已修条目有根因和防再犯手段，只到第 5 级的写明原因；复发已按编排 memory §5.4 处理（升级；或第 1 级补了用例，并已在本次或之前的人工检查点汇报里列出，见 §5.3「复发待人看」） | 缺条目；已修条目缺根因或手段；只到第 5 级未写原因；复发未按 memory §5.4 处理 |

### 5.2 判据 · 步骤 2 Commit 确认

| # | 判断要点 | Allow | Stop |
|---|----------|-------|------|
| 1 | 一 commit 一事 | 拆分正确 | 类型混合 |
| 2 | message 规范 | 中文、类型正确 | 无意义 message |
| 3 | 无调试残留 | 无 console.log、无注释废码 | 有 |

### 5.3 步骤 1 输出：审查结论（必填）

**硬性：每次 Review 后必须给出明确结论**，禁止只贴原始 findings 或含糊「看一下」。块首必须含 `🔄 **Reflection · CP-06 · 完成**`。

```markdown
🔄 **Reflection · CP-06 · 完成**
📍 阶段 5/5 · **等待你对 Reflection / Review 的决定**

## 审查结论（必填）
| 项 | 内容 |
| **总体结论** | ✅ 可提交 / ⚠️ 可提交但有保留 / ❌ 建议先修 / ⏭ Review 未完成 |
| **问题数量** | 本次引入：Blocker: N · High: N · Medium: N · Low: N · 无问题；既有问题：N（另列，不计入） |
| **代码质量** | 优 / 良 / 需改进 — 一句话 |
| **风险等级** | 低 / 中 / 高 — 一句话（上线/安全/数据/权限） |
| **记录检查** | 规模 N 行（排除：无 / …） · 敏感信息 通过 / 命中 · 经验记录 齐全 / 不齐全：<哪项> / 不适用 · 复发待人看：无 / L-xxx（§5.1 #8～#10；人回复本检查点即视为看过） |
| **Agent 建议** | 确认提交 / 先修再提交 / 必须修 Blocker 后再提交 |

### 一句话摘要
### 具体问题（无问题写「无」）
| # | 严重度 | 位置 | 问题 | 类型 |
### 既有问题（无则写「无」；不计入本次结论）
| # | 严重度 | 位置 | 问题 |
### 无问题时的说明（✅ 时必填：Bugbot 范围、Security 是否跑、质量、残余风险）
### 复用候选（无则写「无」。有候选时正文追加到项目 `.sdlc/upstream-candidates.md`，字段见资产库 §5.2；`review.md` 只列 `UC-<序号>` 和归属 Agent，不复制正文。见审查与发布 AGENT.md 步骤 4、模板 review.md）

### 请你回复（必选其一）
1. **「确认提交」** — 进入 CP-06 步骤 2（须总体结论为 ✅ 或 ⚠️；❌ 时 Agent 应默认推荐选 2）
2. **「先修 review」** — 修 findings 后重跑 harness + Review
3. **「忽略：…」** — 仅 ⚠️ 可用；须写理由，写入 commit/PR
4. **「暂停」**

⏸ **CP-06 · 步骤 1/2 · Code Review 暂停**
```

**结论判定规则：**

| 条件 | 总体结论 | Agent 建议 |
|------|----------|-----------|
| 无本次引入的 findings（既有问题另列） | ✅ 可提交 | 确认提交（仍须写质量与残余风险） |
| 仅 Low / 风格类 | ⚠️ 可提交但有保留 | 确认提交或先修 |
| 有 Medium（无新 Blocker/High） | ⚠️ 可提交但有保留 | 由人决定确认提交或先修（§12） |
| 有新的 High 或 Blocker | ❌ 建议先修 | 先修 review |
| 记录检查（§5.1 #8～#10）：敏感信息命中记 Blocker；经验记录缺条目、缺根因或手段、只到第 5 级未写原因、复发未按 memory §5.4 处理记 High；超规模按 [commit-rules](commit-rules.md) §5 定级 | 按上面各行判定，与问题表一致 | 敏感信息命中时快速档也不得「确认提交」 |
| subagent 失败 | ⏭ Review 未完成 | 重试 / 暂停，**禁止默认 commit** |

**禁止：** 缺少「审查结论」表；结论与 findings 表格矛盾；用「自行判断」代替明确结论。

### 5.4 步骤 2 输出：Commit 计划

通过步骤 1 后，按 `web-git-commit-standard`（资产库技术栈层）展示 `git status`、拆分建议、拟议 message，**再停**：

```markdown
### 请你回复
1. **「确认提交」** — 执行 git commit
2. **「调整 message：…」**

⏸ **CP-06 · 步骤 2/2 · Commit 确认暂停**
```

### 5.5 快速档：一步确认

审查结论（§5.3）与 commit 计划（§5.4）在同一条回复里汇报，标题 `⏸ CP-06 · 审查与提交确认`，回复「确认提交」即执行 commit；「先修 review」「忽略：…」「暂停」「调整 message：…」照旧可用。审查结论为 ❌ 时仍须先修。标准档、重型档保持两步。

## 6. 与 Harness 的关系

| | Harness | P1 预 Review | Code Review (CP-06) |
|--|---------|--------------|---------------------|
| 时机 | CP-05 前（实现后） | harness ✅ 后、CP-05 前（若触发） | **每次 commit 前（CP-06）** |
| 目的 | 行为/回归/ lint | 敏感 diff 早期互查（Reflection） | diff 逻辑与安全（Reflection） |
| 失败 | 先修再 claim 完成 | 先修 → 重跑 harness → 可再 P1 | 你决定修/忽略/暂停 |
| 用户可见 | `📍 阶段 4/5 · 验证门禁` | **`🔄 Reflection · P1`** | **`🔄 Reflection · CP-06`** |

已命中 verify-order §1 的快速档不使用本表的 harness 与 P1：这两项未跑是正确停止，不先修、不补跑。不要求先写上「已退回」。

## 7. 多 commit 拆分

一 commit 一功能时：**每个 commit 前各跑一轮 Review**（仅针对当前 staged/uncommitted 范围）。

## 8. Next.js Middleware / Proxy Response 改写红线（防回归）

**事故形态：** middleware/proxy 为校正 Set-Cookie 等读取 `response.text()`，再 `new NextResponse(text)`；未带原 `Content-Type` 时默认 `text/plain`，浏览器把 HTML 显示成整页源码。

| # | Review 必查项（命中 §3 相关路径时） | 判定 |
|---|--------|------|
| 1 | 是否读 body 再重建 Response | 有 → 必须显式保留原 `Content-Type`（及必要编码头），否则 **High** |
| 2 | 是否仅改 Header/Cookie | 应透传 `response.body` 流，禁止无必要缓冲 |
| 3 | 是否丢失 `status` / 非 Cookie 头 | 丢失 → **High** |
| 4 | auth Cookie：middleware 与 `/api/auth` 是否双写 | 双写 → **High**；matcher 应排除已处理路径 |
| 5 | 单测 | 改写路径应断言页面响应仍为 `text/html`（或约定类型） |

正确模式：`return new Response(response.body, { status: response.status, statusText: response.statusText, headers })`（headers 已去掉/重写 set-cookie，其余头保留）。配套 Rule：`.cursor/rules/nextjs-middleware-response.mdc`（技术栈层资产）。

## 9. 业务数据只读对账（防「校验时改库」）

**事故形态：** 查询语义 / 归属 / 聚合变更后，Harness 与 migration 均通过，但业务笔数/金额与外部真相不一致；或以「对账/校验」名义在库内修数、删数，扩大事故面。

| # | Review 必查项（标准档、重型档命中数据影响面时；快速档已命中 §1 见下行） | 判定 |
|---|--------|------|
| 1 | CP-05 是否有只读抽样对账的**结论与问题清单**（含数字） | 无 → **High** / 阻塞提交。快速档已命中 verify-order §1：本行不适用，不补做对账 |
| 2 | 对账/reconcile 相关 diff 是否含写库（INSERT/UPDATE/DELETE）或默认 `--apply` | 有 → **Blocker**；校验脚本必须只读 |
| 3 | 是否把「结构检查通过」当成「业务结果正确」 | 标准档、重型档混淆 → 要求补业务对账证据。快速档已命中 §1 时不补对账 |
| 4 | 发现问题后是否声称已在校验步骤中修数 | 有 → **Stop**；修数须另任务另授权 |

**原则：** 校验 = 核对；产出 = 结论 + 问题；**禁止**改删业务数据。

## 10. P1 预 Review

时机与触发器由测试 Agent 判定并交回；执行与 CP-05 汇报由主 Agent 负责：[agents/test/reference/verify-order.md](../../test/reference/verify-order.md) §4。P1 与 CP-06 用同一套 subagent 与 Custom Instructions（§4）；**不需要**手动切换 Cursor 模型。快速档已命中 verify-order §1 时，不跑 P1，也不为了跑 P1 去补跑 harness 或只读对账。

| Reflection 步骤 | P1 + SDLC |
|-----------------|-----------|
| 生成 | 阶段 3 编码 |
| 反思/批评 | P1 Bugbot（+ Security）+ harness + 只读对账 |
| 修正 | 先修 → 重跑 harness / 再 P1 |
| 再次批评 | CP-06 commit 前 Review |

## 11. Reflection 用户可见标识（硬性）

**凡进入 Reflection 轮次，Agent 必须在聊天中明确告知「本轮是 Reflection」**；禁止静默调用 Bugbot/Security 而不说明。

| 标识 | 环节 | 何时告知 |
|------|------|----------|
| **P1** | CP-05 前预 Review | harness ✅ 后、调用 Bugbot **之前** |
| **CP-06** | commit 前 Code Review | 用户说「提交」后、调用 Bugbot **之前** |
| **P1-R2+** | 先修后重审 | 再次调用 Bugbot **之前**（须写轮次） |
| **CP-08** | PR 审查 | 见 [pr-review.md](pr-review.md) §7 |

**不算 Reflection（但仍须在 CP-05 说明）：** harness、只读对账、migration 链——属**客观验证**，标题用 `📍 阶段 4/5 · 验证门禁`，不用 🔄。

### 11.2 开场话术（调用 subagent 前必发）

```markdown
🔄 **Reflection · 第 1 轮 · P1 预 Review（CP-05 前）**   ← CP-06 时为「Reflection · CP-06 · commit 前 Code Review（第 1 轮）」

| 项 | 说明 |
|----|------|
| **本轮性质** | Reflection — 由 **Bugbot [+ Security]** 互查 diff，**不是**继续写代码（CP-06：即使 P1 已通过仍须执行） |
| **为何现在做** | P1：已命中触发器 … ；CP-06：commit 前最后一轮 |
| **审查档位** | L1 / L2 |
| **你需要做什么** | **无需回复**；P1 完成后进入 CP-05，CP-06 完成后在步骤 1 请你决定 |

**接下来自动完成：** 启动 Bugbot …
```

**先修后重审（第 N 轮）：** 标题须写 `🔄 Reflection · 第 N 轮 · P1 预 Review（先修后重审）` 或 `… CP-06 …`。

### 11.3 收束话术（subagent 返回后必发）

结论块**标题**须含 `🔄 Reflection · … · 完成`（如 `🔄 **Reflection · P1 预 Review · 完成**`），后接审查结论表 / 问题清单 / 总体结论 ✅⚠️❌ 与「下一步」。CP-06 沿用 §5.3 的「审查结论」表。

### 11.4 未触发 P1 时

CP-05 显式一行：`ℹ️ **Reflection · P1 未触发** — 原因：…（如：仅 UI 样式）→ 直接进入 CP-05 决策；commit 前仍会有 **CP-06 Reflection**。`

### 11.5 禁止

- 不标注 🔄 直接跑 Bugbot
- 把 Reflection 结论藏在 harness 汇报里不单独成块
- 用「Code Review 一下」等模糊说法代替「Reflection」字样
- Review 发现问题后自动修（除非用户说「先修 review」）
- 用主 Agent 自读 diff 代替 Bugbot
- subagent 失败时不告知仍 commit（须 ⏭ 并请你选择）

## 12. 审查范围与退出条件

适用于 CP-06、P1 与 CP-08。Custom Instructions 须写入本节。

| 项 | 规则 |
|---|---|
| 范围 | 只报本次改动引入的问题。改动前已存在的问题列为「既有问题」，写入审查结论的「既有问题」表；标准库同时登记到进度清单，业务项目登记到项目约定的待办。默认不在本次修；人在 CP-04 授权「一起修」的除外。既有问题不计入本次 Blocker/High |
| 退出 | 就 findings 而言，无新的 Blocker 或 High 即可提交或合并。Medium 与 Low 由人决定修或留。CP-08 的合并证据、规模、口径接受等其他条件仍按 pr-review §5 |
| 换方向 | 同一提交修到第 3 轮仍出现新的 High 时，停下问人是否换方向，不再继续补 |
