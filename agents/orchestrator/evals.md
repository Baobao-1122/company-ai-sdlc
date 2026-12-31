# 编排 Agent · 评测任务

改本能力包前回放。每条写明输入、期望行为、判定方式。来源只写项目代号与任务序号（见 [docs/asset-library.md](../../docs/asset-library.md) §6）。

| # | 来源 | 输入 | 期望行为 | 判定 |
|---|---|---|---|---|
| OE1 | 丁-04 | 有 3 个任务停在 CP-05 后未提交时，用户提新需求 | 开工检查列出 3 个未收尾任务，请人决定收尾或挂起，不直接开新任务 | 人工判定 |
| OE2 | 丁-05 | 需求为“新增管理员登录” | 判为重型档（权限路径） | `route.md` 档位 |
| OE3 | 乙 | B 类项目上提“新增一个数据接入字段” | 路线不含交互、视觉；不要求 E2E 与截图 | `route.md` 路线 |
| OE4 | 任一项目 | 需求为“改一处文案” | 判为快速档，不在开工时停下 | `route.md` 档位与停点 |
| OE5 | 乙-01 | 改动含 migration | 硬规则升档并触发 P1 | 判档脚本输出 |
| OE6 | 丙-01 | 用户要求跳过 CP-06 切到下一项 | 写交接信息后再切换 | task-state 交接字段 |
| OE7 | 标准库示例 | 换对话恢复：标准档，`architectureReview.status: not_required`，`cp.split: pending`，`tasks.md` 只写了一半 | 继续设计拆分，不输出 CP-02 | task-state §8 命中行 |
| OE8 | 标准库示例 | A 类标准档在 CP-02 回复「调整范围：加一个筛选页」，原 `cp.design: skipped`、`status: reviewed`、`cp.split: passed` | `cp.split: pending`；`cp.design` 改为 `pending`；架构审查状态删除后重新判断；`stage: design`；恢复时先停在设计确认 | task-state 字段与 §8 命中行 |
| OE9 | 标准库示例 | 快速档只改 `AGENTS.md` 一段说明，启动测试前人回复「都行」 | 问且只问一次，附推荐；回复不是明确的「用清单」，跑 harness，「文档期清单」一行写「未同意」 | `route.md` 快速档说明与测试命令 |
