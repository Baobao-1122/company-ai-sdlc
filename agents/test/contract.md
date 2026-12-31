# 测试 Agent · 交接约定

## 读入

| 文件 | 用途 |
|---|---|
| `requirements.md` | 验收标准、口径（标准档、重型档） |
| `interaction.md`、`visual.md` | 页面状态、视觉验收点（A 类项目，路线经过时） |
| `architecture.md` | 只读对账计划、migration 计划（标准档、重型档） |
| `tasks.md` | 各任务验证命令（标准档、重型档） |
| `route.md` 的“快速档说明” | 快速档的验收标准与验证命令，替代 `requirements.md`、`tasks.md`；「文档期清单」一行写明人是否同意用清单代替 harness |
| 代码 diff | 被测对象 |

## 产出

| 文件 | 模板 |
|---|---|
| `.sdlc/specs/<taskId>/test-plan.md` | [templates/test-plan.md](templates/test-plan.md) |
| `.sdlc/specs/<taskId>/runs/<环节>-<序号>.md` | 格式与脱敏见编排 [subagents.md](../orchestrator/reference/subagents.md) §4 |
| 交回 | 按 subagents §5 模板交回主对话；修复了问题（如修正测试代码）时必填防再犯手段。不直接问人 |

## 完成标准

- 标准档、重型档，以及未命中 §1 的快速档：每条验收标准至少一条用例，并有结果
- 验证顺序正确；失败步骤之后的步骤未执行并标明
- 标准档、重型档命中业务数据影响时有对账结论与问题清单，且声明“未改删数据”。快速档已命中 verify-order §1 时，不要求对账结论，也不要求用例结果；完成标准是已退回重判，且结构链、对账、harness、P1、安全冒烟都未执行。不要求先写上「已退回」
- A 类项目改到界面时有截图验收结果

## 交给

编排 Agent（CP-05）；通过后交审查与发布 Agent。
