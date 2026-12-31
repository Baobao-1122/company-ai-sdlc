# AI / 研发协作入口 — company-ai-sdlc

本仓库为 **公司 AI-SDLC 标准库**，不是业务应用。Agent 在此仓库工作时，目标是维护流程规范、模板与接入脚本，**不编写业务代码**。

## 必读文档

| 文档 | 用途 |
|------|------|
| [README.md](README.md) | 仓库概览与快速开始 |
| [docs/workflow-overview.md](docs/workflow-overview.md) | 五层 AI 工作流架构 |
| [docs/code-review.md](docs/code-review.md) | **每次 commit 前 Code Review + P1 Reflection（Bugbot）** |
| [docs/pr-review.md](docs/pr-review.md) | **合并前 PR 审查；命中可验算业务结果时须人工判断口径** |
| [docs/ci-security.md](docs/ci-security.md) | **CI 工作流安全规范与 GitHub 仓库设置清单** |
| [docs/agent-active-guidance.md](docs/agent-active-guidance.md) | AI 主动引导 |
| [docs/human-checkpoints.md](docs/human-checkpoints.md) | **人工确认暂停点 CP-01～CP-10** |
| [docs/decision-rubrics.md](docs/decision-rubrics.md) | **CP 决策判据（Allow/Stop + 决策包）** |
| [docs/project-onboarding.md](docs/project-onboarding.md) | **业务项目接入（AI 可执行版，新/已有）** |
| [docs/tech-stack-selection.md](docs/tech-stack-selection.md) | **按产品形态选技术栈：Web 或引擎** |
| [docs/task-state.md](docs/task-state.md) | **任务状态 schema（换 Chat 可续）** |
| [docs/stages/](docs/stages/) | 各 SDLC 阶段操作说明 |
| [docs/product-templates/](docs/product-templates/) | 产品模版库。需求阶段先查，命中则沿用 |
| [docs/ai-native-optimization.md](docs/ai-native-optimization.md) | **AI-Native 流程优化方案**（未实施）：现状问题、资产库四层、同步机制、三期路线 |
| [docs/agent-architecture.md](docs/agent-architecture.md) | **多 Agent 架构设计稿**（未实施）：编排加各环节 Agent、能力包、交接文件、旧流程迁移、试点项目 |
| [docs/ai-native-migration-coverage.md](docs/ai-native-migration-coverage.md) | **旧规则覆盖表**：现行规则逐节对照到能力包的落点（第 2 步） |
| [docs/asset-library.md](docs/asset-library.md) | **资产库设计稿**（未实施）：什么适合沉淀、分层目录、进库流程与阶段复盘、来源代号、首批候选、资产度量 |
| [docs/ai-native-checklist.md](docs/ai-native-checklist.md) | **AI-Native 重构总进度清单**：已定决策、7 步落地、合并与迁移、旁支任务 |

## 仓库边界

- **职责**：SDLC 流程定义、Rule/Skill 模板、项目接入脚本
- **不做**：业务功能、具体 API/页面实现
- **变更原则**：改模板时必须同步更新 `docs/project-onboarding.md`

## 关键路径

| 路径 | 说明 |
|------|------|
| `templates/AGENTS.md.template` | 业务项目 Agent 入口模板 |
| `templates/decision-rubrics-project.template.md` | 项目 CP 判断扩展模板 |
| `docs/decision-rubrics.md` | 通用 CP 判据 |
| `templates/harness.config.example.ts` | Harness 门禁模板 |
| `.cursor/rules/` | 公司通用 Rule（复制到业务项目） |
| `.cursor/rules/data-redlines.mdc` | **数据红线**（含禁止擅自写生产库） |
| `.cursor/rules/security-baseline.mdc` | Web 安全基线 |
| `.cursor/rules/ci-security.mdc` | **CI 工作流安全**（配套检查脚本与工作流模板见 `templates/`） |
| `templates/check-ci-workflow-security.example.mjs` | CI 工作流检查脚本模板（`guard:ci-workflow-security`） |
| `templates/ci/db-tests.workflow.example.yml` | 数据库项目 CI 工作流模板 |
| `.cursor/skills/sdlc-*` | SDLC 阶段 Skill（含 `sdlc-task-state`、`sdlc-pr-review`、条件触发的 `sdlc-architecture`） |
| `templates/task-state.template.yaml` | 业务项目 `.sdlc/task-state.yaml` 模板 |
| `scripts/init-project-sdlc.sh` | 项目一键接入 |
| `scripts/check-docs.mjs` | 标准库文档静态检查：相对链接与锚点、链接后的 § 引用、行数、密钥、真实项目名、能力包必备文件 |
| `agents/` | 多 Agent 能力包骨架（未启用）：每个 Agent 的职责、交接约定、经验、评测、交接文件模板 |
| `templates/cursor-agents/` | 子 Agent 入口示例（安装到业务项目 `.cursor/agents/`；本仓库不启用） |

## Agent 在本仓库的执行规程

1. 改 Rule/Skill/模板前，先读对应 `docs/stages/` 文档，确认与流程一致
2. 改 `templates/` 后，检查 `init-project-sdlc.sh` 是否需要同步
3. 不在此仓库添加业务项目依赖或 `.env`
4. 用户问「项目怎么接入」→ 读 [docs/project-onboarding.md](docs/project-onboarding.md) 并按 §1 决策树 + §6 模板执行
5. CP-05 前跑 `node scripts/check-docs.mjs --base origin/feat/ai-native-sdlc`（重构合并到 `main` 后去掉 `--base`），结果写进 CP-05：❌ 先修，⚠️ 须已登记。真实项目名名单放在仓库外，用环境变量 `SDLC_DENYLIST_FILE` 指定；未设置时输出「未检查真实项目名」，CP-05 照实写

## Git 提交

- 一 commit 一事：`docs` / `rules` / `skills` / `scripts` 分开提交
- Message 格式：`docs: 更新项目接入说明` / `feat(rules): 新增文档同步规则`

## AI-Native 重构：分支与工作区保护（硬性）

重构在并列工作区 `company-ai-sdlc-ai-native`（与主仓共用 `.git`）上进行，分支为集成分支 `feat/ai-native-sdlc` 及其下的 `feat/ai-native-*`（见 [docs/ai-native-checklist.md](docs/ai-native-checklist.md)）。

- **不属于任何「清理」范围**：「清理分支」「清理脏数据」「工作区收拾干净」等请求，一律不包括上述分支和重构工作区
- **禁止未经逐项确认执行**：对重构工作区 `git restore .`、`git checkout -- .`、`git clean`、`git stash` 后丢弃、`git reset --hard`；`git worktree remove`；`git branch -D` / `git push --delete` 上述分支
- **确需动时**：先 `git worktree list` 与 `git status`，把要丢弃的文件逐个列给人；人点名「丢弃这些」后才执行；执行前在仓库外留备份
- **未提交改动不是脏数据**：重构工作区里的未提交文件默认视为进行中的工作
- **防丢**：一个步骤做到一半、需要跨天或换对话时，先在仓库外留备份，并**建议**在步骤分支上提交。提交仍停在 CP-06，等人「确认提交」；推送仍停在 CP-07，等人「推送」。不得自行 commit 或 push
