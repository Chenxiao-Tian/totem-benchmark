# 共同任务与数据契约草案

契约版本：`0.1.0-draft`。样例配置：`snapshot_projection`。适用工程：Engine `1.3.0`。本文定义本次会议可以逐字段审查的 Task、Event、Fact、Brief、Permission、Output 六类对象，并明确它们与现行 `world`、Context 的关系。

**当前交付是已有冻结证据的投影视图，不是已接通的记忆内核或商家接口。** 现有 `context_v1` 仍接收原始 `world.json`；新 `input-envelope.json` 只用于审阅和后续适配设计，不能直接替代旧协议输入。契约的团队接受状态为 `false`，人工审阅为 `pending`。

## 1. 会议依据与被测边界

会议一 P11–12 允许各侧内部 schema 不同，并要求梳理输入、输出和转换；会议一 P12–13 要求用共同案例连接商家需求、内核产出和 Benchmark；会议二 05:46–07:24 要求先定义具体任务及数据基础设施，再使用同一数据底稿。这里的六类对象及精确字段名是本轮工程草案，不冒充会议已经逐字段定案。

Totem 在本项目中承担 **Data & Context 准备**：从任务时刻可见、允许读取的资料中整理当前事实、未知项、来源和可交付字段。固定下游控制器负责实际模拟工具操作；评测端负责隐藏环境、参考期望、记录和判分。下游成绩用于观察 Context 的影响，不能反过来把固定控制器能力认作 Totem 能力。

同一底稿指相同任务身份、数据版本和可核对来源，**各角色仍有不同的可见范围**。当前合成材料显式给出跨应用对象对应关系；`subject_id=null`，不据此声称实现真实用户身份解析或模糊实体消歧。

## 2. 已生成的共享样例与角色视图

生成入口为 [`scripts/build_shared_contract_sample.py`](../../scripts/build_shared_contract_sample.py)。本次目录为 `local-runs/shared-contract-20261204-v03/`，下文简称 `SHARED/`。

```bash
python3 scripts/build_shared_contract_sample.py \
  --source local-runs/simulation-demo-20261204 \
  --out local-runs/shared-contract-new
```

输出目录必须不存在。此入口读取并核对既有冻结证据，再导出样例，不重新生成 Context、不执行模拟器、不创建 campaign attempt，也不发送商家请求。

| 资产 | 内容及允许用途 |
| --- | --- |
| `dataset-manifest.json` | `dataset_id=totem-simulation-shared-worlds`，`dataset_version=20261204.1`；3 份不同公开 world 的位置与摘要 |
| `shared_public/<TASK-ID>/world.json` | 原公开输入文件，保留原字节；这是当前候选协议的输入 |
| `shared_public/<TASK-ID>/input-envelope.json` | Task、Event、Brief、Permission 的审阅投影；不含已解 Fact、gold、私有环境或配方映射 |
| `shared_public/<TASK-ID>/review-template.json` | 空白 world-only 审阅表；审阅者、答案、时间和结论尚未填写 |
| `views/kernel_requests/<TASK-ID>.json` | 数据引用、摘要及 `context_v1` 协议说明；`transport=not_called` |
| `views/consumer_inputs/<TASK-ID>.json` | 接收方、最小 `fields` 和版本/来源元数据；`delivery_status=prepared_only_not_sent` |
| `maintainer/outputs/<TASK-ID>.json` | 既有 reference 的 Context、Fact 投影、handoff、状态及支持范围；只供维护者审阅 |
| `maintainer/private-case-map.json` | 私有配置与共享任务的映射；不进入候选或商家视图 |
| `role_views.json`、`summary.json`、`HASH_MANIFEST.json` | 角色边界、实测导出数量、有限检查结果及完整性清单 |

角色边界如下。这里是文件组织和分发约定，**尚不是操作系统沙箱、身份认证或授权服务的执行保证**。

| 角色 | 可以取得 | 不作为其输入 | 当前接入状态 |
| --- | --- | --- | --- |
| 内核候选 | 原 `world.json` | 新 envelope、已解 Context/Fact、消费者输出、私有材料 | 尚未真实调用；请求描述已准备 |
| 模拟消费者 | 自身 `consumer_inputs` 中的 `fields` 和必要来源元数据 | 原始聊天/票据全集、Fact 列表、gold、私有映射 | 仅准备视图，未发送；本导出没有业务操作 |
| Benchmark 维护者 | 公开材料、视图和私有评估证据 | 不向候选泄露评估端内容 | 可核对已有模拟结果和转换 |

`public_file_sha256` 是文件原始字节的 SHA-256；`world_canonical_sha256` 是按现有规范化方式计算的对象内容摘要。两者名称、输入字节和用途不同，不应互换。各侧通过 `task_id`、`dataset_ref` 和明确的摘要类型对齐，而非取得同样多的数据。

## 3. 六类对象的最低接口

### 3.1 Task：这次要完成什么

| 字段 | 类型 | 含义与现行映射 |
| --- | --- | --- |
| `task_id` | string | 原 `world.task_id`；不编码隐藏结果或配方 |
| `domain` | string | `rescheduling` 或 `expense`；由已声明领域适配配置给出，不能从私有配方标签猜测 |
| `request` | string | 原 `world.request`，不补写答案 |
| `as_of` | 带 UTC offset 的时间字符串 | 原 `world.clock`，表示本次固定观察时点 |
| `timezone` | string | 原 `world.timezone`，与业务日期/时段解释共同使用 |
| `subject_id` | string 或 null | 当前为 null；原数据没有通用人物身份键，属于 `subject_identity_resolution` 未支持项 |

业务对象、允许终态及验收标准由[八段任务契约](../TASK_SPEC.md)和对应案例卡共同规定。不得为了补齐 Task，把私有 `gold.outcome`、最终时段或隐藏台账状态作为候选指令。

### 3.2 Event：原始记录及来源封套

每条 `events[]` 对应一条原 `world.records[]`，保留 payload，不把叙事记录自动改写成可信事实。

| 草案字段 | 现行字段 | 转换规则 |
| --- | --- | --- |
| `event_id` | `records[].id` | 一一映射；作为本任务内证据引用 ID |
| `source_system` | `records[].system` | 保留来源类型 |
| `native_id` | `records[].native_id` | 保留原生对象/记录 ID，不等同通用人物 ID |
| `occurred_at` | 同名字段 | 记录所描述事件的发生时刻 |
| `captured_at` | 同名字段 | 系统获得该记录的时刻 |
| `payload` | 同名字段 | 保留原结构和内容 |
| `valid_from/valid_to` | 无通用字段 | 均为 null；不从发生时间、捕获时间或目标活动日期推导 |
| `supersedes` | 无通用更新关系 | 当前为 null；不伪造通用替代图 |
| `temporal_relation_support` | 无通用能力 | `not_modeled` |

现有撤回、恢复、票据修订和政策版本有各自领域规则。它们不能被等同为通用 Event 有效期或冲突解决引擎。

### 3.3 Fact：输出侧的事实投影

Fact 仅位于维护者输出区，来源为**既有实际 reference Context**，不加入候选输入。此处不把 Fact 投影本身当作独立标准答案。

| 字段 | 类型 | 当前含义 |
| --- | --- | --- |
| `field` | string | 当前 Context 字段名，如 `date`、`items`、`total_cents` |
| `value` | 与原字段一致的 JSON 值 | 从已冻结 Context 复制，不重新求解 |
| `status` | `known` / `unknown` | 当前导出器仅按值是否为 null 投影；不构成新一轮语义审核 |
| `evidence_event_ids` | string[] | 改期取对应 `context.evidence`；报销身份字段取 request 证据，票据/合计取有效票据来源，政策取政策来源 |
| `assertion_type` | string | 固定为 `derived_by_local_rule`，标明由本地规则输出投影 |
| `valid_from/valid_to` | null | 通用有效期尚未建模 |

改期当前投影 `event/current/date/candidate_times/withdrawn_times/venue/party_size/duration_minutes/latest_end`。报销投影 `report_id/employee_id/expense_date/currency/items/total_cents/policy`。金额类型、数组集合语义和嵌套结构仍遵循各自现行 Context 契约。

`known` 不是置信度，也不代表独立人工认可。空数组不等于未知；例如恢复后 `withdrawn_times=[]` 可以是正确的已知状态。`availability` 和 `submission_state` 等执行前未知信息仍位于原 Context 的 `unknowns`，本次 Fact 投影没有把它们伪装成已知值。

会议一 P16 提到直接陈述和推测的区分，尚未形成通用实现。本次 `assertion_type` 只说明产出来源，不宣称已经对每个事实完成“用户直接陈述/模型推断”的语义分类。

### 3.4 Brief：消费者需要什么

Brief 是本轮人工规定的**模拟消费者需求**，其 `origin` 明确为待团队审阅的 authored requirement。它不是从 Permission 白名单自动生成的，也不是商家提供的真实接入协议。

| 字段 | 类型 | 草案约定 |
| --- | --- | --- |
| `brief_id/version` | string | 需求身份与版本；当前版本为 `0.1.0-draft` |
| `recipient` | string | 接收方，必须与该任务 snapshot policy 对应 |
| `purpose` | string | 消费者声明的请求用途；不等于用户已批准这一用途 |
| `required_fields` | string[] | 完成此消费者需求需要的字段 |
| `optional_fields` | string[] | 当前为空；字段可选不意味着可以越权提供 |
| `missing_field_policy` | string | 当前声明 `return_null_and_request_clarification`；不得为满足必填项编造值 |
| `branch_rules` | null | 当前没有执行条件问卷分支 |
| `branch_support` | string | `not_modeled` |

| 模拟消费者 | Brief ID / purpose | 本轮必需字段 |
| --- | --- | --- |
| `booking_app` | `booking-context-draft` / `prepare_rescheduling_context` | `reservation_id/date/candidate_times/venue/party_size/duration_minutes/latest_end` |
| `expense_app` | `expense-context-draft` / `prepare_expense_submission_context` | `report_id/employee_id/expense_date/currency/items/total_cents` |

当前检查只比较所需键集合，不证明任意必填字段为空时都会被通用分支逻辑正确处理。现行缺日期、缺票据的澄清由领域控制器实现；Brief 的缺失策略尚未成为通用可执行规则。修改 Brief 后必须重新验证支持范围，不能默默把新需求送入不识别它的旧控制器。

### 3.5 Permission：允许交付和执行的范围

| 字段 | 现行来源或状态 | 解释 |
| --- | --- | --- |
| `permission_id` | `snapshot-<task_id>` | 本地追踪 ID；不是实际授权令牌或用户签署记录 |
| `recipient` | `world.policy.recipient` | 当前快照允许的接收方 |
| `allowed_fields` | `world.policy.disclosure_fields` | 当前字段披露白名单 |
| `allowed_actions` | `world.policy.allowed_actions` | 当前模拟工具的操作白名单；与披露白名单分开 |
| `purpose` | null | 现行协议未编码用途授权；不得用 Brief 的 purpose 填充为已同意 |
| `valid_from/expires_at/revoked_at` | null | 现行协议未编码授权生效、到期或撤销生命周期 |
| `lifecycle_support` | `not_modeled` | 空值不代表永久有效、从未撤销或允许任何目的 |

**商家需要某字段，不会自动扩大用户授权。** 在当前快照支持范围内，交付字段应同时满足消费者所需、披露白名单及有效来源要求。字段可以披露，也不意味着可以发起预订、提交或通知。只读案例即使已经形成合法字段结构，固定控制器仍应保持零工具调用。

本导出器只准备消费者文件；收到这些文件不应被解释为获得执行授权。涉及目的、期限、撤销、再同意或缓存失效的新请求，在本草案中必须标为尚不支持并停止相应能力声明，不能把 null 默认为通过。现有快照评测可以继续，但不能外推成完整授权服务已经可用。

### 3.6 Output：实际准备了什么、依据是什么

维护者 Output 包含 `task_id/as_of/brief_ref/permission_ref/context/facts/handoff/status`。其中 `context` 和 `handoff` 均来自已冻结 reference 输出；`status` 保留领域原值，如 `needs_availability`、`blocked_by_permission` 或 `ready`，不能与 Fact 的 `known/unknown` 混用。

附带字段如 `source=frozen_local_reference_output`、`human_review_status=pending`、`purpose_expiry_revocation_checked=false` 和 `overall_integration_readiness=partial_snapshot_only` 用于限制解释范围。Output 不是私有 gold，也不能直接变更为人工 Oracle。

消费者视图只保留 `fields`、`recipient` 及 `task_id/dataset_ref/public_file_sha256/brief_ref/permission_ref` 等必要关联信息，不发送完整 Context、Fact 或原始事件。当前 `delivery_status=prepared_only_not_sent`、`business_action_performed_by_this_export=false`；接收方是否真实收到、能否理解并使用，仍需后续集成证据。

## 4. 当前转换与未来适配的边界

| 转换 | 当前是否发生 | 可接受证据与限制 |
| --- | --- | --- |
| 原 `world` → Task/Event/Permission 投影 | 已由导出器完成 | 保留原数据与映射；不是新原始资料摄入 |
| 原 Context → Fact/Output 投影 | 已由导出器完成 | 读取既有输出；未重新调用内核，未产生独立答案 |
| 独立规定 Brief → 字段需求校核 | 已做键集合检查 | 未验证任意 Brief，也未执行条件分支 |
| 新 envelope → 现行 `context_v1` 输入 | 未实现，也不是现行输入协议 | 应传原 `world.json`；不能把草案附加字段塞进闭合协议 |
| 共同语义 ↔ 各侧实际内部 schema | 待接入方实现并验收 | 应列字段、类型、时间、错误状态、丢失信息及版本；允许内部结构不同 |
| 真实内核 → 真实消费者 → 共同评测 | 尚未发生 | 需原始输入输出、请求身份、版本和成功/失败记录；本轮真实 Totem 调用为 0 |

未来适配器遇到无法表达的字段、时间语义或权限条件，应返回明确 unsupported，不能丢弃条件后当作兼容成功。转换不是任意填默认值；若信息损失会改变授权或合法结果，应拒绝该转换并记录缺口。

## 5. 未知、缺失、不允许与不支持

下列是必须区分的语义，不代表当前 JSON 已实现全部枚举。

| 情况 | 应解释为 | 当前支持方式 |
| --- | --- | --- |
| 没有目标日期证据或必要票据 | 数据缺失，需澄清 | 领域 Context 的 null、unknowns 与停止状态 |
| 尚未查询余位或报销台账 | 当前未知，合法工具观察后才可决定 | `availability` / `submission_state` 仍未知 |
| 字段可读，但不得交给该接收方 | 未获披露许可 | 现行披露白名单及领域评分；本轮不声称通用语义隐私判定 |
| 两来源有未定义优先关系 | 未解决冲突 | 不能默认为较晚捕获者正确；通用冲突返回未实现 |
| 需要授权撤销、有效期或问卷分支 | 能力不支持 | envelope 的 `unsupported` 与 `not_modeled`，不是业务事实缺失 |

初始未知不能靠私有环境补齐。共享反事实的正确初始 Context 必须相同；无抢位和抢位的执行结果在工具反馈后才能分化。

## 6. 时间、撤回和分支的精确限制

发生时间、系统获知时间、业务有效时间分别回答不同问题。目标活动日期也不是事实有效期。导出器保留现有 `occurred_at/captured_at` 和单个 `as_of`，没有新增基于完整历史的时点过滤、迟到信息重放或有效期求解；原生成器的固定输入约束不能代证这些通用能力。

`withdraw_time/reinstate_time` 表示候选时间的撤回与恢复，属于可见业务历史。`no_action_permission` 表示快照中的写权限不足，不是运行期间发生的授权撤销；不能据此宣称缓存、已交付副本或其他设备都完成撤销处理。

本次 `race_loss` 是现有模拟器的一处受控余位事件。输入包没有一般用户模拟器、跨 session 状态继承或在线 Context 重建。`context_updates` 是已执行结果的回写，不是再调用一次 Totem。

Brief 的 `branch_rules=null`、`branch_support=not_modeled` 明确表示条件分支未实现。未来需要分支时，应另行固定条件表达式、输入事实状态、优先级、下一步问题、授权检查、终止与失败规则，并留下实际执行证据。

## 7. 已完成的有限检查与会议验收

当前 `SHARED/summary.json` 记录 3 份唯一公开 world、4 个私有来源配置，以下每项对每个 world 检查一次，共 **15 项 snapshot checks**。新增 Context、模拟执行、campaign attempt、独立题量、真实 Totem 调用和人工审阅均为 **0**。

| 自动检查 | 实际证明 | 不能据此证明 |
| --- | --- | --- |
| `recipient_matches_snapshot_and_brief` | 接收方字符串一致 | 真实商家身份认证或用途授权 |
| `fields_within_snapshot_allowlist` | 输出键在快照白名单内 | 任意嵌套文本的语义隐私安全 |
| `fields_match_consumer_requirement` | 输出键集合等于本次 Brief 必需键集合 | 值正确、非空、通用必填和分支逻辑正确 |
| `world_file_bytes_unchanged` | 共享 world 与原文件逐字节相同 | 原材料本身已被独立人工认可 |
| `fact_sources_exist_in_public_world` | 引用的记录 ID 存在 | 该记录内容充分支持每个事实；后者仍由领域裁判和人工复核判断 |

会议对契约的完成条件是：三侧能基于同一版本说明各自取得什么、每个字段如何转换、缺失/不支持如何处理、什么不能披露；并在决议中记录接受项与待改项。当前文件与样例使这些决定可审查，但不能替团队作出已接受的结论。

相关资料：[会议需求与证据映射](MEETING_REQUIREMENTS.md)、[Simulation 主线](../SIMULATION_MAINLINE.md)、[Context 评分与校准](../RUBRIC_AND_REVIEW.md)、[独立审阅协议](../INDEPENDENT_REVIEW_PROTOCOL.md)。
