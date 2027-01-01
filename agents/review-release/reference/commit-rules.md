# 提交前 Rules 检测（CP-06 步骤 0）

> 来源：`docs/commit-rules-audit.md` v1.0、`.cursor/skills/sdlc-review` 步骤 0（基准 `8faa9c7`）
> 目的：不新增规范正文，在 **每次 commit 前** 激活项目已有的 `.cursor/rules` 与 `scripts/check-*.mjs` guard；§5、§6 是审查与发布自带的两项提交前检查

## 1. 命令约定

业务项目在 `package.json` 注册（名称固定，便于引用）：

```bash
pnpm guard:sdlc-commit-rules
# 或 npm run guard:sdlc-commit-rules
```

| 终端结果 | 含义 |
|----------|------|
| `RESULT: PASS` | 可进入 Bugbot；`applicable_rules` 须写入 Bugbot Custom Instructions |
| `RESULT: FAIL` | 先修 `diff_scoped_violations` 或 guard 失败，**禁止 commit**；修完后重跑本命令再进 Bugbot |

若本轮刚跑过 `test:harness:ci` 且 L4 已全部绿，本 guard 仍会按 diff **补跑**必要 guard 与 diff 规则扫描（见脚本输出 `guards_to_run`）。

**参考实现：** [templates/check-sdlc-commit-rules.example.mjs](../../../templates/check-sdlc-commit-rules.example.mjs)。项目甲的版本更完整，第 3 步与判档脚本一起回灌模板。

未接入的项目：按 §4 接入后再强制本步骤；编排开工检查发现规则引用了本命令而项目中没有时，先报告。

## 2. 检测内容（不重写规范）

1. **解析** `.cursor/rules/*.mdc`（`alwaysApply` + `globs`）→ 按本次 diff 输出 `applicable_rules`
2. **Diff 静态扫描**（与已有 Rule 对齐，项目可增删项），例如：
   - 列表表：禁止 `table-fixed` / `colgroup`
   - Client/Server：`"use client"` 禁止运行时 DB 连接 import
   - 通用：新增行禁止 `console.log`
3. **已有 guard**（按 diff 触发，映射到项目 `scripts/check-*.mjs`），例如：mock 隔离、client-server-boundary、page-size-literal、migration journal

完整 lint / 单测 / Harness L4 仍在 **CP-05 的 `test:harness:ci`**；本命令是 **CP-06 专用补门**，避免只跑 Bugbot 却未激活 Rules。

## 3. 与 Harness / Bugbot 的分工

| 环节 | 职责 |
|------|------|
| `test:harness:ci`（CP-05） | 客观门禁：测试、lint、全量 guard |
| `guard:sdlc-commit-rules`（CP-06） | 按 diff 激活 Rule 清单 + diff 静态项 + 必要 guard 子集 |
| Bugbot（CP-06） | 语义 Review；Instructions **必须包含 applicable_rules** |

## 4. 业务项目接入清单

- [ ] 从模板复制并改为 `scripts/check-sdlc-commit-rules.mjs`
- [ ] 在 `package.json` 增加 `guard:sdlc-commit-rules`
- [ ] 项目 `docs/qa/` 增加一页索引（链到 `.cursor/rules` 与专项 docs），文件名建议 `sdlc-commit-rules.md`
- [ ] `AGENTS.md` 执行表增加 CP-06 一行

## 5. 提交规模

单次 diff 过大时审查覆盖不全，因此设上限。行数按增加加删除计；锁文件、生成产物可不计，须在审查结论里写明排除了哪些。

| 范围 | 默认上限 | 统计 |
|---|---|---|
| 单次 commit | 200 行 | 按本轮审查的范围统计：新文件先 `git add -N <文件>`，再 `git diff HEAD --shortstat -- <本 commit 的文件>`；排除项用 `':!<路径>'` 写进命令 |
| 单个 PR | 400 行 | `git diff --shortstat origin/<集成分支>...HEAD -- ':!<排除路径>'`（与 pr-review §7 同一基准；无排除项时省略 `--` 及其后） |

- 项目可在 `AGENTS.md` § CP 判断扩展改上限；未写则用默认值
- 设计拆分时按上限估算，留出审查修复的余量
- 超过时先拆分，方法见 `web-git-commit-standard` 的拆分提交工作流（资产库技术栈层，同 code-review §5.4；第 2b 步入库后改指向入库后的提交规范）
- 确实拆不开的（例如一条规则必须多文件同步改），注明行数和理由。级别：写明行数与理由记 Medium，由人决定；未写明记 High。commit 写进 CP-06 步骤 1「具体问题」；PR 写进 pr-review §5 结论与保留项

## 6. 记录文件敏感信息检查

| 项 | 内容 |
|---|---|
| 范围 | 本次 diff 涉及的 `.sdlc/specs/<taskId>/runs/`、`.sdlc/ops-log.md`、`docs/incidents/`、`.sdlc/decisions.md`、`.sdlc/lessons.md`，以及 `.sdlc/specs/<taskId>/` 下的交接文件 |
| 查什么 | 范围内文件的全文（不只本次新增行）里的连接串、token、密码、cookie、账号、私钥或 pem 路径、主机地址、卡号；只允许写环境名或变量名（存放地图 §4.3） |
| 怎么查 | 有 guard 时由 `guard:sdlc-commit-rules` 扫描；未接入前由审查与发布 Agent 逐文件查看，并把范围写进 Bugbot Custom Instructions |
| 命中 | 不提交，退回写入方改成环境名或变量名；写入方是已结束的子 Agent 时不退回，由编排改，改完交回本 Agent 再查一遍（编排 [subagents.md](../../orchestrator/reference/subagents.md) §3）；审查结论只写文件和行号，不复写原值 |
