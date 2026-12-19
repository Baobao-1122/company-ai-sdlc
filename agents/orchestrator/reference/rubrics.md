# CP 决策判据：决策包、索引与编排负责的 CP

> 来源：`docs/decision-rubrics.md` v1.13（基准 `8faa9c7`）。策略：质量 → 安全 → 效率
> 每个 CP 除「请你回复 1/2/3」外，必须展示 **你要判什么、Allow/Stop 标准、Agent 自检结果**，避免形式上过卡点、实质上未决策。

## 1. 决策包结构（每个 CP 必须）

Agent 在 `⏸ CP-xx` 前**必须**按序输出：

| 块 | 内容 |
|----|------|
| **① 本卡点目的** | 1 句话：为什么停 |
| **② 判断要点** | 3～5 条（通用 + 项目扩展），每条含 Allow / Stop 标准 |
| **③ Agent 自检** | 逐条 `✅` / `❌` / `⚠️` + 一句证据 |
| **④ Agent 推荐** | **Allow** / **Stop** / **有条件 Allow** + 理由 |
| **⑤ 请你回复** | 编号选项（与 [checkpoints.md](checkpoints.md) §3 一致） |

**禁止：** 只有选项、无判据；只有判据、无自检；推荐与自检矛盾且不说明。

## 2. 判据在哪

判据跟着负责该检查点的 Agent 走，只在一处维护：

| 检查点 | 判据位置 |
|---|---|
| 路线确认 | 本文 §3 |
| CP-01 | [agents/requirements/reference/cp01.md](../../requirements/reference/cp01.md) |
| 架构审查、CP-02 | [agents/architecture/reference/design-blocks.md](../../architecture/reference/design-blocks.md) §1、[architecture-review.md](../../architecture/reference/architecture-review.md) |
| CP-03、CP-04 | 本文 §4、§5 |
| CP-05 | [agents/test/reference/verify-order.md](../../test/reference/verify-order.md) §5 |
| CP-06 | [agents/review-release/reference/code-review.md](../../review-release/reference/code-review.md) §5.1、§5.2 |
| CP-08 | [agents/review-release/reference/pr-review.md](../../review-release/reference/pr-review.md) §6.1 |
| CP-07、CP-09、CP-10 | 本文 §6～§8 |

## 3. 路线确认（标准档、重型档）

| # | 判断要点 | Allow | Stop |
|---|----------|-------|------|
| 1 | 档位不低于硬规则 | 硬规则命中项已列出，档位不低于判定 | 命中权限、金额、schema、对外接口，或数据影响面（查询/筛选语义、归属/归因、聚合、金额/电量口径、可见范围）却判为快速档。本表只在标准档、重型档的路线确认执行。快速档不经过这里：权限、金额、schema、对外接口在开工前拦截（研发 `implement.md` §1，[checkpoints.md](checkpoints.md) §5 可自动执行表），并在 CP-05 再查一次（测试 `verify-order.md` §5 #12）；数据影响面在开工前和 CP-05 #5、#12 拦截 |
| 2 | 项目类型 | 已读项目声明；B 类不含交互、视觉、E2E 与截图 | 未声明类型就开工；B 类路线含交互 |
| 3 | 跳过理由 | 每个跳过的 Agent 有一句理由 | 只列路线不写理由 |
| 4 | 开工检查 | 未收尾任务已处理或挂起并写交接；红线与引用命令齐全 | 有未收尾任务未问人；缺红线 Rule 或引用命令不存在 |

## 4. CP-03 外部依赖阻塞

触发包括：**缺接口/数据/环境**，或 **拟新增 CP-02 未声明的 npm 生产依赖**（须人工确认后方可安装）。

| # | 判断要点 | 说明 |
|---|----------|------|
| 1 | 缺什么 | 接口/字段/环境；或 **包名@版本** |
| 2 | 影响什么 | 页面/KPI/验收；或 bundle/许可/维护 |
| 3 | 可选路径 | mock（须标风险）/ 延后 / 等联调 / 缩小范围 |
| 4 | 新 npm 依赖 | **禁止**未确认前 `pnpm add`；须 **CP-03 决策包** + 用户 **「确认安装」** |

**推荐：** 由你选编号回复；Agent 不得替你做默认选择（**含不得默认安装**）。

**新 npm 依赖 CP-03 请你回复：**

1. **「确认安装」** — 执行安装并继续（须写清包名）
2. **「换方案：…」** — 不装，改用现有栈或内置实现
3. **「暂停」** — 人工评估后再说

（缺接口/数据类 CP-03 仍可用 mock / 延后 / 等联调，见上表 #3。）

## 5. CP-04 范围外问题或新增规则

| # | 判断要点 | Allow | Stop |
|---|----------|-------|------|
| 1 | 问题真实性（仅范围外 bug 或声明外文件时判） | Agent 已给出位置与现象 | 未验证就声称有 bug |
| 2 | 与本次任务关系（仅范围外 bug 或声明外文件时判） | 不修会导致本次无法验收，可扩展范围 | 完全无关，不扩展 |
| 3 | 修复时需要新增规则（仅因此停下时判；不套用第 1、2 行） | Agent 已写出拟新增的规则原文与理由，可加上 | 未写出原文就要求加规则，不加 |

## 6. CP-07 推送

| # | 判断要点 | Allow | Stop |
|---|----------|-------|------|
| 1 | 分支 | 非 dev/main 或已授权 | 受保护分支且无授权 |
| 2 | 本地已 commit | 是 | 仅有未提交改动 |

## 7. CP-09 下一需求

| # | 判断要点 | 说明 |
|---|----------|------|
| 1 | 当前任务 | CP-05 已完成 |
| 2 | 下一项 | 你指定 FU/工单，从开工检查重新开始 |
| 3 | 任务状态归档 | 新任务创建 state 前，当前 `.sdlc/task-state.yaml` 已移到 `.sdlc/history/`，不删除、不覆盖；`.sdlc/history/index.md` 已追加一行；新 state 的 `previousTask` 指向归档文件并写 `handoff` |
| 4 | 复用候选 | 已问“别的系统会不会也要”；答“会”时已按资产库 §5.2 的字段（含「来源环节」，填「CP-09」）记入候选清单 |

## 8. CP-10 高风险

| # | 判断要点 | Allow | Stop |
|---|----------|-------|------|
| 1 | 操作类型 | deploy/SSH/**生产库写**（含 DMS/脚本）/删库 | — |
| 2 | 授权 | 负责人明确口头/书面授权 | 无授权；Agent 自行改生产数据 |
| 3 | 回滚 | 有回滚或备份说明 | 无 |
| 4 | 数据红线 | 非 CP-10 场景下未对生产执行写操作 | 任何未经 CP-10 的生产 INSERT/UPDATE/DELETE/DDL |
| 5 | 正本 | 已按编排 [memory.md](memory.md) §2 写入正本 | 未写正本 |

见 Rule **`data-redlines.mdc`**。

## 9. 项目扩展

通用判据在各 Agent 的判据表；**项目特有**判据写在项目 `AGENTS.md` § **CP 判断扩展**，Agent 在对应 CP 的「② 判断要点」中**追加**行，不删除通用行。模板：[templates/decision-rubrics-project.template.md](../../../templates/decision-rubrics-project.template.md)。

示例（有外部数据源的业务平台类项目）：

| CP | 项目追加要点 |
|----|--------------|
| CP-01 | 各外部数据源的缺口须单独一行 |
| CP-02 | 改核心业务模块目录须读模块 AGENTS；错误文案进错误码表（内部可不 i18n） |
| CP-06 | L2 路径：api、auth、核心业务模块 |
| CP-10 | 项目追加的高风险操作类别（如外部平台配置变更）；红线本身见 Rule `data-redlines`，不在扩展里重述 |

## 10. 优先级（Agent 推荐冲突时）

1. **安全 / CP-10** → 默认 Stop
2. **新的 Blocker/High Review** → 默认 Stop（范围按审查与发布 [code-review.md](../../review-release/reference/code-review.md) §12）
3. **Harness 失败** → 默认 Stop
4. **Medium/Low** → 可有条件 Allow，须你明确「忽略：理由」
5. **效率** → 不得 override 1～3

规则之间冲突时（如项目 Rule 与能力包）：红线 Rule > 项目 `AGENTS.md` § CP 判断扩展 > 能力包 > 资产；冲突写入项目 `.sdlc/lessons.md`；可能通用时再进候选清单，经复盘和人审后才进标准库（[docs/storage-map.md](../../../docs/storage-map.md) §4.2、§7）。
