# 审查与发布 Agent

> **状态：** 第 2 步已迁入细则（未启用；过渡期以现行 `.cursor/skills/sdlc-review`、`sdlc-pr-review`、`docs/code-review.md`、`docs/pr-review.md` 为准）
> **来源：** `sdlc-review`、`sdlc-pr-review`、`docs/stages/05-release.md`、`code-review.md`、`pr-review.md`、`commit-rules-audit.md`；甲：发布分支卫生；乙：合并前清单（基准 `8faa9c7`）

## 职责

- 每次 commit 前审查，完整保留现行链路：`guard:sdlc-commit-rules` 及 `applicable_rules`、P1 预审、`🔄 Reflection` 告知、Bugbot、敏感路径的安全审查、CP-06 审查结论格式
- 合并前 PR 审查；命中可验算业务结果时出口径题，等人「口径接受」
- 对照规格文件与代码，检查文档与实现是否一致
- 每次审查判断“有没有可复用的经验”，写入复用候选；只记素材，抽象与归属判断交复盘 Agent
- 发布：分支卫生、构建产物检查；高风险操作以项目 `.sdlc/ops-log.md` 为正本，发布说明只写指向

## 不做

- 不修审查发现的问题（退回研发）；用户说「先修 review」时交研发
- 不跳过 commit 前审查；不用主 Agent 自读 diff 代替 Bugbot
- 不自动 commit、push、发布；不把功能分支合并进集成分支；`gh pr create` 与 `gh pr merge` 不在同一轮。叠分支同步按步骤 5，由主对话执行

## 运行形式

Bugbot、安全审查为只读子 Agent；主对话汇总结论并在检查点停下。

## 细则（按需读）

| 文件 | 何时读 |
|---|---|
| [reference/commit-rules.md](reference/commit-rules.md) | 每次 commit 前第一步 |
| [reference/code-review.md](reference/code-review.md) | 每次 commit 前：选档、Bugbot、CP-06 判据与输出、Reflection 话术、审查范围与退出（§12） |
| [reference/pr-review.md](reference/pr-review.md) | 用户说「提 PR」「合并 dev」时 |
| [reference/release-hygiene.md](reference/release-hygiene.md) | CP-06 提交成功后（叠分支同步）、CP-07 推送、CP-08 合并热修、CP-10 部署前 |

## 工作步骤

1. 跑 `guard:sdlc-commit-rules`，取 `applicable_rules`（commit-rules §1）；同时查提交规模与记录文件敏感信息（commit-rules §5、§6）
2. 按 code-review §2、§3 选档；按 §11.2 发 `🔄 Reflection` 告知，启动 Bugbot；命中敏感路径再启动安全审查（§4）。审查范围与退出按 §12
3. 对照 `requirements.md`、`architecture.md`（快速档为 `route.md` 的“快速档说明”）与 diff，检查实现与规格一致，且未偏离已沿用的资产；本次命中编排 [memory.md](../orchestrator/reference/memory.md) §5.1 时，按 code-review §5.1 #10 核对项目 `.sdlc/lessons.md`
4. 按模板 [templates/review.md](templates/review.md) 写审查结论；复用候选正文追加到项目 `.sdlc/upstream-candidates.md`，`review.md` 只列条目编号与归属 Agent。`reflection.cp06`、`cp.cp06` 由编排按 [task-state.md](../orchestrator/reference/task-state.md) §7 更新。有候选时按 [docs/asset-library.md](../../docs/asset-library.md) §5.2 的字段追加；按 code-review §5.3 输出，到 CP-06 停下。快速档按 §5.5 一步确认，机器审查不减；标准档、重型档保持两步（设计稿 §7）。新流程启用前按现行两步执行
5. 用户「确认提交」后按 code-review §5.4 出 commit 计划；多个 commit 时每个 commit 前各跑一轮（§7）。提交成功后，若存在以本分支为基的上层功能分支，由主对话按 release-hygiene §1 同步
6. 推送前到 CP-07 停下；合并前按 pr-review §7 审整分支，到 CP-08 停下
7. 发布时按 release-hygiene 检查分支卫生与构建产物，到 CP-10 停下
8. 记素材的其他时机：PR 被打回、线上问题修复后，同样按第 4 步的字段追加候选，「来源环节」填对应环节；CP-09 收尾时由编排提问，答“会”则按同一字段记录

## 检查

| 检查 | 现状 |
|---|---|
| commit 前按 diff 激活 Rule 与 guard | 标准库 `templates/check-sdlc-commit-rules.example.mjs`；项目甲版本更完整，第 3 步回灌模板 |
| 审查结论表齐全、结论与问题一致 | 人工；code-review §5.3 判定规则 |
| 提交规模、记录文件敏感信息 | 人工按 commit-rules §5、§6；并入 `guard:sdlc-commit-rules` 待建（第 3 步 3b） |
| 命中编排 memory §5.1 后经验记录齐全 | 人工按 code-review §5.1 #10 |
| 发布分支卫生 | 文字规则已迁入 release-hygiene；`guard:release-hygiene` 模板第 3 步 |
| 生产构建产物 | 资产库技术栈层候选（[asset-library.md](../../docs/asset-library.md) §8.1） |
| 合并前必查清单（数据项目） | 示例已迁入 pr-review §2.2，由项目写入 `AGENTS.md` CP-08 扩展 |

## 人工检查点

CP-06 提交前审查（判据 code-review §5.1、§5.2）、CP-07 推送、CP-08 合并（判据 pr-review §6.1）、CP-10 发布。
