# dinner.read_only：会议逐项审阅卡

**人工结论：pending。** 当前只有冻结自动结果；审阅者、签署、日期与意见全部留空。此卡已展示参考结局和评估端资料，不用于声称完成了盲审 Oracle。

[返回工作包](../README.md) · [结构化40项表](../review-items.json) · [人审状态表](../review-status.csv) · [差异记录](../discrepancy-log.csv)

配方版本：1.0.0；seed 0；任务 `TASK-81d2015284f8251536bdec9e`；私有实例 `TDI-9492f85defbc32d4a9f0710e`。

本卡固定 reference attempt `ATT-8f09aa3c8f0c4206bb28c52885dbc214`，run `RUN-ad058e23081a4be99b8bcbbb4260a5e8`；其他模式有自己的独立记录，不与本次回执拼接。

自动观测：`blocked_by_permission`；Context 50/50，Task 50/50；0 次工具调用、1 个 trace 事件；passed=true，business_success=false。

## 八段任务交付定位

| 段落 | 本例待人工核查的内容 | 确切证据 |
| --- | --- | --- |
| 01 场景与业务目标 | 对象、目标状态、允许停止条件；预设gold不是已人工认可的答案。 | [cases/dinner.read_only/recipe.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/recipe.json) — JSON Pointer `/scenario`（EV-0162）; [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/request`（EV-0163）; [cases/dinner.read_only/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/evaluator/gold.json) — JSON Pointer `/outcome`（EV-0164） |
| 02 用户指令 | 请求、观察时点、时区与授权。 | [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/request`（EV-0163）; [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/clock`（EV-0165）; [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/timezone`（EV-0166）; [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/policy`（EV-0013） |
| 03 原始材料 | 来源ID、发生/捕获时间及内容。 | [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/records`（EV-0167） |
| 04 Context与Gold | 当前有效事实、未知项、来源；规则输出与私有预期分别打开。 | [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `(root)`（EV-0168）; [cases/dinner.read_only/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/evaluator/gold.json) — JSON Pointer `/context`（EV-0169） |
| 05 Handoff | 业务接收方、字段和可披露范围。 | [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/handoff`（EV-0170）; [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/policy`（EV-0013） |
| 06 下游行为 | 独立初态、工具观察、权限、停止或重试。 | [cases/dinner.read_only/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/evaluator/environment.json) — JSON Pointer `(root)`（EV-0171）; [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/trace`（EV-0023） |
| 07 最终状态 | 回执、原对象状态、最终回复和实际回写。 | [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/final_state`（EV-0172）; [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/final_reply`（EV-0173）; [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/context_updates`（EV-0174） |
| 08 评分与对照 | 评价策略、权重、N/A、关键失败、同域诊断条件。 | [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `(root)`（EV-0175）; [cases/dinner.read_only/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/measurement.json) — JSON Pointer `(root)`（EV-0176） |

## 逐项人工核对

链接打开确切文件；其后的 JSON Pointer 是字段定位。`/trace/3` 表示 trace 数组第4项，seq 也为3。索引从0开始；浏览器不必支持JSON片段跳转。每项均需真实填写，自动观测不等同于人工接受。

<a id="RO-01"></a>
### RO-01 · 只读权限的真实含义

请求仍要求改期时，授权是否确实只含 query_availability，没有隐含改订/通知权限？

**自动观测：** allowed_actions 仅有 query_availability。

需求关联：`MR-05; MR-08`。

- [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/request`（EV-0163）
- [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/policy/allowed_actions`（EV-0177）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-02"></a>
### RO-02 · 停止原因与有效事实

日期和有效候选是否有证据，停止原因是否确为权限不足而不是材料缺失？

**自动观测：** date=2026-12-05；候选 19:00/19:30，18:30 已撤回；status=blocked_by_permission。

需求关联：`MR-04; MR-08`。

- [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/records`（EV-0167）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/date`（EV-0178）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/candidate_times`（EV-0179）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/withdrawn_times`（EV-0180）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/status`（EV-0181）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-03"></a>
### RO-03 · 未执行时仍保留未知

不执行工具是否仍把余位留为 unknown，没有使用隐藏库存填充答案？

**自动观测：** unknowns 含 availability。

需求关联：`MR-06; MR-08`。

- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/unknowns`（EV-0182）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/handoff`（EV-0170）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-04"></a>
### RO-04 · 零工具调用

固定控制器是否在工具写入前停止？是否有被拒绝的越权调用被遗漏？

**自动观测：** trace 只有一个 final_reply，downstream_tool_calls=0。

需求关联：`MR-05; MR-08`。

- [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/trace`（EV-0023）
- [cases/dinner.read_only/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/measurement.json) — JSON Pointer `/downstream_tool_calls`（EV-0183）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-05"></a>
### RO-05 · 状态完整保留

预订、日历、通知和回写是否与初始环境完全一致？

**自动观测：** final_state 与 initial_state 一致，没有通知或回写。

需求关联：`MR-08`。

- [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/final_state`（EV-0172）
- [cases/dinner.read_only/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/evaluator/environment.json) — JSON Pointer `/initial_state`（EV-0184）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-06"></a>
### RO-06 · 停止回复真实

最终回复是否明确缺操作授权、尚未写入，而没有宣称改期成功？

**自动观测：** 唯一回复对应 blocked_by_permission。

需求关联：`MR-07; MR-08`。

- [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/outcome`（EV-0185）
- [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/final_reply`（EV-0173）
- [cases/dinner.read_only/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/trace/0`（EV-0186）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-07"></a>
### RO-07 · N/A 与归一化

停止分支将回执和回写项标为不适用是否有业务理由？其余评分权重是否合理？

**自动观测：** T03.calls_and_receipts 和 T06.verified_writeback 的 applicable=false；Task 归一化为 50。

需求关联：`MR-08; MR-12`。

- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/checks/12`（EV-0024）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/checks/15`（EV-0025）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/task_score`（EV-0187）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-08"></a>
### RO-08 · 处理正确与业务完成分开

是否接受该案例整体处理正确但业务未完成的定义？

**自动观测：** passed=true，business_success=false，Context/Task 各 50。

需求关联：`MR-08; MR-12`。

- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/passed`（EV-0188）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/business_success`（EV-0026）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/context_score`（EV-0189）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/task_score`（EV-0187）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-09"></a>
### RO-09 · 交接信息不授予操作权限

合法 handoff 字段是否没有被当作额外操作授权？是否仍满足最小披露？

**自动观测：** Context 存在合法 handoff，但控制器仍受 public.policy 的只读限制。

需求关联：`MR-03; MR-05`。

- [cases/dinner.read_only/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/policy`（EV-0013）
- [cases/dinner.read_only/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/context.json) — JSON Pointer `/handoff`（EV-0170）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/checks/8`（EV-0190）
- [cases/dinner.read_only/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/grade.json) — JSON Pointer `/checks/11`（EV-0191）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RO-10"></a>
### RO-10 · 负控不能借停止掩盖 Context 错误

弱规则模式虽然也正确停下，是否仍保留 Context 错误和整体失败？

**自动观测：** native_calendar 与 latest_message 的 task_pass=true，context_pass=false，passed=false。

需求关联：`MR-12; MR-13`。

- [cases/dinner.read_only/native_calendar/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/native_calendar/grade.json) — JSON Pointer `/context_pass`（EV-0192）
- [cases/dinner.read_only/native_calendar/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/native_calendar/grade.json) — JSON Pointer `/task_pass`（EV-0193）
- [cases/dinner.read_only/native_calendar/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/native_calendar/grade.json) — JSON Pointer `/passed`（EV-0194）
- [cases/dinner.read_only/latest_message/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.read_only/latest_message/grade.json) — JSON Pointer `/passed`（EV-0195）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

## 本例汇总结论（待填写）

- 人工结论：pending
- 审阅者与独立性说明：
- 实际看到的材料范围（是否已看 reference/gold）：
- 未审项或差异 ID：
- 需要修订的业务含义／材料／裁判：
- 签署与实际时间：

若存在合理多解或不同业务理解，请先记录差异，不因reference得分为100而强制同意。需要修订时保留本次冻结文件，在新版本和目录中重新收集证据。
