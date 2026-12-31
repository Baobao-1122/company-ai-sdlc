# AI-Native SDLC 重构 · 总进度清单

> **用途：** 跟进整体进度；每完成一项勾选并写上 commit 或 PR
> **设计依据：** [agent-architecture.md](agent-architecture.md)（§11.1 落地步骤）· [asset-library.md](asset-library.md) · [ai-native-optimization.md](ai-native-optimization.md)
> **分支：** 集成分支 `feat/ai-native-sdlc`；每步一个 `feat/ai-native-<步骤>` 分支，PR 合入集成分支
> **过渡期：** 合入 `main` 前，现行 Rule、Skill、`docs/` 流程照常有效

## 当前位置

第 1、2、2c 步已完成。第 2c 步 PR 1～3 已合入：PR 1（[PR #19](https://github.com/Baobao-1122/company-ai-sdlc/pull/19)，`29b65cf`）、PR 2（[PR #20](https://github.com/Baobao-1122/company-ai-sdlc/pull/20)，`062f63a`）、3a（[PR #21](https://github.com/Baobao-1122/company-ai-sdlc/pull/21)，`f8e8cdf`）、3b（[PR #22](https://github.com/Baobao-1122/company-ai-sdlc/pull/22)，`980f0a3`）、3c（[PR #23](https://github.com/Baobao-1122/company-ai-sdlc/pull/23)，`883bd4c`）。第 3 步进行中：3-1（S4、S3 与本步计划调整）。

---

## 已定决策

- [x] 每个环节一个独立 Agent，编排 Agent 按需求判定路线；能力包独立，运行形式按环节选主对话或子 Agent
- [x] 用旧仓库，在分支上重构后合并到 `main`
- [x] 快速档：每次 commit 前机器审查照跑，人工确认合为一步
- [x] 交互、视觉产出 Markdown、Mermaid、状态表、样式变量与组件约定；截图验收由测试 Agent 做；不做原型、不接 Figma
- [x] 试点项目：项目丁
- [x] 项目分 A 类（有界面）、B 类（无界面）；B 类不启用交互、视觉、E2E 与截图
- [x] 标准库只放通用内容：来源写项目代号，盘点原文与代号对照表放在标准库外
- [x] 资产库：准入四条判据、三层目录、候选到稳定四种状态，入库由人审
- [x] 新增复盘 Agent（第 9 个），只读子 Agent，负责抽象与判断
- [x] 阶段复盘按事件触发（版本上线、模块完成、重型档完成、累计 8～10 个任务、线上事故），6 周无触发时按时间兜底
- [x] 资产入库由标准库负责人拍板，来源项目负责人补充业务判断
- [x] 企业交付项目前期宁可多跑测试；多跑不是重复跑同样的用例，而是按阶段定义各跑什么范围。只改文档时能否省测试，Agent 推荐、人逐次决定
- [x] 模型分强、执行两档，按环节与档位分配；同一次运行中不换档位，升级是结束运行后用强重新启动；升级授权按任务写入模型计划；降级和升档须人确认；快速档每个任务沿用项目默认计划；聊天用 `🤖` 标出所用档位（设计稿 §5.7，2026-12-17）
- [x] 流程不绑定工具：主力用 Cursor，流程须能迁移到 Codex 等工具，换工具只换入口层（设计稿 §4.3，2026-12-17）
- [x] 子 Agent 不静默执行：按类型分级写启动前说明、进度文件、结束汇报，先试行再调整（设计稿 §3，2026-12-17）
- [x] 借鉴 DeepSeek Harness，不引入：影响判断的输入必须落文件；子 Agent 权限启动时定死；授权一次一批；评测回放工具待其稳定版后评估（设计稿 §6、§8.3、§9，2026-12-17）

---

## 第 1 步 · 骨架

- [x] 设计稿：优化方案、多 Agent 架构（`c72e81c`）
- [x] 资产库设计稿（`b20f6a6`）
- [x] 设计稿去标识与修订（`324d36f`）
- [x] 8 个 Agent 能力包骨架、交接文件模板、测试子 Agent 入口示例（`6f5c289`）
- [x] 新增复盘 Agent：设计稿 §3、§7、§8.2 与资产库 §5 修订，新增 `agents/retrospective/`（`99b8fbf`、`bde7163`）
- [x] 资产库补：分工（标准库负责人拍板）、阶段复盘触发规则、资产度量（`bde7163`）
- [x] 其余子 Agent 入口示例：视觉、交互检查、架构审查、复盘；审查用内置 Bugbot，不另设入口（`08fee64`）
- [x] 推送 `feat/ai-native-skeleton`（2026-11-25）
- [x] 开 [PR #14](https://github.com/Baobao-1122/company-ai-sdlc/pull/14)，PR 审查：无 Blocker / High，3 条 Medium、3 条 Low 已修复（修复复审补 1 条：视觉能力包设计确认分档）
- [x] PR 合入 `feat/ai-native-sdlc`（走 `sdlc-pr-review`，合并提交 `8faa9c7`）

**完成标准：** 目录与模板齐全；红线 Rule 保持一直生效。

## 第 2 步 · 迁移旧能力

把旧 Skill 与文档的细则迁入能力包（设计稿 §10）。旧文件不改，细则放各包 `reference/`。

- [x] 能力包结构新增 `reference/`（设计稿 §4.1、`agents/README.md`）
- [x] 需求：`sdlc-requirements`、`docs/stages/01`、产品模版
- [x] 架构：`sdlc-design`、`sdlc-architecture`、`tech-stack-selection.md`；数据分层七项（项目乙）
- [x] 研发：`sdlc-implement`、`general-principles`、`docs-sync`
- [x] 测试：`sdlc-verify`、harness 模板；P1 与 E2E 触发原则、E2E 黄金路径（项目甲）；文档期验证清单（项目乙、丙）。触发检查脚本放第 3～4 步
- [x] 审查与发布：`sdlc-review`、`sdlc-pr-review`、`code-review.md`、`pr-review.md`、`commit-rules-audit.md`；发布分支卫生（项目甲）；数据项目合并前清单（项目乙）。commit 规则检查脚本回灌放第 3 步
- [x] 编排：`sdlc-workflow`、`sdlc-task-state`、`human-checkpoints.md`、`decision-rubrics.md`、`agent-active-guidance.md`；task-state schema v2
- [x] 旧规则覆盖表 [ai-native-migration-coverage.md](ai-native-migration-coverage.md)：第 2 步验收时 93 条，未覆盖 0；补红线后现为 115 条，未覆盖 0
- [x] CP-05、CP-06，按 Agent 拆分提交；推送并开 PR 合入集成分支（PR #16～#18）

**完成标准：** 覆盖表 100%，红线原文保留。新结构下跑通标准档任务放到第 7 步，在项目丁上做。

## 第 2b 步 · 本机全局 Skill 入仓库

- [ ] `web-*` 与项目路由类 Skill 去标识后入仓库（设计稿 §10.4），单独 PR

## 第 2c 步 · 规则落点与单一正文

PR #16～#18 审查反复出现「同一条规则写在多处、措辞对不上」，先立约定、再清存量，之后再做第 3 步（2026-12-18 讨论定，CP-02 已过）。分支 `feat/ai-native-rule-sources`，从集成分支拉出，分 3 个 PR。

**PR 1 · 约定**（[PR #19](https://github.com/Baobao-1122/company-ai-sdlc/pull/19)，合并提交 `29b65cf`；审查留下的问题见 D25～D31，自查既有问题见 D32）
- [x] `agents/README.md` 新增「写作约定」：各层只写什么；一条规则只在负责文件写全，其余写「何时读 + 去哪读」；跨 Agent 主题归执行判断的 Agent，附主题负责文件表；未落地机制由设计稿负责，落地后设计稿改指向（`f13af79`）
- [x] 审查范围与退出条件（审查与发布 `code-review.md`、Bugbot 指令模板）：只报本次引入；既有问题单列入待办；无新 Blocker/High 即可提交；同一提交第 3 轮仍有新 High 时停下问人换方向（`8291025`）
- [x] 修复规矩（研发 `implement.md`）：动手前搜关键词列影响面；修复只改问题本身，要新增规则时停下按 CP-04 问人（`8052cae`）
- [x] 叠分支同步：`release-hygiene.md` §1 下层每多一个提交过 CP-06 后即合进上层；`pr-review.md` 开审前用 `git merge-tree` 预检冲突；审查与发布 `lessons.md` 记两条（PR #16/#17 冲突、多轮反复修复）（`8052cae`）

**PR 2 · 红线**（[PR #20](https://github.com/Baobao-1122/company-ai-sdlc/pull/20)，合并提交 `062f63a`；D32～D42 已在本 PR 关闭）
- [x] 覆盖表补「红线」一节：`data-redlines`、`security-baseline`、`ci-security`、`git-commit`、`nextjs-middleware-response`、`docs/ci-security.md` 与本仓库 `AGENTS.md` 硬性规程，逐条写切换后落点、哪个环节检查、能力包现有引用（供 D20 使用）（`e196e9b`）
- [x] 设计稿 §9 红线清单加「危险 git 操作逐项确认」，切换后归 `git-commit` 受管区段，钩子拦截示例同步；本仓库重构分支保护留在 `AGENTS.md` 项目扩展区（`f358546`）
- [x] 登记 PR 1 完成与审查遗留问题 D25～D32（`f51b8a9`）

**PR 3 · 去重与遗留问题**（审查已报、按约定延后到此修；按负责文件拆为 3a 审查与发布：D2、D3、D6、D7、D21、D25～D29、D31；3b 编排与测试：D1、D4、D5、D8～D15、D17～D19、D22～D24；3c 红线去重：D16、D20、D30）

| 编号 | 来源 | 问题 | 修法 |
|---|---|---|---|
| D1 | PR #18 Medium | 经验记录触发条件 4 处不一致（`agents/review-release/reference/code-review.md` §5.1 #10、`agents/orchestrator/reference/memory.md` §5.1、`agents/review-release/AGENT.md`、`agents/review-release/contract.md`） | 已关闭：code-review §5.1 #10、审查 `AGENT.md`、`contract.md`、memory §2 改为指向 memory §5.1 |
| D2 | PR #18 Medium | PR 超规模未写理由判 ❌，问题表无对应级别 | 已关闭：commit-rules §5 写定 Medium / High 两级，code-review §5.3 改为指向 |
| D3 | PR #18 Medium | `commit-rules` §5「按 code-review §7 拆分」，§7 无拆分方法 | 已关闭：第 2b 步未合入，先指向 `web-git-commit-standard`，注明入库后改指向 |
| D4 | PR #18 Low | `lessons.md` 模板写「并入」 | 已关闭：`lessons.md` 模板「出现次数」行改为「并入 L-xxx」 |
| D5 | PR #18 Low | 编排 `AGENT.md` 检查行「code-review §5.1 #10」无路径 | 已关闭：编排 `AGENT.md` 检查行写全审查与发布 `code-review.md` 路径 |
| D6 | PR #18 Low | `pr-review` 规模命令总带排除参数 | 已关闭：pr-review §7 改为按 commit-rules §5 统计，不再自带命令 |
| D7 | PR #18 Low | `commit-rules` §6 敏感信息只查新增行 | 已关闭：commit-rules §6 改为查范围内文件全文 |
| D8 | PR #17 Low | task-state 创建与续用规则写在 5 处 | 已关闭：task-state §4 写全（未收尾须人确认移到 §5），编排 `AGENT.md`、`memory.md`、存放地图、设计稿 §6 改为指向 |
| D9 | PR #17 Low | memory「调整范围」进 `decisions.md` 与「检查点回复不写」冲突 | 已关闭：memory §2 拆开任务级范围调整与项目级约束；§4「不记」补任务级范围调整 |
| D10 | PR #17 Low | 「由编排按召回结果执行」与编排不写代码矛盾，见编排 `AGENT.md` 第 5 步与 `memory.md` §5.5 两处 | 已关闭：编排 `AGENT.md` 第 5 步与 memory §5.5 均改为「主对话中的研发按召回结果执行」 |
| D11 | PR #17 既有 | task-state §8 未写多行匹配取第一行；缺 A 类设计确认恢复行 | 已关闭：§8 写明取第一行；新增 `cp.design`（schema、模板、§4、§7）并补恢复行（仅 A 类）；标准档路线写出时保持 `pending`，CP-01 后再按是否改界面重写 |
| D12 | PR #17 合并 | 升档重置行「`notes` 写原因」与「`notes` 只写断点」冲突；退回重判须按 memory §5 记 lessons | 已关闭：重置行改为原因按 memory §5 记 lessons，`notes` 只留断点 |
| D13 | PR #17 合并 | 升档后快速档的 `scope`、`acceptance` 与旧 `test-plan.md`、`review.md` 未作废 | 已关闭：重置行写明 `scope`、`acceptance` 清空，旧 `test-plan.md`、`review.md` 标「作废」不删 |
| D14 | PR #17 Low | 命中 verify-order §1 自动退回重判时，编排第 3 步、`guidance.md` 未指向 §7 重置行 | 已关闭：两处补指向 |
| D15 | A1/B 合并 | 文档期清单同意只写 `route.md`，memory §2、§4 未列 | 已关闭：memory §2 按档位写文档期清单落点，§4「不记」列入 |
| D16 | 既有 | `docs/storage-map.md` 写 `runs/` 为「子 Agent 运行进度」 | 已关闭：storage-map §4.3 `runs/` 行改为研发、测试子 Agent |
| D17 | 既有 | 测试 `AGENT.md`「输出 CP-05 汇报内容」与「只交回事实」矛盾 | 已关闭：测试 `AGENT.md` 改为把 CP-05 所需事实交回主对话 |
| D18 | 既有 | P1 由主 Agent 执行、编排更新 task-state `reflection.p1`，但 memory §2「审查结论 → `review.md`」未区分 P1 | 已关闭：memory §2 写明 P1 结论落点为 `reflection.p1`，不写入 `review.md` |
| D19 | 既有 | `test-plan.md` 模板缺 P1 触发原因列 | 已关闭：`test-plan.md` 触发判定表补「触发原因」列 |
| D20 | 讨论 | 红线在 11 个能力包文件里被重述 | 已关闭：9 个能力包文件里的重述收为「遵守 X 红线（Rule）」+ 本环节何时检查；判据行、模板栏、审查必查项属于检查，保留（覆盖表 §6 开头列明） |
| D21 | 讨论 | `pr-review.md`、`code-review.md` 开头「节号与旧文档一致」 | 已关闭：两处删除 |
| D22 | 第 3 批待办 | 「复发待人看」只在 CP-06 模板里有；memory §5.4 允许在 CP-05、CP-08 汇报，测试 CP-05 模板与 `pr-review` §5 结论模板没有这一栏 | 已关闭：verify-order §6 与 pr-review §5 各补「复发待人看」，指向 memory §5.4 |
| D23 | 第 3 批待办 | 编排 `rubrics.md`、`checkpoints.md` 的 CP-10 没有「`ops-log.md` 已写正本」核对项，也没写回滚 | 已关闭：memory §2 写明正本含回滚；rubrics §8、checkpoints CP-10 改为指向 |
| D24 | A2 修复 Low | 编排第 5 步「测试 doc-phase-checklist」未加链接 | 已关闭：编排第 5 步改为指向测试 `doc-phase-checklist.md` |
| D25 | PR #19 Medium | `pr-review` §2 第 6 条：冲突合并产生新提交后只要求重跑验证，没有再跑 merge-tree | 已关闭：pr-review §2 第 6 条补重新 fetch 与再跑 merge-tree |
| D26 | PR #19 Low | `release-hygiene` §1 叠分支同步命令 `git merge --no-ff --no-commit` 没写下层分支名 | 已关闭：命令补 `<下层分支>` |
| D27 | PR #19 Low | `release-hygiene` §1 合并结果只写一次「确认提交」 | 已关闭：release-hygiene §1 改为按 code-review §5 完整走 CP-06 |
| D28 | PR #19 Low | `pr-review` §5 ✅/⚠️/❌ 标记仍复述 findings 退出条件 | 已关闭：pr-review §5 标记表只留合并证据、覆盖、规模、口径，findings 指向 code-review §12 与 §5.3 |
| D29 | PR #19 Low | 测试 `verify-order` §4 第 2 步写「含 code-review §12」，没写全文 | 已关闭：改为「含 code-review §12 全文」 |
| D30 | PR #19 既有 | `agents/README.md` Agent 一览的视觉行写了本机路径 `~/.cursor/skills/frontend-design` | 已关闭：视觉行改为 Skill `frontend-design`，注明第 2b 步入库 |
| D31 | PR #19 既有 | 审查与发布 `code-review.md` §3「模板见 `templates/review-policy.example.md`」从 `reference/` 解析不到 | 已关闭：改为相对链接 `../../../templates/review-policy.example.md` |
| D32 | PR 2 自查既有 | 设计稿 §9、§10.1 把 `ci-security.mdc` 写成一直生效，Rule 实际按路径生效（`alwaysApply: false`） | 已关闭：设计稿两处改为「按路径生效的红线」；覆盖表 §6 已按实际写法落地（`e196e9b`） |
| D33 | PR 2 覆盖表 Medium | §6 开头写「本节所列红线……仍是 Rule」，但 Next.js 行是技术栈层资产、CI 配套行是原文件保留、两条 `AGENTS.md` 行是项目扩展 | 已关闭：开头改为按落点分类说明，与各行一致 |
| D34 | PR 2 覆盖表 Medium | `ci-security.mdc` 缺条款「新工作流从 `templates/ci/db-tests.workflow.example.yml` 起步」；变更记录写逐条、统计写未覆盖 0 | 已关闭：补一行，统计与变更记录同步 |
| D35 | PR 2 覆盖表 Medium | Next.js 行落点写「第 5 步」；设计稿 §10.1 只写技术栈层资产；清单第 5 步是交互、视觉与首批资产 | 已关闭：落点改为与设计稿 §10.1 一致，不写未约定的步骤号 |
| D36 | PR 2 覆盖表 Low | 生产库写操作行的检查环节未列测试 CP-05 | 已关闭：补测试 CP-05 |
| D37 | PR 2 覆盖表 Low | 写法行写检查脚本拦截 R1～R11 与 R13；规范写脚本覆盖 R1～R11 与 R13 连接串主机，R13 凭据靠 Review | 已关闭：按规范改写法行 |
| D38 | PR 2 设计稿 Medium | §9 执行前列出对象只写会丢弃的文件或会删除的分支；`git worktree remove` 丢弃工作区，`git push --force` 改写远程历史 | 已关闭：列出对象补上工作区与远程 |
| D39 | PR 2 设计稿 Medium | 钩子句把危险 git 操作写成「拦截」；这些操作在人逐项点名后允许执行，一律拦截会挡住已批准的操作 | 已关闭：改为「提示并停下，等人逐项点名」 |
| D40 | PR 2 设计稿 Low | 「见覆盖表 §6」未写文件名 | 已关闭：写成 [ai-native-migration-coverage.md](ai-native-migration-coverage.md) §6 |
| D41 | PR 2 设计稿 Low | 危险操作清单有 `git push --force`，没有 `git push -f` | 已关闭：补上 `git push -f` |
| D42 | PR 2 设计稿 Low | §9 写第 7 步写入 `git-commit` 受管区段；§10.1 仍写原样复制，§11.1 第 7 步未提此事 | 已关闭：§10.1、§11.1 与 §9 对齐 |

**完成标准：** D1～D42 逐条关闭（PR 正文写明每条对应提交）；跨 Agent 主题在负责文件表里只有一处写全。

- [x] 第 2c 步完成：D1～D42 已关闭；PR #19～#23 已合入集成分支（3c 合并提交 `883bd4c`）

**2c 审查既有 Low（只登记，本次不修）：**

| 编号 | 来源 | 问题 | 处理 |
|---|---|---|---|
| R1 | PR #23 既有 | `agents/visual/AGENT.md` 仍写本机路径 `~/.cursor/skills/frontend-design` | 登记，本次不修。D30 只改了 README 视觉行 |
| R2 | PR #23 既有 | `agents/README.md` 维护规则第 4 条、清单第 1 步完成标准把 CI 安全写成一直生效；`ci-security` 实际按路径生效 | 登记，本次不修。D32 只改了设计稿 |

## 审查既有 Low（3a、3b 及更早留下，只登记，本次不修）

| 编号 | 来源 | 问题 | 处理 |
|---|---|---|---|
| R3 | 3b 既有 | 编排 `task-state.md` 与模板写 `notes` 只写断点，但小改动、跳过 CP-01 等行仍写「`notes` 写理由」 | 登记，本次不修 |
| R4 | 3b 既有 | 编排 `task-state.md` 升档重置行拨回了 `cp.cp01`、`cp.cp02`、`cp.cp05`，没有拨回 `cp.cp06` | 登记，本次不修 |
| R5 | 3b 既有 | 编排 `templates/lessons.md`「现象」只列审查打回、验证失败、人纠正、线上事故；memory §5.1 还有退回重判、CI 失败 | 登记，本次不修 |
| R6 | 3b 既有 | 审查 `templates/review.md`「复发待人看」没有指向 memory §5.4 | 登记，本次不修 |
| R7 | 3b 既有 | 编排 `AGENT.md` 第 6 步 CP-10 正本一句没有指向 memory §2 | 登记，本次不修 |
| R8 | 3b 既有 | 编排 `templates/decisions.md` 文首「不记」未列本任务范围调整；memory §4 已列 | 登记，本次不修 |
| R9 | 3a/3b 既有 | 审查 `code-review.md` §5.3 仍写「人回复本检查点即视为看过」 | 登记，本次不修 |
| R10 | 第 1 步既有 | `docs/agent-architecture.md` 568 行，超过单文件 300 行 | 登记，本次不修 |
| R11 | 3-1 自查 | 本清单超过 300 行 | 登记；第 3 步收尾时把已关闭的第 2c 步问题表移到归档文件 |
| R12 | 3-1 既有 | 编排 `task-state.md` §9 与模板写架构审查「未触发可省略整段」；§8 在这一段未写入时要求先做触发判断，省略后恢复会停在那一行 | 登记，本次不修 |
| R13 | PR #27 Low | 编排 `checkpoints.md` §3「文档期清单询问」未写是否要五块决策包，`rubrics.md` §2 判据索引无此项 | 登记，3-6 定（改规则，需过 CP-04） |
| R14 | PR #27 既有 | 编排 `checkpoints.md` §3「架构审查」行仍写「进入 CP-02」，未带 architecture-review §6 的说明 | 登记，3-6 一起改 |
| R15 | PR #27 既有 | 编排 `rubrics.md` §2 判据索引缺「设计确认」 | 登记，3-6 一起改 |

## 第 3 步 · 编排 Agent

**拆分（2026-12-31 讨论定）：** 每个子步骤单独走一遍 SDLC、单独开 PR；开工时在 CP-01 列出要过 CP-04 的 S 项，人确认即授权。

| 子步骤 | 内容 |
|---|---|
| 3-1 状态与检查点 | S4、S3；核对「主 Agent 即对话框」；调整本步计划 |
| 3-2 标准库文档静态检查 | 见下方「标准库文档静态检查」 |
| 3-3 子 Agent 协议 | 入口约定、运行可见性、S5 与 S1 交回模板、S2 文件范围 |
| 3-4 主 Agent 上下文 | S6 |
| 3-5 模型计划 | 见下方「模型计划」 |
| 3-6 脚本与路线 | 判档、开工检查、CP-06 敏感信息检查；`route.md` 生成与按档位启用检查点 |

**评测回放：** 每个子步骤完成时，只读项目已归档的任务或标准库示例，按新能力包推演判档、路线、交接文件、检查点，结果写入对应能力包 `evals.md`；不在运行中的项目执行。在项目上跑三档移到第 7 步。

- [x] 主 Agent 即对话框：负责编排与人工沟通；子 Agent 只交回结果，不直接问人。写进编排能力包与设计稿 §3，并写明三点：判断依据落文件，不只留在对话里；测试、审查、复盘仍用子 Agent；主对话不能中途换模型，用强模型，执行类工作交子 Agent（2026-12-17 讨论定，CP-01 确认；3-1 核对：设计稿 §3 写全三点，编排 `AGENT.md`「运行形式」指向）
- [ ] 判档硬规则脚本（以项目甲的 P1、E2E 触发检查为底子）
- [ ] 开工检查：未收尾任务、项目类型、红线与引用命令
- [ ] `route.md` 生成；按档位启用检查点（只改能力包；同步改现行文档移到「合并到 main」）
- [ ] 标准库文档静态检查（3-2；2026-12-31 讨论登记，参照 docs-as-code 做法）：不装依赖的检查脚本，查相对链接与锚点、「§x」指向的章节存在、新文件不超过 300 行、无真实项目名、无密钥、能力包必备文件齐全；先在本机 CP-05 前跑，是否接 CI 另按 `ci-security` 决定；只放确定性强、不常变的检查。需先过 CP-04
- [ ] 子 Agent 入口约定：权限与模型启动时定死，越权需要写进结果交回主对话；检查点回复与口头补充落文件（设计稿 §6、§9）
- [ ] 子 Agent 运行可见性（试行）：启动前说明、研发与测试写 `runs/` 进度文件（脱敏，提交前做敏感信息检查）、结束汇报核对实际模型与改动文件（以启动前内容快照为起点，并行时按分配范围，共用工作区按各范围合集）；入口示例同步补后台运行、进度文件、脱敏与只改分配范围；跑一段时间后在阶段复盘中调整（设计稿 §3）
- [ ] 模型计划：`route.md` 模型计划、项目默认计划、切换与升级规则、`🤖` 标记、task-state 的 `route.models` 与 `modelLog`（设计稿 §5.7）
- [ ] 审查能力包 CP-06 加一步提交前敏感信息检查：`runs/`、`.sdlc/ops-log.md`、`docs/incidents/`，命中即不提交（设计稿 §3；第 1 批审查发现，2026-12-18）
- [ ] 审查延后到本步、需要新增规则的问题（S1～S3，2026-12-18 登记；S4，2026-12-19 登记；S5、S6，2026-12-24 登记）：
  - [ ] S1 研发、测试能力包补「修复后提出防再犯手段，交回主对话」（PR #18 Medium；编排 memory §5 已要求，CP-06 #10 会因缺失判 Stop）
  - [ ] S2 子 Agent 文件范围细则：task-state 由谁写（研发 `contract.md` 写研发更新，与编排负责冲突）、文档同步与 migration 附带文件、主 Agent 后台运行期间自己的写入、E2E 用例、架构审查子 Agent 改了文件怎么处理、已结束的 `runs/` 文件命中敏感信息由谁改（commit-rules §6）
  - [x] S3 快速档「启动测试前问人用不用文档期清单」列入 checkpoints §2，并写回复选项与无回复时的处理。已关闭（3-1）：checkpoints §2、§3 新增「文档期清单询问」，文档期清单指向它
  - [x] S4 task-state 缺「设计拆分已完成」进度信号（PR #22 Medium，2026-12-19 登记）：CP-02「调整范围」后未按新范围重写 `cp.design`，也未清掉旧的架构审查状态。根因是 §8 用架构审查状态代替设计拆分完成，而状态在拆分前就写下；状态已是 `waived`、`reviewed` 或 `not_required`、拆分尚未写完时，恢复会直接输出 CP-02。方向：`cp` 下新增设计拆分一项，CP-02 输出条件改看它；调整范围时与 `cp.design`、架构审查状态一起拨回。需先过 CP-04。拨回后由谁重出计划不在本项，见「重构后补充 · 按需规划」。已关闭（3-1）：task-state 新增 `cp.split`，输出 CP-02 改看它；「调整范围」时与 `cp.design`、架构审查状态一起拨回
  - [ ] S5 子 Agent 交回主对话的格式不统一（2026-12-24 讨论登记，依据吴恩达 [Multi-agent Collaboration](https://www.deeplearning.ai/the-batch/agentic-design-patterns-part-5-multi-agent-collaboration)）：统一交回字段（发现的问题、证据要点、建议、是否需要停下问人），只交结论与文件指向，不贴原始输出，避免撑满主 Agent 上下文。审查结论格式仍按 code-review，模板只统一外层字段；与 S1 用同一模板。需先过 CP-04
  - [ ] S6 主 Agent 上下文过长（2026-12-24 讨论登记）：所有通信经主 Agent，对话变长后靠工具压缩，保留什么不受控。补两件事：何时主动建议人开新对话（如阶段结束、CP-09 归档、反复问已答问题或违背已定约束），建议前先按 memory §2 写断点；长对话中途何时复述「当前约束和下一步」（memory §3.3 现只在新对话开场）。不增加人工确认步骤；开新对话由人操作。需先过 CP-04
- S5、S6 登记审查接受的 2 条 Medium，在 3-3、3-4 对齐：S5 交回字段未含设计稿 §3 结束汇报、§9 越权交回、研发「事实、影响、建议停在哪个检查点」与 CP-03 所需内容，S1 的防再犯也不在字段里；S6「违背已定约束」应先停下问人，不是建议开新对话

**完成标准：** 本步各项完成，S1～S6 关闭，评测回放覆盖快速、标准、重型三档路线。

## 第 4 步 · 测试 Agent 独立

- [ ] 按阶段定义测试范围：开发中、提交前、合并前、发版前各跑哪些用例与检查，互不重复；项目早期与稳定期的差别
- [ ] 从验收标准出用例，与研发分开运行
- [ ] A 类改界面时截图验收
- [ ] 只读对账计划与结论模板投入使用
- [ ] 标准档测试能否降到执行模型：按试点数据评估

**完成标准：** 每条验收标准有对应用例。

## 第 5 步 · 交互、视觉与首批资产

- [ ] 交互、视觉先合为产品设计 Agent 运行
- [ ] 建 `assets/`：`README.md` 索引、`ASSET.md` 模板；`login.md` 迁入
- [ ] 首批 3 个资产：登录与权限、地图轨迹回放、外部数据对账
- [ ] 在试点项目上跑通“沿用 + 差异”

**完成标准：** 新页面需求有交互稿与视觉约定；命中资产时只写差异。

## 第 6 步 · 提升闭环与评测

- [ ] 候选清单 `.sdlc/upstream-candidates.md` 字段落地
- [ ] 复盘 Agent 首次阶段复盘（试点项目）
- [ ] 各 Agent 评测集可回放；改能力包前先回放；评估回放工具（如 DeepSeek Harness 稳定版，隔离环境）
  - [ ] 回放方式（2026-12-31 讨论登记，参照 Anthropic skill-creator 评测）：用例写成固定格式（输入、期望、可检查的断言）；由独立子 Agent 回放，不由改规则的 Agent 自己推演；改规则时全量回放，并与改前版本对比；关键用例跑几次按试行结果定；先在本机手动触发，不接 CI、不用模型密钥、不在运行中的项目执行。需先过 CP-04
- [ ] 度量：Agent 维度（打回次数、首次通过率）、资产维度（使用项目数、时长与返工变化）；Agent 指标按模型分开统计并记 token 用量，与所用工具的用量记录核对

## 第 7 步 · 同步与迁移

- [ ] 锁定文件 `.sdlc/standard.lock.json`（含已安装资产与版本）
- [ ] 一条命令安装与升级；漂移检查 guard
- [ ] 项目配置中的模型档位对应；子 Agent 入口 `model` 字段按模型计划安装
- [ ] 钩子与人工授权：授权一次一批，拿不到明确答复按拒绝处理（设计稿 §9）
- [ ] 可移植性：安装命令按工具选择入口集（先只实现 Cursor）；红线正文只留一份，各工具规则文件由命令生成；能力包中 Cursor 专有写法清零（设计稿 §4.3）
- [ ] 迁移脚本（设计稿 §12.3）
- [ ] 试点项目丁完成迁移
- [ ] 丁上快速、标准、重型各跑通一例（2026-12-31 从第 3 步移来：项目在正常运行，重构完成后再接入）；观察主 Agent 瓶颈信号：对话被压缩、忘记已定约束、汇总漏报子 Agent 发现的问题
- [ ] 丁迁移时一并清理（2026-11-29 记录）：
  - [ ] `.sdlc/history/` 中 2026-11-18 的一份归档任务，`context`、`drafts` 仍指向事故文档旧路径；该文档已移到 `docs/incidents/`
  - [ ] `docs/qa/` 与 `docs/product-templates/` 内 46 个失效相对链接
- [ ] 上述问题在标准库侧的根因：
  - [ ] 接入时复制到项目的文档加了 `ai-sdlc-` 前缀，文档之间的相对链接没有跟着改写；另有链接指向项目中不存在的 `../templates/`、`data-redlines.mdc`、`project-onboarding.md`，以及层级不对的 `../.cursor/rules/`。安装与升级命令需改写链接，并检查失效链接
  - [ ] 归档任务里的文档路径在文档移动后失效。`task-state` 规范需规定：移动文档时是否同步更新归档引用，或归档引用改用不随移动变化的写法

## 合并到 main

- [ ] 第 1～3 步完成；试点项目快速、标准、重型各至少一个任务跑通；迁移脚本可用
- [ ] 第 2c 步 D1～D42、第 3 步 S1～S6 全部关闭；各 PR 审查保留项中没有未登记的 Medium 及以上问题
- [ ] 同步改现行 `human-checkpoints.md`、`decision-rubrics.md`（2026-12-31 从第 3 步移来：过渡期改了等于新流程提前生效）
- [ ] `main` 打 tag `sdlc-legacy-final`
- [ ] 集成分支对 `main` 提 PR，走 `sdlc-pr-review`

## 重构后补充 · 按需规划

2026-12-24 讨论登记。依据吴恩达四种 Agent 设计模式中的 Planning（[The Batch Part 4](https://www.deeplearning.ai/the-batch/agentic-design-patterns-part-4-planning)）：步骤能事先固定时不需要规划，规划结果较难预测。**不作为合并到 main 的前置条件**；新增规则，实现前需过 CP-04。

- 不设 Planner 角色；流程顺序、档位路线仍固定，不交给 Agent 规划
- [ ] 架构：标准档、重型档设计时先探索现状、比较备选方案，再拆任务；方案比较写入 `architecture.md`，CP-02 确认
- [ ] 架构重新规划：同一问题连续两轮未修好、实际改动超出 `tasks.md`、CP-02「调整范围」时退回重出计划，写明换方向原因；CP-02 重新确认或 CP-04
- [ ] 编排：一项工作拆成多个 PR 或跨多步时出跨 PR 计划；快速档简短方案；路线确认。待定：跨 PR 计划算调度还是干活
- [ ] 回退上限（2026-12-24 登记）：设计稿 §5.3 的回退只记录、无上限；同一处回退达到上限即停下问人。上限与上面「重新规划」的触发、设计稿 §5.7 升级、code-review §12 第 3 轮换方向一起定先后，避免同一轮同时触发几条
- 边界：小改动或按既定方案实现时不启动；计划必须落文件；执行前由人确认，偏离即停
- 与 S4 的关系：S4 管「调整范围」后状态拨回，本项管拨回后由谁重出计划
- [ ] S7 调整范围后的需求正本（3-1 CP-06 Medium，2026-12-31 登记）：CP-02「调整范围」只重写 task-state 的 `scope`、`acceptance`，`requirements.md`、A 类 `interaction.md` 无人改，架构按旧验收标准核覆盖（memory §2 同样只写 task-state）。待定：改到验收标准时由需求 Agent 改 `requirements.md` 并回到 CP-01 确认；与上面「架构重新规划」一起定。需先过 CP-04
- 登记审查接受的 4 条 Medium，实现前对齐：「连续两轮」与设计稿 §5.7、code-review §12 的先后；「CP-02 或 CP-04」未写对应哪个停点；快速档「路线确认」与快速档不单独停冲突；「小改动不启动」与快速档简短方案的关系

## 其他项目迁移

- [ ] 项目甲
- [ ] 项目乙
- [ ] 项目丙

## 旁支任务

- [ ] `main` 上原有 9 个文件去标识（README 接入状态表、`project-onboarding.md`、`code-review.md`、`decision-rubrics.md`、`task-state.md`、`commit-rules-audit.md`、`stages/01`、`init-project-sdlc.sh`、`review-policy.example.md`）
- [ ] git 提交者邮箱：当前为系统自动生成，是否改由你决定

---

## 变更记录

| 日期 | 版本 | 说明 |
|---|---|---|
| 2026-11-25 | v1 | 首版：已定决策、7 步落地清单、合并与迁移、旁支任务 |
| 2026-11-25 | v1.1 | 更新当前位置：7 个 commit 已推送，PR #14 已开并按审查意见修复 |
| 2026-11-25 | v1.2 | 第 1 步完成（PR #14）；第 2 步迁移勾选、完成标准改为覆盖表；新增第 2b 步 |
| 2026-11-29 | v1.3 | 第 7 步增加丁迁移时的清理项（归档任务旧路径、失效链接）及标准库侧根因 |
| 2026-12-17 | v1.4 | 新增已定决策：模型分配与切换、流程不绑定工具、借鉴 DeepSeek Harness；第 3、4、6、7 步补对应事项 |
| 2026-12-17 | v1.5 | 按审查修订模型切换的已定决策：运行中不换档位，升级授权按任务生效；用量核对改为所用工具的记录 |
| 2026-12-17 | v1.6 | 用强的研发并行时不降档；重型路径升到重型档；审查环节记「不降级」 |
| 2026-12-17 | v1.7 | 快速档默认计划生成时，审查与发布照抄「不降级」 |
| 2026-12-17 | v1.8 | 新增已定决策与第 3 步事项：子 Agent 运行可见性（试行），含进度文件脱敏与并行核对 |
| 2026-12-17 | v1.9 | 第 3 步新增事项：主 Agent 即对话框，子 Agent 只交回结果 |
| 2026-12-18 | v1.10 | 新增第 2c 步（规则落点与单一正文，3 个 PR）并登记 PR #17、#18 及合并审查延后的问题与早先待办 D1～D24；第 3 步登记 S1～S3；合并到 main 前须全部关闭 |
| 2026-12-19 | v1.11 | 更新当前位置；第 2 步提交项与第 2c 步 PR 1 勾选（PR #19）；登记 PR #19 审查留下的问题 D25～D31 与设计稿既有问题 D32 |
| 2026-12-19 | v1.12 | 勾选第 2c 步 PR 2；登记覆盖表与设计稿审查留下的问题 D33～D42 |
| 2026-12-19 | v1.13 | 当前位置改为 PR 2 已开 PR #20；v1.11 日期改为提交日 |
| 2026-12-19 | v1.14 | 关闭 D32～D42；第 2 步覆盖表条数改为现统计 115；PR 1 说明补 D32 |
| 2026-12-19 | v1.15 | PR 2 已合入（PR #20）；PR 3 拆为 3a、3b、3c；关闭 3a 的 D2、D3、D6、D7、D21、D25～D29、D31 |
| 2026-12-19 | v1.16 | 按 3a CP-06 审查修订：PR 结论补 ⏭ 档位；规模定级改为指向 commit-rules §5；叠分支句去掉复述 |
| 2026-12-19 | v1.17 | 按 3a CP-06 第 2 轮审查修订：pr-review §6 判据、步骤与推荐接上 ⏭，审查未完成不得合并 |
| 2026-12-19 | v1.18 | 按 3a CP-06 第 3 轮审查修订：编排 checkpoints、guidance 的 CP-08 回复改为指向 pr-review §6.2 |
| 2026-12-19 | v1.19 | 3a 已合入（PR #21）；3b 第 1 个 commit 关闭 D8、D11～D14 |
| 2026-12-19 | v1.20 | 按 3b CP-06 第 1 轮审查修订：§8 换任务行移到表首；设计确认恢复行写明仅 A 类 |
| 2026-12-19 | v1.21 | 3b 第 2 个 commit 关闭 D1、D4、D5、D9、D10、D15、D17～D19、D22～D24 |
| 2026-12-19 | v1.22 | 按 3b commit 2 CP-06 第 1 轮审查修订：文档期清单按档位落点；CP-10 回滚写入 memory §2，判据与检查点改为指向 |
| 2026-12-19 | v1.23 | 按 3b commit 2 CP-06 第 2 轮审查修订：rubrics §8 #5 与两处「复发待人看」去掉复述，只留指向 |
| 2026-12-19 | v1.24 | 按 3b CP-08 审查修订：标准档 `cp.design` 延到 CP-01 再定；恢复行在适用且未 passed 时重开设计确认 |
| 2026-12-19 | v1.25 | 第 3 步登记 S4：task-state 缺设计拆分完成信号，CP-02「调整范围」回退延到第 3 步 |
| 2026-12-19 | v1.26 | 按 S4 登记 CP-06 审查修订：列表标题与合并到 main 改为 S1～S4；S4 中断表述收窄为三种终态 |
| 2026-12-19 | v1.27 | 当前位置改为 3b 已合入、3c 进行中；关闭 D16、D20、D30 |
| 2026-12-19 | v1.28 | 按 3c 验证修订：D20 补收漏列的重述，关闭说明改为 9 个能力包文件 |
| 2026-12-19 | v1.29 | 按 3c CP-06 审查修订：研发禁止项点名红线 Rule；架构模板安全行补回 CP-10 |
| 2026-12-19 | v1.30 | 第 2c 步收尾：3c 已合入（PR #23，`883bd4c`）；登记既有 Low R1～R10，本次不修 |
| 2026-12-24 | v1.31 | 新增「重构后补充 · 按需规划」：不设 Planner，架构、编排按条件启动规划；不作为合并到 main 的前置条件 |
| 2026-12-24 | v1.32 | 第 3 步登记 S5（子 Agent 交回格式）、S6（主 Agent 上下文过长），完成标准与合并到 main 改为 S1～S6；按需规划补回退上限 |
| 2026-12-31 | v1.33 | 第 3 步拆为 3-1～3-6，勾选「主 Agent 即对话框」，新增标准库文档静态检查（3-2）与每个子步骤的评测回放；三档跑通移到第 7 步，现行文档同步移到合并到 main；第 6 步登记回放方式；记下登记审查接受的 6 条 Medium；登记 R11 |
| 2026-12-31 | v1.34 | 关闭 S4：task-state 新增设计拆分完成信号 `cp.split`；登记 S7（调整范围后的需求正本）、R12 |
| 2026-12-31 | v1.35 | 关闭 S3：快速档文档期清单询问列入检查点 |
| 2026-12-31 | v1.36 | 按 PR #27 审查：checkpoints §5 harness 行补指向文档期清单询问；登记 R13～R15 |
