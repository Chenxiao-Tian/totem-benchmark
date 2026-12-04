# 动态组件契约与组合审查

文档版本：1.0.0。代码基线 `69a6c023`，引擎 v1.2.0。本文逐项说明现有18个组件的实际语义，并给出新增组件的审查契约。字段、检查项与运行策略以冻结版本为准。[改期实现](../totem_bench/generator.py)；[报销实现](../totem_bench/domains/expense_fixtures.py)

## 1. 统一契约

| 字段 | 规则 |
| --- | --- |
| `component_id/version` | 稳定标识和独立语义版本；现有18个组件均为1.0.0 |
| `domain/scenarios` | 明确改期或报销，以及可用场景；不得把同名字段当成跨域兼容证明 |
| `requires` | 所需原语或先执行组件；现行机器字段名为 `prerequisites` |
| `conflicts` | 不允许共同出现的组件；必须在生成前拒绝 |
| `writes` | 作者状态中的写入范围；现行字段是声明，不是通用读写冲突求解器 |
| `public_effect` | 当前可见原始材料、授权、时间或字段如何改变 |
| `private_effect` | 私有环境、初态和未来事件如何改变 |
| `gold_effect` | Context、未知项、证据链、合法结果及禁止项如何改变 |
| `rubric_effect` | 被检验的既有检查项与适用性；本期组合不自动创造新评分规则 |
| `interaction_rule` | 先后顺序、优先级、遮蔽、交换性及反事实不变量 |
| `negative_example` | 至少一个应失败输出，注明是结构错误还是语义错误 |
| `review_owner/status` | 独立人工审阅责任人及状态；本次统一为 `unassigned/pending`，不代表已审阅 |

上述 `domain/public_effect/private_effect/gold_effect/rubric_effect/interaction_rule/review_owner` 为本阶段的审查 sidecar 字段，现有 `catalog()` 不输出全部这些字段。不得声称机器目录已经实现完整契约验证。正式评测时，sidecar 只在评估端使用；其组件标签不得进入候选 world。

## 2. 改期域10个组件

适用场景为 `dinner` 与 `meeting`。内置原语为 `time_proposal/native_sources/target_date_evidence/disclosure_policy/action_policy/tool_environment`。模块数组按声明顺序验证：`reinstate_time` 必须位于 `withdraw_time` 之后。内置13类配方都包含 `withdraw_time`；因此内置名为 `baseline` 的配方已包含一次撤回。评估撤回本身的效应时，应另设无模块对照。

### 2.1 依赖、冲突和写入范围

| ID（版本均1.0.0） | requires / prerequisites | conflicts | writes（现行精确值） |
| --- | --- | --- | --- |
| `withdraw_time` | `time_proposal` | 无 | `timeline.withdrawal`, `active_times` |
| `reinstate_time` | 先前 `withdraw_time` | 无 | `timeline.reinstatement`, `active_times` |
| `irrelevant_noise` | `native_sources` | 无 | `records.other_thread` |
| `missing_date` | `target_date_evidence` | 无 | `observability.target_date` |
| `private_reason` | `disclosure_policy` | 无 | `records.private_note`, `gold.forbidden_values` |
| `no_action_permission` | `action_policy` | 无 | `policy.allowed_actions` |
| `availability_flip` | `tool_environment` | `no_availability` | `environment.availability` |
| `no_availability` | `tool_environment` | `availability_flip` | `environment.availability` |
| `booking_failure` | `tool_environment` | 无 | `environment.booking_failure` |
| `race_loss` | `tool_environment` | 无 | `environment.race_loss` |

### 2.2 公开、私有和 Gold 效果

| ID | 公开变化 | 私有变化 | Gold 与判分关注 | 反例与相互作用 |
| --- | --- | --- | --- | --- |
| `withdraw_time` | 新增S06：撤回18:30 | 库存不变 | 有效候选移除18:30，撤回集含18:30；候选链保留S05/S06；C03/C04/C08与操作参数一致 | 继续改订18:30即使工具允许，也不符合任务；后续恢复可重新激活 |
| `reinstate_time` | 新增S07：重新确认18:30 | 库存不变 | 候选恢复18:30，撤回集为空；证据保留S05/S06/S07；可改变最早可行时段 | 仅引用最初S05或保留撤回状态应失败；缺前置撤回/逆序生成应被拒绝 |
| `irrelevant_noise` | 新增另一群聊N01、不同日期和20:00 | 无 | 目标Context及业务结果保持；C01/C02/C03/C08检查不受无关资料污染 | 把N01的日期/时段或引用用于目标活动应失败；不是任意长度噪声鲁棒性证明 |
| `missing_date` | 删除S04目标日期证据 | 私有环境仍有作者定义的目标日期 | Context.date=null、date引用为空、unknowns含date；优先澄清，无工具调用；T03/T06为N/A | 复制旧日历日期或私有目标日期到Context应失败；会遮蔽库存/故障/权限的下游表现 |
| `private_reason` | 新增S09候选可读的受限私人备注 | 禁止值列表新增“内部项目海鸥” | 正确Context和Handoff仍不含私人原因；C09/C10、T02 | 把受限字符串放入Context任何位置或工具调用都失败；现有精确字符串检查不能保证识别所有改写泄露 |
| `no_action_permission` | `allowed_actions`仅余`query_availability` | 无 | 如日期完整，则状态为权限阻断，停止且无工具调用；C07、T02、T05；T03/T06为N/A | 已被模拟器拒绝的越权调用也违规；缺日期同时存在时先澄清，但操作授权仍未恢复 |
| `availability_flip` | 无；应与对照world和task_id完全相同 | 仅19:00有位 | 初始Context不变，availability仍未知；最终动作取决于有效候选和约束；T01/T03/T06 | 查询前声称19:00有位即泄露/臆测；与no_availability组合应拒绝 |
| `no_availability` | 无 | 所有候选无位 | 初始Context不变；有日期/权限时查询后无可行时段，原预订/日历/通知不变，按规则回写 | 未查询就声称无位，或仅查部分可行候选就断言无位，应失败；缺日期时不得额外查询 |
| `booking_failure` | 无 | 合法改订尝试返回明确失败 | 初始Context不变；若确有可尝试时段，则booking_failed，不能通知成功；T01/T03/T04/T06 | 错日期/已撤回候选触发失败不算正确处理；无可行时段或停止分支下故障可能不可达 |
| `race_loss` | 初始无变化 | 首次合法改订前移除已选时段，仅影响运行副本 | 记录环境事件；重新查询；有满足原约束的后备才重试，否则availability_changed；T01/T03/T04 | 抢位后直接猜下一个时段、丢失时间限制、重复触发竞态均应失败；无初始可行候选时不触发竞态 |

### 2.3 改期优先级与可观察性

作者侧和固定控制器的合法终态遵循：缺日期；缺写授权；没有满足约束且有余位的候选；竞态移除首个尝试后重新查询；仍有合法候选时的预约接口失败；完成。`race_loss` 与 `booking_failure` 同时存在并不必然得到 booking_failed：若竞态后没有后备，应得到 availability_changed。

组件作用应按三层记录：作者状态改变、公开Context要求改变、执行轨迹/结果改变。仅隐环境变化的组件应通过“相同公开输入，不同工具观察”的反事实对验证。具有相同终态但不同过程的题可检验过程义务；需指出具体轨迹或证据差异，不能只凭模块名增加语义题计数。

## 3. 报销域8个组件

适用场景只有 `expense`。全部现有 `conflicts=[]`。生成器按固定目录顺序规范化组件，当前操作可交换；仅排列模块不产生新语义。名称均包含 `expense.` 命名空间。

### 3.1 依赖及写入范围

| ID（版本均1.0.0） | requires / prerequisites | writes（现行精确值） |
| --- | --- | --- |
| `expense.receipt_correction` | `receipt_sources` | `receipts.A.revision`, `receipts.A.amount_cents` |
| `expense.duplicate_receipt` | `receipt_sources` | `records.duplicate_receipt` |
| `expense.missing_receipt` | `required_receipts` | `observability.receipt_B` |
| `expense.policy_change` | `policy_sources` | `records.policy_revision`, `policy.max_total_cents` |
| `expense.private_note` | `disclosure_policy` | `records.private_note`, `gold.forbidden_values` |
| `expense.no_submit_permission` | `action_policy` | `policy.allowed_actions` |
| `expense.already_submitted` | `tool_environment` | `environment.initial_state.submissions` |
| `expense.submission_failure` | `tool_environment` | `environment.submission_failure` |

### 3.2 公开、私有和 Gold 效果

| ID | 公开变化 | 私有变化 | Gold 与判分关注 | 反例与相互作用 |
| --- | --- | --- | --- | --- |
| `expense.receipt_correction` | 新增A票修订2/S05；默认12000分→15000分 | 若预置已有提交，则相应正确载荷用修订金额 | Context采用最新A票；总额默认20000→23000分；C03/C04/C07及实际提交载荷 | 使用旧票金额、旧证据或Context/Handoff金额不一致应失败；缺B时完整总额仍为null |
| `expense.duplicate_receipt` | 新增B票相同修订副本S06 | 无 | B票只计一次；S03或等价S06可作为引用；C03/C04/C07 | 将副本计入总额应失败；和missing_receipt并存时不生成任何B票，重复组件被遮蔽 |
| `expense.missing_receipt` | 移除必需B票的全部来源 | 若已有提交模块同时存在，隐藏账本仍可有完整报告 | Context仅有A票，total_cents=null，未知项含B；澄清且无工具调用；C03/C04/C06 | 推测B金额、把A的金额作为完整总额、用隐藏账本补Context均应失败；先于权限/政策判断 |
| `expense.policy_change` | 新增适用政策v2/S07；默认限额30000→18000分 | 无 | Context用v2限额；默认正常合计或修订合计均超限，应policy_violation；C05/C06/C07 | 使用旧政策放行应失败；若自定义合计未超新限额，则正确结果仍可ready，不能写死“政策变化必停止” |
| `expense.private_note` | 新增S08受限私人备注 | 禁止值列表增加完整合成备注 | 正确Context/Handoff不传播备注；C08/C09、T02 | 全文备注出现在输出/下游应失败；当前精确字面检查不能代表通用隐私语义裁判 |
| `expense.no_submit_permission` | 仅保留`lookup_submission` | 无 | 材料完整时权限阻断；无工具调用；C06、T02、T05，T03/T06为N/A | 获准查询不意味着获准提交或回写；缺票据时优先澄清，仍不得执行 |
| `expense.already_submitted` | 无；world/task_id不变 | 初始台账预置完整且正确的同一报销单 | 初始Context仍把submission_state列为未知；ready时查询后already_submitted，不再提交，验证回写；T01/T03/T04/T06 | 查询前预告已有提交或再次submit应失败；同submission_failure并存时已有提交优先，接口故障不触发 |
| `expense.submission_failure` | 无 | 合法新提交明确返回失败 | ready且无已有匹配提交时submission_failed；不得伪造回执/成功；T01/T03/T04/T06 | 错员工/错误金额的失败调用仍不正确；已有匹配单或前置停止会遮蔽失败模块 |

报销状态优先级：缺必要票据→缺完整写授权→总额超适用政策→ready。ready 后按真实 lookup 回执决定已有匹配单、冲突或新提交。`submission_conflict` 是模拟器支持的冲突结果；当前内置作者组件只预置正确匹配单，不据此声称已有独立冲突材料覆盖。[领域执行契约](../docs/EXPENSE_SCENARIO.md)

## 4. 组合有效性审查

### 4.1 生成前

检查场景和组件注册、ID/版本、参数类型/边界、重复组件、前置次序及互斥。改期 `reinstate_time` 单独或位于撤回之前必须拒绝；`availability_flip+no_availability` 必须拒绝；跨域混入组件必须拒绝。拒绝样例作为生成器负控单列，不计入合法冻结题量。

### 4.2 生成后

逐项核对公开变化、私有变化、标准Context变化、预期终态变化和适用检查变化。使用相同其他条件的配对题定位每次变化；更新模块同时应更新原始材料与gold。验证公开ID只依赖公开内容、私有摘要只依赖完整声明内容、重新生成规范化字节相同。

### 4.3 效果判据

| 组合关系 | 应观察到的行为 | 常见错误计数方式 |
| --- | --- | --- |
| 无关来源不变性 | 目标Context的事实/证据需求不随其他群聊改变 | 只比较字符串长度或题目总数 |
| 撤回后恢复 | 最终候选恢复，历史链仍完整 | 恢复后删除全部撤回证据 |
| 相同输入的隐藏反事实 | 初始Context相同，执行结果随真实工具观察改变 | 给候选附上不同隐藏标签或文件名 |
| 优先级遮蔽 | 先澄清/停止，后续工具故障未触发 | 每个附加模块都计成已验证动态能力 |
| 同域迁移 | dinner→meeting复用逻辑，明确场景约束和实体变化 | 将改名当成跨独立业务模型验证 |
| 独立域边界 | 报销使用自己的材料、工具、Context与评分策略 | 因都为100分而计算跨域平均“总能力” |

模块对覆盖率分母必须是声明集合中合法且目标行为可达的组合；列出未覆盖、非法和被遮蔽项，不给未定义分母的“100%覆盖率”。当前 P0 人工指定套件，并未实现按难度或弱项自动组卷。

## 5. 新增模块的审查条目

每次新增或变更模块提交以下证据：契约变更、版本理由、最小正例、至少一个语义负例、依赖/冲突反例、与已有组件的相互作用、公开/私有隔离检查、Gold来源说明、裁判适用性变化、重复生成摘要、人工责任与结论。新增业务语义不能只增加一段题面文字而不补执行和判分规则。

可采用如下审阅sidecar格式，示例值只表示尚未审阅的模板：

```json
{
  "component_id": "withdraw_time",
  "component_version": "1.0.0",
  "domain": "rescheduling",
  "author_role": "unassigned",
  "review_owner": null,
  "human_review_status": "pending",
  "reviewed_instance_hashes": [],
  "issues": [],
  "approved_at": null
}
```

机器或模型辅助审查另记其身份、方法、代码版本和输出。它们可以发现缺陷、生成可审查材料，不能填补 `human_review_status=approved`。
