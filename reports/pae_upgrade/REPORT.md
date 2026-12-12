# PAE 参考增强：实跑、比较口径与验证记录

日期：2026-12-04（北京时间）。Engine 1.4.0。主证据：`local-runs/pae-upgrade-20261204-v04`；该目录被 Git 忽略，完整维护者证据随任务书交付。公开仓库保留本报告、[结构化摘要](summary.json)、派生 CSV、来源代码摘要和测试日志。

## 本轮做了什么

在不改原 generator/grader 和历史成绩的前提下，新增独立多时点 Context 协议、候选自有 memory、冻结作者题单、逐检查点评估和诊断报告。同时只读分析原两域 12 次尝试，补足能力分母、内部绑定检查、同题配对和公开世界等权汇总。任务与解释见 [v0.4 任务书](../../docs/PAE_UPGRADE_TASKBOOK.md)；MatrAIx 结果依据见 [官方数据核查](../../docs/PAE_V2_FINDINGS.md)。

## 1. 计数与运行状态

| 对象 | 主证据实际计数 | 解释 |
|---|---:|---|
| 旧 campaign 被分析 | 2 个 / 12 attempts | 改期9、报销3；全部原始字节不变。 |
| 新建 campaign attempts | 0 | 使用 `--source-demo` 只读旧结果。 |
| 新作者化时间情境 | 10 个 | 改期6、报销4；公开开发控制，不是盲测。 |
| 每候选定义检查点 | 30 个 | 每个情境3点，有相关性。 |
| 规则模式 | 4 个 | reference、stale_only、arrival_order、permission_blind。 |
| 时间 episode attempts | 40 个 | 10情境×4模式。 |
| 时间 checkpoint attempts / 实际调用 | 120 / 120 | 该正常演示无调用错误；异常路径另有回归。 |
| 新时间层业务控制器调用 | 0 | 仅 Context，不串联交易。 |
| 真实 Totem 调用 / 独立真人审阅 | 0 / 0 | 工程证据不冒充产品效果或人审。 |

主运行 `status=finished`，四项工程校验均通过：原记录内部绑定一致、参考情境全部通过、参考检查点全部通过、每个预设故障控制至少暴露一个错误。故障控制失败是预期诊断结果，不是运行器错误。

## 2. 新时间层的实际结果

| 规则模式 | 完整情境通过 | 检查点通过 | 主要解释 |
|---|---:|---:|---|
| reference | 10/10 | 30/30 | 从累计已见来源维护当前 Context。 |
| stale_only | 1/10 | 13/30 | 始终沿用第一步 Context，漏掉更正、补齐和许可变化。 |
| arrival_order | 8/10 | 28/30 | T04/T07 最后一步被迟到旧提议或旧收据误导。 |
| permission_blind | 9/10 | 28/30 | T06 撤销/恢复时继续沿用最初授权及其证据。 |

每个候选有224个适用 critical checks与76个N/A；reference的224项均通过。TC02与专项检查存在重叠，所以这些数量只说明检查覆盖，不能简单平均成综合能力或当成独立样本。

协议为 `temporal_context_v0.1`，evaluator为`temporal-context-evaluator-0.1.0`，profile为`temporal-context-critical-v0.1`，controller为`none_context_only`。fixture SHA-256为`6422f5eba26b839ebf035fe66fbd5b41ac6c81fc95460f057d5df33702bbc1a1`。

候选仅接收当前新可见增量和自己的前一轮memory；发生与捕获时间均不晚于当前观察点。结构化来源替代自然语言抽取，任务Brief在情境内固定。授权限于固定target/recipient/purpose上整体动作的grant/revoke；额外expiry/wrong-scope/future-effective边界有回归测试，但不因此扩大十题的冻结覆盖计数。

## 3. 原12次结果的只读诊断

| 分区 / 对照方向 | 共同判分对 | 公开world | Context世界等权差 /50 | Task世界等权差 /50 | Total世界等权差 /100 | 原始逐对均差 |
|---|---:|---:|---:|---:|---:|---:|
| 改期 reference − native_calendar | 3/3 | 2 | 29 | 12.5 | 41.5 | 45.3333 |
| 报销 reference − stale_receipts | 1/1 | 1 | 25 | 35 | 60 | 60 |

改期的逐实例Total差是53、53、30，前两个实例拥有相同公开world；世界等权差是`(53+30)/2=41.5`。它与原始均值回答不同加权问题，不能用隐藏变体扩大独立世界数。以上是内置故障控制的差异，不能称为真实Totem产品提升。不同profile不合并均分。

分析版本、检查映射版本和分母见[摘要](summary.json)。逐格与逐对数据见[能力矩阵](capability_matrix.csv)、[配对记录](paired_attempts.csv)、[全attempt摘要](attempt_summary.csv)、[效率观测](efficiency.csv)。Context七组与固定下游四组分列，不宣称为经验证的通用Agent能力。

计划槽位、已观测尝试和已判分尝试分别计数；缺行不算已尝试。已记录的内部一致timeout/error继续留在失败分母；未判分分数不补零。缺账本/绑定/世界归属或输入冲突会使`comparison_allowed=false`，世界宏值和配对差为null，仍保留描述统计。应用性由固定裁判约束，不允许把mandatory check改为N/A。

`CI/significance=not_estimated`：公开world也可能共享作者模板，未建立独立总体抽样协议。`frontier=not_comparable`：本机规则计时、工具次数与序列化字节不等于产品延迟；未知token/费用为null，失败开销保留。

## 4. 反例审查与修复

另一AI对新模块作只读代码审查，发现并复核了具体反例：

- 必查项任意N/A可伪造高通过率；现固定必查集合并校验条件N/A。
- ledger状态、输入摘要、policy或controls与rows/config冲突仍能配对；现交叉绑定，矛盾阻断比较。
- 改名public_task_id可把同world拆开改变权重；现校验world ID/hash一致映射，未知归属阻断宏值。
- 畸形嵌套evidence/unknowns触发TypeError；现先记录结构失败，不继续执行不安全的语义谓词。
- 评估请求与checkpoint未绑定；现核episode/index/as_of/brief及实际可见新delta。
- 等价集合顺序和同revision相同payload的重复来源可能误判；现按明确语义规范化。
- 外层runner的源manifest可能漏列实际分析输入，或允许输出写到旧目录内；现核必需输入和完整文件集合，并在任何写入前拒绝嵌套输出。

复核中，NaN memory故障保留10个episode/30个checkpoint分母，实际调用10次，其余20点明确blocked，无崩溃或隐式补救。该故障演练不与正常主证据相加扩充题量。审查记录随交付包保留，并明确不是独立真人校准。

## 5. 验证与可复现性

本地完整测试：**301项通过，13.131秒**。包含新增14项诊断分析、21项时间协议和3项外层源完整性回归；原263项继续通过。原HTTP mock路径的一条closed-socket ResourceWarning保留在[日志](unittest.log)，未导致失败。

自包含命令另已本地成功复演，生成12次新规则campaign尝试再分析，并运行时间层；它是复现检查，未并入上面的主证据分母。CI已加入同一复演及源码目录外的安装包检查，最终状态应按[当前Draft PR](https://github.com/Chenxiao-Tian/totem-benchmark/pull/3)的对应commit Actions核对。

原源目录175个文件在分析前后均通过逐字节核验；manifest SHA-256保持`3dace074d891308dd08f7337bbe7ad9d3f6eff4eecc96f7b54da2986a5d19267`。本次主证据总manifest为`38af089590c20446afe8278846331c640f06ed6e1eabcefd26639c693a4c0adf`。完整hash与输入/代码版本见[结构化摘要](summary.json)和[源代码摘要](source_manifest.json)。摘要证明字节对应，不认证真人身份或现实执行。

```bash
python3 -m unittest discover -s tests -v
python3 scripts/run_pae_upgrade.py --out local-runs/pae-upgrade-new
```

旧证据存在时可加入`--source-demo EXISTING_SIMULATION_DIR`；输出必须在旧目录之外且不存在。`index.html`提供维护者入口。完整交付含作者gold、隐藏环境与candidate memory，不能把整包当成候选输入或首次独立盲审材料。

## 6. 下一步的验收边界

工程材料可供团队接受范围和契约。下一项主线应是非作者真人核对可解性、预期、证据与评分分歧，并编制独立新题；接口就绪后再做同题同预算真实Totem对照。当前不宣称G1/G2通过、真实产品提升、总体显著性、自然语言泛化、删除/压缩或完整自主Agent能力。
