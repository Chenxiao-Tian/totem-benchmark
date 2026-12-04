# Simulation 会议准备报告

日期：2026-12-04。引擎仍为1.3.0，生成器、控制器与评分版本未因本轮文档、覆盖入口及共享导出而改变。会议材料和有限工程证据已就绪；团队接受、真人审阅及真实产品接入分别待完成。

## 本轮补齐什么

- [会议要求矩阵](../../docs/meeting/MEETING_REQUIREMENTS.md)：原记录、后续决定、v0.1建议、实际工程证据分开登记。
- [共同数据契约](../../docs/meeting/SHARED_CONTRACT.md)：Task、Event、Fact、Brief、Permission、Output的字段、转换、角色可见范围和未支持能力。
- [会议工作包](../../docs/meeting/README.md)：17项验收条件、四张八段案例卡及40个逐项检查、7个待审范围、分歧记录、决议模板和10分钟逐字讲稿。姓名、审阅日期、意见和签署未自动填写。
- [组合展示入口](../../scripts/build_meeting_coverage.py)及[共享投影入口](../../scripts/build_shared_contract_sample.py)，分别有两个聚焦测试。

## 三份证据分别统计

| 证据 | 实际观察 | 不能据此增加的数量 |
| --- | --- | --- |
| 原四例Simulation | 4既有配方、3公开world、12 campaign attempts；12 finished/graded，4整体通过、8诊断失败；14项不变量通过 | 不是产品评测；新增独立题、人审、真实Totem均0 |
| 组合补充 | 3单模块＋12多模块、12公开world；15/15 reference checks通过；4/4非法生成按预期原因拒绝 | reference checks不是campaign attempts，非法拒绝不是有效任务 |
| 作者字段核对 | 14配置有81项预声明字段，两阶段各核对一次，共162次一致；X01无独立字面期望，值为null | 不是162个独立业务事实或人工结论 |
| 共享契约投影 | 3公开world对应4来源配置；15项有限snapshot checks通过 | 新Context生成、模拟执行、campaign attempt均0；未发送消费者请求 |

原12次中3次业务完成，1次正确只读停止也整体通过。5次attempt出现critical，共6条code出现记录。所有适用Context/Task项通过且无critical才整体通过；没有另设80/90分放行线。跨域分数分别解释，不合成统一产品均分。

D15/M02由缺日期先停止，权限停止终态被遮蔽；M07没有可行余位，所以预约失败未触发。选择了组件不能直接计为触达该运行行为。预留复核候选本轮未执行。

## 共享检查的准确范围

五类检查各对三个world执行一次：接收方一致、输出键在快照白名单内、输出键等于消费者需求、原world字节未变、Fact引用ID在公开材料存在。它们不验证必填值非空、完整语义支持或授权生命周期。Brief是独立声明的模拟需求，不会扩大Permission。新envelope仅供审阅，当前context_v1仍接收原world。

Fact来自冻结reference输出，known只表示非null；来源ID存在不等于其内容充分支持字段。目的授权、有效期、撤销、通用时间关系、真实身份解析与条件问卷分支明确not_modeled。文件角色视图不等于真实访问控制或三侧集成。

## 验证与完整性

本轮全套本地验证：**263 tests / 13.850秒 / OK**。保留一条测试运行中的非致命closed-socket ResourceWarning，不将其隐藏成无警告执行。代码发布的CI状态以该提交的GitHub Actions记录为准。

会议材料有限核对：452个Markdown本地链接存在；292个JSON Pointer及文件SHA核对通过，覆盖116个原证据文件。链接检查在带完整运行目录的维护者工作区完成，不表示公开Git克隆自带这些原产物。正文修订未改变原证据文件。

| 冻结目录 | 清单条目 / 总文件 | HASH_MANIFEST SHA-256 |
| --- | ---: | --- |
| simulation-demo-20261204 | 175 / 176 | `3dace074d891308dd08f7337bbe7ad9d3f6eff4eecc96f7b54da2986a5d19267` |
| meeting-coverage-20261204 | 144 / 145 | `1f5d0ef5614854af8941770c123cf4b2865530a9116354a9d60466ddc5c08a94` |
| shared-contract-20261204-v03 | 22 / 23 | `7cea95ce4c68aa00eaa53abba4a3fc19f1f0f27658a212b90d3fa6c0eeb1a8d3` |

原demo完整性和27个运行相关源码已核对；两个新增导出器分别由输出中的源码摘要绑定。本轮不回写旧清单或旧attempt。新运行会产生新ID和时间戳，语义复演与旧包字节完整性是两种验证。

## 会议与后续完成条件

v0.1提出3个完整代表题及至少12个组合例供G0对齐；当前材料已准备，是否采用该门槛与是否接受具体交付仍由实际会议记录决定。至少30个人工审核语义实例、至少10个预留样例也是v0.1建议，不能由目前配置数直接宣布达标。

已看过本包参考答案的人可以作人工复核，但同题不能再记为首次world-only独立重建。G1需要真实独立作答、暴露及独立性声明、封存答案与分歧裁决；G2需要真实接口、公平Without/With/人工Oracle及完整失败证据。接口缺失不阻塞当前Simulation或G1离线审阅。

本轮完整运行目录不提交至Git；源代码与规范由本报告所在提交固定。精简结构化结果见[compact-summary.json](compact-summary.json)，原四例结果见[Simulation报告](../simulation_demo/REPORT.md)。
