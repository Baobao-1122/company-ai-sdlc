# 存放地图：记忆、经验、操作记录放在哪里

> **状态：** 设计稿（第 3 步 3a）。未启用；过渡期以现行 `.cursor/rules/`、`docs/` 流程为准
> **关系：** [agent-architecture.md](agent-architecture.md) §4.4、§8.4 指向本文。资产库的分层与进库流程见 [asset-library.md](asset-library.md)

## 变更记录

| 日期 | 版本 | 说明 |
|---|---|---|
| 2027-01-01 | v0.16 | 脱敏清单补「卡号」，与编排 `subagents.md` §4、安全基线一致 |
| 2026-12-31 | v0.15 | 脱敏要求改为指向编排 `subagents.md` §4 |
| 2026-12-19 | v0.14 | 按 D16 修订：§4.3 `runs/` 限研发、测试子 Agent |
| 2026-12-19 | v0.13 | 按 D8 修订：§4.3 task-state 创建与续用改为指向编排 `task-state.md` §4、§5 |
| 2026-12-18 | v0.12 | §4.3 敏感信息检查指向审查与发布 `commit-rules.md` §6 |
| 2026-12-18 | v0.11 | §4.3 指向编排能力包的 `decisions.md`、`lessons.md`、`ops-log.md` 模板；`ops-log.md` 范围以编排 `checkpoints.md` CP-10 为准；变更记录统一新在上 |
| 2026-12-18 | v0.10 | §4.3 补上不同任务先归档、未收尾须人确认，以及标准档、重型档路线确认前不得进入 CP-01 |
| 2026-12-18 | v0.9 | 路线写出时所有档位创建或续用 task-state；标准档、重型档路线确认前不得进入 CP-01 |
| 2026-12-18 | v0.8 | 口头补充提前创建 `route.md` 时同步创建 task-state，并在路线写出或 CP-01 后补齐 |
| 2026-12-18 | v0.7 | CP-09 候选清单改为人答「会」才追加 |
| 2026-12-18 | v0.6 | 口头补充与 CP-10 指向落在 `route.md`；脱敏范围扩到 `decisions.md`、`lessons.md` 与交接文件 |
| 2026-12-18 | v0.5 | `decisions.md` 状态加「待确认」；讨论中尚未确认的约束先记待确认，不改扩展区 |
| 2026-12-18 | v0.4 | 写法指向编排 `reference/memory.md` |
| 2026-12-18 | v0.3 | 按第 2 轮审查修订：候选清单写入方指向 §4.2 对应行；项目类型第 7 步前后的落点；`docs/incidents/` 纳入脱敏与提交前检查 |
| 2026-12-18 | v0.2 | 按审查修订：候选清单的写入方与 §8.2 一致；标准库 `lessons.md`、`evals.md` 只经复盘后人审写入；`ops-log.md` 脱敏与提交前检查同 `runs/`；迁移目录只排除 `backup/`；`AGENTS.md` 受管区段与扩展区分开；`decisions.md` 与扩展区的分工；CP-10 授权以 `ops-log.md` 为正本；接口文档补研发 |
| 2026-12-18 | v0.1 | 首版：放置判断、四层总览、标准库与项目各自的文件、三条存放规则、两边流动 |

## 1. 放在哪里：两个判断

1. **换一个项目，这条内容还成立吗？** 成立的放标准库，写成通用的，项目只写代号（[asset-library.md](asset-library.md) §6）；只在本项目成立的放项目仓库。
2. **它是规则还是记录？** 规则（以后怎么做）进能力包、资产或项目 `AGENTS.md` 扩展区；记录（做过什么、发生过什么、为什么这样定）进项目的 `.sdlc/`。规则正文只放一处，决定记录只指向它。

## 2. 四层总览

只有前两层能作为依据。

| 层 | 放什么 | 进 git | 谁能改 |
|---|---|---|---|
| 公司标准库 | 流程、跨项目经验、评测、资产、红线正文、工具入口模板 | 是 | 走 PR，人审 |
| 项目仓库 | 项目事实与决定、本项目经验与 bug、任务与操作记录 | 是（`.sdlc/migration/<日期>/backup/` 除外） | Agent 按本文写，随提交审查 |
| 个人本机 | 个人偏好（语言、沟通方式） | 否 | 本人 |
| 工具内部 | 工具记忆、对话记录、工具生成的计划 | 否 | 工具 |

## 3. 标准库（`company-ai-sdlc`）

| 类别 | 位置 | 内容 | 谁写 |
|---|---|---|---|
| 流程 | `agents/<agent>/AGENT.md`、`contract.md`、`reference/` | 各环节怎么做 | 走 PR |
| 跨项目经验 | `agents/<agent>/lessons.md` | 换项目仍成立的流程经验 | 阶段复盘后人审，标准库 PR 写入 |
| 评测 | `agents/<agent>/evals.md` | 改能力包前回放的用例 | 复盘后人审，标准库 PR 写入；项目里只在 `lessons.md` 记「可作评测用例」 |
| 资产 | `assets/<层>/<资产>/`（第 5 步建） | 可复用的方案与已知坑 | 阶段复盘后人审入库 |
| 红线 | 一份正文，各工具的规则文件由安装命令生成（设计稿 §4.3） | 生产库、对账只读、安全、CI、提交审查 | 走 PR |
| 入口模板 | `templates/cursor-agents/`，以及 Skill、规则模板 | 只做指向 | 走 PR |
| 项目文件模板 | 各能力包 `templates/` | 项目 `.sdlc/` 下各文件的格式 | 走 PR |

标准库不放任何项目的业务事实和操作记录。项目代号与真名的对照表放在标准库外。

## 4. 项目仓库（每个业务项目一套，结构相同、内容各自）

### 4.1 记忆：长期有效的事实与决定

| 位置 | 内容 | 谁写 |
|---|---|---|
| `AGENTS.md` 扩展区 | 当前生效的项目规则正文：项目类型、启动与验证命令、关键路径、项目级红线、CP 判断扩展、可验算业务结果。第 7 步前项目类型以这里为准；第 7 步起以锁定文件为准，这里只留指向 | 人确认后写 |
| `docs/prd.md` | 业务需求 | 需求 Agent |
| `docs/*-api.md` | 接口文档 | 架构 Agent 写初稿；接口变更时由研发按文档同步规则更新 |
| `.sdlc/decisions.md` | 项目级决定的记录：为什么这样定、日期、确认人、规则落在哪个文件、状态（待确认 / 有效 / 被取代并指向新决定）。不复制规则正文 | 编排；人确认时写「有效」，讨论中尚未确认的先写「待确认」 |

### 4.2 经验与 bug

| 位置 | 内容 | 谁写 |
|---|---|---|
| `.sdlc/lessons.md` | 本项目的经验与 bug，一个文件，按「类型」区分 bug、流程、环境；每条记现象、根因、涉及路径、防再犯手段、状态、出现次数 | 编排；审查、测试 Agent 报告 |
| 回归测试、guard 脚本 | 防再犯的实际手段 | 研发、测试 Agent |
| `docs/incidents/<日期>-<简述>.md` | 线上事故全文；`lessons.md` 只留一行和指向。脱敏与提交前检查同 §4.3 | 人与 Agent |
| `.sdlc/upstream-candidates.md` | 可能对别的项目有用、等复盘判断的条目。只追加，每条有编号 `UC-<序号>` 并注明来源环节（字段见 [asset-library.md](asset-library.md) §5.2） | 审查与发布 Agent（提交前审查、PR 被打回、线上问题修复时，设计稿 §8.2）；编排（CP-09 时，人答「会」才追加） |

### 4.3 操作记录：做过什么

| 位置 | 内容 | 进 git |
|---|---|---|
| `.sdlc/task-state.yaml` | 当前任务的进度与断点。创建、续用与归档见编排 [task-state.md](../agents/orchestrator/reference/task-state.md) §4、§5 | 是 |
| `.sdlc/history/`、`index.md` | 已完成任务的归档与索引 | 是 |
| `.sdlc/specs/<taskId>/` | 交接文件，含 `route.md` 里的人工确认、口头补充；CP-10 授权只在 `route.md` 写指向 `ops-log.md` 的条目 | 是 |
| `.sdlc/specs/<taskId>/runs/` | 研发、测试子 Agent 运行进度，脱敏 | 是 |
| `.sdlc/ops-log.md` | CP-10 高风险操作授权的正本，例如部署、SSH、生产库写入、DMS 变更、删库；范围以编排 `reference/checkpoints.md` CP-10 为准。记时间、操作、授权人、回滚方案、结果 | 是 |
| `.sdlc/retros/` | 阶段复盘报告 | 是 |
| `.sdlc/standard.lock.json`（第 7 步） | 已安装的标准库与资产版本、受管文件指纹；第 7 步起加项目类型（设计稿 §5.5） | 是 |
| `.sdlc/migration/<日期>/extensions-review.md` 与迁移记录 | 人要审的差异清单、取舍与丢弃理由（设计稿 §12.2、§12.3） | 是 |
| `.sdlc/migration/<日期>/backup/` | 迁移前的文件备份 | 否 |

**脱敏：** `runs/`、`ops-log.md`、`docs/incidents/`、`decisions.md`、`lessons.md` 与交接文件用同一套要求（编排 [subagents.md](../agents/orchestrator/reference/subagents.md) §4 脱敏）：连接串、token、密码、cookie、账号、私钥或 pem 路径、主机地址、卡号只写环境名或变量名，不写原值。提交前对这些文件做敏感信息检查，命中即不提交；检查由审查与发布 Agent 在 CP-06 执行，步骤见审查与发布 [reference/commit-rules.md](../agents/review-release/reference/commit-rules.md) §6。

`decisions.md`、`lessons.md` 何时写、怎么写，以及对话何时精简，见编排 [reference/memory.md](../agents/orchestrator/reference/memory.md)。三个文件的模板在编排能力包 `templates/`：[decisions.md](../agents/orchestrator/templates/decisions.md)、[lessons.md](../agents/orchestrator/templates/lessons.md)、[ops-log.md](../agents/orchestrator/templates/ops-log.md)。

## 5. 个人与工具

- 个人偏好放工具的用户级规则，不进任何仓库。换电脑或换工具时重设。
- 工具记忆只放个人偏好。项目事实、决定、约束一律落到 §3、§4 的文件。
- 对话记录和工具生成的计划不作依据。Agent 发现重要内容只在对话或工具记忆里时，提出来落文件。

## 6. 三条存放规则

1. **工具内部的内容不作依据。** 依据只认标准库和项目仓库里的文件。
2. **每类内容只有一个存放位置。** 别处只写指向，不复制正文。新决定取代旧决定时，旧条目标「被取代」并指向新条目。
3. **入口与受管文件只由安装命令写。** 项目里的 `.cursor/skills/`、`.cursor/agents/`、规则文件不手改；要改就改标准库再升级。第 7 步的漂移检查拦截私改。`AGENTS.md` 用标记分成受管区段和项目扩展区：安装命令只覆盖受管区段，扩展区由项目维护（设计稿 §4.3、§12.1）。

## 7. 两边怎么流动

| 方向 | 怎么走 |
|---|---|
| 项目到标准库 | 项目 `lessons.md` 的条目可能通用时，由 §4.2 候选清单那一行的写入方追加到 `upstream-candidates.md`；阶段复盘由复盘 Agent 判断；标准库负责人拍板后去标识，进标准库的 `lessons.md`、`evals.md` 或资产（[agent-architecture.md](agent-architecture.md) §8.2）。[asset-library.md](asset-library.md) §2.3 里「进对应 Agent 的 `lessons.md`」指标准库的文件，项目条目先落项目 `lessons.md` |
| 标准库到项目 | 安装与升级命令写入受管文件，锁定文件记版本（第 7 步） |
| 只属于本项目 | 留在项目，不进标准库 |

Agent 不直接改标准库；放宽或删除已有检查也须人确认。
