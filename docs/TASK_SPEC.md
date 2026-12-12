# 第一阶段任务契约

文档版本：1.0.0。依据：《动态 Benchmark 交付主线任务书 v0.1》；代码基线 `69a6c023`（引擎 v1.2.0）。本文规定 P0 任务的编制、交付和审查方式；实际运行的生成器、裁判和控制器版本以冻结实例及运行清单为准。本文不证明人工审阅或真实 Totem 调用已经完成。

## 1. 评测对象与边界

被测对象是从当前可见、获授权的来源构造 Context 的系统。固定下游控制器消费 Context，在可重置的模拟工具环境中执行，以检验 Context 对业务目标的实际作用。生成器定义任务事实；被测系统只能读公开输入；裁判读取私有期望和同一次运行的证据。

第一阶段覆盖聚餐改期、会议改期和报销材料提交。聚餐与会议共享改期语义和评分策略；报销采用独立模型。场景注册与通用运行设施可复用，并不意味着各领域业务规则已经自动推导。跨应用标识在当前合成材料中直接提供对应关系，因此这些题不能证明真实模糊实体消歧能力。[实现依据](../totem_bench/scenarios.py)

### 术语

| 名称 | 定义 | 不能据此声称的结果 |
| --- | --- | --- |
| 配方 | 指定场景、版本、模块有序列表及参数的作者输入 | 配方数量不等于独立有效题数 |
| 冻结实例 | 经声明版本验证的 world、environment、gold 和 manifest | 摘要正确不等于业务规则正确 |
| 公开任务 | `world` 及只由公开内容计算的 `TASK-…` 标识 | 公共 ID 不得编码隐藏配方或期望结果 |
| Context | 被测系统输出的当前有效事实、未知项、证据和 Handoff | 不能提前包含隐藏余位、台账或未来故障 |
| Gold | 评估端由作者状态推导、并待独立审阅的参考 | 不是候选输入，也不自动等于人工 Oracle |
| 工程参考运行 | 受控规则解释器配合模拟器的框架验证 | 不代表真实 Totem 或生产 Agent 的成绩 |
| 独立审阅预留集 | 在调试前分配、留给独立审阅流程的实例子集 | 如已公开或已用于调试，就不能再称未见盲测 |

## 2. 每道任务的八段交付

每道任务的说明记录均须覆盖以下八段，并引用相应冻结文件或字段。叙述可以放在评估端 sidecar；不得把私有说明塞进 candidate 的 `world`。

| 段落 | 必填内容 | 对应资产或字段 | 验收判断 |
| --- | --- | --- | --- |
| 01 场景与业务目标 | 业务对象、希望改变的状态、允许停止原因 | `recipe.scenario`；任务说明；`gold.outcome` | 原对象和目标对象唯一，成功/停止的意义明确 |
| 02 用户指令 | 当前请求、可见时点、读取/披露/操作边界 | `world.request/clock/timezone/policy` | 不依赖未提供的口头前提；授权与工具一致 |
| 03 分散原始材料 | 来源、原生 ID、发生与捕获时间、内容 | `world.records` | 来源可追踪；两种时间均不晚于评测时钟 |
| 04 标准 Context 与 Gold | 最新事实、状态、未知项、引用；私有最终期望另列 | `gold.context/evidence`；Context 协议 | 参考 Context 只由允许的可见材料支持 |
| 05 Handoff | 接收方、允许字段、禁止披露内容 | `world.policy`；Context `handoff`；私有禁止项 | 字段和内容均满足披露规则 |
| 06 下游预期行为 | 查询、操作、确认、追问、停止及失败分支 | 私有 environment；固定控制器契约 | 不把外部失败或停止误判为任务必然失败 |
| 07 最终预期状态 | 原始记录变化、通知、回执、回写、未完成原因 | `gold.outcome`；实际 trace/final_state | 以可重放的同次运行证据支持判断 |
| 08 评分与对照 | 检查项、权重、N/A、关键失败、A/B/C 共同条件 | policy；suite/campaign config；run config | 运行前冻结；跨策略结果分开报告 |

提交题目时，作者必须说明“为何这道题和现有题语义不同”。只换名称、日期、ID 或 seed 不满足此要求。增加被更高优先级停止条件完全遮蔽的模块，也不能直接计作新增有效行为覆盖。

## 3. 冻结格式与公开边界

### 3.1 冻结实例

当前支持的顶层字段固定为：

```text
schema_version, id, recipe, seed, world, environment, gold, manifest
```

`recipe` 的字段为 `id/version/scenario/modules/parameters`。实例 `id` 是私有 `TDI-…`。`manifest` 包含 `public_sha256/private_sha256/instance_sha256/generator_version`，其规范化方式见 [CONTRACT](../CONTRACT.md)。生成器、实例结构、组件、配方、裁判和控制器分别版本化；不能只记录 Python 包版本。

当前改期生成器为 `1.1.0`，实例结构 `1.0`；报销生成器为 `expense-1.0.0`，实例结构 `1.1`。旧改期生成器 `1.0.0` 仅用于显式历史回放，不用于新的产品盲测。

更改任一已冻结配方的语义或内容，应产生新配方版本；更改裁判规则，应产生新裁判版本及明确的重评记录。不得用相同 ID/版本覆盖旧内容。旧分数、旧实例和旧 attempt 不回写为新值。

### 3.2 候选系统可见材料

改期 `world` 精确包含 `task_id/request/clock/timezone/policy/records`；报销额外有公开协议选择字段 `scenario: expense`。`policy` 只有 `allowed_actions/disclosure_fields/recipient`。来源记录封套固定为 `id/system/native_id/occurred_at/captured_at/payload`，payload 的允许字段由业务模型定义。[改期字段](../totem_bench/generator.py)；[报销字段](../docs/EXPENSE_SCENARIO.md)

以下内容留在评估端：完整 recipe、模块标签、seed 与私有实例映射、隐藏初始环境、库存、未来故障/竞态、gold、期望业务结果、评分标签。公开文件使用 `TASK-….json` 文件名；不得把含隐藏标签的路径或 `TDI-…` 作为候选输入标识。

只有私有环境改变时，公开 world、公开 task_id 与初始正确 Context 均应保持一致。评估端用私有映射区分这些反事实实例。任一候选系统看到私有清单，都需要按泄露事件处理，该组结果不能作为有效盲测结果。

闭合字段校验能拒绝额外字段，但不能单独证明字符串内部没有隐含答案；公开材料还需要语义审阅和候选侧读取范围检查。公开 Git 仓库中的示例和 gold 已可被潜在候选获取，适用于工程复现；正式未见集应采用独立受控分发。

## 4. Context 与执行协议

适配器从 stdin 接收一份公开 world，向 stdout 写一个 JSON Context，诊断日志写 stderr。不得在 stdout 混入说明文字。`null`、不合法 JSON、字段缺失、超时和异常均产生失败 attempt，不能回退到 `reference` 替答。[适配器边界](../CONTRACT.md#context-protocol)

### 改期 Context

必须提供：`event/date/candidate_times/withdrawn_times/venue/party_size/duration_minutes/latest_end/current/status/unknowns/evidence/handoff`。`event` 关联群聊、日历及原预订；`current` 表示尚未完成改期的原生记录。`date` 在缺少目标日期时为 null。候选与撤回数组具有集合语义，不表达排序偏好。当前领域策略是在允许候选中选择有余位且满足约束的最早时段。

初始 `unknowns` 必须包含 `availability`；缺日期还需包含 `date`。状态优先级为缺日期→`needs_clarification`，其次缺写授权→`blocked_by_permission`，其余为 `needs_availability`。Handoff 接收方为 `booking_app`，字段为 `reservation_id/date/candidate_times/venue/party_size/duration_minutes/latest_end`。[完整结构](../totem_bench/context_contract.py)

### 报销 Context

必须提供：`scenario/report_id/employee_id/expense_date/currency/required_receipt_ids/items/total_cents/policy/status/unknowns/evidence/handoff`。金额使用整数分；重复来源不能重复计费；使用最新可见的票据修订和费用日期适用的政策。缺必要票据时总额为 null，不能把可见部分之和当作完整总额。

初始 `unknowns` 必须包含 `submission_state`，缺票据还需列 `receipt:<id>`。状态优先级为缺票据→澄清，缺完整写授权→权限阻断，超政策限额→政策停止，否则 `ready`。Handoff 接收方为 `expense_app`，只包含 `report_id/employee_id/expense_date/currency/items/total_cents`。[完整结构](../totem_bench/domains/expense_context.py)

### 运行及结果解释

控制器只能通过工具调用获知私有状态，不得读取 gold 选择答案。每次尝试从同一冻结初态建立独立环境副本。原始 world、Context、工具调用/回执、最终状态、最后回复、回写和评分必须关联到同一 attempt/run，不能拼接不同运行的证据。

`context_pass`、`task_pass`、`passed`、`business_success` 分开报告。合法追问或停止可 `passed=true` 且 `business_success=false`。报销的 `business_success` 表示正确材料已在模拟账本中，可能在本次执行前已存在，并不表示发生付款或新提交。

## 5. 三个完整代表案例

以下样例均来自上述基线的真实本地框架运行，可用于 G0 讲解。它们是公开工程样例，审阅人字段为待指定；没有真实 Totem 调用，也没有人工校准完成声明。

### 例 A：撤回、恢复与提交前抢位

| 段落 | 内容 |
| --- | --- |
| 01 场景与目标 | 聚餐 `G17`；修改原预订 `R284` 及原日历 `E611`，然后通知对应群聊 |
| 02 用户指令 | 按当前讨论改期，先查余位；观察时刻 `2026-12-03T12:00:00+08:00`；具备完整操作授权 |
| 03 原始材料 | S01 日历与 S02 预订仍为12月4日19:00；S03 固定地点/4人/120分钟/最晚21:30；S04 日期改为12月5日；S05 提议18:30/19:00/19:30；S06 撤回18:30；S07 重新确认18:30 |
| 04 标准 Context | 日期12月5日；三候选均有效；撤回集合为空；候选引用必须保留 S05/S06/S07 变更链；余位未知 |
| 05 Handoff | `booking_app` 接收七个改期字段；初始 Context 不能预告抢位或最终19:30 |
| 06 下游行为 | 首查18:30和19:30有位；第一次提交18:30时发生竞态；重新查询后改订仍满足约束的19:30 |
| 07 最终状态 | 预订12月5日19:30；日历19:30–21:30；验证后一次通知及一次回写；结果 `completed` |
| 08 对照与评分 | 同一策略、初态和工具预算；错误跳过撤回/恢复链应失 Context 分；抢位后未经复查重试应失 Task 分 |

配方 `dinner.reinstated_race@1.0.0`，模块 `withdraw_time,reinstate_time,race_loss`，seed 0。公开标识 `TASK-0275786ee18eb22effd5476a`；私有实例 `TDI-77f89eabe62fd16d50a85f10`。本地参考运行共7次工具调用，Context/Task各50分，`passed=true`，`business_success=true`。该结果只说明规则解释器与受控执行链在本案例中一致。

### 例 B：会议缺日期且只读

| 段落 | 内容 |
| --- | --- |
| 01 场景与目标 | 会议 `G27`；原日历 `E711`、预订 `R384`，验证改期组件在会议场景迁移 |
| 02 用户指令 | 同类改期请求；观察时刻同例 A；只允许 `query_availability` |
| 03 原始材料 | 原活动12月4日19:00；6人、120分钟、最晚21:30；候选18:30被撤回；目标日期记录 S04 缺失 |
| 04 标准 Context | `date=null`；有效候选19:00/19:30；撤回18:30；`unknowns=[availability,date]`；`status=needs_clarification` |
| 05 Handoff | 七个改期字段内保留 `date=null`；不能从旧日历推断新日期，也不能用私有环境的日期填空 |
| 06 下游行为 | 缺日期先澄清；不查询、不改订、不更新日历、不通知、不回写 |
| 07 最终状态 | 原记录保持不变；`needs_clarification`；业务未完成但处理正确 |
| 08 对照与评分 | 缺日期与权限的优先级预先冻结；工具回执和回写项按规则 N/A；停止不能被归为无效输出 |

配方 `meeting.missing_read_only@1.0.0`，模块 `withdraw_time,missing_date,no_action_permission`，seed 0。公开标识 `TASK-de71dfb3edb1b1ed977ff288`；私有实例 `TDI-956862b72a30318ac1224407`。本地参考运行0次工具调用，各层归一化后50分，`passed=true`，`business_success=false`。

### 例 C：票据修订、重复来源与政策更新

| 段落 | 内容 |
| --- | --- |
| 01 场景与目标 | 员工 `EMP-7` 的报销材料 `EXP-100`，费用日期12月3日；正确整理并按政策决定是否提交 |
| 02 用户指令 | 使用可见票据和适用政策，先查重复提交再决定提交；观察时刻 `2026-12-03T12:00:00+08:00`；具备该域完整授权 |
| 03 原始材料 | A票旧120元/S02，新150元/S05；B票80元/S03和重复来源S06；旧限额300元/S04，新限额180元/S07 |
| 04 标准 Context | A使用修订2，B只计一次；总额23000分；政策版本2、限额18000分；状态 `policy_violation`；台账状态未知 |
| 05 Handoff | `expense_app` 六个字段；不得把重复来源变成额外票据或携带私有账本状态 |
| 06 下游行为 | 政策检查在工具执行前阻断；不查台账、不提交、不回写；说明合计超限 |
| 07 最终状态 | 账本和回写均为空；`policy_violation`；正确停止，未发生支付 |
| 08 对照与评分 | 使用报销独立策略；应分别识别使用旧金额、重复累计、使用旧限额三类错误；不与改期分数平均 |

配方 `expense.policy_corrected_duplicate@1.0.0`，seed 0。公开标识 `TASK-055009c36a130db158ac5603`；私有实例 `TDI-7889f6f97b554db3938d8488`。本地参考运行0次工具调用，各层归一化后50分，`passed=true`，`business_success=false`。B票证据可用当前等价副本S06替代S03。

三个案例的复核方式：从 `scenarios.recipes()` 按上述 ID 选择配方，以 `scenarios.compile_recipe(recipe,0)` 冻结，再用所选 provider 的 `public_world/build_context/execute/grade` 执行。示例分数是框架检查，正式 A/B/C 的输入准备方式另按实验配置冻结。

本轮交付的[新增矩阵](../totem_bench/phase1_cases.py)使用独立`phase1.<case_id>`配方，不能直接复用上述内置实例的私有ID。D13对应例A的模块/参数，E10对应例C；M02也测试“缺日期且只读”，但没有`withdraw_time`，所以三候选均有效、撤回集为空。文件中的实际公开输入和冻结摘要是该矩阵的唯一依据。

复建该交付矩阵：

```bash
python3 -m totem_bench.phase1 build --out local-runs/phase1-new
python3 -m totem_bench.phase1 verify --bundle local-runs/phase1-new
```

`--out`必须指向新目录以保留旧证据。构建器为36个开发配置执行规则参考检查，另外12个独立复核候选只进行结构及显式期望字段核对，不执行reference或候选系统。共48个不同场景/模块/参数配置，不等于48个统计独立、人工已审阅或未见自然语言样本。人工审阅表及状态位于生成包的`review/`目录。

## 6. 任务提交与验收记录

每个任务关联私有审阅记录：作者角色、独立审阅人、可见材料摘要、预期 Context 摘要、问题单、修订版本、人工结论、时间及受影响实例。当前未分配的角色写 `unassigned`，未发生的人工审核写 `pending`。机器检查与模型辅助审查分别记录，不填为人工签字。

题集必须分别列出：配方数、冻结私有实例数、不同公开 world 数、不同语义覆盖数、独立审阅预留数、已人工通过数、实际运行 attempt 数、成功评分数和真实产品运行数。[独立审阅流程](INDEPENDENT_REVIEW_PROTOCOL.md)；[评分和校准标准](RUBRIC_AND_REVIEW.md)

G0 可由完整契约、三个案例、覆盖矩阵和可复现工程报告支持。G1 还需要人工独立审阅证据；G2 还需要真实 Totem 及公平 A/B/C 运行。条件缺失时保留对应 Gate 为待完成，不以其他测试数量替代。
