# Totem 动态组合 Benchmark & Eval 引擎 v1.1.0

本版在聚餐和会议改期这两个受控场景中，把配方、变化组件、公开材料、私有环境、模拟执行和双层评分连接起来。v1.1.0 重点修复代码审查发现的输入、判分、信息隔离、运行记录和版本问题，并提供外部适配器的逐题与套件运行入口。

**当前仍是框架验证版本。** 内置 `reference` 是读取合成记录的规则解释器，没有调用真实 Totem 产品或收费模型 API。聚餐与会议共用改期业务模型；示例通过率不能当作产品成绩。修复已知反例也不等于开放场景评测有效性已经得到证明。

本修改版在独立工作目录中实现，未部署到远端。原 v1.0 源码及既有数据库未改动；每次运行使用新的输出目录，已有运行结果不会被覆盖。实际验证结果以 `verification/` 中的记录为准。

## 快速运行

需要 Python 3.11+，引擎和测试只使用标准库。解压后进入本目录：

```bash
python3 -m unittest discover -s tests -v
python3 -m totem_bench demo --out local-runs/demo
```

打开 `local-runs/demo/report.html` 查看输入、Context、工具轨迹、逐项评分和最终状态。报告由实际运行结果生成，无需联网。报告中的 `framework_verification` 表示规则参考实现或工程控制条件；`real_totem` 是调用者提供的外部来源声明，不是产品身份认证。

## 审查问题如何处理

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

运行 `python3 -m totem_bench catalog` 查看组件与内置配方。组件包括：`withdraw_time`、`reinstate_time`、`irrelevant_noise`、`missing_date`、`private_reason`、`no_action_permission`、`availability_flip`、`no_availability`、`booking_failure`、`race_loss`。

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

Totem 的职责是提供可靠且最小披露的 Context。当前所有条件使用相同下游控制器，Context 与 Task 分别为 50 分。`business_success` 表示业务实际完成；`passed` 表示符合这道题的要求。缺日期、缺权限或没有可行余位可以是正确处理的结果。不适用检查会标为 N/A，并在本层归一化。

当前候选数组表示集合，顺序不代表偏好；执行选择有余位且满足约束的最早时段。证据必须属于当前实例、支持对应字段，并保留候选撤回/恢复所需的时序链。允许受控规则认可的替代或补充证据，不能用无关真实记录填充引用。

评分器重放工具调用，并检查调用参数、回执、最终业务状态、通知和最终回复的一致性。最终消息遵循固定控制器的受控契约；扩展到任意自由文本或自由行动 Agent，需要单独设计和校准语义判定。

报告固定 `evaluator_version` 与 `score_profile` 后再汇总。显式选择的重评版本必须覆盖所比较的运行；不能无提示混合不同裁判版本。存储默认返回原始评分，额外重评保留为不可变历史。

## 版本与旧实例

本版生成器为 `1.1.0`，结构版本仍为 `1.0`。未改变内容的内置组件和配方保持各自 `1.0.0` 版本。自定义配方可独立升级为 `1.0.1` 等版本；同一 ID 与同一版本的内容仍然不可修改。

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
- 与改期模型不同的新场景、可复用组件接口和更多业务约束；
- 通用事件流、增量 Context 刷新、持续重规划、部分写入失败与补偿；
- 按评测目标自动选择题目、控制覆盖分布和难度；
- 按场景配置且冻结的通用 rubric。

源记录中的跨应用标识目前直接提供映射，不能据此声称已经测到真实实体消歧能力。下一轮应优先在独立材料上验证判分，再扩大场景与题库。
