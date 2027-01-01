# 编排 Agent · 交接约定

## 读入

| 文件 | 用途 |
|---|---|
| 用户需求（对话） | 判档依据 |
| 项目类型声明 | 决定是否启用交互、视觉 |
| `.sdlc/task-state.yaml`、`.sdlc/history/index.md` | 开工检查 |
| `.sdlc/decisions.md`、`.sdlc/lessons.md` | 恢复约束；按路径召回经验 |
| `.sdlc/ops-log.md` | 核对 CP-10 授权正本；`route.md` 只写指向 |
| `.sdlc/specs/<taskId>/*` | 检查各 Agent 交接文件是否齐全 |
| 子 Agent 交回（[reference/subagents.md](reference/subagents.md) §5）；需要时另读研发、测试的 `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md` | 按 subagents §6 核对改动与交回；分析后在检查点问人 |

## 产出

| 文件 | 模板 |
|---|---|
| `.sdlc/specs/<taskId>/route.md` | [templates/route.md](templates/route.md) |
| `.sdlc/task-state.yaml` | [templates/task-state.yaml](templates/task-state.yaml)（schemaVersion 2，新增 `specsDir`、`route`，其后增补 `running`；规范见 [reference/task-state.md](reference/task-state.md)） |
| `.sdlc/decisions.md`、`.sdlc/lessons.md` | [templates/decisions.md](templates/decisions.md)、[templates/lessons.md](templates/lessons.md)；写法见 [reference/memory.md](reference/memory.md) §4、§5 |
| `route.md` 的「CP-10 指向」 | 编排只写指向并核对；`.sdlc/ops-log.md` 正本由执行操作的人或 Agent 按 [templates/ops-log.md](templates/ops-log.md) 写 |
| `.sdlc/upstream-candidates.md` | CP-09 人答「会」时追加；字段见 [docs/asset-library.md](../../docs/asset-library.md) §5.2 |

## 完成标准

- `route.md` 写明项目类型、档位、经过和跳过的 Agent 及理由、硬规则命中项
- 标准档、重型档路线含架构 Agent；快速档“快速档说明”齐全
- 标准档、重型档有人工确认记录
- 开工检查结果已写入 `route.md` 的「开工检查」表
- 有 CP-10 操作时，`route.md` 的「CP-10 指向」与 `ops-log.md` 条目一一对应；没有则写「无」

## 交给

路线上的第一个 Agent。
