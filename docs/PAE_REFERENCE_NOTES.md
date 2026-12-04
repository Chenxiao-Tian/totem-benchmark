# PersonalAgentEval v2：本轮核对与Totem设计取舍

后续增强已落实为独立时间协议与只读诊断，详见 [v0.4 任务书](PAE_UPGRADE_TASKBOOK.md) 和 [公开数据深入复算](PAE_V2_FINDINGS.md)。本页保留原四例 Simulation 的设计背景；新协议不会倒改原证据或使其自动具备多轮能力。

核对日期：2026-12-04。本记录用于当前Simulation设计，不复现或背书对方产品成绩，不修改Totem的评分策略。

## 1. 可确认的方法与需要区分的口径

[PAE当前报告](https://personalagenteval.com/)把个人Agent评测组织为可执行世界、模拟用户和验证器；以原生产品界面接入，使用相同人物世界的独立副本。它区分整题关键条件全部满足的PII与分类得分。报告中的40项包含产品及开源/记忆系统配置，应称40个候选设置。

当前[主排名数据](https://personalagenteval.com/assets/pae-current/shared/vj3/data/leaderboard.json?v=6d02d344a2f3)还公开了重要的统计边界：各候选按各自已评分集合计算，缺失任务不补值，不提出两两显著性结论；主指标有95%区间。公开聚合文件不提供完整的逐候选任务ID集合，因此世界重置方法与全榜是否同题配对是两个问题。

[分类数据](https://personalagenteval.com/assets/pae-current/shared/vj3/data/secondary.json?v=d3184323aa15)说明领域分、能力分和父类别各有聚合口径，分类区间为空；部分历史候选使用本地证据，和保留的发布快照分开。它还把若干需要独立证据的细项标为pending。当前文件中的部分说明仍写36个候选，而主文件profiles实际为40项，引用时应绑定版本与采集时间。

这些事实不证明榜单无效，也不支持把不同分类数字当同一个指标。对Totem的直接启示是：公开运行分母、配置、失败和缺失指标；将配对实验与分类展示分别定义；不从不同世界或不同统计单位的差异推断产品收益。

旧[/blog/](https://personalagenteval.com/blog/)会转向V1页面。旧版题量、工具量、模拟用户或裁判模型、重复次数均不自动成为V2的完整协议。本轮不把V1的152评分单元或52工具写成V2全体候选的统一规模，也未独立复验V2的完整榜单、人工审阅或训练测试隔离。

## 2. 公开格式与实际运行支持

官方[PALE仓库](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam)提供App运行时、LifePack格式与实验适配器。[LifePack规格](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/main/docs/lifepack-task-format.md)明确通用加载、调度和用户框架仍有独立开发工作；格式齐全不等于功能均已实现。

[实验适配器说明](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/main/scripts/lifepack/README.md)限定了session边界事件及规则式用户回复；本地local-run不提供隔离。我们未运行该适配器，也未把Totem声明为PALE/Harbor兼容。要主张兼容，需单独实现映射、固定依赖并在指定运行时实际验证。

对Totem，本期先复用既有执行设施，明确公开输入、私有环境、Context、工具回执和裁判之间的数据边界。独立复核、参考解与负控制继续作为验收条件；后续多session用户脚本和事件调度单独版本化。

## 3. 场景与测量设计

首场景选择聚餐改期，第二业务模型选择报销。选择依据是现有代码已支持两者独立的业务状态和判分；本期可以直接用实际运行验证“Context如何改变动作”，再将观察到的缺口转成新任务，而不是先扩大场景数量。

| 设计问题 | 本轮处理 |
| --- | --- |
| Context是否偷看了隐藏状态 | 相同公开world与Context，分别运行无抢位和抢位环境，结果必须在取得工具回执后才分化 |
| 改善来自哪里 | 同一域内固定控制器、模拟工具、权限、时钟与评分；仅切换已声明的Context诊断模式 |
| 停止算不算正确 | Context通过、Task通过、整体通过、业务完成分别报告；无授权时允许正确停止 |
| 第二领域说明什么 | 验证任务接口、账本与报告设施复用；报销业务逻辑和裁判仍须显式实现 |
| 动态能力到哪一层 | 当前支持生成时组合和受控运行时抢位；不据此宣称多session增量记忆或自主主动性 |
| 题量与统计 | 四个现有配方共用三份不同公开world；12次尝试是工程诊断，不据此报告总体准确率或置信区间 |
| 可借鉴的独立能力项 | 对事实新旧、引用支持、披露边界、授权顺序、回执真实性、虚构成功分别留证据和反例 |

未来真实A/B/C应使用相同冻结世界的配对结果；正式样本量和统计单元根据独立人物/故事/任务族设计。同一世界的多个配置或重复调用不能直接当成独立样本。当前规则reference与刻意错误的诊断模式，不是实际产品对照组。

## 4. 采集记录

以下摘要绑定本轮实际读取的官方公开文件；只记录原URL和摘要，不把其全量数据复制进本仓库。

| 文件 | UTC采集时间 | SHA-256 |
| --- | --- | --- |
| leaderboard.json，查询版本6d02d344a2f3 | 2026-12-04T05:47:17Z | `6d02d344a2f351c4331d0fc5d1b94765a5a7460f584d2bffebff10258be1a5e1` |
| secondary.json，查询版本d3184323aa15 | 2026-12-04T05:47:22Z | `d3184323aa1570758798ef34a7b43168fbc6baa1f98cd7b5da9d159752c93b2b` |

对应本项目的落地约定见[Simulation主线](SIMULATION_MAINLINE.md)；实际执行证据以本次演示summary和逐次attempt为准。
