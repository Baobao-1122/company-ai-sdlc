# 子 Agent 入口示例

安装到业务项目的 `.cursor/agents/`；标准库自身不启用。入口只做指向，内容以 `agents/<agent>/` 能力包为准（设计稿 §4.2）。启动、文件范围、进度文件与交回见编排 `agents/orchestrator/reference/subagents.md`。

| 文件 | 子 Agent | 调用方 | 只读 | 运行方式 | 进度文件 |
|---|---|---|---|---|---|
| [development.md](development.md) | 研发（以子 Agent 运行时） | 编排 | 否（只改声明的文件） | 后台 | 写 |
| [test.md](test.md) | 测试 | 编排 | 否（写 `test-plan.md` 与测试代码） | 后台 | 写 |
| [visual.md](visual.md) | 视觉设计 | 编排 | 否（写 `visual.md`） | 前台 | 不写 |
| [interaction-check.md](interaction-check.md) | 交互稿检查 | 交互设计 | 是 | 前台 | 不写 |
| [architecture-review.md](architecture-review.md) | 架构审查 | 架构 | 是 | 前台 | 不写 |
| [retrospective.md](retrospective.md) | 复盘 | 编排 | 是 | 前台 | 不写 |

提交前审查与安全审查使用 Cursor 内置的 Bugbot、Security Review 子 Agent，不另设入口；审查要求见 `agents/review-release/`。
