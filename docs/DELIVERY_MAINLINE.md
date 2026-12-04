# 第一阶段交付主线与验收对照

交付版本：引擎 **1.3.0**。比较基线：`69a6c023`，引擎 v1.2.0。依据：《动态 Benchmark 交付主线任务书 v0.1》（2026-12-02）。本文逐项对照T0–T6、D0–D6与G0–G2，区分可执行工程交付和仍需真实外部证据的验收条件。

本阶段交付主线保持不变：把可组合生成与离线评分的框架，推进到经过校准、可重复运行、能够接入真实Totem并进行公平A/B/C对照的评测闭环。当前完成的是工程交付与对照运行基础设施；独立人工校准和真实产品比较仍需相应的实际记录。

**2026-12-04推进顺序更新：**团队已明确当前尚无真实接口，先交付Simulation。当前会议演示按[Simulation主线](SIMULATION_MAINLINE.md)执行：聚餐改期为首场景，报销提交为第二业务域，真实接口不阻塞离线演示。本文件保留原G1/G2证据要求，Simulation完成不会被记为真实产品评测完成。

## 1. 一个入口复现工程交付

在仓库根目录使用Python 3.11及以上版本执行：

```bash
python -m unittest discover -s tests -v
python scripts/run_phase1.py --out NEW_DIRECTORY
```

`NEW_DIRECTORY`替换为尚不存在的输出目录，例如`local-runs/phase1-delivery-001`。第二条命令依次冻结题集、核对完整性、运行正负控和历史回归、执行两域分开的配对诊断、验证失败账本、检查既有目录顺序下的全部组件子集，并写出总清单。正常工程流水线不需要联网，不调用真实Totem或收费模型接口。

输出目录已存在时拒绝覆盖。源代码在取证过程中改变时拒绝把该批次当作稳定结果。历史裁判比较依赖Git对象中的固定基线；完整源码检出保留该提交后运行。`--skip-exhaustive`只用于快速本地检查，发布级证据使用默认完整检查。

下文以`RUN/`表示该次实际输出目录。结果以`RUN/summary.json`及各子报告为准；任何预声明题量、控制数、配置或下面的预期运行规模，都不等于实际完成次数。

## 2. 工作包与资产对照

| 任务与交付 | 本轮提供的可审查资产 | 可验证的工程结果 | 完整验收仍缺什么 |
| --- | --- | --- | --- |
| **T0 / D0 基线冻结** | `scripts/run_phase1.py`；`RUN/execution_metadata.json`、`source_manifest.json`；`RUN/frozen/environment.lock.json` | 记录基线、当前引擎、Python、生成器、评分策略及工作区源码字节摘要；按命令重建并检测变化 | 独立复现者及团队验收记录待指定；执行是否成功读取本次summary |
| **T1 / D1 任务与模块契约** | [TASK_SPEC](TASK_SPEC.md)、[COMPONENT_SPEC](COMPONENT_SPEC.md)、[RUBRIC_AND_REVIEW](RUBRIC_AND_REVIEW.md)、[INDEPENDENT_REVIEW_PROTOCOL](INDEPENDENT_REVIEW_PROTOCOL.md) | 八段任务结构、18组件逐项语义、三个完整案例、公开/私有边界、组合优先级及审查字段 | 团队确认实际负责人、验收人；文档不虚构人工签核 |
| **T2 / D2 冻结题集** | `totem_bench/phase1_cases.py`、`phase1.py`；`RUN/frozen/case_registry.json`、`authored_expectations.json`、`coverage.json/csv`、公开及evaluator实例、`review/` | 36开发配置和12复核候选；显式预期、可重复冻结、配对不变量、非法组合拒绝、摘要核验；两域套件分离 | 全部人工审阅仍pending；候选为受控配方材料，独立原始业务材料尚未通过单独版本化入口入库 |
| **T3 / D3 判分与对抗检验** | `totem_bench/calibration.py`、修订后的`grading.py`；`RUN/calibration/`全部逐例证据与`baseline_comparison.json` | 检验合法输出、语义/轨迹错误、结构拒绝；修复停止分支伪回写和未知trace事件逃检；新改期evaluator为1.1.1 | 有限控制集不等于真实误判率；仍需独立人工gold/评分校准与真实材料抽检 |
| **T4 / D4 产品接入** | `totem_bench/campaign.py`、`http_adapter.py`；[CAMPAIGN_PROTOCOL](CAMPAIGN_PROTOCOL.md)、[PRODUCT_HANDOFF](PRODUCT_HANDOFF.md)；产品配置模板 | 外部stdin协议、HTTP传输模板、来源声明与实现摘要绑定、失败/超时记录；HTTP仅本地mock验证 | 真实Totem地址、接口约定、可用凭据、版本/模型与实际调用回执；真实调用数仍为0 |
| **T5 / D5 对照实验** | 两域campaign配置；`RUN/campaigns/rescheduling/`、`expense/`的`results/summary/pairs/attempts`及SQLite | 相同冻结环境下三诊断槽位各两次重复，轮换执行次序；保留全量attempt和逐题差值 | 真实公平Without适配器、真实With适配器、人工world-only Oracle；当前工程诊断不等于正式A/B/C |
| **T6 / D6 报告发布** | `RUN/summary.json`、`PACKAGE_MANIFEST.json`；两域离线HTML、JSON、CSV、失败账本与完整原始I/O | 每个结论可下钻到实例、Context、同次执行、评分和文件摘要；可复建工程报告 | 真实产品效果、费用与时效结论需G2证据；对外发布前保持模拟/实测及缺失指标明确标识 |

以上源码路径相对于仓库根目录；`RUN/`内为执行入口产生的资产。完整运行包、evaluator实例、SQLite和维护者报告包含私有答案或环境，不属于候选输入。

## 3. 本轮规模与证据字段

| 对象 | 当前定义的规模 | 本次完成数量的读取位置 | 解释限制 |
| --- | --- | --- | --- |
| 冻结配置 | 48：36开发＋12复核候选 | `RUN/summary.json` → `frozen` | 不同模块/约束配置，不等于48个独立自然语言样本 |
| 开发来源分布 | 18聚餐＋8会议＋10报销 | `RUN/frozen/case_registry.json`、`coverage.json` | 聚餐/会议共享业务语义，报销为独立模型 |
| 公开输入 | 开发25种，复核12种；跨区不重叠 | `RUN/frozen/summary.json` | 多个私有环境可共享同一公开输入；不能按独立样本做简单统计 |
| 参考检查 | 只运行36开发配置 | `RUN/frozen/reference_checks.json` | 12复核候选不执行reference或被测系统；全部人审仍待完成 |
| 校准控制 | 75：21正控＋42语义/轨迹负控＋12结构拒绝 | `RUN/calibration/calibration.json`及总summary的`calibration` | 检测率仅适用于预声明控制集合 |
| 常规配对诊断 | 36配置×3槽位×2重复＝216计划attempt | 总summary的`ordinary_campaign_attempts`与两域summary | A/B/C为诊断槽位，不是正式产品组；重复不是新增题目 |
| 失败账本演练 | 2实例×3故障＝6计划attempt | `RUN/campaigns/failure-accounting/summary.json` | 目标为2非法输出＋2超时＋2异常退出，0伪造grade；与常规诊断分开报告 |
| 全组件子集验证 | 改期2场景×2¹⁰；报销2⁸ | `RUN/combinations/*.json` | 只覆盖目录顺序、seed0和默认参数，不包括所有排列、参数或自然文本 |
| 人工已审核 | 当前0 | `RUN/frozen/review/review_status.json` | 自动校验和AI辅助审核不能充当人工签字 |
| 真实Totem调用 | 当前0 | 总summary的`real_totem_calls` | mock、reference及调用者自填标签均不能增加该已验证计数 |

常规诊断与故障演练应分别展示，通过数、失败数和分母从实际文件读取。脚本中断时，已有SQLite的started尝试和部分产物仍是证据，不能称整包成功；完整发布包要求最终summary与清单存在且核验通过。

## 4. 版本与重评边界

引擎包版本为1.3.0；改期生成器继续为1.1.0、实例结构1.0；报销生成器继续为expense-1.0.0、实例结构1.1。改期裁判由1.1.0升级至1.1.1，score profile继续为context50_task50_v1.1；报销裁判及score profile保持独立版本。升级裁判不修改原冻结题字节。

`source_manifest.json`记录开始取证时的实际源码摘要；若工作区尚未提交，`checkout_head`只描述最近提交，不能替代源码摘要。完成发布后，应把正式commit与该源码清单核对。`PACKAGE_MANIFEST.json`覆盖输出文件字节而不覆盖其自身；它提供完整性核验，不是人工审核或产品身份认证。

## 5. Gate状态与关口

| Gate | 当前可交付状态 | 可接受证据 | 待闭合事项 |
| --- | --- | --- | --- |
| **G0 下一次对齐** | 工程资产就绪，待团队接受 | D0版本清单、D1契约、三个完整案例、覆盖矩阵、工程复现报告 | 指定负责人和验收人，逐项确认主线范围与门槛 |
| **G1 框架可信** | 工程检查与审核入口已提供；完整Gate待完成 | 真实独立审阅记录、gold分歧裁决、有效且有语义覆盖的冻结题集、无未决关键缺陷 | 人工已审阅0；独立原始材料尚未通过专门入口验证；不能把48配置直接等同30道已校准题 |
| **G2 真实评测完成** | 运行基础设施就绪；完整Gate待完成 | 真实Totem调用证据、公平A、人工C、全attempt、模型/提示/预算核查、成本与失败归因 | 真实Totem调用0；真实A/B与人工Oracle待接入；报告不自动置formal_gate2_pass为true |

G1/G2的外部条件不能由更多规则参考运行补足。各工作包可以继续工程实现、修复和复现，不需要为了等待接口而停下已授权的工作；但在证据齐备之前保持对应验收条件待完成。

## 6. 接入后的最短推进顺序

1. 团队指定独立审阅人和产品接入人，按`review/human_review_forms.json`先完成world-only作答及gold比对，记录真实分歧与修订。
2. 按[PRODUCT_HANDOFF](PRODUCT_HANDOFF.md)提供A/B实际适配器和C审阅文件，冻结接口、模型、提示、实现摘要、授权与预算。
3. 先对三类代表任务各跑真实接入烟测，核对原始输入/输出、request ID、失败记录和服务来源；仍不据三题声称总体产品提升。
4. 固定正式套件后分别运行改期与报销A/B/C，保存成功和失败全部尝试；真实指标缺失写null。
5. 独立核查产品身份、人工审阅与预算履行证据，再作Gate判定和结果发布。

角色姓名、验收日期和费用额度由团队实际安排后填写；此文不代填人员、不承诺未经协调的日期。运行时连续事件流、任意领域自动出题、通用Agent裁判、目标驱动组卷和生产预订/支付仍按原任务书列为后续支线。
