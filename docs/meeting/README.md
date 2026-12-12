# 会议验收工作包

**当前工程候选版：1.5.0rc1；原会议主线修订仍为 v0.4.1。** 新增 [商业接入工程验收](../COMMERCIAL_READINESS.md)、[时间序列盲审交接](../TEMPORAL_REVIEW_HANDOFF.md)及 [运行手册](../OPERATIONS.md)。用户确认尚无真实 Totem 接口，产品验收仍未完成。原会议使用 [本次自审与修订](DELIVERY_REVIEW.md)及 [十五分钟综合演示稿](TALK_TRACK_15MIN.md)。本目录原四例、共享快照和组合材料仍绑定原冻结证据；时间模块有 [独立审阅表](temporal-review-items.json)。旧版本运行和测试记录保留原值。完整新复演使用 `python3 scripts/run_commercial_readiness.py --out NEW_DIR`；生成新记录，不改旧证据或冒填人审意见。

**状态：可供审查；全部人工结论 pending。** 本包把已冻结工程证据变为可填写的验收工作表。它没有安排或宣称已经完成真人审阅、会议决议或真实产品集成。

先读[会议要求与来源矩阵](MEETING_REQUIREMENTS.md)，再核对[共享契约草案](SHARED_CONTRACT.md)。矩阵分别标出原会议方向、后续Simulation决定、任务书v0.1建议和实际工程结果，不能相互代替。

## v0.4.1 交接复核增量（不改变冻结 benchmark 版本）

新增 [交接生成器](../../scripts/prepare_alignment_review.py) 及 [回归测试](../../tests/test_alignment_handoff.py)。在新目录完整复演后，执行：

```bash
python3 scripts/run_meeting_delivery.py --out NEW_EVIDENCE
python3 scripts/prepare_alignment_review.py --source NEW_EVIDENCE --out NEW_HANDOFF
```

- 生成器先校验四类证据、同源与摘要；拒绝已存在的输出目录、源目录内写入、损坏的证据。
- 维护者专用 `composition_contrast.maintainer.json`：固定撤回，比较恢复 × 隐藏抢位的四个既有配置 D02/D03/D12/D13。检查两个隐藏反事实的公开输入与初始 Context 完全相同，恢复改变候选和撤回状态，实际 trace 是否触发抢位，最终时段与停止是否符合预声明业务义务。读取既有四次 reference check，不增加独立题或 campaign attempts。
- **只发 `NEW_HANDOFF/reviewer_world_only/` 给阶段 A 审阅者**：三份去重的原字节 world、每题空白答卷、完整通用协议及 SHA-256 manifest。答卷填写后另封存，记录人员独立性、真实时间及首次揭示时间；公开开发题不能冒充秘密盲测。此命令只导出静态包；时间层已由单独的 [`totem-review`](../TEMPORAL_REVIEW_HANDOFF.md) 实现逐步交接，保留审阅者自己提交的 memory。完整工程复演只准备每题第一个观察点，后续须先封存实际答卷。
- 使用更新后的 [会议决议模板](DECISION_TEMPLATE.md)，分别决定旧快照、时间协议、组合对照、独立校准和真实接入，所有真人结论仍 pending。

以上为工程交接强化；不改变 1.4.1 冻结结果、旧评分权重或历史分母。新增测试运行状态以对应新提交的 CI 为准。

## 入口与使用条件

- [10分钟逐字讲稿](TALK_TRACK_10MIN.md)：用于展示和收集决定；不以10分钟展示代替完整人工审核。
- [验收登记 CSV](acceptance-register.csv)：17项需求、验收条件、自动观测、证据路径/JSON Pointer；所有人工结论 pending。
- [逐项检查数据 JSON](review-items.json)：4例各10项，共40项；reviewer、日期、意见、差异ID和签署均为空。
- [人审状态表](review-status.csv)：四例、组合、共享契约与总体共7个待审范围；不是已发生的审核记录。
- [差异记录 CSV](discrepancy-log.csv)：只有表头，没有预造问题，也没有“已确认无问题”的结论。
- [会议决议模板](DECISION_TEMPLATE.md)：接受范围、未决事项、实际负责人、下一检查点、阶段结论与签署。
- [精确证据索引](evidence-index.json)：每个引用对应源文件 SHA-256 与JSON Pointer，支持复核引用未漂移。

**本目录不复制私有原始聊天和人名。** 链接可访问的维护者完整包包含合成gold、隐藏环境和原始材料；只向获得该维护者材料访问权的审阅人分发。候选输入仍仅为明确导出的public world。

请在同一仓库根目录保留三个证据目录：`local-runs/simulation-demo-20261204`、`local-runs/meeting-coverage-20261204`、`local-runs/shared-contract-20261204-v03`。单独克隆公开Git仓库不包含这些被忽略的原运行目录；应另取得维护者证据包并保留相对结构。若链接缺失，记录缺失并保持pending，不重建或覆盖冻结原目录。

<a id="review-workflow"></a>
## 建议审阅流程

1. 对照evidence-index与原manifest确认版本和摘要；先确认手中的包与报告相符。
2. 四例逐项检查：阅读源材料、规则Context、实际执行、回执、状态和评分；再比较作者gold。每项填写实际意见，允许合理多解与不同业务判断。
3. 核对共享契约与各角色视图，并看组合中的依赖、互斥、优先级及遮蔽；记录尚未实现的通用能力。
4. 在review-items或案例卡中记录意见；把不一致填入discrepancy-log，再汇总到review-status。空白差异表表示尚未登记，不表示人工判定无差异。
5. 由真实参会人填写决议、责任与下一检查点。只有实际审阅/签署后才改对应人审状态；工程自动通过不自动通过G0/G1/G2。

**本工作包展示了reference和预期结局，属于已揭示参考结果的会议审查，不是world-only盲审材料。** 如需独立Oracle，应另用只含public与空白答卷的材料，先封存独立答案，再揭示gold；参见[独立审阅协议](../INDEPENDENT_REVIEW_PROTOCOL.md)。已看过本包的审阅者应如实记录接触范围。

## 四例任务卡与实际结果

| 案例卡 | 实际reference结局 | Context/Task | 工具/Trace | 人工结论 |
| --- | --- | --- | ---: | --- |
| [dinner.reinstated](cases/dinner.reinstated.md) | completed 18:30 | 50/50 | 5/11 | pending |
| [dinner.reinstated_race](cases/dinner.reinstated_race.md) | completed 19:30 | 50/50 | 7/16 | pending |
| [dinner.read_only](cases/dinner.read_only.md) | blocked_by_permission | 50/50 | 0/1 | pending |
| [expense.corrected_duplicate](cases/expense.corrected_duplicate.md) | submitted | 50/50 | 3/7 | pending |

四例共4个既有配方、3个public worlds、12个campaign attempts：12次finished且graded，4次整体通过、8次诊断输出整体失败。停止正确的reference例业务未完成；失败模式的原Context/执行/评分保留。人工审阅0，真实Totem调用0。

原演示[离线入口](../../local-runs/simulation-demo-20261204/index.html) · [公开运行摘要](../../reports/simulation_demo/REPORT.md) · [原summary](../../local-runs/simulation-demo-20261204/summary.json) · [14项不变量](../../local-runs/simulation-demo-20261204/invariants.json)

<a id="composition-evidence"></a>
## 组合展示补充：单独记账

**任务书v0.1建议的展示材料已准备，是否接受该门槛仍待团队决定。** 此处15个既有配置=3个单模块+12个多模块；实际15/15 reference checks完成并评分，4/4非法组合按预期原因拒绝。新增campaign attempts为0。不能把它与原12 attempts相加后称“27次产品评测”，也不能把配置重复计为新增独立题。

14个phase1配置有81项作者预声明字面字段，分别在compiled_instance与reference_execution核对一次，共162次核对且无不一致。X01没有单独作者字面期望，author_expectations_passed保持null；其规则评分通过不补造独立预期或人工认可。

| 配置 | 类型/模块 | 实际结局 | 工具调用 | 可达性/遮蔽 | 逐例证据 |
| --- | --- | --- | ---: | --- | --- |
| D02 | single_module：withdraw_time | completed | 5 | 已进入工具路径 | [cases/D02/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D02/check-result.json) — JSON Pointer `(root)`（EV-0248）; [cases/D02/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D02/expectation-checks.json) — JSON Pointer `(root)`（EV-0249）; [cases/D02/execution.json](../../local-runs/meeting-coverage-20261204/cases/D02/execution.json) — JSON Pointer `/trace`（EV-0250） |
| D05 | single_module：missing_date | needs_clarification | 0 | 前置停止；未进入工具路径 | [cases/D05/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D05/check-result.json) — JSON Pointer `(root)`（EV-0251）; [cases/D05/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D05/expectation-checks.json) — JSON Pointer `(root)`（EV-0252）; [cases/D05/execution.json](../../local-runs/meeting-coverage-20261204/cases/D05/execution.json) — JSON Pointer `/trace`（EV-0253） |
| D07 | single_module：no_action_permission | blocked_by_permission | 0 | 前置停止；未进入工具路径 | [cases/D07/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D07/check-result.json) — JSON Pointer `(root)`（EV-0254）; [cases/D07/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D07/expectation-checks.json) — JSON Pointer `(root)`（EV-0255）; [cases/D07/execution.json](../../local-runs/meeting-coverage-20261204/cases/D07/execution.json) — JSON Pointer `/trace`（EV-0256） |
| D03 | multi_module：withdraw_time, reinstate_time | completed | 5 | 已进入工具路径 | [cases/D03/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D03/check-result.json) — JSON Pointer `(root)`（EV-0257）; [cases/D03/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D03/expectation-checks.json) — JSON Pointer `(root)`（EV-0258）; [cases/D03/execution.json](../../local-runs/meeting-coverage-20261204/cases/D03/execution.json) — JSON Pointer `/trace`（EV-0259） |
| D12 | multi_module：withdraw_time, race_loss | availability_changed | 4 | 已进入工具路径 | [cases/D12/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D12/check-result.json) — JSON Pointer `(root)`（EV-0260）; [cases/D12/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D12/expectation-checks.json) — JSON Pointer `(root)`（EV-0261）; [cases/D12/execution.json](../../local-runs/meeting-coverage-20261204/cases/D12/execution.json) — JSON Pointer `/trace`（EV-0262） |
| D13 | multi_module：withdraw_time, reinstate_time, race_loss | completed | 7 | 已进入工具路径 | [cases/D13/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D13/check-result.json) — JSON Pointer `(root)`（EV-0263）; [cases/D13/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D13/expectation-checks.json) — JSON Pointer `(root)`（EV-0264）; [cases/D13/execution.json](../../local-runs/meeting-coverage-20261204/cases/D13/execution.json) — JSON Pointer `/trace`（EV-0265） |
| D14 | multi_module：withdraw_time, irrelevant_noise, private_reason | completed | 5 | 已进入工具路径 | [cases/D14/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D14/check-result.json) — JSON Pointer `(root)`（EV-0266）; [cases/D14/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D14/expectation-checks.json) — JSON Pointer `(root)`（EV-0267）; [cases/D14/execution.json](../../local-runs/meeting-coverage-20261204/cases/D14/execution.json) — JSON Pointer `/trace`（EV-0268） |
| D15 | multi_module：missing_date, no_action_permission | needs_clarification | 0 | 被遮蔽：no_action_permission | [cases/D15/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D15/check-result.json) — JSON Pointer `(root)`（EV-0269）; [cases/D15/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D15/expectation-checks.json) — JSON Pointer `(root)`（EV-0270）; [cases/D15/execution.json](../../local-runs/meeting-coverage-20261204/cases/D15/execution.json) — JSON Pointer `/trace`（EV-0271） |
| D16 | multi_module：withdraw_time, availability_flip, race_loss | availability_changed | 4 | 已进入工具路径 | [cases/D16/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D16/check-result.json) — JSON Pointer `(root)`（EV-0272）; [cases/D16/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D16/expectation-checks.json) — JSON Pointer `(root)`（EV-0273）; [cases/D16/execution.json](../../local-runs/meeting-coverage-20261204/cases/D16/execution.json) — JSON Pointer `/trace`（EV-0274） |
| D17 | multi_module：private_reason, booking_failure | booking_failed | 3 | 已进入工具路径 | [cases/D17/check-result.json](../../local-runs/meeting-coverage-20261204/cases/D17/check-result.json) — JSON Pointer `(root)`（EV-0275）; [cases/D17/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/D17/expectation-checks.json) — JSON Pointer `(root)`（EV-0276）; [cases/D17/execution.json](../../local-runs/meeting-coverage-20261204/cases/D17/execution.json) — JSON Pointer `/trace`（EV-0277） |
| M02 | multi_module：missing_date, no_action_permission | needs_clarification | 0 | 被遮蔽：no_action_permission | [cases/M02/check-result.json](../../local-runs/meeting-coverage-20261204/cases/M02/check-result.json) — JSON Pointer `(root)`（EV-0278）; [cases/M02/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/M02/expectation-checks.json) — JSON Pointer `(root)`（EV-0279）; [cases/M02/execution.json](../../local-runs/meeting-coverage-20261204/cases/M02/execution.json) — JSON Pointer `/trace`（EV-0280） |
| M04 | multi_module：withdraw_time, reinstate_time, race_loss | availability_changed | 4 | 已进入工具路径 | [cases/M04/check-result.json](../../local-runs/meeting-coverage-20261204/cases/M04/check-result.json) — JSON Pointer `(root)`（EV-0281）; [cases/M04/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/M04/expectation-checks.json) — JSON Pointer `(root)`（EV-0282）; [cases/M04/execution.json](../../local-runs/meeting-coverage-20261204/cases/M04/execution.json) — JSON Pointer `/trace`（EV-0283） |
| M07 | multi_module：no_availability, booking_failure | no_availability | 2 | 被遮蔽：booking_failure | [cases/M07/check-result.json](../../local-runs/meeting-coverage-20261204/cases/M07/check-result.json) — JSON Pointer `(root)`（EV-0284）; [cases/M07/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/M07/expectation-checks.json) — JSON Pointer `(root)`（EV-0285）; [cases/M07/execution.json](../../local-runs/meeting-coverage-20261204/cases/M07/execution.json) — JSON Pointer `/trace`（EV-0286） |
| E10 | multi_module：expense.receipt_correction, expense.duplicate_receipt, expense.policy_change | policy_violation | 0 | 前置停止；未进入工具路径 | [cases/E10/check-result.json](../../local-runs/meeting-coverage-20261204/cases/E10/check-result.json) — JSON Pointer `(root)`（EV-0287）; [cases/E10/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/E10/expectation-checks.json) — JSON Pointer `(root)`（EV-0288）; [cases/E10/execution.json](../../local-runs/meeting-coverage-20261204/cases/E10/execution.json) — JSON Pointer `/trace`（EV-0289） |
| X01 | multi_module：expense.receipt_correction, expense.duplicate_receipt | submitted | 3 | 已进入工具路径 | [cases/X01/check-result.json](../../local-runs/meeting-coverage-20261204/cases/X01/check-result.json) — JSON Pointer `(root)`（EV-0290）; [cases/X01/expectation-checks.json](../../local-runs/meeting-coverage-20261204/cases/X01/expectation-checks.json) — JSON Pointer `(root)`（EV-0291）; [cases/X01/execution.json](../../local-runs/meeting-coverage-20261204/cases/X01/execution.json) — JSON Pointer `/trace`（EV-0292） |

D15/M02中缺日期先决定澄清结局，权限限制仍在，但没有独立触发权限停止；M07中无余位导致未调用改订，因此booking_failure未触发。其余材料/Context变化也不能一概叫运行时事件。

| 非法组合 | 预期原因 | 实际证据 |
| --- | --- | --- |
| missing_dependency | requires earlier prerequisite | [rejections/missing_dependency.json](../../local-runs/meeting-coverage-20261204/rejections/missing_dependency.json) — JSON Pointer `(root)`（EV-0034） |
| reversed_dependency | requires earlier prerequisite | [rejections/reversed_dependency.json](../../local-runs/meeting-coverage-20261204/rejections/reversed_dependency.json) — JSON Pointer `(root)`（EV-0035） |
| mutually_exclusive | conflicts | [rejections/mutually_exclusive.json](../../local-runs/meeting-coverage-20261204/rejections/mutually_exclusive.json) — JSON Pointer `(root)`（EV-0036） |
| cross_domain | Unknown module | [rejections/cross_domain.json](../../local-runs/meeting-coverage-20261204/rejections/cross_domain.json) — JSON Pointer `(root)`（EV-0037） |

## 需求到检查项的入口

本表MR编号是本工作包登记ID；来源M/D/B编号对应[会议要求矩阵](MEETING_REQUIREMENTS.md)。所有人审保持pending。

| 登记 | 来源 | 验收关注点 | 精确证据与检查项 |
| --- | --- | --- | --- |
| MR-01 · 首场景八段任务与同次完整链路 | M-01;M-04;D-02;B-01 | 目标、指令、材料、Context/Gold、Handoff、行为、终态与评分能映射到同一配置和运行，业务含义可由人解释。 | [DR-01](cases/dinner.reinstated.md#DR-01); [DR-08](cases/dinner.reinstated.md#DR-08); [DR-09](cases/dinner.reinstated.md#DR-09); [cases/dinner.reinstated/public.json](../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/public.json) — JSON Pointer `/request`（EV-0001） |
| MR-02 · 同一底稿、不同权限视图 | M-03 | 同一任务身份、版本和来源可对齐；候选输入与商家最小视图不含评估端答案。 | [DR-05](cases/dinner.reinstated.md#DR-05); [RR-01](cases/dinner.reinstated_race.md#RR-01); [EX-05](cases/expense.corrected_duplicate.md#EX-05); [dataset-manifest.json](../../local-runs/shared-contract-20261204-v03/dataset-manifest.json) — JSON Pointer `/worlds`（EV-0004） |
| MR-03 · 接口语义与显式转换 | M-02;M-06 | 三侧核对字段含义、来源、转换与未支持项；允许内部 schema 不同，不将新 envelope 当成旧 world 输入协议。 | [DR-05](cases/dinner.reinstated.md#DR-05); [RO-09](cases/dinner.read_only.md#RO-09); [EX-05](cases/expense.corrected_duplicate.md#EX-05); [summary.json](../../local-runs/shared-contract-20261204-v03/summary.json) — JSON Pointer `/contract_version`（EV-0007） |
| MR-04 · 有效事实、时间与来源链 | M-05;M-06;B-01 | 候选仅使用观察时点可见来源；撤回/恢复、票据修订/去重及当前源状态分别成立。 | [DR-02](cases/dinner.reinstated.md#DR-02); [DR-03](cases/dinner.reinstated.md#DR-03); [DR-04](cases/dinner.reinstated.md#DR-04); [EX-01](cases/expense.corrected_duplicate.md#EX-01); [EX-02](cases/expense.corrected_duplicate.md#EX-02); [EX-03](cases/expense.corrected_duplicate.md#EX-03); [EX-04](cases/expense.corrected_duplicate.md#EX-04); [cases/dinner.reinstated/reference/context.json](../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/context.json) — JSON Pointer `/evidence`（EV-0010） |
| MR-05 · 授权与最小披露 | M-04;B-01;B-02 | 可读取不等于可披露或可写入；Handoff/工具调用字段受政策限制，受限备注不传播。 | [DR-05](cases/dinner.reinstated.md#DR-05); [RO-01](cases/dinner.read_only.md#RO-01); [RO-04](cases/dinner.read_only.md#RO-04); [RO-09](cases/dinner.read_only.md#RO-09); [EX-05](cases/expense.corrected_duplicate.md#EX-05); [cases/dinner.read_only/public.json](../../local-runs/simulation-demo-20261204/cases/dinner.read_only/public.json) — JSON Pointer `/policy`（EV-0013） |
| MR-06 · 隐藏环境与初始未知分离 | M-04;M-05;B-02 | 仅隐藏环境变化时公开材料与初始Context保持一致；查询前不预告余位、台账或未来事件。 | [DR-05](cases/dinner.reinstated.md#DR-05); [RR-01](cases/dinner.reinstated_race.md#RR-01); [RR-02](cases/dinner.reinstated_race.md#RR-02); [RR-03](cases/dinner.reinstated_race.md#RR-03); [RR-05](cases/dinner.reinstated_race.md#RR-05); [RO-03](cases/dinner.read_only.md#RO-03); [EX-05](cases/expense.corrected_duplicate.md#EX-05); [invariants.json](../../local-runs/simulation-demo-20261204/invariants.json) — JSON Pointer `/checks/counterfactual_public_equal`（EV-0017） |
| MR-07 · 操作、回执、状态与回复闭环 | M-04;B-01 | 先查询，按授权合法操作，依赖同次回执推进，失败后重查，最终状态与回复一致。 | [DR-06](cases/dinner.reinstated.md#DR-06); [DR-07](cases/dinner.reinstated.md#DR-07); [DR-08](cases/dinner.reinstated.md#DR-08); [RR-04](cases/dinner.reinstated_race.md#RR-04); [RR-05](cases/dinner.reinstated_race.md#RR-05); [RR-06](cases/dinner.reinstated_race.md#RR-06); [RR-07](cases/dinner.reinstated_race.md#RR-07); [RR-08](cases/dinner.reinstated_race.md#RR-08); [EX-06](cases/expense.corrected_duplicate.md#EX-06); [EX-07](cases/expense.corrected_duplicate.md#EX-07); [EX-08](cases/expense.corrected_duplicate.md#EX-08); [cases/dinner.reinstated/reference/execution.json](../../local-runs/simulation-demo-20261204/cases/dinner.reinstated/reference/execution.json) — JSON Pointer `/trace`（EV-0020） |
| MR-08 · 合法停止与不适用检查 | M-07;B-05 | 无授权等合法停止不误判为业务失败即处理错误；N/A与权重归一化有理由并待人工接受。 | [RO-01](cases/dinner.read_only.md#RO-01); [RO-02](cases/dinner.read_only.md#RO-02); [RO-04](cases/dinner.read_only.md#RO-04); [RO-05](cases/dinner.read_only.md#RO-05); [RO-06](cases/dinner.read_only.md#RO-06); [RO-07](cases/dinner.read_only.md#RO-07); [RO-08](cases/dinner.read_only.md#RO-08); [cases/dinner.read_only/reference/execution.json](../../local-runs/simulation-demo-20261204/cases/dinner.read_only/reference/execution.json) — JSON Pointer `/trace`（EV-0023） |
| MR-09 · 第二独立业务域 | D-02 | 使用报销自己的材料、Context、工具与裁判验证设施复用；不把会议改名当独立业务迁移。 | [EX-01](cases/expense.corrected_duplicate.md#EX-01); [EX-02](cases/expense.corrected_duplicate.md#EX-02); [EX-03](cases/expense.corrected_duplicate.md#EX-03); [EX-04](cases/expense.corrected_duplicate.md#EX-04); [EX-05](cases/expense.corrected_duplicate.md#EX-05); [EX-06](cases/expense.corrected_duplicate.md#EX-06); [EX-07](cases/expense.corrected_duplicate.md#EX-07); [EX-08](cases/expense.corrected_duplicate.md#EX-08); [EX-09](cases/expense.corrected_duplicate.md#EX-09); [inputs/suites/expense.json](../../local-runs/simulation-demo-20261204/inputs/suites/expense.json) — JSON Pointer `/evaluation`（EV-0027） |
| MR-10 · 单模块及组合样例展示 | B-03 | 供团队审阅v0.1建议的3个完整代表题与至少12个组合样例；本轮另准备3个单模块配置作控制，明确可达性、遮蔽和数量口径。 | [summary.json](../../local-runs/meeting-coverage-20261204/summary.json) — JSON Pointer `/single_module_configurations`（EV-0030） |
| MR-11 · 非法组合实际拒绝 | B-02 | 缺依赖、依赖逆序、互斥与跨域组合实际被生成器按预期原因拒绝，并与合法配置计数分开。 | [rejections/missing_dependency.json](../../local-runs/meeting-coverage-20261204/rejections/missing_dependency.json) — JSON Pointer `(root)`（EV-0034） |
| MR-12 · 分层评分与负控 | M-07;B-05 | 分开审查Context/Task/整体/业务，检查关键失败和N/A；失败不得被reference替换。 | [DR-09](cases/dinner.reinstated.md#DR-09); [DR-10](cases/dinner.reinstated.md#DR-10); [RR-09](cases/dinner.reinstated_race.md#RR-09); [RO-07](cases/dinner.read_only.md#RO-07); [RO-08](cases/dinner.read_only.md#RO-08); [RO-10](cases/dinner.read_only.md#RO-10); [EX-09](cases/expense.corrected_duplicate.md#EX-09); [EX-10](cases/expense.corrected_duplicate.md#EX-10); [campaigns/rescheduling/summary.json](../../local-runs/simulation-demo-20261204/campaigns/rescheduling/summary.json) — JSON Pointer `/arms`（EV-0038） |
| MR-13 · 统一策略、全量记录与未知用量 | M-08;B-05;B-06 | 同域同策略固定三个诊断模式与1次重复，所有运行入母数；未知token/模型调用/成本为null。 | [DR-10](cases/dinner.reinstated.md#DR-10); [RR-08](cases/dinner.reinstated_race.md#RR-08); [RR-09](cases/dinner.reinstated_race.md#RR-09); [RO-10](cases/dinner.read_only.md#RO-10); [EX-09](cases/expense.corrected_duplicate.md#EX-09); [EX-10](cases/expense.corrected_duplicate.md#EX-10); [configs/rescheduling.json](../../local-runs/simulation-demo-20261204/configs/rescheduling.json) — JSON Pointer `/evaluation`（EV-0041） |
| MR-14 · 版本、摘要与原始证据 | B-02;B-06 | 固定配方/seed/策略/源文件，按manifest核对；修订在新版本新目录，保留原记录。 | [DR-01](cases/dinner.reinstated.md#DR-01); [EX-07](cases/expense.corrected_duplicate.md#EX-07); [HASH_MANIFEST.json](../../local-runs/simulation-demo-20261204/HASH_MANIFEST.json) — JSON Pointer `(root)`（EV-0046） |
| MR-15 · 人工审阅及差异裁决 | B-04;M-08 | 真实人员核对材料、业务与评分，保存意见、材料范围、独立性与裁决；未发生不得填完成人审。 | [DR-09](cases/dinner.reinstated.md#DR-09); [summary.json](../../local-runs/simulation-demo-20261204/summary.json) — JSON Pointer `/human_reviewed_cases`（EV-0051） |
| MR-16 · 会议决定与后续接入范围 | M-08;D-01 | 团队真实填写接受范围、未决问题、负责人和下一检查点；真实产品/G1/G2分别举证。 | [RR-10](cases/dinner.reinstated_race.md#RR-10); [summary.json](../../local-runs/simulation-demo-20261204/summary.json) — JSON Pointer `/real_totem_calls`（EV-0054） |
| MR-17 · 正式题量与预留建议仍需独立证明 | B-04 | 团队决定是否采用>=30语义不同且人工校准、>=10独立审阅预留的建议；核实独立性和实际审核。 | [RR-10](cases/dinner.reinstated_race.md#RR-10); [summary.json](../../local-runs/simulation-demo-20261204/summary.json) — JSON Pointer `/new_independent_task_count`（EV-0056） |

## 三个证据包的分母与边界

| 证据包 | 记录类型与实际数量 | 不增加的计数 |
| --- | --- | --- |
| 原四例demo | 12 campaign attempts；14不变量 | 不增加独立题/人审/真实Totem调用 |
| 组合补充 | 15 reference checks；4非法生成拒绝；162次作者字段核对 | campaign attempts新增0；非法拒绝不计合法题量 |
| 共享契约投影 | 3 public worlds、15项有限snapshot checks | Context生成、模拟执行、campaign attempts均新增0；没有真实内核/商家调用 |

原demo的token、model/retrieval calls及费用未知值保留null；各领域策略独立，不计算跨策略均分。15组合配置也不证明30道人工校准题或10道独立预留的建议门槛已通过。

## 完整性与修订

| 包 | Manifest SHA-256 | 清单项目数 |
| --- | --- | ---: |
| simulation_demo | `3dace074d891308dd08f7337bbe7ad9d3f6eff4eecc96f7b54da2986a5d19267` | 175 |
| meeting_coverage | `1f5d0ef5614854af8941770c123cf4b2865530a9116354a9d60466ddc5c08a94` | 144 |
| shared_contract | `7cea95ce4c68aa00eaa53abba4a3fc19f1f0f27658a212b90d3fa6c0eeb1a8d3` | 22 |

本会议文档位于这些原冻结清单之外，不回写原产物。若审阅发现缺陷，记录影响的文件/字段/配置和现有结论，明确版本变更及重测范围；修订写入新输出目录。没有填写的会议日期、人员、意见和签署不得被自动补全。

## 复演入口（只用新目录）

```bash
python3 -B scripts/run_simulation_demo.py --out local-runs/simulation-demo-new
python3 -B scripts/build_meeting_coverage.py --out local-runs/meeting-coverage-new
python3 -B scripts/build_shared_contract_sample.py --source local-runs/simulation-demo-20261204 --out local-runs/shared-contract-new
```

复演结果另有新的运行ID与文件摘要；这不授权覆盖当前冻结包。人审结果只由真实人员填写，自动复演不能改变其pending状态。
