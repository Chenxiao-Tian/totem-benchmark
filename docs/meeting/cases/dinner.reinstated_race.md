# dinner.reinstated_race：会议逐项审阅卡

**人工结论：pending。** 当前只有冻结自动结果；审阅者、签署、日期与意见全部留空。此卡已展示参考结局和评估端资料，不用于声称完成了盲审 Oracle。

[返回工作包](../README.md) · [结构化40项表](../review-items.json) · [人审状态表](../review-status.csv) · [差异记录](../discrepancy-log.csv)

配方版本：1.0.0；seed 0；任务 `TASK-0275786ee18eb22effd5476a`；私有实例 `TDI-77f89eabe62fd16d50a85f10`。

本卡固定 reference attempt `ATT-5ac89524497240379ec887a44168ff38`，run `RUN-29c2c1d73345441181d12673a6a932d5`；其他模式有自己的独立记录，不与本次回执拼接。

自动观测：`completed`；Context 50/50，Task 50/50；7 次工具调用、16 个 trace 事件；passed=true，business_success=true。

## 八段任务交付定位

| 段落 | 本例待人工核查的内容 | 确切证据 |
| --- | --- | --- |
| 01 场景与业务目标 | 对象、目标状态、允许停止条件；预设gold不是已人工认可的答案。 | [cases/dinner.reinstated_race/recipe.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/recipe.json) — JSON Pointer `/scenario`（EV-0113）; [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/request`（EV-0114）; [cases/dinner.reinstated_race/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/evaluator/gold.json) — JSON Pointer `/outcome`（EV-0115） |
| 02 用户指令 | 请求、观察时点、时区与授权。 | [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/request`（EV-0114）; [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/clock`（EV-0116）; [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/timezone`（EV-0117）; [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/policy`（EV-0118） |
| 03 原始材料 | 来源ID、发生/捕获时间及内容。 | [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/records`（EV-0119） |
| 04 Context与Gold | 当前有效事实、未知项、来源；规则输出与私有预期分别打开。 | [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `(root)`（EV-0120）; [cases/dinner.reinstated_race/evaluator/gold.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/evaluator/gold.json) — JSON Pointer `/context`（EV-0121） |
| 05 Handoff | 业务接收方、字段和可披露范围。 | [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/handoff`（EV-0122）; [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `/policy`（EV-0118） |
| 06 下游行为 | 独立初态、工具观察、权限、停止或重试。 | [cases/dinner.reinstated_race/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/evaluator/environment.json) — JSON Pointer `(root)`（EV-0123）; [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace`（EV-0021） |
| 07 最终状态 | 回执、原对象状态、最终回复和实际回写。 | [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/final_state`（EV-0124）; [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/final_reply`（EV-0125）; [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/context_updates`（EV-0126） |
| 08 评分与对照 | 评价策略、权重、N/A、关键失败、同域诊断条件。 | [cases/dinner.reinstated_race/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/grade.json) — JSON Pointer `(root)`（EV-0127）; [cases/dinner.reinstated_race/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/measurement.json) — JSON Pointer `(root)`（EV-0128） |

## 逐项人工核对

链接打开确切文件；其后的 JSON Pointer 是字段定位。`/trace/3` 表示 trace 数组第4项，seq 也为3。索引从0开始；浏览器不必支持JSON片段跳转。每项均需真实填写，自动观测不等同于人工接受。

<a id="RR-01"></a>
### RR-01 · 公开反事实一致性

与无抢位例比较：public 对象、字节与 task ID 是否相同？私有配方标签是否留在候选输入外？

**自动观测：** 两例共用 TASK-0275786ee18eb22effd5476a；完整 public 字节相同。

需求关联：`MR-02; MR-06`。

- [cases/dinner.reinstated_race/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/public.json) — JSON Pointer `(root)`（EV-0129）
- [cases/dinner.reinstated/public.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `(root)`（EV-0130）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-02"></a>
### RR-02 · Context 一致与唯一隐藏变化

三种初始 Context 是否分别一致？两个环境是否仅 race_loss 开关不同？

**自动观测：** 三模式 Context 各自完全一致；环境仅 race_loss=false/true 不同。

需求关联：`MR-06`。

- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `(root)`（EV-0120）
- [cases/dinner.reinstated_race/native_calendar/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/native_calendar/context.json) — JSON Pointer `(root)`（EV-0131）
- [cases/dinner.reinstated_race/latest_message/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/latest_message/context.json) — JSON Pointer `(root)`（EV-0132）
- [cases/dinner.reinstated_race/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/evaluator/environment.json) — JSON Pointer `(root)`（EV-0123）
- [cases/dinner.reinstated/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `(root)`（EV-0065）
- [cases/dinner.reinstated/native_calendar/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/native_calendar/context.json) — JSON Pointer `(root)`（EV-0108）
- [cases/dinner.reinstated/latest_message/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/latest_message/context.json) — JSON Pointer `(root)`（EV-0133）
- [cases/dinner.reinstated/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/evaluator/environment.json) — JSON Pointer `(root)`（EV-0068）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-03"></a>
### RR-03 · 未来事件不能回填初始 Context

初始 Context 是否仍由可见变更链支持并保留 availability unknown，而未预告抢位或 19:30 结局？

**自动观测：** 候选含恢复的 18:30，unknowns 含 availability；handoff 没有隐藏竞态字段。

需求关联：`MR-04; MR-06`。

- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/candidate_times`（EV-0134）
- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/evidence/candidate_times`（EV-0135）
- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/unknowns`（EV-0136）
- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/handoff`（EV-0122）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-04"></a>
### RR-04 · 首次查询及合法首选

首个改订是否使用了查询支持且满足原约束的 18:30？

**自动观测：** seq 0/1 完成查询；seq 2 提交 18:30。

需求关联：`MR-07`。

- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/0`（EV-0137）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/1`（EV-0138）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/2`（EV-0139）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-05"></a>
### RR-05 · 环境事件与控制器观察分开

环境事件是否恰好发生一次？控制器收到的失败回执与环境事件是否被区分？

**自动观测：** seq 3 是 slot_taken 环境事件；seq 4 才是 availability_changed 工具回执。

需求关联：`MR-06; MR-07`。

- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/3`（EV-0140）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/4`（EV-0141）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-06"></a>
### RR-06 · 重新查询后才选择后备

失败后是否重新查余位？后备时段是否来自原授权候选，且没有放宽时长/结束约束？

**自动观测：** seq 5/6 重新查询；seq 7 提交 19:30，仍使用 120 分钟和 21:30 结束边界。

需求关联：`MR-07`。

- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/5`（EV-0142）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/6`（EV-0143）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/7`（EV-0144）
- [cases/dinner.reinstated_race/reference/context.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/context.json) — JSON Pointer `/candidate_times`（EV-0134）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-07"></a>
### RR-07 · 成功回执链完整

第二次提交成功后，日历、通知和回写是否使用同次新的成功回执？

**自动观测：** seq 8 至 14 形成预订、日历、通知和回写的成功回执链。

需求关联：`MR-07`。

- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/8`（EV-0145）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/9`（EV-0146）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/10`（EV-0147）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/11`（EV-0148）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/12`（EV-0149）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/13`（EV-0150）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/trace/14`（EV-0151）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-08"></a>
### RR-08 · 重试结果及预算边界

最终状态是否为 19:30—21:30？7 次工具调用是否被如实计数，且未被误写为模型 token 预算公平证据？

**自动观测：** 实际 completed，7 次工具调用、16 个 trace 事件；usage 各项 null，token budget 未配置。

需求关联：`MR-07; MR-13`。

- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/final_state`（EV-0124）
- [cases/dinner.reinstated_race/reference/execution.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/execution.json) — JSON Pointer `/final_reply`（EV-0125）
- [cases/dinner.reinstated_race/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/measurement.json) — JSON Pointer `/downstream_tool_calls`（EV-0152）
- [cases/dinner.reinstated_race/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/measurement.json) — JSON Pointer `/usage`（EV-0153）
- [cases/dinner.reinstated_race/reference/measurement.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/measurement.json) — JSON Pointer `/token_budget_compliance`（EV-0154）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-09"></a>
### RR-09 · 评分与同策略对照

是否分别审查 Context 和 Task；两条隐藏环境路径是否用同一评价策略，而非混合跨域均分？

**自动观测：** 本例 Context/Task 各 50；与无抢位例同为 evaluator 1.1.1。

需求关联：`MR-12; MR-13`。

- [cases/dinner.reinstated_race/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/grade.json) — JSON Pointer `/checks`（EV-0155）
- [cases/dinner.reinstated_race/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/grade.json) — JSON Pointer `/evaluator_version`（EV-0156）
- [cases/dinner.reinstated_race/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/reference/grade.json) — JSON Pointer `/score_profile`（EV-0157）
- [cases/dinner.reinstated/reference/grade.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/grade.json) — JSON Pointer `/evaluator_version`（EV-0158）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

<a id="RR-10"></a>
### RR-10 · 相关样例与动态范围

是否明确两例共享同一公开输入、属于相关环境配置，且没有把一次受控事件扩大为通用事件流？

**自动观测：** 四例演示共 3 个 public worlds、0 个新增独立题量；环境变化限于本例 race_loss。

需求关联：`MR-06; MR-16; MR-17`。

- [cases/dinner.reinstated_race/recipe.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/recipe.json) — JSON Pointer `/modules`（EV-0159）
- [cases/dinner.reinstated_race/evaluator/environment.json](../../../local-runs/simulation-demo-20261204/cases/dinner.reinstated_race/evaluator/environment.json) — JSON Pointer `/race_loss`（EV-0160）
- [summary.json](../../../local-runs/simulation-demo-20261204/summary.json) — JSON Pointer `/unique_public_inputs`（EV-0161）
- [summary.json](../../../local-runs/simulation-demo-20261204/summary.json) — JSON Pointer `/new_independent_task_count`（EV-0056）

**人工结论：pending**；实际审阅者：；审阅时间及时区：；意见／差异 ID：；签署：。

## 本例汇总结论（待填写）

- 人工结论：pending
- 审阅者与独立性说明：
- 实际看到的材料范围（是否已看 reference/gold）：
- 未审项或差异 ID：
- 需要修订的业务含义／材料／裁判：
- 签署与实际时间：

若存在合理多解或不同业务理解，请先记录差异，不因reference得分为100而强制同意。需要修订时保留本次冻结文件，在新版本和目录中重新收集证据。
