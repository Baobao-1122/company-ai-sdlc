# AI-Native SDLC 重构 · 总进度清单

> **用途：** 跟进整体进度；每完成一项勾选并写上 commit 或 PR
> **设计依据：** [agent-architecture.md](agent-architecture.md)（§11.1 落地步骤）· [asset-library.md](asset-library.md) · [ai-native-optimization.md](ai-native-optimization.md)
> **分支：** 集成分支 `feat/ai-native-sdlc`；每步一个 `feat/ai-native-<步骤>` 分支，PR 合入集成分支
> **过渡期：** 合入 `main` 前，现行 Rule、Skill、`docs/` 流程照常有效

## 当前位置

第 1 步已完成，[PR #14](https://github.com/Baobao-1122/company-ai-sdlc/pull/14) 合入集成分支（`8faa9c7`）。第 2 步进行中：分支 `feat/ai-native-migrate`，CP-01、CP-02 已过，迁移与覆盖表已完成，待 CP-05。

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
- [x] 旧规则覆盖表 [ai-native-migration-coverage.md](ai-native-migration-coverage.md)：93 条，未覆盖 0
- [ ] CP-05、CP-06，按 Agent 拆分提交；推送并开 PR 合入集成分支

**完成标准：** 覆盖表 100%，红线原文保留。新结构下跑通标准档任务放到第 7 步，在项目丁上做。

## 第 2b 步 · 本机全局 Skill 入仓库

- [ ] `web-*` 与项目路由类 Skill 去标识后入仓库（设计稿 §10.4），单独 PR

## 第 3 步 · 编排 Agent

- [ ] 判档硬规则脚本（以项目甲的 P1、E2E 触发检查为底子）
- [ ] 开工检查：未收尾任务、项目类型、红线与引用命令
- [ ] `route.md` 生成；按档位启用检查点（同步改 `human-checkpoints.md`、`decision-rubrics.md`）
- [ ] 子 Agent 入口约定：权限与模型启动时定死，越权需要写进结果交回主对话；检查点回复与口头补充落文件（设计稿 §6、§9）
- [ ] 模型计划：`route.md` 模型计划、项目默认计划、切换与升级规则、`🤖` 标记、task-state 的 `route.models` 与 `modelLog`（设计稿 §5.7）
- [ ] 快速、标准、重型各跑通一例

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
- [ ] 度量：Agent 维度（打回次数、首次通过率）、资产维度（使用项目数、时长与返工变化）；Agent 指标按模型分开统计并记 token 用量，与所用工具的用量记录核对

## 第 7 步 · 同步与迁移

- [ ] 锁定文件 `.sdlc/standard.lock.json`（含已安装资产与版本）
- [ ] 一条命令安装与升级；漂移检查 guard
- [ ] 项目配置中的模型档位对应；子 Agent 入口 `model` 字段按模型计划安装
- [ ] 钩子与人工授权：授权一次一批，拿不到明确答复按拒绝处理（设计稿 §9）
- [ ] 可移植性：安装命令按工具选择入口集（先只实现 Cursor）；红线正文只留一份，各工具规则文件由命令生成；能力包中 Cursor 专有写法清零（设计稿 §4.3）
- [ ] 迁移脚本（设计稿 §12.3）
- [ ] 试点项目丁完成迁移
- [ ] 丁迁移时一并清理（2026-11-29 记录）：
  - [ ] `.sdlc/history/` 中 2026-11-18 的一份归档任务，`context`、`drafts` 仍指向事故文档旧路径；该文档已移到 `docs/incidents/`
  - [ ] `docs/qa/` 与 `docs/product-templates/` 内 46 个失效相对链接
- [ ] 上述问题在标准库侧的根因：
  - [ ] 接入时复制到项目的文档加了 `ai-sdlc-` 前缀，文档之间的相对链接没有跟着改写；另有链接指向项目中不存在的 `../templates/`、`data-redlines.mdc`、`project-onboarding.md`，以及层级不对的 `../.cursor/rules/`。安装与升级命令需改写链接，并检查失效链接
  - [ ] 归档任务里的文档路径在文档移动后失效。`task-state` 规范需规定：移动文档时是否同步更新归档引用，或归档引用改用不随移动变化的写法

## 合并到 main

- [ ] 第 1～3 步完成；试点项目快速、标准、重型各至少一个任务跑通；迁移脚本可用
- [ ] `main` 打 tag `sdlc-legacy-final`
- [ ] 集成分支对 `main` 提 PR，走 `sdlc-pr-review`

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
