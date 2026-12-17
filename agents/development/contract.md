# 研发 Agent · 交接约定

## 读入

| 文件 | 用途 |
|---|---|
| `tasks.md` | 任务、改动文件、验证命令（标准档、重型档） |
| `architecture.md` | 方案与条件设计块（标准档、重型档） |
| `route.md` 的“快速档说明” | 快速档的改动、文件、验收标准、验证命令，替代上两项 |
| `interaction.md`、`visual.md` | 页面、状态、组件（A 类项目，路线经过时） |

## 产出

| 产出 | 说明 |
|---|---|
| 代码与 migration | 只限 `tasks.md`（快速档为“快速档说明”）声明的文件 |
| 文档同步 | 按 `docs-sync` 规则 |
| `.sdlc/task-state.yaml` 进度 | 每项任务完成后更新 |

本 Agent 不产出交接文件模板。

## 完成标准

- 标准档、重型档：`tasks.md` 中的验证命令已跑过并记录结果；改 schema 时 migration 链四步已完成，或已在 CP-05 标为阻塞
- 快速档已命中测试 [verify-order.md](../test/reference/verify-order.md) §1 时：变更链、对账、harness、P1、安全冒烟都未执行。这算完成退回，不标成阻塞，也不要求把验证命令和 migration 四步做完。不要求先写上「已退回」
- 无范围外改动；如有，已经 CP-04 确认

## 交给

测试 Agent。快速档已命中上述条件时，交编排重判，不交测试去做变更链、对账、harness、P1 或安全冒烟。
