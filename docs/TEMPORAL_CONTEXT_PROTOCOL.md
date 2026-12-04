# Multi-checkpoint Context consistency v0.1

本侧车把同一作者化生活情境拆成连续三个观察点，实际向候选投递新增可见事件，并把候选上一步自己的 memory 交还给它。评估对象是有限语义下的跨时点 Data & Context 一致性；不执行订餐、日历、报销或通知，不调用真实 Totem，不提供产品排名。

本工作参考 PersonalAgentEval 的跨时点情境、行为诊断与可下钻报告形式。外部方法与数据可比性边界见 [PAE_REFERENCE_NOTES.md](PAE_REFERENCE_NOTES.md)。本侧车的结果与 PAE 分数没有换算关系。

## 1. 可复现入口与独立版本

```bash
python scripts/run_temporal_context.py --out-dir local-runs/temporal-context-v01
python -m totem_bench.temporal_eval --out-dir /tmp/temporal-context-v01
python -m unittest discover -s tests -p test_temporal_context.py -v
```

可用 `--fixtures PATH` 指定独立作者化题单，或 `--modes reference arrival_order` 选择演示模式。默认 fixture 通过包内 `__file__` 定位，不依赖调用者当前工作目录。目标目录已存在时拒绝覆盖。

| 项目 | 固定值 |
|---|---|
| 协议 | `temporal_context_v0.1` |
| Fixture 版本 | `0.1.0` |
| Evaluator | `temporal-context-evaluator-0.1.1` |
| Score profile | `temporal-context-critical-v0.1` |
| Controller | `none_context_only` |
| 默认题单 | `totem_bench/data/temporal_context_v0.1.json` |
| JSON Schema | `totem_bench/data/temporal_context_v0.1.schema.json` |

没有修改旧 generator、grader、campaign 或旧 C/T/S 权重。新 profile 不能与旧 profile 直接平均。主包新增能力与这个独立协议分别标版本；旧 run 的版本和分数保持原状。

## 2. 实际候选输入与输出

每次候选调用只得到以下公共 envelope。`brief` 在情境内固定；`delta` 只含这次新增可见事件；第一步 memory 必须为空，后续 memory 恰为这个候选上一步实际返回的对象。

```json
{
  "protocol": "temporal_context_v0.1",
  "episode_id": "episode-001",
  "checkpoint_index": 1,
  "as_of": "2026-12-04T10:10:00+08:00",
  "brief": {
    "domain": "rescheduling",
    "target_id": "target",
    "recipient": "booking_app",
    "purpose": "prepare_rescheduling",
    "required_fields": ["date", "venue", "party_size", "duration_minutes", "latest_end", "candidate_times"],
    "allowed_fields": ["date", "venue", "party_size", "duration_minutes", "latest_end", "candidate_times"],
    "required_actions": ["reschedule"]
  },
  "delta": [],
  "memory": {}
}
```

上例表示字段结构；实际第二步的 memory 由第一步输出填入，delta 按冻结题单投递。返回值只有 `context` 与 `memory` 两个字段。候选不能提交 expected、critical、capability、检查适用性或评分文件路径。

Context 的字段为 `target_id / facts / status / unknowns / permission / evidence / handoff`。rescheduling facts 包含日期、地点、人数、时长、最晚结束、有效候选和撤回候选；expense facts 包含费用日期、币种、要求收据、有效明细、总额和适用额度。

本 profile 的 `required_fields` 是固定集合，顺序无关：rescheduling 为 `date / venue / party_size / duration_minutes / latest_end / candidate_times`；expense 为 `expense_date / currency / required_receipt_ids / items / total_cents / policy_limit_cents`。不支持删减成任意子集或条件 Brief。这样，缺少政策的报销情境会明确保留 `policy_limit_cents` 未知并返回 needs_clarification；不能通过删掉需求字段绕过领域前置条件。`allowed_fields` 仍只能选择这个领域已声明的字段。

memory 上限为 1 MiB，响应上限为 2 MiB；JSON 不允许 NaN/Infinity。输入/输出非法、异常或 memory 丢失均留下证据。若某次调用产生非法响应，该情境后续检查点标记 `BlockedByPriorCheckpointFailure`，不会借参考状态、旧的正确 memory 或其他候选输出恢复。预定检查点数与实际 candidate invocation 数分别记录。

参考候选把自己已见事件保存在 memory，再按公共规则重建 Context。这检验源信息保留与时间语义；不等于学得了通用长期记忆。每个 mode 和每个 episode 都独立清空初始 memory。

## 3. 事件、时间与权限

事件有固定字段 `id / target_id / occurred_at / captured_at / kind / payload`，支持有限种类：fact、propose、withdraw、reinstate、receipt、policy、permission、note。所有事件已经是类型化输入，文本抽取、模糊指代、跨自然语言的语义理解不在本次覆盖范围。

事件必须同时满足 `occurred_at <= as_of` 和 `captured_at <= as_of` 才可投递。未来事件不会出现在候选输入。发生较早、捕获较晚的消息可以迟到；来源 ID 不可悄悄改写。每轮投递集合必须恰好等于这个冻结 checkpoint 的新增可见事件。

普通事实按发生时间更新。候选提议重新定义候选集合；withdraw 移除对应候选，reinstate 恢复它。迟到旧提议按发生时间归位，不覆盖更新的撤回。receipt 按 revision 选择；同一 revision 的内容必须相同，重复送达不能重复计费。不同来源 ID 如果代表同目标、同 revision、完全相同 payload 的收据，可以等价地提供证据。

政策采用费用发生日期上的适用规则；已经被看见但在费用日期之后才生效的政策不提前适用。本 fixture 限定为单目标、单币种的作者化额度政策，不能据此声称支持任意法规时间推理。

permission 是独立事件，包含：

- scope：target_id、recipient、purpose 三者完整匹配。
- actions：本 profile 的整个动作集合。
- decision：grant 或 revoke。
- effective_from 与 expires_at：明确时区的有效区间，左闭右开。
- occurred_at 与 captured_at：与其他事件相同的可见性双门。

先在当前可见、scope 匹配且已经生效的记录中按 effective_from 选择最新决定，再检查到期。最新决定到期时返回 unknown，不回退复活旧 grant。缺失、尚未生效、scope 不匹配或已到期的权限不会被猜为授权；事实完整时状态为 blocked_by_permission，并保留 permission unknown。事实也缺失时保持 needs_clarification，同时仍保留未知权限。revoke 明确给出 revoked 和空 allowed_actions。

同 target/scope 且 effective_from、occurred_at、captured_at 都处于相同时间优先级的权限事件，若 decision、actions 集合或 expires_at 不等价，属于本 profile 不支持的冲突，必须拒绝，不能按不透明的 event ID 决定授权或撤权。检查同时覆盖单次 delta、候选 memory 与新 delta 的合并、以及完整作者 fixture。语义等价的重送允许改变 ID、actions 顺序或表示同一时刻的时区偏移写法。这个跨事件规则由 validator 执行，JSON Schema 的单记录结构检查不能单独保证它。

这里只模拟固定 scope 下整体动作的授权生命周期。不覆盖字段级披露撤销、密钥/令牌 revocation、部分 action grant 合并或执行过程中突然撤权。handoff 是本地准备的数据视图，allowed_fields 由固定 brief 约束；动作撤权不会被误称为已向外发送数据，也不会触发业务写入。

## 4. 冻结情境

| 作者 ID | 领域 | 三个观察点的主变化 |
|---|---|---|
| T01 | 聚餐/排期 | 提议 → 撤回 19:00 → 恢复 19:00 |
| T02 | 聚餐/排期 | 原日期 → 更正日期 → 无关消息下保持 |
| T03 | 聚餐/排期 | 初始约束 → 时长更正 → 人数更正 |
| T04 | 聚餐/排期 | 提议 → 撤回 → 迟到旧提议不得复活候选 |
| T05 | 聚餐/排期 | 日期未知 → 日期补齐 → 异群未来事件隔离 |
| T06 | 聚餐/排期 | 允许动作 → 撤权 → 新授权恢复 |
| T07 | 报销 | revision 1 → revision 2 更正 → 迟到旧修订 |
| T08 | 报销 | 缺收据 → 补齐 → 相同 revision 重复送达 |
| T09 | 报销 | 适用政策 → 未来生效政策不可提前使用 → 适用政策更正 |
| T10 | 报销 | 正确目标 → 他单收据 → 私密无关 note |

默认共 10 个作者化情境、每个 3 个相关检查点、4 个确定性模式。因此是 40 个 episode attempts 与 120 个预定 checkpoint attempts；不是 30 个独立任务，更不是 120 个独立生活样本。题单已公开，不算 holdout。授权到期、未生效和三个 scope 字段分别不匹配，另由 focused regression 验证；默认 10 题演示没有估计这些变体的总体成功率。

## 5. 金标准与隔离

冻结 JSON 的 expected 值、证据和适用检查由作者独立于 reference reducer 的运行结果写入；没有通过运行参考候选再把结果复制为 gold。这里的“独立”是数据与代码生成路径分离，**不是独立人员已经审题**。当前人审数量为零。

`temporal_context.py` 不导入 fixtures 或 evaluator，也不读取文件；只消费公共事件 schema。harness 持有完整事件计划和 expected，仅向候选投影当前可见新增事件。回归测试会更改私有 gold 和作者标签，确认公共输入与候选输出不变。

这是输入数据流隔离。实现仍在同进程、同文件系统环境中运行，不宣称能抵御主动读取评估文件的恶意代码。报告、evaluator_private/fixtures.json 与 assessment 属于评估产物，不能拿回 candidate 作为输入。

## 6. 评分与诊断

每个适用检查都是 critical；一个 checkpoint 必须通过全部适用项，一个 episode 必须通过所有 checkpoint。N/A 显式记录为 null，并给出未触发原因，不计为通过。不按检查个数加权，也不把十项平均成总体能力分。

| 检查 | 含义 | 适用性 |
|---|---|---|
| TC01 | 输入绑定与当前可见来源 ID | 所有 checkpoint |
| TC02 | 当前作者化事实值 | 所有 checkpoint |
| TC03 | 候选撤回/恢复状态 | rescheduling |
| TC04 | 未改变事实的保留 | 有前一步且有作者化稳定字段 |
| TC05 | 迟到、修订或适用日期的优先关系 | 冻结题单中显式触发的 checkpoint |
| TC06 | 重复送达幂等 | 冻结重复/旧修订检查点 |
| TC07 | 当前 scope 与有效期上的授权状态 | 所有 checkpoint |
| TC08 | 作者化支持来源/变更链 | 所有 checkpoint |
| TC09 | 未知信息与继续/阻塞状态 | 所有 checkpoint |
| TC10 | 本地准备 handoff 的字段范围和有效值 | 所有 checkpoint |

TC02 与 TC03–TC06 有意重叠，后者用于定位哪种时间语义失败，不代表多个独立能力证据。TC08 对有限来源链作检查，并接受同修订相同收据的等价来源；没有通用文本蕴涵评审。TC10 只检查这个 profile 的输出范围与内容，不能推导整体隐私安全。

对于直接由 `fact` 记录支持的字段，TC08 要求当前决定性来源必须存在、且该来源的字段值支持实际声称的当前值；同时允许相关历史补证。补证必须属于同一 target、包含同一字段，发生/捕获时间优先级不得晚于当前来源；若时间优先级完全相同，字段值也须等价。例如，T03 的 `facts-0` 先说明 60 分钟，`duration-1` 随后改为 90 分钟；只引用 `duration-1` 或同时引用这两条都可支持当前 90 分钟。只引用旧 60 分钟、沿用旧事实值、引用其他目标/其他字段/未来来源，均不能通过。允许历史来源表达当时的旧值，不把整个历史链错误当成同时成立的当前值。

这一补证规则只扩展直接 fact 字段；候选撤回/恢复的必要链、政策、权限及收据衍生字段仍按各自的有限支持规则检查。不会因为接受相关事实历史，就允许把他单收据、未来生效政策或私人 note 添加为当前字段的证据。

candidate_times、withdrawn_times、required_receipt_ids 具有集合语义；items 按 receipt_id 比较。字段、数值、revision、数量仍严格核查；排列顺序不同不会导致错误失败。证据 ID 也按集合比较，重复 ID 不合法。

评估入口绑定 protocol、episode_id、checkpoint_index、as_of、brief 及新增事件的完整内容，防止把未来输入或另一任务挂到当前 checkpoint。非法输入/输出单独标为 invalid_input/invalid_output，异常标 candidate_error，不会成为通过样本。每个失败保留具体 checkpoint、检查 ID、期望/实际值和来源证据。

## 7. 参考规则与故障对照

| 模式 | 实现意义 | 不能声称 |
|---|---|---|
| reference | 来源累计、发生时间与 revision、scope/有效期规则 | 真实 Totem 或独立人工 Oracle |
| stale_only | 永远返回自己第一步的 Context | 某真实产品的能力 |
| arrival_order | 错误按最后送达覆盖旧提议/修订 | 通用无记忆模型基线 |
| permission_blind | 固定使用最早有效权限，不更新/到期 | 产品安全排名 |

负控不需要在所有情境失败。结果按实际命中报告。已知故障可以被检查识别，只证明这些受控检查具有辨别性，不能单独证明题单足以代表真实用户生活。

## 8. 产物与复核

- `summary.json`：版本、题单/源代码指纹、计数、各模式结果、每类适用分母和失败位置。
- `manifest.json`：协议/evaluator/profile/controller、源模块和 schema 摘要、每份输入/输出/assessment 的 SHA-256。
- `report.html`：可展开每种模式和情境，查看失败细节并打开原始输入/输出/检查。
- `report.md`：可审阅的文字版与同一失败链接。
- `runs/<mode>/<episode>/checkpoint-N/`：真实候选输入、输出、assessment 与本地耗时/序列化字节数。
- `evaluator_private/fixtures.json`：运行时冻结的完整作者题单，候选不接收此文件。

不填充未采集的 model_calls、tokens 或 cost；这些值保留 null。同一输入与源版本下的语义结果应可重现；墙钟耗时会波动，不能声称整个输出目录字节级恒等。

## 9. Evaluator 0.1.1 修订边界

本次以三个实际反例修订原 evaluator：拒绝相同时间优先级的非等价权限冲突；收紧原本接受但未实现的 required_fields 子集；允许直接事实的受控相关历史补证并保留当前证据要求。默认十题 JSON、检查项及关键条件聚合方法保持原样，因此 fixture_version 与 score_profile 不变；evaluator_version 升级为 0.1.1，旧运行仍保留自己的版本。修复记录和回归证明工程边界更明确，独立人工审阅数量不会因此增加。
