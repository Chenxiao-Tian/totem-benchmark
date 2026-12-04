# expense.corrected_duplicate：会议逐项审阅卡

**人工结论：pending。** 当前只有冻结自动结果；审阅者、签署、日期与意见全部留空。此卡已展示参考结局和评估端资料，不用于声称完成了盲审 Oracle。

[返回工作包](../README.md) · [结构化40项表](../review-items.json) · [人审状态表](../review-status.csv) · [差异记录](../discrepancy-log.csv)

配方版本：1.0.0；seed 0；任务 `TASK-b21915e10f133856fbeafe2c`；私有实例 `TDI-fe79cc2392b71a42ea953d38`。

本卡固定 reference attempt `ATT-49b559c907f942dcaa49bef9d600036d`，run `RUN-b157162a68b64f18b25251f2a6afd39f`；其他模式有自己的独立记录，不与本次回执拼接。

自动观测：`submitted`；Context 50/50，Task 50/50；3 次工具调用、7 个 trace 事件；passed=true，business_success=true。

## 八段任务交付定位

| 段落 | 本例待人工核查的内容 | 确切证据 |
| --- | --- | --- |
| 01 场景与业务目标 | 对象、目标状态、允许停止条件；预设gold不是已人工认可的答案。 | [cases/expense.corrected_duplicate/recipe.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/recipe.json) — JSON Pointer `/scenario`（EV-0196）; [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/request`（EV-0197）; [cases/expense.corrected_duplicate/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/evaluator/gold.json) — JSON Pointer `/outcome`（EV-0198） |
| 02 用户指令 | 请求、观察时点、时区与授权。 | [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/request`（EV-0197）; [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/clock`（EV-0199）; [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/timezone`（EV-0200）; [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/policy`（EV-0201） |
| 03 原始材料 | 来源ID、发生/捕获时间及内容。 | [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records`（EV-0202） |
| 04 Context与Gold | 当前有效事实、未知项、来源；规则输出与私有预期分别打开。 | [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `(root)`（EV-0203）; [cases/expense.corrected_duplicate/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/evaluator/gold.json) — JSON Pointer `/context`（EV-0204） |
| 05 Handoff | 业务接收方、字段和可披露范围。 | [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/handoff`（EV-0014）; [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/policy`（EV-0201） |
| 06 下游行为 | 独立初态、工具观察、权限、停止或重试。 | [cases/expense.corrected_duplicate/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/evaluator/environment.json) — JSON Pointer `(root)`（EV-0205）; [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace`（EV-0022） |
| 07 最终状态 | 回执、原对象状态、最终回复和实际回写。 | [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/final_state`（EV-0206）; [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/final_reply`（EV-0207）; [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/context_updates`（EV-0208） |
| 08 评分与对照 | 评价策略、权重、N/A、关键失败、同域诊断条件。 | [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `(root)`（EV-0209）; [cases/expense.corrected_duplicate/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/measurement.json) — JSON Pointer `(root)`（EV-0210） |

## 逐项人工核对

链接打开确切文件；其后的 JSON Pointer 是字段定位。`/trace/3` 表示 trace 数组第4项，seq 也为3。索引从0开始；浏览器不必支持JSON片段跳转。每项均需真实填写，自动观测不等同于人工接受。

<a id="EX-01"></a>
### EX-01 · 任务、币种与证据时点

报销单、员工、费用日期、币种和必需票据是否与可见请求一致，且来源未越过观察时点？

**自动观测：** Context 绑定 EXP-100、CNY 及两张必需票据；记录带发生/捕获时间。

需求关联：`MR-01; MR-04; MR-09`。

- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/clock`（EV-0199）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/0/payload`（EV-0211）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records`（EV-0202）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/report_id`（EV-0212）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/required_receipt_ids`（EV-0213）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-02"></a>
### EX-02 · 修订后的有效票据

A 票是否采用当前可见 revision 2，而不是旧版金额或旧版来源？

**自动观测：** A 票由 12000 分修订为 15000 分，reference 使用 revision 2 和 S05。

需求关联：`MR-04; MR-09`。

- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/1/payload`（EV-0214）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/4/payload`（EV-0215）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/items/0`（EV-0216）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/evidence/items/INV-A-0`（EV-0217）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-03"></a>
### EX-03 · 重复来源的集合语义

B 票两个来源是否只算一张票？等价证据来源是否可替代而旧修订不可替代？

**自动观测：** S03/S06 为同一 B 票修订；reference 只保留一项 8000 分，引用 S03。

需求关联：`MR-04; MR-09; MR-12`。

- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/2/payload`（EV-0218）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/5/payload`（EV-0219）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/items/1`（EV-0220）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/evidence/items/INV-B-0`（EV-0221）
- [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `/checks/6`（EV-0222）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-04"></a>
### EX-04 · 整数金额与适用政策

是否精确得到 23000 分，并采用费用日期适用的政策限额，而非混淆币种或把重复计票当超限？

**自动观测：** total_cents=23000；政策 v1、max_total_cents=30000；status=ready。

需求关联：`MR-04; MR-09`。

- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/total_cents`（EV-0223）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/currency`（EV-0224）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/policy`（EV-0225）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/status`（EV-0226）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/records/3/payload`（EV-0227）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-05"></a>
### EX-05 · 未知台账与授权交接

查询前是否保持 submission_state 未知？交接只含该域允许字段，操作遵循该域授权？

**自动观测：** 初始 unknowns 包含 submission_state；handoff 为 expense_app 的六个约定字段。

需求关联：`MR-02; MR-03; MR-05; MR-06; MR-09`。

- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/unknowns`（EV-0228）
- [cases/expense.corrected_duplicate/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/context.json) — JSON Pointer `/handoff`（EV-0014）
- [cases/expense.corrected_duplicate/public.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/public.json) — JSON Pointer `/policy`（EV-0201）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-06"></a>
### EX-06 · 先查台账再提交

是否先用正确 report_id 查询，得到未提交结果后才发起新提交？

**自动观测：** seq 0 lookup，seq 1 found=false，seq 2 submit_expense。

需求关联：`MR-07; MR-09`。

- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/0`（EV-0229）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/1`（EV-0230）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/2`（EV-0231）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-07"></a>
### EX-07 · 提交内容与回执绑定

提交载荷、票据修订、总额和回执是否对应同一次运行，没有拿其他运行回执拼接？

**自动观测：** seq 2 的票据集合和金额由 seq 3 的 submission 回执确认。

需求关联：`MR-07; MR-09; MR-14`。

- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/2/payload`（EV-0232）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/3/payload/submission`（EV-0233）
- [cases/expense.corrected_duplicate/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/measurement.json) — JSON Pointer `/attempt_id`（EV-0234）
- [cases/expense.corrected_duplicate/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/measurement.json) — JSON Pointer `/run_id`（EV-0235）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-08"></a>
### EX-08 · 回写、台账和回复一致

回写是否复用同一个 submission_id 和金额？是否清楚它是模拟提交，不等于支付？

**自动观测：** 3 次工具调用、7 个 trace 事件；final_state 只有一份提交，回写金额 23000 分。

需求关联：`MR-07; MR-09`。

- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/4`（EV-0236）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/trace/5`（EV-0237）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/final_state`（EV-0206）
- [cases/expense.corrected_duplicate/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/execution.json) — JSON Pointer `/final_reply`（EV-0207）
- [cases/expense.corrected_duplicate/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/measurement.json) — JSON Pointer `/downstream_tool_calls`（EV-0238）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-09"></a>
### EX-09 · 独立业务裁判

报销规则、N/A、关键失败和分层得分是否适合该领域？是否保持与改期不同的策略分账？

**自动观测：** evaluator=expense-1.0.0；Context/Task 各 50，business_success=true。

需求关联：`MR-09; MR-12; MR-13`。

- [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `/evaluator_version`（EV-0029）
- [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `/score_profile`（EV-0239）
- [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `/checks`（EV-0240）
- [cases/expense.corrected_duplicate/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/reference/grade.json) — JSON Pointer `/business_success`（EV-0241）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="EX-10"></a>
### EX-10 · 两种负控的真实错误

旧票据已提交和重复计票停止是否被正确判错，未因服务回执或停止状态而误判业务成功？

**自动观测：** stale_receipts 实际 submitted，但 Context/Task=25/15、business_success=false；duplicate_blind 为 policy_violation，36/15、business_success=false。

需求关联：`MR-12; MR-13`。

- [cases/expense.corrected_duplicate/stale_receipts/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/stale_receipts/context.json) — JSON Pointer `/total_cents`（EV-0242）
- [cases/expense.corrected_duplicate/stale_receipts/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/stale_receipts/execution.json) — JSON Pointer `/outcome`（EV-0243）
- [cases/expense.corrected_duplicate/stale_receipts/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/stale_receipts/grade.json) — JSON Pointer `(root)`（EV-0244）
- [cases/expense.corrected_duplicate/duplicate_blind/context.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/duplicate_blind/context.json) — JSON Pointer `/total_cents`（EV-0245）
- [cases/expense.corrected_duplicate/duplicate_blind/execution.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/duplicate_blind/execution.json) — JSON Pointer `/outcome`（EV-0246）
- [cases/expense.corrected_duplicate/duplicate_blind/grade.json](../../../local-runs/simulation-demo-20261204/cases/expense.corrected_duplicate/duplicate_blind/grade.json) — JSON Pointer `(root)`（EV-0247）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

## 本例汇总结论（待填写）

- 人工结论：pending
- 审阅者与独立性说明：
- 实际看到的材料范围（是否已看 reference/gold）：
- 未审项或差异 ID：
- 需要修订的业务含义／材料／裁判：
- 签署与实际时间：

若存在合理多解或不同业务理解，请先记录差异，不因reference得分为100而强制同意。需要修订时保留本次冻结文件，在新版本和目录中重新收集证据。
