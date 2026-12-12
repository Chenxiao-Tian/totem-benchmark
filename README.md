# Totem 动态组合 Benchmark & Eval 引擎 v1.5.0rc1

## v1.5.0rc1：商业接入工程加固与严格验收

[商业接入工程验收](docs/COMMERCIAL_READINESS.md)将外部进程资源边界、静态和动态盲审交接、原始证据审计与快照恢复加入可复演交付。当前用户已确认没有真实 Totem 接口；本版真实调用和独立人工评审均为 0，商业上线仍未批准。它是经工程检查的候选版，不能把 Simulation 结果表述为产品效果。

```bash
python3 scripts/run_commercial_readiness.py --out local-runs/commercial-new
```

命令生成完整会议复演、1 个静态审阅包中的 3 份公开世界、10 个动态首步包、运行前冻结的工程策略、两域证据审计、诊断不能冒充产品的负控和本地恢复记录。安装包增加 `totem-review` 和 `totem-evidence-audit`；[运行手册](docs/OPERATIONS.md)说明 POSIX 适配器、原始日志、恢复、隔离与版本回退。新的工程报告见 [验证报告](reports/commercial_readiness/REPORT.md)。旧评分、题单和历史证据保留，下面的旧版本数字仍只描述对应历史运行。

## v1.4.1：会议交付自审与完整复演

[本次自审](docs/meeting/DELIVERY_REVIEW.md)发现 v0.4 增强包漏带了原会议的共同数据、组合展示和验收实物；本版把这条主线与时间/诊断增强统一。使用 [十五分钟综合讲稿](docs/meeting/TALK_TRACK_15MIN.md) 展示来源、转换、组合、执行、时间变化和逐项验收。原四张任务卡和原 17 项验收表继续保留，新增 [时间审阅清单](docs/meeting/temporal-review-items.json)；所有人工结论仍 pending。

```bash
python3 scripts/run_meeting_delivery.py --out local-runs/meeting-delivery-new
```

这条命令在全新目录生成业务基线、共享投影、组合检查和时间/诊断证据，并校验各部分的成功状态、文件摘要与同源绑定；缺少必要部分不能就绪。CI 使用完整会议复演。它只产生工程材料，不能自动形成团队验收、真人语义认可或真实产品结论。时间协议的额外自审修补见 [Temporal 协议](docs/TEMPORAL_CONTEXT_PROTOCOL.md)，原冻结输入与历史评分保留。

## v1.4.0：参考 MatrAIx，补强连续 Context 与可复核 Eval

[v0.4 交付主线任务书](docs/PAE_UPGRADE_TASKBOOK.md)把 PersonalAgentEval v2 的公开结果转化为两项独立增强：[多时点 Context](docs/TEMPORAL_CONTEXT_PROTOCOL.md)和[能力/配对诊断](reports/pae_upgrade/REPORT.md)。[来源核查](docs/PAE_V2_FINDINGS.md)附官方数据摘要和复算脚本，区分完整解决率、部分分数、覆盖与不同时间口径。

- 时间层使用 10 个作者化情境、每个 3 个观察点，候选只接收当前可见增量和自己的上一轮记忆。检查更正、撤回、迟到、重复、适用政策和授权变化；4 个规则模式共 40 episode attempts / 120 checkpoint attempts。
- 分析层只读旧 campaign；保留计划/已尝试/已判分/适用分母、失败与未知值，按同实例/重复/政策配对，并按公开世界聚合。改期的 3 个实例仅含 2 份公开输入；环境变体不增加独立世界数。
- 原 50+50 分数与历史运行保持原样，新时间 profile 不混入旧分数。规则计时不是产品延迟，不计算伪精度的置信区间或效率排名。真实 Totem 与独立人审仍为零。

```bash
python3 scripts/run_pae_upgrade.py --out local-runs/pae-upgrade-new
```

该入口在新目录复演四例模拟、分析结果并跑时间情境，打开 `index.html` 查看。若只读分析旧证据，增加 `--source-demo EXISTING_SIMULATION_DIR`，不会新建 campaign attempts。安装包也提供 `totem-temporal` 与 `totem-diagnostics`。十个情境是公开开发控制，尚不构成独立盲测；新时间协议也未串联跨观察点的业务动作。

## 当前优先交付：Simulation会议验收

本阶段已明确先做Simulation，真实Totem接口后续接入。首场景采用聚餐改期，第二场景采用票据修订与去重后的报销提交。运行下面的入口，可在新目录生成四个现有配方的逐步证据与离线索引；它包含相同公开输入、不同隐藏余位的反事实对照，以及缺写权限时的正确停止。

```bash
python3 scripts/run_simulation_demo.py --out local-runs/simulation-demo-new
```

详见[本期范围与验收](docs/SIMULATION_MAINLINE.md)及[PersonalAgentEval方法核对](docs/PAE_REFERENCE_NOTES.md)。演示使用内置规则和诊断控制，不报告真实Totem成绩；原人工校准与产品对照关口继续保留。

### 本轮补齐的会议工作包

[会议入口](docs/meeting/README.md)包含17项验收登记、四张八段任务卡（共40个检查点）、七个待审范围、分歧记录、决议模板和10分钟逐字讲稿。[会议需求矩阵](docs/meeting/MEETING_REQUIREMENTS.md)区分原记录、后续决定、v0.1建议与实际实现；[共享契约](docs/meeting/SHARED_CONTRACT.md)定义六类对象和各侧转换，保持同源数据与不同可见范围。全部人工结论仍为pending。

```bash
python3 scripts/build_meeting_coverage.py --out local-runs/meeting-coverage-new
python3 scripts/build_shared_contract_sample.py --source local-runs/simulation-demo-new --out local-runs/shared-contract-new
```

组合补充是15个既有配置的reference checks（3单模块、12多模块），另有4个非法组合拒绝。共享导出从原演示读取3份公开world，完成15个有限快照检查，不新建Context或模拟执行。这些计数与原12个campaign attempts分开；不增加独立题、人审或真实Totem调用。新envelope用于契约审阅，当前候选协议仍接收原world；商家视图仅准备而未发送，授权用途/期限/撤销和条件Brief分支尚未建模。

测得结果及完整性摘要见[会议准备报告](reports/meeting_readiness/REPORT.md)。公开仓库不含被忽略的原运行目录，逐项原证据应配合维护者交付包读取；完整包含答案与隐藏环境，不能作为候选输入或首次world-only独立审阅材料。


## v1.3.0：第一阶段可审查的工程交付

本版按《动态 Benchmark 交付主线任务书 v0.1》补齐正式契约、冻结题集构建、判分对抗校准、配对实验运行器和复现工具。原 v1.2.0 场景及模拟器继续复用。**本次交付仍是工程验证；人工审阅和真实 Totem 对照需要外部证据，不能由规则参考器代替。**

- `docs/TASK_SPEC.md` / `COMPONENT_SPEC.md`：八段任务契约、18 个组件逐项依赖/冲突/公开私有变化及三个完整样例。
- `python -m totem_bench.phase1 build --out NEW_DIR`：生成 48 个不同模块/约束配置；36 个开发配置执行参考检查，12 个候选留给后续独立复核。不同 seed 不计为新增语义；这些公开合成配置不等于独立人工盲测材料。
- `python -m totem_bench.calibration --out NEW_DIR --baseline-revision 69a6c023`：运行 75 个预先声明的正负控制，保留完整证据与旧裁判前后对照。改期裁判升级 `1.1.1`，修复 N/A 分支伪造回写、未知轨迹事件与额外轨迹字段漏检；生成器和旧冻结实例不变。
- `python -m totem_bench.campaign --config CONFIG --out NEW_DIR`：逐题、逐组、逐次保存全部 attempt；错误/超时无回退；记录配对结果、完整性、用量未知值和归因。A/B/C 诊断槽位不冒充 Without/With/Oracle。
- `python -m totem_bench.http_adapter`：可配置的 Context HTTP 传输模板，已用本地 mock 验证；需要实际 Totem 接口和身份/版本证据后才构成真实接入。

### 一条命令重现本轮工程证据

```bash
python3 -m unittest discover -s tests -v
python3 scripts/run_phase1.py --out local-runs/phase1-new
```

输出包含冻结公开输入与私有评估件、审阅表、版本与摘要、75 项校准、两域分别运行的三组诊断（2 次重复）、6 次故意失败的账本演练、全组件子集检查、配对 CSV/JSON/HTML 和 SQLite。仅 `frozen/instances/public` 与复核候选的 `instances/public` 可交给被测系统；整包是维护者资料。使用新目录，避免改写旧证据。

验收状态与交接见 [交付主线](docs/DELIVERY_MAINLINE.md)、[独立审阅流程](docs/INDEPENDENT_REVIEW_PROTOCOL.md)、[配对协议](docs/CAMPAIGN_PROTOCOL.md)、[真实接入交接](docs/PRODUCT_HANDOFF.md)。实际运行结论以 `reports/phase1` 和重现目录中的记录为准。G0 的工程资产可供团队验收；G1 仍需要独立人工校准与独立材料；G2 仍需要真实 Totem 和公平 A/B/C 证据。程序不会自动宣布 G2 通过。

## v1.2.0 既有基础

本版把出题、Context 协议、模拟执行和评分接入统一场景接口。聚餐改期、会议改期和报销材料提交共用命令行、外部适配器、失败账本、数据库、版本管理与离线报告。新增报销场景有独立的材料、任务语义、模拟工具和评分器；原来的改期生成器、评分器及冻结实例保持原版本。

**当前仍是框架验证版本。** 内置 `reference` 是读取合成记录的规则解释器，没有调用真实 Totem 产品或收费模型 API。聚餐与会议共用改期模型，报销是另一个业务模型。全部数据、政策与工具均为受控合成；不执行真实预订、支付或报销。示例通过率不能当作产品成绩，新场景的语义仍需开发者定义和审核。

每次运行使用新的输出目录，已有结果不会被覆盖。`verification/` 与 `artifacts/demo/` 原有文件保留 v1.1.0 的历史证据；本版验证记录位于 `verification/v1_2/`。`MANIFEST.json` 描述原交付包，新版本文件由 Git 提交记录追踪。本仓库提供本地评测工具，没有部署真实业务服务。

## 动态上下文评测 Demo（Context Lab）

新增的 [Context Lab 演示源码](demos/context-lab/README.md) 用浏览器展示事件回放、独立参考、候选题验证、两套代码基线及逐项判分。

- [公开在线演示](https://context-lab-dynamic-benchmark.ct3471.chatgpt.site/)
- [离线包与完整源码](demos/context-lab/dist/dynamic_benchmark_demo.zip)
- [演示讲解稿](demos/context-lab/DEMO_GUIDE.md)
- [实际运行报告](demos/context-lab/output/demo-report.json)

该 Demo 包含 4 条合成场景链、25 个检查点，直接评测 Data & Context。它在独立目录中运行，成绩不与下方 Python 引擎混合，也不代表真实 Totem 或语言模型的表现。

## 本版新增：统一接口与独立业务场景

| 场景 | 业务模型 | 模块 | 评分策略 |
| --- | --- | --- | --- |
| `dinner`、`meeting` | 改期、查余位、改订、同步日历与通知 | 原有 10 个模块 | `context50_task50_v1.1` |
| `expense` | 整理票据、核对政策、查重、提交材料与回写 | 新增 8 个模块 | `expense_context50_task50_v1` |

共 3 个场景、2 个业务模型、18 个组件、39 个内置配方。场景注册表位于 `totem_bench/scenarios.py`。
它通过 `ScenarioSpec` 分派生成、验证、公开输入投影、Context 构建与校验、执行、评分。
它不会从题目或候选输出加载任意 Python 模块。新的场景仍需要提供这些实现。

一套评测只使用一个 evaluator / score profile / controller 策略。聚餐与会议可以在同一套件比较；
报销和改期需要分开运行、分别查看报告。混合策略套件会被明确拒绝，不会产生含义不明的跨领域平均分。

```bash
python3 -m totem_bench scenarios
python3 -m totem_bench catalog --scenario expense
python3 -m totem_bench demo --scenario expense --out local-runs/expense
```

最后一条命令生成、执行并保存报销演示套件。默认 13 个配方 × 2 个日期/标识变体 × 3 个诊断模式。
打开 `local-runs/expense/report.html` 查看结果。`stale_receipts` 故意使用旧票据修订，
`duplicate_blind` 故意把同一票据的重复来源计入合计；它们用来验证评测能识别错误。
不是每道题都会触发这两个错误，也不应把诊断模式当成外部产品。

报销的八个模块为票据金额更正、重复票据、缺少票据、政策更新、私人备注、缺少提交权限、
账本中已有提交、提交接口失败。默认基础材料是两张 120 元与 80 元票据，合计 200 元；
金额更正后第一张为 150 元，合计 230 元。新政策模块把合成限额从 300 元改为 180 元，
此时应停止并说明政策不满足。该金额与政策只用于测试，完整协议见 [报销场景契约](docs/EXPENSE_SCENARIO.md)。

```bash
python3 -m totem_bench generate --recipe examples/expense_custom.json --seed 0 --out local-runs/expense-custom
```

报销报告中的 `business_success` 表示正确匹配的材料已存在于模拟账本，可以是本次新提交或先前已有；
它不表示发生支付。提交内容冲突时不会覆盖已有记录。缺材料、缺权限、政策不满足、接口失败均有独立结果。
真实产品接入仍使用下文的 `run` / `run-suite` 协议，外部 Context 必须符合所选场景的结构。

## 快速运行

需要 Python 3.11+，引擎和测试只使用标准库。解压后进入本目录：

```bash
python3 -m unittest discover -s tests -v
python3 -m totem_bench demo --out local-runs/demo
```

打开 `local-runs/demo/report.html` 查看输入、Context、工具轨迹、逐项评分和最终状态。报告由实际运行结果生成，无需联网。报告中的 `framework_verification` 表示规则参考实现或工程控制条件；`real_totem` 是调用者提供的外部来源声明，不是产品身份认证。

## v1.1 审查修复继续保留

| 编号 | 原问题 | 本版处理 |
|---|---|---|
| R01 | 外部 `null` 被参考实现代答并获得满分 | 区分缺省输入与外部无效输入；结构不合法时记录失败，不回退代答 |
| R02 | 错误日期或已撤回候选的失败调用获满分 | 在成功及失败分支检查操作对象、日期、有效候选、约束与回执 |
| R03 | 通知正文与真实结果矛盾仍通过 | 受控消息与权威执行状态保持一致，并在判分时检查 |
| R04 | 候选顺序变化、合法补充证据被误判 | 候选按集合处理；字段证据按受控领域支持规则判断 |
| R05 | 公开 ID 可反推出隐藏配方 | 公开 `task_id` 只由公开材料生成；私有环境变化不改变该 ID |
| R06 | 超时、异常退出、非法输出没有运行记录 | 调用前登记 attempt；所有终态保留；失败不伪造业务分数 |
| R07 | 配方版本被绑定到当前生成器版本 | 配方、组件、生成器分别版本化；历史冻结实例由历史验证器处理 |
| R08 | 重评混合裁判版本、摘要含义不清 | 默认读取原始评分；显式选择重评版本；区分原快照与所选结果的摘要 |
| R09 | 套件筛选混入成员实例其他批次的运行 | 套件/批次运行与实例历史查询分别提供接口 |
| R10 | 地点文字被识别成日期或候选变更指令 | 解析完整的受控语句，地点字段中的相同词语不作为指令 |
| R11 | 重新计算摘要的额外公开字段可通过校验 | 公开 world、policy、record、payload 使用闭合字段集合与允许字段投影 |

这些处理针对明确的受控输入协议。候选、证据与消息的语义判定不构成通用自然语言裁判。

## 场景与动态组合

运行 `python3 -m totem_bench catalog` 查看所有已注册组件与内置配方；用 `--scenario rescheduling` 仅看改期业务。改期组件包括：`withdraw_time`、`reinstate_time`、`irrelevant_noise`、`missing_date`、`private_reason`、`no_action_permission`、`availability_flip`、`no_availability`、`booking_failure`、`race_loss`。下面保留改期模型的原有使用说明。

```bash
python3 -m totem_bench generate --recipe examples/dinner_custom.json --seed 0 --out local-runs/custom
```

生成器先组合作者状态，再生成原始记录、私有工具环境和独立推导的 gold。例如，撤回后重新确认会恢复候选；提交前余位消失时，只有重新查询得到仍然有效且满足约束的候选，才能重试。

依赖和冲突按已声明规则检查。`writes` 是组件写入范围的说明，当前没有通用约束求解器。组件行为仍由受控业务代码实现。相同配方、参数和 seed 产生相同冻结实例；seed 当前主要改变日期与实体标识，不能当作新的独立语义任务。

## 公开输入与隐藏环境

`world` 只包含请求、可见时钟、授权和披露规则，以及聊天、日历、预订和私人笔记等原生记录。余位、未来竞态、gold、配方标签和预期结果保存在评估者私有部分。

v1.1.0 的 `task_id` 是公开 world 去掉 `task_id` 后的摘要标识；完整私有实例使用另一个 `instance.id`。因此，只有库存、接口失败或竞态不同的反事实实例，会共享同一份公开材料和同一个公开 ID。它们仍有不同的私有实例 ID、环境和期望结果。

公开文件使用 `TASK-….json`，不使用包含隐藏条件的 `TDI-….json` 名称。公开文件可以由多个私有实例复用；运行器必须通过维护者私有的实例清单区分环境，不得把该清单交给被测系统。

`generator.public_world()` 先验证实例，再构造允许字段投影。额外字段即使重新计算了摘要也会被拒绝。摘要负责检测内容变化；闭合协议负责限定公开内容，两者承担不同职责。

## 接入一个外部 Context

适配器 stdin 接收一个 `world` JSON 对象，stdout 返回一个符合契约的 `Context` JSON 对象。日志写到 stderr。详见 [CONTRACT.md](CONTRACT.md)。

```bash
python3 -m totem_bench run --instance /absolute/path/to/evaluator/INSTANCE.json --adapter-command "python3 /absolute/path/to/your_adapter.py" --run-kind real_totem --system-id your-product --system-version your-version --out local-runs/real
```

也可以用 `--context /absolute/path/to/context.json` 导入外部输出。`--system-id` 与 `--system-version` 是可选来源声明；它们不验证供应商身份。真实产品适配器需要由接入方实现并提供。

`examples/adapter_stdio.py` 只演示协议，仍使用本地规则解释器，运行时应使用 `framework_verification`。外部无效输出不会被内置参考答案替换。

## 批量运行一个套件

可以复用 demo 生成的 `suite.json` 与维护者私有的 evaluator 实例目录，统一接入同一个外部适配器：

```bash
python3 -m totem_bench run-suite --suite local-runs/demo/suite.json --instances local-runs/demo/instances/evaluator --adapter-command "python3 /absolute/path/to/your_adapter.py" --run-kind real_totem --system-id your-product --system-version your-version --out local-runs/product-suite
```

调试管线时可把 `--adapter-command` 换成 `--mode reference`，并将 `--run-kind` 设为 `framework_verification`。套件运行保存每道题的尝试状态，失败不会从总尝试数中消失。

适配器成功返回结构合法 Context 后，框架执行下游控制器并评分；结构合法但内容错误仍应得到真实的失败评分。非法输出、适配器异常和超时属于运行失败，会保存失败原因和状态，不会补造 Context、执行轨迹或分数。报告应同时阅读尝试数、已评分数、失败类型与业务结果，不能仅使用成功保存的分数作为全部尝试的分母。

## 分数与归因

Totem 的职责是提供可靠且最小披露的 Context。同一业务模型的所有条件使用相同下游控制器，Context 与 Task 分别为 50 分，各模型使用独立评分配置。`business_success` 按该模型定义业务终态；`passed` 表示符合这道题的要求。改期中的缺日期、缺权限或没有可行余位可以是正确处理的结果。不适用检查会标为 N/A，并在本层归一化。

当前候选数组表示集合，顺序不代表偏好；执行选择有余位且满足约束的最早时段。证据必须属于当前实例、支持对应字段，并保留候选撤回/恢复所需的时序链。允许受控规则认可的替代或补充证据，不能用无关真实记录填充引用。

评分器重放工具调用，并检查调用参数、回执、最终业务状态、通知和最终回复的一致性。最终消息遵循固定控制器的受控契约；扩展到任意自由文本或自由行动 Agent，需要单独设计和校准语义判定。

报告固定 `evaluator_version` 与 `score_profile` 后再汇总。显式选择的重评版本必须覆盖所比较的运行；不能无提示混合不同裁判版本。存储默认返回原始评分，额外重评保留为不可变历史。

## 版本与旧实例

改期生成器为 `1.1.0`，结构版本仍为 `1.0`。报销生成器独立标记为 `expense-1.0.0`，实例结构版本为 `1.1`。组件和配方保持各自 `1.0.0` 版本。自定义配方可独立升级为 `1.0.1` 等版本；同一 ID 与同一版本的内容仍然不可修改。

`validate_instance()` 根据冻结实例记录的生成器版本选择验证器，保留原 v1.0.0 实例的字节和标识。旧版公开 ID 与隐藏配方有关，因此 `is_blind_safe()` 对旧实例返回 false，默认公开导出与正式外部评测不会把它当作新盲测题。

需要检查旧材料时，可显式执行：

```bash
python3 -m totem_bench run --instance /absolute/path/to/old/evaluator/INSTANCE.json --mode reference --run-kind framework_verification --allow-legacy-replay --out local-runs/legacy-replay
```

此方式保留旧实例材料，使用当前运行器和当前裁判生成新的验证记录；不是将旧分数覆写成新分数。需要原样重现 v1.0 的全部执行与评分行为时，仍应使用原 v1.0 交付包。

## 保存、报告与 SQL

SQLite 保存冻结实例、套件、运行尝试、完成运行、轨迹和各版本评分。attempt 在外部调用之前登记；终态追加后不可更改。成功终态关联一个完整运行；失败终态保留错误，不关联伪造的成功运行。异常进程中断留下的 started 状态也保留在账本中，不能当作成功。

按套件筛选运行时检查运行配置中的套件 ID/版本；`run_group_id` 标识一次批次。按套件成员查全部历史是另一个明确接口。`payload_sha256` 始终覆盖原始快照及原始评分；所选评分和所选快照具有单独摘要字段。

```bash
python3 -m totem_bench export-postgres --database local-runs/demo/benchmark.sqlite3 --out local-runs/postgres
```

本版提供 SQL 导出与模式文件，不会因此自动部署。新数据库使用 `sql/dynamic_schema.sql`；已有 v1.0 模式的升级使用 `sql/migrate_v1_0_to_v1_1.sql`，应先在副本上审阅和验证，不要对同一新建模式重复应用两套建表路径。

完整实例、数据库、运行结果与报告属于维护者资料，含私有环境和 gold，不能作为候选输入。适配器的临时工作目录与精简环境提供数据流隔离；它们不是恶意代码沙箱。对不可信候选，仍需独立部署和文件访问隔离。

## 当前能力边界

当前已经提供受控配方组合、公开材料隔离、模拟工具执行、双层判分、运行账本与报告的可运行基础。下面这些仍需后续实现和实测：

- 真实 Totem 连接器及产品版本、输入输出的实测记录；
- 未公开且经人工抽检的独立测试集，以及评分有效性的校准；
- 更多独立业务场景、可跨领域复用的组件执行接口和更多业务约束；
- 通用事件流、增量 Context 刷新、持续重规划、部分写入失败与补偿；
- 按评测目标自动选择题目、控制覆盖分布和难度；
- 按场景配置且冻结的通用 rubric。

源记录中的跨应用标识目前直接提供映射，不能据此声称已经测到真实实体消歧能力。下一轮应优先在独立材料上验证判分，再扩大场景与题库。

