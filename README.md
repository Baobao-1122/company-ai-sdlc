# company-ai-sdlc

公司级 **AI 辅助软件研发流程（SDLC）** 标准库。定义 Agent 协作入口、阶段 Skill、项目 Rule、质量门禁与接入方式。Web 平台和引擎服务都走这套流程。技术栈按 [docs/tech-stack-selection.md](docs/tech-stack-selection.md) 选，不沿用接入脚本自带的语言。

## 快速开始

### 1. 新项目接入（推荐）

```bash
# 在目标项目根目录执行
/path/to/company-ai-sdlc/scripts/init-project-sdlc.sh \
  --project-name "我的项目" \
  --project-path /path/to/my-web-app
```

脚本会自动：

- 生成 `AGENTS.md`（从模板填充项目信息）
- 复制 `.cursor/rules/` 核心规则
- 复制 `harness.config.ts` 模板（若不存在）
- 在 `package.json` 追加 `test:harness` / `test:harness:ci` 脚本（若缺失）

### 2. 接入文档（新 + 已有，AI 可执行）

完整说明见 **[docs/project-onboarding.md](docs/project-onboarding.md)**（含决策树、达标清单、验证命令、汇报模板）。

### 3. 共享 Mermaid 制图工具

首次在标准库安装后，任意业务项目可调用共享的 Mermaid CLI 导出 SVG 与高清 PNG，不需要将渲染依赖安装到业务项目：

```bash
pnpm --dir /path/to/company-ai-sdlc/tools/diagram-renderer diagram:render -- \
  /path/to/project/docs/architecture/system-context.mmd \
  --output-dir /path/to/project/docs/architecture/images
```

安装、参数与图内样式说明见 [tools/diagram-renderer/README.md](tools/diagram-renderer/README.md)。

## AI 工作流五层架构

```
需求对齐 → 设计拆分 → 编码实现 → 验证门禁 → 提交发布
    │           │           │           │           │
 AGENTS.md   sdlc-design  sdlc-implement sdlc-verify  git-commit
 + docs/     Skill        + web-* Skills   + harness    Rule
```

| 层级 | 载体 | 作用 |
|------|------|------|
| 1 协作入口 | `AGENTS.md` + `docs/` | Agent 切换会话时的必读边界与启动命令 |
| 2 阶段 Skill | `.cursor/skills/sdlc-*` | 按 SDLC 阶段触发专用流程 |
| 2b 架构审查 | `sdlc-architecture` | **条件触发**。只在大的技术方案于 CP-02 前另开只读 Agent；小需求不调用 |
| 3 项目 Rule | `.cursor/rules/*.mdc` | 编码规范、提交规范、文档同步 |
| 4 质量门禁 | `harness.config.ts` | 合并前 `test:harness:ci` |
| 4b P1 预 Review | `sdlc-verify` + Bugbot | harness 后、CP-05 前（若触发）· **Reflection** |
| 4c Rules 激活 | `guard:sdlc-commit-rules` | **CP-06** · 按 diff 列出 applicable_rules + 补跑 guard（见 [commit-rules-audit.md](docs/commit-rules-audit.md)） |
| 4c Code Review | `sdlc-review` + Cursor Bugbot | **每次 commit 前** · **Reflection** |
| 4e PR Review | `sdlc-pr-review` + Bugbot | **合并前** · 见 [pr-review.md](docs/pr-review.md) |
| 4f CI 安全 | `ci-security.mdc` + `guard:ci-workflow-security` | 工作流只读权限、无密钥、锁哈希的官方 action、不连真实环境 · 见 [ci-security.md](docs/ci-security.md) |
| 4d Task State | `sdlc-task-state` + `.sdlc/task-state.yaml` | **换 Chat 可续**；实例在业务项目 |
| 5 自动化（可选） | Cursor Automations | PR 触发、定时巡检 |

详细说明：[docs/workflow-overview.md](docs/workflow-overview.md) · **AI 主动引导**：[docs/agent-active-guidance.md](docs/agent-active-guidance.md) · **暂停点**：[docs/human-checkpoints.md](docs/human-checkpoints.md) · **决策判据**：[docs/decision-rubrics.md](docs/decision-rubrics.md)

## 目录结构

```
company-ai-sdlc/
├── AGENTS.md                 # 本仓库 Agent 入口
├── README.md
├── docs/
│   ├── workflow-overview.md  # 工作流总览
│   ├── project-onboarding.md # 项目接入指南
│   ├── tech-stack-selection.md # Web 与引擎的技术栈入口
│   ├── decision-rubrics.md   # CP 决策判据（通用）
│   ├── commit-rules-audit.md # CP-06 Rules + guard 激活
│   ├── pr-review.md          # CP-08 PR 审查与人工口径题
│   ├── ci-security.md        # CI 工作流安全规范与仓库设置清单
│   ├── ai-native-optimization.md # AI-Native 流程优化方案（未实施）
│   ├── agent-architecture.md # 多 Agent 架构设计稿（未实施）
│   ├── asset-library.md      # 资产库设计稿（未实施）
│   ├── ai-native-checklist.md # AI-Native 重构总进度清单
│   ├── product-templates/    # 产品模版库。需求阶段先查，命中则沿用
│   └── stages/               # 各阶段操作说明
├── templates/                # 可复制到业务项目的模板
│   ├── AGENTS.md.template
│   ├── decision-rubrics-project.template.md
│   ├── harness.config.example.ts
│   ├── check-sdlc-commit-rules.example.mjs
│   ├── sdlc-worktree-files.example.mjs
│   ├── check-ci-workflow-security.example.mjs
│   ├── ci/db-tests.workflow.example.yml
│   ├── cursor-agents/        # 子 Agent 入口示例（本仓库不启用）
│   └── docs/prd.template.md
├── agents/                   # 多 Agent 能力包骨架（未启用）
├── .cursor/
│   ├── rules/                # 公司通用 Rule（复制到业务项目）
│   └── skills/               # SDLC 阶段 Skill
├── tools/
│   └── diagram-renderer/     # 共享 Mermaid SVG / 高清 PNG 渲染工具
└── scripts/
    ├── init-project-sdlc.sh  # 一键接入脚本
    ├── check-docs.mjs        # 标准库文档静态检查（CP-05 前本机跑）
    └── lib/                  # 检查脚本的模块
```

## 与现有 Skill 的关系

用户级 Skill（`~/.cursor/skills/web-*`）负责**具体技术规范**（API、DB、组件、测试、提交）。  
本仓库的 `sdlc-*` Skill 负责**流程编排**（何时读 PRD、何时跑 harness、何时暂停等）。

两者配合使用，不重复定义技术细节。

## 参考项目

| 项目 | 接入状态 | 说明 |
|------|----------|------|
| `saa-s-ui` | 部分接入 | 已有完整 `.cursor/rules` + harness |
| `lvneng-carbon-platform` | 部分接入 | 已有 `AGENTS.md` + harness |
| 新项目 | 用 `init-project-sdlc.sh` | 标准接入 |

## 维护

- 流程变更：更新 `docs/` 并在文档顶部追加变更记录
- Rule 变更：改 `.cursor/rules/`，同步更新 `templates/`
- 接入脚本变更：改 `scripts/init-project-sdlc.sh`，在 `docs/project-onboarding.md` 同步说明
