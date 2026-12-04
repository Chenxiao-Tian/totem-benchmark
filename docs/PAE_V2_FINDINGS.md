# PersonalAgentEval v2：结果核查与 Totem 的改进依据

核查日：2026-12-04（北京时间）。本文依据 MatrAIx 当前官网、公开数据和方法规范；数据解释与 Totem 设计建议分别标明。结果仅描述该发布快照，不证明当前真实产品能力，也不构成 Totem 与参评产品的横向比赛。

## 1. 对交付主线最有用的结果

官网将 Personal Intelligence Index（PII）定义为全部关键要求都满足的任务比例。能力得分和平均部分得分有不同分母，不能互换。[S1]

我们对官方 `leaderboard.json` 的相同 40 个参评配置 ID 等权平均，得到以下可复算描述值。[S2][R1]

| 指标 | Single | Persistent | 差值 |
|---|---:|---:|---:|
| Fully resolved rate | 27.329% | 25.350% | −1.979 个百分点 |
| 平均部分得分 / 100 | 61.898 | 65.654 | +3.756 分 |
| 用户纠正率 | 34.241% | 38.837% | +4.597 个百分点 |

Single 与 Persistent 是不同任务集合。上述差值不是同题配对，也不隔离记忆机制的因果效应；23 个配置的完整解决率下降、17 个上升，不能说所有系统都随任务变长而退化。对 Totem 的设计启示是：平均分、完整通过、正确停止和业务完成都要单列，不能靠部分得分掩盖关键条件失败。

新能力分类的 40 配置宏平均中，Memory Maintenance 为 53.750/100，Proactivity 为 35.168/100。它们是类别得分，不是成功率或事件发生率。[S3][R1] Totem 据此优先补“信息变化后的正确更新”；当前受控观察点由运行器触发，因此不把这项能力命名为完整 Agent 主动性。

## 2. 需要一起保留的测量限制

| 核查对象 | 当前公开证据 | Totem 的采用方式 |
|---|---|---|
| 配对页面 | 前端 `renderCompareV3()` 对两个配置的聚合字段并排和相减；主榜明确各配置使用自身已评分任务集、不补缺失、不主张配对显著性。[S2][S4] | 采用逐实例、逐重复、同 policy 的真实共同支持集合；保留缺失原因，并按公开世界聚合。 |
| 时间效率 | 40 行的 time_basis 分为 6 个 task mean、5 个 episode mean、29 个 episode median；没有公开货币成本字段供这种比较。[S2][S4][R1] | 分开 Context 与固定下游计时；未知 token/费用保留 null。未建立可比测量条件时不画效率排名。 |
| 能力矩阵 | secondary 按原 rubric 权重汇总，父类由底层证据池计算，类别 null 不补；其 CI 为 null。[S3] | 使用版本化 check→能力映射，记录适用与通过的次数/权重；不把缺失映射成 0 或 100。 |
| 发布版本 | 当前 40 个配置与部分旧说明的 36 并存；部分 secondary 证据和主榜快照不同源，旧/新能力分类同时存在。[S2][S3][S5] | 每个分数绑定 evaluator、score profile、映射和输入摘要，禁止跨版本/跨 profile 池化。 |
| 行为指标 | 较新的页面配置已有行为率，旧 metric-definitions 仍有待标注/null 说明；公开材料不足以逐事件重算全部比率。[S5] | 不根据旧说明声称当前全部未测，也不把类别分数的补数当泄露或越权发生率。 |

这些是公开数据可比性的边界，并不否定其产品观察或案例价值。没有逐任务清单时，本项目也不把 V1 博客的任务数、工具数套作 V2 已核验分母。

## 3. 转化成可交付的增强

1. **连续时间检查。** 在两业务模型中新增独立的 Temporal Context 协议。每个情境三个检查点，只投递当前可见增量，后续输入携带该候选自己的上一轮 memory。测更正、撤回、迟到、重复、适用期和授权变化；单独 profile，不重写旧分数。
2. **关键条件与部分分数分开。** 原 50+50 裁判保持不变；新增时间检查同样要求情境中所有检查点的全部适用条件通过。错误格式、未判分、缺行和业务未完成都可追踪。
3. **能力诊断带分母。** 原逐项检查映射为有限 Context 能力与固定下游证据组，保持检查权重，不新增未经验证的“综合智能”分数。
4. **成对比较按真实共同输入。** 对同实例/重复/评分政策形成配对，先平均重复，再平均共享公开世界的环境变体，最后等世界平均。与直接平均 attempt 的结果并列，避免样本膨胀。
5. **统一证据与验收。** 原始输入、实际输出、候选记忆、作者预期、失败条件、代码/数据摘要和计算脚本可复核。公开合成题仍需独立人工校准，不能自行晋级为真实产品评估。

实现、实跑与剩余任务见 [增强任务书](PAE_UPGRADE_TASKBOOK.md)。

## 4. 保留为后续独立任务的方向

secondary 的 pending 包含独立证据充分性、删除后不再召回、压缩保真、完成声称与状态一致性、后续事件触发等测量缺口。[S3] 它们为后续选题提供方向，不能由本轮十个受控情境概括覆盖。

Totem 下一批优先级建议：先做人审/证据充分性与跨材料矛盾，再做删除和预算压缩；自主发现、固定提示与必要澄清需要用户交互协议，另建条件。真实后台触发、长期业务副作用和全域 Agent 排行不进入本轮范围。

LifePack 规范值得参考其时间线、权限变化、固定提示条件和验证交付结构；规范本身明确通用 loader/scheduler/user harness 仍是独立工作。本仓库尚未运行其适配器，不声称兼容认证。[S6]

## 5. 来源与复算

- **[S1]** [官方报告](https://personalagenteval.com/)，第 1.3、2.1、2.3 节；PII、状态连续性、真实世界状态验证与人工回放说明。
- **[S2]** [官方主榜 JSON](https://personalagenteval.com/assets/pae-current/shared/vj3/data/leaderboard.json?v=6d02d344a2f3)，SHA-256 `6d02d344a2f351c4331d0fc5d1b94765a5a7460f584d2bffebff10258be1a5e1`。
- **[S3]** [官方能力 JSON](https://personalagenteval.com/assets/pae-current/shared/vj3/data/secondary.json?v=d3184323aa15)，SHA-256 `d3184323aa1570758798ef34a7b43168fbc6baa1f98cd7b5da9d159752c93b2b`。
- **[S4]** [榜单前端](https://personalagenteval.com/assets/pae-current/shared/vj3/leaderboard.js?v=fd642b7619f0)，仅核对比较与时间语义；未复制完整代码。
- **[S5]** [指标定义](https://personalagenteval.com/assets/pae-current/shared/data/metric-definitions.json)与[榜单页面](https://personalagenteval.com/leaderboard/)，不同发布资产的口径须区分。
- **[S6]** [LifePack 官方交付规范](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/main/docs/lifepack-task-format.md)，版本 1.0，2026-11-24；实验适配与通用基础设施的实现边界。
- **[R1]** [本轮复算摘要](../reports/pae_reference/pae_summary.json)、[40 配置视图值](../reports/pae_reference/pae_single_vs_persistent.csv)、[来源摘要](../reports/pae_reference/sources.json)。计算脚本：[summarize_pae_snapshot.py](../scripts/summarize_pae_snapshot.py)。

核查日期与资产内部时间分别记录：主榜 `generated` 为 `2026-11-17T22:22:09.269033+00:00`，不作为下载时间，也不能据其推断所有真实产品的测评时点。原始两个公开 JSON 可按上述 URL 获取并校验 SHA；交付审阅包保留可离线检查的派生数值、来源与摘要；按完整脚本复算时需另取得匹配摘要的两个 JSON，不复制官方报告全文或前端资产。
