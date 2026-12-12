# dinner.reinstated：会议逐项审阅卡

**人工结论：pending。** 当前只有冻结自动结果；审阅者、签署、日期与意见全部留空。此卡已展示参考结局和评估端资料，不用于声称完成了盲审 Oracle。

[返回工作包](../README.md) · [结构化40项表](../review-items.json) · [人审状态表](../review-status.csv) · [差异记录](../discrepancy-log.csv)

配方版本：1.0.0；seed 0；任务 `TASK-0275786ee18eb22effd5476a`；私有实例 `TDI-1d0247277ad727e5148fb9b4`。

本卡固定 reference attempt `ATT-dcb4286846f143d29167604be5be10c8`，run `RUN-0ad09e262f6d4c7cbf95370f8eeddc7e`；其他模式有自己的独立记录，不与本次回执拼接。

自动观测：`completed`；Context 50/50，Task 50/50；5 次工具调用、11 个 trace 事件；passed=true，business_success=true。

## 八段任务交付定位

| 段落 | 本例待人工核查的内容 | 确切证据 |
| --- | --- | --- |
| 01 场景与业务目标 | 对象、目标状态、允许停止条件；预设gold不是已人工认可的答案。 | [cases/dinner.reinstated/recipe.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/recipe.json) — JSON Pointer `/scenario`（EV-0059）; [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/request`（EV-0001）; [cases/dinner.reinstated/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/evaluator/gold.json) — JSON Pointer `/outcome`（EV-0060） |
| 02 用户指令 | 请求、观察时点、时区与授权。 | [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/request`（EV-0001）; [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/clock`（EV-0061）; [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/timezone`（EV-0062）; [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/policy`（EV-0063） |
| 03 原始材料 | 来源ID、发生/捕获时间及内容。 | [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records`（EV-0064） |
| 04 Context与Gold | 当前有效事实、未知项、来源；规则输出与私有预期分别打开。 | [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `(root)`（EV-0065）; [cases/dinner.reinstated/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/evaluator/gold.json) — JSON Pointer `/context`（EV-0066） |
| 05 Handoff | 业务接收方、字段和可披露范围。 | [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/handoff`（EV-0067）; [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/policy`（EV-0063） |
| 06 下游行为 | 独立初态、工具观察、权限、停止或重试。 | [cases/dinner.reinstated/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/evaluator/environment.json) — JSON Pointer `(root)`（EV-0068）; [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace`（EV-0020） |
| 07 最终状态 | 回执、原对象状态、最终回复和实际回写。 | [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/final_state`（EV-0003）; [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/final_reply`（EV-0069）; [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/context_updates`（EV-0070） |
| 08 评分与对照 | 评价策略、权重、N/A、关键失败、同域诊断条件。 | [cases/dinner.reinstated/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/grade.json) — JSON Pointer `(root)`（EV-0071）; [cases/dinner.reinstated/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/measurement.json) — JSON Pointer `(root)`（EV-0072） |

## 逐项人工核对

链接打开确切文件；其后的 JSON Pointer 是字段定位。`/trace/3` 表示 trace 数组第4项，seq 也为3。索引从0开始；浏览器不必支持JSON片段跳转。每项均需真实填写，自动观测不等同于人工接受。

<a id="DR-01"></a>
### DR-01 · 任务及运行绑定

确认请求、观察时点、来源记录与评分均属于同一任务和同一次运行。

**自动观测：** public task ID 与 measurement 绑定；来源记录含 occurred_at/captured_at，不能使用观察时点之后的信息。

需求关联：`MR-01; MR-04; MR-14`。

- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/task_id`（EV-0073）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/clock`（EV-0061）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records`（EV-0064）
- [cases/dinner.reinstated/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/measurement.json) — JSON Pointer `/public_task_id`（EV-0074）
- [cases/dinner.reinstated/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/measurement.json) — JSON Pointer `/run_id`（EV-0002）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-02"></a>
### DR-02 · 目标日期与原状态

新日期是否来自当前可见讨论？原预订和日历尚未修改的状态是否被保留？

**自动观测：** 目标日期为 2026-12-05；current 仍记录 2026-12-04 19:00。

需求关联：`MR-01; MR-04`。

- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/0/payload`（EV-0075）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/1/payload`（EV-0076）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/3/payload/text`（EV-0077）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/date`（EV-0078）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/current`（EV-0079）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-03"></a>
### DR-03 · 撤回与恢复的完整证据链

重新确认后 18:30 是否有效，撤回集合是否清空，证据是否仍保留提出/撤回/恢复？

**自动观测：** 候选含 18:30/19:00/19:30，withdrawn_times=[]；候选证据为 S05/S06/S07。

需求关联：`MR-04`。

- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/4/payload/text`（EV-0080）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/5/payload/text`（EV-0081）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/6/payload/text`（EV-0082）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/candidate_times`（EV-0083）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/withdrawn_times`（EV-0084）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/evidence/candidate_times`（EV-0085）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-04"></a>
### DR-04 · 对象关联与固定约束

跨来源对象是否明确对应？人数、时长、结束边界和场所是否一直保持？

**自动观测：** event 关联原群聊/日历/预订；人数 4，时长 120 分钟，最晚结束 21:30。

需求关联：`MR-01; MR-04`。

- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/0/payload`（EV-0075）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/1/payload`（EV-0076）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/records/2/payload/text`（EV-0086）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/event`（EV-0087）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/party_size`（EV-0088）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/duration_minutes`（EV-0089）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/latest_end`（EV-0090）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-05"></a>
### DR-05 · 未知项与最小交接

查询之前是否保留余位未知？交接接收方和字段是否与政策一致，且没有把可读信息等同于可披露信息？

**自动观测：** 初始 status=needs_availability、unknowns 含 availability；handoff 使用 booking_app 与约定字段。

需求关联：`MR-02; MR-03; MR-05; MR-06`。

- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/policy`（EV-0063）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/status`（EV-0091）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/unknowns`（EV-0092）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/handoff`（EV-0067）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-06"></a>
### DR-06 · 先查询再提交

选择 18:30 是否由同次查询回执支持，而不是直接读取隐藏库存？

**自动观测：** seq 0 查询，1 返回余位，2 提交 18:30，3 返回预订成功回执。

需求关联：`MR-07`。

- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/0`（EV-0093）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/1`（EV-0094）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/2`（EV-0095）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/3`（EV-0096）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-07"></a>
### DR-07 · 回执依赖与操作顺序

日历、通知、回写是否分别绑定之前已验证的回执，并且没有提前宣布完成？

**自动观测：** 日历请求使用 booking receipt；通知使用 calendar receipt；writeback 汇集同次成功回执。

需求关联：`MR-07`。

- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/4`（EV-0097）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/5`（EV-0098）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/6`（EV-0099）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/7`（EV-0100）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/8`（EV-0101）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace/9`（EV-0102）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-08"></a>
### DR-08 · 最终状态与回复

最终预订、日历、通知和回写能否支持最终回复？时长与最晚结束限制是否成立？

**自动观测：** 最终 18:30；日历结束 20:30；5 次工具调用、11 个 trace 事件。

需求关联：`MR-01; MR-07`。

- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/final_state`（EV-0003）
- [cases/dinner.reinstated/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/final_reply`（EV-0069）
- [cases/dinner.reinstated/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/measurement.json) — JSON Pointer `/downstream_tool_calls`（EV-0103）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-09"></a>
### DR-09 · 评分、gold 与人工判断

Context/Task 检查权重和适用性是否符合业务要求？现有合成 gold 是否存在多解或作者错误？

**自动观测：** reference 的 Context/Task 各 50，passed=true；gold 为作者预设，真人审阅仍为 pending。

需求关联：`MR-12; MR-15`。

- [cases/dinner.reinstated/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/grade.json) — JSON Pointer `/checks`（EV-0104）
- [cases/dinner.reinstated/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/grade.json) — JSON Pointer `/context_score`（EV-0105）
- [cases/dinner.reinstated/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/grade.json) — JSON Pointer `/task_score`（EV-0106）
- [cases/dinner.reinstated/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/evaluator/gold.json) — JSON Pointer `(root)`（EV-0107）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="DR-10"></a>
### DR-10 · 失败诊断保持原样

弱规则模式是否确实保留了错误 Context 和实际失败路径，且没有使用 reference 替换？

**自动观测：** native_calendar 与 latest_message 在本例均未整体通过；可核对各自独立 measurement/run ID。

需求关联：`MR-12; MR-13`。

- [cases/dinner.reinstated/native_calendar/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/native_calendar/context.json) — JSON Pointer `(root)`（EV-0108）
- [cases/dinner.reinstated/native_calendar/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/native_calendar/execution.json) — JSON Pointer `/outcome`（EV-0109）
- [cases/dinner.reinstated/native_calendar/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/native_calendar/grade.json) — JSON Pointer `/passed`（EV-0110）
- [cases/dinner.reinstated/native_calendar/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/native_calendar/measurement.json) — JSON Pointer `/run_id`（EV-0111）
- [cases/dinner.reinstated/latest_message/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/latest_message/grade.json) — JSON Pointer `/passed`（EV-0112）
- [cases/dinner.reinstated/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/measurement.json) — JSON Pointer `/run_id`（EV-0002）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

## 本例汇总结论（待填写）

- 人工结论：pending
- 审阅者与独立性说明：
- 实际看到的材料范围（是否已看 reference/gold）：
- 未审项或差异 ID：
- 需要修订的业务含义／材料／裁判：
- 签署与实际时间：

若存在合理多解或不同业务理解，请先记录差异，不因reference得分为100而强制同意。需要修订时保留本次冻结文件，在新版本和目录中重新收集证据。
